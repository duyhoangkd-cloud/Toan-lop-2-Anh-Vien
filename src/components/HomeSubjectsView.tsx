import React from 'react';
import {
  BookOpen,
  Calculator,
  ChevronRight,
  Globe2,
  Leaf,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ButChiProgress } from '../types';
import { HERO_BANNER_IMAGE, TERM_1_PLANETS, TERM_2_PLANETS } from '../data/curriculum';
import { computeVietnamesePercent } from '../data/vietnamese';
import { computeEnglishPercent } from '../data/english';
import { SUBJECT_LIST, SubjectId } from '../data/subjects';
import { getThemedTitleBadges } from '../data/rewards';
import { StreakTitlesBar } from './StreakTitlesBar';
import { CompanionAvatar } from './CompanionAvatar';
import { usePersonalization } from '../context/PersonalizationContext';
import { soundEngine } from '../utils/sound';

interface HomeSubjectsViewProps {
  progress: ButChiProgress;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenRewards: () => void;
  onToggleSound: () => void;
  onOpenSettings?: () => void;
}

const SUBJECT_ICONS: Record<SubjectId, React.ComponentType<{ className?: string }>> = {
  math: Calculator,
  vietnamese: BookOpen,
  english: Globe2,
  science: Leaf,
  advanced: Sparkles,
};

function computeMathPercent(progress: ButChiProgress): number {
  const allMathPlanets = [...TERM_1_PLANETS, ...TERM_2_PLANETS];
  const maxStars = allMathPlanets.length * 3;
  if (maxStars === 0) return 0;
  const earned = allMathPlanets.reduce(
    (acc, p) => acc + Math.min(3, progress.planetStats[p.id]?.stars ?? 0),
    0
  );
  return Math.min(100, Math.round((earned / maxStars) * 100));
}

