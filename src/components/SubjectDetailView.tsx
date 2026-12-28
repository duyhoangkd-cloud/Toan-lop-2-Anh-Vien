import React, { useCallback, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Clock,
  Globe2,
  Layers,
  Leaf,
  Mic,
  PenTool,
  Play,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  ButChiProgress,
  EnglishUnit,
  ExamHistoryItem,
  MathHK2Castle,
  PlanetConfig,
  PlanetId,
  ScienceLesson,
  SubjectSubTab,
  VietnameseUnit,
} from '../types';
import { TERM_1_PLANETS } from '../data/curriculum';
import {
  getMathHK2CastlesByCategory,
  groupMathHK2CastlesByChapter,
} from '../data/mathHK2';
import { getVietnameseUnitsByCategory } from '../data/vietnamese';
import { getEnglishUnitsByCategory } from '../data/english';
import {
  getScienceLessonsByCategory,
  groupScienceLessonsByTheme,
} from '../data/science';
import { getSubjectById, SubjectId, SubjectUnitPreview } from '../data/subjects';
import { PinkRibbonBow } from './PinkRibbonBow';
import { CompanionAvatar } from './CompanionAvatar';
import { usePersonalization } from '../context/PersonalizationContext';
import { ExamPhase, MockExamView } from './MockExamView';
import { soundEngine } from '../utils/sound';

interface SubjectDetailViewProps {
  subjectId: SubjectId;
  activeTab: SubjectSubTab | null;
  onChangeTab: (tab: SubjectSubTab | null) => void;
  onBack: () => void;
  progress: ButChiProgress;
  onStartPlanet: (planet: PlanetConfig, openFlashcards: boolean) => void;
  onStartMathHK2Castle: (castle: MathHK2Castle, openFlashcards: boolean) => void;
  onStartVietnameseUnit: (unit: VietnameseUnit) => void;
  onStartEnglishUnit: (unit: EnglishUnit) => void;
  onStartScienceLesson: (lesson: ScienceLesson) => void;
  onFinishExam: (
    item: ExamHistoryItem,
    perPlanetDelta: Record<string, { attempted: number; correct: number }>,
    missedTopics: { planetId: PlanetId; topicTag: string }[]
  ) => { newlyUnlockedRex: boolean; goldStarsAwarded: number };
  onStartMistakeReview: (
    title: string,
    targets: { planetId: PlanetId; topicTag: string }[]
  ) => void;
  onExamRunningChange?: (running: boolean) => void;
  onSwitchToMath: () => void;
}

const SUBJECT_ICONS: Record<SubjectId, React.ComponentType<{ className?: string }>> = {
  math: Calculator,
  vietnamese: BookOpen,
  english: Globe2,
  science: Leaf,
  advanced: Sparkles,
};

const CASTLE_BADGE_SYMBOLS: Record<string, string> = {
  'planet-1': '+',
  'planet-2': '−',
  'planet-3': 'kg',
  'planet-4': '★',
  'planet-5': '△',
  'planet-6': '🕒',
  'hk2-1': '×',
  'hk2-2': '1000',
  'hk2-3': 'm',
  'hk2-4': '📊',
};

const SUBJECT_SUB_TABS: {
  id: SubjectSubTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'term-1', label: 'Học kì 1', icon: BookOpen },
  { id: 'term-2', label: 'Học kì 2', icon: BookMarked },
  { id: 'review-1', label: 'Ôn tập HK1', icon: Layers },
  { id: 'review-2', label: 'Ôn tập HK2', icon: PenTool },
  { id: 'exam-1', label: 'Thi thử HK1', icon: ClipboardCheck },
  { id: 'exam-2', label: 'Thi thử HK2', icon: Trophy },
];

