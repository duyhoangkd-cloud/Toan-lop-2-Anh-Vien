import React, { useEffect, useRef, useState } from 'react';
import { Keyboard } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface VoiceTextareaProps {
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
  rows?: number;
  ariaLabel?: string;
  lang?: 'vi-VN' | 'en-US';
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function joinTranscriptParts(base: string, ...extras: string[]): string {
  const parts = [base.trim(), ...extras.map((e) => e.trim())].filter(Boolean);
  return parts.join(' ');
}

/**
 * Textarea paired with an iOS-style circular Voice-to-Text recorder (vi-VN or en-US).
 * - Live speech streams directly inside the textarea.
 * - Text is persisted cleanly in textarea on stop (never cleared).
 * - Pressing record again appends seamlessly with a space.
 * - Always editable via keyboard before checking/comparing.
 */
export const VoiceTextarea: React.FC<VoiceTextareaProps> = ({
  value,
  onChange,
  placeholder,
  rows = 5,
  ariaLabel = 'Ô nhập câu trả lời',
  lang = 'vi-VN',
}) => {
  const { childName, themeConfig } = usePersonalization();
  const isEnglish = lang === 'en-US';
  const defaultPlaceholder = isEnglish
    ? `${childName} gõ câu tiếng Anh tại đây hoặc bấm nút ghi âm màu đỏ để nói nhé...`
    : `${childName} gõ câu trả lời tại đây hoặc bấm nút ghi âm màu đỏ để nói nhé...`;

  const [isRecording, setIsRecording] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [supported] = useState<boolean>(() => getSpeechRecognitionCtor() !== null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseTextRef = useRef<string>('');
  const finalChunkRef = useRef<string>('');
  const latestInterimRef = useRef<string>('');
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup stop errors
      }
      recognitionRef.current = null;
    };
  }, []);

  const stopRecording = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore if already stopped
    }
    setIsRecording(false);
  };

  const startRecording = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setNotice(
        `Trình duyệt trên máy này chưa hỗ trợ ghi âm giọng nói — ${childName} gõ bằng bàn phím hoặc đọc to rồi so sánh với gợi ý của ${themeConfig.companionName} nhé!`
      );
      return;
    }

    setNotice(null);
    baseTextRef.current = value;
    finalChunkRef.current = '';
    latestInterimRef.current = '';

    try {
      const recognition = new Ctor();
      recognition.lang = lang;
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalized = '';
        let interim = '';
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0]?.transcript ?? '';
          if (res.isFinal) {
            finalized += (finalized ? ' ' : '') + text.trim();
          } else {
            interim += (interim ? ' ' : '') + text.trim();
          }
        }
        finalChunkRef.current = finalized;
        latestInterimRef.current = interim;

        const combined = joinTranscriptParts(
          baseTextRef.current,
          finalChunkRef.current,
          latestInterimRef.current
        );
        onChangeRef.current(combined);
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setNotice(
            `Chưa được cấp quyền micro — ${childName} hãy cho phép micro trong trình duyệt hoặc gõ bằng bàn phím nhé!`
          );
        } else if (event.error === 'no-speech') {
          setNotice(
            `${themeConfig.companionName} chưa nghe rõ tiếng nói — ${childName} bấm nút đỏ để thử nói lại gần hơn nhé!`
          );
        } else if (event.error !== 'aborted') {
          setNotice(
            `Ghi âm tạm gián đoạn — phần chữ đã nhận vẫn được giữ nguyên, ${childName} có thể nói tiếp hoặc gõ thêm bằng bàn phím.`
          );
        }
        setIsRecording(false);
      };

      recognition.onend = () => {
        // Commit any final + trailing interim text permanently into the textarea (NEVER clear!)
        const committed = joinTranscriptParts(
          baseTextRef.current,
          finalChunkRef.current,
          latestInterimRef.current
        );
        if (committed) {
          onChangeRef.current(committed);
          baseTextRef.current = committed;
        }
        finalChunkRef.current = '';
        latestInterimRef.current = '';
        setIsRecording(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
    } catch {
      setNotice(
        `Không thể mở micro lúc này — ${childName} gõ bằng bàn phím hoặc đọc to rồi xem gợi ý của ${themeConfig.companionName} nhé!`
      );
      setIsRecording(false);
    }
  };

  const handleToggleRecord = () => {
    soundEngine.playClick();
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => {
            if (isRecording) {
              baseTextRef.current = e.target.value;
            }
            onChange(e.target.value);
          }}
          rows={rows}
          aria-label={ariaLabel}
          placeholder={placeholder ?? defaultPlaceholder}
          className={`w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-base font-medium text-[#2B1B27] placeholder:text-[#94A3B8] leading-relaxed focus:outline-none transition-colors resize-y ${
            isRecording
              ? 'border-[#F43F5E] ring-4 ring-[#FFE4E6]'
              : `${themeConfig.softBorder} focus:border-[#7C3AED]`
          }`}
        />
      </div>

      {/* iOS-style Voice Recorder Control Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 ${themeConfig.subtleBg} border ${themeConfig.softBorder} rounded-2xl px-3.5 py-2.5`}
      >
        <div className="flex items-center gap-3">
          {/* 44x44px iOS-style circular record button */}
          <button
            type="button"
            onClick={handleToggleRecord}
            aria-pressed={isRecording}
            aria-label={
              isRecording
                ? 'Dừng ghi âm giọng nói'
                : isEnglish
                ? 'Bắt đầu ghi âm giọng nói tiếng Anh'
                : 'Bắt đầu ghi âm giọng nói tiếng Việt'
            }
            title={
              isRecording
                ? 'Bấm để dừng ghi âm'
                : isEnglish
                ? 'Bấm để nói bằng tiếng Anh'
                : 'Bấm để nói bằng giọng tiếng Việt'
            }
            className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shrink-0 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDA4AF] ${
              isRecording
                ? 'border-[#E11D48] bg-[#FFF1F2] shadow-[0_0_0_4px_rgba(244,63,94,0.16)]'
                : 'border-[#E11D48]/70 bg-white hover:border-[#E11D48] hover:bg-[#FFF1F2]/60 shadow-xs'
            }`}
          >
            {isRecording ? (
              <span
                className="w-4 h-4 rounded-[4px] bg-[#EF4444] animate-pulse block"
                aria-hidden="true"
              />
            ) : (
              <span
                className="w-5 h-5 rounded-full bg-[#EF4444] block"
                aria-hidden="true"
              />
            )}
          </button>

          <div className="min-w-0">
            {isRecording ? (
              <p className="text-sm font-extrabold text-[#BE123C]">
                Đang nghe... Bấm để dừng
              </p>
            ) : (
              <p className="text-sm font-extrabold text-[#3B2335]">
                {isEnglish
                  ? 'Bấm nút đỏ để nói bằng tiếng Anh (en-US)'
                  : 'Bấm nút đỏ để nói bằng giọng Việt'}
              </p>
            )}
            <p className="text-xs font-semibold text-[#64748B]">
              {isRecording
                ? `Lời nói của ${childName} đang hiện trực tiếp trong ô viết phía trên.`
                : 'Chữ nói xong sẽ tự lưu trong ô — con chạm vào ô để sửa thêm bất cứ lúc nào.'}
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B]">
          <Keyboard className={`w-4 h-4 ${themeConfig.accentText}`} />
          <span>Hỗ trợ gõ phím & ghi âm</span>
        </div>
      </div>

      {/* Gentle fallback notice when unsupported or mic denied */}
      {(!supported || notice) && (
        <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#92400E] leading-relaxed">
          {notice ??
            `Trình duyệt hiện tại chưa hỗ trợ ghi âm giọng nói (SpeechRecognition). ${childName} có thể gõ câu trả lời bằng bàn phím hoặc đọc to rồi so sánh với gợi ý của ${themeConfig.companionName} nhé!`}
        </div>
      )}
    </div>
  );
};