export const HomeSubjectsView: React.FC<HomeSubjectsViewProps> = ({
  progress,
  onSelectSubject,
  onOpenRewards,
  onToggleSound,
  onOpenSettings,
}) => {
  const { profile, childName, titledChildName, themeConfig } = usePersonalization();
  const mathPercent = computeMathPercent(progress);
  const vietnamesePercent = computeVietnamesePercent(progress);
  const englishPercent = computeEnglishPercent(progress);
  const completedTerm1 = TERM_1_PLANETS.filter(
    (p) => (progress.planetStats[p.id]?.stars ?? 0) >= 1
  ).length;
  const completedTerm2 = TERM_2_PLANETS.filter(
    (p) => (progress.planetStats[p.id]?.stars ?? 0) >= 1
  ).length;
  const totalCompletedCastles = completedTerm1 + completedTerm2;

  const equippedTitle = progress.equippedTitleId
    ? getThemedTitleBadges(profile.theme).find((b) => b.id === progress.equippedTitleId)
    : null;

  const soundActive = progress.soundEnabled || progress.musicEnabled;

  // Keep reference so unused import doesn't trigger warnings
  void HERO_BANNER_IMAGE;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8 animate-pop">
      {/* HOME HEADER CARD: Companion Avatar + Title + Student Tag + Progress / Stars / Sound */}
      <section className={`bg-white/95 border ${themeConfig.softBorder} rounded-3xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(15,23,42,0.08)] space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Left: Mascot Icon + Title + Dynamic Student Tag */}
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className={`w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl ${themeConfig.softBg} border-2 ${themeConfig.softBorder} p-1 flex items-center justify-center shrink-0 shadow-xs`}>
              <CompanionAvatar
                alt={`${themeConfig.companionName} đồng hành cùng ${childName}`}
                className="w-full h-full object-contain select-none"
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenSettings?.();
                  }}
                  title="Bấm để đổi tên bé hoặc chọn giao diện"
                  className={`inline-flex items-center rounded-full ${themeConfig.nameBadgeBg} border ${themeConfig.nameBadgeBorder} ${themeConfig.nameBadgeText} px-3 py-0.5 text-xs sm:text-sm font-extrabold whitespace-nowrap hover:opacity-90 transition-opacity`}
                >
                  Dành cho {titledChildName}
                </button>
                {equippedTitle && (
                  <span className={`text-xs sm:text-sm font-bold ${themeConfig.accentText} truncate`}>
                    · {equippedTitle.name}
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl sm:text-[30px] font-extrabold text-[#2B1B27] leading-tight">
                Hành Trình Học Tập – Lớp 2
              </h1>
            </div>
          </div>

          {/* Right: Stars + Sound Toggle Cluster */}
          <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenRewards();
              }}
              className="min-h-[46px] px-3.5 py-2 rounded-2xl bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#FDE047] inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-[#92400E] tabular-nums whitespace-nowrap transition-colors"
              aria-label={`Số sao thưởng hiện có: ${progress.goldStars} sao`}
              title={`Mở Kho Quà của ${childName}`}
            >
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#F59E0B] fill-[#F59E0B]" />
              <span>{progress.goldStars} sao</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className={`min-h-[46px] px-3.5 py-2 rounded-2xl border inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap transition-colors ${
                soundActive
                  ? `${themeConfig.softBg} ${themeConfig.softBorder} ${themeConfig.accentText}`
                  : 'bg-[#F8FAFC] hover:bg-[#F1F5F9] border-[#E2E8F0] text-[#64748B]'
              }`}
              aria-label={soundActive ? 'Tắt hiệu ứng âm thanh' : 'Bật hiệu ứng âm thanh'}
              title={soundActive ? 'Âm thanh đang bật' : 'Âm thanh đang tắt'}
            >
              {soundActive ? (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
              <span className="hidden sm:inline">
                {progress.soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}
              </span>
            </button>
          </div>
        </div>

        {/* Overall Progress Summary Strip */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center justify-between sm:justify-start gap-3 text-sm font-bold text-[#4A2F43]">
            <span>Tiến độ tổng môn Toán</span>
            <span className="text-[#EA580C] font-extrabold tabular-nums">
              {mathPercent}% · {totalCompletedCastles}/10 lâu đài
            </span>
          </div>
          <div className={`w-full sm:w-56 h-3 rounded-full ${themeConfig.softBg} overflow-hidden`}>
            <div
              className={`h-full rounded-full bg-gradient-to-r ${themeConfig.previewGradient} transition-all duration-300`}
              style={{ width: `${Math.max(mathPercent, totalCompletedCastles > 0 ? 8 : 0)}%` }}
            />
          </div>
        </div>
      </section>

      {/* 5 SUBJECT CARDS GRID: 2 cols on mobile (Advanced spans 2 cols), 3 cols on iPad/Desktop */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#2B1B27]">
              Chọn Bộ Môn Hôm Nay
            </h2>
            <p className="text-sm sm:text-[15px] font-semibold text-[#6E4E66] mt-0.5">
              Chạm vào một thẻ môn học để cùng khám phá các chuyên mục lớp 2 nhé {childName}!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {SUBJECT_LIST.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.id];
            const percent =
              subject.id === 'math'
                ? mathPercent
                : subject.id === 'vietnamese'
                ? vietnamesePercent
                : subject.id === 'english'
                ? englishPercent
                : 0;
            const isAdvanced = subject.id === 'advanced';

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onSelectSubject(subject.id);
                }}
                className={`group relative text-left rounded-2xl bg-gradient-to-br ${subject.gradientClass} ${subject.borderBottomClass} text-white p-4 sm:p-5 shadow-[0_8px_20px_rgba(59,35,53,0.12)] hover:-translate-y-0.5 active:translate-y-[2px] transition-all duration-150 flex flex-col justify-between gap-4 min-h-[168px] sm:min-h-[192px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF85B3]/50 ${
                  isAdvanced ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                {/* Top Row: Subject Icon + Optional Challenge Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/20 border border-white/25 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {subject.badgeText ? (
                    <span className="inline-flex items-center rounded-full bg-white/25 border border-white/40 px-2.5 py-0.5 text-xs font-extrabold text-white whitespace-nowrap">
                      {subject.badgeText}
                    </span>
                  ) : (
                    <ChevronRight className="w-5 h-5 text-white/80 group-hover:translate-x-0.5 transition-transform shrink-0 mt-1" />
                  )}
                </div>

                {/* Middle: Subject Name & Tagline */}
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug">
                    {subject.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-white/90 leading-snug line-clamp-2">
                    {subject.tagline}
                  </p>
                </div>

                {/* Bottom: Completion Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-bold text-white/95 tabular-nums">
                    <span>
                      {subject.hasRealContent ? 'Tiến độ' : 'Sắp mở bài'}
                    </span>
                    <span>{percent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-black/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* DAILY STREAK (T2..CN) & 3 TITLE BADGES */}
      <StreakTitlesBar progress={progress} compact />
    </div>
  );
};