export const SubjectDetailView: React.FC<SubjectDetailViewProps> = ({
  subjectId,
  activeTab,
  onChangeTab,
  onBack,
  progress,
  onStartPlanet,
  onStartMathHK2Castle,
  onStartVietnameseUnit,
  onStartEnglishUnit,
  onStartScienceLesson,
  onFinishExam,
  onStartMistakeReview,
  onExamRunningChange,
  onSwitchToMath,
}) => {
  const [examPhase, setExamPhase] = useState<ExamPhase>('setup');
  const { profile, childName, titledChildName, themeConfig } = usePersonalization();
  const subject = getSubjectById(subjectId);
  const SubjectIcon = SUBJECT_ICONS[subjectId];

  const handleExamPhaseChange = useCallback(
    (nextPhase: ExamPhase) => {
      setExamPhase(nextPhase);
      onExamRunningChange?.(nextPhase === 'running');
    },
    [onExamRunningChange]
  );

  const isRunningMathExam =
    subjectId === 'math' && activeTab === 'exam-1' && examPhase === 'running';

  const activeTabMeta = activeTab
    ? SUBJECT_SUB_TABS.find((t) => t.id === activeTab) ?? null
    : null;

  const isTerm1 = activeTab === 'term-1';
  const isTerm2 = activeTab === 'term-2';
  const mathPlanets = isTerm1 ? TERM_1_PLANETS : [];
  const completedMathInTerm = mathPlanets.filter(
    (p) => (progress.planetStats[p.id]?.stars ?? 0) >= 1
  ).length;

  const isMathHK2Active =
    subjectId === 'math' && (activeTab === 'term-2' || activeTab === 'review-2');
  const mathHK2Castles = isMathHK2Active
    ? getMathHK2CastlesByCategory(activeTab)
    : [];
  const mathHK2Groups = isMathHK2Active
    ? groupMathHK2CastlesByChapter(mathHK2Castles)
    : [];
  const completedMathHK2 = mathHK2Castles.filter(
    (c) => (progress.mathHK2Stats?.[c.id]?.stars ?? 0) >= 1
  ).length;

  const visibleSubTabs =
    subjectId === 'science'
      ? SUBJECT_SUB_TABS.filter((t) => t.id !== 'exam-1' && t.id !== 'exam-2')
      : SUBJECT_SUB_TABS;

  const isVietnameseActiveCategory =
    subjectId === 'vietnamese' &&
    (activeTab === 'term-1' ||
      activeTab === 'term-2' ||
      activeTab === 'review-1' ||
      activeTab === 'exam-1');
  const vnUnits = isVietnameseActiveCategory
    ? getVietnameseUnitsByCategory(activeTab)
    : [];
  const completedVnInTerm = vnUnits.filter(
    (u) => (progress.vietnameseStats?.[u.id]?.stars ?? 0) >= 1
  ).length;

  const isEnglishActiveCategory =
    subjectId === 'english' &&
    (activeTab === 'term-1' ||
      activeTab === 'term-2' ||
      activeTab === 'review-1' ||
      activeTab === 'review-2');
  const englishUnits = isEnglishActiveCategory
    ? getEnglishUnitsByCategory(activeTab)
    : [];
  const completedEnglishInTab = englishUnits.filter(
    (u) => (progress.englishStats?.[u.id]?.stars ?? 0) >= 1
  ).length;

  const isScienceActiveCategory =
    subjectId === 'science' &&
    (activeTab === 'term-1' ||
      activeTab === 'term-2' ||
      activeTab === 'review-1' ||
      activeTab === 'review-2');
  const scienceLessons = isScienceActiveCategory
    ? getScienceLessonsByCategory(activeTab)
    : [];
  const scienceGroups = isScienceActiveCategory
    ? groupScienceLessonsByTheme(scienceLessons)
    : [];
  const completedScienceInTab = scienceLessons.filter(
    (l) => (progress.scienceStats?.[l.id]?.stars ?? 0) >= 1
  ).length;

  const previewUnits: SubjectUnitPreview[] = isTerm1
    ? subject.term1Units
    : isTerm2
    ? subject.term2Units
    : [];

  return (
    <div
      className={
        isRunningMathExam
          ? ''
          : 'max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-pop'
      }
    >
      {!isRunningMathExam && (
        <>
          {/* TOP NAVIGATION BAR: Back Button (←) + Progress Context */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="min-h-[44px] px-4 py-2 rounded-2xl bg-white/95 hover:bg-[#FFE4EE]/70 border border-[#F8C8DC] text-[#3B2335] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 shadow-xs transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-5 h-5 text-[#E11D74]" />
          Quay lại
        </button>

        {subjectId === 'math' && isTerm1 && (
          <div className="text-sm font-bold text-[#6E4E66] tabular-nums">
            Học kì 1: {completedMathInTerm}/{mathPlanets.length} lâu đài · {progress.totalStars} sao
          </div>
        )}

        {isMathHK2Active && (
          <div className="text-sm font-bold text-[#C2410C] tabular-nums">
            {activeTabMeta?.label}: {completedMathHK2}/{mathHK2Castles.length} lâu đài · {progress.goldStars} sao vàng
          </div>
        )}

        {isVietnameseActiveCategory && (
          <div className="text-sm font-bold text-[#6E4E66] tabular-nums">
            {activeTabMeta?.label}: {completedVnInTerm}/{vnUnits.length}{' '}
            {activeTab === 'exam-1' ? 'đề thi' : 'bộ bài'} · {progress.goldStars} sao vàng
          </div>
        )}

        {isEnglishActiveCategory && (
          <div className="text-sm font-bold text-[#5B21B6] tabular-nums">
            {activeTabMeta?.label}: {completedEnglishInTab}/{englishUnits.length} bài · {progress.goldStars} sao vàng
          </div>
        )}

        {isScienceActiveCategory && (
          <div className="text-sm font-bold text-[#047857] tabular-nums">
            {activeTabMeta?.label}: {completedScienceInTab}/{scienceLessons.length} bài · {progress.goldStars} sao vàng
          </div>
        )}
      </div>

      {/* SUBJECT BANNER HEADER */}
      <section
        className={`rounded-3xl bg-gradient-to-br ${subject.gradientClass} ${subject.borderBottomClass} text-white p-5 sm:p-6 shadow-[0_10px_28px_rgba(59,35,53,0.12)] flex items-center justify-between gap-4`}
      >
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div className="w-14 h-14 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
            <SubjectIcon className="w-7 h-7 text-white" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-white/90">
                Lớp 2 · {titledChildName}
              </span>
              {subject.badgeText && (
                <span className="inline-flex items-center rounded-full bg-white/25 border border-white/35 px-2.5 py-0.5 text-xs font-extrabold text-white">
                  {subject.badgeText}
                </span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-[28px] font-extrabold text-white leading-tight">
              {subject.fullTitle}
            </h1>
            <p className="text-sm font-semibold text-white/90">{subject.tagline}</p>
          </div>
        </div>
      </section>

      {/* SUBJECT SUB-TABS GRID: 4 tabs for Science (no mock exams), 6 tabs for other subjects */}
      <div
        role="tablist"
        aria-label={`Chọn chuyên mục học tập cho môn ${subject.name}`}
        className={`grid grid-cols-2 ${
          visibleSubTabs.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
        } gap-3 sm:gap-3.5`}
      >
        {visibleSubTabs.map((tab) => {
          const TabIcon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                soundEngine.playClick();
                if (tab.id !== 'exam-1') {
                  handleExamPhaseChange('setup');
                }
                onChangeTab(tab.id);
              }}
              className={`min-h-[68px] sm:min-h-[76px] px-3.5 sm:px-4 py-3 rounded-2xl flex items-center gap-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF85B3]/45 ${
                isSelected
                  ? `bg-gradient-to-br ${subject.gradientClass} ${subject.borderBottomClass} text-white shadow-[0_8px_20px_rgba(59,35,53,0.16)] -translate-y-0.5`
                  : `bg-white/95 hover:bg-[#FFF5F8] border-2 ${subject.softBorderClass} text-[#2B1B27] shadow-[0_4px_12px_rgba(244,114,182,0.08)] hover:-translate-y-0.5`
              }`}
            >
              <span
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-white/25 text-white'
                    : `${subject.softBgClass} ${subject.accentTextClass}`
                }`}
              >
                <TabIcon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
              </span>
              <span className="font-display font-extrabold text-[15px] sm:text-[17px] leading-snug">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
        </>
      )}

      {/* DEFAULT STATE (activeTab === null): Gentle prompt, NO default tab opened */}
      {activeTab === null ? (
        <div className={`bg-white/95 border-2 ${themeConfig.softBorder} rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.08)] flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 text-center sm:text-left`}>
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-1.5 flex items-center justify-center shrink-0`}>
            <CompanionAvatar
              alt={`${themeConfig.companionName} chờ ${childName} chọn mục học`}
              className="w-full h-full object-contain animate-mascot-float select-none"
            />
          </div>
          <div className="space-y-1">
            <p className="font-display text-lg sm:text-xl font-extrabold text-[#2B1B27]">
              Con muốn khám phá phần nào hôm nay? Hãy chọn 1 mục ở trên nhé! ✨
            </p>
            <p className="text-sm sm:text-[15px] font-semibold text-[#6E4E66]">
              {themeConfig.companionName} luôn sẵn sàng đồng hành cùng {childName} ở môn {subject.name}!
            </p>
          </div>
        </div>
      ) : subjectId === 'math' && isTerm1 ? (
        /* MATH: HỌC KÌ 1 — Existing Knowledge Castles (100% preserved) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1 animate-pop">
          {mathPlanets.map((planet) => {
            const stat = progress.planetStats[planet.id];
            const stars = stat?.stars ?? 0;
            const accuracy =
              stat && stat.attempted > 0
                ? Math.round((stat.correct / stat.attempted) * 100)
                : null;
            const badgeSym =
              CASTLE_BADGE_SYMBOLS[planet.id] ?? String(planet.order);

            return (
              <article
                key={planet.id}
                className={`relative bg-white/95 border-2 ${
                  isTerm2
                    ? 'border-[#DDD6FE] hover:border-[#A855F7]'
                    : 'border-[#F8C8DC] hover:border-[#FF85B3]'
                } rounded-[26px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(244,114,182,0.11)] flex flex-col justify-between gap-5 transition-all`}
              >
                {profile.theme === 'girl' && (
                  <PinkRibbonBow className="w-9 h-8 absolute -top-3 -right-2" />
                )}

                <div className="space-y-3.5">
                  <div className="flex items-center gap-3.5 pr-4">
                    <div
                      className={`w-14 h-14 shrink-0 rounded-full border-2 flex items-center justify-center font-extrabold shadow-inner ${
                        badgeSym.length > 2 ? 'text-base' : 'text-2xl'
                      } ${
                        isTerm2
                          ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#7E22CE]'
                          : 'bg-[#FFF0F5] border-[#F8C6DA] text-[#FF5C8D]'
                      }`}
                    >
                      {badgeSym}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p
                        className={`text-sm font-bold ${
                          isTerm2 ? 'text-[#7E22CE]' : 'text-[#7A5670]'
                        }`}
                      >
                        {isTerm2
                          ? `Học kì 2 · Lâu đài ${planet.order - 6}`
                          : `Lâu đài ${planet.order}`}
                      </p>
                      <h2 className="text-[19px] font-extrabold text-[#2B1B27] leading-snug">
                        {planet.shortName}
                      </h2>
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#5E4357] tabular-nums">
                          <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                          {stars}/3 sao
                        </span>
                        {accuracy !== null && (
                          <span className="text-sm font-bold text-[#BE185D] tabular-nums">
                            · Đúng {accuracy}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-[15px] sm:text-base font-semibold text-[#4A2F43] leading-relaxed">
                    {planet.subtitle}
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-[#66465D] leading-relaxed">
                    {planet.skills.join(' · ')}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-[#FCE4EE]">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, true);
                    }}
                    className="min-h-[46px] px-3 py-2 rounded-xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#B03A5B] font-extrabold text-[15px] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4 text-[#B45309]" />
                    Mẹo nhanh
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, false);
                    }}
                    className={`min-h-[46px] px-3 py-2 rounded-xl text-white font-extrabold text-[15px] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                      isTerm2
                        ? 'bg-[#7E22CE] hover:bg-[#6B21A8] shadow-[0_4px_10px_rgba(126,34,206,0.28)]'
                        : 'bg-[#FF5C8D] hover:bg-[#EC407A] shadow-[0_4px_10px_rgba(255,92,141,0.28)]'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Luyện tập
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : isMathHK2Active ? (
        /* MATH: HỌC KÌ 2 (Chủ đề 8–13) & ÔN TẬP HK2 (Chủ đề 14) — Full SGK Toán 2 Tập 2 Castles */
        <div className="space-y-7 pt-1 animate-pop">
          {mathHK2Groups.map((group) => {
            const groupDone = group.castles.filter(
              (c) => (progress.mathHK2Stats?.[c.id]?.stars ?? 0) >= 1
            ).length;
            const isReviewMode = activeTab === 'review-2';

            return (
              <section key={group.chapterNumber} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold text-white ${
                        isReviewMode
                          ? 'bg-gradient-to-r from-[#EA580C] to-[#D97706]'
                          : 'bg-gradient-to-r from-[#F97316] to-[#F59E0B]'
                      }`}
                    >
                      Chủ đề {group.chapterNumber}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2B1B27]">
                      {group.chapterTitle.replace(/^Chủ đề \d+:\s*/, '')}
                    </h2>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#C2410C] tabular-nums">
                    Hoàn thành {groupDone}/{group.castles.length} bộ bài
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {group.castles.map((castle) => {
                    const stat = progress.mathHK2Stats?.[castle.id];
                    const stars = stat?.stars ?? 0;
                    const bestCorrect = stat?.bestCorrect ?? 0;
                    const totalQ = castle.questions.length;
                    const pct = totalQ > 0 ? Math.round((bestCorrect / totalQ) * 100) : 0;

                    return (
                      <article
                        key={castle.id}
                        className={`relative bg-white/95 border-2 ${
                          isReviewMode
                            ? 'border-[#FED7AA] hover:border-[#EA580C]'
                            : 'border-[#FDE68A] hover:border-[#F97316]'
                        } rounded-[26px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(249,115,22,0.1)] flex flex-col justify-between gap-4 transition-all`}
                      >
                        {profile.theme === 'girl' && (
                          <PinkRibbonBow className="w-9 h-8 absolute -top-3 -right-2" />
                        )}

                        <div className="space-y-3">
                          <div className="flex items-center gap-3.5 pr-4">
                            <div
                              className={`w-14 h-14 shrink-0 rounded-full border-2 flex items-center justify-center font-extrabold shadow-inner ${
                                castle.symbol.length > 3
                                  ? 'text-xs'
                                  : castle.symbol.length > 2
                                  ? 'text-sm'
                                  : 'text-xl'
                              } ${
                                isReviewMode
                                  ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#C2410C]'
                                  : 'bg-[#FEF3C7] border-[#FCD34D] text-[#B45309]'
                              }`}
                            >
                              {castle.symbol}
                            </div>

                            <div className="min-w-0 flex-1 space-y-0.5">
                              <p className="text-xs sm:text-sm font-bold text-[#C2410C]">
                                {castle.badge}
                              </p>
                              <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#2B1B27] leading-snug">
                                {castle.title}
                              </h3>
                              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#5E4357] tabular-nums">
                                  <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                                  {stars}/3 sao
                                </span>
                                <span className="text-xs sm:text-sm font-bold text-[#EA580C] tabular-nums">
                                  · {totalQ} câu ({pct}%)
                                </span>
                              </div>
                            </div>
                          </div>

                          <p className="text-sm sm:text-[15px] font-semibold text-[#4A2F43] leading-relaxed">
                            {castle.subtitle}
                          </p>

                          <div className="space-y-1.5">
                            <p className="text-xs sm:text-sm font-bold text-[#7C5A70]">
                              {castle.skills.join(' · ')}
                            </p>
                            <div className="w-full h-2 rounded-full bg-orange-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EA580C] transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-orange-100">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              onStartMathHK2Castle(castle, true);
                            }}
                            className="min-h-[46px] px-3 py-2 rounded-xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#9A3412] font-extrabold text-sm sm:text-[15px] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <BookOpen className="w-4 h-4 text-[#B45309]" />
                            Mẹo nhanh
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              onStartMathHK2Castle(castle, false);
                            }}
                            className="min-h-[46px] px-3 py-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold text-sm sm:text-[15px] shadow-[0_4px_10px_rgba(234,88,12,0.28)] inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap"
                          >
                            <Play className="w-4 h-4 fill-white" />
                            {stat && stat.sessionsCompleted > 0 ? 'Làm lại' : 'Luyện tập'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : subjectId === 'math' && activeTab === 'exam-1' ? (
        /* MATH: THI THỬ HK1 — Full Mock Exam View relocated from old Header tab */
        <div className={isRunningMathExam ? '' : 'pt-1'}>
          <MockExamView
            embedded={!isRunningMathExam}
            onFinishExam={onFinishExam}
            onReviewPlanet={(planet) => onStartPlanet(planet, false)}
            onStartMistakeReview={onStartMistakeReview}
            onExitToMap={() => {
              handleExamPhaseChange('setup');
              onChangeTab(null);
            }}
            onPhaseChange={handleExamPhaseChange}
          />
        </div>
      ) : isVietnameseActiveCategory ? (
        /* VIETNAMESE: HỌC KÌ 1, HỌC KÌ 2, ÔN TẬP HK1 (5 SGK sets) & THI THỬ HK1 (4 timed mock exams) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1 animate-pop">
          {vnUnits.map((unit) => {
            const stat = progress.vietnameseStats?.[unit.id];
            const stars = stat?.stars ?? 0;
            const bestCompleted = stat?.completedQuestions ?? 0;
            const hasVoiceQuestion = unit.questions.some(
              (q) => q.type === 'open-voice'
            );
            const isExamCard = activeTab === 'exam-1';
            const isReviewCard = activeTab === 'review-1';
            const isSgk = unit.id.includes('-sgk-') || isReviewCard;

            return (
              <article
                key={unit.id}
                className={`relative bg-white/95 border-2 ${
                  isExamCard
                    ? 'border-[#F9A8D4] hover:border-[#DB2777]'
                    : isSgk
                    ? 'border-[#F5CBA7] hover:border-[#F59E0B]'
                    : isTerm2
                    ? 'border-[#DDD6FE] hover:border-[#EC4899]'
                    : 'border-[#F8C8DC] hover:border-[#FF85B3]'
                } rounded-[26px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(244,114,182,0.11)] flex flex-col justify-between gap-5 transition-all`}
              >
                {profile.theme === 'girl' && (
                  <PinkRibbonBow className="w-9 h-8 absolute -top-3 -right-2" />
                )}

                <div className="space-y-3.5">
                  <div className="flex items-center gap-3.5 pr-4">
                    <div
                      className={`w-14 h-14 shrink-0 rounded-full border-2 flex items-center justify-center text-2xl shadow-inner ${
                        isExamCard
                          ? 'bg-[#FCE7F3] border-[#F9A8D4]'
                          : isSgk
                          ? 'bg-[#FFF8DC] border-[#FDE68A]'
                          : isTerm2
                          ? 'bg-[#F5F3FF] border-[#DDD6FE]'
                          : 'bg-[#FFF0F5] border-[#F8C6DA]'
                      }`}
                      aria-hidden="true"
                    >
                      {unit.symbol}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p
                        className={`text-sm font-bold ${
                          isExamCard
                            ? 'text-[#BE185D]'
                            : isSgk
                            ? 'text-[#B45309]'
                            : isTerm2
                            ? 'text-[#7E22CE]'
                            : 'text-[#BE185D]'
                        }`}
                      >
                        {unit.badge}
                      </p>
                      <h2 className="text-[19px] font-extrabold text-[#2B1B27] leading-snug">
                        {unit.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#5E4357] tabular-nums">
                          <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                          {stars}/3 sao
                        </span>
                        {stat && stat.sessionsCompleted > 0 && (
                          <span className="text-sm font-bold text-[#BE185D] tabular-nums">
                            · {bestCompleted}/{unit.questions.length} câu
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-[15px] sm:text-base font-semibold text-[#4A2F43] leading-relaxed">
                    {unit.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#66465D]">
                    <span className="inline-flex items-center gap-1 text-[#BE185D]">
                      <BookOpen className="w-4 h-4 text-[#FF5C8D]" />
                      {unit.questions.length}{' '}
                      {isExamCard ? 'phần chuẩn đề thi' : isReviewCard ? 'bài tập SGK' : 'câu hỏi chuẩn đề'}
                    </span>
                    {isExamCard && unit.examDurationMinutes && (
                      <span className="inline-flex items-center gap-1 text-[#B45309]">
                        · <Clock className="w-3.5 h-3.5 text-[#D97706]" /> {unit.examDurationMinutes} phút
                      </span>
                    )}
                    {hasVoiceQuestion && (
                      <span className="inline-flex items-center gap-1 text-[#7E22CE]">
                        · <Mic className="w-3.5 h-3.5 text-[#E11D74]" /> Có ghi âm
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#FCE4EE]">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartVietnameseUnit(unit);
                    }}
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl text-white font-extrabold text-[15px] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                      isExamCard
                        ? 'bg-gradient-to-r from-[#EC4899] to-[#BE185D] hover:from-[#DB2777] hover:to-[#9D174D] shadow-[0_4px_12px_rgba(190,24,93,0.3)]'
                        : 'bg-gradient-to-r from-[#FF5C8D] to-[#EC4899] hover:from-[#EC407A] hover:to-[#DB2777] shadow-[0_4px_12px_rgba(236,72,153,0.3)]'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-white" />
                    {isExamCard
                      ? stat && stat.sessionsCompleted > 0
                        ? 'Thi lại đề này'
                        : 'Bắt đầu thi thử'
                      : isReviewCard
                      ? stat && stat.sessionsCompleted > 0
                        ? 'Ôn lại bộ bài'
                        : 'Ôn tập ngay'
                      : stat && stat.sessionsCompleted > 0
                      ? 'Làm lại bộ bài'
                      : 'Vào học ngay'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : isEnglishActiveCategory ? (
        /* ENGLISH: HỌC KÌ 1 (Units 1–8), HỌC KÌ 2 (Units 9–16), ÔN TẬP HK1 & HK2 (Fun time & Review) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1 animate-pop">
          {englishUnits.map((unit) => {
            const stat = progress.englishStats?.[unit.id];
            const stars = stat?.stars ?? 0;
            const bestCompleted = stat?.completedQuestions ?? 0;
            const isReviewTab =
              unit.category === 'review-1' || unit.category === 'review-2';
            const hasVoiceSpeak = unit.questions.some(
              (q) => q.type === 'voice-speak'
            );

            return (
              <article
                key={unit.id}
                className={`relative bg-white/95 border-2 ${
                  isReviewTab
                    ? 'border-[#C4B5FD] hover:border-[#7C3AED]'
                    : 'border-[#DDD6FE] hover:border-[#8B5CF6]'
                } rounded-[26px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(124,58,237,0.1)] flex flex-col justify-between gap-5 transition-all`}
              >
                {profile.theme === 'girl' && (
                  <PinkRibbonBow className="w-9 h-8 absolute -top-3 -right-2" />
                )}

                <div className="space-y-3.5">
                  <div className="flex items-center gap-3.5 pr-4">
                    <div
                      className={`w-14 h-14 shrink-0 rounded-full border-2 flex items-center justify-center font-extrabold shadow-inner ${
                        unit.symbol.length > 2 ? 'text-base' : 'text-2xl'
                      } ${
                        isReviewTab
                          ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309]'
                          : 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]'
                      }`}
                      aria-hidden="true"
                    >
                      {unit.symbol}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p
                        className={`text-sm font-bold ${
                          isReviewTab ? 'text-[#B45309]' : 'text-[#7C3AED]'
                        }`}
                      >
                        {unit.badge}
                        {unit.phonicsLabel ? ` · ${unit.phonicsLabel}` : ''}
                      </p>
                      <h2 className="text-[19px] font-extrabold text-[#2B1B27] leading-snug">
                        {unit.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#5E4357] tabular-nums">
                          <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                          {stars}/3 sao
                        </span>
                        {stat && stat.sessionsCompleted > 0 && (
                          <span className="text-sm font-bold text-[#6D28D9] tabular-nums">
                            · {bestCompleted}/{unit.questions.length} bài
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-[15px] sm:text-base font-semibold text-[#4A2F43] leading-relaxed">
                    {unit.subtitleVi}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#64748B]">
                    <span className="inline-flex items-center gap-1 text-[#6D28D9]">
                      <BookOpen className="w-4 h-4 text-[#8B5CF6]" />
                      {unit.questions.length} hoạt động SGK
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#0284C7]">
                      · <Volume2 className="w-3.5 h-3.5" /> Nghe phát âm
                    </span>
                    {hasVoiceSpeak && (
                      <span className="inline-flex items-center gap-1 text-[#059669]">
                        · <Mic className="w-3.5 h-3.5" /> Luyện nói
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#EDE9FE]">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartEnglishUnit(unit);
                    }}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] text-white font-extrabold text-[15px] shadow-[0_4px_12px_rgba(124,58,237,0.3)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    {stat && stat.sessionsCompleted > 0 ? 'Ôn lại Unit này' : 'Vào học ngay'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : isScienceActiveCategory ? (
        /* SCIENCE: HỌC KÌ 1, HỌC KÌ 2, ÔN TẬP HK1, ÔN TẬP HK2 — Full 31 SGK TNXH 2 KNTT Lessons */
        <div className="space-y-7 pt-1 animate-pop">
          {scienceGroups.map((group) => {
            const groupDone = group.lessons.filter(
              (l) => (progress.scienceStats?.[l.id]?.stars ?? 0) >= 1
            ).length;
            const isReviewTab =
              activeTab === 'review-1' || activeTab === 'review-2';

            return (
              <section key={group.themeNumber} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold text-white ${
                        isReviewTab
                          ? 'bg-gradient-to-r from-[#0D9488] to-[#059669]'
                          : 'bg-gradient-to-r from-[#10B981] to-[#059669]'
                      }`}
                    >
                      Chủ đề {group.themeNumber}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#1E293B]">
                      {group.themeTitle.replace(/^Chủ đề \d+:\s*/, '')}
                    </h2>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-[#047857] tabular-nums">
                    Hoàn thành {groupDone}/{group.lessons.length} bài
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {group.lessons.map((lesson) => {
                    const stat = progress.scienceStats?.[lesson.id];
                    const stars = stat?.stars ?? 0;
                    const bestCompleted = stat?.completedQuestions ?? 0;
                    const totalQ = lesson.questions.length;
                    const pct =
                      totalQ > 0 ? Math.round((bestCompleted / totalQ) * 100) : 0;
                    const hasVoice = lesson.questions.some(
                      (q) => q.type === 'open-voice'
                    );

                    return (
                      <article
                        key={lesson.id}
                        className={`relative bg-white/95 border-2 ${
                          isReviewTab
                            ? 'border-[#99F6E4] hover:border-[#0D9488]'
                            : 'border-[#A7F3D0] hover:border-[#10B981]'
                        } rounded-[26px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(5,150,105,0.1)] flex flex-col justify-between gap-4 transition-all`}
                      >
                        {profile.theme === 'girl' && (
                          <PinkRibbonBow className="w-9 h-8 absolute -top-3 -right-2" />
                        )}

                        <div className="space-y-3">
                          <div className="flex items-center gap-3.5 pr-4">
                            <div
                              className={`w-14 h-14 shrink-0 rounded-full border-2 flex items-center justify-center text-2xl shadow-inner ${
                                isReviewTab
                                  ? 'bg-[#F0FDFA] border-[#99F6E4]'
                                  : 'bg-[#ECFDF5] border-[#A7F3D0]'
                              }`}
                              aria-hidden="true"
                            >
                              {lesson.symbol}
                            </div>

                            <div className="min-w-0 flex-1 space-y-0.5">
                              <p className="text-xs sm:text-sm font-bold text-[#047857]">
                                {lesson.badge} · {lesson.sourcePages}
                              </p>
                              <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#1E293B] leading-snug">
                                {lesson.title}
                              </h3>
                              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#475569] tabular-nums">
                                  <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                                  {stars}/3 sao
                                </span>
                                {stat && stat.sessionsCompleted > 0 && (
                                  <span className="text-xs sm:text-sm font-bold text-[#059669] tabular-nums">
                                    · {bestCompleted}/{totalQ} câu ({pct}%)
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <p className="text-sm sm:text-[15px] font-semibold text-[#334155] leading-relaxed">
                            {lesson.subtitle}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#64748B]">
                            <span className="inline-flex items-center gap-1 text-[#047857]">
                              <BookOpen className="w-4 h-4 text-[#10B981]" />
                              {totalQ} hoạt động SGK
                            </span>
                            {hasVoice && (
                              <span className="inline-flex items-center gap-1 text-[#0D9488]">
                                · <Mic className="w-3.5 h-3.5" /> Có ghi âm
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-emerald-100">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              onStartScienceLesson(lesson);
                            }}
                            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white font-extrabold text-[15px] shadow-[0_4px_12px_rgba(5,150,105,0.28)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                          >
                            <Play className="w-4 h-4 fill-white" />
                            {stat && stat.sessionsCompleted > 0
                              ? 'Ôn lại bài này'
                              : 'Vào học ngay'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* TABS WITHOUT DATA YET: Cute "Nội dung đang được cập nhật..." Card */
        <div className="space-y-5 animate-pop">
          <div className={`bg-white/95 border-2 ${themeConfig.softBorder} rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.08)] flex flex-col sm:flex-row items-center gap-5`}>
            <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-2 flex items-center justify-center shrink-0`}>
              <CompanionAvatar
                alt={`${themeConfig.companionName} đang chuẩn bị bài học mới`}
                className="w-full h-full object-contain animate-mascot-float select-none"
              />
            </div>

            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className={`inline-flex items-center gap-1.5 text-sm font-extrabold ${themeConfig.accentText}`}>
                <Clock className="w-4 h-4" />
                <span>
                  {subject.name} · {activeTabMeta?.label}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#2B1B27]">
                Nội dung đang được cập nhật...
              </h2>
              <p className="text-sm sm:text-[15px] font-semibold text-[#5E4357] leading-relaxed">
                {themeConfig.companionName} và bố mẹ đang biên soạn bộ bài tập thật hay cho mục{' '}
                <span className="font-extrabold text-[#3B2335]">
                  {subject.name} ({activeTabMeta?.label})
                </span>
                . {childName} có thể chọn mục khác ở trên hoặc sang luyện môn Toán nhé!
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2">
                {subjectId !== 'math' ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onSwitchToMath();
                    }}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-sm sm:text-[15px] shadow-xs inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Calculator className="w-4 h-4" />
                    Sang môn Toán
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onChangeTab('term-1');
                    }}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-sm sm:text-[15px] shadow-xs inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" />
                    Vào Học kì 1 Toán
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onBack();
                  }}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFF5F8] hover:bg-[#FFE4EE] border border-[#F8C8DC] text-[#5E4357] font-extrabold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
                >
                  Chọn bộ môn khác
                </button>
              </div>
            </div>
          </div>

          {previewUnits.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#2B1B27]">
                Khung chủ đề dự kiến · {activeTabMeta?.label}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {previewUnits.map((unit) => (
                  <article
                    key={unit.id}
                    className={`relative bg-white/90 border-2 ${subject.softBorderClass} rounded-[24px] p-5 flex flex-col justify-between gap-4`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-12 h-12 shrink-0 rounded-2xl ${subject.softBgClass} border ${subject.softBorderClass} flex items-center justify-center text-xl font-extrabold ${subject.accentTextClass}`}
                      >
                        {unit.symbol}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p className={`text-xs sm:text-sm font-bold ${subject.accentTextClass}`}>
                          Chủ đề {unit.order} · Sắp mở
                        </p>
                        <h4 className="text-base sm:text-lg font-extrabold text-[#2B1B27] leading-snug">
                          {unit.title}
                        </h4>
                        <p className="text-sm font-medium text-[#66465D] leading-relaxed">
                          {unit.subtitle}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
