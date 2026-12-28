import React from 'react';
import { GachaStickerArtId, GachaStickerItem } from '../types';
import { usePersonalization } from '../context/PersonalizationContext';

interface GachaStickerArtProps {
  sticker: GachaStickerItem;
  collected?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

function renderStickerSvg(artId: GachaStickerArtId) {
  switch (artId) {
    case 'cake':
      return (
        <g>
          {/* Plate */}
          <ellipse cx="48" cy="76" rx="34" ry="8" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
          {/* Cake base */}
          <rect x="22" y="46" width="52" height="28" rx="6" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2.2" />
          {/* Pink frosting drips */}
          <path
            d="M22 48 Q28 58 35 50 Q42 60 48 50 Q55 60 62 50 Q69 58 74 48 L74 46 Q74 40 68 40 L28 40 Q22 40 22 46 Z"
            fill="#FF85B3"
            stroke="#DB2777"
            strokeWidth="2"
          />
          {/* Top strawberry */}
          <path d="M48 24 C40 24, 38 35, 48 41 C58 35, 56 24, 48 24 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="1.8" />
          <path d="M44 25 Q48 20 52 25" fill="#22C55E" stroke="#15803D" strokeWidth="1.4" />
          <circle cx="46" cy="31" r="1.1" fill="#FEF08A" />
          <circle cx="50" cy="34" r="1.1" fill="#FEF08A" />
          {/* Cream puffs */}
          <circle cx="31" cy="39" r="5" fill="#FFFFFF" stroke="#F472B6" strokeWidth="1.6" />
          <circle cx="65" cy="39" r="5" fill="#FFFFFF" stroke="#F472B6" strokeWidth="1.6" />
        </g>
      );

    case 'lollipop':
      return (
        <g>
          <rect x="45.5" y="54" width="5" height="30" rx="2.5" fill="#FFFDF9" stroke="#C084A5" strokeWidth="1.8" />
          <circle cx="48" cy="38" r="22" fill="#FFE4EE" stroke="#EC4899" strokeWidth="2.4" />
          <path d="M48 38 m-14 0 a14 14 0 1 1 28 0 a10 10 0 1 1 -20 0 a6 6 0 1 1 12 0" fill="none" stroke="#FF5C8D" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M48 38 m-18 -2 a18 18 0 0 1 32 -8" fill="none" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M35 50 a16 16 0 0 0 26 0" fill="none" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" />
          {/* Ribbon bow on stick */}
          <ellipse cx="42" cy="61" rx="5.5" ry="3.5" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.3" />
          <ellipse cx="54" cy="61" rx="5.5" ry="3.5" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.3" />
          <circle cx="48" cy="61" r="2.8" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
        </g>
      );

    case 'teddy':
      return (
        <g>
          {/* Ears */}
          <circle cx="29" cy="27" r="9.5" fill="#E6B89C" stroke="#9A5B3A" strokeWidth="2.2" />
          <circle cx="29" cy="27" r="4.5" fill="#FFD1DC" />
          <circle cx="67" cy="27" r="9.5" fill="#E6B89C" stroke="#9A5B3A" strokeWidth="2.2" />
          <circle cx="67" cy="27" r="4.5" fill="#FFD1DC" />
          {/* Body */}
          <ellipse cx="48" cy="68" rx="19" ry="15" fill="#E6B89C" stroke="#9A5B3A" strokeWidth="2.2" />
          <ellipse cx="48" cy="70" rx="11" ry="9" fill="#FFF3E0" />
          {/* Head */}
          <circle cx="48" cy="43" r="19" fill="#E6B89C" stroke="#9A5B3A" strokeWidth="2.2" />
          <ellipse cx="48" cy="48" rx="8.5" ry="6.5" fill="#FFF3E0" />
          {/* Eyes & nose */}
          <circle cx="40" cy="40" r="2.6" fill="#3B2335" />
          <circle cx="56" cy="40" r="2.6" fill="#3B2335" />
          <ellipse cx="48" cy="46" rx="3" ry="2.2" fill="#7C2D12" />
          <path d="M45 50 Q48 53 51 50" fill="none" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
          {/* Pink bow */}
          <ellipse cx="41" cy="59" rx="6" ry="3.8" fill="#FF5C8D" stroke="#BE185D" strokeWidth="1.4" />
          <ellipse cx="55" cy="59" rx="6" ry="3.8" fill="#FF5C8D" stroke="#BE185D" strokeWidth="1.4" />
          <circle cx="48" cy="59" r="3" fill="#FFE4EE" stroke="#BE185D" strokeWidth="1.3" />
        </g>
      );

    case 'macaron':
      return (
        <g>
          {/* Back Lavender Macaron */}
          <g transform="translate(-8, -6) rotate(-10 48 48)">
            <rect x="26" y="34" width="40" height="10" rx="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
            <rect x="28" y="44" width="36" height="6" rx="3" fill="#FFFDF9" stroke="#C4B5FD" strokeWidth="1.6" />
            <rect x="26" y="50" width="40" height="10" rx="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          </g>
          {/* Front Strawberry Macaron */}
          <g transform="translate(8, 10) rotate(6 48 48)">
            <rect x="26" y="38" width="44" height="12" rx="6" fill="#FF9EC2" stroke="#DB2777" strokeWidth="2.2" />
            <rect x="28" y="50" width="40" height="7" rx="3.5" fill="#FFF3C4" stroke="#F59E0B" strokeWidth="1.6" />
            <rect x="26" y="57" width="44" height="12" rx="6" fill="#FF9EC2" stroke="#DB2777" strokeWidth="2.2" />
            <path d="M36 42 L44 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          </g>
          <path d="M24 68 L26 73 L31 74 L27 77 L28 82 L24 79 L20 82 L21 77 L17 74 L22 73 Z" fill="#FACC15" />
        </g>
      );

    case 'cupcake':
      return (
        <g>
          {/* Wrapper */}
          <polygon points="30,52 66,52 60,78 36,78" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="40" y1="53" x2="42" y2="77" stroke="#F59E0B" strokeWidth="1.6" />
          <line x1="48" y1="53" x2="48" y2="77" stroke="#F59E0B" strokeWidth="1.6" />
          <line x1="56" y1="53" x2="54" y2="77" stroke="#F59E0B" strokeWidth="1.6" />
          {/* Swirl icing */}
          <ellipse cx="48" cy="48" rx="22" ry="11" fill="#FFB7D5" stroke="#DB2777" strokeWidth="2.2" />
          <ellipse cx="48" cy="39" rx="15" ry="9" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2" />
          {/* Golden Star topper */}
          <path d="M48 15 L51.5 23 L60 24 L53.5 29.5 L55.5 37.5 L48 33 L40.5 37.5 L42.5 29.5 L36 24 L44.5 23 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );

    case 'pinkcat':
      return (
        <g>
          {/* Ears */}
          <polygon points="28,44 26,20 44,32" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="68,44 70,20 52,32" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Head */}
          <ellipse cx="48" cy="52" rx="24" ry="20" fill="#FFE4EE" stroke="#BE185D" strokeWidth="2.3" />
          {/* Cute bow on ear */}
          <ellipse cx="62" cy="30" rx="6" ry="4" fill="#F43F8E" stroke="#9D174D" strokeWidth="1.5" />
          <ellipse cx="72" cy="32" rx="6" ry="4" fill="#F43F8E" stroke="#9D174D" strokeWidth="1.5" />
          <circle cx="67" cy="31" r="2.8" fill="#FEF08A" />
          {/* Eyes & whiskers */}
          <circle cx="39" cy="50" r="3" fill="#3B2335" />
          <circle cx="38" cy="49" r="1" fill="#FFFFFF" />
          <circle cx="57" cy="50" r="3" fill="#3B2335" />
          <circle cx="56" cy="49" r="1" fill="#FFFFFF" />
          <ellipse cx="33" cy="56" rx="4" ry="2.2" fill="#FF85B3" opacity="0.65" />
          <ellipse cx="63" cy="56" rx="4" ry="2.2" fill="#FF85B3" opacity="0.65" />
          <polygon points="46,55 50,55 48,58" fill="#FF5C8D" />
          <path d="M44 60 Q48 63 52 60" fill="none" stroke="#3B2335" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="53" x2="30" y2="54" stroke="#BE185D" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="21" y1="59" x2="30" y2="58" stroke="#BE185D" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="76" y1="53" x2="66" y2="54" stroke="#BE185D" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="75" y1="59" x2="66" y2="58" stroke="#BE185D" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );

    case 'bunnycloud':
      return (
        <g>
          {/* Fluffy Pink Cloud */}
          <g fill="#FFE4EE" stroke="#F472B6" strokeWidth="2">
            <circle cx="30" cy="68" r="12" />
            <circle cx="48" cy="65" r="14" />
            <circle cx="66" cy="68" r="12" />
            <rect x="26" y="65" width="44" height="14" rx="7" stroke="none" />
          </g>
          {/* Bunny ears */}
          <ellipse cx="40" cy="27" rx="5.5" ry="14" transform="rotate(-12 40 27)" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2" />
          <ellipse cx="56" cy="27" rx="5.5" ry="14" transform="rotate(12 56 27)" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2" />
          <ellipse cx="40" cy="28" rx="2.5" ry="8" transform="rotate(-12 40 28)" fill="#FFB7D5" />
          <ellipse cx="56" cy="28" rx="2.5" ry="8" transform="rotate(12 56 28)" fill="#FFB7D5" />
          {/* Bunny face */}
          <ellipse cx="48" cy="48" rx="17" ry="14" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2.2" />
          <circle cx="42" cy="47" r="2.4" fill="#3B2335" />
          <circle cx="54" cy="47" r="2.4" fill="#3B2335" />
          <circle cx="48" cy="51" r="2" fill="#FF85B3" />
          <path d="M45 54 Q48 57 51 54" fill="none" stroke="#3B2335" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );

    case 'starwand':
      return (
        <g>
          {/* Wand handle */}
          <line x1="22" y1="78" x2="54" y2="46" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <line x1="22" y1="78" x2="54" y2="46" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
          {/* Ribbons */}
          <path d="M46 54 Q34 58 28 68" fill="none" stroke="#FF5C8D" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M48 56 Q56 66 52 76" fill="none" stroke="#A855F7" strokeWidth="3.5" strokeLinecap="round" />
          {/* Glowing star tip */}
          <path d="M60 16 L65 29 L79 30 L68 39 L72 52 L60 44 L48 52 L52 39 L41 30 L55 29 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M60 25 L63 32 L70 33 L64.5 37.5 L66 44 L60 40 L54 44 L55.5 37.5 L50 33 L57 32 Z" fill="#FF85B3" />
          {/* Sparkles */}
          <circle cx="28" cy="30" r="3" fill="#F472B6" />
          <circle cx="76" cy="64" r="2.5" fill="#FACC15" />
        </g>
      );

    case 'teaset':
      return (
        <g>
          {/* Spout & handle */}
          <path d="M26 52 Q16 48 18 38" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M66 44 C78 42, 78 62, 65 60" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
          {/* Teapot body */}
          <ellipse cx="47" cy="54" rx="22" ry="18" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2.4" />
          {/* Lid */}
          <ellipse cx="47" cy="37" rx="13" ry="5" fill="#FF85B3" stroke="#DB2777" strokeWidth="2" />
          <circle cx="47" cy="30" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
          {/* Heart motif on teapot */}
          <path d="M47 50 C47 46, 40 46, 40 51 C40 56, 47 60, 47 63 C47 60, 54 56, 54 51 C54 46, 47 46, 47 50 Z" fill="#FF5C8D" />
        </g>
      );

    case 'unicorn':
      return (
        <g>
          {/* Radiant golden halo */}
          <circle cx="48" cy="48" r="34" fill="#FEF9C3" opacity="0.7" />
          {/* Rainbow mane */}
          <path d="M56 32 Q74 34 72 52" fill="none" stroke="#FF5C8D" strokeWidth="6" strokeLinecap="round" />
          <path d="M58 40 Q74 44 70 60" fill="none" stroke="#FACC15" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M57 48 Q72 54 66 68" fill="none" stroke="#A78BFA" strokeWidth="5.5" strokeLinecap="round" />
          {/* Unicorn Neck & Head */}
          <path d="M36 76 L38 48 C38 34, 58 32, 62 46 L58 76 Z" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="38" cy="50" rx="16" ry="12" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.3" />
          {/* Golden Horn */}
          <polygon points="36,38 25,14 45,34" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          {/* Cute ear */}
          <polygon points="48,36 55,22 58,38" fill="#FFE4EE" stroke="#A855F7" strokeWidth="2" strokeLinejoin="round" />
          {/* Eye & rosy cheek */}
          <circle cx="38" cy="48" r="2.8" fill="#3B2335" />
          <circle cx="37" cy="47" r="1" fill="#FFFFFF" />
          <ellipse cx="32" cy="54" rx="4" ry="2.2" fill="#FF85B3" opacity="0.7" />
          {/* Sparkles */}
          <path d="M74 22 L76 27 L81 28 L77 31 L78 36 L74 33 L70 36 L71 31 L67 28 L72 27 Z" fill="#F59E0B" />
        </g>
      );

    case 'castle':
      return (
        <g>
          {/* Radiant golden halo */}
          <circle cx="48" cy="48" r="35" fill="#FFE4EE" opacity="0.7" />
          {/* Side towers */}
          <rect x="20" y="46" width="14" height="32" rx="2" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" />
          <polygon points="17,46 27,28 37,46" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
          <rect x="62" y="46" width="14" height="32" rx="2" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" />
          <polygon points="59,46 69,28 79,46" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
          {/* Central Spire */}
          <rect x="33" y="38" width="30" height="40" rx="3" fill="#FFF0F5" stroke="#DB2777" strokeWidth="2.2" />
          <polygon points="30,38 48,14 66,38" fill="#F43F8E" stroke="#9D174D" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Golden flag */}
          <polygon points="48,14 60,18 48,22" fill="#FACC15" />
          {/* Arched Golden Gate */}
          <path d="M41 78 L41 62 A7 7 0 0 1 55 62 L55 78 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
          {/* Heart Window */}
          <path d="M48 47 C48 44, 43 44, 43 48 C43 52, 48 55, 48 57 C48 55, 53 52, 53 48 C53 44, 48 44, 48 47 Z" fill="#FF5C8D" />
        </g>
      );

    case 'melodycrown':
      return (
        <g>
          <circle cx="48" cy="48" r="35" fill="#FEF3C7" opacity="0.85" />
          {/* Royal Gold Tiara Crown */}
          <path
            d="M18 66 L14 34 L34 46 L48 22 L62 46 L82 34 L78 66 Z"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="18" y="64" width="60" height="10" rx="5" fill="#F59E0B" stroke="#B45309" strokeWidth="2.2" />
          {/* Pink Diamond Gems */}
          <polygon points="48,35 55,46 48,57 41,46" fill="#FF5C8D" stroke="#9D174D" strokeWidth="1.8" />
          <circle cx="28" cy="52" r="4.5" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.5" />
          <circle cx="68" cy="52" r="4.5" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.5" />
          {/* Crown pearls */}
          <circle cx="14" cy="31" r="4" fill="#FFFDF9" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="48" cy="18" r="4.5" fill="#FFFDF9" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="82" cy="31" r="4" fill="#FFFDF9" stroke="#B45309" strokeWidth="1.5" />
        </g>
      );
  }
}

