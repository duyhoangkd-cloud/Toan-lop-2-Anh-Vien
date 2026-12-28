import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Link2,
  ListOrdered,
  Mic,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ScienceLesson, ScienceQuestion } from '../types';
import { ScienceVisual } from './ScienceVisual';
import { VoiceTextarea } from './VoiceTextarea';
import { CompanionAvatar } from './CompanionAvatar';
import { FireworksOverlay } from './FireworksOverlay';
import { usePersonalization } from '../context/PersonalizationContext';
import { soundEngine } from '../utils/sound';

interface ScienceSessionProps {
  lesson: ScienceLesson;
  onExit: () => void;
  onCompleteLesson: (
    lessonId: string,
    completedCount: number,
    totalCount: number
  ) => { earnedStars: number; goldStarsAwarded: number };
}

function normalizeText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:()"'“”‘’]/g, '')
    .replace(/\s+/g, ' ');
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
  if (arr.length > 1 && arr.every((v, idx) => v === items[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

const PAIR_COLORS = [
  'bg-emerald-100 border-emerald-500 text-emerald-950',
  'bg-sky-100 border-sky-500 text-sky-950',
  'bg-amber-100 border-amber-500 text-amber-950',
  'bg-violet-100 border-violet-500 text-violet-950',
  'bg-rose-100 border-rose-400 text-rose-950',
];

const QUESTION_TYPE_LABELS: Record<ScienceQuestion['type'], string> = {
  mcq: 'Trắc nghiệm',
  'multi-select': 'Chọn nhiều đáp án',
  'true-false': 'Nhận xét Đúng / Sai',
  match: 'Nối cặp phù hợp',
  'fill-blanks': 'Điền từ vào chỗ trống',
  order: 'Sắp xếp thứ tự',
  'open-voice': 'Chia sẻ & Ghi âm',
};

export const ScienceSession: React.FC<ScienceSessionProps> = ({
  lesson,
  onExit,
  onCompleteLesson,
}) => {
  const { childName, titledChildName, themeConfig } = usePersonalization();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showSunNote, setShowSunNote] = useState<boolean>(false);

  // Per-question user response state
  const [selectedKey, setSelectedKey] = useState<string>('');
  const [selectedMultiKeys, setSelectedMultiKeys] = useState<string[]>([]);
  const [tfAnswers, setTfAnswers] = useState<Record<string, 'T' | 'F'>>({});
  const [activeMatchLeftId, setActiveMatchLeftId] = useState<string | null>(null);
  const [matchMap, setMatchMap] = useState<Record<string, string>>({});
  const [blankValues, setBlankValues] = useState<Record<string, string>>({});
  const [activeBlankId, setActiveBlankId] = useState<string | null>(null);
  const [orderedSelection, setOrderedSelection] = useState<string[]>([]);
  const [openAnswer, setOpenAnswer] = useState<string>('');

  // Check & session state
  const [showHint, setShowHint] = useState<boolean>(false);
  const [checkedStatus, setCheckedStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [resultsMap, setResultsMap] = useState<Record<string, boolean>>({});
  const [streak, setStreak] = useState<number>(0);
  const [fireworksMode, setFireworksMode] = useState<'none' | 'mini' | 'full'>('none');
  const [summary, setSummary] = useState<{
    completedCount: number;
    totalCount: number;
    earnedStars: number;
    goldStarsAwarded: number;
  } | null>(null);

  const questions = lesson.questions;
  const q: ScienceQuestion = questions[currentIndex];

  const shuffledRightPairs = useMemo(() => {
    if (!q.matchPairs) return [];
    return deterministicShuffle(
      q.matchPairs.map((p) => ({ id: p.id, right: p.right })),
      q.id
    );
  }, [q.id, q.matchPairs]);

  const resetInputs = () => {
    setSelectedKey('');
    setSelectedMultiKeys([]);
    setTfAnswers({});
    setActiveMatchLeftId(null);
    setMatchMap({});
    setBlankValues({});
    setActiveBlankId(null);
    setOrderedSelection([]);
    setOpenAnswer('');
    setShowHint(false);
    setCheckedStatus('idle');
  };

  const handleJumpTo = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    soundEngine.playClick();
    setCurrentIndex(idx);
    resetInputs();
  };

  const isAnswerReady = (): boolean => {
    if (q.type === 'mcq') return selectedKey.length > 0;
    if (q.type === 'multi-select') return selectedMultiKeys.length > 0;
    if (q.type === 'true-false') {
      return !!q.tfRows && q.tfRows.every((r) => tfAnswers[r.id] === 'T' || tfAnswers[r.id] === 'F');
    }
    if (q.type === 'match') {
      return !!q.matchPairs && Object.keys(matchMap).length === q.matchPairs.length;
    }
    if (q.type === 'fill-blanks') {
      return !!q.blanks && q.blanks.every((b) => (blankValues[b.id] ?? '').trim().length > 0);
    }
    if (q.type === 'order') {
      return !!q.orderItems && orderedSelection.length === q.orderItems.length;
    }
    if (q.type === 'open-voice') {
      return openAnswer.trim().length >= 3;
    }
    return false;
  };

  const isBlankCorrect = (blankId: string): boolean => {
    const blank = q.blanks?.find((b) => b.id === blankId);
    if (!blank) return false;
    const normUser = normalizeText(blankValues[blankId] ?? '');
    return blank.acceptedAnswers.some((ans) => normalizeText(ans) === normUser);
  };

  const handleCheck = () => {
    if (checkedStatus !== 'idle') return;
    let isCorrect = false;

    if (q.type === 'mcq') {
      isCorrect = (q.correctKeys ?? []).includes(selectedKey);
    } else if (q.type === 'multi-select') {
      const targetSet = new Set(q.correctKeys ?? []);
      const userSet = new Set(selectedMultiKeys);
      isCorrect =
        targetSet.size === userSet.size &&
        Array.from(targetSet).every((k) => userSet.has(k));
    } else if (q.type === 'true-false' && q.tfRows) {
      isCorrect = q.tfRows.every((row) => tfAnswers[row.id] === row.answer);
    } else if (q.type === 'match' && q.matchPairs) {
      isCorrect = q.matchPairs.every((p) => matchMap[p.id] === p.right);
    } else if (q.type === 'fill-blanks' && q.blanks) {
      isCorrect = q.blanks.every((b) => isBlankCorrect(b.id));
    } else if (q.type === 'order' && q.correctOrder) {
      isCorrect =
        orderedSelection.length === q.correctOrder.length &&
        orderedSelection.every((item, idx) => item === q.correctOrder![idx]);
    } else if (q.type === 'open-voice') {
      isCorrect = openAnswer.trim().length >= 3;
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

  const handleRevealOpenSample = () => {
    soundEngine.playClick();
    if (!openAnswer.trim()) {
      setOpenAnswer('(Con đã đọc và xem gợi ý của bài học)');
    }
    setCheckedStatus('correct');
    setResultsMap((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleRetry = () => {
    soundEngine.playClick();
    resetInputs();
  };

  const handleNextOrFinish = () => {
    soundEngine.playClick();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      resetInputs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const finalResults = {
      ...resultsMap,
      [q.id]: resultsMap[q.id] === true || checkedStatus === 'correct',
    };
    const completedCount = questions.filter((item) => finalResults[item.id] === true).length;
    const { earnedStars, goldStarsAwarded } = onCompleteLesson(
      lesson.id,
      completedCount,
      questions.length
    );
    setSummary({
      completedCount,
      totalCount: questions.length,
      earnedStars,
      goldStarsAwarded,
    });
    if (earnedStars >= 2) {
      soundEngine.playVictory();
      setFireworksMode('full');
      window.setTimeout(() => setFireworksMode('none'), 3200);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartLesson = () => {
    soundEngine.playClick();
    setSummary(null);
    setCurrentIndex(0);
    setResultsMap({});
    setStreak(0);
    resetInputs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWordBankTap = (word: string) => {
    if (checkedStatus !== 'idle' || !q.blanks) return;
    soundEngine.playClick();
    // Fill active blank if chosen, otherwise first empty blank, otherwise first blank
    const targetId =
      (activeBlankId && q.blanks.some((b) => b.id === activeBlankId) ? activeBlankId : null) ??
      q.blanks.find((b) => !(blankValues[b.id] ?? '').trim())?.id ??
      q.blanks[0]?.id;
    if (!targetId) return;
    setBlankValues((prev) => ({ ...prev, [targetId]: word }));
    // Move focus to next empty blank automatically
    const nextEmpty = q.blanks.find(
      (b) => b.id !== targetId && !(blankValues[b.id] ?? '').trim()
    );
    setActiveBlankId(nextEmpty?.id ?? null);
  };

  const handleMatchLeftClick = (leftId: string) => {
    if (checkedStatus !== 'idle') return;
    soundEngine.playClick();
    if (matchMap[leftId]) {
      // Unpair on tap
      setMatchMap((prev) => {
        const next = { ...prev };
        delete next[leftId];
        return next;
      });
      setActiveMatchLeftId(leftId);
      return;
    }
    setActiveMatchLeftId((cur) => (cur === leftId ? null : leftId));
  };

  const handleMatchRightClick = (rightText: string) => {
    if (checkedStatus !== 'idle' || !activeMatchLeftId) return;
    soundEngine.playClick();
    setMatchMap((prev) => {
      const next = { ...prev };
      // Remove rightText if previously paired to another left item
      for (const k of Object.keys(next)) {
        if (next[k] === rightText) {
          delete next[k];
        }
      }
      next[activeMatchLeftId] = rightText;
      return next;
    });
    setActiveMatchLeftId(null);
  };

  // SUMMARY SCREEN
  if (summary) {
    const pct =
      summary.totalCount > 0
        ? Math.round((summary.completedCount / summary.totalCount) * 100)
        : 100;

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-pop">
        <FireworksOverlay
          active={fireworksMode !== 'none'}
          mode={fireworksMode === 'full' ? 'full' : 'mini'}
        />

        <div className="bg-white/95 border-2 border-[#A7F3D0] rounded-[30px] p-6 sm:p-8 shadow-[0_14px_36px_rgba(5,150,105,0.14)] text-center space-y-6">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-[#ECFDF5] border-2 border-[#A7F3D0] p-2 flex items-center justify-center">
            <CompanionAvatar
              alt={`${themeConfig.companionName} chúc mừng ${childName}`}
              className="w-full h-full object-contain animate-mascot-float select-none"
            />
          </div>

          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#047857] text-xs sm:text-sm font-extrabold">
              <Trophy className="w-4 h-4 text-[#059669]" />
              Hoàn thành {lesson.badge}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
              {summary.earnedStars >= 3
                ? `Xuất sắc quá ${titledChildName} ơi!`
                : summary.earnedStars >= 2
                ? `Giỏi lắm ${childName} ơi!`
                : `Cố lên nhé ${childName}, con đã hoàn thành bài rồi!`}
            </h1>
            <p className="text-sm sm:text-base font-semibold text-[#475569]">
              {lesson.title} ({lesson.sourcePages})
            </p>
          </div>

          {/* Stars */}
          <div className="flex items-center justify-center gap-3 py-1">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-11 h-11 sm:w-12 sm:h-12 transition-transform ${
                  s <= summary.earnedStars
                    ? 'text-[#F59E0B] fill-[#F59E0B] scale-105 drop-shadow-sm'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>

          {/* Score + Gold stars */}
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3.5">
              <p className="text-xs font-bold text-[#047857]">Kết quả bài học</p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#065F46] tabular-nums">
                {summary.completedCount}/{summary.totalCount} câu ({pct}%)
              </p>
            </div>
            <div className="rounded-2xl bg-[#FEF9C3] border border-[#FDE047] p-3.5">
              <p className="text-xs font-bold text-[#92400E]">Sao vàng nhận được</p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#B45309] tabular-nums">
                +{summary.goldStarsAwarded} ⭐
              </p>
            </div>
          </div>

          {/* Sun Note Recap */}
          <div className="text-left rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#B45309] font-extrabold text-sm sm:text-base">
              <Sun className="w-5 h-5 text-[#F59E0B] fill-[#FDE047] shrink-0" />
              <span>Ghi nhớ Mặt Trời của bài học</span>
            </div>
            <p className="text-sm sm:text-[15px] font-semibold text-[#78350F] leading-relaxed">
              {lesson.sunNote}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartLesson}
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border-2 border-[#6EE7B7] text-[#065F46] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại bài này
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onExit();
              }}
              className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(5,150,105,0.28)] inline-flex items-center gap-2 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại danh sách bài
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-7 space-y-5 animate-pop">
      <FireworksOverlay
        active={fireworksMode !== 'none'}
        mode={fireworksMode === 'full' ? 'full' : 'mini'}
      />

      {/* TOP BAR: Back + Lesson Info + Sun Note Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onExit();
          }}
          className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-white/95 hover:bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] font-extrabold text-sm inline-flex items-center gap-1.5 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#059669]" />
          Quay lại
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowSunNote((v) => !v);
          }}
          className={`min-h-[44px] px-3.5 py-2 rounded-2xl border-2 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors ${
            showSunNote
              ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
              : 'bg-white/95 hover:bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]'
          }`}
        >
          <Sun className="w-4 h-4 text-[#F59E0B] fill-[#FDE047]" />
          <span>Ghi nhớ Mặt Trời</span>
          {showSunNote ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* LESSON HEADER BANNER */}
      <section className="rounded-3xl bg-gradient-to-br from-[#34D399] via-[#10B981] to-[#059669] border-b-[5px] border-[#047857] text-white p-4 sm:p-5 shadow-[0_10px_24px_rgba(5,150,105,0.16)] space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-white/90">
              {lesson.themeTitle} · {lesson.badge} ({lesson.sourcePages})
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-snug">
              {lesson.title}
            </h1>
          </div>
          <div
            className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-2xl shrink-0"
            aria-hidden="true"
          >
            {lesson.symbol}
          </div>
        </div>

        {/* Question Step Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {questions.map((item, idx) => {
            const done = resultsMap[item.id] === true;
            const failed = resultsMap[item.id] === false;
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJumpTo(idx)}
                className={`min-w-[36px] h-9 px-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1 transition-all ${
                  isCurrent
                    ? 'bg-white text-[#047857] shadow-sm scale-105'
                    : done
                    ? 'bg-[#D1FAE5]/95 text-[#065F46]'
                    : failed
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
                aria-label={`Chuyển đến câu ${idx + 1}`}
              >
                <span>{idx + 1}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* EXPANDABLE SUN NOTE (GHI NHỚ MẶT TRỜI) */}
      {showSunNote && (
        <section className="rounded-3xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 sm:p-5 shadow-xs space-y-3 animate-pop">
          <div className="flex items-center gap-2 text-[#B45309]">
            <Sun className="w-5 h-5 text-[#F59E0B] fill-[#FDE047] shrink-0" />
            <h2 className="font-display text-base sm:text-lg font-extrabold">
              Ghi nhớ Mặt Trời · Kiến thức cốt lõi SGK
            </h2>
          </div>
          <p className="text-sm sm:text-base font-bold text-[#78350F] leading-relaxed">
            {lesson.sunNote}
          </p>
          {lesson.keyPoints.length > 0 && (
            <ul className="space-y-1.5 pt-1 border-t border-[#FDE68A]">
              {lesson.keyPoints.map((pt, i) => (
                <li
                  key={i}
                  className="text-xs sm:text-sm font-semibold text-[#92400E] flex items-start gap-2 leading-relaxed"
                >
                  <span className="text-[#F59E0B] font-extrabold shrink-0">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* MAIN QUESTION CARD */}
      <section className="bg-white/95 border-2 border-[#A7F3D0] rounded-[28px] p-5 sm:p-6 shadow-[0_10px_28px_rgba(5,150,105,0.09)] space-y-5">
        {/* Question Meta + Companion Mini Speech */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#047857] text-xs sm:text-sm font-extrabold">
              Câu {currentIndex + 1}/{questions.length} · {q.activityLabel}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
              {QUESTION_TYPE_LABELS[q.type]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl ${themeConfig.softBg} border ${themeConfig.softBorder} p-0.5 flex items-center justify-center shrink-0`}>
              <CompanionAvatar
                alt={themeConfig.companionName}
                className="w-full h-full object-contain select-none"
              />
            </div>
            <span className="text-xs font-bold text-[#475569]">
              Cùng {themeConfig.companionName} khám phá nhé {childName}!
            </span>
          </div>
        </div>

        {/* Question Prompt & Optional Context */}
        <div className="space-y-2">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#1E293B] leading-relaxed">
            {q.prompt}
          </h2>
          {q.contextNote && (
            <div className="rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] px-4 py-3 text-sm sm:text-[15px] font-semibold text-[#166534] leading-relaxed">
              {q.contextNote}
            </div>
          )}
        </div>

        {/* SVG Visual Illustration */}
        {q.visualId && (
          <div className="rounded-2xl bg-[#F8FAFC] border border-emerald-100 p-3 sm:p-4 flex items-center justify-center">
            <ScienceVisual visualId={q.visualId} />
          </div>
        )}

        {/* ========== INTERACTION AREA BY QUESTION TYPE ========== */}

        {/* 1. MCQ (Single choice) */}
        {q.type === 'mcq' && q.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              const isRight = (q.correctKeys ?? []).includes(opt.key);
              let styleClass =
                'bg-white hover:bg-[#ECFDF5] border-slate-200 hover:border-[#34D399] text-[#1E293B]';
              if (checkedStatus === 'idle' && isSelected) {
                styleClass =
                  'bg-[#ECFDF5] border-[#059669] text-[#065F46] ring-2 ring-[#A7F3D0]';
              } else if (checkedStatus !== 'idle') {
                if (isRight) {
                  styleClass = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                } else if (isSelected && !isRight) {
                  styleClass = 'bg-rose-50 border-rose-400 text-rose-900';
                } else {
                  styleClass = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={checkedStatus !== 'idle'}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedKey(opt.key);
                  }}
                  className={`min-h-[60px] p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${styleClass}`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0 ${
                      checkedStatus !== 'idle' && isRight
                        ? 'bg-[#059669] text-white'
                        : checkedStatus !== 'idle' && isSelected && !isRight
                        ? 'bg-rose-500 text-white'
                        : isSelected
                        ? 'bg-[#10B981] text-white'
                        : 'bg-emerald-50 text-[#047857]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-sm sm:text-base font-bold leading-snug pt-0.5">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* 2. MULTI-SELECT */}
        {q.type === 'multi-select' && q.options && (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-bold text-[#047857]">
              ✨ Con hãy chạm chọn TẤT CẢ các đáp án đúng nhé!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt) => {
                const isSelected = selectedMultiKeys.includes(opt.key);
                const isRight = (q.correctKeys ?? []).includes(opt.key);
                let styleClass =
                  'bg-white hover:bg-[#ECFDF5] border-slate-200 hover:border-[#34D399] text-[#1E293B]';
                if (checkedStatus === 'idle' && isSelected) {
                  styleClass =
                    'bg-[#ECFDF5] border-[#059669] text-[#065F46] ring-2 ring-[#A7F3D0]';
                } else if (checkedStatus !== 'idle') {
                  if (isRight) {
                    styleClass = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                  } else if (isSelected && !isRight) {
                    styleClass = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    styleClass = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={checkedStatus !== 'idle'}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedMultiKeys((prev) =>
                        prev.includes(opt.key)
                          ? prev.filter((k) => k !== opt.key)
                          : [...prev, opt.key]
                      );
                    }}
                    className={`min-h-[60px] p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${styleClass}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border-2 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#059669] border-[#059669] text-white'
                          : 'bg-white border-emerald-300 text-[#047857]'
                      }`}
                    >
                      {isSelected ? '✓' : opt.key}
                    </span>
                    <span className="text-sm sm:text-base font-bold leading-snug">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. TRUE / FALSE (including custom labels: Nên làm / Không nên, Có lợi / Gây hại, Đồng tình / Không đồng tình...) */}
        {q.type === 'true-false' && q.tfRows && (
          <div className="space-y-3">
            {q.tfRows.map((row, idx) => {
              const chosen = tfAnswers[row.id];
              const isRowCorrect = chosen === row.answer;
              const trueLabel = q.tfTrueLabel ?? 'Đúng';
              const falseLabel = q.tfFalseLabel ?? 'Sai';

              return (
                <div
                  key={row.id}
                  className={`rounded-2xl border-2 p-4 space-y-3 transition-colors ${
                    checkedStatus === 'idle'
                      ? 'bg-slate-50/70 border-slate-200'
                      : isRowCorrect
                      ? 'bg-[#ECFDF5] border-[#34D399]'
                      : 'bg-rose-50 border-rose-300'
                  }`}
                >
                  <p className="text-sm sm:text-base font-bold text-[#1E293B] leading-relaxed">
                    <span className="text-[#059669] font-extrabold mr-1.5">{idx + 1}.</span>
                    {row.statement}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {(['T', 'F'] as const).map((val) => {
                      const label = val === 'T' ? trueLabel : falseLabel;
                      const isPicked = chosen === val;
                      const isExpected = row.answer === val;

                      let btnClass =
                        'bg-white hover:bg-emerald-50 border-slate-300 text-slate-700';
                      if (checkedStatus === 'idle' && isPicked) {
                        btnClass =
                          val === 'T'
                            ? 'bg-[#059669] border-[#047857] text-white shadow-xs'
                            : 'bg-[#EA580C] border-[#C2410C] text-white shadow-xs';
                      } else if (checkedStatus !== 'idle') {
                        if (isExpected) {
                          btnClass = 'bg-[#059669] border-[#047857] text-white';
                        } else if (isPicked && !isExpected) {
                          btnClass = 'bg-rose-500 border-rose-600 text-white';
                        } else {
                          btnClass = 'bg-white/70 border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={val}
                          type="button"
                          disabled={checkedStatus !== 'idle'}
                          onClick={() => {
                            soundEngine.playClick();
                            setTfAnswers((prev) => ({ ...prev, [row.id]: val }));
                          }}
                          className={`min-h-[44px] px-4 py-2 rounded-xl border-2 font-extrabold text-sm transition-all ${btnClass}`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  {checkedStatus !== 'idle' && (
                    <p
                      className={`text-xs sm:text-sm font-semibold leading-relaxed pt-1 ${
                        isRowCorrect ? 'text-[#065F46]' : 'text-rose-800'
                      }`}
                    >
                      {isRowCorrect ? '✅ Chính xác! ' : '💡 Giải thích: '}
                      {row.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 4. MATCH (Tap left then tap right) */}
        {q.type === 'match' && q.matchPairs && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-bold text-[#047857] inline-flex items-center gap-1.5">
                <Link2 className="w-4 h-4" />
                Chạm 1 ô bên trái rồi chạm ô tương ứng bên phải để nối cặp nhé!
              </p>
              {checkedStatus === 'idle' && Object.keys(matchMap).length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setMatchMap({});
                    setActiveMatchLeftId(null);
                  }}
                  className="text-xs font-extrabold text-rose-600 hover:underline"
                >
                  Xóa hết nối
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Left column */}
              <div className="space-y-2.5">
                {q.matchLeftTitle && (
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#047857] px-1">
                    {q.matchLeftTitle}
                  </p>
                )}
                {q.matchPairs.map((pair, idx) => {
                  const pairedRight = matchMap[pair.id];
                  const isActive = activeMatchLeftId === pair.id;
                  const colorBadge = PAIR_COLORS[idx % PAIR_COLORS.length];
                  const isPairCorrect = pairedRight === pair.right;

                  let cardClass = 'bg-white border-slate-200 hover:border-[#34D399] text-[#1E293B]';
                  if (checkedStatus !== 'idle') {
                    cardClass = isPairCorrect
                      ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                      : 'bg-rose-50 border-rose-400 text-rose-900';
                  } else if (isActive) {
                    cardClass = 'bg-[#ECFDF5] border-[#059669] ring-2 ring-[#6EE7B7] text-[#065F46]';
                  } else if (pairedRight) {
                    cardClass = colorBadge;
                  }

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={checkedStatus !== 'idle'}
                      onClick={() => handleMatchLeftClick(pair.id)}
                      className={`w-full min-h-[58px] p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-2 transition-all ${cardClass}`}
                    >
                      <span className="text-sm sm:text-[15px] font-bold leading-snug">
                        <span className="font-extrabold mr-1.5">{idx + 1}.</span>
                        {pair.left}
                      </span>
                      {pairedRight && (
                        <span className="px-2 py-0.5 rounded-lg bg-white/80 text-xs font-extrabold shrink-0">
                          Đã nối #{idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right column */}
              <div className="space-y-2.5">
                {q.matchRightTitle && (
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#047857] px-1">
                    {q.matchRightTitle}
                  </p>
                )}
                {shuffledRightPairs.map((item) => {
                  const matchedLeftIndex = q.matchPairs!.findIndex(
                    (p) => matchMap[p.id] === item.right
                  );
                  const isPaired = matchedLeftIndex !== -1;
                  const colorBadge = isPaired
                    ? PAIR_COLORS[matchedLeftIndex % PAIR_COLORS.length]
                    : '';

                  let cardClass = activeMatchLeftId
                    ? 'bg-white border-emerald-300 hover:bg-[#ECFDF5] hover:border-[#059669] text-[#1E293B]'
                    : 'bg-white border-slate-200 text-[#1E293B]';
                  if (isPaired && checkedStatus === 'idle') {
                    cardClass = colorBadge;
                  } else if (checkedStatus !== 'idle' && isPaired) {
                    const leftPair = q.matchPairs![matchedLeftIndex];
                    cardClass =
                      leftPair.right === item.right
                        ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                        : 'bg-rose-50 border-rose-400 text-rose-900';
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={checkedStatus !== 'idle' || !activeMatchLeftId}
                      onClick={() => handleMatchRightClick(item.right)}
                      className={`w-full min-h-[58px] p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-2 transition-all ${cardClass}`}
                    >
                      <span className="text-sm sm:text-[15px] font-bold leading-snug">
                        {item.right}
                      </span>
                      {isPaired && (
                        <span className="px-2 py-0.5 rounded-lg bg-white/80 text-xs font-extrabold shrink-0">
                          #{matchedLeftIndex + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 5. FILL-BLANKS */}
        {q.type === 'fill-blanks' && q.blanks && (
          <div className="space-y-4">
            {q.wordBank && q.wordBank.length > 0 && (
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3.5 space-y-2">
                <p className="text-xs sm:text-sm font-extrabold text-[#047857]">
                  Từ gợi ý (chạm để điền nhanh vào chỗ trống):
                </p>
                <div className="flex flex-wrap gap-2">
                  {q.wordBank.map((word, idx) => (
                    <button
                      key={`${word}-${idx}`}
                      type="button"
                      disabled={checkedStatus !== 'idle'}
                      onClick={() => handleWordBankTap(word)}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#D1FAE5] border-2 border-[#6EE7B7] text-[#065F46] font-extrabold text-sm shadow-xs transition-all active:scale-95 disabled:opacity-60"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              {q.blanks.map((blank, idx) => {
                const val = blankValues[blank.id] ?? '';
                const right = checkedStatus !== 'idle' && isBlankCorrect(blank.id);
                const wrong = checkedStatus !== 'idle' && !right;
                const isActive = activeBlankId === blank.id;

                return (
                  <div
                    key={blank.id}
                    className={`rounded-2xl border-2 p-4 space-y-2.5 ${
                      right
                        ? 'bg-[#ECFDF5] border-[#34D399]'
                        : wrong
                        ? 'bg-rose-50 border-rose-300'
                        : isActive
                        ? 'bg-[#F0FDF4] border-[#10B981]'
                        : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="text-sm sm:text-base font-bold text-[#1E293B] leading-relaxed flex flex-wrap items-center gap-2">
                      <span className="text-[#059669] font-extrabold">{idx + 1}.</span>
                      {blank.before && <span>{blank.before}</span>}
                      <input
                        type="text"
                        value={val}
                        disabled={checkedStatus !== 'idle'}
                        onFocus={() => setActiveBlankId(blank.id)}
                        onChange={(e) =>
                          setBlankValues((prev) => ({
                            ...prev,
                            [blank.id]: e.target.value,
                          }))
                        }
                        placeholder={blank.placeholder ?? 'Điền từ...'}
                        aria-label={`Ô điền từ số ${idx + 1}`}
                        className={`min-w-[140px] sm:min-w-[180px] flex-1 max-w-xs px-3.5 py-2 rounded-xl border-2 bg-white text-sm sm:text-base font-extrabold text-[#065F46] focus:outline-none ${
                          right
                            ? 'border-[#059669]'
                            : wrong
                            ? 'border-rose-400 text-rose-800'
                            : 'border-emerald-300 focus:border-[#059669]'
                        }`}
                      />
                      {blank.after && <span>{blank.after}</span>}
                    </div>

                    {blank.options && blank.options.length > 0 && checkedStatus === 'idle' && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {blank.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setBlankValues((prev) => ({ ...prev, [blank.id]: opt }));
                            }}
                            className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-extrabold transition-colors ${
                              val === opt
                                ? 'bg-[#059669] border-[#047857] text-white'
                                : 'bg-white hover:bg-emerald-50 border-emerald-200 text-[#065F46]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {wrong && (
                      <p className="text-xs sm:text-sm font-extrabold text-[#047857]">
                        👉 Đáp án đúng: <span className="underline">{blank.displayAnswer}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 6. ORDER (Tap items in sequence) */}
        {q.type === 'order' && q.orderItems && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-bold text-[#047857] inline-flex items-center gap-1.5">
                <ListOrdered className="w-4 h-4" />
                {q.orderDirectionLabel ?? 'Chạm lần lượt các thẻ theo đúng thứ tự nhé!'}
              </p>
              {checkedStatus === 'idle' && orderedSelection.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setOrderedSelection([]);
                  }}
                  className="text-xs font-extrabold text-rose-600 hover:underline"
                >
                  Xếp lại từ đầu
                </button>
              )}
            </div>

            {/* Selected ordered slots */}
            <div className="rounded-2xl bg-[#F0FDF4] border-2 border-dashed border-[#6EE7B7] p-3.5 space-y-2">
              <p className="text-xs font-extrabold text-[#047857]">
                Thứ tự con đã chọn ({orderedSelection.length}/{q.orderItems.length}):
              </p>
              {orderedSelection.length === 0 ? (
                <p className="text-sm font-semibold text-slate-400 italic py-2">
                  Chạm vào các thẻ bên dưới để xếp theo thứ tự từ 1 đến {q.orderItems.length}...
                </p>
              ) : (
                <div className="space-y-2">
                  {orderedSelection.map((item, idx) => {
                    const expected = q.correctOrder?.[idx];
                    const itemRight = checkedStatus !== 'idle' && item === expected;
                    const itemWrong = checkedStatus !== 'idle' && item !== expected;
                    return (
                      <button
                        key={`${item}-${idx}`}
                        type="button"
                        disabled={checkedStatus !== 'idle'}
                        onClick={() => {
                          soundEngine.playClick();
                          setOrderedSelection((prev) => prev.filter((_, i) => i !== idx));
                        }}
                        className={`w-full p-3 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${
                          itemRight
                            ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                            : itemWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-900'
                            : 'bg-white border-[#34D399] text-[#1E293B] hover:bg-rose-50/40'
                        }`}
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#059669] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] font-bold flex-1">{item}</span>
                        {checkedStatus === 'idle' && (
                          <span className="text-xs font-bold text-slate-400">Bỏ chọn</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Remaining pool */}
            {checkedStatus === 'idle' && (
              <div className="space-y-2">
                {q.orderItems
                  .filter((item) => !orderedSelection.includes(item))
                  .map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setOrderedSelection((prev) => [...prev, item]);
                      }}
                      className="w-full min-h-[52px] p-3.5 rounded-2xl bg-white hover:bg-[#ECFDF5] border-2 border-slate-200 hover:border-[#10B981] text-left text-sm sm:text-[15px] font-bold text-[#1E293B] transition-all active:scale-[0.99]"
                    >
                      + {item}
                    </button>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* 7. OPEN-VOICE (VoiceTextarea vi-VN + Guide Prompts + Self-check) */}
        {q.type === 'open-voice' && (
          <div className="space-y-3.5">
            {q.guidePrompts && q.guidePrompts.length > 0 && (
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3.5 space-y-1.5">
                <p className="text-xs sm:text-sm font-extrabold text-[#047857] inline-flex items-center gap-1.5">
                  <Mic className="w-4 h-4 text-[#059669]" />
                  Gợi ý để {childName} trả lời (nói hoặc viết đều được):
                </p>
                <ul className="space-y-1">
                  {q.guidePrompts.map((gp, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm font-semibold text-[#065F46] flex items-start gap-2"
                    >
                      <span className="text-[#10B981] font-extrabold">•</span>
                      <span>{gp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <VoiceTextarea
              value={openAnswer}
              onChange={setOpenAnswer}
              lang="vi-VN"
              rows={4}
              ariaLabel="Câu trả lời của bé cho hoạt động Tự nhiên và Xã hội"
              placeholder={`${childName} hãy bấm nút tròn đỏ để nói câu trả lời hoặc gõ bằng bàn phím nhé...`}
            />
          </div>
        )}

        {/* HINT PANEL */}
        {showHint && (
          <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-4 py-3 flex items-start gap-2.5 animate-pop">
            <Lightbulb className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
            <div className="text-sm font-semibold text-[#92400E] leading-relaxed">
              <span className="font-extrabold">Gợi ý của {themeConfig.companionName}: </span>
              {q.hint}
            </div>
          </div>
        )}

        {/* FEEDBACK BOX AFTER CHECKING */}
        {checkedStatus !== 'idle' && (
          <div
            className={`rounded-2xl border-2 p-4 sm:p-5 space-y-2 animate-pop ${
              checkedStatus === 'correct'
                ? 'bg-[#ECFDF5] border-[#34D399]'
                : 'bg-rose-50 border-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {checkedStatus === 'correct' ? (
                <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
              )}
              <p
                className={`font-display text-base sm:text-lg font-extrabold ${
                  checkedStatus === 'correct' ? 'text-[#065F46]' : 'text-rose-800'
                }`}
              >
                {checkedStatus === 'correct'
                  ? q.type === 'open-voice'
                    ? `Tuyệt vời lắm ${childName}! Hãy đối chiếu với gợi ý chuẩn SGK nhé:`
                    : `Chính xác rồi ${childName} ơi! Giỏi quá! 🎉`
                  : `Chưa đúng hết rồi ${childName} ơi — cùng xem lời giải và thử lại nhé!`}
              </p>
            </div>
            <p
              className={`text-sm sm:text-[15px] font-semibold leading-relaxed whitespace-pre-line ${
                checkedStatus === 'correct' ? 'text-[#065F46]' : 'text-rose-900'
              }`}
            >
              {q.solution}
            </p>
          </div>
        )}

        {/* ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-emerald-100">
          <div className="flex items-center gap-2">
            {checkedStatus === 'idle' && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowHint((v) => !v);
                }}
                className="min-h-[46px] px-4 py-2 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <Lightbulb className="w-4 h-4 text-[#F59E0B]" />
                {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
              </button>
            )}

            {checkedStatus === 'wrong' && (
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[46px] px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 border-2 border-[#6EE7B7] text-[#047857] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại câu này
              </button>
            )}

            {checkedStatus === 'idle' && q.type === 'open-voice' && (
              <button
                type="button"
                onClick={handleRevealOpenSample}
                className="min-h-[46px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#059669]" />
                Xem gợi ý mẫu
              </button>
            )}
          </div>

          <div>
            {checkedStatus === 'idle' ? (
              <button
                type="button"
                disabled={!isAnswerReady()}
                onClick={handleCheck}
                className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] disabled:opacity-45 disabled:cursor-not-allowed text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(5,150,105,0.28)] inline-flex items-center gap-2 transition-all active:scale-[0.98]"
              >
                <CheckCircle2 className="w-5 h-5" />
                {q.type === 'open-voice'
                  ? `Hoàn thành & Xem gợi ý`
                  : 'Kiểm tra đáp án'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextOrFinish}
                className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white font-extrabold text-sm sm:text-base shadow-[0_6px_16px_rgba(5,150,105,0.28)] inline-flex items-center gap-2 transition-all active:scale-[0.98]"
              >
                <span>
                  {currentIndex < questions.length - 1
                    ? 'Câu tiếp theo'
                    : 'Hoàn thành bài học'}
                </span>
                {currentIndex < questions.length - 1 ? (
                  <ArrowRight className="w-5 h-5" />
                ) : (
                  <Trophy className="w-5 h-5" />
                )}
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
