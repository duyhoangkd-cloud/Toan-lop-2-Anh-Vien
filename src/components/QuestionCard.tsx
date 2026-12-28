import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Square, Volume2, X } from 'lucide-react';
import { MathQuestion } from '../types';
import { MathVisual } from './MathVisual';
import { PinkRibbonBow } from './PinkRibbonBow';
import { soundEngine, speechReader } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface QuestionCardProps {
  question: MathQuestion;
  selectedValue: string;
  onSelectValue: (val: string) => void;
  onSubmitAnswer?: (val: string) => void;
  onRegenerateQuestion?: () => void;
  onNextQuestion?: () => void;
  nextLabel?: string;
  headerTitle?: string;
  headerSubtitle?: string;
  questionNumber?: number;
  status: 'idle' | 'correct' | 'wrong' | 'exam-selected';
  disabled?: boolean;
  isExamMode?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedValue,
  onSelectValue,
  onSubmitAnswer,
  onRegenerateQuestion,
  onNextQuestion,
  nextLabel = 'Câu tiếp theo',
  headerTitle = 'Toán Lớp 2',
  headerSubtitle,
  questionNumber,
  status,
  disabled = false,
  isExamMode = false,
}) => {
  const speechId = `q-${question.id}`;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechSupported = speechReader.isSupported();
  const { themeConfig, t } = usePersonalization();
  const personalizedPrompt = t(question.prompt);

  // Keep local speaking state synced & stop reading automatically when question changes
  useEffect(() => {
    setIsSpeaking(speechReader.getActiveId() === speechId);
    const unsub = speechReader.subscribe((activeId) => {
      setIsSpeaking(activeId === speechId);
    });
    return () => {
      unsub();
      if (speechReader.getActiveId() === speechId) {
        speechReader.stop();
      }
    };
  }, [speechId]);

  const handleToggleSpeak = () => {
    let textToRead = personalizedPrompt;
    if (question.type === 'compare' && question.compareLeft && question.compareRight) {
      textToRead += `. So sánh ${question.compareLeft} với ${question.compareRight}`;
    } else if (question.type === 'mcq' && question.options && question.options.length > 0) {
      const optText = question.options
        .map((opt, idx) => `Đáp án ${OPTION_LETTERS[idx] ?? idx + 1}: ${opt}`)
        .join('. ');
      textToRead += `. ${optText}`;
    }
    speechReader.toggleSpeak(speechId, textToRead);
  };

  const handleOptionClick = (opt: string) => {
    if (disabled) return;
    soundEngine.playClick();
    onSelectValue(opt);
  };

  const handleSubmitAction = () => {
    if (disabled && onNextQuestion) {
      onNextQuestion();
      return;
    }
    if (!selectedValue.trim() || !onSubmitAnswer) return;
    soundEngine.playClick();
    onSubmitAnswer(selectedValue);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || !selectedValue.trim()) return;
    soundEngine.playClick();
    if (onSubmitAnswer) {
      onSubmitAnswer(selectedValue);
    }
  };

  const subtitleText = headerSubtitle ?? question.topicTag;

  return (
    <div className={`bg-white/95 border ${themeConfig.softBorder} rounded-[28px] p-5 sm:p-7 shadow-[0_12px_32px_rgba(15,23,42,0.08)] space-y-5`}>
      {/* Top Card Header matching screenshot: Toán Lớp 2 + Lesson subtitle + divider */}
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-slate-100">
        <div className="space-y-0.5 min-w-0">
          <h1 className="font-display text-2xl sm:text-[26px] font-extrabold text-[#2B1B27] leading-tight tracking-tight">
            {headerTitle}
          </h1>
          <p className="text-sm sm:text-[15px] font-semibold text-[#5E4357] leading-snug">
            {subtitleText}
            {question.topicTag && subtitleText !== question.topicTag && (
              <span className={themeConfig.accentText}> · {question.topicTag}</span>
            )}
          </p>
        </div>

        {speechSupported && (
          <button
            type="button"
            onClick={handleToggleSpeak}
            aria-label={isSpeaking ? 'Dừng đọc đề bài' : 'Nghe đọc đề bài tiếng Việt'}
            title={isSpeaking ? 'Dừng đọc' : 'Nghe đọc đề bài'}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors ${
              isSpeaking
                ? `${themeConfig.softBg} ${themeConfig.softBorder} ${themeConfig.accentText}`
                : `bg-white ${themeConfig.softBorder} text-[#5E4357] ${themeConfig.primaryBtnHover}`
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Dừng đọc</span>
              </>
            ) : (
              <>
                <Volume2 className={`w-4 h-4 ${themeConfig.accentText}`} />
                <span>Đọc đề</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Main Prompt: Câu X: ... */}
      <h2 className="text-lg sm:text-[22px] font-extrabold text-[#2B1B27] leading-snug whitespace-pre-line">
        {questionNumber !== undefined ? `Câu ${questionNumber}: ` : ''}
        {personalizedPrompt}
      </h2>

      {/* Optional Visual SVG */}
      {question.visual && <MathVisual visual={question.visual} />}

      {/* Compare Layout: Left [ ? ] Right */}
      {question.type === 'compare' && (
        <div className="space-y-4 pt-1">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-[#FFF5F8] border border-[#F8C8DC] rounded-2xl p-4 sm:p-5">
            <span className="text-lg sm:text-2xl font-extrabold text-[#2B1B27] tabular-nums">
              {question.compareLeft}
            </span>
            <span className="w-12 h-12 rounded-2xl bg-white border-2 border-[#FF85B3] flex items-center justify-center text-xl font-extrabold text-[#E11D74]">
              {selectedValue || '?'}
            </span>
            <span className="text-lg sm:text-2xl font-extrabold text-[#2B1B27] tabular-nums">
              {question.compareRight}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3.5 pt-1">
            {['>', '<', '='].map((sym) => {
              const isSelected = selectedValue === sym;
              let btnStyle =
                'bg-[#FFF0F5] border-[#F8C6DA] text-[#2B1B27] hover:border-[#FF85B3] hover:bg-[#FFE4EE]';
              if (isSelected) {
                if (status === 'correct') {
                  btnStyle = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] ring-2 ring-[#10B981]/25';
                } else if (status === 'wrong') {
                  btnStyle = 'bg-[#FFF1F2] border-[#FB7185] text-[#9F1239]';
                } else {
                  btnStyle = 'bg-[#FFE0EC] border-[#FF5C8D] text-[#9D174D] ring-2 ring-[#FF85B3]/35';
                }
              }
              return (
                <button
                  key={sym}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleOptionClick(sym)}
                  className={`relative min-h-[60px] rounded-2xl border-2 text-2xl sm:text-3xl font-extrabold transition-all active:scale-[0.98] ${btnStyle}`}
                >
                  <PinkRibbonBow className="w-8 h-7 absolute -top-2.5 -right-1.5" />
                  {sym}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Multiple Choice: 2x2 pastel blush pink option cards with corner PinkRibbonBow */}
      {question.type === 'mcq' && question.options && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {question.options.map((opt, idx) => {
            const isSelected = selectedValue === opt;
            const isCorrectAns = status === 'correct' && opt === question.answer;
            let btnStyle =
              'bg-[#FFF0F5] border-[#F8C6DA] text-[#2B1B27] hover:border-[#FF85B3] hover:bg-[#FFE4EE]';

            if (isCorrectAns || (isSelected && status === 'correct')) {
              btnStyle = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] ring-2 ring-[#10B981]/25';
            } else if (isSelected && status === 'wrong') {
              btnStyle = 'bg-[#FFF1F2] border-[#FB7185] text-[#9F1239]';
            } else if (isSelected) {
              btnStyle = 'bg-[#FFE0EC] border-[#FF5C8D] text-[#881337] ring-2 ring-[#FF85B3]/35';
            }

            const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

            return (
              <button
                key={`${opt}-${idx}`}
                type="button"
                disabled={disabled}
                onClick={() => handleOptionClick(opt)}
                className={`relative min-h-[58px] px-4 pr-9 py-3 rounded-2xl border-2 text-left flex items-center justify-between gap-2.5 transition-all active:scale-[0.99] ${btnStyle}`}
              >
                <PinkRibbonBow className="w-8 h-7 sm:w-9 sm:h-8 absolute -top-2.5 -right-2" />
                <span className="text-base sm:text-[17px] font-bold leading-snug break-words">
                  <span className="font-extrabold mr-1.5">{letter}.</span>
                  {opt}
                </span>

                {isSelected && status === 'correct' && (
                  <span className="w-6 h-6 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
                {isSelected && status === 'wrong' && (
                  <span className="w-6 h-6 rounded-full bg-[#E11D48] text-white flex items-center justify-center shrink-0">
                    <X className="w-3.5 h-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* True / False (Đúng / Sai) */}
      {question.type === 'truefalse' && (
        <div className="grid grid-cols-2 gap-3.5 pt-1">
          {[
            { val: 'Đ', label: 'A. Đúng (Đ)' },
            { val: 'S', label: 'B. Sai (S)' },
          ].map((item) => {
            const isSelected = selectedValue === item.val;
            let btnStyle =
              'bg-[#FFF0F5] border-[#F8C6DA] text-[#2B1B27] hover:border-[#FF85B3] hover:bg-[#FFE4EE]';
            if (isSelected) {
              if (status === 'correct') {
                btnStyle = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] ring-2 ring-[#10B981]/25';
              } else if (status === 'wrong') {
                btnStyle = 'bg-[#FFF1F2] border-[#FB7185] text-[#9F1239]';
              } else {
                btnStyle = 'bg-[#FFE0EC] border-[#FF5C8D] text-[#881337] ring-2 ring-[#FF85B3]/35';
              }
            }
            return (
              <button
                key={item.val}
                type="button"
                disabled={disabled}
                onClick={() => handleOptionClick(item.val)}
                className={`relative min-h-[60px] px-4 py-3 rounded-2xl border-2 text-base sm:text-lg font-bold transition-all active:scale-[0.98] ${btnStyle}`}
              >
                <PinkRibbonBow className="w-8 h-7 absolute -top-2.5 -right-2" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Numeric Input */}
      {question.type === 'input' && (
        <form onSubmit={handleFormSubmit} className="space-y-3 pt-1">
          <div className="relative flex items-center">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              disabled={disabled}
              value={selectedValue}
              onChange={(e) => onSelectValue(e.target.value)}
              placeholder="Nhập đáp số của con..."
              className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border-2 text-xl sm:text-2xl font-bold tabular-nums outline-none transition-colors ${
                status === 'correct'
                  ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                  : status === 'wrong'
                  ? 'bg-[#FFF1F2] border-[#FB7185] text-[#9F1239]'
                  : 'bg-[#FFF5F8] border-[#F8C6DA] text-[#2B1B27] focus:border-[#FF5C8D] focus:bg-white'
              }`}
            />
            {question.inputUnit && (
              <span className="ml-3 text-base sm:text-lg font-bold text-[#5E4357] whitespace-nowrap shrink-0">
                {question.inputUnit}
              </span>
            )}
          </div>
        </form>
      )}

      {/* Bottom Action Row matching screenshot: Coral Pink [Nộp bài] + Buttercream Yellow [Làm lại / Đổi câu hỏi] */}
      {!isExamMode && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {disabled && onNextQuestion ? (
            <button
              type="button"
              onClick={handleSubmitAction}
              className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-extrabold text-[15px] sm:text-base shadow-[0_4px_12px_rgba(255,92,141,0.34)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>{nextLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!selectedValue.trim()}
              onClick={handleSubmitAction}
              className="min-h-[48px] px-7 py-2.5 rounded-xl bg-[#FF5C8D] hover:bg-[#EC407A] disabled:bg-[#F9C6D9] disabled:text-white/85 disabled:shadow-none text-white font-extrabold text-[15px] sm:text-base shadow-[0_4px_12px_rgba(255,92,141,0.34)] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Nộp bài
            </button>
          )}

          {onRegenerateQuestion && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRegenerateQuestion();
              }}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#B03A5B] font-bold text-[15px] sm:text-base shadow-[0_2px_8px_rgba(245,158,11,0.12)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Làm lại / Đổi câu hỏi</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