export const GachaStickerArt: React.FC<GachaStickerArtProps> = ({
  sticker,
  collected = true,
  size = 'md',
}) => {
  const { profile, themeConfig } = usePersonalization();
  const dim =
    size === 'sm'
      ? 'w-16 h-16'
      : size === 'lg'
      ? 'w-32 h-32 sm:w-36 sm:h-36'
      : 'w-20 h-20 sm:w-24 sm:h-24';

  const isSuperRare = sticker.rarity === 'super-rare';

  if (!collected) {
    const qColor =
      profile.theme === 'boy'
        ? 'text-[#7DD3FC]'
        : profile.theme === 'forest'
        ? 'text-[#6EE7B7]'
        : 'text-[#E5B0C7]';

    return (
      <div
        className={`${dim} rounded-2xl ${themeConfig.subtleBg} border-2 border-dashed ${themeConfig.softBorder} flex items-center justify-center shrink-0 select-none`}
      >
        <span className={`font-display text-2xl sm:text-3xl font-extrabold ${qColor}`}>
          ?
        </span>
      </div>
    );
  }

  return (
    <div
      className={`${dim} relative rounded-2xl border-2 flex items-center justify-center shrink-0 select-none ${
        isSuperRare
          ? 'border-[#F59E0B] animate-sparkle-glow'
          : sticker.rarity === 'rare'
          ? 'border-[#C4B5FD]'
          : themeConfig.softBorder
      }`}
      style={{ backgroundColor: sticker.bgTint }}
    >
      <svg
        viewBox="0 0 96 96"
        className="w-[88%] h-[88%]"
        role="img"
        aria-label={sticker.name}
      >
        {renderStickerSvg(sticker.artId)}
      </svg>
    </div>
  );
};

