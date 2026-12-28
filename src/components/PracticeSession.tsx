import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Film,
  Flame,
  Gift,
  Heart,
  Lightbulb,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ButChiProgress, MathQuestion, PlanetConfig, PlanetId, RobotMood } from '../types';
import { DINO_COLLECTION, TERM_1_PLANETS } from '../data/curriculum';
import {
  generatePlanetQuestions,
  generateSimilarQuestionsForTopics,
  isAnswerCorrect,
} from '../engine/questionGenerator';
import { resolveQuestionWalkthrough } from '../engine/walkthroughBuilder';
import { makeMistakeKey } from '../utils/storage';
import { soundEngine } from '../utils/sound';
import { RobotMascot } from './RobotMascot';
import { QuestionCard } from './QuestionCard';
import { FlashcardDeck } from './FlashcardDeck';
import { DinoAvatar } from './DinoAvatar';
import { FireworksOverlay } from './FireworksOverlay';
import { RobotDemoModal } from './RobotDemoModal';
import { PinkRibbonBow } from './PinkRibbonBow';
import { usePersonalization } from '../context/PersonalizationContext';

export interface MistakeReviewConfig {
  title: string;
  targets: { planetId: PlanetId; topicTag: string }[];
}

interface PracticeSessionProps {
  planet?: PlanetConfig;
  mistakeReview?: MistakeReviewConfig;
  initialShowFlashcards?: boolean;
  progress?: ButChiProgress;
  onSwitchPlanet?: (planet: PlanetConfig) => void;
  onExit: () => void;
  onOpenRewards: () => void;
  onCompletePlanet?: (result: {
    planetId: PlanetId;
    correctCount: number;
    totalCount: number;
    maxStreak: number;
    streakBonusStars: number;
    missedTopics: { planetId: PlanetId; topicTag: string }[];
    dinoId?: string;
  }) => { earnedStars: number; goldStarsAwarded: number; newlyUnlockedDino: string | null };
  onCompleteMistakeReview?: (result: {
    correctCount: number;
    totalCount: number;
    maxStreak: number;
    streakBonusStars: number;
    masteredKeys: string[];
    stillMissedTopics: { planetId: PlanetId; topicTag: string }[];
  }) => { earnedStars: number; goldStarsAwarded: number };
}

const PRAISE_MESSAGES = [
  'Giỏi quá Công chúa Ánh Viên ơi! Đáp án chuẩn không cần chỉnh!',
  'Tuyệt vời quá Ánh Viên! Công chúa tính toán vừa nhanh vừa chính xác!',
  'Hoan hô Công chúa Ánh Viên! Melody thả tim hồng chúc mừng con nè!',
  'Xuất sắc luôn Ánh Viên ơi! Cả Vương Quốc Kẹo Ngọt vỗ tay khen con đó!',
];

const CASTLE_BADGE_SYMBOLS: Record<string, string> = {
  'planet-1': '+',
  'planet-2': '−',
  'planet-3': 'kg',
  'planet-4': '★',
  'planet-5': '△',
  'planet-6': '🕒',
};

