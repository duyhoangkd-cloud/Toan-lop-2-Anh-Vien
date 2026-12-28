import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  VietnameseQuestion,
  VietnameseUnit,
} from '../types';
import { PinkRibbonBow } from './PinkRibbonBow';
import { CompanionAvatar } from './CompanionAvatar';
import { VietnameseVisual } from './VietnameseVisuals';
import { VoiceTextarea } from './VoiceTextarea';
import { FireworksOverlay } from './FireworksOverlay';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface VietnameseSessionProps {
  unit: VietnameseUnit;
  onExit: () => void;
  onCompleteUnit: (
    unitId: string,
    completedCount: number,
    totalCount: number
  ) => { earnedStars: number; goldStarsAwarded: number };
}

function normalizeVietnamese(str: string): string {
  return str
    .normalize('NFC')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function renderFormattedText(text: string): React.ReactNode {
  // Supports **bold** highlight for exact exam bold phrases (e.g. **Trước nhà**)
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-extrabold text-[#BE185D] underline decoration-[#F9A8D4] decoration-2 underline-offset-4">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

// Deterministic shuffle per question ID so match right-column is never trivially aligned 1-to-1
function shuffleDeterministic<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 100000;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const MATCH_COLORS = [
  'bg-[#FFE4EE] border-[#EC4899] text-[#9D174D]',
  'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]',
  'bg-[#E0F2FE] border-[#0284C7] text-[#075985]',
  'bg-[#ECFDF5] border-[#10B981] text-[#065F46]',
  'bg-[#F3E8FF] border-[#9333EA] text-[#6B21A8]',
];

export const VietnameseSession: React.FC<VietnameseSessionProps> = ({
  unit,
  onExit,
  onCompleteUnit,
}) => {
  const { profile, childName, titledChildName, themeConfig, t } = usePersonalization();
  const isMockExam =
    unit.category === 'exam-1' ||
    unit.category === 'exam-2' ||
    Boolean(unit.examDurationMinutes);
  const initialExamSeconds = (unit.examDurationMinutes ?? 35) * 60;
  const [examSecondsLeft, setExamSecondsLeft] = useState<number>(initialExamSeconds);
  const [examPaused, setExamPaused] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showPassage, setShowPassage] = useState(Boolean(unit.passage));
  const [isSpeakingText, setIsSpeakingText] = useState(false);

  // Per-question interaction states stored by question.id
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string[]>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<string, Record<string, string>>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<string, 'Đ' | 'S'>>>({});
  const [wordSelectAnswers, setWordSelectAnswers] = useState<Record<string, Record<string, number[]>>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<string, string>>>({});
  const [selectedLeftMatch, setSelectedLeftMatch] = useState<string | null>(null);
  const [groupSortAnswers, setGroupSortAnswers] = useState<Record<string, Record<string, string>>>({});
  const [selectedSortWord, setSelectedSortWord] = useState<string | null>(null);
  const [sentenceOrderAnswers, setSentenceOrderAnswers] = useState<Record<string, Record<string, number[]>>>({});
  const [openTexts, setOpenTexts] = useState<Record<string, string>>({});
  const [dictationHidden, setDictationHidden] = useState<Record<string, boolean>>({});
  const [dictationTexts, setDictationTexts] = useState<Record<string, string>>({});

  // Checked status per question: 'correct' | 'wrong' | 'completed'
  const [checkedStatus, setCheckedStatus] = useState<
    Record<string, 'correct' | 'wrong' | 'completed'>
  >({});
  const [showHint, setShowHint] = useState(false);

  // Fireworks & Summary modal
  const [miniBurstKey, setMiniBurstKey] = useState(0);
  const [miniBurstActive, setMiniBurstActive] = useState(false);
  const [summaryResult, setSummaryResult] = useState<{
    completedCount: number;
    totalCount: number;
    earnedStars: number;
    goldStarsAwarded: number;
  } | null>(null);

  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const question: VietnameseQuestion = unit.questions[currentIdx];
  const totalCount = unit.questions.length;
  const currentStatus = checkedStatus[question.id];

  // Clean up speechSynthesis on unmount or question change
  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    speechRef.current = null;
    setIsSpeakingText(false);
  };

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    setShowHint(false);
    setSelectedLeftMatch(null);
    setSelectedSortWord(null);
    stopSpeaking();
  }, [currentIdx]);

  // Countdown timer for mock exam mode (e.g. 35 minutes)
  useEffect(() => {
    if (!isMockExam || examPaused || summaryResult) return;
    if (examSecondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setExamSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isMockExam, examPaused, summaryResult, examSecondsLeft]);

  const formattedExamClock = useMemo(() => {
    const mins = Math.floor(examSecondsLeft / 60);
    const secs = examSecondsLeft % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [examSecondsLeft]);

  const speakVietnamese = (text: string, rate = 0.9) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeakingText) {
      stopSpeaking();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'vi-VN';
    utter.rate = rate;
    utter.onend = () => setIsSpeakingText(false);
    utter.onerror = () => setIsSpeakingText(false);
    speechRef.current = utter;
    setIsSpeakingText(true);
    window.speechSynthesis.speak(utter);
  };

  const triggerMiniCelebration = () => {
    soundEngine.playCorrect();
    setMiniBurstKey((k) => k + 1);
    setMiniBurstActive(true);
    window.setTimeout(() => setMiniBurstActive(false), 1800);
  };

  // Shuffled right-hand match options for the current question
  const shuffledRightPairs = useMemo(() => {
    if (!question.matchPairs) return [];
    return shuffleDeterministic(question.matchPairs, question.id);
  }, [question]);

  // --- CHECK HANDLERS ---
  const handleCheckCurrent = () => {
    soundEngine.playClick();

    if (question.type === 'mcq' || question.type === 'multi-mcq') {
      const picked = [...(mcqAnswers[question.id] ?? [])].sort();
      const expected = [...(question.correctKeys ?? [])].sort();
      const isRight =
        picked.length === expected.length &&
        picked.every((k, idx) => k === expected[idx]);
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: isRight ? 'correct' : 'wrong',
      }));
      if (isRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'fill-blanks' && question.blanks) {
      const map = blankAnswers[question.id] ?? {};
      const allRight = question.blanks.every((b) => {
        const val = normalizeVietnamese(map[b.id] ?? '');
        return b.acceptedAnswers.some((ans) => normalizeVietnamese(ans) === val);
      });
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'true-false-table' && question.tfRows) {
      const map = tfAnswers[question.id] ?? {};
      const allRight = question.tfRows.every((r) => map[r.id] === r.answer);
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'word-select' && question.wordSelectRows) {
      const map = wordSelectAnswers[question.id] ?? {};
      const allRight = question.wordSelectRows.every((row) => {
        const picked = [...(map[row.id] ?? [])].sort((a, b) => a - b);
        const expected = row.tokens
          .map((t, idx) => (t.isTarget ? idx : -1))
          .filter((idx) => idx >= 0);
        return (
          picked.length === expected.length &&
          picked.every((v, idx) => v === expected[idx])
        );
      });
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'match' && question.matchPairs) {
      const map = matchAnswers[question.id] ?? {};
      const allRight = question.matchPairs.every((p) => map[p.id] === p.id);
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'group-sort' && question.groupSort) {
      const map = groupSortAnswers[question.id] ?? {};
      const allRight = question.groupSort.items.every(
        (item) => map[item.text] === item.groupId
      );
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'sentence-order' && question.sentenceOrderRows) {
      const map = sentenceOrderAnswers[question.id] ?? {};
      const allRight = question.sentenceOrderRows.every((row) => {
        const pickedIndices = map[row.id] ?? [];
        if (pickedIndices.length !== row.orderedTokens.length) return false;
        const built = pickedIndices.map((idx) => row.givenTokens[idx]);
        return built.every(
          (tok, idx) =>
            normalizeVietnamese(tok) === normalizeVietnamese(row.orderedTokens[idx])
        );
      });
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'open-voice' || question.type === 'dictation') {
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: 'completed',
      }));
      triggerMiniCelebration();
    }
  };

  const handleRetryCurrent = () => {
    soundEngine.playClick();
    setCheckedStatus((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
  };

  const handleFinishSession = () => {
    stopSpeaking();
    const completedCount = unit.questions.filter((q) => {
      const st = checkedStatus[q.id];
      return st === 'correct' || st === 'completed';
    }).length;

    const { earnedStars, goldStarsAwarded } = onCompleteUnit(
      unit.id,
      completedCount,
      totalCount
    );
    soundEngine.playVictory();
    setSummaryResult({
      completedCount,
      totalCount,
      earnedStars,
      goldStarsAwarded,
    });
  };

  const completedSoFar = unit.questions.filter(
    (q) => checkedStatus[q.id] === 'correct' || checkedStatus[q.id] === 'completed'
  ).length;

  // Companion speech bubble message
  const melodyMessage = useMemo(() => {
    if (currentStatus === 'correct') {
      return `Tuyệt vời quá ${titledChildName} ơi! Con trả lời chính xác rồi đó! 🌟`;
    }
    if (currentStatus === 'completed') {
      return `${childName} chăm chỉ lắm! Con hãy đối chiếu bài làm với gợi ý bên dưới để học thêm ý hay nhé!`;
    }
    if (currentStatus === 'wrong') {
      return `Gần đúng rồi ${childName} ơi! ${themeConfig.companionName} đã mở hướng dẫn chi tiết bên dưới, con xem lại rồi bấm "Làm lại câu này" nhé!`;
    }
    if (question.type === 'open-voice') {
      return 'Câu tự luận này con bấm nút tròn màu đỏ để nói bằng giọng Việt hoặc gõ phím đều được nhé!';
    }
    if (question.type === 'dictation') {
      return `Con có thể bấm "Đọc to" để nghe rồi luyện viết thật cẩn thận từng chữ nhé ${childName}!`;
    }
    return `${titledChildName} đọc thật kĩ đề bài rồi chọn đáp án nhé! ${themeConfig.companionName} luôn cổ vũ con!`;
  }, [currentStatus, question.type, childName, titledChildName, themeConfig.companionName]);

  // --- SUMMARY SCREEN ---
  if (summaryResult) {
    const scoreTen =
      summaryResult.totalCount > 0
        ? Math.round((summaryResult.completedCount / summaryResult.totalCount) * 100) / 10
        : 0;
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-pop">
        <FireworksOverlay active mode="full" />
        <div className={`relative bg-white/95 border-2 ${themeConfig.softBorder} rounded-[32px] p-6 sm:p-8 shadow-lg text-center space-y-6`}>
          {profile.theme === 'girl' && (
            <PinkRibbonBow className="w-12 h-10 absolute -top-4 right-5" />
          )}

          <div className={`w-28 h-28 mx-auto rounded-3xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-2`}>
            <CompanionAvatar
              className="w-full h-full object-contain animate-mascot-float"
            />
          </div>

          <div className="space-y-2">
            <p className={`text-sm font-extrabold ${themeConfig.accentText}`}>{unit.badge}</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
              Chúc mừng {titledChildName}!
            </h2>
            <p className="text-base font-semibold text-[#5E4357]">
              Con đã hoàn thành {isMockExam ? 'đề thi thử' : 'bài học'}{' '}
              <span className={`font-extrabold ${themeConfig.accentText}`}>{unit.title}</span>!
            </p>
          </div>

          {/* Earned Stars */}
          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-11 h-11 transition-transform ${
                  s <= summaryResult.earnedStars
                    ? 'text-[#F59E0B] fill-[#F59E0B] scale-110'
                    : 'text-[#F3D5E2]'
                }`}
              />
            ))}
          </div>

          <div
            className={`grid ${
              isMockExam ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'
            } gap-3 max-w-lg mx-auto`}
          >
            <div className="rounded-2xl bg-[#FFF5F8] border border-[#FBCFE8] p-4">
              <p className="text-xs font-bold text-[#7A5670]">Số câu hoàn thành</p>
              <p className="text-2xl font-extrabold text-[#BE185D] tabular-nums mt-1">
                {summaryResult.completedCount}/{summaryResult.totalCount}
              </p>
            </div>
            {isMockExam && (
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] p-4">
                <p className="text-xs font-bold text-[#047857]">Điểm quy đổi</p>
                <p className="text-2xl font-extrabold text-[#059669] tabular-nums mt-1">
                  {scoreTen}/10
                </p>
              </div>
            )}
            <div className="rounded-2xl bg-[#FEF9C3] border border-[#FDE047] p-4">
              <p className="text-xs font-bold text-[#92400E]">Sao thưởng nhận được</p>
              <p className="text-2xl font-extrabold text-[#B45309] tabular-nums mt-1">
                +{summaryResult.goldStarsAwarded} ⭐
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSummaryResult(null);
                setCurrentIdx(0);
              }}
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#FFF5F8] hover:bg-[#FFE4EE] border border-[#F8C8DC] text-[#5E4357] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Xem lại bài làm
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onExit();
              }}
              className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#EC4899] hover:bg-[#DB2777] text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(236,72,153,0.3)] inline-flex items-center gap-2 transition-colors"
            >
              Về danh sách Tiếng Việt
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-5 animate-pop">
      <FireworksOverlay active={miniBurstActive} mode="mini" burstKey={miniBurstKey} />

      {/* TOP BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            stopSpeaking();
            onExit();
          }}
          className="min-h-[44px] px-4 py-2 rounded-2xl bg-white/95 hover:bg-[#FFE4EE]/70 border border-[#F8C8DC] text-[#3B2335] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#EC4899]" />
          Quay lại Tiếng Việt
        </button>

        <div className="flex items-center gap-2.5">
          {unit.passage && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowPassage((s) => !s);
              }}
              className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#FDF2F8] hover:bg-[#FCE7F3] border border-[#F9A8D4] text-[#BE185D] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>{showPassage ? 'Thu gọn bài đọc' : 'Mở bài đọc'}</span>
              {showPassage ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
          <span className="px-3.5 py-2 rounded-2xl bg-white/95 border border-[#F8C8DC] text-sm font-extrabold text-[#5E4357] tabular-nums">
            Đã hoàn thành: {completedSoFar}/{totalCount}
          </span>
        </div>
      </div>

      {/* UNIT HEADER STRIP */}
      <section className="rounded-3xl bg-gradient-to-r from-[#F472B6] via-[#EC4899] to-[#DB2777] text-white p-4 sm:p-5 shadow-[0_8px_24px_rgba(236,72,153,0.2)] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <p className="text-xs sm:text-sm font-bold text-white/90">
            {unit.badge} · {unit.sourceLabel}
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
            {unit.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isMockExam && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setExamPaused((p) => !p);
              }}
              title={examPaused ? 'Tiếp tục đếm giờ' : 'Tạm dừng đồng hồ thi thử'}
              className={`inline-flex items-center gap-1.5 text-sm font-extrabold rounded-xl px-3 py-1.5 border tabular-nums transition-colors ${
                examSecondsLeft === 0
                  ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                  : examSecondsLeft <= 300
                  ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FDA4AF]'
                  : 'bg-white/20 hover:bg-white/30 text-white border-white/35'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>
                {examSecondsLeft === 0 ? 'Hết giờ' : formattedExamClock}
              </span>
              {examSecondsLeft > 0 &&
                (examPaused ? (
                  <Play className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                ))}
            </button>
          )}
          <div className="text-sm font-extrabold bg-white/20 border border-white/30 rounded-xl px-3.5 py-1.5 tabular-nums">
            Câu {currentIdx + 1} / {totalCount}
          </div>
        </div>
      </section>

      {/* COLLAPSIBLE READING PASSAGE CARD */}
      {unit.passage && showPassage && (
        <section className="bg-white/95 border-2 border-[#F8C8DC] rounded-[28px] p-5 sm:p-7 shadow-[0_8px_24px_rgba(244,114,182,0.1)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FCE4EE]">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#BE185D]">
              <BookOpen className="w-4 h-4" />
              <span>Đọc thầm văn bản</span>
            </div>
            <button
              type="button"
              onClick={() =>
                speakVietnamese(
                  `${unit.passage!.title}. ${unit.passage!.paragraphs.join(' ')}`,
                  0.92
                )
              }
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FFF5F8] hover:bg-[#FFE4EE] border border-[#FBCFE8] text-[#BE185D] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              {isSpeakingText ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  Dừng đọc
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  Nghe đọc bài
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {unit.passage.visualId && (
              <div className="lg:col-span-5">
                <VietnameseVisual visualId={unit.passage.visualId} />
              </div>
            )}
            <div
              className={`${
                unit.passage.visualId ? 'lg:col-span-7' : 'lg:col-span-12'
              } space-y-3`}
            >
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#2B1B27] text-center">
                {unit.passage.title}
              </h2>
              <div className="space-y-2.5 text-[15px] sm:text-[17px] font-medium text-[#3B2335] leading-[1.8]">
                {unit.passage.paragraphs.map((p, idx) => (
                  <p key={idx} className="indent-6">
                    {p}
                  </p>
                ))}
              </div>
              {unit.passage.author && (
                <p className="text-right text-sm font-bold italic text-[#7A5670] pt-1">
                  ({unit.passage.author})
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* QUESTION NAVIGATOR BAR */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {unit.questions.map((q, idx) => {
          const st = checkedStatus[q.id];
          const isCurrent = idx === currentIdx;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCurrentIdx(idx);
              }}
              className={`min-w-[40px] h-10 px-2.5 rounded-xl font-extrabold text-sm tabular-nums transition-all shrink-0 border-2 ${
                isCurrent
                  ? 'bg-[#EC4899] text-white border-[#BE185D] shadow-xs'
                  : st === 'correct' || st === 'completed'
                  ? 'bg-[#ECFDF5] text-[#047857] border-[#6EE7B7]'
                  : st === 'wrong'
                  ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FDA4AF]'
                  : 'bg-white text-[#5E4357] border-[#F8C8DC] hover:border-[#F472B6]'
              }`}
              title={q.numberLabel}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE: Question Card (Left) + Princess Melody Companion (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* QUESTION CARD */}
        <article className="lg:col-span-8 relative bg-white/95 border-2 border-[#F8C8DC] rounded-[28px] p-5 sm:p-7 shadow-[0_10px_28px_rgba(244,114,182,0.12)] space-y-5">
          {profile.theme === 'girl' && (
            <PinkRibbonBow className="w-10 h-9 absolute -top-3.5 -right-2" />
          )}

          {/* Section & Number Header */}
          <div className="space-y-1.5 pr-6">
            <p className="text-xs sm:text-sm font-extrabold text-[#EC4899]">
              {question.sectionLabel}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#2B1B27] leading-snug whitespace-pre-line">
              <span className="text-[#BE185D]">{question.numberLabel}.</span>{' '}
              {renderFormattedText(question.prompt)}
            </h3>
            {question.excerpt && (
              <div className="mt-2 rounded-2xl bg-[#FFF5F8] border border-[#FBCFE8] px-4 py-3 text-base sm:text-lg font-semibold text-[#3B2335] whitespace-pre-line leading-relaxed">
                {renderFormattedText(question.excerpt)}
              </div>
            )}
          </div>

          {/* Question-specific SVG Visual (never duplicates passage visual unless explicitly set) */}
          {question.visualId && (
            <div className="max-w-md mx-auto">
              <VietnameseVisual visualId={question.visualId} />
            </div>
          )}

          {/* === WIDGET 1: MCQ & MULTI-MCQ === */}
          {(question.type === 'mcq' || question.type === 'multi-mcq') && question.options && (
            <div className="grid grid-cols-1 gap-2.5">
              {question.options.map((opt) => {
                const selectedKeys = mcqAnswers[question.id] ?? [];
                const isSelected = selectedKeys.includes(opt.key);
                const isCorrectOpt = question.correctKeys?.includes(opt.key);

                let styleClass =
                  'bg-[#FFF9FB] border-[#F8C8DC] text-[#2B1B27] hover:border-[#F472B6] hover:bg-[#FFF0F5]';
                if (currentStatus) {
                  if (isCorrectOpt) {
                    styleClass = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
                  } else if (isSelected && !isCorrectOpt) {
                    styleClass = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]';
                  }
                } else if (isSelected) {
                  styleClass = 'bg-[#FFE4EE] border-[#EC4899] text-[#9D174D] shadow-xs';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={Boolean(currentStatus)}
                    onClick={() => {
                      soundEngine.playClick();
                      setMcqAnswers((prev) => {
                        const existing = prev[question.id] ?? [];
                        if (question.type === 'multi-mcq') {
                          const next = existing.includes(opt.key)
                            ? existing.filter((k) => k !== opt.key)
                            : [...existing, opt.key];
                          return { ...prev, [question.id]: next };
                        }
                        return { ...prev, [question.id]: [opt.key] };
                      });
                    }}
                    className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 font-bold text-[15px] sm:text-base transition-all flex items-start gap-3 ${styleClass}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-extrabold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#EC4899] text-white'
                          : 'bg-white border border-[#F8C8DC] text-[#BE185D]'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* === WIDGET 2: FILL-BLANKS === */}
          {question.type === 'fill-blanks' && question.blanks && (
            <div className="space-y-3.5">
              {question.wordBank && (
                <div className="rounded-2xl bg-[#FEF9C3]/70 border border-[#FDE047] px-4 py-2.5 flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm font-extrabold text-[#92400E]">
                    Từ gợi ý:
                  </span>
                  {question.wordBank.map((w) => (
                    <span
                      key={w}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#FCD34D] text-sm font-bold text-[#78350F]"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              )}

              <div className="space-y-3">
                {question.blanks.map((blank) => {
                  const val = blankAnswers[question.id]?.[blank.id] ?? '';
                  const isBlankRight =
                    currentStatus &&
                    blank.acceptedAnswers.some(
                      (a) => normalizeVietnamese(a) === normalizeVietnamese(val)
                    );

                  return (
                    <div
                      key={blank.id}
                      className="rounded-2xl bg-[#FFF9FB] border border-[#F8C8DC] p-3.5 sm:p-4 text-[15px] sm:text-base font-semibold text-[#2B1B27] leading-relaxed flex flex-wrap items-center gap-2"
                    >
                      {blank.before && <span>{blank.before}</span>}

                      {blank.options ? (
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          {blank.options.map((opt) => {
                            const picked = val === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                disabled={Boolean(currentStatus)}
                                onClick={() => {
                                  soundEngine.playClick();
                                  setBlankAnswers((prev) => ({
                                    ...prev,
                                    [question.id]: {
                                      ...(prev[question.id] ?? {}),
                                      [blank.id]: opt,
                                    },
                                  }));
                                }}
                                className={`min-w-[40px] px-3 py-1.5 rounded-xl border-2 font-extrabold text-sm sm:text-base transition-all ${
                                  picked
                                    ? currentStatus
                                      ? isBlankRight
                                        ? 'bg-[#10B981] text-white border-[#059669]'
                                        : 'bg-[#F43F5E] text-white border-[#E11D48]'
                                      : 'bg-[#EC4899] text-white border-[#BE185D]'
                                    : 'bg-white text-[#5E4357] border-[#F8C8DC] hover:border-[#F472B6]'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </span>
                      ) : (
                        <input
                          type="text"
                          disabled={Boolean(currentStatus)}
                          value={val}
                          onChange={(e) => {
                            const nextVal = e.target.value;
                            setBlankAnswers((prev) => ({
                              ...prev,
                              [question.id]: {
                                ...(prev[question.id] ?? {}),
                                [blank.id]: nextVal,
                              },
                            }));
                          }}
                          placeholder={blank.placeholder ?? 'Điền vào đây...'}
                          className={`min-w-[140px] flex-1 max-w-[240px] rounded-xl border-2 px-3 py-1.5 text-base font-bold focus:outline-none ${
                            currentStatus
                              ? isBlankRight
                                ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                                : 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]'
                              : 'bg-white border-[#F8C8DC] focus:border-[#EC4899] text-[#2B1B27]'
                          }`}
                        />
                      )}

                      {blank.after && <span>{blank.after}</span>}

                      {currentStatus && !isBlankRight && (
                        <span className="text-xs sm:text-sm font-extrabold text-[#047857] bg-[#ECFDF5] px-2.5 py-0.5 rounded-lg">
                          Đáp án: {blank.displayAnswer}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* === WIDGET 3: TRUE / FALSE TABLE === */}
          {question.type === 'true-false-table' && question.tfRows && (
            <div className="space-y-2.5">
              {question.tfRows.map((row) => {
                const picked = tfAnswers[question.id]?.[row.id];
                const isRowRight = currentStatus && picked === row.answer;
                return (
                  <div
                    key={row.id}
                    className={`rounded-2xl border-2 p-3.5 sm:p-4 space-y-2 transition-colors ${
                      currentStatus
                        ? isRowRight
                          ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                          : 'bg-[#FFF1F2] border-[#FDA4AF]'
                        : 'bg-[#FFF9FB] border-[#F8C8DC]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-[15px] sm:text-base font-semibold text-[#2B1B27] leading-relaxed">
                        {row.statement}
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        {(['Đ', 'S'] as const).map((choice) => (
                          <button
                            key={choice}
                            type="button"
                            disabled={Boolean(currentStatus)}
                            onClick={() => {
                              soundEngine.playClick();
                              setTfAnswers((prev) => ({
                                ...prev,
                                [question.id]: {
                                  ...(prev[question.id] ?? {}),
                                  [row.id]: choice,
                                },
                              }));
                            }}
                            className={`w-12 h-11 rounded-xl border-2 font-extrabold text-base transition-all ${
                              picked === choice
                                ? 'bg-[#EC4899] text-white border-[#BE185D]'
                                : 'bg-white text-[#5E4357] border-[#F8C8DC] hover:border-[#F472B6]'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>
                    {currentStatus && (
                      <p className="text-xs sm:text-sm font-bold text-[#4A2F43]">
                        Đáp án <span className="text-[#BE185D]">{row.answer}</span>: {row.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* === WIDGET 4: WORD-SELECT (Underline words in sentence / odd-one-out) === */}
          {question.type === 'word-select' && question.wordSelectRows && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-[#7A5670]">
                Chạm vào từ ngữ cần gạch chân (bấm lần nữa để bỏ chọn):
              </p>
              {question.wordSelectRows.map((row) => {
                const selectedIndices = wordSelectAnswers[question.id]?.[row.id] ?? [];
                return (
                  <div
                    key={row.id}
                    className="rounded-2xl bg-[#FFF9FB] border border-[#F8C8DC] p-3.5 sm:p-4 flex flex-wrap items-center gap-2"
                  >
                    {row.prefix && (
                      <span className="font-extrabold text-[#BE185D] mr-1">{row.prefix}</span>
                    )}
                    {row.tokens.map((tok, tIdx) => {
                      if (tok.nonSelectable) {
                        return (
                          <span key={tIdx} className="text-base font-semibold text-[#5E4357]">
                            {tok.text}
                          </span>
                        );
                      }
                      const isPicked = selectedIndices.includes(tIdx);
                      let chipClass =
                        'bg-white border-[#F8C8DC] text-[#2B1B27] hover:border-[#F472B6]';
                      if (currentStatus) {
                        if (tok.isTarget && isPicked) {
                          chipClass = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] underline decoration-2';
                        } else if (tok.isTarget && !isPicked) {
                          chipClass = 'bg-[#FEF9C3] border-[#F59E0B] text-[#92400E] underline decoration-2';
                        } else if (!tok.isTarget && isPicked) {
                          chipClass = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239] line-through';
                        }
                      } else if (isPicked) {
                        chipClass =
                          'bg-[#FFE4EE] border-[#EC4899] text-[#9D174D] underline decoration-2 underline-offset-4';
                      }

                      return (
                        <button
                          key={tIdx}
                          type="button"
                          disabled={Boolean(currentStatus)}
                          onClick={() => {
                            soundEngine.playClick();
                            setWordSelectAnswers((prev) => {
                              const rowMap = prev[question.id] ?? {};
                              const existing = rowMap[row.id] ?? [];
                              const next = existing.includes(tIdx)
                                ? existing.filter((i) => i !== tIdx)
                                : [...existing, tIdx];
                              return {
                                ...prev,
                                [question.id]: { ...rowMap, [row.id]: next },
                              };
                            });
                          }}
                          className={`px-3 py-1.5 rounded-xl border-2 text-base font-bold transition-all ${chipClass}`}
                        >
                          {tok.text}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          )}

          {/* === WIDGET 5: MATCHING COLUMNS === */}
          {question.type === 'match' && question.matchPairs && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-[#7A5670]">
                Bước 1: Chạm 1 ô bên trái → Bước 2: Chạm ô tương ứng bên phải để nối cặp!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {/* Left Column */}
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#BE185D]">
                    Cột A
                  </p>
                  {question.matchPairs.map((pair, idx) => {
                    const pairedRightId = matchAnswers[question.id]?.[pair.id];
                    const colorClass = pairedRightId
                      ? MATCH_COLORS[idx % MATCH_COLORS.length]
                      : selectedLeftMatch === pair.id
                      ? 'bg-[#FFE4EE] border-[#EC4899] text-[#9D174D] ring-2 ring-[#F9A8D4]'
                      : 'bg-white border-[#F8C8DC] text-[#2B1B27] hover:border-[#F472B6]';

                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={Boolean(currentStatus)}
                        onClick={() => {
                          soundEngine.playClick();
                          setSelectedLeftMatch(pair.id);
                        }}
                        className={`w-full text-left rounded-2xl border-2 px-3.5 py-3 text-sm sm:text-[15px] font-bold transition-all flex items-center justify-between gap-2 ${colorClass}`}
                      >
                        <span>{pair.left}</span>
                        {pairedRightId && (
                          <span className="w-6 h-6 rounded-full bg-white/80 text-xs font-extrabold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column (Shuffled) */}
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#7E22CE]">
                    Cột B
                  </p>
                  {shuffledRightPairs.map((pair) => {
                    const map = matchAnswers[question.id] ?? {};
                    const linkedLeftIndex = question.matchPairs!.findIndex(
                      (l) => map[l.id] === pair.id
                    );
                    const colorClass =
                      linkedLeftIndex >= 0
                        ? MATCH_COLORS[linkedLeftIndex % MATCH_COLORS.length]
                        : 'bg-white border-[#DDD6FE] text-[#2B1B27] hover:border-[#A855F7]';

                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={Boolean(currentStatus)}
                        onClick={() => {
                          if (!selectedLeftMatch) return;
                          soundEngine.playClick();
                          setMatchAnswers((prev) => {
                            const existing = { ...(prev[question.id] ?? {}) };
                            // Remove any previous link pointing to this right id
                            for (const [lk, rv] of Object.entries(existing)) {
                              if (rv === pair.id) delete existing[lk];
                            }
                            existing[selectedLeftMatch] = pair.id;
                            return { ...prev, [question.id]: existing };
                          });
                          setSelectedLeftMatch(null);
                        }}
                        className={`w-full text-left rounded-2xl border-2 px-3.5 py-3 text-sm sm:text-[15px] font-bold transition-all flex items-center justify-between gap-2 ${colorClass}`}
                      >
                        <span>{pair.right}</span>
                        {linkedLeftIndex >= 0 && (
                          <span className="w-6 h-6 rounded-full bg-white/80 text-xs font-extrabold flex items-center justify-center shrink-0">
                            {linkedLeftIndex + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* === WIDGET 6: GROUP SORT === */}
          {question.type === 'group-sort' && question.groupSort && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-bold text-[#7A5670]">
                Chạm vào 1 từ bên dưới rồi chạm vào nhóm thích hợp để xếp từ vào giỏ nhé!
              </p>

              {/* Unassigned Word Bank */}
              <div className="flex flex-wrap gap-2 p-3.5 rounded-2xl bg-[#FFF5F8] border border-[#FBCFE8] min-h-[58px]">
                {question.groupSort.items
                  .filter((item) => !groupSortAnswers[question.id]?.[item.text])
                  .map((item) => (
                    <button
                      key={item.text}
                      type="button"
                      disabled={Boolean(currentStatus)}
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedSortWord(
                          selectedSortWord === item.text ? null : item.text
                        );
                      }}
                      className={`px-3.5 py-2 rounded-xl border-2 font-extrabold text-sm sm:text-base transition-all ${
                        selectedSortWord === item.text
                          ? 'bg-[#EC4899] text-white border-[#BE185D] scale-105'
                          : 'bg-white text-[#2B1B27] border-[#F8C8DC] hover:border-[#F472B6]'
                      }`}
                    >
                      {item.text}
                    </button>
                  ))}
                {question.groupSort.items.every(
                  (item) => Boolean(groupSortAnswers[question.id]?.[item.text])
                ) && (
                  <span className="text-sm font-bold text-[#059669]">
                    {childName} đã xếp hết tất cả các từ vào 2 nhóm rồi!
                  </span>
                )}
              </div>

              {/* Target Baskets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {question.groupSort.groups.map((grp, gIdx) => {
                  const placed = question.groupSort!.items.filter(
                    (it) => groupSortAnswers[question.id]?.[it.text] === grp.id
                  );
                  return (
                    <div
                      key={grp.id}
                      onClick={() => {
                        if (!selectedSortWord || currentStatus) return;
                        soundEngine.playClick();
                        setGroupSortAnswers((prev) => ({
                          ...prev,
                          [question.id]: {
                            ...(prev[question.id] ?? {}),
                            [selectedSortWord]: grp.id,
                          },
                        }));
                        setSelectedSortWord(null);
                      }}
                      className={`rounded-2xl border-2 p-4 space-y-3 min-h-[120px] cursor-pointer transition-all ${
                        selectedSortWord
                          ? 'border-dashed border-[#EC4899] bg-[#FFF0F5]'
                          : gIdx === 0
                          ? 'border-[#BAE6FD] bg-[#F0F9FF]'
                          : 'border-[#FDE68A] bg-[#FFFBEB]'
                      }`}
                    >
                      <p className="text-sm font-extrabold text-[#2B1B27]">
                        {grp.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {placed.map((it) => {
                          const isItemRight = it.groupId === grp.id;
                          return (
                            <button
                              key={it.text}
                              type="button"
                              disabled={Boolean(currentStatus)}
                              onClick={(e) => {
                                e.stopPropagation();
                                soundEngine.playClick();
                                setGroupSortAnswers((prev) => {
                                  const next = { ...(prev[question.id] ?? {}) };
                                  delete next[it.text];
                                  return { ...prev, [question.id]: next };
                                });
                              }}
                              className={`px-3 py-1.5 rounded-xl border-2 text-sm font-extrabold ${
                                currentStatus
                                  ? isItemRight
                                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                                    : 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]'
                                  : 'bg-white border-[#F8C8DC] text-[#3B2335]'
                              }`}
                            >
                              {it.text} ×
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* === WIDGET 7: SENTENCE ORDER === */}
          {question.type === 'sentence-order' && question.sentenceOrderRows && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-bold text-[#7A5670]">
                Chạm từng thẻ từ bên dưới theo đúng thứ tự để ghép thành câu hoàn chỉnh (chạm thẻ đã ghép để gỡ ra):
              </p>
              {question.sentenceOrderRows.map((row) => {
                const pickedIndices = sentenceOrderAnswers[question.id]?.[row.id] ?? [];
                return (
                  <div
                    key={row.id}
                    className="rounded-2xl bg-[#FFF9FB] border border-[#F8C8DC] p-4 space-y-3"
                  >
                    {row.label && (
                      <p className="text-sm font-extrabold text-[#BE185D]">{row.label}</p>
                    )}

                    {/* Constructed Sentence Strip */}
                    <div className="min-h-[54px] rounded-xl bg-white border-2 border-dashed border-[#F472B6] px-3 py-2 flex flex-wrap items-center gap-1.5">
                      {pickedIndices.length === 0 ? (
                        <span className="text-sm font-medium text-[#A78B9F]">
                          Chạm các từ bên dưới để xếp thành câu...
                        </span>
                      ) : (
                        pickedIndices.map((tokIdx, pos) => (
                          <button
                            key={`${tokIdx}-${pos}`}
                            type="button"
                            disabled={Boolean(currentStatus)}
                            onClick={() => {
                              soundEngine.playClick();
                              setSentenceOrderAnswers((prev) => {
                                const rowMap = prev[question.id] ?? {};
                                const next = (rowMap[row.id] ?? []).filter((_, i) => i !== pos);
                                return {
                                  ...prev,
                                  [question.id]: { ...rowMap, [row.id]: next },
                                };
                              });
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#FFE4EE] border border-[#EC4899] text-[#9D174D] font-extrabold text-sm sm:text-base"
                          >
                            {row.givenTokens[tokIdx]}
                          </button>
                        ))
                      )}
                    </div>

                    {/* Available Word Chips */}
                    <div className="flex flex-wrap gap-2">
                      {row.givenTokens.map((tok, idx) => {
                        const used = pickedIndices.includes(idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={used || Boolean(currentStatus)}
                            onClick={() => {
                              soundEngine.playClick();
                              setSentenceOrderAnswers((prev) => {
                                const rowMap = prev[question.id] ?? {};
                                return {
                                  ...prev,
                                  [question.id]: {
                                    ...rowMap,
                                    [row.id]: [...(rowMap[row.id] ?? []), idx],
                                  },
                                };
                              });
                            }}
                            className={`px-3 py-1.5 rounded-xl border-2 font-bold text-sm sm:text-base transition-all ${
                              used
                                ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#CBD5E1] cursor-not-allowed'
                                : 'bg-white border-[#F8C8DC] text-[#2B1B27] hover:border-[#EC4899]'
                            }`}
                          >
                            {tok}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* === WIDGET 8: DICTATION (NGHE VIẾT) === */}
          {question.type === 'dictation' && question.dictationLines && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    speakVietnamese(
                      `${question.dictationTitle ?? ''}. ${question.dictationLines!.join('. ')}`,
                      0.78
                    )
                  }
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#EC4899] hover:bg-[#DB2777] text-white font-extrabold text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                >
                  {isSpeakingText ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      Dừng đọc
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      Nghe đọc chậm để viết
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setDictationHidden((prev) => ({
                      ...prev,
                      [question.id]: !prev[question.id],
                    }));
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFF5F8] hover:bg-[#FFE4EE] border border-[#F8C8DC] text-[#BE185D] font-extrabold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  {dictationHidden[question.id] ? (
                    <>
                      <Eye className="w-4 h-4" />
                      Hiện bài mẫu để dò lỗi
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4" />
                      Ẩn bài mẫu để nghe viết
                    </>
                  )}
                </button>
              </div>

              {!dictationHidden[question.id] && (
                <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 sm:p-5 space-y-2">
                  {question.dictationTitle && (
                    <p className="font-display text-lg font-extrabold text-[#92400E] text-center">
                      {question.dictationTitle}
                    </p>
                  )}
                  <div
                    className={`space-y-1 text-[15px] sm:text-base font-semibold text-[#3B2335] leading-relaxed ${
                      question.dictationPoem ? 'text-center' : ''
                    }`}
                  >
                    {question.dictationLines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  {question.dictationAuthor && (
                    <p className="text-right text-sm font-bold italic text-[#92400E] pt-1">
                      ({question.dictationAuthor})
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs sm:text-sm font-bold text-[#7A5670] block">
                  {childName} có thể viết ra vở ô li hoặc gõ luyện chính tả tại đây:
                </label>
                <textarea
                  rows={5}
                  value={dictationTexts[question.id] ?? ''}
                  onChange={(e) =>
                    setDictationTexts((prev) => ({
                      ...prev,
                      [question.id]: e.target.value,
                    }))
                  }
                  placeholder="Gõ bài chính tả tại đây (hoặc viết vào vở ô li rồi bấm Hoàn thành bên dưới)..."
                  className="w-full rounded-2xl border-2 border-[#F8C8DC] focus:border-[#EC4899] bg-white px-4 py-3 text-base font-medium text-[#2B1B27] focus:outline-none leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* === WIDGET 9: OPEN-ENDED / ESSAY WITH iOS VOICE-TO-TEXT === */}
          {question.type === 'open-voice' && (
            <div className="space-y-3.5">
              {question.guidePrompts && question.guidePrompts.length > 0 && (
                <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 space-y-1.5">
                  <p className="text-xs sm:text-sm font-extrabold text-[#92400E]">
                    Gợi ý tìm ý (từ đề bài):
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm font-semibold text-[#5C3D2E]">
                    {question.guidePrompts.map((g, idx) => (
                      <li key={idx}>{g}</li>
                    ))}
                  </ul>
                </div>
              )}

              <VoiceTextarea
                value={openTexts[question.id] ?? ''}
                onChange={(val) =>
                  setOpenTexts((prev) => ({ ...prev, [question.id]: val }))
                }
                rows={question.sampleAnswers ? 6 : 4}
                ariaLabel={`Câu trả lời cho ${question.numberLabel}`}
              />
            </div>
          )}

          {/* HINT TOGGLE */}
          {!currentStatus && (
            <div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowHint((h) => !h);
                }}
                className="text-sm font-bold text-[#BE185D] hover:text-[#9D174D] inline-flex items-center gap-1.5"
              >
                <HelpCircle className="w-4 h-4" />
                {showHint ? 'Ẩn phương pháp giải' : `Xem phương pháp giải của ${themeConfig.companionName}`}
              </button>
              {showHint && (
                <div className="mt-2 rounded-2xl bg-[#FEF9C3]/70 border border-[#FDE047] px-4 py-3 text-sm font-semibold text-[#78350F]">
                  {question.methodHint}
                </div>
              )}
            </div>
          )}

          {/* ACTION BUTTONS ROW */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#FCE4EE]">
            <div className="flex flex-wrap items-center gap-2.5">
              {!currentStatus ? (
                <button
                  type="button"
                  onClick={handleCheckCurrent}
                  className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#EC4899] hover:bg-[#DB2777] text-white font-extrabold text-sm sm:text-base shadow-[0_6px_14px_rgba(236,72,153,0.28)] active:scale-[0.98] transition-all inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  {question.type === 'open-voice'
                    ? 'Xem gợi ý & Hoàn thành'
                    : question.type === 'dictation'
                    ? 'Em đã viết xong!'
                    : 'Kiểm tra đáp án'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRetryCurrent}
                  className="min-h-[46px] px-4 py-2 rounded-2xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#92400E] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Làm lại câu này
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  soundEngine.playClick();
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
                className="min-h-[46px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#FFF5F8] border border-[#F8C8DC] text-[#5E4357] font-extrabold text-sm disabled:opacity-40 inline-flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Câu trước
              </button>

              {currentIdx < totalCount - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCurrentIdx((i) => Math.min(totalCount - 1, i + 1));
                  }}
                  className="min-h-[46px] px-4 py-2 rounded-xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-extrabold text-sm inline-flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  Câu tiếp theo
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishSession}
                  className="min-h-[46px] px-5 py-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#EC4899] text-white font-extrabold text-sm inline-flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Hoàn thành & Nhận sao
                </button>
              )}
            </div>
          </div>

          {/* DETAILED SOLUTION & SAMPLE ESSAYS PANEL */}
          {currentStatus && (
            <div
              className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 animate-pop ${
                currentStatus === 'wrong'
                  ? 'bg-[#FFF1F2] border-[#FDA4AF]'
                  : 'bg-[#ECFDF5] border-[#6EE7B7]'
              }`}
            >
              <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base text-[#2B1B27]">
                <Sparkles className="w-5 h-5 text-[#EC4899]" />
                <span>
                  {currentStatus === 'correct'
                    ? 'Chính xác! Lời giải chi tiết:'
                    : currentStatus === 'completed'
                    ? 'Lời giải & Gợi ý tham khảo từ đề bài:'
                    : 'Chưa đúng hết rồi — con xem hướng dẫn chi tiết nhé:'}
                </span>
              </div>

              <p className="text-sm font-semibold text-[#5E4357]">
                <strong className="text-[#3B2335]">Phương pháp giải:</strong> {question.methodHint}
              </p>

              <p className="text-sm sm:text-[15px] font-bold text-[#2B1B27] whitespace-pre-line leading-relaxed">
                {question.detailedSolution}
              </p>

              {question.sampleAnswers && question.sampleAnswers.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  {question.sampleAnswers.map((sample, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/95 border border-[#A7F3D0] p-3.5 space-y-1"
                    >
                      <p className="text-xs sm:text-sm font-extrabold text-[#047857]">
                        {sample.title}
                      </p>
                      <p className="text-sm font-medium text-[#2B1B27] leading-relaxed">
                        {sample.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </article>

        {/* THEME-SYNCED COMPANION SIDEBAR */}
        <aside className="lg:col-span-4 space-y-4">
          <div className={`bg-white/95 border-2 ${themeConfig.softBorder} rounded-[28px] p-5 shadow-sm text-center space-y-3`}>
            <div className={`w-36 h-36 sm:w-44 sm:h-44 mx-auto rounded-3xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-2 flex items-center justify-center`}>
              <CompanionAvatar
                className="w-full h-full object-contain animate-mascot-float select-none"
              />
            </div>

            <div className={`rounded-2xl ${themeConfig.softBg} border ${themeConfig.softBorder} p-3.5 text-left`}>
              <p className={`text-xs font-extrabold ${themeConfig.accentText} mb-1`}>
                {themeConfig.companionName} nhắn {childName}:
              </p>
              <p className="text-sm font-semibold text-[#3B2335] leading-relaxed">
                {t(melodyMessage)}
              </p>
            </div>

            <button
              type="button"
              onClick={handleFinishSession}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#92400E] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
              Nộp bài & Nhận sao thưởng
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