interface SurpriseGiftBoxArtProps {
  shaking?: boolean;
}

/** Animated theme-synced Gacha Surprise Gift Box */
export const SurpriseGiftBoxArt: React.FC<SurpriseGiftBoxArtProps> = ({ shaking = false }) => {
  const { profile } = usePersonalization();
  const theme = profile.theme;

  const boxBase = theme === 'boy' ? '#38BDF8' : theme === 'forest' ? '#34D399' : '#FF85B3';
  const boxLid = theme === 'boy' ? '#0284C7' : theme === 'forest' ? '#059669' : '#FF5C8D';
  const boxStroke = theme === 'boy' ? '#0369A1' : theme === 'forest' ? '#047857' : '#BE185D';
  const dotFill = theme === 'boy' ? '#E0F2FE' : theme === 'forest' ? '#DCFCE7' : '#FFE4EE';
  const qFill = theme === 'boy' ? '#0284C7' : theme === 'forest' ? '#059669' : '#E11D74';
  const accentStar = theme === 'boy' ? '#14B8A6' : theme === 'forest' ? '#10B981' : '#FF5C8D';
  const shadowClass =
    theme === 'boy'
      ? 'drop-shadow-[0_14px_22px_rgba(2,132,199,0.28)]'
      : theme === 'forest'
      ? 'drop-shadow-[0_14px_22px_rgba(5,150,105,0.28)]'
      : 'drop-shadow-[0_14px_22px_rgba(244,114,182,0.28)]';

  return (
    <svg
      viewBox="0 0 180 180"
      className={`w-40 h-40 sm:w-48 sm:h-48 select-none ${shadowClass} ${
        shaking ? 'animate-gacha-shake' : 'animate-mascot-float'
      }`}
      role="img"
      aria-label="Hộp quà bí mật Gacha"
    >
      {/* Soft glow behind gift box */}
      <circle cx="90" cy="96" r="64" fill="#FFF3C4" opacity="0.65" />

      {/* Floating stars around box */}
      <path d="M26 44 L29 51 L36 52 L30.5 57 L32 64 L26 60 L20 64 L21.5 57 L16 52 L23 51 Z" fill="#FACC15" />
      <path d="M154 38 L156.5 44 L163 45 L158 49.5 L159.5 56 L154 52.5 L148.5 56 L150 49.5 L145 45 L151.5 44 Z" fill={accentStar} />
      <circle cx="152" cy="126" r="4" fill={boxLid} />
      <circle cx="28" cy="124" r="3.5" fill={boxBase} />

      {/* Box Base */}
      <rect x="34" y="78" width="112" height="78" rx="14" fill={boxBase} stroke={boxStroke} strokeWidth="3" />
      {/* Cute polka dots on box */}
      <circle cx="52" cy="100" r="4.5" fill={dotFill} opacity="0.85" />
      <circle cx="56" cy="132" r="4" fill={dotFill} opacity="0.85" />
      <circle cx="128" cy="104" r="4.5" fill={dotFill} opacity="0.85" />
      <circle cx="124" cy="134" r="4" fill={dotFill} opacity="0.85" />

      {/* Vertical Golden Ribbon */}
      <rect x="78" y="78" width="24" height="78" fill="#FDE047" stroke="#B45309" strokeWidth="2.4" />

      {/* Box Lid */}
      <rect x="26" y="54" width="128" height="28" rx="10" fill={boxLid} stroke={boxStroke} strokeWidth="3" />
      <rect x="78" y="54" width="24" height="28" fill="#FACC15" stroke="#B45309" strokeWidth="2.4" />

      {/* Big Fluffy Golden Bow on top */}
      <path d="M88 54 C64 26, 40 34, 48 52 C54 62, 74 58, 88 54 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M92 54 C116 26, 140 34, 132 52 C126 62, 106 58, 92 54 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="90" cy="52" r="9.5" fill="#F59E0B" stroke="#B45309" strokeWidth="2.4" />

      {/* Question Mark Badge on front */}
      <circle cx="90" cy="117" r="18" fill="#FFFDF9" stroke={boxStroke} strokeWidth="2.4" />
      <text x="90" y="125" textAnchor="middle" fontSize="24" fontWeight="800" fill={qFill}>
        ?
      </text>
    </svg>
  );
};
