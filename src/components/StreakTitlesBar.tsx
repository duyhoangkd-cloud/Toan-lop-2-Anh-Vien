import React from 'react';
import { Check, Crown, Flame, Heart, Lock, Sparkles } from 'lucide-react';
import { ButChiProgress, TitleBadgeId } from '../types';
import { evaluateTitleBadges, TITLE_BADGES } from '../data/rewards';
import { getLocalDateKey } from '../utils/storage';
import { soundEngine } from '../utils/sound';

interface StreakTitlesBarProps {
  progress: ButChiProgress;
  onEquipTitle?: (titleId: TitleBadgeId | null) => void;
  compact?: boolean;
}

const WEEKDAY_MON_TO_SUN = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function buildCurrentWeekMonToSun(studyDaysHistory: string[]) {
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  // JS getDay(): 0 = CN, 1 = T2, ..., 6 = T7 -> offset from Monday (T2 = 0 .. CN = 6)
  const dayOffsetFromMon = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - dayOffsetFromMon);

  return WEEKDAY_MON_TO_SUN.map((label, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    const key = getLocalDateKey(d);
    return {
      key,
      label,
      isToday: key === todayKey,
      active: studyDaysHistory.includes(key),
    };
  });
}

const TitleMedallion: React.FC<{ id: TitleBadgeId; unlocked: boolean }> = ({
  id,
  unlocked,
}) => {
  if (!unlocked) {
    return (
      <div className="w-12 h-12 rounded-2xl bg-[#FFF5F8] border border-dashed border-[#E8C0D2] flex items-center justify-center shrink-0">
        <Lock className="w-5 h-5 text-[#C096AE]" />
      </div>
    );
  }

  return (
    <div
      className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center shrink-0 shadow-xs ${
        id === 'title-queen'
          ? 'bg-gradient-to-br from-[#FFF3C4] to-[#FFE4EE] border-[#F59E0B]'
          : id === 'title-princess'
          ? 'bg-[#F3E8FF] border-[#A855F7]'
          : 'bg-[#FFE4EE] border-[#FF5C8D]'
      }`}
    >
      {id === 'title-bunny' && (
        <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
          <ellipse cx="18" cy="14" rx="4.5" ry="11" transform="rotate(-12 18 14)" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.8" />
          <ellipse cx="30" cy="14" rx="4.5" ry="11" transform="rotate(12 30 14)" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.8" />
          <ellipse cx="24" cy="30" rx="13" ry="11" fill="#FFFDF9" stroke="#BE185D" strokeWidth="1.8" />
          <circle cx="19.5" cy="29" r="2" fill="#3B2335" />
          <circle cx="28.5" cy="29" r="2" fill="#3B2335" />
          <ellipse cx="24" cy="33" rx="2.2" ry="1.5" fill="#FACC15" />
        </svg>
      )}
      {id === 'title-princess' && (
        <Sparkles className="w-6 h-6 text-[#7E22CE]" />
      )}
      {id === 'title-queen' && (
        <Crown className="w-6 h-6 text-[#D97706] fill-[#FDE047]" />
      )}
    </div>
  );
};

export const StreakTitlesBar: React.FC<StreakTitlesBarProps> = ({
  progress,
  onEquipTitle,
  compact = false,
}) => {
  const days = buildCurrentWeekMonToSun(progress.studyDaysHistory);
  const badgeStates = evaluateTitleBadges(progress);
  const studiedToday = days.find((d) => d.isToday)?.active ?? false;

  return (
    <section className="bg-white/95 border border-[#F8C8DC] rounded-[28px] p-5 sm:p-6 shadow-[0_10px_28px_rgba(244,114,182,0.11)] space-y-5">
      {/* Row 1: Daily Study Streak Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#FCE4EE]">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFE4EE] to-[#FFF3C4] border-2 border-[#FF85B3] flex flex-col items-center justify-center shrink-0">
            <Flame className="w-6 h-6 text-[#FF5C8D] fill-[#FF85B3]" />
            <span className="text-[11px] font-extrabold text-[#BE185D] leading-none tabular-nums">
              {progress.studyStreak} ngày
            </span>
          </div>
          <div className="space-y-0.5">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2B1B27] leading-tight">
              Chuỗi ngày chăm chỉ của Công chúa Ánh Viên
            </h2>
            <p className="text-xs sm:text-sm text-[#5E4357] font-medium">
              {studiedToday
                ? `Hôm nay Ánh Viên đã học rồi! Duy trì ${progress.studyStreak} ngày liên tiếp · Kỷ lục ${progress.longestStreak} ngày.`
                : progress.studyStreak > 0
                ? `Con đang có chuỗi ${progress.studyStreak} ngày! Làm 1 vòng Toán hôm nay để thắp tim hồng nhé!`
                : 'Hoàn thành 1 vòng Toán bất kỳ hôm nay để bắt đầu chuỗi ngày chăm chỉ đầu tiên cùng Melody!'}
            </p>
          </div>
        </div>

        {/* 7-Day Visual Heart Calendar (Thứ 2 → Chủ nhật) */}
        <div
          className="flex items-center justify-between sm:justify-end gap-2 sm:gap-2.5"
          aria-label="Lịch chăm chỉ từ Thứ 2 đến Chủ nhật"
        >
          {days.map((day) => (
            <div key={day.key} className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border-2 transition-all ${
                  day.active
                    ? 'bg-[#FF5C8D] border-[#E11D74] text-white shadow-[0_4px_10px_rgba(255,92,141,0.28)]'
                    : day.isToday
                    ? 'bg-[#FFF3C4] border-dashed border-[#F59E0B] text-[#D97706]'
                    : 'bg-[#FFF5F8] border-[#F8C8DC] text-[#D9B4C6]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${day.active ? 'fill-white text-white' : ''}`}
                />
              </div>
              <span
                className={`text-[11px] font-bold ${
                  day.isToday ? 'text-[#BE185D]' : 'text-[#8E6A82]'
                }`}
              >
                {day.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: 3 Title Badges */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-extrabold text-[#2B1B27]">
            3 Huy hiệu Danh hiệu Vương Quốc Kẹo Ngọt
          </h3>
          <span className="text-xs font-semibold text-[#6E4E66] tabular-nums">
            Đã đạt{' '}
            {
              TITLE_BADGES.filter((b) => badgeStates[b.id].unlocked).length
            }
            /{TITLE_BADGES.length} danh hiệu
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {TITLE_BADGES.map((badge) => {
            const state = badgeStates[badge.id];
            const isEquipped = progress.equippedTitleId === badge.id;

            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-3.5 sm:p-4 border-2 flex flex-col justify-between gap-3 transition-colors ${
                  isEquipped
                    ? 'bg-[#FFF8DC]/85 border-[#F59E0B]'
                    : state.unlocked
                    ? 'bg-[#FFF9FB] border-[#F8C6DA]'
                    : 'bg-[#FFF5F8]/60 border-[#F3DCE7]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <TitleMedallion id={badge.id} unlocked={state.unlocked} />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="text-sm sm:text-[15px] font-extrabold text-[#2B1B27] leading-snug">
                      {badge.name}
                    </div>
                    <p className="text-xs text-[#6E4E66] leading-relaxed">
                      {badge.requirementText}
                    </p>
                  </div>
                </div>

                {state.unlocked ? (
                  onEquipTitle && !compact ? (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onEquipTitle(isEquipped ? null : badge.id);
                      }}
                      className={`w-full min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        isEquipped
                          ? 'bg-[#FF5C8D] text-white'
                          : 'bg-white border border-[#F8C6DA] text-[#BE185D] hover:bg-[#FFE4EE]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {isEquipped ? 'Đang đeo danh hiệu' : 'Đeo danh hiệu này'}
                    </button>
                  ) : (
                    <div className="text-xs font-extrabold text-[#047857] flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {isEquipped ? 'Đang đeo danh hiệu' : 'Đã mở khóa danh hiệu'}
                    </div>
                  )
                ) : (
                  <div className="space-y-1.5">
                    <div className="w-full h-2 rounded-full bg-[#FCE4EE] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#FF85B3] to-[#FF5C8D] transition-all duration-300"
                        style={{ width: `${state.percent}%` }}
                      />
                    </div>
                    <div className="text-[11px] font-bold text-[#8E6A82] tabular-nums">
                      Tiến độ: {state.progressLabel}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
