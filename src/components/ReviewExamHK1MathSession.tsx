import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ReviewHK1MathExam,
  ReviewMathQuestion,
} from '../data/reviewExamHK1';
import {
  InteractiveRulerDrawer,
  ReviewMathVisual,
} from './ReviewExamHK1Visuals';
import { VoiceTextarea } from './VoiceTextarea';
import { FireworksOverlay } from './FireworksOverlay';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface ReviewExamHK1MathSessionProps {
  exam: ReviewHK1MathExam;
  onExit: () => void;
  onCompleteExam: (
    examId: string,
    score: number,
    maxScore: number
  ) => { earnedStars: number; goldStarsAwarded: number };
}

function normalizeAnswer(str: string): string {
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
  return Math.round(val * 100) / 100;
}

function formatPointDisplay(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/0$/, '');
}

const PAIR_BADGE_COLORS = [
  'bg-sky-100 border-sky-400 text-sky-900',
  'bg-pink-100 border-pink-400 text-pink-900',
  'bg-amber-100 border-amber-400 text-amber-900',
  'bg-emerald-100 border-emerald-400 text-emerald-900',
];

export const ReviewExamHK1MathSession: React.FC<ReviewExamHK1MathSessionProps> = ({
  exam,
  onExit,
  onCompleteExam,
}) => {
  const { themeConfig, childName, titledChildName } = usePersonalization();

  // Optional countdown timer
  const [showTimer, setShowTimer] = useState<boolean>(true);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(exam.suggestedMinutes * 60);

  // Answers state by question type
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<string, Record<string, string>>>({});
  const [verticalAnswers, setVerticalAnswers] = useState<Record<string, Record<string, string>>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<string, string>>>({});
  const [matchActiveLeft, setMatchActiveLeft] = useState<Record<string, string | null>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<string, 'Đ' | 'S'>>>({});
  const [rulerAnswers, setRulerAnswers] = useState<
    Record<string, { start: number | null; end: number | null }>
  >({});
  const [wordSolText, setWordSolText] = useState<Record<string, string>>({});
  const [wordNumberAns, setWordNumberAns] = useState<Record<string, string>>({});

  // Submission state
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [rewardBanner, setRewardBanner] = useState<{
    earnedStars: number;
    goldStarsAwarded: number;
  } | null>(null);
  const [showFireworks, setShowFireworks] = useState<boolean>(false);

  // Shuffled right-hand columns for match questions
  const shuffledMatchRightMap = useMemo(() => {
    const map: Record<string, { id: string; right: string }[]> = {};
    exam.questions.forEach((q) => {
      if (q.type === 'match' && q.matchPairs) {
        map[q.id] = deterministicShuffle(
          q.matchPairs.map((p) => ({ id: p.id, right: p.right })),
          `${exam.id}-${q.id}`
        );
      }
    });
    return map;
  }, [exam]);

  useEffect(() => {
    if (submitted || timerPaused || !showTimer) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted, timerPaused, showTimer]);

  const isQuestionAnswered = (q: ReviewMathQuestion): boolean => {
    if (q.type === 'mcq') return Boolean(mcqAnswers[q.id]);
    if (q.type === 'fill-blanks' && q.blanks) {
      const m = blankAnswers[q.id] ?? {};
      return q.blanks.some((b) => (m[b.id] ?? '').trim().length > 0);
    }
    if (q.type === 'vertical-calc' && q.verticalItems) {
      const m = verticalAnswers[q.id] ?? {};
      return q.verticalItems.some((v) => (m[v.id] ?? '').trim().length > 0);
    }
    if (q.type === 'match' && q.matchPairs) {
      return Object.keys(matchAnswers[q.id] ?? {}).length > 0;
    }
    if (q.type === 'true-false' && q.tfRows) {
      return Object.keys(tfAnswers[q.id] ?? {}).length > 0;
    }
    if (q.type === 'ruler-draw') {
      const r = rulerAnswers[q.id];
      return Boolean(r && r.start !== null && r.end !== null);
    }
    if (q.type === 'word-problem') {
      return (wordNumberAns[q.id] ?? '').trim().length > 0;
    }
    return false;
  };

  const scoreQuestion = (q: ReviewMathQuestion): number => {
    if (q.type === 'mcq') {
      return mcqAnswers[q.id] === q.correctKey ? q.points : 0;
    }
    if (q.type === 'fill-blanks' && q.blanks) {
      const m = blankAnswers[q.id] ?? {};
      let ok = 0;
      q.blanks.forEach((b) => {
        const val = normalizeAnswer(m[b.id] ?? '');
        if (b.acceptedAnswers.some((ans) => normalizeAnswer(ans) === val)) {
          ok += 1;
        }
      });
      return roundScore((ok / q.blanks.length) * q.points);
    }
    if (q.type === 'vertical-calc' && q.verticalItems) {
      const m = verticalAnswers[q.id] ?? {};
      let ok = 0;
      q.verticalItems.forEach((v) => {
        const cleaned = (m[v.id] ?? '').trim();
        if (cleaned !== '' && Number(cleaned) === v.answer) {
          ok += 1;
        }
      });
      return roundScore((ok / q.verticalItems.length) * q.points);
    }
    if (q.type === 'match' && q.matchPairs) {
      const m = matchAnswers[q.id] ?? {};
      let ok = 0;
      q.matchPairs.forEach((p) => {
        if (m[p.id] === p.id) ok += 1;
      });
      return roundScore((ok / q.matchPairs.length) * q.points);
    }
    if (q.type === 'true-false' && q.tfRows) {
      const m = tfAnswers[q.id] ?? {};
      let ok = 0;
      q.tfRows.forEach((r) => {
        if (m[r.id] === r.answer) ok += 1;
      });
      return roundScore((ok / q.tfRows.length) * q.points);
    }
    if (q.type === 'ruler-draw' && q.rulerSpec) {
      const r = rulerAnswers[q.id];
      if (!r || r.start === null || r.end === null) return 0;
      return Math.abs(r.end - r.start) === q.rulerSpec.targetCm ? q.points : 0;
    }
    if (q.type === 'word-problem' && q.wordProblem) {
      const numVal = normalizeAnswer(wordNumberAns[q.id] ?? '');
      const expected = normalizeAnswer(q.wordProblem.answerNumber);
      return numVal === expected ? q.points : 0;
    }
    return 0;
  };

  const maxScore = useMemo(
    () => roundScore(exam.questions.reduce((s, q) => s + q.points, 0)),
    [exam]
  );

  const totalScore = useMemo(
    () => Math.min(maxScore, roundScore(exam.questions.reduce((s, q) => s + scoreQuestion(q), 0))),
    [
      exam,
      maxScore,
      mcqAnswers,
      blankAnswers,
      verticalAnswers,
      matchAnswers,
      tfAnswers,
      rulerAnswers,
      wordNumberAns,
    ]
  );

  const answeredCount = exam.questions.filter((q) => isQuestionAnswered(q)).length;

  const handleSubmitExam = () => {
    setSubmitted(true);
    soundEngine.playVictory();
    setShowFireworks(true);
    const reward = onCompleteExam(exam.id, totalScore, maxScore);
    setRewardBanner(reward);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryExam = () => {
    soundEngine.playClick();
    setMcqAnswers({});
    setBlankAnswers({});
    setVerticalAnswers({});
    setMatchAnswers({});
    setMatchActiveLeft({});
    setTfAnswers({});
    setRulerAnswers({});
    setWordSolText({});
    setWordNumberAns({});
    setSubmitted(false);
    setRewardBanner(null);
    setShowFireworks(false);
    setRemainingSeconds(exam.suggestedMinutes * 60);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(`math-q-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Match helpers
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
                    : 'bg-sky-50 border-sky-200 text-sky-800'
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
          <div className="text-xs font-extrabold uppercase tracking-wide text-sky-600 inline-flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" />
            Môn Toán · Ôn tập thi HK1 · {exam.codeLabel}
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#3B2335] mt-0.5">
            {exam.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E4E66] font-semibold mt-1">
            Đủ 9 chuyên đề trọng tâm (12 câu · Thang điểm <strong>{maxScore}</strong>) · Thí sinh:{' '}
            <strong>{titledChildName}</strong> · Đã làm{' '}
            <strong className="tabular-nums">
              {answeredCount}/{exam.questions.length}
            </strong>{' '}
            câu
          </p>
        </div>

        {/* Question Quick-Jump Strip */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {exam.questions.map((q, idx) => {
            const answered = isQuestionAnswered(q);
            const earned = submitted ? scoreQuestion(q) : 0;
            let btnStyle = 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100';
            if (submitted) {
              if (earned >= q.points) {
                btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900';
              } else if (earned > 0) {
                btnStyle = 'bg-amber-100 border-amber-400 text-amber-900';
              } else {
                btnStyle = 'bg-rose-100 border-rose-300 text-rose-900';
              }
            } else if (answered) {
              btnStyle = 'bg-sky-600 border-sky-600 text-white';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => scrollToQuestion(q.id)}
                className={`w-9 h-9 rounded-xl border text-xs font-black tabular-nums transition-all ${btnStyle}`}
                title={`${q.numberLabel}: ${q.topicTag}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUBMITTED SCORE BANNER */}
      {submitted && (
        <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-amber-50 border-2 border-sky-300 shadow-md p-5 sm:p-6 space-y-4 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Kết quả {exam.codeLabel} · Toán HK1
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#3B2335] mt-0.5">
                {totalScore >= 9
                  ? `Xuất sắc lắm ${childName} ơi!`
                  : totalScore >= 7
                  ? `Giỏi lắm ${childName} ơi, cố thêm chút nữa đạt điểm 10 nhé!`
                  : `${childName} đã hoàn thành bài thi, cùng xem lời giải chi tiết bên dưới nhé!`}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white border-2 border-sky-300 px-4 py-2 text-center">
                <div className="text-[11px] font-extrabold text-sky-700 uppercase">Tổng điểm</div>
                <div className="font-display text-3xl font-black text-sky-700 tabular-nums">
                  {formatPointDisplay(totalScore)}
                  <span className="text-base font-bold text-slate-400">/{maxScore}</span>
                </div>
              </div>
              {rewardBanner && (
                <div className="px-3.5 py-2.5 rounded-2xl bg-amber-100 border border-amber-300 text-amber-900 text-sm font-extrabold inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  +{rewardBanner.goldStarsAwarded} sao
                </div>
              )}
            </div>
          </div>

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

      {/* ALL 12 MATH QUESTIONS */}
      <div className="space-y-4">
        {exam.questions.map((q) => {
          const earned = scoreQuestion(q);
          const isFull = earned >= q.points;

          return (
            <article
              key={q.id}
              id={`math-q-${q.id}`}
              className="scroll-mt-20 rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-xl bg-sky-50 border border-sky-200 text-xs font-black text-sky-700">
                    {q.numberLabel}
                  </span>
                  <span className="text-xs font-bold text-[#6E4E66]">
                    Chuyên đề {q.topicNumber}: {q.topicTag}
                  </span>
                </div>
                <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                  {submitted
                    ? `${formatPointDisplay(earned)}/${formatPointDisplay(q.points)} điểm`
                    : `${formatPointDisplay(q.points)} điểm`}
                </span>
              </div>

              <p className="text-[15px] sm:text-base font-extrabold text-[#3B2335] leading-snug">
                {q.prompt}
              </p>

              {/* Optional Crisp SVG Visual */}
              {q.visual && <ReviewMathVisual visual={q.visual} />}

              {/* TYPE 1: MCQ */}
              {q.type === 'mcq' && q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt) => {
                    const selected = mcqAnswers[q.id] === opt.key;
                    const isCorrectOpt = opt.key === q.correctKey;
                    let style = 'bg-white border-slate-200 text-[#3B2335] hover:bg-slate-50';
                    if (submitted) {
                      if (isCorrectOpt) {
                        style = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                      } else if (selected && !isCorrectOpt) {
                        style = 'bg-rose-50 border-rose-400 text-rose-900';
                      }
                    } else if (selected) {
                      style = 'bg-sky-50 border-sky-500 text-sky-900 ring-2 ring-sky-200';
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
                        className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-sm font-bold flex items-center gap-2.5 tabular-nums transition-all ${style}`}
                      >
                        <span className="w-7 h-7 rounded-lg bg-white border border-current/25 flex items-center justify-center text-xs font-black shrink-0">
                          {opt.key}
                        </span>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* TYPE 2: FILL-BLANKS */}
              {q.type === 'fill-blanks' && q.blanks && (
                <div className="space-y-2.5 pt-1">
                  {q.blanks.map((b) => {
                    const val = (blankAnswers[q.id] ?? {})[b.id] ?? '';
                    const isBlankRight = b.acceptedAnswers.some(
                      (ans) => normalizeAnswer(ans) === normalizeAnswer(val)
                    );
                    return (
                      <div
                        key={b.id}
                        className="rounded-2xl bg-slate-50/80 border border-slate-200 p-3 space-y-2"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-sm sm:text-[15px] font-bold text-[#3B2335] tabular-nums">
                          <span>{b.before}</span>
                          {b.options ? (
                            <span
                              className={`inline-flex items-center justify-center min-w-[52px] px-2.5 py-1 rounded-xl border-2 font-black ${
                                submitted
                                  ? isBlankRight
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                                    : 'bg-rose-100 border-rose-400 text-rose-900'
                                  : val
                                  ? 'bg-sky-100 border-sky-400 text-sky-900'
                                  : 'bg-white border-dashed border-slate-400 text-slate-400'
                              }`}
                            >
                              {val || '___'}
                            </span>
                          ) : (
                            <input
                              type="text"
                              inputMode="text"
                              disabled={submitted}
                              value={val}
                              onChange={(e) =>
                                setBlankAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: { ...(prev[q.id] ?? {}), [b.id]: e.target.value },
                                }))
                              }
                              placeholder={b.placeholder || '?'}
                              className={`min-h-[42px] w-28 sm:w-32 px-3 rounded-xl border-2 text-center text-base font-black tabular-nums focus:outline-none ${
                                submitted
                                  ? isBlankRight
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                    : 'bg-rose-50 border-rose-400 text-rose-900'
                                  : 'bg-white border-slate-300 focus:border-sky-500 text-[#3B2335]'
                              }`}
                            />
                          )}
                          {b.unit && <span className="font-extrabold text-slate-600">{b.unit}</span>}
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
                                className={`min-h-[38px] px-3 rounded-xl border-2 text-xs sm:text-sm font-black transition-all ${
                                  val === opt
                                    ? 'bg-sky-600 text-white border-sky-600'
                                    : 'bg-white text-[#3B2335] border-slate-200 hover:bg-sky-50'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}

                        {submitted && !isBlankRight && (
                          <div className="text-xs font-extrabold text-emerald-700">
                            Đáp án đúng:{' '}
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100">
                              {b.displayAnswer}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TYPE 3: VERTICAL-CALC (ĐẶT TÍNH RỒI TÍNH — 4 PHÉP TÍNH) */}
              {q.type === 'vertical-calc' && q.verticalItems && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {q.verticalItems.map((item) => {
                    const val = (verticalAnswers[q.id] ?? {})[item.id] ?? '';
                    const isRight = val.trim() !== '' && Number(val.trim()) === item.answer;
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl border-2 p-3.5 flex flex-col items-center tabular-nums ${
                          submitted
                            ? isRight
                              ? 'bg-emerald-50/70 border-emerald-400'
                              : 'bg-rose-50/70 border-rose-300'
                            : 'bg-[#FFFDF9] border-amber-200/90'
                        }`}
                      >
                        <div className="w-24 font-mono text-2xl font-black text-[#3B2335] leading-snug">
                          <div className="text-right pr-2">{item.top}</div>
                          <div className="flex items-center justify-between border-b-[3px] border-[#3B2335] pb-1">
                            <span className="text-sky-700 pl-1">
                              {item.op === '-' ? '−' : '+'}
                            </span>
                            <span className="pr-2">{item.bottom}</span>
                          </div>
                        </div>
                        <input
                          type="text"
                          inputMode="numeric"
                          disabled={submitted}
                          value={val}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/[^\d]/g, '').slice(0, 3);
                            setVerticalAnswers((prev) => ({
                              ...prev,
                              [q.id]: { ...(prev[q.id] ?? {}), [item.id]: digits },
                            }));
                          }}
                          placeholder="?"
                          aria-label={`Kết quả ${item.top} ${item.op} ${item.bottom}`}
                          className={`mt-2 w-24 h-11 rounded-xl border-2 text-right pr-3 font-mono text-2xl font-black focus:outline-none ${
                            submitted
                              ? isRight
                                ? 'bg-white border-emerald-500 text-emerald-700'
                                : 'bg-white border-rose-400 text-rose-700'
                              : 'bg-white border-slate-300 focus:border-sky-500 text-[#3B2335]'
                          }`}
                        />
                        {submitted && !isRight && (
                          <div className="mt-1.5 text-xs font-extrabold text-emerald-700">
                            Đáp án: {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TYPE 4: MATCH */}
              {q.type === 'match' && q.matchPairs && (
                <div className="space-y-2.5 pt-1">
                  <p className="text-xs font-bold text-[#6E4E66]">
                    Cách làm: Chạm 1 thẻ bên trái, sau đó chạm kết quả tương ứng bên phải để nối cặp.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      {q.matchPairs.map((pair, idx) => {
                        const pairedRightId = (matchAnswers[q.id] ?? {})[pair.id];
                        const isActive = matchActiveLeft[q.id] === pair.id;
                        const badgeColor = PAIR_BADGE_COLORS[idx % PAIR_BADGE_COLORS.length];
                        const isCorrectPair = submitted && pairedRightId === pair.id;
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            disabled={submitted}
                            onClick={() => handleSelectMatchLeft(q.id, pair.id)}
                            className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 tabular-nums transition-all ${
                              submitted
                                ? isCorrectPair
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                  : 'bg-rose-50 border-rose-300 text-rose-900'
                                : isActive
                                ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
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
                            className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 tabular-nums transition-all ${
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

              {/* TYPE 5: TRUE-FALSE */}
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
                                  ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                                  : 'bg-white text-[#3B2335] border-slate-300 hover:bg-sky-50'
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

              {/* TYPE 6: RULER-DRAW (VẼ ĐOẠN THẲNG TRÊN THƯỚC TƯƠNG TÁC) */}
              {q.type === 'ruler-draw' && q.rulerSpec && (
                <InteractiveRulerDrawer
                  segmentName={q.rulerSpec.segmentName}
                  targetCm={q.rulerSpec.targetCm}
                  maxCm={q.rulerSpec.maxCm}
                  paperTip={q.rulerSpec.paperTip}
                  startCm={rulerAnswers[q.id]?.start ?? null}
                  endCm={rulerAnswers[q.id]?.end ?? null}
                  onChange={(start, end) =>
                    setRulerAnswers((prev) => ({ ...prev, [q.id]: { start, end } }))
                  }
                  submitted={submitted}
                />
              )}

              {/* TYPE 7: WORD-PROBLEM (GIẢI TOÁN CÓ LỜI VĂN) */}
              {q.type === 'word-problem' && q.wordProblem && (
                <div className="space-y-3 pt-1">
                  <div className="text-xs font-extrabold text-indigo-700 bg-indigo-50/75 border border-indigo-200 rounded-xl px-3 py-1.5 inline-block">
                    Dạng bài: {q.wordProblem.branchLabel}
                  </div>

                  <VoiceTextarea
                    value={wordSolText[q.id] ?? ''}
                    onChange={(val) =>
                      setWordSolText((prev) => ({ ...prev, [q.id]: val }))
                    }
                    placeholder="Trình bày Bài giải (câu lời giải và phép tính) tại đây hoặc bấm nút tròn đỏ để đọc..."
                    rows={3}
                    lang="vi-VN"
                    ariaLabel={`Bài giải ${q.numberLabel}`}
                  />

                  <div className="flex flex-wrap items-center gap-2.5 rounded-2xl bg-sky-50/70 border border-sky-200 p-3">
                    <label
                      htmlFor={`ans-${q.id}`}
                      className="text-sm font-extrabold text-sky-900"
                    >
                      Đáp số cuối cùng:
                    </label>
                    <input
                      id={`ans-${q.id}`}
                      type="text"
                      inputMode="numeric"
                      disabled={submitted}
                      value={wordNumberAns[q.id] ?? ''}
                      onChange={(e) =>
                        setWordNumberAns((prev) => ({
                          ...prev,
                          [q.id]: e.target.value.replace(/[^\d]/g, '').slice(0, 4),
                        }))
                      }
                      placeholder="Nhập số"
                      className={`min-h-[42px] w-28 px-3 rounded-xl border-2 text-center text-base font-black tabular-nums focus:outline-none ${
                        submitted
                          ? isFull
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                            : 'bg-rose-50 border-rose-400 text-rose-800'
                          : 'bg-white border-sky-300 focus:border-sky-600 text-[#3B2335]'
                      }`}
                    />
                    <span className="text-sm font-extrabold text-slate-700">
                      {q.wordProblem.unit}
                    </span>
                  </div>

                  {submitted && (
                    <div className="rounded-2xl bg-[#FFFDF8] border border-emerald-300 p-3.5 space-y-1">
                      <div className="text-xs font-extrabold text-emerald-800 uppercase">
                        Bài giải mẫu chuẩn trình bày lớp 2:
                      </div>
                      {q.wordProblem.solutionSteps.map((step, sIdx) => (
                        <div
                          key={sIdx}
                          className={`text-sm ${
                            sIdx === 0
                              ? 'font-black text-[#3B2335]'
                              : sIdx === 2
                              ? 'font-extrabold text-sky-800 pl-4 tabular-nums'
                              : 'font-semibold text-slate-800 pl-2'
                          }`}
                        >
                          {step}
                        </div>
                      ))}
                    </div>
                  )}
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
      </div>

      {/* BOTTOM SUBMIT BAR */}
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-bold text-[#6E4E66] tabular-nums">
          {submitted ? (
            <span className="text-emerald-700 font-extrabold inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Kết quả: {formatPointDisplay(totalScore)}/{maxScore} điểm
            </span>
          ) : (
            <span>
              Đã làm <strong>{answeredCount}/{exam.questions.length}</strong> câu — Kiểm tra kỹ rồi nộp bài nhé!
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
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
    </div>
  );
};
