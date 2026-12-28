import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Link2,
  ListOrdered,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { MathHK2Castle, MathHK2Question } from '../types';
import { MathHK2Visual } from './MathHK2Visual';
import { VoiceTextarea } from './VoiceTextarea';
import { CompanionAvatar } from './CompanionAvatar';
import { FireworksOverlay } from './FireworksOverlay';
import { usePersonalization } from '../context/PersonalizationContext';
import { soundEngine } from '../utils/sound';

interface MathHK2SessionProps {
  castle: MathHK2Castle;
  initialShowFlashcards?: boolean;
  onExit: () => void;
  onCompleteCastle: (
    castleId: string,
    correctCount: number,
    totalCount: number
  ) => { earnedStars: number; goldStarsAwarded: number };
}

function normalizeMathAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.');
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 17 + 13) % 9973;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Ensure at least one item moved if length > 1
  if (arr.length > 1 && arr.every((v, idx) => v === items[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

const PAIR_COLORS = [
  'bg-sky-100 border-sky-400 text-sky-900',
  'bg-amber-100 border-amber-400 text-amber-900',
  'bg-emerald-100 border-emerald-400 text-emerald-900',
  'bg-violet-100 border-violet-400 text-violet-900',
];

export const MathHK2Session: React.FC<MathHK2SessionProps> = ({
  castle,
  initialShowFlashcards = false,
  onExit,
  onCompleteCastle,
}) => {
  const { childName, titledChildName, themeConfig } = usePersonalization();
  const [showFlashcards, setShowFlashcards] = useState<boolean>(initialShowFlashcards);
  const [flippedCardIds, setFlippedCardIds] = useState<Record<string, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Per-question user response state
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [inputVal, setInputVal] = useState<string>('');
  const [wordAnswer, setWordAnswer] = useState<string>('');
  const [activeMatchLeftId, setActiveMatchLeftId] = useState<string | null>(null);
  const [matchMap, setMatchMap] = useState<Record<string, string>>({});
  const [orderedSelection, setOrderedSelection] = useState<string[]>([]);

  // Per-question check/feedback state
  const [showHint, setShowHint] = useState<boolean>(false);
  const [checkedStatus, setCheckedStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [resultsMap, setResultsMap] = useState<Record<string, boolean>>({});
  const [streak, setStreak] = useState<number>(0);
  const [fireworksMode, setFireworksMode] = useState<'none' | 'mini' | 'full'>('none');
  const [summary, setSummary] = useState<{
    correctCount: number;
    totalCount: number;
    earnedStars: number;
    goldStarsAwarded: number;
  } | null>(null);

  const questions = castle.questions;
  const q: MathHK2Question = questions[currentIndex];

  const shuffledRightPairs = useMemo(() => {
    if (!q.matchPairs) return [];
    return deterministicShuffle(
      q.matchPairs.map((p) => ({ id: p.id, right: p.right })),
      q.id
    );
  }, [q.id, q.matchPairs]);

  const resetQuestionInputs = () => {
    setSelectedOption('');
    setInputVal('');
    setWordAnswer('');
    setActiveMatchLeftId(null);
    setMatchMap({});
    setOrderedSelection([]);
    setShowHint(false);
    setCheckedStatus('idle');
  };

  const handleJumpTo = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    soundEngine.playClick();
    setCurrentIndex(idx);
    resetQuestionInputs();
  };

  const isAnswerReady = (): boolean => {
    if (q.type === 'mcq' || q.type === 'compare' || q.type === 'truefalse') {
      return selectedOption.trim().length > 0;
    }
    if (q.type === 'input') {
      return inputVal.trim().length > 0;
    }
    if (q.type === 'match') {
      return (
        !!q.matchPairs && Object.keys(matchMap).length === q.matchPairs.length
      );
    }
    if (q.type === 'order') {
      return (
        !!q.orderItems && orderedSelection.length === q.orderItems.length
      );
    }
    if (q.type === 'word-voice') {
      return wordAnswer.trim().length >= 3;
    }
    return false;
  };

  const handleCheck = () => {
    if (checkedStatus !== 'idle') return;
    let isCorrect = false;

    if (q.type === 'mcq' || q.type === 'compare' || q.type === 'truefalse') {
      isCorrect = selectedOption === q.answer;
    } else if (q.type === 'input') {
      const normUser = normalizeMathAnswer(inputVal);
      const accepted = q.acceptedAnswers && q.acceptedAnswers.length > 0
        ? q.acceptedAnswers
        : [q.answer ?? ''];
      isCorrect = accepted.some((ans) => normalizeMathAnswer(ans) === normUser);
    } else if (q.type === 'match' && q.matchPairs) {
      isCorrect = q.matchPairs.every((p) => matchMap[p.id] === p.right);
    } else if (q.type === 'order' && q.correctOrder) {
      isCorrect =
        orderedSelection.length === q.correctOrder.length &&
        orderedSelection.every((val, idx) => val === q.correctOrder![idx]);
    } else if (q.type === 'word-voice') {
      // Self-checked word problem: counts as completed once child writes or speaks their answer
      isCorrect = wordAnswer.trim().length >= 3;
    }

    setCheckedStatus(isCorrect ? 'correct' : 'wrong');
    setResultsMap((prev) => ({
      ...prev,
      [q.id]: prev[q.id] === true ? true : isCorrect,
    }));

    if (isCorrect) {
      soundEngine.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > 0 && nextStreak % 3 === 0) {
        setFireworksMode('mini');
        window.setTimeout(() => setFireworksMode('none'), 1600);
      }
    } else {
      soundEngine.playWrong();
      setStreak(0);
    }
  };

  const handleRevealWordSample = () => {
    soundEngine.playClick();
    if (!wordAnswer.trim() && q.sampleSolution) {
      setWordAnswer('(Con đã xem bài giải mẫu)');
    }
    setCheckedStatus('correct');
    setResultsMap((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleRetryCurrent = () => {
    soundEngine.playClick();
    resetQuestionInputs();
  };

  const handleNextOrFinish = () => {
    soundEngine.playClick();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      resetQuestionInputs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Finish session!
    const correctCount = questions.filter((item) => resultsMap[item.id] === true).length;
    const totalCount = questions.length;
    const { earnedStars, goldStarsAwarded } = onCompleteCastle(
      castle.id,
      correctCount,
      totalCount
    );
    setSummary({ correctCount, totalCount, earnedStars, goldStarsAwarded });
    if (earnedStars >= 2) {
      soundEngine.playVictory();
      setFireworksMode('full');
      window.setTimeout(() => setFireworksMode('none'), 2800);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartCastle = () => {
    soundEngine.playClick();
    setSummary(null);
    setCurrentIndex(0);
    setResultsMap({});
    setStreak(0);
    resetQuestionInputs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const companionSpeech =
    checkedStatus === 'correct'
      ? `Tuyệt vời quá ${childName} ơi! Con làm chuẩn xác rồi đó! 🌟`
      : checkedStatus === 'wrong'
      ? `Chưa đúng một chút thôi ${childName} ạ! Con xem lời giải chi tiết hoặc bấm "Thử làm lại" nhé!`
      : showHint
      ? q.hint
      : `Cố lên ${titledChildName}! Đọc kĩ đề bài và quan sát hình minh họa nhé!`;

  if (summary) {
    const pct = Math.round((summary.correctCount / summary.totalCount) * 100);
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-pop">
        {fireworksMode !== 'none' && <FireworksOverlay active={true} mode={fireworksMode} />}
        <div className={`bg-white/95 border-2 ${themeConfig.softBorder} rounded-3xl p-6 sm:p-8 shadow-lg text-center space-y-6`}>
          <div className={`w-24 h-24 mx-auto rounded-3xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-2 flex items-center justify-center`}>
            <CompanionAvatar
              alt={`${themeConfig.companionName} chúc mừng ${childName}`}
              className="w-full h-full object-contain animate-mascot-float"
            />
          </div>

          <div className="space-y-2">
            <p className={`text-sm font-extrabold ${themeConfig.accentText}`}>
              {castle.badge} · Hoàn thành!
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
              Chúc mừng {titledChildName}! 🎉
            </h1>
            <p className="text-base font-semibold text-[#5E4357]">
              Con đã hoàn thành bộ bài tập <span className="font-extrabold text-[#2B1B27]">{castle.title}</span>
            </p>
          </div>

          {/* Earned Stars */}
          <div className="flex items-center justify-center gap-3 py-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-12 h-12 transition-transform ${
                  s <= summary.earnedStars
                    ? 'text-[#F59E0B] fill-[#F59E0B] scale-110 drop-shadow-xs'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-xs font-bold text-emerald-700">Kết quả đúng</p>
              <p className="text-2xl font-extrabold text-emerald-900 tabular-nums mt-0.5">
                {summary.correctCount}/{summary.totalCount} ({pct}%)
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-xs font-bold text-amber-700">Thưởng Kho Quà</p>
              <p className="text-2xl font-extrabold text-amber-900 tabular-nums mt-0.5">
                +{summary.goldStarsAwarded} ⭐
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartCastle}
              className={`min-h-[48px] px-5 py-2.5 rounded-2xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} ${themeConfig.accentText} font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors`}
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại lâu đài này
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onExit();
              }}
              className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold text-sm sm:text-base shadow-md inline-flex items-center gap-2 transition-all"
            >
              <Trophy className="w-4 h-4" />
              Chọn lâu đài tiếp theo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5 animate-pop">
      {fireworksMode !== 'none' && <FireworksOverlay active={true} mode={fireworksMode} />}

      {/* TOP BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onExit();
          }}
          className={`min-h-[44px] px-4 py-2 rounded-2xl bg-white/95 hover:bg-slate-50 border ${themeConfig.softBorder} text-[#2B1B27] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 shadow-xs transition-colors`}
        >
          <ArrowLeft className={`w-5 h-5 ${themeConfig.accentText}`} />
          Quay lại
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowFlashcards((v) => !v);
            }}
            className={`min-h-[44px] px-4 py-2 rounded-2xl border font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors ${
              showFlashcards
                ? 'bg-amber-500 border-amber-600 text-white shadow-xs'
                : 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            {showFlashcards ? 'Ẩn mẹo nhanh' : `Mẹo nhanh (${castle.flashcards.length})`}
          </button>

          <span className="px-3.5 py-2 rounded-2xl bg-white/95 border border-slate-200 text-sm font-extrabold text-[#2B1B27] tabular-nums">
            Câu {currentIndex + 1}/{questions.length}
          </span>
        </div>
      </div>

      {/* CASTLE HEADER */}
      <div className="rounded-3xl bg-gradient-to-r from-[#F59E0B] via-[#F97316] to-[#EA580C] text-white p-4 sm:p-5 shadow-md flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs sm:text-sm font-bold text-white/90">
            {castle.badge} · {castle.sourceLessons}
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-snug">
            {castle.title}
          </h1>
        </div>
        {streak >= 2 && (
          <div className="px-3.5 py-1.5 rounded-full bg-white/20 border border-white/35 text-sm font-extrabold inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-yellow-200" />
            Chuỗi đúng: {streak} 🔥
          </div>
        )}
      </div>

      {/* COLLAPSIBLE FLASHCARDS (MẸO NHANH) */}
      {showFlashcards && castle.flashcards.length > 0 && (
        <section className="bg-amber-50/90 border-2 border-amber-200 rounded-3xl p-4 sm:p-5 space-y-3 animate-pop">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-amber-950 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600" />
              Mẹo ghi nhớ nhanh · Bấm vào thẻ để lật xem bí kíp!
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {castle.flashcards.map((fc) => {
              const flipped = !!flippedCardIds[fc.id];
              return (
                <button
                  key={fc.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setFlippedCardIds((prev) => ({ ...prev, [fc.id]: !prev[fc.id] }));
                  }}
                  className={`text-left rounded-2xl p-4 border-2 transition-all ${
                    flipped
                      ? 'bg-white border-emerald-300 shadow-sm'
                      : 'bg-white/90 border-amber-300 hover:border-amber-500'
                  }`}
                >
                  {!flipped ? (
                    <div className="space-y-1.5">
                      <span className="inline-block text-[11px] font-extrabold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                        Câu hỏi gợi nhớ · Bấm để lật
                      </span>
                      <p className="font-extrabold text-[#2B1B27] text-base">{fc.frontTitle}</p>
                      <p className="text-sm font-semibold text-[#5E4357]">{fc.frontPrompt}</p>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <span className="inline-block text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        Bí kíp ghi nhớ ✨
                      </span>
                      <p className="font-extrabold text-emerald-900 text-base">{fc.backTitle}</p>
                      <p className="text-sm font-semibold text-slate-700">{fc.backTip}</p>
                      <p className="text-xs sm:text-sm font-bold text-amber-800 bg-amber-50 rounded-xl px-3 py-1.5 mt-1">
                        Ví dụ: {fc.example}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* QUESTION NUMBER NAVIGATOR */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {questions.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const res = resultsMap[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJumpTo(idx)}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-extrabold text-sm tabular-nums transition-all border-2 ${
                isCurrent
                  ? 'bg-[#F97316] border-[#C2410C] text-white scale-105 shadow-xs'
                  : res === true
                  ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                  : res === false
                  ? 'bg-rose-100 border-rose-300 text-rose-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-amber-300'
              }`}
              aria-label={`Đi tới câu ${idx + 1}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* MAIN GRID: QUESTION WORKSPACE + COMPANION SIDEBAR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: QUESTION CARD */}
        <section className="lg:col-span-8 bg-white/95 border-2 border-orange-200 rounded-3xl p-5 sm:p-6 shadow-md space-y-5">
          {/* Tags */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  q.level === 'Cơ bản'
                    ? 'bg-sky-100 text-sky-800'
                    : 'bg-purple-100 text-purple-800'
                }`}
              >
                {q.level}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900">
                {q.topicTag}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {q.type === 'mcq'
                ? 'Chọn đáp án đúng'
                : q.type === 'input'
                ? 'Điền số thích hợp'
                : q.type === 'compare'
                ? 'So sánh >, <, ='
                : q.type === 'truefalse'
                ? 'Đúng / Sai'
                : q.type === 'match'
                ? 'Nối cột tương ứng'
                : q.type === 'order'
                ? 'Sắp xếp thứ tự'
                : 'Tự luận · Gõ hoặc Ghi âm'}
            </span>
          </div>

          {/* Prompt */}
          <h2 className="text-lg sm:text-[21px] font-extrabold text-[#2B1B27] leading-relaxed">
            Câu {currentIndex + 1}: {q.prompt}
          </h2>

          {/* Optional Accurate SVG Visual */}
          {q.visual && (
            <div className="p-3 sm:p-4 rounded-2xl bg-slate-50/90 border border-slate-200">
              <MathHK2Visual spec={q.visual} />
            </div>
          )}

          {/* INTERACTIVE INPUT AREA BY QUESTION TYPE */}
          {q.type === 'mcq' && q.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx] ?? String(idx + 1);
                const isSelected = selectedOption === opt;
                const isCorrectOpt = checkedStatus !== 'idle' && opt === q.answer;
                const isWrongSelected =
                  checkedStatus === 'wrong' && isSelected && opt !== q.answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={checkedStatus !== 'idle'}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedOption(opt);
                    }}
                    className={`min-h-[56px] p-3.5 rounded-2xl border-2 text-left font-extrabold text-base flex items-center gap-3 transition-all ${
                      isCorrectOpt
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : isWrongSelected
                        ? 'bg-rose-50 border-rose-500 text-rose-900'
                        : isSelected
                        ? 'bg-amber-50 border-[#F97316] text-[#9A3412] shadow-xs'
                        : 'bg-white border-slate-200 hover:border-amber-300 text-[#2B1B27]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black shrink-0 ${
                        isCorrectOpt
                          ? 'bg-emerald-500 text-white'
                          : isWrongSelected
                          ? 'bg-rose-500 text-white'
                          : isSelected
                          ? 'bg-[#F97316] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'input' && (
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                inputMode="numeric"
                disabled={checkedStatus !== 'idle'}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && isAnswerReady() && checkedStatus === 'idle') {
                    handleCheck();
                  }
                }}
                placeholder={q.inputPlaceholder ?? 'Nhập số...'}
                className="w-44 sm:w-52 min-h-[54px] px-4 rounded-2xl border-2 border-orange-300 focus:border-[#EA580C] focus:outline-none bg-white text-xl font-extrabold text-[#2B1B27] text-center tabular-nums shadow-inner"
              />
              {q.inputUnit && (
                <span className="text-base sm:text-lg font-extrabold text-[#5E4357]">
                  {q.inputUnit}
                </span>
              )}
            </div>
          )}

          {q.type === 'compare' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                <div className="px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-lg sm:text-xl font-extrabold text-[#2B1B27] tabular-nums">
                  {q.compareLeft}
                </div>
                <div className="w-12 h-12 rounded-xl bg-orange-100 border-2 border-orange-400 flex items-center justify-center text-2xl font-black text-orange-700">
                  {selectedOption || '?'}
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-lg sm:text-xl font-extrabold text-[#2B1B27] tabular-nums">
                  {q.compareRight}
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                {(['<', '=', '>'] as const).map((sym) => {
                  const isSelected = selectedOption === sym;
                  const isCorrectOpt = checkedStatus !== 'idle' && sym === q.answer;
                  const isWrongSel = checkedStatus === 'wrong' && isSelected && sym !== q.answer;
                  return (
                    <button
                      key={sym}
                      type="button"
                      disabled={checkedStatus !== 'idle'}
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedOption(sym);
                      }}
                      className={`w-20 h-14 rounded-2xl border-2 text-2xl font-black transition-all ${
                        isCorrectOpt
                          ? 'bg-emerald-500 border-emerald-600 text-white'
                          : isWrongSel
                          ? 'bg-rose-500 border-rose-600 text-white'
                          : isSelected
                          ? 'bg-[#F97316] border-[#C2410C] text-white scale-105'
                          : 'bg-white border-slate-200 hover:border-orange-400 text-[#2B1B27]'
                      }`}
                    >
                      {sym}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {q.type === 'truefalse' && (
            <div className="grid grid-cols-2 gap-3 max-w-md">
              {[
                { key: 'Đ', label: 'Đúng (Đ)' },
                { key: 'S', label: 'Sai (S)' },
              ].map((item) => {
                const isSelected = selectedOption === item.key;
                const isCorrectOpt = checkedStatus !== 'idle' && item.key === q.answer;
                const isWrongSel = checkedStatus === 'wrong' && isSelected && item.key !== q.answer;
                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={checkedStatus !== 'idle'}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedOption(item.key);
                    }}
                    className={`min-h-[58px] px-4 py-3 rounded-2xl border-2 font-extrabold text-lg transition-all ${
                      isCorrectOpt
                        ? 'bg-emerald-500 border-emerald-600 text-white'
                        : isWrongSel
                        ? 'bg-rose-500 border-rose-600 text-white'
                        : isSelected
                        ? 'bg-[#F97316] border-[#C2410C] text-white'
                        : 'bg-white border-slate-200 hover:border-orange-400 text-[#2B1B27]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'match' && q.matchPairs && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold text-slate-600 flex items-center gap-1.5">
                <Link2 className="w-4 h-4 text-orange-500" />
                Chạm 1 ô bên trái rồi chạm ô tương ứng bên phải để nối cặp!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Left column */}
                <div className="space-y-2.5">
                  {q.matchPairs.map((pair, idx) => {
                    const pairedRight = matchMap[pair.id];
                    const isActive = activeMatchLeftId === pair.id;
                    const colorClass = PAIR_COLORS[idx % PAIR_COLORS.length];
                    const isRightCorrect = checkedStatus !== 'idle' && pairedRight === pair.right;
                    const isRightWrong = checkedStatus !== 'idle' && pairedRight !== pair.right;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={checkedStatus !== 'idle'}
                        onClick={() => {
                          soundEngine.playClick();
                          if (pairedRight) {
                            // Unpair on click
                            setMatchMap((prev) => {
                              const copy = { ...prev };
                              delete copy[pair.id];
                              return copy;
                            });
                            setActiveMatchLeftId(pair.id);
                          } else {
                            setActiveMatchLeftId(pair.id);
                          }
                        }}
                        className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-2xl border-2 text-left font-extrabold text-sm sm:text-base flex items-center justify-between gap-2 transition-all ${
                          isRightCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : isRightWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : isActive
                            ? 'bg-orange-100 border-[#EA580C] text-[#9A3412] ring-2 ring-orange-300'
                            : pairedRight
                            ? colorClass
                            : 'bg-white border-slate-200 hover:border-orange-300 text-[#2B1B27]'
                        }`}
                      >
                        <span>
                          {idx + 1}. {pair.left}
                        </span>
                        {pairedRight && (
                          <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-white/80 shrink-0">
                            → {pairedRight}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right column */}
                <div className="space-y-2.5">
                  {shuffledRightPairs.map((item) => {
                    const pairedLeftEntry = Object.entries(matchMap).find(
                      ([, rVal]) => rVal === item.right
                    );
                    const pairedLeftIdx = pairedLeftEntry
                      ? q.matchPairs!.findIndex((p) => p.id === pairedLeftEntry[0])
                      : -1;
                    const colorClass =
                      pairedLeftIdx >= 0
                        ? PAIR_COLORS[pairedLeftIdx % PAIR_COLORS.length]
                        : 'bg-white border-slate-200 hover:border-orange-300 text-[#2B1B27]';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={checkedStatus !== 'idle'}
                        onClick={() => {
                          if (!activeMatchLeftId) return;
                          soundEngine.playClick();
                          setMatchMap((prev) => {
                            const next = { ...prev };
                            // Remove any existing left paired with this right value
                            for (const [k, v] of Object.entries(next)) {
                              if (v === item.right) delete next[k];
                            }
                            next[activeMatchLeftId] = item.right;
                            return next;
                          });
                          setActiveMatchLeftId(null);
                        }}
                        className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-2xl border-2 text-left font-extrabold text-sm sm:text-base flex items-center justify-between gap-2 transition-all ${colorClass}`}
                      >
                        <span>{item.right}</span>
                        {pairedLeftIdx >= 0 && (
                          <span className="text-xs font-black px-2 py-0.5 rounded-full bg-white/85 shrink-0">
                            Cặp {pairedLeftIdx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {q.type === 'order' && q.orderItems && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-bold text-slate-600 flex items-center gap-1.5">
                  <ListOrdered className="w-4 h-4 text-orange-500" />
                  Bấm lần lượt từng thẻ để xếp thứ tự:{' '}
                  <span className="text-orange-700 font-extrabold">
                    {q.orderDirectionLabel ?? 'Theo đúng yêu cầu'}
                  </span>
                </p>
                {orderedSelection.length > 0 && checkedStatus === 'idle' && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setOrderedSelection([]);
                    }}
                    className="text-xs font-extrabold text-rose-600 hover:underline"
                  >
                    Xếp lại
                  </button>
                )}
              </div>

              {/* Placed slots */}
              <div className="min-h-[64px] p-3 rounded-2xl bg-amber-50/70 border-2 border-dashed border-amber-300 flex flex-wrap items-center gap-2">
                {orderedSelection.length === 0 ? (
                  <span className="text-sm font-semibold text-amber-700/80">
                    Chạm vào các thẻ bên dưới để xếp theo thứ tự...
                  </span>
                ) : (
                  orderedSelection.map((val, idx) => (
                    <button
                      key={`${val}-${idx}`}
                      type="button"
                      disabled={checkedStatus !== 'idle'}
                      onClick={() => {
                        soundEngine.playClick();
                        setOrderedSelection((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      className={`px-3.5 py-2 rounded-xl border-2 font-extrabold text-sm sm:text-base inline-flex items-center gap-1.5 transition-all ${
                        checkedStatus === 'correct'
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                          : checkedStatus === 'wrong'
                          ? 'bg-rose-100 border-rose-400 text-rose-900'
                          : 'bg-white border-orange-400 text-[#9A3412] shadow-xs hover:bg-rose-50'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      {val}
                    </button>
                  ))
                )}
              </div>

              {/* Source bank */}
              <div className="flex flex-wrap items-center gap-2.5">
                {q.orderItems.map((item) => {
                  const used = orderedSelection.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      disabled={used || checkedStatus !== 'idle'}
                      onClick={() => {
                        soundEngine.playClick();
                        setOrderedSelection((prev) => [...prev, item]);
                      }}
                      className={`min-h-[46px] px-4 py-2 rounded-xl border-2 font-extrabold text-sm sm:text-base transition-all ${
                        used
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-white border-slate-300 hover:border-[#F97316] text-[#2B1B27] shadow-xs'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {q.type === 'word-voice' && (
            <div className="space-y-3">
              <VoiceTextarea
                value={wordAnswer}
                onChange={setWordAnswer}
                lang="vi-VN"
                placeholder={`Con hãy gõ câu lời giải, phép tính & đáp số hoặc bấm nút micro đỏ để đọc bài giải nhé ${childName}...`}
                rows={4}
              />
              {checkedStatus === 'idle' && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <span>Mẹo: Viết đủ câu lời giải, phép tính và đáp số rồi bấm Kiểm tra nhé!</span>
                  <button
                    type="button"
                    onClick={handleRevealWordSample}
                    className="text-orange-600 hover:underline font-extrabold"
                  >
                    Xem bài giải mẫu ngay
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            {checkedStatus === 'idle' ? (
              <button
                type="button"
                disabled={!isAnswerReady()}
                onClick={handleCheck}
                className={`min-h-[50px] px-7 py-2.5 rounded-2xl font-extrabold text-base inline-flex items-center gap-2 transition-all ${
                  isAnswerReady()
                    ? 'bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white shadow-md active:scale-[0.98]'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <CheckCircle2 className="w-5 h-5" />
                Kiểm tra đáp án
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3 w-full justify-between">
                {checkedStatus === 'wrong' && (
                  <button
                    type="button"
                    onClick={handleRetryCurrent}
                    className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Thử làm lại
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextOrFinish}
                  className="ml-auto min-h-[50px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white font-extrabold text-base shadow-md inline-flex items-center gap-2 transition-all active:scale-[0.98]"
                >
                  {currentIndex < questions.length - 1 ? (
                    <>
                      Câu tiếp theo
                      <ArrowRight className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      Hoàn thành lâu đài
                      <Trophy className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* DETAILED EXPLANATION FEEDBACK BOX */}
          {checkedStatus !== 'idle' && (
            <div
              className={`rounded-2xl p-4 sm:p-5 border-2 space-y-2.5 animate-pop ${
                checkedStatus === 'correct'
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-rose-50 border-rose-300'
              }`}
            >
              <div className="flex items-center gap-2">
                {checkedStatus === 'correct' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
                <p
                  className={`font-extrabold text-base sm:text-lg ${
                    checkedStatus === 'correct' ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {checkedStatus === 'correct'
                    ? q.type === 'word-voice'
                      ? `Giỏi lắm ${childName}! Con đối chiếu với bài giải mẫu bên dưới nhé!`
                      : `Chính xác! Hoan hô ${childName}! 🌟`
                    : 'Chưa chính xác rồi, con xem lời giải chi tiết nhé!'}
                </p>
              </div>

              {q.type === 'word-voice' && q.sampleSolution && (
                <div className="rounded-xl bg-white/95 border border-emerald-200 p-3.5 space-y-1">
                  <p className="text-xs font-extrabold text-emerald-700 uppercase tracking-wide">
                    Bài giải mẫu chuẩn SGK:
                  </p>
                  <p className="text-sm sm:text-[15px] font-bold text-slate-800 whitespace-pre-line leading-relaxed">
                    {q.sampleSolution}
                  </p>
                </div>
              )}

              <div className="text-sm sm:text-[15px] font-semibold text-slate-800 leading-relaxed">
                <span className="font-extrabold text-[#2B1B27]">Lời giải chi tiết: </span>
                {q.explanation}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT: COMPANION & HINT SIDEBAR */}
        <aside className={`lg:col-span-4 bg-white/95 border-2 ${themeConfig.softBorder} rounded-3xl p-5 shadow-sm space-y-4`}>
          <div className="flex items-center gap-3.5">
            <div className={`w-16 h-16 rounded-2xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-1.5 flex items-center justify-center shrink-0`}>
              <CompanionAvatar
                alt={themeConfig.companionName}
                className="w-full h-full object-contain animate-mascot-float"
              />
            </div>
            <div>
              <p className={`text-xs font-extrabold ${themeConfig.accentText}`}>
                Bạn đồng hành
              </p>
              <p className="font-display text-lg font-extrabold text-[#2B1B27]">
                {themeConfig.companionName}
              </p>
            </div>
          </div>

          <div className={`rounded-2xl ${themeConfig.softBg} border ${themeConfig.softBorder} p-3.5 text-sm sm:text-[15px] font-semibold text-[#3B2335] leading-relaxed`}>
            {companionSpeech}
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowHint((v) => !v);
            }}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 text-amber-900 font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Lightbulb className="w-4 h-4 text-amber-600" />
            {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
          </button>

          <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs sm:text-sm font-bold text-slate-600">
            <p className="flex items-center justify-between">
              <span>Đã làm đúng:</span>
              <span className="text-emerald-700 font-extrabold tabular-nums">
                {Object.values(resultsMap).filter(Boolean).length}/{questions.length} câu
              </span>
            </p>
            <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#10B981] transition-all duration-300"
                style={{
                  width: `${Math.round(
                    (Object.values(resultsMap).filter(Boolean).length / questions.length) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
