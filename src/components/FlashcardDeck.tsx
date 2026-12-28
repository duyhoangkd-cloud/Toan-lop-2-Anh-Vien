import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Crown, Film, Heart, RotateCw } from 'lucide-react';
import { PlanetConfig } from '../types';
import { getPlanetDemoPresets } from '../engine/walkthroughBuilder';
import { soundEngine } from '../utils/sound';
import { RobotMascot } from './RobotMascot';
import { RobotDemoModal } from './RobotDemoModal';
import { usePersonalization } from '../context/PersonalizationContext';

interface FlashcardDeckProps {
  planet: PlanetConfig;
  onStartPractice: () => void;
  onBack: () => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  planet,
  onStartPractice,
  onBack,
}) => {
  const { titledChildName, themeConfig } = usePersonalization();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoPresetIdx, setDemoPresetIdx] = useState(0);

  const cards = planet.flashcards;
  const current = cards[index];
  const demoPresets = useMemo(
    () => getPlanetDemoPresets(planet.id),
    [planet.id]
  );
  const activePreset = demoPresets[demoPresetIdx] ?? demoPresets[0];

  const handleFlip = () => {
    soundEngine.playFlip();
    setFlipped((f) => !f);
  };

  const handleSelectCard = (nextIdx: number) => {
    soundEngine.playClick();
    setFlipped(false);
    setIndex(nextIdx);
  };

  const handleNext = () => {
    if (index < cards.length - 1) {
      handleSelectCard(index + 1);
    } else {
      soundEngine.playClick();
      onStartPractice();
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-5 sm:py-8 space-y-5 animate-pop">
      {/* Top breadcrumb / return bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="min-h-[44px] px-3 py-2 inline-flex items-center gap-2 text-sm font-bold text-[#6E4E66] hover:text-[#3B2335] rounded-xl hover:bg-[#FFE4EE]/70 transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          Về Vương quốc
        </button>
        <div className="text-xs sm:text-sm font-bold text-[#BE185D] tabular-nums">
          Sổ Tay Mẹo Nhanh · Thẻ {index + 1}/{cards.length}
        </div>
      </div>

      {/* Heading */}
      <div>
        <p className={`text-sm font-bold ${themeConfig.accentText}`}>{planet.name}</p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3B2335] mt-0.5">
          Bí kíp siêu ngắn cùng {themeConfig.companionName}
        </h2>
      </div>

      {/* Mascot guide */}
      <RobotMascot
        mood={flipped ? 'celebrate' : 'happy'}
        size="sm"
        message={
          flipped
            ? 'Tuyệt vời Công chúa Ánh Viên! Nhớ kỹ mẹo này nhé, lát nữa vào Lâu đài làm bài sẽ siêu nhanh luôn!'
            : 'Công chúa Ánh Viên chạm vào thẻ bên dưới để lật xem bí kíp tính nhanh từ Melody nha!'
        }
      />

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <button
          type="button"
          onClick={handleFlip}
          className="w-full text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF85B3]/50 rounded-3xl block"
          aria-label="Chạm để lật thẻ ghi nhớ"
        >
          <div
            className={`grid w-full transition-transform duration-500 transform-style-3d ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front face */}
            <div className="col-start-1 row-start-1 min-h-[250px] sm:min-h-[270px] backface-hidden bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-5 sm:p-7 shadow-sm flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#BE185D] mb-2">
                  Mặt trước · Câu hỏi gợi mở {index + 1}/{cards.length}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#3B2335] leading-snug mb-2.5">
                  {current.frontTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#4A2545] leading-relaxed">
                  {current.frontPrompt}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#FFE4EE] text-xs sm:text-sm font-bold text-[#E11D74]">
                <span>Chạm vào thẻ để lật xem mẹo</span>
                <RotateCw className="w-4 h-4 shrink-0" />
              </div>
            </div>

            {/* Back face */}
            <div className="col-start-1 row-start-1 min-h-[250px] sm:min-h-[270px] backface-hidden rotate-y-180 bg-[#FFF3C4]/85 border border-[#FCD34D] rounded-3xl p-5 sm:p-7 shadow-sm flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#92400E]">
                  Mặt sau · Bí kíp cho {titledChildName}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#BE185D] leading-snug">
                  {current.backTitle}
                </h3>
                <p className="text-[13.5px] sm:text-[15px] text-[#3B2335] leading-relaxed">
                  {current.backTip}
                </p>
                <div className="pt-2 border-t border-[#FDE047]">
                  <p className="text-xs font-bold text-[#92400E] mb-0.5">
                    Ví dụ nhanh
                  </p>
                  <p className="text-[13px] sm:text-sm font-semibold text-[#3B2335] leading-snug break-words">
                    {current.example}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#FDE047]/80 text-xs font-bold text-[#92400E]">
                <span>Chạm lại để xem mặt trước</span>
                <RotateCw className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Card step indicators */}
      <div className="flex items-center justify-center gap-2">
        {cards.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleSelectCard(i)}
            className={`min-h-[40px] px-3.5 rounded-xl text-sm font-bold transition-colors tabular-nums ${
              i === index
                ? 'bg-[#E11D74] text-white'
                : 'bg-[#FFF9FB] text-[#6E4E66] border border-[#F9C6D9] hover:text-[#3B2335]'
            }`}
          >
            Thẻ {i + 1}
          </button>
        ))}
      </div>

      {/* Interactive animated Melody Demo CTA */}
      {activePreset && (
        <div className="bg-[#F3E8FF]/85 border border-[#DDD6FE] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-[#7E22CE]">
              Hoạt hình minh họa trực quan · {planet.shortName}
            </div>
            <p className="text-sm font-bold text-[#3B2335]">
              {demoPresets.length > 1
                ? `${demoPresets.length} bài giải mẫu động: ${demoPresets.map((d) => d.label).join(' & ')}`
                : activePreset.label}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setDemoPresetIdx(0);
              setDemoOpen(true);
            }}
            className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 rounded-xl bg-[#7E22CE] hover:bg-[#6B21A8] text-white font-bold text-sm shadow-xs active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Film className="w-4 h-4 shrink-0" />
            Xem hướng dẫn giải mẫu
          </button>
        </div>
      )}

      {/* Bottom primary actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onStartPractice();
          }}
          className="min-h-[52px] px-5 py-3 rounded-2xl bg-[#FFF9FB] border border-[#F9C6D9] text-[#3B2335] font-bold text-sm sm:text-base hover:bg-[#FFE4EE]/60 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Heart className="w-4 h-4 text-[#E11D74] fill-[#FF85B3]" />
          Vào luyện tập ngay
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="min-h-[52px] px-6 py-3 rounded-2xl bg-[#E11D74] hover:bg-[#BE185D] text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
        >
          {index < cards.length - 1 ? (
            <>
              Xem thẻ tiếp theo
              <ArrowRight className="w-5 h-5" />
            </>
          ) : (
            <>
              Bắt đầu khám phá Lâu đài
              <Crown className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      {/* Animated Melody Demo Modal */}
      <RobotDemoModal
        open={demoOpen}
        spec={activePreset?.spec ?? null}
        title={`${planet.shortName} · ${activePreset?.label ?? ''}`}
        presets={demoPresets}
        activePresetIndex={demoPresetIdx}
        onSelectPreset={setDemoPresetIdx}
        onClose={() => setDemoOpen(false)}
      />
    </div>
  );
};
