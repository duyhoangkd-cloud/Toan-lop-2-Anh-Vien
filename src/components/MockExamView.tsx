import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import {
  ExamAnswerRecord,
  ExamHistoryItem,
  MathQuestion,
  PlanetConfig,
  PlanetId,
} from '../types';
import { DINO_COLLECTION, getPlanetById } from '../data/curriculum';
import { generateMockExamHK1, isAnswerCorrect } from '../engine/questionGenerator';
import { soundEngine } from '../utils/sound';
import { RobotMascot } from './RobotMascot';
import { QuestionCard } from './QuestionCard';
import { DinoAvatar } from './DinoAvatar';
import { FireworksOverlay } from './FireworksOverlay';
import { usePersonalization } from '../context/PersonalizationContext';

export type ExamPhase = 'setup' | 'running' | 'report';

interface MockExamViewProps {
  onFinishExam: (
    item: ExamHistoryItem,
    perPlanetDelta: Record<string, { attempted: number; correct: number }>,
    missedTopics: { planetId: PlanetId; topicTag: string }[]
  ) => { newlyUnlockedRex: boolean; goldStarsAwarded: number };
  onReviewPlanet: (planet: PlanetConfig) => void;
  onStartMistakeReview: (
    title: string,
    targets: { planetId: PlanetId; topicTag: string }[]
  ) => void;
  onExitToMap: () => void;
  embedded?: boolean;
  onPhaseChange?: (phase: ExamPhase) => void;
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  onFinishExam,
  onReviewPlanet,
  onStartMistakeReview,
  onExitToMap,
  embedded = false,
  onPhaseChange,
}) => {
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const { childName, titledChildName, themeConfig, t } = usePersonalization();
  const [examSize, setExamSize] = useState<10 | 15>(10);
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    return () => {
      onPhaseChange?.('setup');
    };
  }, [onPhaseChange]);

  const [totalSec, setTotalSec] = useState(15 * 60);
  const [remainingSec, setRemainingSec] = useState(15 * 60);
  const [paused, setPaused] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const [records, setRecords] = useState<ExamAnswerRecord[]>([]);
  const [scoreTen, setScoreTen] = useState(0);
  const [durationUsed, setDurationUsed] = useState(0);
  const [weakPlanets, setWeakPlanets] = useState<PlanetId[]>([]);
  const [unlockedRexNow, setUnlockedRexNow] = useState(false);
  const [earnedGoldStars, setEarnedGoldStars] = useState(0);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running' || paused) return;
    if (remainingSec <= 0) {
      handleGradeExam();
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSec((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, paused, remainingSec]);

  const startExam = (size: 10 | 15) => {
    soundEngine.playClick();
    const secs = size === 10 ? 15 * 60 : 25 * 60;
    const qs = generateMockExamHK1(size);
    setExamSize(size);
    setQuestions(qs);
    setAnswers({});
    setCurrentIdx(0);
    setTotalSec(secs);
    setRemainingSec(secs);
    setPaused(false);
    setConfirmSubmit(false);
    setPhase('running');
  };

  const handleGradeExam = () => {
    const evalRecords: ExamAnswerRecord[] = questions.map((q) => {
      const userAnswer = answers[q.id] ?? '';
      return {
        question: q,
        userAnswer,
        isCorrect: isAnswerCorrect(q, userAnswer),
      };
    });

    const correctCount = evalRecords.filter((r) => r.isCorrect).length;
    const score = Math.round((correctCount / questions.length) * 100) / 10;
    const used = Math.max(1, totalSec - remainingSec);

    const perPlanetDelta: Record<string, { attempted: number; correct: number }> = {};
    const weakSet = new Set<PlanetId>();
    const missedTopics: { planetId: PlanetId; topicTag: string }[] = [];

    for (const r of evalRecords) {
      const pid = r.question.planetId;
      if (!perPlanetDelta[pid]) {
        perPlanetDelta[pid] = { attempted: 0, correct: 0 };
      }
      perPlanetDelta[pid].attempted += 1;
      if (r.isCorrect) {
        perPlanetDelta[pid].correct += 1;
      } else {
        weakSet.add(pid);
        missedTopics.push({ planetId: pid, topicTag: r.question.topicTag });
      }
    }

    const weakList = Array.from(weakSet);
    const historyItem: ExamHistoryItem = {
      id: `exam-${Date.now()}`,
      dateISO: new Date().toISOString(),
      totalQuestions: questions.length,
      correctCount,
      scoreTen: score,
      durationSec: used,
      weakPlanetIds: weakList,
    };

    const { newlyUnlockedRex, goldStarsAwarded } = onFinishExam(
      historyItem,
      perPlanetDelta,
      missedTopics
    );
    setRecords(evalRecords);
    setScoreTen(score);
    setDurationUsed(used);
    setWeakPlanets(weakList);
    setUnlockedRexNow(newlyUnlockedRex);
    setEarnedGoldStars(goldStarsAwarded);
    setPhase('report');
    setConfirmSubmit(false);

    if (score >= 7) {
      soundEngine.playVictory();
    } else {
      soundEngine.playCorrect(1);
    }
  };

  // PHASE 1: SETUP
  if (phase === 'setup') {
    return (
      <div
        className={
          embedded
            ? 'space-y-6 animate-pop'
            : 'max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-6 animate-pop'
        }
      >
        <div>
          <p className="text-sm font-bold text-[#BE185D]">
            Lâu Đài Hoàng Gia · Đề Thi Thử Cuối Học Kì 1 Toán 2
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2335] mt-1">
            Thử sức Đề Thi Học Kì 1 cùng {titledChildName}
          </h1>
        </div>

        <RobotMascot
          mood="exam"
          message="Công chúa Ánh Viên ơi, đề thi thử đã được làm mới theo đúng cấu trúc Bộ 10 Đề Thi Học Kì 1 Toán 2 (Kết nối tri thức) với hình đếm tứ giác, tờ lịch tháng, tìm x, chuỗi mũi tên và bài toán tư duy! Đạt từ 7 điểm trở lên là mở khóa ngay Công Chúa Melody Vương Miện nhé!"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#BE185D]">Gợi ý cho luyện tập nhanh</p>
              <h2 className="text-2xl font-extrabold text-[#3B2335]">
                Đề Khởi Động · 10 câu
              </h2>
              <p className="text-sm text-[#6E4E66] leading-relaxed">
                Thời gian 15 phút · Phủ đủ 6 Lâu đài Học kì 1 gồm cấu tạo số, tìm x, cộng trừ có nhớ, đếm hình tứ giác – tam giác và xem đồng hồ, tờ lịch tháng.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam(10)}
              className="w-full min-h-[54px] rounded-2xl bg-[#E11D74] hover:bg-[#BE185D] text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all"
            >
              Bắt đầu Đề 10 câu (15 phút)
            </button>
          </div>

          <div className="bg-[#FFF3C4]/80 border border-[#FCD34D] rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#92400E]">Chuẩn Bộ 10 Đề Thi Cuối Kì 1</p>
              <h2 className="text-2xl font-extrabold text-[#3B2335]">
                Đề Thi Chuẩn · 15 câu
              </h2>
              <p className="text-sm text-[#5C3D2E] leading-relaxed">
                Thời gian 25 phút · Đầy đủ cộng trừ với 100, chuỗi mũi tên, tìm x, đổi dm – cm, đường gấp khúc, đếm hình nâng cao, tờ lịch tháng và câu tư duy cuối đề. Mỗi lần thi sinh số mới hoàn toàn!
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam(15)}
              className="w-full min-h-[54px] rounded-2xl bg-[#7E22CE] hover:bg-[#6B21A8] text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all"
            >
              Bắt đầu Đề 15 câu (25 phút)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PHASE 2: RUNNING EXAM
  if (phase === 'running') {
    const q = questions[currentIdx];
    const currentAns = answers[q.id] ?? '';
    const answeredCount = questions.filter((item) => (answers[item.id] ?? '').trim() !== '').length;
    const isLowTime = remainingSec < 120;

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4">
        {/* Top Exam Status Bar */}
        <div className="bg-white/95 border border-[#F8C8DC] rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-xs">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPhase('setup');
            }}
            className="min-h-[44px] px-2.5 text-sm font-bold text-[#6E4E66] hover:text-[#2B1B27] inline-flex items-center gap-1 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF5C8D]" />
            Thoát
          </button>

          <div
            className={`inline-flex items-center gap-1.5 font-mono text-base sm:text-lg font-bold tabular-nums ${
              isLowTime ? 'text-[#BE123C]' : 'text-[#2B1B27]'
            }`}
          >
            <Clock className="w-4 h-4 text-[#FF5C8D]" />
            <span>{formatClock(remainingSec)}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPaused((p) => !p);
            }}
            className="min-h-[44px] px-3 rounded-xl bg-[#FFF0F5] border border-[#F8C6DA] text-xs sm:text-sm font-bold text-[#4A2545] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            {paused ? <Play className="w-4 h-4 text-[#FF5C8D]" /> : <Pause className="w-4 h-4 text-[#FF5C8D]" />}
            {paused ? 'Tiếp tục' : 'Tạm dừng'}
          </button>
        </div>

        {/* Question Number Grid */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {questions.map((item, i) => {
            const done = (answers[item.id] ?? '').trim() !== '';
            const active = i === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCurrentIdx(i);
                }}
                className={`min-w-[40px] min-h-[40px] rounded-xl text-sm font-bold tabular-nums shrink-0 transition-colors ${
                  active
                    ? 'bg-[#FF5C8D] text-white shadow-xs'
                    : done
                    ? 'bg-[#FFE4EE] text-[#BE185D] border border-[#FF85B3]'
                    : 'bg-white/90 text-[#6E4E66] border border-[#F8C8DC]'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        {paused ? (
          <div className="bg-white/95 border border-[#F8C8DC] rounded-3xl p-8 text-center space-y-5 max-w-2xl mx-auto">
            <RobotMascot
              mood="sleepy"
              message="Đồng hồ đang tạm dừng rồi Công chúa Ánh Viên ơi! Con uống ngụm nước mát xong bấm Tiếp tục làm bài nhé!"
            />
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPaused(false);
              }}
              className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-bold text-base inline-flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              Tiếp tục làm bài
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs sm:text-sm font-bold text-[#6E4E66] tabular-nums">
                Câu {currentIdx + 1}/{questions.length} · Đã trả lời {answeredCount}/{questions.length} câu
              </div>

              <QuestionCard
                question={q}
                selectedValue={currentAns}
                onSelectValue={(val) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [q.id]: val,
                  }))
                }
                headerTitle="Toán Lớp 2 · Đề Thi Thử HK1"
                headerSubtitle={`Đề kiểm tra ${questions.length} câu`}
                questionNumber={currentIdx + 1}
                status={currentAns ? 'exam-selected' : 'idle'}
                isExamMode
              />

              {/* Bottom Prev / Next / Submit */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => {
                    soundEngine.playClick();
                    setCurrentIdx((i) => Math.max(0, i - 1));
                  }}
                  className="min-h-[50px] px-4 sm:px-5 rounded-2xl bg-white border border-[#F8C8DC] disabled:opacity-40 text-[#2B1B27] font-bold text-sm sm:text-base inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Câu trước
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setCurrentIdx((i) => i + 1);
                    }}
                    className="min-h-[50px] px-5 sm:px-6 rounded-2xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-bold text-sm sm:text-base inline-flex items-center gap-1.5 whitespace-nowrap shadow-[0_4px_12px_rgba(255,92,141,0.3)]"
                  >
                    Câu tiếp theo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      if (answeredCount < questions.length) {
                        setConfirmSubmit(true);
                      } else {
                        handleGradeExam();
                      }
                    }}
                    className="min-h-[50px] px-5 sm:px-6 rounded-2xl bg-[#7E22CE] hover:bg-[#6B21A8] text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 whitespace-nowrap shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    Nộp bài thi
                  </button>
                )}
              </div>

              {/* Quick submit trigger anytime if all answered */}
              {currentIdx < questions.length - 1 && answeredCount === questions.length && (
                <button
                  type="button"
                  onClick={handleGradeExam}
                  className="w-full min-h-[50px] rounded-2xl bg-[#7E22CE] hover:bg-[#6B21A8] text-white font-bold text-base shadow-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {titledChildName} đã làm hết {questions.length} câu — Nộp bài ngay!
                </button>
              )}

              {/* Inline confirmation when some questions are blank */}
              {confirmSubmit && (
                <div className="bg-[#FFF3C4] border border-[#F5CBA7] rounded-2xl p-4 sm:p-5 space-y-3 animate-pop">
                  <p className="text-sm sm:text-base font-bold text-[#78350F]">
                    {titledChildName} còn {questions.length - answeredCount} câu chưa điền đáp án. Con có muốn kiểm tra lại không?
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setConfirmSubmit(false)}
                      className="min-h-[46px] px-4 py-2 rounded-xl bg-white border border-[#F5CBA7] text-[#78350F] font-bold text-sm"
                    >
                      Quay lại làm tiếp
                    </button>
                    <button
                      type="button"
                      onClick={handleGradeExam}
                      className="min-h-[46px] px-4 py-2 rounded-xl bg-[#FF5C8D] text-white font-bold text-sm"
                    >
                      Vẫn nộp bài & chấm điểm
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Princess Melody cheering Ánh Viên on */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <RobotMascot
                layout="column"
                size="hero"
                mood="exam"
                message={
                  answeredCount === questions.length
                    ? 'Công chúa Ánh Viên làm xong hết rồi! Con kiểm tra lại một lượt rồi bấm Nộp bài thi nhé!'
                    : `Cố lên Công chúa Ánh Viên ơi! Con đã hoàn thành ${answeredCount}/${questions.length} câu rồi đó!`
                }
                className="w-full max-w-[300px]"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // PHASE 3: DETAILED REPORT
  const correctCount = records.filter((r) => r.isCorrect).length;
  const melodyCrownFriend = DINO_COLLECTION.find((d) => d.id === 'dino-trex');

  return (
    <div
      className={
        embedded
          ? 'space-y-6 animate-pop'
          : 'max-w-3xl mx-auto px-4 py-6 sm:py-8 space-y-6 animate-pop'
      }
    >
      <FireworksOverlay active={scoreTen >= 7} mode="full" />

      {/* Score Card */}
      <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-6 sm:p-8 shadow-sm text-center space-y-5">
        {scoreTen >= 7 && (
          <div className="animate-robot-jump text-left">
            <RobotMascot
              mood="celebrate"
              size="sm"
              message="Hoan hô! Chúc mừng Công chúa Ánh Viên đã hoàn thành Đề Thi Thử thật xuất sắc!"
            />
          </div>
        )}

        <p className="text-sm font-bold text-[#7E22CE]">
          Phiếu Kết Quả Đề Thi Thử Học Kì 1 · Toán 2
        </p>

        <div className="inline-flex items-baseline justify-center gap-1">
          <span className="text-5xl sm:text-6xl font-extrabold text-[#E11D74] font-display tabular-nums">
            {scoreTen.toFixed(1).replace('.0', '')}
          </span>
          <span className="text-xl font-bold text-[#6E4E66]">/ 10 điểm</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold text-[#3B2335]">
          {scoreTen >= 9
            ? `Quá đỉnh ${titledChildName} ơi! Con sẵn sàng đạt điểm 10 Học kì 1 rồi!`
            : scoreTen >= 7
            ? `Tuyệt vời ${childName} ơi! Kết quả rất chắc chắn, chỉ cần ôn nhẹ vài câu bên dưới!`
            : `${titledChildName} đã rất cố gắng! Mình xem lại lời giải cùng ${themeConfig.companionName} rồi ôn lại bài nhé!`}
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-semibold text-[#6E4E66] tabular-nums">
          <span>Đúng {correctCount}/{records.length} câu</span>
          <span aria-hidden="true">·</span>
          <span>Thời gian {formatClock(durationUsed)}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#D97706] font-bold">+{earnedGoldStars} sao vàng</span>
        </div>

        {unlockedRexNow && melodyCrownFriend && (
          <div className="bg-[#FFE4EE]/75 border border-[#FF85B3] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 text-left">
            <DinoAvatar dino={melodyCrownFriend} unlocked size="md" />
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-xs font-bold text-[#BE185D]">
                Hộp Quà Hoàng Gia vừa mở khóa!
              </p>
              <h3 className="text-xl font-extrabold text-[#3B2335]">{melodyCrownFriend.name}</h3>
              <p className="text-sm text-[#4A2545]">{melodyCrownFriend.fact}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => startExam(examSize)}
            className="flex-1 min-h-[52px] px-5 py-3 rounded-2xl bg-white border border-[#F9C6D9] text-[#3B2335] font-bold inline-flex items-center justify-center gap-2 hover:bg-[#FFE4EE]/60"
          >
            <RotateCcw className="w-4 h-4 text-[#E11D74]" />
            Làm đề mới khác
          </button>
          <button
            type="button"
            onClick={onExitToMap}
            className="flex-1 min-h-[52px] px-5 py-3 rounded-2xl bg-[#E11D74] hover:bg-[#BE185D] text-white font-bold inline-flex items-center justify-center gap-2"
          >
            Về Vương Quốc Kẹo Ngọt
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Personalized Advice: Weak Castles & Instant Similar-Question Review */}
      {weakPlanets.length > 0 && (
        <div className="bg-[#FFF3C4]/80 border border-[#FCD34D] rounded-3xl p-5 sm:p-6 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-[#3B2335]">
                Lời khuyên dịu dàng từ {themeConfig.companionName} cho {childName}
              </h3>
              <p className="text-sm text-[#5C3D2E]">
                {themeConfig.companionName} đã lưu lại các dạng câu con làm nhầm để mình rèn luyện thêm bằng câu hỏi tương tự nhé!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                const targets = records
                  .filter((r) => !r.isCorrect)
                  .map((r) => ({
                    planetId: r.question.planetId,
                    topicTag: r.question.topicTag,
                  }));
                onStartMistakeReview('Ôn lại câu sai trong Đề HK1', targets);
              }}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#E11D74] hover:bg-[#BE185D] text-white font-bold text-sm whitespace-nowrap shrink-0 transition-colors"
            >
              Ôn lại câu sai ngay →
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {weakPlanets.map((pid) => {
              const p = getPlanetById(pid);
              if (!p) return null;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onReviewPlanet(p);
                  }}
                  className="min-h-[46px] px-4 py-2 rounded-xl bg-white border border-[#FCD34D] text-[#78350F] font-bold text-sm hover:bg-[#FEF3C7] transition-colors"
                >
                  Ôn Lâu đài: {p.shortName} →
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Detailed Answer Breakdown */}
      <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-5 sm:p-6 space-y-4">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#3B2335]">
          Chi tiết từng câu làm bài
        </h3>
        <div className="divide-y divide-[#FFE4EE]">
          {records.map((rec, i) => (
            <div key={rec.question.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <div className="flex items-start gap-2.5">
                {rec.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" />
                )}
                <div className="flex-1 space-y-1">
                  <div className="text-xs font-bold text-[#6E4E66]">
                    Câu {i + 1} · {rec.question.topicTag}
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#3B2335] whitespace-pre-line">
                    {t(rec.question.prompt)}
                  </p>
                  <div className="text-sm flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
                    <span className={rec.isCorrect ? 'text-[#047857] font-semibold' : 'text-[#BE123C] font-semibold'}>
                      {childName} chọn: {rec.userAnswer || '(Chưa trả lời)'}
                    </span>
                    {!rec.isCorrect && (
                      <span className="text-[#047857] font-bold">
                        Đáp án đúng: {rec.question.answer} {rec.question.inputUnit ?? ''}
                      </span>
                    )}
                  </div>
                  {!rec.isCorrect && (
                    <p className="text-sm text-[#6E4E66] leading-relaxed">
                      {t(rec.question.explanation)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
