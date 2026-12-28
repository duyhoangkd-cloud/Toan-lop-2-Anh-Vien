import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FilePenLine,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Square,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ReviewHK1VietnameseExam,
  ReviewVnQuestion,
} from '../data/reviewExamHK1';
import { VoiceTextarea } from './VoiceTextarea';
import { FireworksOverlay } from './FireworksOverlay';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface ReviewExamHK1VnSessionProps {
  exam: ReviewHK1VietnameseExam;
  onExit: () => void;
  onCompleteExam: (
    examId: string,
    score: number,
    maxScore: number,
    extra: { readScore: number; writeScore: number }
  ) => { earnedStars: number; goldStarsAwarded: number };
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

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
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

function normalizeVietnamese(str: string): string {
  return str
    .normalize('NFC')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 100000;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483647;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure order differs from original when length >= 2
  if (arr.length >= 2 && arr.every((v, idx) => v === items[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function roundScore(val: number): number {
  return Math.round(val * 4) / 4;
}

function highlightErrorProneText(text: string, words: string[]): React.ReactNode {
  if (!words.length) return text;
  const escaped = words
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    const isHit = words.some((w) => w.toLowerCase() === part.toLowerCase());
    if (isHit) {
      return (
        <mark
          key={idx}
          className="px-1 py-0.5 rounded bg-amber-200/80 text-amber-950 font-extrabold"
        >
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const DICTATION_SCORE_CHOICES: { label: string; sub: string; score: number }[] = [
  { label: '0 lỗi', sub: '4 điểm', score: 4 },
  { label: '1–2 lỗi', sub: '3.5 điểm', score: 3.5 },
  { label: '3–4 lỗi', sub: '3 điểm', score: 3 },
  { label: '5 lỗi', sub: '2 điểm', score: 2 },
  { label: 'Trên 5 lỗi', sub: '1 điểm', score: 1 },
  { label: 'Chưa viết', sub: '0 điểm', score: 0 },
];

const PAIR_BADGE_COLORS = [
  'bg-pink-100 border-pink-400 text-pink-900',
  'bg-sky-100 border-sky-400 text-sky-900',
  'bg-amber-100 border-amber-400 text-amber-900',
  'bg-emerald-100 border-emerald-400 text-emerald-900',
];

export const ReviewExamHK1VnSession: React.FC<ReviewExamHK1VnSessionProps> = ({
  exam,
  onExit,
  onCompleteExam,
}) => {
  const { themeConfig, childName, titledChildName } = usePersonalization();

  // Active exam part: 'read' (Phần A - 10đ) or 'write' (Phần B - 10đ)
  const [activePart, setActivePart] = useState<'read' | 'write'>('read');

  // Optional exam timer
  const [showTimer, setShowTimer] = useState<boolean>(true);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(exam.suggestedMinutes * 60);

  // PHẦN A.1: Đọc thành tiếng
  const [showPauseMarks, setShowPauseMarks] = useState<boolean>(false);
  const [readAloudScores, setReadAloudScores] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    exam.readAloud.rubric.forEach((r) => {
      init[r.id] = r.maxPoints;
    });
    return init;
  });

  // Inline iOS-style voice reader for Đọc thành tiếng
  const [isRecReading, setIsRecReading] = useState<boolean>(false);
  const [readTranscript, setReadTranscript] = useState<string>('');
  const [readRecError, setReadRecError] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const recBaseRef = useRef<string>('');
  const recFinalRef = useRef<string>('');

  // PHẦN A.2: Đọc hiểu & LTVC answers
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, string>>({});
  const [openSelfApproved, setOpenSelfApproved] = useState<Record<string, boolean>>({});
  const [wordSelectAnswers, setWordSelectAnswers] = useState<Record<string, number[]>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<string, string>>>({});
  const [matchActiveLeft, setMatchActiveLeft] = useState<Record<string, string | null>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<string, Record<string, string>>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<string, 'Đ' | 'S'>>>({});

  // PHẦN B.1: Nghe - viết chính tả
  const [dictationText, setDictationText] = useState<string>('');
  const [showDictationRef, setShowDictationRef] = useState<boolean>(false);
  const [dictationSentenceIdx, setDictationSentenceIdx] = useState<number>(0);
  const [dictationRate, setDictationRate] = useState<number>(0.78);
  const [isSpeakingDictation, setIsSpeakingDictation] = useState<boolean>(false);
  const [dictationScore, setDictationScore] = useState<number>(4);

  // PHẦN B.2: Viết đoạn văn
  const [essayText, setEssayText] = useState<string>('');
  const [showSampleEssay, setShowSampleEssay] = useState<boolean>(false);
  const [essayScores, setEssayScores] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    exam.essay.rubric.forEach((r) => {
      init[r.id] = r.maxPoints;
    });
    return init;
  });

  // Submission state
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [rewardBanner, setRewardBanner] = useState<{
    earnedStars: number;
    goldStarsAwarded: number;
  } | null>(null);
  const [showFireworks, setShowFireworks] = useState<boolean>(false);

  // Deterministic shuffled right columns for match questions
  const shuffledMatchRightMap = useMemo(() => {
    const map: Record<string, { id: string; right: string }[]> = {};
    exam.readingQuestions.forEach((q) => {
      if (q.type === 'match' && q.matchPairs) {
        map[q.id] = deterministicShuffle(
          q.matchPairs.map((p) => ({ id: p.id, right: p.right })),
          `${exam.id}-${q.id}`
        );
      }
    });
    return map;
  }, [exam]);

  // Countdown timer effect
  useEffect(() => {
    if (submitted || timerPaused || !showTimer) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted, timerPaused, showTimer]);

  // Cleanup speech recognition & synthesis on unmount
  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // --- Voice read-aloud toggle ---
  const toggleReadAloudMic = () => {
    setReadRecError(null);
    if (isRecReading) {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      setIsRecReading(false);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setReadRecError('Trình duyệt hiện tại chưa hỗ trợ ghi âm giọng nói. Bé cứ đọc to trực tiếp cho bố mẹ nghe nhé!');
      return;
    }

    try {
      const rec = new Ctor();
      rec.lang = 'vi-VN';
      rec.continuous = true;
      rec.interimResults = true;
      recBaseRef.current = readTranscript.trim();
      recFinalRef.current = '';

      rec.onresult = (event) => {
        let finalSeg = '';
        let interimSeg = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0]?.transcript ?? '';
          if (event.results[i].isFinal) {
            finalSeg += ` ${piece}`;
          } else {
            interimSeg += ` ${piece}`;
          }
        }
        if (finalSeg.trim()) {
          recFinalRef.current = [recFinalRef.current, finalSeg.trim()].filter(Boolean).join(' ');
        }
        const combined = [recBaseRef.current, recFinalRef.current, interimSeg.trim()]
          .filter(Boolean)
          .join(' ');
        setReadTranscript(combined);
      };

      rec.onerror = (ev) => {
        if (ev.error !== 'no-speech' && ev.error !== 'aborted') {
          setReadRecError('Không nhận được micro. Hãy kiểm tra quyền micro của trình duyệt nhé.');
        }
        setIsRecReading(false);
      };

      rec.onend = () => {
        setIsRecReading(false);
      };

      recRef.current = rec;
      rec.start();
      setIsRecReading(true);
      soundEngine.playClick();
    } catch {
      setReadRecError('Không thể khởi động micro lúc này.');
      setIsRecReading(false);
    }
  };

  // --- Web Speech TTS for Nghe - viết ---
  const stopDictationSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingDictation(false);
  };

  const speakVietnameseText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'vi-VN';
    utter.rate = dictationRate;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().includes('vi'));
    if (viVoice) utter.voice = viVoice;
    utter.onstart = () => setIsSpeakingDictation(true);
    utter.onend = () => setIsSpeakingDictation(false);
    utter.onerror = () => setIsSpeakingDictation(false);
    window.speechSynthesis.speak(utter);
  };

  const handleSpeakCurrentSentence = (idx?: number) => {
    const targetIdx = idx !== undefined ? idx : dictationSentenceIdx;
    const sentence = exam.dictation.sentences[targetIdx];
    if (!sentence) return;
    setDictationSentenceIdx(targetIdx);
    speakVietnameseText(sentence);
  };

  const handleSpeakFullDictation = () => {
    const full = `${exam.dictation.title}. ${exam.dictation.sentences.join(' ')}`;
    speakVietnameseText(full);
  };

  // --- Scoring calculation ---
  const scoreQuestion = (q: ReviewVnQuestion): number => {
    if (q.type === 'mcq') {
      return mcqAnswers[q.id] === q.correctKey ? q.points : 0;
    }
    if (q.type === 'open-voice') {
      const txt = (openAnswers[q.id] || '').trim();
      if (openSelfApproved[q.id] !== undefined) {
        return openSelfApproved[q.id] ? q.points : 0;
      }
      return txt.length >= 4 ? q.points : 0;
    }
    if (q.type === 'word-select' && q.wordSelectRows) {
      const rows = q.wordSelectRows;
      let correctRows = 0;
      rows.forEach((row) => {
        const key = `${q.id}__${row.id}`;
        const picked = new Set(wordSelectAnswers[key] ?? []);
        const targets = new Set(
          row.tokens.map((t, idx) => (t.isTarget ? idx : -1)).filter((i) => i >= 0)
        );
        if (
          picked.size === targets.size &&
          Array.from(targets).every((tIdx) => picked.has(tIdx))
        ) {
          correctRows += 1;
        }
      });
      return roundScore((correctRows / rows.length) * q.points);
    }
    if (q.type === 'match' && q.matchPairs) {
      const pairs = matchAnswers[q.id] ?? {};
      let correctCount = 0;
      q.matchPairs.forEach((p) => {
        if (pairs[p.id] === p.id) correctCount += 1;
      });
      return roundScore((correctCount / q.matchPairs.length) * q.points);
    }
    if (q.type === 'fill-blanks' && q.blanks) {
      const userMap = blankAnswers[q.id] ?? {};
      let correctCount = 0;
      q.blanks.forEach((b) => {
        const val = normalizeVietnamese(userMap[b.id] ?? '');
        if (b.acceptedAnswers.some((ans) => normalizeVietnamese(ans) === val)) {
          correctCount += 1;
        }
      });
      return roundScore((correctCount / q.blanks.length) * q.points);
    }
    if (q.type === 'true-false' && q.tfRows) {
      const userMap = tfAnswers[q.id] ?? {};
      let correctCount = 0;
      q.tfRows.forEach((r) => {
        if (userMap[r.id] === r.answer) correctCount += 1;
      });
      return roundScore((correctCount / q.tfRows.length) * q.points);
    }
    return 0;
  };

  const readAloudTotal = roundScore(
    exam.readAloud.rubric.reduce((sum, r) => sum + (readAloudScores[r.id] ?? 0), 0)
  );
  const readingComprehensionTotal = roundScore(
    exam.readingQuestions.reduce((sum, q) => sum + scoreQuestion(q), 0)
  );
  const readScore = Math.min(10, roundScore(readAloudTotal + readingComprehensionTotal));

  const essayTotal = roundScore(
    exam.essay.rubric.reduce((sum, r) => sum + (essayScores[r.id] ?? 0), 0)
  );
  const writeScore = Math.min(10, roundScore(dictationScore + essayTotal));

  const handleSubmitExam = () => {
    stopDictationSpeech();
    if (isRecReading) {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      setIsRecReading(false);
    }
    setSubmitted(true);
    setShowDictationRef(true);
    setShowSampleEssay(true);
    soundEngine.playVictory();
    setShowFireworks(true);
    const totalOutOf20 = roundScore(readScore + writeScore);
    const reward = onCompleteExam(exam.id, totalOutOf20, 20, { readScore, writeScore });
    setRewardBanner(reward);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryExam = () => {
    stopDictationSpeech();
    soundEngine.playClick();
    setMcqAnswers({});
    setOpenAnswers({});
    setOpenSelfApproved({});
    setWordSelectAnswers({});
    setMatchAnswers({});
    setMatchActiveLeft({});
    setBlankAnswers({});
    setTfAnswers({});
    setReadTranscript('');
    setDictationText('');
    setShowDictationRef(false);
    setEssayText('');
    setShowSampleEssay(false);
    setSubmitted(false);
    setRewardBanner(null);
    setShowFireworks(false);
    setRemainingSeconds(exam.suggestedMinutes * 60);
    setActivePart('read');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to toggle word selection
  const toggleWordToken = (qId: string, rowId: string, tokenIdx: number) => {
    if (submitted) return;
    soundEngine.playClick();
    const key = `${qId}__${rowId}`;
    setWordSelectAnswers((prev) => {
      const cur = prev[key] ?? [];
      const exists = cur.includes(tokenIdx);
      return {
        ...prev,
        [key]: exists ? cur.filter((i) => i !== tokenIdx) : [...cur, tokenIdx],
      };
    });
  };

  // Helper to pair match items
  const handleSelectMatchLeft = (qId: string, leftId: string) => {
    if (submitted) return;
    soundEngine.playClick();
    setMatchActiveLeft((prev) => ({
      ...prev,
      [qId]: prev[qId] === leftId ? null : leftId,
    }));
  };

  const handleSelectMatchRight = (qId: string, rightId: string) => {
    if (submitted) return;
    const activeLeft = matchActiveLeft[qId];
    if (!activeLeft) return;
    soundEngine.playClick();
    setMatchAnswers((prev) => {
      const currentMap = { ...(prev[qId] ?? {}) };
      // Remove any previous left paired with this rightId
      Object.keys(currentMap).forEach((k) => {
        if (currentMap[k] === rightId) delete currentMap[k];
      });
      currentMap[activeLeft] = rightId;
      return { ...prev, [qId]: currentMap };
    });
    setMatchActiveLeft((prev) => ({ ...prev, [qId]: null }));
  };

  const clearMatchPair = (qId: string, leftId: string) => {
    if (submitted) return;
    setMatchAnswers((prev) => {
      const next = { ...(prev[qId] ?? {}) };
      delete next[leftId];
      return { ...prev, [qId]: next };
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-12 space-y-5">
      <FireworksOverlay active={showFireworks} mode="full" />

      {/* TOP SESSION HEADER */}
      <div
        className={`rounded-3xl bg-white border ${themeConfig.softBorder} shadow-sm p-4 sm:p-5 space-y-3`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => {
              stopDictationSpeech();
              soundEngine.playClick();
              onExit();
            }}
            className="min-h-[40px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </button>

          {/* Optional Timer Controls */}
          <div className="flex items-center gap-2">
            {showTimer && (
              <div
                className={`min-h-[40px] px-3 rounded-xl border text-sm font-extrabold tabular-nums inline-flex items-center gap-1.5 ${
                  remainingSeconds <= 300
                    ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : `${themeConfig.softBg} ${themeConfig.softBorder} ${themeConfig.accentText}`
                }`}
              >
                <Clock className="w-4 h-4" />
                {formatTimer(remainingSeconds)}
                {!submitted && (
                  <button
                    type="button"
                    onClick={() => setTimerPaused((p) => !p)}
                    className="ml-1 p-1 rounded-lg hover:bg-white/70"
                    title={timerPaused ? 'Tiếp tục đồng hồ' : 'Tạm dừng đồng hồ'}
                    aria-label={timerPaused ? 'Tiếp tục đồng hồ' : 'Tạm dừng đồng hồ'}
                  >
                    {timerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowTimer((s) => !s)}
              className="min-h-[40px] px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-600 inline-flex items-center gap-1"
            >
              {showTimer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showTimer ? 'Ẩn đồng hồ' : 'Hiện đồng hồ'}
            </button>
          </div>
        </div>

        <div>
          <div className="text-xs font-extrabold uppercase tracking-wide text-rose-600">
            Môn Tiếng Việt · Ôn tập thi HK1 · {exam.codeLabel}
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#3B2335] mt-0.5">
            {exam.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E4E66] font-semibold mt-1">
            Cấu trúc chuẩn thông báo: <strong>Phần A — Đọc (10 điểm)</strong> +{' '}
            <strong>Phần B — Viết (10 điểm)</strong> · Thí sinh: <strong>{titledChildName}</strong>
          </p>
        </div>

        {/* 2-Part Exam Switcher */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActivePart('read');
            }}
            className={`min-h-[48px] px-3 py-2.5 rounded-2xl border-2 text-sm font-extrabold flex items-center justify-center gap-2 transition-all ${
              activePart === 'read'
                ? `${themeConfig.primaryBtn} border-transparent shadow-sm`
                : 'bg-white border-slate-200 text-[#3B2335] hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Phần A: Đọc (10đ)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActivePart('write');
            }}
            className={`min-h-[48px] px-3 py-2.5 rounded-2xl border-2 text-sm font-extrabold flex items-center justify-center gap-2 transition-all ${
              activePart === 'write'
                ? `${themeConfig.primaryBtn} border-transparent shadow-sm`
                : 'bg-white border-slate-200 text-[#3B2335] hover:bg-slate-50'
            }`}
          >
            <FilePenLine className="w-4 h-4 shrink-0" />
            <span>Phần B: Viết (10đ)</span>
          </button>
        </div>
      </div>

      {/* SUBMITTED RESULT SUMMARY BANNER (SEPARATE ĐỌC /10 & VIẾT /10) */}
      {submitted && (
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border-2 border-amber-300 shadow-md p-5 sm:p-6 space-y-4 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-700 uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Hoàn thành {exam.codeLabel} · Tiếng Việt HK1
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#3B2335] mt-0.5">
                {childName} đã nộp bài thi thử thành công!
              </h2>
            </div>
            {rewardBanner && (
              <div className="px-4 py-2 rounded-2xl bg-amber-100 border border-amber-300 text-amber-900 text-sm font-extrabold inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                +{rewardBanner.goldStarsAwarded} sao vàng
              </div>
            )}
          </div>

          {/* Two separate official scorecards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-rose-200 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-extrabold text-rose-600 uppercase">
                  Điểm Kiểm tra Đọc
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">
                  Đọc thành tiếng: {readAloudTotal}/3đ · Đọc hiểu & LTVC: {readingComprehensionTotal}/7đ
                </div>
              </div>
              <div className="font-display text-3xl font-black text-rose-600 tabular-nums">
                {readScore}
                <span className="text-base font-bold text-slate-400">/10</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-indigo-200 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-extrabold text-indigo-600 uppercase">
                  Điểm Kiểm tra Viết
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">
                  Nghe – viết: {dictationScore}/4đ · Viết đoạn văn: {essayTotal}/6đ
                </div>
              </div>
              <div className="font-display text-3xl font-black text-indigo-600 tabular-nums">
                {writeScore}
                <span className="text-base font-bold text-slate-400">/10</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-600 font-semibold">
            Bố mẹ có thể kéo xuống xem đáp án chi tiết và điều chỉnh lại điểm phần Đọc thành tiếng, Nghe – viết hoặc Viết đoạn văn nếu muốn.
          </p>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleRetryExam}
              className="min-h-[44px] px-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-sm font-extrabold text-[#3B2335] inline-flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại đề này
            </button>
            <button
              type="button"
              onClick={onExit}
              className={`min-h-[44px] px-5 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 ${themeConfig.primaryBtn}`}
            >
              Chọn đề khác
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PHẦN A: KIỂM TRA ĐỌC (10 ĐIỂM)                                     */}
      {/* =================================================================== */}
      {activePart === 'read' && (
        <div className="space-y-5">
          {/* MỤC I: ĐỌC THÀNH TIẾNG (3 ĐIỂM) */}
          <section className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-extrabold text-rose-600 uppercase">
                  Phần A · Mục I ({exam.readAloud.points} điểm)
                </div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#3B2335]">
                  Đọc thành tiếng & Ngắt nghỉ đúng dấu câu
                </h2>
                <p className="text-xs sm:text-sm text-[#6E4E66] font-semibold mt-0.5">
                  {exam.readAloud.instruction}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowPauseMarks((v) => !v);
                }}
                className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors ${
                  showPauseMarks
                    ? 'bg-amber-100 border-amber-300 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {showPauseMarks ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showPauseMarks ? 'Ẩn dấu ngắt nghỉ /' : 'Hiện dấu ngắt nghỉ /'}
              </button>
            </div>

            {/* Reading Passage Box */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-amber-200/90 p-4 sm:p-6 space-y-3">
              <div className="text-center">
                <h3 className="font-display text-lg sm:text-xl font-black text-[#3B2335]">
                  {exam.readAloud.title}
                </h3>
              </div>
              <div className="space-y-2.5 text-[16px] sm:text-[17px] leading-relaxed text-[#2D1B2A] font-medium">
                {(showPauseMarks
                  ? exam.readAloud.pauseMarkedLines
                  : exam.readAloud.plainLines
                ).map((line, idx) => (
                  <p key={idx} className="indent-6">
                    {line}
                  </p>
                ))}
              </div>
              <div className="text-right text-xs sm:text-sm font-bold italic text-[#6E4E66]">
                {exam.readAloud.author}
              </div>
            </div>

            {/* iOS-Style Circular Voice Recorder for Reading Aloud */}
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200 p-3.5 sm:p-4 space-y-3">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={toggleReadAloudMic}
                  aria-label={isRecReading ? 'Dừng ghi âm đọc bài' : 'Bắt đầu ghi âm đọc bài'}
                  className="w-11 h-11 rounded-full border-2 border-red-500 bg-white flex items-center justify-center shrink-0 shadow-xs hover:scale-105 active:scale-95 transition-transform"
                >
                  {isRecReading ? (
                    <span className="w-4 h-4 rounded-[4px] bg-red-600 animate-pulse block" />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-red-500 block" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold text-[#3B2335]">
                    {isRecReading
                      ? `Đang nghe ${childName} đọc bài... (bấm nút vuông đỏ để dừng)`
                      : 'Bấm nút tròn đỏ để luyện đọc to thành tiếng'}
                  </div>
                  <div className="text-xs text-[#6E4E66] font-semibold">
                    Chữ bé đọc sẽ hiện trực tiếp bên dưới giúp bố mẹ kiểm tra phát âm & ngắt nghỉ.
                  </div>
                </div>
                {readTranscript && !isRecReading && (
                  <button
                    type="button"
                    onClick={() => setReadTranscript('')}
                    className="min-h-[36px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 shrink-0"
                  >
                    Xóa
                  </button>
                )}
              </div>

              {readRecError && (
                <div className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {readRecError}
                </div>
              )}

              {readTranscript && (
                <div className="rounded-xl bg-white border border-slate-200 p-3 text-sm text-slate-700 font-medium leading-relaxed">
                  <span className="text-[11px] font-extrabold text-emerald-700 uppercase block mb-1">
                    Giọng đọc nhận diện được:
                  </span>
                  {readTranscript}
                </div>
              )}
            </div>

            {/* Parent Rubric for Đọc thành tiếng (3đ) */}
            <div className="rounded-2xl bg-emerald-50/55 border border-emerald-200/80 p-3.5 sm:p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs sm:text-sm font-extrabold text-emerald-900">
                  Bảng chấm điểm Đọc thành tiếng (Bố mẹ chấm cùng bé):{' '}
                  <span className="tabular-nums">{readAloudTotal}/3 điểm</span>
                </div>
              </div>
              <div className="space-y-2">
                {exam.readAloud.rubric.map((item) => {
                  const val = readAloudScores[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl border border-emerald-200/70 px-3 py-2"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#3B2335]">
                        {item.label}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[0, 0.5, 1].map((pt) => (
                          <button
                            key={pt}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setReadAloudScores((prev) => ({ ...prev, [item.id]: pt }));
                            }}
                            className={`min-h-[36px] min-w-[46px] px-2.5 rounded-lg text-xs font-extrabold tabular-nums border transition-colors ${
                              val === pt
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
                            }`}
                          >
                            {pt}đ
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* MỤC II: ĐỌC HIỂU & LUYỆN TỪ VÀ CÂU (7 ĐIỂM) */}
          <section className="space-y-4">
            <div className="px-1">
              <div className="text-xs font-extrabold text-rose-600 uppercase">
                Phần A · Mục II (7 điểm)
              </div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#3B2335]">
                Đọc hiểu văn bản & Luyện từ và câu
              </h2>
            </div>

            {exam.readingQuestions.map((q) => {
              const earned = scoreQuestion(q);
              const isFull = earned >= q.points;
              return (
                <article
                  key={q.id}
                  className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-xl bg-rose-50 border border-rose-200 text-xs font-black text-rose-700">
                        {q.numberLabel}
                      </span>
                      <span className="text-xs font-bold text-[#6E4E66]">{q.categoryLabel}</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                      {submitted ? `${earned}/${q.points} điểm` : `${q.points} điểm`}
                    </span>
                  </div>

                  <p className="text-[15px] sm:text-base font-extrabold text-[#3B2335] leading-snug">
                    {q.prompt}
                  </p>

                  {q.excerpt && (
                    <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-3.5 py-2.5 text-sm sm:text-[15px] font-bold text-[#3B2335] italic">
                      {q.excerpt}
                    </div>
                  )}

                  {/* TYPE 1: MCQ */}
                  {q.type === 'mcq' && q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {q.options.map((opt) => {
                        const selected = mcqAnswers[q.id] === opt.key;
                        const isCorrectOpt = opt.key === q.correctKey;
                        let style =
                          'bg-white border-slate-200 text-[#3B2335] hover:bg-slate-50';
                        if (submitted) {
                          if (isCorrectOpt) {
                            style = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                          } else if (selected && !isCorrectOpt) {
                            style = 'bg-rose-50 border-rose-400 text-rose-900';
                          }
                        } else if (selected) {
                          style = `${themeConfig.softBg} ${themeConfig.softBorder} ${themeConfig.accentText} ring-2 ring-pink-300/60`;
                        }
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={submitted}
                            onClick={() => {
                              soundEngine.playClick();
                              setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.key }));
                            }}
                            className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-sm font-bold flex items-start gap-2.5 transition-all ${style}`}
                          >
                            <span className="w-6 h-6 rounded-lg bg-white/90 border border-current/25 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                              {opt.key}
                            </span>
                            <span className="leading-snug">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* TYPE 2: OPEN-VOICE */}
                  {q.type === 'open-voice' && (
                    <div className="space-y-2.5 pt-1">
                      <VoiceTextarea
                        value={openAnswers[q.id] ?? ''}
                        onChange={(val) =>
                          setOpenAnswers((prev) => ({ ...prev, [q.id]: val }))
                        }
                        placeholder="Bé gõ câu trả lời hoặc bấm nút tròn đỏ để nói thành chữ..."
                        rows={3}
                        lang="vi-VN"
                        ariaLabel={q.prompt}
                      />
                      {submitted && (
                        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 space-y-2">
                          <div className="text-xs font-extrabold text-sky-900">
                            Đáp án gợi ý:
                          </div>
                          <div className="text-sm font-bold text-slate-800">
                            {q.sampleAnswer}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="text-xs font-bold text-slate-600">
                              Chấm câu tự luận:
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenSelfApproved((prev) => ({ ...prev, [q.id]: true }))
                              }
                              className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold border ${
                                isFull
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              Đúng ý (+{q.points}đ)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenSelfApproved((prev) => ({ ...prev, [q.id]: false }))
                              }
                              className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold border ${
                                !isFull
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              Cần bổ sung (0đ)
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TYPE 3: WORD-SELECT */}
                  {q.type === 'word-select' && q.wordSelectRows && (
                    <div className="space-y-3 pt-1">
                      {q.wordSelectRows.map((row) => {
                        const key = `${q.id}__${row.id}`;
                        const picked = wordSelectAnswers[key] ?? [];
                        return (
                          <div
                            key={row.id}
                            className="rounded-2xl bg-slate-50/80 border border-slate-200 p-3 space-y-2"
                          >
                            {row.prefix && (
                              <div className="text-xs font-extrabold text-[#6E4E66]">
                                {row.prefix}
                              </div>
                            )}
                            <div className="flex flex-wrap gap-2">
                              {row.tokens.map((tok, tIdx) => {
                                if (tok.nonSelectable) {
                                  return (
                                    <span
                                      key={tIdx}
                                      className="px-1.5 py-2 text-sm font-bold text-slate-600"
                                    >
                                      {tok.text}
                                    </span>
                                  );
                                }
                                const isPicked = picked.includes(tIdx);
                                let chipStyle =
                                  'bg-white border-slate-300 text-[#3B2335] hover:bg-pink-50';
                                if (submitted) {
                                  if (tok.isTarget && isPicked) {
                                    chipStyle =
                                      'bg-emerald-100 border-emerald-500 text-emerald-900 underline decoration-2';
                                  } else if (tok.isTarget && !isPicked) {
                                    chipStyle =
                                      'bg-amber-100 border-amber-500 text-amber-950 underline decoration-2';
                                  } else if (!tok.isTarget && isPicked) {
                                    chipStyle = 'bg-rose-100 border-rose-400 text-rose-900 line-through';
                                  }
                                } else if (isPicked) {
                                  chipStyle =
                                    'bg-pink-600 border-pink-600 text-white shadow-xs';
                                }
                                return (
                                  <button
                                    key={tIdx}
                                    type="button"
                                    disabled={submitted}
                                    onClick={() => toggleWordToken(q.id, row.id, tIdx)}
                                    className={`min-h-[40px] px-3 py-1.5 rounded-xl border-2 text-sm font-extrabold transition-all ${chipStyle}`}
                                  >
                                    {tok.text}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* TYPE 4: MATCH */}
                  {q.type === 'match' && q.matchPairs && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-xs font-bold text-[#6E4E66]">
                        Cách làm: Chạm 1 ô bên trái, rồi chạm ô tương ứng bên phải để ghép cặp.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Left column */}
                        <div className="space-y-2">
                          {q.matchPairs.map((pair, idx) => {
                            const pairedRightId = (matchAnswers[q.id] ?? {})[pair.id];
                            const isActive = matchActiveLeft[q.id] === pair.id;
                            const badgeColor =
                              PAIR_BADGE_COLORS[idx % PAIR_BADGE_COLORS.length];
                            const isCorrectPair = submitted && pairedRightId === pair.id;
                            return (
                              <button
                                key={pair.id}
                                type="button"
                                disabled={submitted}
                                onClick={() => handleSelectMatchLeft(q.id, pair.id)}
                                className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 transition-all ${
                                  submitted
                                    ? isCorrectPair
                                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                      : 'bg-rose-50 border-rose-300 text-rose-900'
                                    : isActive
                                    ? 'bg-pink-600 border-pink-600 text-white shadow-sm'
                                    : pairedRightId
                                    ? badgeColor
                                    : 'bg-white border-slate-200 text-[#3B2335] hover:bg-slate-50'
                                }`}
                              >
                                <span>
                                  <strong>{idx + 1}.</strong> {pair.left}
                                </span>
                                {pairedRightId && !submitted && (
                                  <span
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      clearMatchPair(q.id, pair.id);
                                    }}
                                    className="text-[11px] font-black px-2 py-0.5 rounded-lg bg-white/80 text-slate-700 hover:bg-white"
                                  >
                                    Bỏ nối
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Right column (deterministic shuffled) */}
                        <div className="space-y-2">
                          {(shuffledMatchRightMap[q.id] ?? []).map((item) => {
                            const currentMap = matchAnswers[q.id] ?? {};
                            const pairedLeftIdx = q.matchPairs!.findIndex(
                              (p) => currentMap[p.id] === item.id
                            );
                            const pairedLeft =
                              pairedLeftIdx >= 0 ? q.matchPairs![pairedLeftIdx] : null;
                            const badgeColor =
                              pairedLeftIdx >= 0
                                ? PAIR_BADGE_COLORS[pairedLeftIdx % PAIR_BADGE_COLORS.length]
                                : '';
                            return (
                              <button
                                key={item.id}
                                type="button"
                                disabled={submitted}
                                onClick={() => handleSelectMatchRight(q.id, item.id)}
                                className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 transition-all ${
                                  submitted
                                    ? pairedLeft && pairedLeft.id === item.id
                                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                      : 'bg-slate-50 border-slate-200 text-slate-700'
                                    : pairedLeft
                                    ? badgeColor
                                    : matchActiveLeft[q.id]
                                    ? 'bg-amber-50/70 border-amber-300 text-[#3B2335] hover:bg-amber-100/70'
                                    : 'bg-white border-slate-200 text-[#3B2335] hover:bg-slate-50'
                                }`}
                              >
                                <span>{item.right}</span>
                                {pairedLeft && (
                                  <span className="px-2 py-0.5 rounded-lg bg-white/90 text-xs font-black shrink-0">
                                    ↔ {pairedLeftIdx + 1}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {submitted && (
                        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 text-xs sm:text-sm font-bold text-emerald-900 space-y-1">
                          <div className="font-extrabold">Đáp án nối đúng:</div>
                          {q.matchPairs.map((p, idx) => (
                            <div key={p.id}>
                              {idx + 1}. {p.left} → <strong>{p.right}</strong>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TYPE 5: FILL-BLANKS */}
                  {q.type === 'fill-blanks' && q.blanks && (
                    <div className="space-y-3 pt-1">
                      {q.blanks.map((b) => {
                        const val = (blankAnswers[q.id] ?? {})[b.id] ?? '';
                        const isBlankRight = b.acceptedAnswers.some(
                          (ans) => normalizeVietnamese(ans) === normalizeVietnamese(val)
                        );
                        return (
                          <div
                            key={b.id}
                            className="rounded-2xl bg-slate-50/80 border border-slate-200 p-3 space-y-2"
                          >
                            <div className="flex flex-wrap items-center gap-1.5 text-sm sm:text-[15px] font-bold text-[#3B2335]">
                              <span>{b.before}</span>
                              {b.options ? (
                                <span
                                  className={`inline-flex items-center justify-center min-w-[44px] px-2.5 py-1 rounded-xl border-2 font-black ${
                                    submitted
                                      ? isBlankRight
                                        ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                                        : 'bg-rose-100 border-rose-400 text-rose-900'
                                      : val
                                      ? 'bg-pink-100 border-pink-400 text-pink-900'
                                      : 'bg-white border-dashed border-slate-400 text-slate-400'
                                  }`}
                                >
                                  {val || '___'}
                                </span>
                              ) : (
                                <input
                                  type="text"
                                  disabled={submitted}
                                  value={val}
                                  onChange={(e) =>
                                    setBlankAnswers((prev) => ({
                                      ...prev,
                                      [q.id]: { ...(prev[q.id] ?? {}), [b.id]: e.target.value },
                                    }))
                                  }
                                  placeholder={b.placeholder || 'Nhập từ...'}
                                  className={`min-h-[40px] w-36 sm:w-44 px-3 rounded-xl border-2 text-sm font-extrabold focus:outline-none ${
                                    submitted
                                      ? isBlankRight
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                        : 'bg-rose-50 border-rose-400 text-rose-900'
                                      : 'bg-white border-slate-300 focus:border-pink-400 text-[#3B2335]'
                                  }`}
                                />
                              )}
                              <span>{b.after}</span>
                            </div>

                            {b.options && !submitted && (
                              <div className="flex flex-wrap gap-1.5">
                                {b.options.map((opt) => (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      soundEngine.playClick();
                                      setBlankAnswers((prev) => ({
                                        ...prev,
                                        [q.id]: { ...(prev[q.id] ?? {}), [b.id]: opt },
                                      }));
                                    }}
                                    className={`min-h-[38px] min-w-[44px] px-3 rounded-xl border-2 text-sm font-black transition-all ${
                                      val === opt
                                        ? 'bg-pink-600 text-white border-pink-600'
                                        : 'bg-white text-[#3B2335] border-slate-200 hover:bg-pink-50'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            )}

                            {submitted && !isBlankRight && (
                              <div className="text-xs font-extrabold text-emerald-700">
                                Đáp án đúng: <span className="px-1.5 py-0.5 rounded bg-emerald-100">{b.displayAnswer}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* TYPE 6: TRUE-FALSE */}
                  {q.type === 'true-false' && q.tfRows && (
                    <div className="space-y-2 pt-1">
                      {q.tfRows.map((row) => {
                        const picked = (tfAnswers[q.id] ?? {})[row.id];
                        const isRight = picked === row.answer;
                        return (
                          <div
                            key={row.id}
                            className={`rounded-2xl border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                              submitted
                                ? isRight
                                  ? 'bg-emerald-50/70 border-emerald-300'
                                  : 'bg-rose-50/70 border-rose-300'
                                : 'bg-slate-50/70 border-slate-200'
                            }`}
                          >
                            <div className="text-sm font-bold text-[#3B2335] flex-1">
                              {row.statement}
                              {submitted && (
                                <div className="text-xs font-semibold text-slate-600 mt-1">
                                  Đáp án: <strong>{row.answer}</strong> — {row.explanation}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {(['Đ', 'S'] as const).map((choice) => (
                                <button
                                  key={choice}
                                  type="button"
                                  disabled={submitted}
                                  onClick={() => {
                                    soundEngine.playClick();
                                    setTfAnswers((prev) => ({
                                      ...prev,
                                      [q.id]: { ...(prev[q.id] ?? {}), [row.id]: choice },
                                    }));
                                  }}
                                  className={`w-11 h-11 rounded-xl border-2 text-sm font-black transition-all ${
                                    picked === choice
                                      ? 'bg-pink-600 text-white border-pink-600 shadow-xs'
                                      : 'bg-white text-[#3B2335] border-slate-300 hover:bg-pink-50'
                                  }`}
                                >
                                  {choice}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* EXPLANATION AFTER SUBMIT */}
                  {submitted && (
                    <div
                      className={`rounded-2xl p-3 text-xs sm:text-sm font-semibold flex items-start gap-2 border ${
                        isFull
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      {isFull ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <strong>Giải thích: </strong>
                        {q.explanation}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {/* Jump to Phần B */}
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActivePart('write');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-h-[48px] px-6 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 shadow-sm ${themeConfig.primaryBtn}`}
              >
                Sang Phần B: Kiểm tra Viết (10đ)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* PHẦN B: KIỂM TRA VIẾT (10 ĐIỂM)                                    */}
      {/* =================================================================== */}
      {activePart === 'write' && (
        <div className="space-y-5">
          {/* MỤC I: NGHE – VIẾT CHÍNH TẢ (4 ĐIỂM) */}
          <section className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold text-indigo-600 uppercase">
                  Phần B · Mục I ({exam.dictation.points} điểm)
                </div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#3B2335]">
                  Nghe – viết chính tả: {exam.dictation.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E4E66] font-semibold mt-0.5">
                  {exam.dictation.note}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {[
                  { label: 'Chậm', rate: 0.68 },
                  { label: 'Vừa', rate: 0.82 },
                ].map((spd) => (
                  <button
                    key={spd.label}
                    type="button"
                    onClick={() => setDictationRate(spd.rate)}
                    className={`min-h-[34px] px-3 rounded-xl border text-xs font-extrabold ${
                      Math.abs(dictationRate - spd.rate) < 0.05
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    Tốc độ: {spd.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Audio Reader Controls (Text Hidden by Default) */}
            <div className="rounded-2xl bg-indigo-50/60 border border-indigo-200 p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSpeakFullDictation}
                  className="min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold inline-flex items-center gap-2 shadow-xs transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  Nghe đọc toàn bài
                </button>

                <button
                  type="button"
                  onClick={() => handleSpeakCurrentSentence()}
                  className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-300 text-indigo-800 text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Nghe câu {dictationSentenceIdx + 1}/{exam.dictation.sentences.length}
                </button>

                <button
                  type="button"
                  disabled={dictationSentenceIdx === 0}
                  onClick={() => handleSpeakCurrentSentence(Math.max(0, dictationSentenceIdx - 1))}
                  className="min-h-[44px] px-3 rounded-xl bg-white hover:bg-indigo-50 disabled:opacity-40 border border-indigo-200 text-indigo-800 text-xs font-extrabold inline-flex items-center gap-1"
                >
                  <SkipBack className="w-4 h-4" />
                  Câu trước
                </button>

                <button
                  type="button"
                  disabled={dictationSentenceIdx >= exam.dictation.sentences.length - 1}
                  onClick={() =>
                    handleSpeakCurrentSentence(
                      Math.min(exam.dictation.sentences.length - 1, dictationSentenceIdx + 1)
                    )
                  }
                  className="min-h-[44px] px-3 rounded-xl bg-white hover:bg-indigo-50 disabled:opacity-40 border border-indigo-200 text-indigo-800 text-xs font-extrabold inline-flex items-center gap-1"
                >
                  Câu tiếp
                  <SkipForward className="w-4 h-4" />
                </button>

                {isSpeakingDictation && (
                  <button
                    type="button"
                    onClick={stopDictationSpeech}
                    className="min-h-[44px] px-3.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    <Square className="w-3.5 h-3.5 fill-white" />
                    Dừng đọc
                  </button>
                )}
              </div>

              <div className="text-xs font-semibold text-indigo-900/80">
                Đoạn chính tả đang được <strong>ẩn đi</strong> như lúc thi thật. Bé hãy nghe đọc từng câu để viết ra vở ô li hoặc gõ vào ô dưới đây, sau đó bấm <strong>Hiện đoạn văn đối chiếu</strong> để soát lỗi!
              </div>
            </div>

            {/* Optional typing area */}
            <div>
              <label className="block text-xs font-extrabold text-[#6E4E66] mb-1.5">
                Ô viết chính tả trên máy (không bắt buộc nếu bé viết ra vở ô li):
              </label>
              <textarea
                rows={4}
                value={dictationText}
                onChange={(e) => setDictationText(e.target.value)}
                placeholder="Bé nghe đọc rồi gõ bài chính tả vào đây (hoặc viết ra giấy rồi đối chiếu)..."
                className="w-full rounded-2xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none p-3.5 text-sm sm:text-base font-medium text-[#2D1B2A] leading-relaxed"
              />
            </div>

            {/* Reveal Dictation Text for Checking */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowDictationRef((v) => !v);
                }}
                className="min-h-[42px] px-4 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
              >
                {showDictationRef ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showDictationRef
                  ? 'Ẩn đoạn văn đối chiếu'
                  : 'Hiện đoạn văn đối chiếu (kiểm tra lỗi chính tả)'}
              </button>

              {showDictationRef && (
                <div className="rounded-2xl bg-[#FFFDF8] border border-amber-300 p-4 space-y-2.5">
                  <div className="text-center font-display text-base font-black text-[#3B2335]">
                    {exam.dictation.title}
                  </div>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#2D1B2A] font-medium indent-6">
                    {highlightErrorProneText(
                      exam.dictation.sentences.join(' '),
                      exam.dictation.errorProneWords
                    )}
                  </p>
                  <div className="text-xs font-bold text-amber-800 pt-1">
                    Chú ý các chữ dễ sai (được tô vàng):{' '}
                    {exam.dictation.errorProneWords.join(', ')}.
                  </div>
                </div>
              )}
            </div>

            {/* Dictation Error Scoring Selector */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
              <div className="text-xs sm:text-sm font-extrabold text-[#3B2335]">
                Chấm điểm bài Nghe – viết theo số lỗi chính tả:{' '}
                <span className="text-indigo-700 tabular-nums">{dictationScore}/4 điểm</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DICTATION_SCORE_CHOICES.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setDictationScore(opt.score);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-left transition-all ${
                      dictationScore === opt.score
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-white text-[#3B2335] border-slate-200 hover:bg-indigo-50'
                    }`}
                  >
                    <div className="text-xs font-black">{opt.label}</div>
                    <div
                      className={`text-[11px] font-bold ${
                        dictationScore === opt.score ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {opt.sub}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* MỤC II: VIẾT ĐOẠN VĂN (6 ĐIỂM) */}
          <section className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
            <div>
              <div className="text-xs font-extrabold text-indigo-600 uppercase">
                Phần B · Mục II ({exam.essay.points} điểm)
              </div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#3B2335]">
                Viết đoạn văn tả, kể theo yêu cầu
              </h2>
            </div>

            <div className="rounded-2xl bg-rose-50/60 border border-rose-200 p-4 space-y-2">
              <p className="text-sm sm:text-base font-extrabold text-[#3B2335]">
                Đề bài: {exam.essay.prompt}
              </p>
              <div className="text-xs font-extrabold text-rose-700 pt-1">Gợi ý viết câu:</div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm font-semibold text-[#5A3A53]">
                {exam.essay.outlinePrompts.map((hint, idx) => (
                  <li key={idx}>{hint}</li>
                ))}
              </ul>
            </div>

            <VoiceTextarea
              value={essayText}
              onChange={setEssayText}
              placeholder="Bé viết đoạn văn 3–5 câu vào đây hoặc bấm nút tròn đỏ để đọc câu văn thành chữ..."
              rows={6}
              lang="vi-VN"
              ariaLabel={exam.essay.prompt}
            />

            {/* Sample Essay Toggle */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowSampleEssay((v) => !v);
                }}
                className="min-h-[40px] px-3.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5"
              >
                {showSampleEssay ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showSampleEssay ? 'Ẩn đoạn văn mẫu tham khảo' : 'Xem đoạn văn mẫu tham khảo'}
              </button>

              {showSampleEssay && (
                <div className="rounded-2xl bg-[#FFFDF8] border border-amber-200 p-4 space-y-1.5">
                  <div className="text-xs font-extrabold text-amber-800 uppercase">
                    Bài văn mẫu tham khảo (Lớp 2)
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#2D1B2A] font-medium indent-6">
                    {exam.essay.sampleEssay}
                  </p>
                </div>
              )}
            </div>

            {/* Parent Rubric for Essay (6đ) */}
            <div className="rounded-2xl bg-emerald-50/55 border border-emerald-200/80 p-3.5 sm:p-4 space-y-2.5">
              <div className="text-xs sm:text-sm font-extrabold text-emerald-900">
                Bảng chấm điểm Viết đoạn văn (Bố mẹ chấm cùng bé):{' '}
                <span className="tabular-nums">{essayTotal}/6 điểm</span>
              </div>
              <div className="space-y-2">
                {exam.essay.rubric.map((item) => {
                  const val = essayScores[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl border border-emerald-200/70 px-3 py-2"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#3B2335]">
                        {item.label}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[0, 1, 2].map((pt) => (
                          <button
                            key={pt}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setEssayScores((prev) => ({ ...prev, [item.id]: pt }));
                            }}
                            className={`min-h-[36px] min-w-[44px] px-2.5 rounded-lg text-xs font-extrabold tabular-nums border transition-colors ${
                              val === pt
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
                            }`}
                          >
                            {pt}đ
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* STICKY / BOTTOM SUBMIT BAR */}
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-bold text-[#6E4E66]">
          {submitted ? (
            <span className="text-emerald-700 font-extrabold inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Đã chấm: Đọc {readScore}/10đ · Viết {writeScore}/10đ
            </span>
          ) : (
            <span>
              Kiểm tra kỹ cả <strong>Phần A (Đọc)</strong> và <strong>Phần B (Viết)</strong> trước khi nộp bài nhé!
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          {activePart === 'write' && (
            <button
              type="button"
              onClick={() => {
                setActivePart('read');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[46px] px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-sm font-extrabold text-slate-700"
            >
              Xem lại Phần A
            </button>
          )}
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmitExam}
              className={`min-h-[48px] px-6 rounded-2xl text-sm sm:text-base font-extrabold shadow-sm inline-flex items-center gap-2 ${themeConfig.primaryBtn}`}
            >
              <CheckCircle2 className="w-5 h-5" />
              Nộp bài & Chấm điểm
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetryExam}
              className="min-h-[46px] px-5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-extrabold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại đề này
            </button>
          )}
        </div>
      </div>

      {/* Unused icon check avoidance: XCircle used only if needed, keep clean */}
      <span className="hidden" aria-hidden="true">
        <XCircle className="w-0 h-0" />
      </span>
    </div>
  );
};
