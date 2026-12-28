import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Music,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EnglishQuestion, EnglishUnit } from '../types';
import { EnglishArt } from './EnglishArt';
import { VoiceTextarea } from './VoiceTextarea';
import { CompanionAvatar } from './CompanionAvatar';
import { PinkRibbonBow } from './PinkRibbonBow';
import { FireworksOverlay } from './FireworksOverlay';
import { soundEngine } from '../utils/sound';
import {
  isEnglishSpeechSupported,
  speakEnglish,
  stopEnglishSpeech,
} from '../utils/englishSpeech';
import { usePersonalization } from '../context/PersonalizationContext';

interface EnglishSessionProps {
  unit: EnglishUnit;
  onExit: () => void;
  onCompleteUnit: (
    unitId: string,
    completedCount: number,
    totalCount: number
  ) => { earnedStars: number; goldStarsAwarded: number };
}

function normalizeEnglish(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.!?,]/g, '')
    .replace(/\s+/g, ' ');
}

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
  'bg-[#F3E8FF] border-[#9333EA] text-[#581C87]',
  'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]',
  'bg-[#E0F2FE] border-[#0284C7] text-[#075985]',
  'bg-[#ECFDF5] border-[#10B981] text-[#065F46]',
  'bg-[#FFE4EE] border-[#EC4899] text-[#9D174D]',
];