function streakBonusForCombo(combo: number): number {
  if (combo === 3) return 1;
  if (combo === 5) return 2;
  if (combo === 8) return 3;
  return 0;
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  planet,
  mistakeReview,
  initialShowFlashcards = false,
  progress,
  onSwitchPlanet,
  onExit,
  onOpenRewards,
  onCompletePlanet,
  onCompleteMistakeReview,
}) => {
  const { childName, titledChildName, themeConfig, t } = usePersonalization();
  const isMistakeMode = Boolean(mistakeReview);
  const questionCount = isMistakeMode
    ? Math.min(8, Math.max(5, (mistakeReview?.targets.length ?? 2) * 2))
    : planet?.term === 1
    ? 8
    : 5;

  const [showFlashcards, setShowFlashcards] = useState(
    !isMistakeMode && initialShowFlashcards
  );
  const [questions, setQuestions] = useState<MathQuestion[]>(() =>
    isMistakeMode && mistakeReview
      ? generateSimilarQuestionsForTopics(mistakeReview.targets, questionCount)
      : planet
      ? generatePlanetQuestions(planet.id, questionCount)
      : []
  );

  const [idx, setIdx] = useState(0);
  const [selectedValue, setSelectedValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [attemptsOnCurrent, setAttemptsOnCurrent] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [revealedSolution, setRevealedSolution] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [miniBurstKey, setMiniBurstKey] = useState(0);

  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [masteredKeys, setMasteredKeys] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [streakBonusStars, setStreakBonusStars] = useState(0);
  const [lastBonusAwarded, setLastBonusAwarded] = useState(0);
  const [missedList, setMissedList] = useState<MathQuestion[]>([]);
  const [finished, setFinished] = useState(false);
  const [summaryData, setSummaryData] = useState<{
    earnedStars: number;
    goldStarsAwarded: number;
    newlyUnlockedDino: string | null;
  } | null>(null);

  const currentQuestion = questions[idx];
  const currentWalkthrough = useMemo(
    () => (currentQuestion ? resolveQuestionWalkthrough(currentQuestion) : null),
    [currentQuestion]
  );
  const sessionTitle = isMistakeMode
    ? t(mistakeReview?.title ?? 'Ôn lại câu sai cùng Melody')
    : planet?.name ?? 'Luyện tập Toán 2';

  const { robotMood, robotMessage } = useMemo<{
    robotMood: RobotMood;
    robotMessage: string;
  }>(() => {
    if (status === 'correct') {
      if (lastBonusAwarded > 0) {
        return {
          robotMood: 'celebrate',
          robotMessage: `Công chúa Ánh Viên siêu quá! Chuỗi ${combo} câu đúng liên tiếp — Melody tặng ngay +${lastBonusAwarded} sao vàng lấp lánh!`,
        };
      }
      if (combo >= 3) {
        return {
          robotMood: 'celebrate',
          robotMessage: `Công chúa Ánh Viên đang tỏa sáng rực rỡ! Chuỗi ${combo} câu đúng liên tiếp luôn!`,
        };
      }
      return {
        robotMood: 'celebrate',
        robotMessage: PRAISE_MESSAGES[idx % PRAISE_MESSAGES.length],
      };
    }
    if (status === 'wrong') {
      return {
        robotMood: 'thinking',
        robotMessage: 'Ánh Viên thử nghĩ lại chút nhé, Melody giúp con giải bài này nha!',
      };
    }
    if (showHint) {
      return {
        robotMood: 'thinking',
        robotMessage: 'Melody bật gợi ý ngọt ngào cho Công chúa Ánh Viên rồi đó, con đọc kỹ rồi bấm Nộp bài nhé!',
      };
    }
    return {
      robotMood: 'happy',
      robotMessage: isMistakeMode
        ? idx === 0
          ? 'Melody đã chuẩn bị các câu hỏi tương tự những dạng con hay nhầm! Mình cùng chinh phục nhé!'
          : `Câu ôn tập ${idx + 1}/${questions.length}: Công chúa Ánh Viên chọn đáp án rồi bấm Nộp bài nha!`
        : idx === 0
        ? `Chào Công chúa Ánh Viên! Mình cùng chinh phục ${planet?.shortName ?? 'Lâu đài Kẹo Ngọt'} với Melody nào!`
        : `Câu ${idx + 1}/${questions.length}: Ánh Viên chọn đáp án rồi bấm Nộp bài nhé!`,
    };
  }, [
    status,
    combo,
    lastBonusAwarded,
    idx,
    showHint,
    isMistakeMode,
    planet?.shortName,
    questions.length,
  ]);

  if (showFlashcards && planet) {
    return (
      <FlashcardDeck
        planet={planet}
        onStartPractice={() => setShowFlashcards(false)}
        onBack={onExit}
      />
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const handleSelectValue = (val: string) => {
    setSelectedValue(val);
    if (status === 'wrong') {
      setStatus('idle');
    }
  };

  const handleSubmit = (val: string) => {
    if (status === 'correct' || revealedSolution) return;
    const correct = isAnswerCorrect(currentQuestion, val);

    if (correct) {
      const nextCombo = combo + 1;
      const bonus = streakBonusForCombo(nextCombo);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setLastBonusAwarded(bonus);
      if (bonus > 0) {
        setStreakBonusStars((s) => s + bonus);
      }
      setStatus('correct');
      setMiniBurstKey((k) => k + 1);
      if (attemptsOnCurrent === 0) {
        setFirstTryCorrectCount((c) => c + 1);
        setMasteredKeys((prev) => [
          ...prev,
          makeMistakeKey(currentQuestion.planetId, currentQuestion.topicTag),
        ]);
      }
      if (nextCombo >= 3) {
        soundEngine.playCombo();
      } else {
        soundEngine.playCorrect(nextCombo);
      }
    } else {
      soundEngine.playWrong();
      setCombo(0);
      setLastBonusAwarded(0);
      setStatus('wrong');
      setShowHint(true);
      setAttemptsOnCurrent((a) => a + 1);
      setMissedList((prev) =>
        prev.some((q) => q.id === currentQuestion.id) ? prev : [...prev, currentQuestion]
      );
    }
  };

  /** Regenerates a fresh randomized question in-place for the current slot ("Làm lại / Đổi câu hỏi") */
  const handleSwapCurrentQuestion = () => {
    const candidates =
      isMistakeMode && mistakeReview
        ? generateSimilarQuestionsForTopics(mistakeReview.targets, 4)
        : planet
        ? generatePlanetQuestions(planet.id, 4)
        : [];
    const fresh =
      candidates.find((q) => q.prompt !== currentQuestion.prompt) ?? candidates[0];
    if (fresh) {
      setQuestions((prev) => prev.map((q, i) => (i === idx ? fresh : q)));
    }
    setSelectedValue('');
    setStatus('idle');
    setAttemptsOnCurrent(0);
    setShowHint(false);
    setRevealedSolution(false);
    setDemoOpen(false);
    setLastBonusAwarded(0);
  };

  const handleRetry = () => {
    soundEngine.playClick();
    setSelectedValue('');
    setStatus('idle');
  };

  const handleRevealSolution = () => {
    soundEngine.playClick();
    setRevealedSolution(true);
    setMissedList((prev) =>
      prev.some((q) => q.id === currentQuestion.id) ? prev : [...prev, currentQuestion]
    );
  };

  const handleNext = () => {
    soundEngine.playClick();
    setDemoOpen(false);
    if (idx < questions.length - 1) {
      setIdx((i) => i + 1);
      setSelectedValue('');
      setStatus('idle');
      setAttemptsOnCurrent(0);
      setShowHint(false);
      setRevealedSolution(false);
      setLastBonusAwarded(0);
    } else {
      const missedTopics = missedList.map((q) => ({
        planetId: q.planetId,
        topicTag: q.topicTag,
      }));

      if (isMistakeMode && onCompleteMistakeReview) {
        const res = onCompleteMistakeReview({
          correctCount: firstTryCorrectCount,
          totalCount: questions.length,
          maxStreak: maxCombo,
          streakBonusStars,
          masteredKeys,
          stillMissedTopics: missedTopics,
        });
        setSummaryData({
          earnedStars: res.earnedStars,
          goldStarsAwarded: res.goldStarsAwarded,
          newlyUnlockedDino: null,
        });
      } else if (planet && onCompletePlanet) {
        const res = onCompletePlanet({
          planetId: planet.id,
          correctCount: firstTryCorrectCount,
          totalCount: questions.length,
          maxStreak: maxCombo,
          streakBonusStars,
          missedTopics,
          dinoId: planet.term === 1 ? planet.dinoId : undefined,
        });
        setSummaryData(res);
      }
      setFinished(true);
      soundEngine.playVictory();
    }
  };

  const handleRestart = () => {
    soundEngine.playClick();
    setQuestions(
      isMistakeMode && mistakeReview
        ? generateSimilarQuestionsForTopics(mistakeReview.targets, questionCount)
        : planet
        ? generatePlanetQuestions(planet.id, questionCount)
        : []
    );
    setIdx(0);
    setSelectedValue('');
    setStatus('idle');
    setAttemptsOnCurrent(0);
    setShowHint(false);
    setRevealedSolution(false);
    setDemoOpen(false);
    setFirstTryCorrectCount(0);
    setMasteredKeys([]);
    setCombo(0);
    setMaxCombo(0);
    setStreakBonusStars(0);
    setLastBonusAwarded(0);
    setMissedList([]);
    setFinished(false);
    setSummaryData(null);
  };

  // Summary Victory View
  if (finished && summaryData) {
    const unlockedDinoObj = summaryData.newlyUnlockedDino
      ? DINO_COLLECTION.find((d) => d.id === summaryData.newlyUnlockedDino)
      : null;

    return (
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-6 animate-pop">
        <FireworksOverlay active={true} mode="full" />

        <div className="bg-white/95 border border-[#F8C8DC] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(244,114,182,0.14)] text-center space-y-5">
          {/* Jumping Celebrating Melody */}
          <div className="animate-robot-jump text-left">
            <RobotMascot
              mood="celebrate"
              size="sm"
              message="Hoan hô! Chúc mừng Công chúa Ánh Viên đã hoàn thành Lâu đài này thật xuất sắc!"
            />
          </div>

          <div className="flex justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-11 h-11 sm:w-12 sm:h-12 ${
                  s <= summaryData.earnedStars
                    ? 'text-[#F59E0B] fill-[#F59E0B]'
                    : 'text-[#F3D1E0] fill-[#FFE4EE]'
                }`}
              />
            ))}
          </div>

          <div>
            <p className={`text-sm font-bold ${themeConfig.accentText}`}>{sessionTitle}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B1B27] mt-1">
              {isMistakeMode
                ? `Hoan hô ${titledChildName} đã sửa lỗi sai rất cừ!`
                : summaryData.earnedStars === 3
                ? `Xuất sắc quá ${titledChildName} ơi!`
                : summaryData.earnedStars >= 2
                ? `Chúc mừng ${childName} hoàn thành bài học thật xuất sắc!`
                : `${titledChildName} cố gắng rất tốt! Luyện thêm 1 vòng nữa nhé!`}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#FFE4EE]">
            <div className="p-3">
              <div className="text-xs text-[#6E4E66] font-medium">Đúng lần đầu</div>
              <div className="text-2xl font-extrabold text-[#FF5C8D] tabular-nums mt-0.5">
                {firstTryCorrectCount}/{questions.length}
              </div>
            </div>
            <div className="p-3">
              <div className="text-xs text-[#6E4E66] font-medium">Sao vàng thưởng</div>
              <div className="text-2xl font-extrabold text-[#D97706] tabular-nums mt-0.5">
                +{summaryData.goldStarsAwarded}
              </div>
              {streakBonusStars > 0 && (
                <div className="text-[11px] font-bold text-[#BE185D]">
                  Gồm +{streakBonusStars} sao chuỗi
                </div>
              )}
            </div>
            <div className="p-3">
              <div className="text-xs text-[#6E4E66] font-medium">Combo cao nhất</div>
              <div className="text-2xl font-extrabold text-[#9333EA] tabular-nums mt-0.5">
                {maxCombo}
              </div>
            </div>
          </div>

          {unlockedDinoObj && (
            <div className="bg-[#FFE4EE]/75 border border-[#FF85B3] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 text-left">
              <DinoAvatar dino={unlockedDinoObj} unlocked size="md" />
              <div className="space-y-1 text-center sm:text-left">
                <p className={`text-xs font-bold ${themeConfig.accentText} inline-flex items-center gap-1`}>
                  <Heart className="w-3.5 h-3.5 fill-[#FF5C9D] text-[#E11D74]" />
                  Hộp quà vừa mở cho {titledChildName}!
                </p>
                <h3 className="text-xl font-extrabold text-[#2B1B27]">
                  {unlockedDinoObj.name}
                </h3>
                <p className="text-sm text-[#4A2545]">{unlockedDinoObj.fact}</p>
              </div>
            </div>
          )}

          {/* Direct invite to spend earned Gold Stars */}
          <div className="bg-[#FFF3C4]/80 border border-[#FCD34D] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
            <div className="text-sm font-medium text-[#78350F]">
              {titledChildName} vừa nhận <strong>+{summaryData.goldStarsAwarded} sao vàng</strong> để mở Hộp Quà Bất Ngờ & đổi quà thật từ bố mẹ!
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenRewards();
              }}
              className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-bold text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Gift className="w-4 h-4" />
              Đổi quà ngay
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 min-h-[52px] px-5 py-3 rounded-2xl bg-[#FFF3C4] border border-[#F5CBA7] text-[#B03A5B] font-bold hover:bg-[#FDE68A] transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Làm bộ câu hỏi mới
            </button>
            <button
              type="button"
              onClick={onExit}
              className="flex-1 min-h-[52px] px-5 py-3 rounded-2xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              {isMistakeMode ? 'Về Tổng kết tiến độ' : 'Về bản đồ Vương quốc'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Review missed questions if any */}
        {missedList.length > 0 && (
          <div className="bg-white/95 border border-[#F8C8DC] rounded-3xl p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#2B1B27]">
              {titledChildName} xem lại {missedList.length} câu cần lưu ý nhé
            </h3>
            <div className="divide-y divide-[#FFE4EE]">
              {missedList.map((q, i) => (
                <div key={q.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                  <p className="text-sm font-bold text-[#2B1B27]">
                    {i + 1}. {t(q.prompt)}
                  </p>
                  <p className="text-sm text-[#047857] font-semibold">
                    Đáp án đúng: {q.answer} {q.inputUnit ?? ''}
                  </p>
                  <p className="text-sm text-[#6E4E66]">{t(q.explanation)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* Sparkling pink & gold heart/star fireworks whenever Ánh Viên answers correctly */}
      <FireworksOverlay active={status === 'correct'} mode="mini" burstKey={miniBurstKey} />

      {/* Top session control strip */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onExit();
          }}
          className="min-h-[42px] px-3.5 py-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#5E4357] hover:text-[#2B1B27] bg-white/80 border border-[#F8C8DC] rounded-xl hover:bg-white transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 text-[#FF5C8D]" />
          {isMistakeMode ? 'Tiến độ' : 'Vương quốc'}
        </button>

        <div className="flex items-center gap-3 text-sm font-bold text-[#2B1B27] tabular-nums bg-white/80 border border-[#F8C8DC] px-4 py-2 rounded-xl">
          <span>
            Câu {idx + 1}/{questions.length}
          </span>
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 text-[#FF5C8D]">
              <Flame className="w-4 h-4 fill-[#FF85B3]" />
              {combo}x
            </span>
          )}
          {streakBonusStars > 0 && (
            <span className="inline-flex items-center gap-0.5 text-[#D97706]">
              <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />+{streakBonusStars}
            </span>
          )}
        </div>

        {!isMistakeMode && planet ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowFlashcards(true);
            }}
            className="min-h-[42px] px-3.5 py-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#BE185D] bg-white/80 border border-[#F8C8DC] hover:bg-white rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Xem mẹo</span>
          </button>
        ) : (
          <span className="text-xs font-bold text-[#7E22CE] bg-white/80 border border-[#DDD6FE] px-3 py-2 rounded-xl whitespace-nowrap">
            Ôn lỗi sai
          </span>
        )}
      </div>

      {/* Smooth pastel progress track */}
      <div className="w-full h-2.5 bg-white/90 border border-[#F8C8DC] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#FF85B3] to-[#FF5C8D] rounded-full transition-all duration-300"
          style={{
            width: `${
              ((idx + (status === 'correct' || revealedSolution ? 1 : 0)) /
                questions.length) *
              100
            }%`,
          }}
        />
      </div>

      {/* MAIN 2-COLUMN STAGE: Question Board on LEFT + Princess Melody on RIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
        {/* Left Column: Question Card + Hints/Explanation */}
        <div className="lg:col-span-8 space-y-4">
          <QuestionCard
            question={currentQuestion}
            selectedValue={selectedValue}
            onSelectValue={handleSelectValue}
            onSubmitAnswer={handleSubmit}
            onRegenerateQuestion={handleSwapCurrentQuestion}
            onNextQuestion={handleNext}
            nextLabel={
              idx < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả & Nhận sao'
            }
            headerTitle="Toán Lớp 2"
            headerSubtitle={sessionTitle}
            questionNumber={idx + 1}
            status={status}
            disabled={status === 'correct' || revealedSolution}
          />

          {/* Hint / Feedback / Action Panel */}
          <div className="space-y-3">
            {showHint && status !== 'correct' && !revealedSolution && (
              <div className="bg-[#FFF8DC] border border-[#F5CBA7] rounded-2xl p-4 space-y-2 animate-pop shadow-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  Gợi ý từ {themeConfig.companionName}
                </div>
                <p className="text-sm sm:text-[15px] text-[#3B2335] leading-relaxed">
                  {t(currentQuestion.hint)}
                </p>
                {status === 'wrong' && (
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleRetry}
                      className={`min-h-[44px] px-4 py-2 rounded-xl ${themeConfig.primaryBtn} text-white text-sm font-bold transition-colors`}
                    >
                      Chọn lại đáp án
                    </button>
                    {attemptsOnCurrent >= 2 && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setDemoOpen(true);
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#7E22CE] hover:bg-[#6B21A8] text-white text-sm font-bold shadow-xs transition-colors inline-flex items-center justify-center gap-1.5"
                        >
                          <Film className="w-4 h-4 shrink-0" />
                          Xem hướng dẫn giải mẫu
                        </button>
                        <button
                          type="button"
                          onClick={handleRevealSolution}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#F5CBA7] text-[#92400E] text-sm font-bold hover:bg-[#FEF3C7] transition-colors"
                        >
                          Xem lời giải chi tiết
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {(status === 'correct' || revealedSolution) && (
              <div className="bg-[#ECFDF5]/95 border border-[#6EE7B7] rounded-2xl p-4 sm:p-5 space-y-3 animate-pop shadow-xs">
                <p className="text-sm sm:text-[15px] text-[#065F46] font-medium leading-relaxed">
                  <strong className="font-bold">{themeConfig.companionName} giải thích:</strong>{' '}
                  {t(currentQuestion.explanation)}
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setDemoOpen(true);
                    }}
                    className="sm:flex-1 min-h-[48px] px-4 py-2 rounded-xl bg-[#F3E8FF] hover:bg-[#E9D5FF] border border-[#DDD6FE] text-[#581C87] font-bold text-sm sm:text-[15px] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <Film className="w-4 h-4 shrink-0" />
                    Xem hướng dẫn giải mẫu
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={`sm:flex-1 min-h-[48px] px-4 py-2 rounded-xl ${themeConfig.primaryBtn} text-white font-bold text-sm sm:text-base shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2`}
                  >
                    {idx < questions.length - 1
                      ? 'Câu tiếp theo'
                      : 'Xem kết quả & Nhận sao vàng'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {status === 'idle' && !showHint && !revealedSolution && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowHint(true);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 rounded-xl bg-white/75 border ${themeConfig.softBorder} text-sm font-bold text-[#6E4E66] hover:text-[#2B1B27] hover:bg-white inline-flex items-center gap-1.5 transition-colors`}
                >
                  <Lightbulb className="w-4 h-4 text-[#D97706]" />
                  Cần gợi ý?
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Princess Melody standing beside the Question Board */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <RobotMascot
            layout="column"
            size="hero"
            mood={robotMood}
            message={robotMessage}
            className="w-full max-w-[300px]"
          />
        </div>
      </div>

      {/* Bottom Castle Quick-Switch Strip matching the screenshot's bottom row */}
      <div className="bg-white/70 backdrop-blur-xs border border-[#F8C8DC] rounded-[26px] p-3.5 sm:p-4 shadow-[0_8px_24px_rgba(244,114,182,0.1)]">
        <div className="flex items-stretch gap-3.5 overflow-x-auto pt-2.5 pb-1 px-1">
          {TERM_1_PLANETS.map((p) => {
            const isActive = !isMistakeMode && planet?.id === p.id;
            const stars = progress?.planetStats[p.id]?.stars ?? 0;
            const badgeSym = CASTLE_BADGE_SYMBOLS[p.id] ?? String(p.order);

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  if (!isActive && onSwitchPlanet) {
                    soundEngine.playClick();
                    onSwitchPlanet(p);
                  }
                }}
                className={`relative min-w-[215px] sm:min-w-[232px] px-4 py-3.5 rounded-2xl border-2 text-left flex items-center gap-3.5 shrink-0 transition-all ${
                  isActive
                    ? 'bg-white border-[#FF5C8D] ring-2 ring-[#FF85B3]/30 shadow-[0_6px_18px_rgba(255,92,141,0.18)]'
                    : 'bg-white/95 border-[#F8C8DC] hover:border-[#FF85B3] hover:bg-white shadow-xs'
                }`}
              >
                <PinkRibbonBow className="w-8 h-7 absolute -top-2.5 -right-1.5" />

                {/* Circular soft-pink emblem badge */}
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-xl shrink-0 border ${
                    isActive
                      ? 'bg-[#FFE0EC] border-[#FF85B3] text-[#E11D74]'
                      : 'bg-[#FFF0F5] border-[#F8C6DA] text-[#EC407A]'
                  }`}
                >
                  {badgeSym}
                </span>

                <span className="min-w-0 flex-1 space-y-0.5 pr-3">
                  <span className="block text-[11px] font-bold text-[#8E6A82]">
                    Lâu đài {p.order}
                  </span>
                  <span className="block text-sm font-extrabold text-[#2B1B27] truncate">
                    {p.shortName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6E4E66] tabular-nums">
                    <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                    {stars}/3
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step-by-step animated Melody Demo player */}
      <RobotDemoModal
        open={demoOpen}
        spec={currentWalkthrough}
        title={currentQuestion.topicTag}
        onClose={() => setDemoOpen(false)}
      />
    </div>
  );
};
