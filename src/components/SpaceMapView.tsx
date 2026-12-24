import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Crown,
  Heart,
  Play,
  Star,
} from 'lucide-react';
import { ButChiProgress, PlanetConfig } from '../types';
import {
  HERO_BANNER_IMAGE,
  TERM_1_PLANETS,
  TERM_2_PLANETS,
} from '../data/curriculum';
import { TITLE_BADGES } from '../data/rewards';
import { PinkRibbonBow } from './PinkRibbonBow';
import { StreakTitlesBar } from './StreakTitlesBar';
import { soundEngine } from '../utils/sound';

interface SpaceMapViewProps {
  progress: ButChiProgress;
  onStartPlanet: (planet: PlanetConfig, openFlashcards: boolean) => void;
  onOpenExam: () => void;
}

const CASTLE_BADGE_SYMBOLS: Record<string, string> = {
  'planet-1': '+',
  'planet-2': '−',
  'planet-3': 'kg',
  'planet-4': '★',
  'planet-5': '△',
  'planet-6': '🕒',
};

export const SpaceMapView: React.FC<SpaceMapViewProps> = ({
  progress,
  onStartPlanet,
  onOpenExam,
}) => {
  const [showTerm2, setShowTerm2] = useState(false);

  const completedTerm1Count = TERM_1_PLANETS.filter(
    (p) => (progress.planetStats[p.id]?.stars ?? 0) >= 1
  ).length;

  // Suggest next castle Ánh Viên hasn't earned 3 stars on yet
  const recommendedPlanet =
    TERM_1_PLANETS.find((p) => (progress.planetStats[p.id]?.stars ?? 0) < 3) ??
    TERM_1_PLANETS[0];

  const equippedTitle = progress.equippedTitleId
    ? TITLE_BADGES.find((b) => b.id === progress.equippedTitleId)
    : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-8 sm:space-y-10">
      {/* HERO SECTION: Clean white card on left + Princess Melody floating on right */}
      <section className="bg-white/95 border border-[#F8C8DC] rounded-[30px] overflow-hidden shadow-[0_14px_36px_rgba(244,114,182,0.14)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Greeting & Primary CTA */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <p className="text-sm font-bold text-[#BE185D] inline-flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-[#FF85B3] text-[#FF5C8D]" />
                {equippedTitle
                  ? `Danh hiệu: ${equippedTitle.name} · Toán Lớp 2 · Vương Quốc Kẹo Ngọt`
                  : 'Toán Lớp 2 · Kết nối tri thức · Vương Quốc Kẹo Ngọt'}
              </p>
              <h1 className="font-display text-2xl sm:text-[34px] leading-tight font-extrabold text-[#2B1B27]">
                Chào Công chúa Ánh Viên! Cùng Melody học Toán lớp 2 nhé!
              </h1>
              <p className="text-[15px] sm:text-base text-[#5E4357] leading-relaxed max-w-xl">
                Mỗi Lâu đài chinh phục được sẽ tặng Công chúa Ánh Viên thật nhiều sao vàng lấp lánh, mở hộp quà nơ hồng và làm mới câu hỏi mỗi lần con luyện lại.
              </p>
            </div>

            {/* Warm Melody Greeting Speech Card */}
            <div className="bg-[#FFF5F8] border border-[#F8C6DA] rounded-2xl px-4 py-3.5 text-sm sm:text-[15px] text-[#3B2335] font-semibold leading-relaxed">
              {completedTerm1Count === 0
                ? '“Chào Công chúa Ánh Viên! Hôm nay mình ghé Lâu đài 1 hoặc lật thẻ Mẹo nhanh cùng Melody nha!”'
                : `“Tuyệt vời quá Công chúa Ánh Viên ơi! Con đã chinh phục ${completedTerm1Count}/6 Lâu đài Học kì 1 và gom được ${progress.totalStars} ngôi sao lấp lánh rồi đó!”`}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onStartPlanet(recommendedPlanet, false);
                }}
                className="min-h-[52px] px-6 py-3 rounded-2xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-extrabold text-base shadow-[0_6px_16px_rgba(255,92,141,0.34)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Crown className="w-5 h-5" />
                Vào {recommendedPlanet.shortName}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenExam();
                }}
                className="min-h-[52px] px-5 py-3 rounded-2xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#B03A5B] font-extrabold text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <ClipboardCheck className="w-5 h-5 text-[#B45309]" />
                Làm Đề Thi Thử HK1
              </button>
            </div>
          </div>

          {/* Right Stage: Full transparent Princess Melody floating on pastel pink cloud glow */}
          <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[290px] lg:min-h-[340px] flex items-center justify-center p-5 bg-gradient-to-br from-[#FFE4EE]/80 via-[#FFF5F8] to-[#FFF3C4]/55 border-t lg:border-t-0 lg:border-l border-[#FCE4EE] overflow-hidden">
            <div
              className="absolute w-64 h-64 rounded-full bg-white/75 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <img
              src={HERO_BANNER_IMAGE}
              alt="Công chúa Melody – Vương Quốc Kẹo Ngọt của Công chúa Ánh Viên"
              className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 object-contain animate-mascot-float drop-shadow-[0_14px_22px_rgba(236,72,153,0.22)] select-none"
            />
          </div>
        </div>
      </section>

      {/* DAILY STUDY STREAK & 3 TITLE BADGES */}
      <StreakTitlesBar progress={progress} compact />

      {/* TERM 1 MAIN JOURNEY: 6 CANDY CASTLES WITH CORNER PINK RIBBON BOWS */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-[#BE185D]">
              Bản đồ Vương Quốc Kẹo Ngọt · Đã mở sẵn toàn bộ
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
              6 Lâu Đài Trọng Tâm Học Kì 1
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#6E4E66] tabular-nums">
            Tiến độ: {completedTerm1Count}/6 lâu đài · {progress.totalStars} sao
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
          {TERM_1_PLANETS.map((planet) => {
            const stat = progress.planetStats[planet.id];
            const stars = stat?.stars ?? 0;
            const accuracy =
              stat && stat.attempted > 0
                ? Math.round((stat.correct / stat.attempted) * 100)
                : null;
            const badgeSym = CASTLE_BADGE_SYMBOLS[planet.id] ?? String(planet.order);

            return (
              <article
                key={planet.id}
                className="relative bg-white/95 border-2 border-[#F8C8DC] hover:border-[#FF85B3] rounded-[26px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(244,114,182,0.11)] flex flex-col justify-between gap-5 transition-all"
              >
                {/* Signature top-right Pink Ribbon Bow matching screenshot */}
                <PinkRibbonBow className="w-9 h-8 absolute -top-3 -right-2" />

                <div className="space-y-3.5">
                  {/* Circular Pastel Icon Badge + Castle Title & Stars */}
                  <div className="flex items-center gap-3.5 pr-4">
                    <div className="w-14 h-14 shrink-0 rounded-full bg-[#FFF0F5] border-2 border-[#F8C6DA] flex items-center justify-center text-2xl font-extrabold text-[#FF5C8D] shadow-inner">
                      {badgeSym}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-sm font-bold text-[#7A5670]">
                        Lâu đài {planet.order}
                      </p>
                      <h3 className="text-[19px] font-extrabold text-[#2B1B27] leading-snug">
                        {planet.shortName}
                      </h3>
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#5E4357] tabular-nums">
                          <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                          {stars}/3 sao
                        </span>
                        {accuracy !== null && (
                          <span className="text-sm font-semibold text-[#BE185D] tabular-nums">
                            · Đúng {accuracy}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Subtitle & Skills */}
                  <p className="text-[15px] sm:text-base font-medium text-[#4A2F43] leading-relaxed">
                    {planet.subtitle}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#66465D] leading-relaxed">
                    {planet.skills.join(' · ')}
                  </p>
                </div>

                {/* Action buttons matching screenshot palette */}
                <div className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-[#FCE4EE]">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, true);
                    }}
                    className="min-h-[46px] px-3 py-2 rounded-xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#F5CBA7] text-[#B03A5B] font-bold text-[15px] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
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
                    className="min-h-[46px] px-3 py-2 rounded-xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-bold text-[15px] shadow-[0_4px_10px_rgba(255,92,141,0.28)] inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Luyện tập
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* LÂU ĐÀI ĐẶC BIỆT: ĐỀ THI THỬ HỌC KÌ 1 */}
        <div className="relative bg-[#FFF8DC] border-2 border-[#F5CBA7] rounded-[28px] p-6 sm:p-7 shadow-[0_8px_24px_rgba(245,158,11,0.12)] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <PinkRibbonBow className="w-10 h-9 absolute -top-3.5 -right-2" />
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#92400E]">
              Lâu Đài Hoàng Gia · Tổng hợp ngẫu nhiên đủ 6 chủ đề Học kì 1
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#2B1B27]">
              Đề Thi Thử Học Kì 1 Toán 2 (Bấm giờ & Chấm điểm chi tiết)
            </h3>
            <p className="text-sm sm:text-[15px] text-[#5C3D2E] leading-relaxed">
              Chọn bộ 10 câu (15 phút) hoặc 15 câu (25 phút) trộn đều các dạng bài trọng tâm. Đạt từ 7 điểm trở lên để mở khóa Công Chúa Melody Vương Miện!
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenExam();
            }}
            className="w-full md:w-auto min-h-[54px] px-7 py-3 rounded-2xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-extrabold text-base shadow-[0_6px_16px_rgba(255,92,141,0.34)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <ClipboardCheck className="w-5 h-5" />
            Vào Thi Thử Ngay
          </button>
        </div>
      </section>

      {/* VƯƠNG QUỐC KẸO NGỌT HỌC KÌ 2 (MỞ RỘNG) */}
      <section className="bg-white/95 border border-[#DDD6FE] rounded-[28px] p-5 sm:p-6 shadow-sm space-y-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowTerm2((v) => !v);
          }}
          className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left"
          aria-expanded={showTerm2}
        >
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#7E22CE]">
              Khu Vườn Mở Rộng · Làm quen trước kiến thức Tập 2
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B1B27]">
              Vương Quốc Kẹo Ngọt Học Kì 2 (Bảng nhân chia 2, 5 · Số đến 1 000 · Biểu đồ)
            </h2>
          </div>
          <span className="min-w-[44px] min-h-[44px] rounded-xl bg-[#F3E8FF] border border-[#DDD6FE] flex items-center justify-center text-[#6B21A8] shrink-0">
            {showTerm2 ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </span>
        </button>

        {showTerm2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[#F3E8FF] animate-pop">
            {TERM_2_PLANETS.map((planet) => (
              <div
                key={planet.id}
                className="relative bg-[#FAF5FF] border border-[#E9D5FF] rounded-2xl p-4 flex flex-col justify-between gap-4"
              >
                <PinkRibbonBow className="w-7 h-6 absolute -top-2 -right-1.5" />
                <div>
                  <div className="text-sm font-bold text-[#7E22CE] mb-1">
                    Học kì 2 · Mở rộng
                  </div>
                  <h3 className="text-[17px] font-extrabold text-[#2B1B27] leading-snug">
                    {planet.name}
                  </h3>
                  <p className="text-sm text-[#5A3D53] mt-1.5 leading-relaxed">
                    {planet.subtitle}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, true);
                    }}
                    className="flex-1 min-h-[44px] px-2.5 py-2 rounded-xl bg-white border border-[#E9D5FF] text-sm font-bold text-[#581C87] hover:bg-[#F3E8FF] transition-colors whitespace-nowrap"
                  >
                    Xem mẹo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, false);
                    }}
                    className="flex-1 min-h-[44px] px-2.5 py-2 rounded-xl bg-[#7E22CE] hover:bg-[#6B21A8] text-white text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    Thử 5 câu
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