export const EnglishSession: React.FC<EnglishSessionProps> = ({
  unit,
  onExit,
  onCompleteUnit,
}) => {
  const { profile, childName, titledChildName, themeConfig } = usePersonalization();
  const hasStudyContent = Boolean(
    (unit.vocab && unit.vocab.length > 0) || unit.chant || unit.song || unit.story
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [showStudyPanel, setShowStudyPanel] = useState(hasStudyContent);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [speechSupported] = useState(() => isEnglishSpeechSupported());

  // Per-question user answers keyed by question.id
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, string[]>>({});
  const [multiSelectAnswers, setMultiSelectAnswers] = useState<Record<string, number[]>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<string, 'tick' | 'cross'>>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<string, Record<string, string>>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<string, string>>>({});
  const [selectedLeftMatch, setSelectedLeftMatch] = useState<string | null>(null);
  const [voiceTexts, setVoiceTexts] = useState<Record<string, string>>({});

  // Checked status per question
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

  const question: EnglishQuestion = unit.questions[currentIdx];
  const totalCount = unit.questions.length;
  const currentStatus = checkedStatus[question.id];

  const handleStopAudio = () => {
    stopEnglishSpeech();
    setSpeakingKey(null);
  };

  const handleSpeak = (key: string, text: string, rate = 0.85) => {
    if (speakingKey === key) {
      handleStopAudio();
      return;
    }
    setSpeakingKey(key);
    speakEnglish(text, {
      rate,
      onStart: () => setSpeakingKey(key),
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    });
  };

  useEffect(() => {
    return () => stopEnglishSpeech();
  }, []);

  useEffect(() => {
    setShowHint(false);
    setSelectedLeftMatch(null);
    handleStopAudio();
  }, [currentIdx]);

  const triggerMiniCelebration = () => {
    soundEngine.playCorrect();
    setMiniBurstKey((k) => k + 1);
    setMiniBurstActive(true);
    window.setTimeout(() => setMiniBurstActive(false), 1800);
  };

  const shuffledRightPairs = useMemo(() => {
    if (!question.matchPairs) return [];
    return shuffleDeterministic(question.matchPairs, question.id);
  }, [question]);

  // --- CHECK HANDLER ---
  const handleCheckCurrent = () => {
    soundEngine.playClick();

    if (question.type === 'listen-choice' || question.type === 'mcq') {
      const picked = [...(choiceAnswers[question.id] ?? [])].sort();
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

    if (question.type === 'multi-select' && question.selectableWords) {
      const picked = [...(multiSelectAnswers[question.id] ?? [])].sort((a, b) => a - b);
      const expected = question.selectableWords
        .map((w, idx) => (w.isTarget ? idx : -1))
        .filter((idx) => idx >= 0);
      const isRight =
        picked.length === expected.length &&
        picked.every((val, idx) => val === expected[idx]);
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: isRight ? 'correct' : 'wrong',
      }));
      if (isRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (question.type === 'true-false' && question.tfItems) {
      const map = tfAnswers[question.id] ?? {};
      const allRight = question.tfItems.every((item) => map[item.id] === item.answer);
      setCheckedStatus((prev) => ({
        ...prev,
        [question.id]: allRight ? 'correct' : 'wrong',
      }));
      if (allRight) triggerMiniCelebration();
      else soundEngine.playWrong();
      return;
    }

    if (
      (question.type === 'fill-blanks' || question.type === 'rearrange') &&
      question.blanks
    ) {
      const map = blankAnswers[question.id] ?? {};
      const allRight = question.blanks.every((b) => {
        const val = normalizeEnglish(map[b.id] ?? '');
        if (!val) return false;
        return b.acceptedAnswers.some((ans) => normalizeEnglish(ans) === val);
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

    if (question.type === 'voice-speak') {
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
    handleStopAudio();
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

  const canCheckCurrent = useMemo(() => {
    if (currentStatus) return false;
    if (question.type === 'listen-choice' || question.type === 'mcq') {
      return (choiceAnswers[question.id]?.length ?? 0) > 0;
    }
    if (question.type === 'multi-select') {
      return (multiSelectAnswers[question.id]?.length ?? 0) > 0;
    }
    if (question.type === 'true-false' && question.tfItems) {
      const map = tfAnswers[question.id] ?? {};
      return question.tfItems.every((it) => Boolean(map[it.id]));
    }
    if (
      (question.type === 'fill-blanks' || question.type === 'rearrange') &&
      question.blanks
    ) {
      const map = blankAnswers[question.id] ?? {};
      return question.blanks.some((b) => (map[b.id] ?? '').trim().length > 0);
    }
    if (question.type === 'match' && question.matchPairs) {
      const map = matchAnswers[question.id] ?? {};
      return Object.keys(map).length > 0;
    }
    if (question.type === 'voice-speak') {
      return true;
    }
    return false;
  }, [
    currentStatus,
    question,
    choiceAnswers,
    multiSelectAnswers,
    tfAnswers,
    blankAnswers,
    matchAnswers,
  ]);

  const companionMessage = useMemo(() => {
    if (currentStatus === 'correct') {
      return `Wonderful! Tuyệt vời quá ${titledChildName} ơi! Con làm chính xác rồi! 🌟`;
    }
    if (currentStatus === 'completed') {
      return `Great job ${childName}! Con hãy bấm loa nghe lại câu mẫu và đọc to thêm một lần nữa cho thật chuẩn nhé!`;
    }
    if (currentStatus === 'wrong') {
      return `Gần đúng rồi ${childName} ơi! ${themeConfig.companionName} đã mở đáp án gợi ý bên dưới, con xem kĩ rồi bấm "Làm lại câu này" nhé!`;
    }
    if (question.type === 'listen-choice') {
      return `Con bấm nút loa màu tím để nghe thật rõ tiếng Anh, có thể bấm "Nghe chậm" rồi chọn tranh đúng nhé ${childName}!`;
    }
    if (question.type === 'true-false') {
      return `Mỗi bức tranh đều có loa riêng đó! Con bấm nghe từng câu rồi chọn ✓ (Đúng) hoặc ✗ (Sai) nhé!`;
    }
    if (question.type === 'voice-speak') {
      return `Phần luyện nói này ${childName} bấm nút tròn màu đỏ để nói bằng tiếng Anh (en-US) hoặc gõ câu trả lời vào ô đều được nhé!`;
    }
    if (question.type === 'match') {
      return `Con có thể bấm biểu tượng loa nhỏ ở Cột A để nghe từ, rồi chạm Cột A → chạm tranh tương ứng ở Cột B nhé!`;
    }
    return `${titledChildName} quan sát tranh và đọc kĩ yêu cầu nhé! ${themeConfig.companionName} luôn đồng hành cùng con!`;
  }, [currentStatus, question.type, childName, titledChildName, themeConfig.companionName]);

  // --- SUMMARY SCREEN ---
  if (summaryResult) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-pop">
        <FireworksOverlay active mode="full" />
        <div
          className={`relative bg-white/95 border-2 ${themeConfig.softBorder} rounded-[32px] p-6 sm:p-8 shadow-lg text-center space-y-6`}
        >
          {profile.theme === 'girl' && (
            <PinkRibbonBow className="w-12 h-10 absolute -top-4 right-5" />
          )}

          <div
            className={`w-28 h-28 mx-auto rounded-3xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-2`}
          >
            <CompanionAvatar className="w-full h-full object-contain animate-mascot-float" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-extrabold text-[#7C3AED]">{unit.badge}</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
              Well done, {titledChildName}!
            </h2>
            <p className="text-base font-semibold text-[#5E4357]">
              Con đã hoàn thành bài học{' '}
              <span className="font-extrabold text-[#6D28D9]">{unit.title}</span>!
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
                    : 'text-[#E2E8F0]'
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-4">
              <p className="text-xs font-bold text-[#6D28D9]">Số bài hoàn thành</p>
              <p className="text-2xl font-extrabold text-[#5B21B6] tabular-nums mt-1">
                {summaryResult.completedCount}/{summaryResult.totalCount}
              </p>
            </div>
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
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#DDD6FE] text-[#5B21B6] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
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
              className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(124,58,237,0.3)] inline-flex items-center gap-2 transition-colors"
            >
              Về danh sách Tiếng Anh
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
            handleStopAudio();
            onExit();
          }}
          className={`min-h-[44px] px-4 py-2 rounded-2xl bg-white/95 hover:bg-[#F5F3FF] border ${themeConfig.softBorder} text-[#2B1B27] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 shadow-xs transition-colors`}
        >
          <ArrowLeft className="w-5 h-5 text-[#7C3AED]" />
          Quay lại Tiếng Anh
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasStudyContent && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowStudyPanel((s) => !s);
              }}
              className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#DDD6FE] text-[#6D28D9] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {showStudyPanel
                  ? unit.story
                    ? 'Thu gọn Truyện Phil & Sue'
                    : 'Thu gọn Từ vựng & Bài hát'
                  : unit.story
                  ? 'Mở Truyện Phil & Sue'
                  : 'Mở Từ vựng & Bài hát'}
              </span>
              {showStudyPanel ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
          <span
            className={`px-3.5 py-2 rounded-2xl bg-white/95 border ${themeConfig.softBorder} text-sm font-extrabold text-[#4A2F43] tabular-nums`}
          >
            Đã hoàn thành: {completedSoFar}/{totalCount}
          </span>
        </div>
      </div>

      {/* UNIT HEADER STRIP */}
      <section className="rounded-3xl bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#7C3AED] text-white p-4 sm:p-5 shadow-[0_8px_24px_rgba(124,58,237,0.22)] space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs sm:text-sm font-bold text-white/90">
              {unit.badge} · {unit.sourcePages}
              {unit.phonicsLabel ? ` · ${unit.phonicsLabel}` : ''}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
              {unit.title}
            </h1>
            <p className="text-sm font-semibold text-white/90">{unit.subtitleVi}</p>
          </div>
          <div className="text-sm font-extrabold bg-white/20 border border-white/30 rounded-xl px-3.5 py-1.5 tabular-nums shrink-0">
            Bài {currentIdx + 1} / {totalCount}
          </div>
        </div>

        {unit.patternSentence && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/20">
            <p className="text-sm sm:text-[15px] font-bold text-white">
              Mẫu câu trọng tâm:{' '}
              <span className="font-extrabold underline decoration-white/60 underline-offset-4">
                {unit.patternSentence}
              </span>
            </p>
            {speechSupported && (
              <button
                type="button"
                onClick={() =>
                  handleSpeak(
                    `pattern-${unit.id}`,
                    unit.patternAudio ?? unit.patternSentence!,
                    0.85
                  )
                }
                className="min-h-[36px] px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30 border border-white/35 text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                {speakingKey === `pattern-${unit.id}` ? (
                  <>
                    <VolumeX className="w-4 h-4" />
                    Dừng nghe
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    Nghe mẫu câu
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </section>

      {/* COLLAPSIBLE STUDY PANEL: VOCABULARY + CHANT + SONG + PHIL & SUE STORY */}
      {hasStudyContent && showStudyPanel && (
        <section className="bg-white/95 border-2 border-[#DDD6FE] rounded-[28px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(124,58,237,0.1)] space-y-5">
          {/* 1. VOCABULARY FLASHCARDS */}
          {unit.vocab && unit.vocab.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#5B21B6] inline-flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#7C3AED]" />
                  Listen and repeat — Từ vựng trọng tâm (Chạm loa để nghe phát âm)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {unit.vocab.map((item) => {
                  const key = `vocab-${unit.id}-${item.word}`;
                  const isPlaying = speakingKey === key;
                  return (
                    <div
                      key={item.word}
                      className={`rounded-2xl border-2 p-3.5 flex flex-col justify-between gap-3 transition-all ${
                        isPlaying
                          ? 'bg-[#F5F3FF] border-[#7C3AED] shadow-sm'
                          : 'bg-[#FAFAFE] border-[#EDE9FE] hover:border-[#C4B5FD]'
                      }`}
                    >
                      <div className="rounded-xl overflow-hidden bg-white border border-[#EDE9FE] p-1">
                        <EnglishArt id={item.illustrationId} className="w-full h-24" />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display text-lg font-extrabold text-[#2B1B27] leading-tight">
                            {item.word}
                          </p>
                          <p className="text-xs font-bold text-[#7C3AED]">{item.phonetic}</p>
                          <p className="text-sm font-semibold text-[#5E4357]">
                            {item.meaningVi}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSpeak(key, item.word, 0.82)}
                          aria-label={`Nghe phát âm từ ${item.word}`}
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all active:scale-95 ${
                            isPlaying
                              ? 'bg-[#7C3AED] text-white shadow-sm'
                              : 'bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#6D28D9]'
                          }`}
                        >
                          {isPlaying ? (
                            <VolumeX className="w-5 h-5" />
                          ) : (
                            <Volume2 className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. CHANT & SONG */}
          {(unit.chant || unit.song) && (
            <div
              className={`grid grid-cols-1 ${
                unit.chant && unit.song ? 'md:grid-cols-2' : ''
              } gap-4`}
            >
              {unit.chant && (
                <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#92400E] inline-flex items-center gap-1.5">
                      <Music className="w-4 h-4 text-[#D97706]" />
                      {unit.chant.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          `chant-${unit.id}`,
                          unit.chant!.lines.join('. '),
                          0.82
                        )
                      }
                      className="min-h-[34px] px-3 py-1 rounded-xl bg-white hover:bg-[#FEF3C7] border border-[#FCD34D] text-[#92400E] font-extrabold text-xs inline-flex items-center gap-1.5 transition-colors"
                    >
                      {speakingKey === `chant-${unit.id}` ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          Dừng
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Nghe đọc nhịp
                        </>
                      )}
                    </button>
                  </div>
                  <div className="space-y-1 text-sm sm:text-[15px] font-bold text-[#78350F] leading-relaxed">
                    {unit.chant.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              )}

              {unit.song && (
                <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#065F46] inline-flex items-center gap-1.5">
                      <Music className="w-4 h-4 text-[#059669]" />
                      {unit.song.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          `song-${unit.id}`,
                          unit.song!.lines.join('. '),
                          0.84
                        )
                      }
                      className="min-h-[34px] px-3 py-1 rounded-xl bg-white hover:bg-[#D1FAE5] border border-[#6EE7B7] text-[#065F46] font-extrabold text-xs inline-flex items-center gap-1.5 transition-colors"
                    >
                      {speakingKey === `song-${unit.id}` ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          Dừng
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Nghe lời bài hát
                        </>
                      )}
                    </button>
                  </div>
                  <div className="space-y-1 text-sm sm:text-[15px] font-bold text-[#064E3B] leading-relaxed">
                    {unit.song.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. PHIL & SUE COMIC STORY (Review 1–4) */}
          {unit.story && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#5B21B6] inline-flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#7C3AED]" />
                  {unit.story.title}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      `story-all-${unit.id}`,
                      unit.story!.frames.map((f) => f.speakerText).join('. '),
                      0.83
                    )
                  }
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
                >
                  {speakingKey === `story-all-${unit.id}` ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      Dừng đọc truyện
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      Nghe cả truyện
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {unit.story.frames.map((frame) => {
                  const key = `story-${unit.id}-${frame.frameNumber}`;
                  const isPlaying = speakingKey === key;
                  return (
                    <div
                      key={frame.frameNumber}
                      className={`rounded-2xl border-2 p-3.5 space-y-2.5 transition-all ${
                        isPlaying
                          ? 'bg-[#F5F3FF] border-[#7C3AED]'
                          : 'bg-[#FAFAFE] border-[#EDE9FE]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#EDE9FE] text-[#5B21B6] text-xs font-extrabold">
                          Tranh {frame.frameNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSpeak(key, frame.speakerText, 0.82)}
                          className="min-h-[32px] px-2.5 py-1 rounded-xl bg-white hover:bg-[#EDE9FE] border border-[#DDD6FE] text-[#6D28D9] text-xs font-extrabold inline-flex items-center gap-1 transition-colors"
                        >
                          {isPlaying ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                          Nghe
                        </button>
                      </div>
                      <div className="rounded-xl overflow-hidden bg-white border border-[#EDE9FE] p-1">
                        <EnglishArt id={frame.illustrationId} className="w-full h-28" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm sm:text-[15px] font-extrabold text-[#2B1B27] leading-snug">
                          “{frame.speakerText}”
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[#64748B]">
                          {frame.captionVi}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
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
              className={`min-w-[42px] h-10 px-2.5 rounded-xl font-extrabold text-sm tabular-nums transition-all shrink-0 border-2 ${
                isCurrent
                  ? 'bg-[#7C3AED] text-white border-[#5B21B6] shadow-xs'
                  : st === 'correct' || st === 'completed'
                  ? 'bg-[#ECFDF5] text-[#047857] border-[#6EE7B7]'
                  : st === 'wrong'
                  ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FDA4AF]'
                  : 'bg-white text-[#4A2F43] border-[#DDD6FE] hover:border-[#A78BFA]'
              }`}
              title={`${q.exerciseLabel} — ${q.prompt}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE: Question Card (Left) + Companion Sidebar (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* QUESTION CARD */}
        <article className="lg:col-span-8 relative bg-white/95 border-2 border-[#DDD6FE] rounded-[28px] p-5 sm:p-7 shadow-[0_10px_28px_rgba(124,58,237,0.1)] space-y-5">
          {profile.theme === 'girl' && (
            <PinkRibbonBow className="w-10 h-9 absolute -top-3.5 -right-2" />
          )}

          {/* Exercise Header */}
          <div className="space-y-1.5 pr-6">
            <p className="text-xs sm:text-sm font-extrabold text-[#7C3AED]">
              {question.sectionLabel} · {question.exerciseLabel}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2B1B27] leading-snug">
              {question.prompt}
            </h2>
            <p className="text-sm sm:text-[15px] font-semibold text-[#5E4357] leading-relaxed">
              {question.promptVi}
            </p>
          </div>

          {/* Optional Single Question Illustration */}
          {question.illustrationId && (
            <div className="max-w-xs mx-auto rounded-2xl bg-[#FAFAFE] border-2 border-[#EDE9FE] p-2">
              <EnglishArt id={question.illustrationId} className="w-full h-36" />
            </div>
          )}

          {/* === WIDGET 1: LISTEN-CHOICE === */}
          {question.type === 'listen-choice' && question.options && (
            <div className="space-y-4">
              {/* Audio Player Bar */}
              {question.audioText && (
                <div className="rounded-2xl bg-[#F5F3FF] border-2 border-[#DDD6FE] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(`q-audio-${question.id}`, question.audioText!, 0.84)
                      }
                      className={`min-h-[48px] px-4 py-2.5 rounded-2xl font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-all active:scale-95 ${
                        speakingKey === `q-audio-${question.id}`
                          ? 'bg-[#5B21B6] text-white shadow-md'
                          : 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-[0_4px_12px_rgba(124,58,237,0.3)]'
                      }`}
                    >
                      {speakingKey === `q-audio-${question.id}` ? (
                        <>
                          <VolumeX className="w-5 h-5" />
                          Đang phát... (Dừng)
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-5 h-5" />
                          Nghe phát âm
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(`q-slow-${question.id}`, question.audioText!, 0.66)
                      }
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#EDE9FE] border border-[#C4B5FD] text-[#6D28D9] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                      Nghe chậm
                    </button>
                  </div>

                  {!speechSupported && (
                    <span className="text-xs font-bold text-[#92400E] bg-[#FEF3C7] px-2.5 py-1 rounded-lg">
                      Trình duyệt không hỗ trợ đọc âm thanh tự động
                    </span>
                  )}
                </div>
              )}

              {/* Choice Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {question.options.map((opt) => {
                  const isSelected = (choiceAnswers[question.id] ?? []).includes(opt.key);
                  const isCorrectOpt = question.correctKeys?.includes(opt.key);

                  let cardClass =
                    'bg-[#FAFAFE] border-[#DDD6FE] text-[#2B1B27] hover:border-[#8B5CF6] hover:bg-[#F5F3FF]';
                  if (currentStatus) {
                    if (isCorrectOpt) {
                      cardClass = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
                    } else if (isSelected && !isCorrectOpt) {
                      cardClass = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]';
                    }
                  } else if (isSelected) {
                    cardClass =
                      'bg-[#EDE9FE] border-[#7C3AED] text-[#5B21B6] ring-2 ring-[#C4B5FD]';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={Boolean(currentStatus)}
                      onClick={() => {
                        soundEngine.playClick();
                        setChoiceAnswers((prev) => ({
                          ...prev,
                          [question.id]: [opt.key],
                        }));
                      }}
                      className={`rounded-2xl border-2 p-3.5 text-left transition-all flex flex-col items-center gap-2.5 ${cardClass}`}
                    >
                      <div className="w-full flex items-center justify-between">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-sm ${
                            isSelected
                              ? 'bg-[#7C3AED] text-white'
                              : 'bg-white border border-[#DDD6FE] text-[#6D28D9]'
                          }`}
                        >
                          {opt.key.toUpperCase()}
                        </span>
                        {currentStatus && isCorrectOpt && (
                          <span className="text-xs font-extrabold text-[#047857] bg-[#D1FAE5] px-2 py-0.5 rounded-lg">
                            Đáp án đúng ✓
                          </span>
                        )}
                      </div>

                      {opt.illustrationId && (
                        <div className="w-full rounded-xl bg-white/90 p-1">
                          <EnglishArt id={opt.illustrationId} className="w-full h-32" />
                        </div>
                      )}

                      {opt.label && (
                        <p
                          className={`font-display font-extrabold text-center ${
                            opt.illustrationId ? 'text-base sm:text-lg' : 'text-2xl sm:text-3xl py-3'
                          }`}
                        >
                          {opt.label}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* === WIDGET 2: MCQ === */}
          {question.type === 'mcq' && question.options && (
            <div
              className={`grid grid-cols-1 ${
                question.options.some((o) => o.illustrationId) ||
                question.options.every((o) => (o.label?.length ?? 0) <= 18)
                  ? 'sm:grid-cols-2'
                  : ''
              } gap-3`}
            >
              {question.options.map((opt) => {
                const isSelected = (choiceAnswers[question.id] ?? []).includes(opt.key);
                const isCorrectOpt = question.correctKeys?.includes(opt.key);

                let styleClass =
                  'bg-[#FAFAFE] border-[#DDD6FE] text-[#2B1B27] hover:border-[#8B5CF6] hover:bg-[#F5F3FF]';
                if (currentStatus) {
                  if (isCorrectOpt) {
                    styleClass = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]';
                  } else if (isSelected && !isCorrectOpt) {
                    styleClass = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]';
                  }
                } else if (isSelected) {
                  styleClass = 'bg-[#EDE9FE] border-[#7C3AED] text-[#5B21B6] shadow-xs';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={Boolean(currentStatus)}
                    onClick={() => {
                      soundEngine.playClick();
                      setChoiceAnswers((prev) => ({
                        ...prev,
                        [question.id]: [opt.key],
                      }));
                    }}
                    className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 font-bold text-[15px] sm:text-base transition-all flex ${
                      opt.illustrationId ? 'flex-col items-center gap-2.5' : 'items-center gap-3'
                    } ${styleClass}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold shrink-0 ${
                        isSelected
                          ? 'bg-[#7C3AED] text-white'
                          : 'bg-white border border-[#DDD6FE] text-[#6D28D9]'
                      }`}
                    >
                      {opt.key.toUpperCase()}
                    </span>
                    {opt.illustrationId && (
                      <div className="w-full rounded-xl bg-white p-1">
                        <EnglishArt id={opt.illustrationId} className="w-full h-28" />
                      </div>
                    )}
                    {opt.label && <span className="leading-relaxed">{opt.label}</span>}
                  </button>
                );
              })}
            </div>
          )}

          {/* === WIDGET 3: MULTI-SELECT (Phil & Sue story word circle) === */}
          {question.type === 'multi-select' && question.selectableWords && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-[#6D28D9]">
                Chạm để khoanh tròn các từ có xuất hiện trong truyện (bấm lại để bỏ chọn):
              </p>
              <div className="flex flex-wrap gap-2.5 p-4 rounded-2xl bg-[#FAFAFE] border-2 border-[#EDE9FE]">
                {question.selectableWords.map((item, idx) => {
                  const picked = (multiSelectAnswers[question.id] ?? []).includes(idx);
                  let chipClass =
                    'bg-white border-[#DDD6FE] text-[#2B1B27] hover:border-[#8B5CF6]';
                  if (currentStatus) {
                    if (item.isTarget && picked) {
                      chipClass = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] ring-2 ring-[#6EE7B7]';
                    } else if (item.isTarget && !picked) {
                      chipClass = 'bg-[#FEF9C3] border-[#F59E0B] text-[#92400E] border-dashed';
                    } else if (!item.isTarget && picked) {
                      chipClass = 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239] line-through';
                    }
                  } else if (picked) {
                    chipClass =
                      'bg-[#7C3AED] border-[#5B21B6] text-white shadow-xs scale-[1.03]';
                  }

                  return (
                    <button
                      key={`${item.word}-${idx}`}
                      type="button"
                      disabled={Boolean(currentStatus)}
                      onClick={() => {
                        soundEngine.playClick();
                        setMultiSelectAnswers((prev) => {
                          const existing = prev[question.id] ?? [];
                          const next = existing.includes(idx)
                            ? existing.filter((i) => i !== idx)
                            : [...existing, idx];
                          return { ...prev, [question.id]: next };
                        });
                      }}
                      className={`min-h-[44px] px-4 py-2 rounded-full border-2 font-extrabold text-base transition-all ${chipClass}`}
                    >
                      {item.word}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* === WIDGET 4: TRUE / FALSE (Listen and tick ✓ or cross ✗) === */}
          {question.type === 'true-false' && question.tfItems && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {question.tfItems.map((item, idx) => {
                const picked = tfAnswers[question.id]?.[item.id];
                const isRight = currentStatus && picked === item.answer;
                const audioKey = `tf-${question.id}-${item.id}`;
                const isPlaying = speakingKey === audioKey;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-3.5 space-y-3 transition-colors ${
                      currentStatus
                        ? isRight
                          ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                          : 'bg-[#FFF1F2] border-[#FDA4AF]'
                        : 'bg-[#FAFAFE] border-[#DDD6FE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#5B21B6] font-extrabold text-sm flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSpeak(audioKey, item.audioText, 0.84)}
                        className={`min-h-[36px] px-3 py-1 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors ${
                          isPlaying
                            ? 'bg-[#5B21B6] text-white'
                            : 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white'
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5" />
                            Dừng
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            Nghe câu {idx + 1}
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl bg-white border border-[#EDE9FE] p-1">
                      <EnglishArt id={item.illustrationId} className="w-full h-28" />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={Boolean(currentStatus)}
                        onClick={() => {
                          soundEngine.playClick();
                          setTfAnswers((prev) => ({
                            ...prev,
                            [question.id]: {
                              ...(prev[question.id] ?? {}),
                              [item.id]: 'tick',
                            },
                          }));
                        }}
                        className={`min-h-[44px] rounded-xl border-2 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition-all ${
                          picked === 'tick'
                            ? 'bg-[#10B981] text-white border-[#059669]'
                            : 'bg-white text-[#047857] border-[#A7F3D0] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        Đúng (✓)
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(currentStatus)}
                        onClick={() => {
                          soundEngine.playClick();
                          setTfAnswers((prev) => ({
                            ...prev,
                            [question.id]: {
                              ...(prev[question.id] ?? {}),
                              [item.id]: 'cross',
                            },
                          }));
                        }}
                        className={`min-h-[44px] rounded-xl border-2 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition-all ${
                          picked === 'cross'
                            ? 'bg-[#EF4444] text-white border-[#DC2626]'
                            : 'bg-white text-[#BE123C] border-[#FECDD3] hover:bg-[#FFF1F2]'
                        }`}
                      >
                        <X className="w-4 h-4 stroke-[3]" />
                        Sai (✗)
                      </button>
                    </div>

                    {currentStatus && (
                      <div className="rounded-xl bg-white/90 border border-slate-200 px-3 py-2 text-xs font-bold text-[#3B2335] leading-relaxed">
                        <span className="text-[#6D28D9]">Audio:</span> “{item.audioText}”
                        <br />
                        <span className="text-[#047857]">{item.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* === WIDGET 5 & 6: FILL-BLANKS & REARRANGE === */}
          {(question.type === 'fill-blanks' || question.type === 'rearrange') &&
            question.blanks && (
              <div className="space-y-3.5">
                {question.blanks.map((blank) => {
                  const val = blankAnswers[question.id]?.[blank.id] ?? '';
                  const isBlankRight =
                    currentStatus &&
                    blank.acceptedAnswers.some(
                      (ans) => normalizeEnglish(ans) === normalizeEnglish(val)
                    );

                  return (
                    <div
                      key={blank.id}
                      className="rounded-2xl bg-[#FAFAFE] border-2 border-[#EDE9FE] p-4 flex flex-col sm:flex-row items-center gap-4"
                    >
                      {blank.illustrationId && (
                        <div className="w-28 sm:w-32 shrink-0 rounded-xl bg-white border border-[#EDE9FE] p-1">
                          <EnglishArt id={blank.illustrationId} className="w-full h-24" />
                        </div>
                      )}

                      <div className="flex-1 w-full space-y-2.5">
                        {/* Scrambled / Hidden Word Letter Tiles */}
                        {blank.scrambledString && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {blank.scrambledString.split('').map((ch, cIdx) => {
                              if (ch === ' ') {
                                return <span key={cIdx} className="w-2" />;
                              }
                              return (
                                <span
                                  key={cIdx}
                                  className="w-8 h-8 rounded-lg bg-[#FEF9C3] border border-[#FDE047] text-[#92400E] font-extrabold text-sm sm:text-base flex items-center justify-center uppercase"
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </div>
                        )}

                        {/* Optional Quick Letter Choices */}
                        {blank.letterChoices && blank.letterChoices.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-bold text-[#64748B] mr-1">
                              Chọn nhanh:
                            </span>
                            {blank.letterChoices.map((letter) => {
                              const active =
                                normalizeEnglish(val) === normalizeEnglish(letter);
                              return (
                                <button
                                  key={letter}
                                  type="button"
                                  disabled={Boolean(currentStatus)}
                                  onClick={() => {
                                    soundEngine.playClick();
                                    setBlankAnswers((prev) => ({
                                      ...prev,
                                      [question.id]: {
                                        ...(prev[question.id] ?? {}),
                                        [blank.id]: letter,
                                      },
                                    }));
                                  }}
                                  className={`min-w-[38px] h-9 px-2.5 rounded-xl border-2 font-extrabold text-sm transition-all ${
                                    active
                                      ? 'bg-[#7C3AED] text-white border-[#5B21B6]'
                                      : 'bg-white text-[#5B21B6] border-[#DDD6FE] hover:border-[#8B5CF6]'
                                  }`}
                                >
                                  {letter}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Inline Sentence + Input */}
                        <div className="flex flex-wrap items-center gap-2 text-base sm:text-lg font-extrabold text-[#2B1B27]">
                          {blank.before && <span>{blank.before}</span>}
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
                            placeholder={blank.placeholder ?? 'Gõ từ tiếng Anh...'}
                            className={`min-w-[130px] max-w-[230px] flex-1 rounded-xl border-2 px-3 py-1.5 text-base font-extrabold focus:outline-none ${
                              currentStatus
                                ? isBlankRight
                                  ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                                  : 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]'
                                : 'bg-white border-[#C4B5FD] focus:border-[#7C3AED] text-[#2B1B27]'
                            }`}
                          />
                          {blank.after && <span>{blank.after}</span>}
                        </div>

                        {currentStatus && (
                          <div className="flex flex-wrap items-center gap-2">
                            {isBlankRight ? (
                              <span className="text-xs sm:text-sm font-extrabold text-[#047857] bg-[#ECFDF5] px-2.5 py-0.5 rounded-lg">
                                Chính xác ✓ ({blank.displayAnswer})
                              </span>
                            ) : (
                              <span className="text-xs sm:text-sm font-extrabold text-[#047857] bg-[#ECFDF5] px-2.5 py-0.5 rounded-lg">
                                Đáp án đúng: {blank.displayAnswer}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                handleSpeak(
                                  `blank-${question.id}-${blank.id}`,
                                  blank.displayAnswer,
                                  0.82
                                )
                              }
                              className="px-2 py-0.5 rounded-lg bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#6D28D9] text-xs font-extrabold inline-flex items-center gap-1"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              Nghe
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          {/* === WIDGET 7: MATCHING COLUMNS (Word ↔ Picture) === */}
          {question.type === 'match' && question.matchPairs && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-[#6D28D9]">
                Bước 1: Chạm 1 từ ở Cột A → Bước 2: Chạm hình tương ứng ở Cột B để nối cặp!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column: English Words */}
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#6D28D9]">
                    Cột A · Từ tiếng Anh
                  </p>
                  {question.matchPairs.map((pair, idx) => {
                    const pairedRightId = matchAnswers[question.id]?.[pair.id];
                    const colorClass = pairedRightId
                      ? MATCH_COLORS[idx % MATCH_COLORS.length]
                      : selectedLeftMatch === pair.id
                      ? 'bg-[#EDE9FE] border-[#7C3AED] text-[#5B21B6] ring-2 ring-[#C4B5FD]'
                      : 'bg-white border-[#DDD6FE] text-[#2B1B27] hover:border-[#8B5CF6]';

                    return (
                      <div
                        key={pair.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          if (currentStatus) return;
                          soundEngine.playClick();
                          setSelectedLeftMatch(pair.id);
                        }}
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && !currentStatus) {
                            e.preventDefault();
                            soundEngine.playClick();
                            setSelectedLeftMatch(pair.id);
                          }
                        }}
                        className={`w-full rounded-2xl border-2 px-4 py-3.5 font-extrabold text-base transition-all flex items-center justify-between gap-2 cursor-pointer ${colorClass}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSpeak(`match-${question.id}-${pair.id}`, pair.word, 0.82);
                            }}
                            aria-label={`Nghe phát âm ${pair.word}`}
                            className="w-8 h-8 rounded-xl bg-white/80 hover:bg-white border border-current/20 flex items-center justify-center shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <span>{pair.word}</span>
                        </div>
                        {pairedRightId && (
                          <span className="w-7 h-7 rounded-full bg-white/90 text-xs font-extrabold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Right Column: Shuffled Pictures */}
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#0284C7]">
                    Cột B · Hình minh họa
                  </p>
                  {shuffledRightPairs.map((pair) => {
                    const map = matchAnswers[question.id] ?? {};
                    const linkedLeftIndex = question.matchPairs!.findIndex(
                      (l) => map[l.id] === pair.id
                    );
                    const colorClass =
                      linkedLeftIndex >= 0
                        ? MATCH_COLORS[linkedLeftIndex % MATCH_COLORS.length]
                        : 'bg-white border-[#BAE6FD] text-[#2B1B27] hover:border-[#0284C7]';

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
                            for (const [lk, rv] of Object.entries(existing)) {
                              if (rv === pair.id) delete existing[lk];
                            }
                            existing[selectedLeftMatch] = pair.id;
                            return { ...prev, [question.id]: existing };
                          });
                          setSelectedLeftMatch(null);
                        }}
                        className={`w-full rounded-2xl border-2 p-2.5 transition-all flex items-center justify-between gap-3 ${colorClass}`}
                      >
                        <div className="flex-1 rounded-xl bg-white p-1">
                          <EnglishArt id={pair.illustrationId} className="w-full h-20" />
                        </div>
                        {linkedLeftIndex >= 0 && (
                          <span className="w-7 h-7 rounded-full bg-white/90 text-xs font-extrabold flex items-center justify-center shrink-0">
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

          {/* === WIDGET 8: VOICE-SPEAK (Let's talk / Ask and answer) === */}
          {question.type === 'voice-speak' && (
            <div className="space-y-4">
              {question.speakCards && question.speakCards.length > 0 && (
                <div
                  className={`grid grid-cols-1 ${
                    question.speakCards.length >= 2 ? 'sm:grid-cols-2' : ''
                  } gap-3`}
                >
                  {question.speakCards.map((card) => {
                    const audioKey = `speak-${question.id}-${card.label}`;
                    const isPlaying = speakingKey === audioKey;
                    return (
                      <div
                        key={card.label}
                        className="rounded-2xl bg-[#FAFAFE] border-2 border-[#EDE9FE] p-3.5 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-[#EDE9FE] text-[#5B21B6] text-xs font-extrabold">
                            {card.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSpeak(audioKey, card.sampleAnswer, 0.82)}
                            className={`min-h-[32px] px-2.5 py-1 rounded-xl text-xs font-extrabold inline-flex items-center gap-1 transition-colors ${
                              isPlaying
                                ? 'bg-[#7C3AED] text-white'
                                : 'bg-white hover:bg-[#EDE9FE] border border-[#DDD6FE] text-[#6D28D9]'
                            }`}
                          >
                            {isPlaying ? (
                              <VolumeX className="w-3.5 h-3.5" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                            Nghe mẫu
                          </button>
                        </div>

                        <div className="rounded-xl bg-white border border-[#EDE9FE] p-1">
                          <EnglishArt id={card.illustrationId} className="w-full h-28" />
                        </div>

                        <p className="text-sm font-extrabold text-[#2B1B27]">
                          {card.patternPrompt}
                        </p>

                        {(currentStatus || showHint) && (
                          <p className="text-xs sm:text-sm font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-2.5 py-1.5">
                            Câu mẫu: {card.sampleAnswer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <VoiceTextarea
                value={voiceTexts[question.id] ?? ''}
                onChange={(nextVal) =>
                  setVoiceTexts((prev) => ({ ...prev, [question.id]: nextVal }))
                }
                lang={question.speechLang ?? 'en-US'}
                rows={4}
                ariaLabel={`Câu trả lời luyện nói cho ${question.exerciseLabel}`}
              />
            </div>
          )}

          {/* FEEDBACK & SOLUTION PANEL AFTER CHECKING */}
          {currentStatus && (
            <div
              className={`rounded-2xl border-2 p-4 space-y-2 animate-pop ${
                currentStatus === 'correct' || currentStatus === 'completed'
                  ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                  : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#9F1239]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display font-extrabold text-base inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5" />
                  {currentStatus === 'correct'
                    ? `Chính xác! ${childName} giỏi quá!`
                    : currentStatus === 'completed'
                    ? `Hoàn thành luyện nói! ${childName} đối chiếu câu mẫu nhé!`
                    : 'Chưa đúng hết rồi — con xem hướng dẫn bên dưới nhé!'}
                </p>

                {question.audioText && (
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(`sol-audio-${question.id}`, question.audioText!, 0.84)
                    }
                    className="px-2.5 py-1 rounded-xl bg-white border border-current/25 text-xs font-extrabold inline-flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Nghe lại audio
                  </button>
                )}
              </div>

              {question.audioText && (
                <p className="text-sm font-bold text-[#3B2335]">
                  Nội dung nghe: <span className="italic">“{question.audioText}”</span>
                </p>
              )}

              <p className="text-sm sm:text-[15px] font-semibold leading-relaxed text-[#2B1B27]">
                {question.solution}
              </p>
            </div>
          )}

          {/* ACTION BUTTONS BAR */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EDE9FE]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                soundEngine.playClick();
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              className="min-h-[46px] px-4 py-2 rounded-2xl bg-[#F8FAFC] hover:bg-[#F1F5F9] disabled:opacity-40 border border-[#E2E8F0] text-[#475569] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Bài trước
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {!currentStatus ? (
                <button
                  type="button"
                  disabled={!canCheckCurrent}
                  onClick={handleCheckCurrent}
                  className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] disabled:opacity-45 text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(124,58,237,0.3)] inline-flex items-center gap-2 transition-all active:scale-[0.98]"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  {question.type === 'voice-speak' ? 'Hoàn thành & Xem mẫu' : 'Kiểm tra đáp án'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRetryCurrent}
                  className="min-h-[46px] px-4 py-2 rounded-2xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Làm lại bài này
                </button>
              )}

              {currentIdx < totalCount - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCurrentIdx((i) => Math.min(totalCount - 1, i + 1));
                  }}
                  className="min-h-[46px] px-5 py-2 rounded-2xl bg-[#EDE9FE] hover:bg-[#DDD6FE] border border-[#C4B5FD] text-[#5B21B6] font-extrabold text-sm sm:text-base inline-flex items-center gap-1.5 transition-colors"
                >
                  Bài tiếp theo
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishSession}
                  className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] hover:from-[#D97706] hover:to-[#C2410C] text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(234,88,12,0.3)] inline-flex items-center gap-2 transition-all active:scale-[0.98]"
                >
                  <Star className="w-5 h-5 fill-white" />
                  Hoàn thành & Nhận sao
                </button>
              )}
            </div>
          </div>
        </article>

        {/* COMPANION SIDEBAR (Right 4 cols) */}
        <aside className="lg:col-span-4 space-y-4">
          <div
            className={`bg-white/95 border-2 ${themeConfig.softBorder} rounded-[28px] p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] space-y-4`}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-16 h-16 rounded-2xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-1 shrink-0`}
              >
                <CompanionAvatar className="w-full h-full object-contain animate-mascot-float" />
              </div>
              <div className="min-w-0">
                <p className={`text-xs font-extrabold ${themeConfig.accentText}`}>
                  Bạn đồng hành Tiếng Anh
                </p>
                <p className="font-display text-lg font-extrabold text-[#2B1B27] truncate">
                  {themeConfig.companionName}
                </p>
              </div>
            </div>

            <div
              className={`rounded-2xl ${themeConfig.subtleBg} border ${themeConfig.softBorder} p-3.5 text-sm font-bold text-[#3B2335] leading-relaxed`}
            >
              {companionMessage}
            </div>

            {/* Hint Toggle */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowHint((h) => !h);
                }}
                className="w-full min-h-[44px] px-4 py-2 rounded-2xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                {showHint ? 'Ẩn gợi ý' : `Xem gợi ý của ${themeConfig.companionName}`}
              </button>

              {showHint && (
                <div className="rounded-2xl bg-[#FFFBEB]/80 border border-[#FDE68A] p-3.5 text-sm font-semibold text-[#78350F] leading-relaxed animate-pop">
                  💡 {question.hint}
                </div>
              )}
            </div>

            {/* Quick Finish Button */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#64748B]">
              <span>Tiến độ bài học</span>
              <span className="font-extrabold text-[#6D28D9] tabular-nums">
                {completedSoFar}/{totalCount} bài
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#EDE9FE] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#7C3AED] transition-all duration-300"
                style={{
                  width: `${totalCount > 0 ? Math.round((completedSoFar / totalCount) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
