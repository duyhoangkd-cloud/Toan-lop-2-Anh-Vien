import React from 'react';
import { AppThemeId, usePersonalization } from '../context/PersonalizationContext';
import { HERO_BANNER_IMAGE } from '../data/curriculum';

interface CompanionAvatarProps {
  themeOverride?: AppThemeId;
  className?: string;
  alt?: string;
}

/**
 * Renders the friendly study companion matching the active theme:
 * - girl: Princess Melody (melody_824056eb.png)
 * - boy: Sky-blue & mint Superhero Astronaut buddy (inline SVG)
 * - forest: Sunny green Forest Explorer Bear buddy (inline SVG)
 */
export const CompanionAvatar: React.FC<CompanionAvatarProps> = ({
  themeOverride,
  className = 'w-full h-full object-contain select-none',
  alt,
}) => {
  const { profile, themeConfig } = usePersonalization();
  const activeTheme = themeOverride ?? profile.theme;

  if (activeTheme === 'girl') {
    return (
      <img
        src={HERO_BANNER_IMAGE}
        alt={alt ?? `${themeConfig.companionName} đồng hành học tập`}
        referrerPolicy="no-referrer"
        className={className}
      />
    );
  }

  if (activeTheme === 'boy') {
    return (
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={alt ?? 'Phi hành gia Bút Chì đồng hành học tập'}
        className={className}
      >
        {/* Soft sky aura */}
        <circle cx="80" cy="84" r="64" fill="#E0F2FE" />
        <circle cx="80" cy="84" r="54" fill="#BAE6FD" opacity="0.55" />

        {/* Mini rocket wings behind shoulders */}
        <path d="M36 112 L24 126 L44 128 Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="3" strokeLinejoin="round" />
        <path d="M124 112 L136 126 L116 128 Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="3" strokeLinejoin="round" />

        {/* Space suit torso */}
        <path
          d="M44 114 C44 98 58 92 80 92 C102 92 116 98 116 114 L118 140 C118 144 114 148 110 148 L50 148 C46 148 42 144 42 140 Z"
          fill="#FFFFFF"
          stroke="#0284C7"
          strokeWidth="4"
        />
        {/* Blue superhero chest belt + star shield */}
        <rect x="46" y="122" width="68" height="10" rx="5" fill="#0EA5E9" />
        <circle cx="80" cy="112" r="12" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2.5" />
        <path
          d="M80 103 L82.6 108.5 L88.6 109.2 L84.2 113.3 L85.3 119.2 L80 116.3 L74.7 119.2 L75.8 113.3 L71.4 109.2 L77.4 108.5 Z"
          fill="#FDE047"
        />

        {/* Helmet antenna */}
        <line x1="80" y1="22" x2="80" y2="10" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="80" cy="10" r="6" fill="#FACC15" stroke="#0284C7" strokeWidth="2.5" />

        {/* Helmet outer dome */}
        <circle cx="80" cy="64" r="40" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4.5" />
        {/* Side ear pods */}
        <rect x="34" y="54" width="10" height="20" rx="5" fill="#14B8A6" stroke="#0284C7" strokeWidth="3" />
        <rect x="116" y="54" width="10" height="20" rx="5" fill="#14B8A6" stroke="#0284C7" strokeWidth="3" />

        {/* Visor window */}
        <rect x="48" y="38" width="64" height="48" rx="22" fill="#0F172A" />
        <rect x="52" y="42" width="56" height="40" rx="18" fill="#0369A1" />
        {/* Warm kid face inside helmet */}
        <ellipse cx="80" cy="64" rx="22" ry="18" fill="#FFE4C4" />
        {/* Cheerful dark hair fringe */}
        <path d="M58 58 C62 45 98 45 102 58 C95 52 86 50 80 54 C74 50 65 52 58 58 Z" fill="#1E293B" />
        {/* Bright eyes */}
        <circle cx="71" cy="63" r="3.4" fill="#1E293B" />
        <circle cx="89" cy="63" r="3.4" fill="#1E293B" />
        <circle cx="72.2" cy="61.8" r="1.1" fill="#FFFFFF" />
        <circle cx="90.2" cy="61.8" r="1.1" fill="#FFFFFF" />
        {/* Rosy cheeks & happy smile */}
        <ellipse cx="64.5" cy="68" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.55" />
        <ellipse cx="95.5" cy="68" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.55" />
        <path d="M74 71 Q80 77 86 71" stroke="#9A3412" strokeWidth="2.6" strokeLinecap="round" fill="none" />

        {/* Visor shine */}
        <path d="M56 49 Q63 44 71 46" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* Floating sparkle stars */}
        <path d="M26 36 L28 41 L33 43 L28 45 L26 50 L24 45 L19 43 L24 41 Z" fill="#FACC15" />
        <path d="M134 32 L135.5 36 L139.5 37.5 L135.5 39 L134 43 L132.5 39 L128.5 37.5 L132.5 36 Z" fill="#38BDF8" />
      </svg>
    );
  }

  // Forest Explorer Bear mascot
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt ?? 'Gấu Nhỏ Rừng Xanh đồng hành học tập'}
      className={className}
    >
      <circle cx="80" cy="84" r="64" fill="#DCFCE7" />
      <circle cx="80" cy="84" r="54" fill="#FEF3C7" opacity="0.65" />

      {/* Explorer body */}
      <path
        d="M46 114 C46 98 60 92 80 92 C100 92 114 98 114 114 L116 142 C116 146 112 148 108 148 L52 148 C48 148 44 146 44 142 Z"
        fill="#10B981"
        stroke="#047857"
        strokeWidth="4"
      />
      {/* Sunny yellow explorer scarf */}
      <path d="M54 96 Q80 110 106 96 L102 108 Q80 118 58 108 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
      <path d="M84 106 L96 124 L86 127 L78 109 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />

      {/* Bear ears */}
      <circle cx="50" cy="40" r="14" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
      <circle cx="50" cy="40" r="7" fill="#FDE68A" />
      <circle cx="110" cy="40" r="14" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
      <circle cx="110" cy="40" r="7" fill="#FDE68A" />

      {/* Bear head */}
      <circle cx="80" cy="66" r="34" fill="#F59E0B" stroke="#92400E" strokeWidth="4" />
      {/* Leaf explorer cap */}
      <path d="M50 50 C54 30 106 30 110 50 Z" fill="#059669" stroke="#065F46" strokeWidth="3.5" />
      <path d="M80 28 C86 14 100 14 98 26 C92 30 85 30 80 28 Z" fill="#34D399" stroke="#065F46" strokeWidth="2.5" />

      {/* Cream muzzle */}
      <ellipse cx="80" cy="76" rx="16" ry="12" fill="#FEF3C7" />
      <ellipse cx="80" cy="71" rx="5.5" ry="3.8" fill="#78350F" />
      <path d="M74 79 Q80 84 86 79" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Eyes & rosy cheeks */}
      <circle cx="67" cy="64" r="3.8" fill="#451A03" />
      <circle cx="93" cy="64" r="3.8" fill="#451A03" />
      <circle cx="68.3" cy="62.6" r="1.2" fill="#FFFFFF" />
      <circle cx="94.3" cy="62.6" r="1.2" fill="#FFFFFF" />
      <ellipse cx="59" cy="72" rx="4.2" ry="2.4" fill="#FB7185" opacity="0.5" />
      <ellipse cx="101" cy="72" rx="4.2" ry="2.4" fill="#FB7185" opacity="0.5" />

      {/* Nature sparkles */}
      <circle cx="28" cy="42" r="4" fill="#34D399" />
      <path d="M132 34 L134 39 L139 41 L134 43 L132 48 L130 43 L125 41 L130 39 Z" fill="#FBBF24" />
    </svg>
  );
};
