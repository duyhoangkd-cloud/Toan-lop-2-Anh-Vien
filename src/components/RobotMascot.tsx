import React from 'react';
import { RobotMood, RobotOutfitId } from '../types';
import { useEquippedOutfit } from '../context/OutfitContext';
import { usePersonalization } from '../context/PersonalizationContext';
import { CompanionAvatar } from './CompanionAvatar';

export const MELODY_ART_PATH = '/assets/aistudio/melody_824056eb.png';

interface RobotMascotProps {
  mood?: RobotMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  /** 'row' (default): avatar left + speech bubble right; 'column': speech bubble above + large mascot below */
  layout?: 'row' | 'column';
  className?: string;
  /** Preview a specific outfit aura */
  outfitOverride?: RobotOutfitId;
  messageClassName?: string;
  haloClassName?: string;
}

const OUTFIT_AURA: Record<
  RobotOutfitId,
  { ring: string; bg: string; badge?: string }
> = {
  classic: {
    ring: 'border-[#F9C6D9]',
    bg: 'bg-[#FFF5F8]',
  },
  'dino-hood': {
    ring: 'border-[#FB7185] ring-2 ring-[#FFE4EE]',
    bg: 'bg-[#FFF0F5]',
    badge: '🍓',
  },
  'star-cape': {
    ring: 'border-[#FF85B3] ring-2 ring-[#FDE68A]/70',
    bg: 'bg-gradient-to-br from-[#FFE4EE] to-[#FFF3C4]/60',
    badge: '🎀',
  },
  'explorer-hat': {
    ring: 'border-[#C084FC] ring-2 ring-[#F3E8FF]',
    bg: 'bg-[#FAF5FF]',
    badge: '🌸',
  },
  'royal-crown': {
    ring: 'border-[#F59E0B] ring-2 ring-[#FEF08A]',
    bg: 'bg-gradient-to-br from-[#FFF3C4]/70 to-[#FFE4EE]/70',
    badge: '👑',
  },
  'galaxy-wizard': {
    ring: 'border-[#A855F7] ring-2 ring-[#FF85B3]/60',
    bg: 'bg-gradient-to-br from-[#F3E8FF] via-[#FFF9FB] to-[#FFE4EE]',
    badge: '✨',
  },
};

export const RobotMascot: React.FC<RobotMascotProps> = ({
  mood = 'happy',
  message,
  size = 'md',
  layout = 'row',
  className = '',
  outfitOverride,
  messageClassName = '',
  haloClassName = '',
}) => {
  const equippedOutfit = useEquippedOutfit();
  const { profile, themeConfig, t } = usePersonalization();
  const outfit = outfitOverride ?? equippedOutfit;
  const aura = OUTFIT_AURA[outfit] ?? OUTFIT_AURA.classic;

  const personalizedMessage = message ? t(message) : undefined;

  const sizeClass =
    size === 'sm'
      ? 'w-14 h-14 sm:w-16 sm:h-16 shrink-0'
      : size === 'lg'
      ? 'w-24 h-24 sm:w-28 sm:h-28 shrink-0'
      : size === 'hero'
      ? 'w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 shrink-0'
      : 'w-20 h-20 sm:w-24 sm:h-24 shrink-0';

  const animClass =
    mood === 'celebrate'
      ? 'animate-mascot-celebrate'
      : mood === 'sleepy'
      ? ''
      : 'animate-mascot-float';

  const bubbleBorderClass =
    profile.theme === 'boy'
      ? 'border-[#BAE6FD]'
      : profile.theme === 'forest'
      ? 'border-[#A7F3D0]'
      : 'border-[#F9C6D9]';

  const glowBgClass =
    profile.theme === 'boy'
      ? 'from-[#BAE6FD]/90 via-[#CCFBF1]/60 to-transparent'
      : profile.theme === 'forest'
      ? 'from-[#BBF7D0]/90 via-[#FEF3C4]/60 to-transparent'
      : 'from-[#FFE4EE]/90 via-[#FFF3C4]/50 to-transparent';

  const rowFrameClass =
    profile.theme === 'boy'
      ? 'bg-[#F0F9FF] border-[#BAE6FD]'
      : profile.theme === 'forest'
      ? 'bg-[#ECFDF5] border-[#A7F3D0]'
      : `${aura.bg} ${aura.ring}`;

  if (layout === 'column') {
    return (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        {personalizedMessage && (
          <div
            className={`relative w-full bg-white/95 border-2 ${bubbleBorderClass} rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#3B2335] font-semibold shadow-sm text-center ${messageClassName}`}
          >
            <p className="relative z-10">{personalizedMessage}</p>
            <span
              className={`absolute left-1/2 -bottom-2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-r-2 border-b-2 ${bubbleBorderClass} rotate-45`}
              aria-hidden="true"
            />
          </div>
        )}

        <div
          className={`${sizeClass} ${animClass} relative select-none flex items-center justify-center ${haloClassName}`}
        >
          <div
            className={`absolute inset-4 rounded-full bg-gradient-to-b ${glowBgClass} blur-xl pointer-events-none`}
            aria-hidden="true"
          />
          <CompanionAvatar
            alt={`${themeConfig.companionName} đồng hành học tập`}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(15,23,42,0.14)]"
          />
          {profile.theme === 'girl' && aura.badge && (
            <span
              className="absolute top-2 right-2 z-20 w-8 h-8 rounded-full bg-white/95 border border-[#F9C6D9] shadow-sm flex items-center justify-center text-base"
              aria-hidden="true"
            >
              {aura.badge}
            </span>
          )}
          {mood === 'sleepy' && (
            <span className="absolute top-3 left-3 z-20 text-sm font-extrabold text-[#9333EA] bg-[#F3E8FF] border border-[#DDD6FE] px-2 py-0.5 rounded-full">
              Zzz
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      <div
        className={`${sizeClass} ${animClass} relative select-none rounded-2xl border p-1 flex items-center justify-center ${rowFrameClass} ${haloClassName}`}
      >
        <CompanionAvatar
          alt={themeConfig.companionName}
          className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(15,23,42,0.12)]"
        />
        {profile.theme === 'girl' && aura.badge && (
          <span
            className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white border border-[#F9C6D9] shadow-xs flex items-center justify-center text-xs"
            aria-hidden="true"
          >
            {aura.badge}
          </span>
        )}
      </div>

      {personalizedMessage && (
        <div
          className={`relative bg-white/95 border ${bubbleBorderClass} rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#3B2335] font-medium shadow-xs max-w-xl ${messageClassName}`}
        >
          <span
            className={`hidden sm:block absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-l border-b ${bubbleBorderClass} rotate-45`}
            aria-hidden="true"
          />
          <p className="relative z-10">{personalizedMessage}</p>
        </div>
      )}
    </div>
  );
};
