import React from 'react';
import { EnglishIllustrationId } from '../types';

interface EnglishArtProps {
  id: EnglishIllustrationId;
  className?: string;
}

/**
 * Cute, colorful, child-friendly SVG illustrations for Tiếng Anh 2 (Global Success).
 * STRICT RULE: Never renders English word labels inside SVGs so quiz answers are never leaked.
 */
export const EnglishArt: React.FC<EnglishArtProps> = ({ id, className = 'w-full h-32' }) => {
  const renderScene = () => {
    switch (id) {
      /* === UNIT 1: BIRTHDAY PARTY FOODS === */
      case 'pasta':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            <ellipse cx="80" cy="92" rx="56" ry="16" fill="#E2E8F0" />
            <ellipse cx="80" cy="86" rx="52" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Swirled golden pasta noodles */}
            <path d="M40 82 Q60 44 82 54 Q104 42 120 82 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            <path d="M46 78 Q66 56 88 74 Q102 60 114 78" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M54 68 Q76 52 96 68" fill="none" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
            {/* Tomato sauce & basil */}
            <ellipse cx="80" cy="60" rx="22" ry="9" fill="#EF4444" />
            <circle cx="70" cy="59" r="5" fill="#B91C1C" />
            <circle cx="88" cy="58" r="5" fill="#B91C1C" />
            <ellipse cx="80" cy="51" rx="8" ry="4" fill="#22C55E" transform="rotate(-15 80 51)" />
            {/* Fork */}
            <path d="M112 36 L132 18" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
            <path d="M106 42 L114 34 M109 45 L117 37 M112 48 L120 40" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'pizza':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEF2F2" />
            <circle cx="80" cy="62" r="46" fill="#D97706" />
            <circle cx="80" cy="62" r="39" fill="#FDE047" />
            <line x1="80" y1="23" x2="80" y2="101" stroke="#F59E0B" strokeWidth="2" />
            <line x1="41" y1="62" x2="119" y2="62" stroke="#F59E0B" strokeWidth="2" />
            <line x1="52" y1="34" x2="108" y2="90" stroke="#F59E0B" strokeWidth="2" />
            <line x1="108" y1="34" x2="52" y2="90" stroke="#F59E0B" strokeWidth="2" />
            {/* Pepperoni & green peppers */}
            <circle cx="65" cy="44" r="6" fill="#EF4444" />
            <circle cx="96" cy="46" r="6" fill="#EF4444" />
            <circle cx="58" cy="70" r="6" fill="#EF4444" />
            <circle cx="98" cy="76" r="6" fill="#EF4444" />
            <circle cx="78" cy="84" r="6" fill="#EF4444" />
            <circle cx="82" cy="58" r="5" fill="#EF4444" />
            <ellipse cx="70" cy="62" rx="4" ry="2.5" fill="#22C55E" transform="rotate(30 70 62)" />
            <ellipse cx="92" cy="62" rx="4" ry="2.5" fill="#22C55E" transform="rotate(-20 92 62)" />
            <ellipse cx="68" cy="80" rx="4" ry="2.5" fill="#22C55E" />
          </g>
        );

      case 'popcorn':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFFBEB" />
            {/* Fluffy popcorn puffs */}
            <g fill="#FEF9C3" stroke="#EAB308" strokeWidth="2">
              <circle cx="60" cy="44" r="11" />
              <circle cx="76" cy="36" r="12" />
              <circle cx="94" cy="40" r="11" />
              <circle cx="104" cy="50" r="10" />
              <circle cx="54" cy="54" r="10" />
              <circle cx="72" cy="49" r="11" />
              <circle cx="88" cy="50" r="11" />
            </g>
            {/* Striped red & white bucket */}
            <polygon points="48,54 112,54 102,106 58,106" fill="#FFFFFF" stroke="#EF4444" strokeWidth="3" />
            <polygon points="58,54 70,54 67,106 61,106" fill="#EF4444" />
            <polygon points="82,54 94,54 90,106 84,106" fill="#EF4444" />
            <rect x="46" y="50" width="68" height="8" rx="4" fill="#DC2626" />
          </g>
        );

      case 'noodles':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            {/* Steam */}
            <path d="M62 32 Q58 24 64 16 M80 28 Q76 20 82 12 M98 32 Q94 24 100 16" fill="none" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
            {/* Bowl */}
            <path d="M36 60 Q36 104 80 104 Q124 104 124 60 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
            <ellipse cx="80" cy="60" rx="44" ry="12" fill="#FDE68A" stroke="#1D4ED8" strokeWidth="2.5" />
            {/* Broth & chopsticks */}
            <path d="M52 58 Q68 50 86 60 Q100 54 108 58" fill="none" stroke="#F59E0B" strokeWidth="3" />
            <circle cx="64" cy="58" r="5" fill="#22C55E" />
            <circle cx="94" cy="59" r="5" fill="#FB923C" />
            <line x1="92" y1="54" x2="136" y2="24" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
            <line x1="96" y1="60" x2="140" y2="34" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          </g>
        );

      /* === UNIT 2: BACKYARD === */
      case 'kite':
      case 'flying-kite':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <circle cx="28" cy="24" r="12" fill="#FDE047" />
            {/* Tail string */}
            <path d="M88 76 Q104 94 94 108 Q112 104 126 112" fill="none" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="94,88 102,84 102,92" fill="#F43F5E" />
            <polygon points="104,102 112,98 112,106" fill="#F59E0B" />
            {/* Kite diamond */}
            <polygon points="84,18 114,48 84,82 54,48" fill="#EC4899" stroke="#BE185D" strokeWidth="3" />
            <polygon points="84,18 114,48 84,48" fill="#FACC15" />
            <polygon points="84,48 54,48 84,82" fill="#38BDF8" />
            <line x1="84" y1="18" x2="84" y2="82" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="54" y1="48" x2="114" y2="48" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        );

      case 'bike':
      case 'riding-bike':
      case 'riding':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#ECFDF5" />
            <rect x="0" y="96" width="160" height="24" rx="8" fill="#BBF7D0" />
            {/* Wheels */}
            <circle cx="48" cy="84" r="20" fill="none" stroke="#334155" strokeWidth="5" />
            <circle cx="48" cy="84" r="4" fill="#EF4444" />
            <circle cx="114" cy="84" r="20" fill="none" stroke="#334155" strokeWidth="5" />
            <circle cx="114" cy="84" r="4" fill="#EF4444" />
            {/* Frame */}
            <path d="M48 84 L76 84 L98 54 L64 54 Z" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="98" y1="54" x2="114" y2="84" stroke="#EF4444" strokeWidth="4.5" />
            <line x1="64" y1="54" x2="58" y2="42" stroke="#475569" strokeWidth="4" />
            <rect x="50" y="38" width="18" height="6" rx="3" fill="#1E293B" />
            <path d="M98 54 L94 38 L108 38" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          </g>
        );

      case 'kitten':
      case 'playing-kitten':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FDF2F8" />
            {/* Tail */}
            <path d="M108 92 Q132 82 126 62" fill="none" stroke="#FB923C" strokeWidth="8" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="82" cy="84" rx="28" ry="20" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
            {/* Ears */}
            <polygon points="56,42 62,22 76,36" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
            <polygon points="104,42 98,22 84,36" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
            <polygon points="60,39 63,28 71,36" fill="#FDA4AF" />
            <polygon points="100,39 97,28 89,36" fill="#FDA4AF" />
            {/* Head */}
            <circle cx="80" cy="52" r="24" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
            <circle cx="71" cy="49" r="3.5" fill="#1E293B" />
            <circle cx="89" cy="49" r="3.5" fill="#1E293B" />
            <polygon points="77,55 83,55 80,59" fill="#EC4899" />
            <path d="M74 62 Q80 66 86 62" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
            {/* Whiskers */}
            <path d="M52 52 L64 54 M52 58 L64 58 M96 54 L108 52 M96 58 L108 58" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
            {/* Yarn ball */}
            <circle cx="42" cy="96" r="11" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
          </g>
        );

      case 'puppy':
      case 'dog':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            <ellipse cx="82" cy="86" rx="28" ry="18" fill="#D97706" />
            {/* Floppy ears */}
            <ellipse cx="52" cy="54" rx="10" ry="18" fill="#92400E" transform="rotate(14 52 54)" />
            <ellipse cx="108" cy="54" rx="10" ry="18" fill="#92400E" transform="rotate(-14 108 54)" />
            <circle cx="80" cy="52" r="24" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
            <ellipse cx="80" cy="60" rx="11" ry="8" fill="#FEF3C7" />
            <circle cx="71" cy="47" r="3.5" fill="#1E293B" />
            <circle cx="89" cy="47" r="3.5" fill="#1E293B" />
            <ellipse cx="80" cy="57" rx="5" ry="3.5" fill="#1E293B" />
            <path d="M75 64 Q80 69 85 64" fill="none" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <rect x="66" y="72" width="28" height="6" rx="3" fill="#EF4444" />
          </g>
        );

      /* === UNIT 3: SEASIDE === */
      case 'sail':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <rect x="0" y="88" width="160" height="32" rx="8" fill="#38BDF8" />
            <path d="M16 98 Q32 92 48 98 T80 98 T112 98 T144 98" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
            {/* Boat hull */}
            <polygon points="38,76 122,76 108,94 52,94" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
            {/* Mast & giant bright sail */}
            <line x1="78" y1="20" x2="78" y2="76" stroke="#78350F" strokeWidth="4" />
            <polygon points="80,22 118,70 80,70" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            <polygon points="75,30 48,70 75,70" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
          </g>
        );

      case 'sun':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <g stroke="#F59E0B" strokeWidth="5" strokeLinecap="round">
              <line x1="80" y1="12" x2="80" y2="26" />
              <line x1="80" y1="94" x2="80" y2="108" />
              <line x1="32" y1="60" x2="46" y2="60" />
              <line x1="114" y1="60" x2="128" y2="60" />
              <line x1="46" y1="26" x2="56" y2="36" />
              <line x1="104" y1="84" x2="114" y2="94" />
              <line x1="114" y1="26" x2="104" y2="36" />
              <line x1="56" y1="84" x2="46" y2="94" />
            </g>
            <circle cx="80" cy="60" r="28" fill="#FACC15" stroke="#F59E0B" strokeWidth="3" />
            <circle cx="71" cy="56" r="3" fill="#92400E" />
            <circle cx="89" cy="56" r="3" fill="#92400E" />
            <path d="M72 66 Q80 73 88 66" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'sea':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#BAE6FD" />
            <circle cx="126" cy="28" r="14" fill="#FDE047" />
            <path d="M26 32 Q36 22 48 32 Q58 24 66 32 Z" fill="#FFFFFF" />
            {/* Ocean waves */}
            <rect x="0" y="54" width="160" height="66" rx="8" fill="#0284C7" />
            <path d="M0 64 Q20 52 40 64 T80 64 T120 64 T160 64" fill="none" stroke="#7DD3FC" strokeWidth="5" strokeLinecap="round" />
            <path d="M0 84 Q20 72 40 84 T80 84 T120 84 T160 84" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
            <path d="M0 104 Q20 92 40 104 T80 104 T120 104 T160 104" fill="none" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
          </g>
        );

      case 'sand':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <path d="M0 82 Q50 64 100 76 Q135 84 160 72 L160 120 L0 120 Z" fill="#FDE68A" />
            {/* Sandcastle */}
            <rect x="52" y="54" width="56" height="40" fill="#F59E0B" stroke="#D97706" strokeWidth="2.5" />
            <rect x="46" y="42" width="16" height="14" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            <rect x="72" y="38" width="16" height="18" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            <rect x="98" y="42" width="16" height="14" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            <path d="M72 94 L72 76 Q80 68 88 76 L88 94 Z" fill="#92400E" />
            {/* Flag */}
            <line x1="80" y1="38" x2="80" y2="20" stroke="#78350F" strokeWidth="2.5" />
            <polygon points="80,20 98,26 80,32" fill="#EF4444" />
            {/* Starfish */}
            <circle cx="30" cy="98" r="6" fill="#FB7185" />
            <circle cx="132" cy="100" r="5" fill="#F97316" />
          </g>
        );

      /* === UNIT 4: COUNTRYSIDE === */
      case 'rainbow':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <path d="M22 92 A58 58 0 0 1 138 92" fill="none" stroke="#EF4444" strokeWidth="9" />
            <path d="M31 92 A49 49 0 0 1 129 92" fill="none" stroke="#F97316" strokeWidth="9" />
            <path d="M40 92 A40 40 0 0 1 120 92" fill="none" stroke="#FACC15" strokeWidth="9" />
            <path d="M49 92 A31 31 0 0 1 111 92" fill="none" stroke="#22C55E" strokeWidth="9" />
            <path d="M58 92 A22 22 0 0 1 102 92" fill="none" stroke="#3B82F6" strokeWidth="9" />
            <path d="M67 92 A13 13 0 0 1 93 92" fill="none" stroke="#A855F7" strokeWidth="8" />
            {/* Fluffy clouds */}
            <g fill="#FFFFFF">
              <circle cx="26" cy="92" r="12" />
              <circle cx="38" cy="95" r="10" />
              <circle cx="134" cy="92" r="12" />
              <circle cx="122" cy="95" r="10" />
            </g>
          </g>
        );

      case 'river':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#DCFCE7" />
            {/* Hills & sky */}
            <rect width="160" height="44" rx="14" fill="#BAE6FD" />
            <path d="M0 46 Q40 24 84 44 Q126 20 160 44 L160 120 L0 120 Z" fill="#86EFAC" />
            {/* Winding blue river */}
            <path d="M74 44 Q102 58 64 78 Q34 94 74 120 L114 120 Q72 94 98 78 Q128 58 90 44 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
            <path d="M84 62 Q76 70 84 78" fill="none" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="30" cy="68" r="10" fill="#22C55E" />
            <rect x="28" y="76" width="4" height="10" fill="#92400E" />
            <circle cx="134" cy="76" r="11" fill="#16A34A" />
            <rect x="132" y="85" width="4" height="10" fill="#92400E" />
          </g>
        );

      case 'road':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#DCFCE7" />
            <rect width="160" height="42" rx="14" fill="#BAE6FD" />
            {/* Perspective road */}
            <polygon points="66,42 94,42 134,120 26,120" fill="#64748B" />
            <line x1="80" y1="48" x2="80" y2="62" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
            <line x1="80" y1="74" x2="80" y2="90" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
            <line x1="80" y1="102" x2="80" y2="116" stroke="#FDE047" strokeWidth="6" strokeLinecap="round" />
            {/* Trees */}
            <circle cx="28" cy="66" r="12" fill="#22C55E" />
            <rect x="25" y="76" width="6" height="14" fill="#92400E" />
            <circle cx="132" cy="66" r="12" fill="#16A34A" />
            <rect x="129" y="76" width="6" height="14" fill="#92400E" />
          </g>
        );

      case 'pond':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#DCFCE7" />
            <ellipse cx="80" cy="72" rx="58" ry="30" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
            <ellipse cx="64" cy="68" rx="12" ry="7" fill="#22C55E" />
            <circle cx="64" cy="64" r="5" fill="#F472B6" />
            <ellipse cx="104" cy="78" rx="10" ry="6" fill="#16A34A" />
            <circle cx="104" cy="75" r="4" fill="#FBBF24" />
          </g>
        );

      /* === UNIT 5: CLASSROOM === */
      case 'square':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#F5F3FF" />
            <rect x="46" y="24" width="68" height="68" rx="6" fill="#A78BFA" stroke="#6D28D9" strokeWidth="4" />
            {/* Cute crayon coloring it */}
            <polygon points="104,76 132,48 140,56 112,84" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <polygon points="104,76 112,84 100,88" fill="#FDE68A" />
          </g>
        );

      case 'circle':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <circle cx="80" cy="60" r="36" fill="#60A5FA" stroke="#2563EB" strokeWidth="4" />
          </g>
        );

      case 'question':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEF3C7" />
            <rect x="34" y="18" width="92" height="84" rx="16" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
            <text x="80" y="78" textAnchor="middle" fontSize="56" fontWeight="900" fill="#EA580C">?</text>
          </g>
        );

      case 'quiz':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EDE9FE" />
            <rect x="42" y="16" width="76" height="88" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" />
            {/* Checklist / quiz rows without any English letters */}
            <rect x="54" y="32" width="12" height="12" rx="3" fill="#22C55E" />
            <path d="M56 38 L59 41 L64 35" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="72" y="35" width="34" height="6" rx="3" fill="#CBD5E1" />
            <rect x="54" y="54" width="12" height="12" rx="3" fill="#7C3AED" />
            <rect x="72" y="57" width="30" height="6" rx="3" fill="#CBD5E1" />
            <rect x="54" y="76" width="12" height="12" rx="3" fill="#F59E0B" />
            <rect x="72" y="79" width="26" height="6" rx="3" fill="#CBD5E1" />
          </g>
        );

      /* === UNIT 6: FARM === */
      case 'box':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            {/* 3D Cardboard Box */}
            <polygon points="80,24 128,44 80,64 32,44" fill="#FCD34D" stroke="#B45309" strokeWidth="2.5" />
            <polygon points="32,44 80,64 80,104 32,84" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            <polygon points="128,44 80,64 80,104 128,84" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            <line x1="56" y1="34" x2="104" y2="54" stroke="#B45309" strokeWidth="2.5" />
          </g>
        );

      case 'fox':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            {/* Bushy tail */}
            <path d="M104 90 Q138 86 130 56 Q116 62 104 78 Z" fill="#EA580C" />
            <circle cx="129" cy="58" r="6" fill="#FFFFFF" />
            {/* Body */}
            <ellipse cx="82" cy="86" rx="24" ry="18" fill="#F97316" />
            {/* Pointy ears */}
            <polygon points="52,44 58,18 74,36" fill="#EA580C" />
            <polygon points="108,44 102,18 86,36" fill="#EA580C" />
            {/* Fox face */}
            <polygon points="50,52 80,32 110,52 80,76" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
            <polygon points="54,54 80,76 68,62" fill="#FFFFFF" />
            <polygon points="106,54 80,76 92,62" fill="#FFFFFF" />
            <circle cx="70" cy="50" r="3.5" fill="#1E293B" />
            <circle cx="90" cy="50" r="3.5" fill="#1E293B" />
            <circle cx="80" cy="70" r="4" fill="#1E293B" />
          </g>
        );

      case 'ox':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#ECFDF5" />
            <rect x="0" y="92" width="160" height="28" rx="8" fill="#86EFAC" />
            {/* Curved horns */}
            <path d="M56 38 Q40 24 46 14" fill="none" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
            <path d="M104 38 Q120 24 114 14" fill="none" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
            {/* Strong body */}
            <rect x="52" y="64" width="56" height="34" rx="14" fill="#78350F" />
            {/* Head */}
            <rect x="54" y="32" width="52" height="44" rx="18" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
            <ellipse cx="80" cy="64" rx="18" ry="11" fill="#FDE68A" />
            <circle cx="69" cy="48" r="3.5" fill="#1E293B" />
            <circle cx="91" cy="48" r="3.5" fill="#1E293B" />
            <circle cx="73" cy="64" r="3" fill="#451A03" />
            <circle cx="87" cy="64" r="3" fill="#451A03" />
          </g>
        );

      case 'book':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <rect x="44" y="22" width="72" height="76" rx="8" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
            <rect x="50" y="22" width="10" height="76" fill="#1D4ED8" />
            <rect x="68" y="38" width="36" height="12" rx="4" fill="#FEF08A" />
            <rect x="68" y="58" width="28" height="6" rx="3" fill="#DBEAFE" />
          </g>
        );

      /* === UNIT 7: KITCHEN === */
      case 'jam':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF1F2" />
            {/* Glass jar */}
            <rect x="52" y="38" width="56" height="64" rx="14" fill="#F43F5E" stroke="#BE123C" strokeWidth="3" />
            <rect x="50" y="24" width="60" height="14" rx="5" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
            {/* Strawberry icon on label */}
            <rect x="60" y="54" width="40" height="30" rx="8" fill="#FFFFFF" />
            <path d="M80 60 Q88 60 86 70 Q80 78 74 70 Q72 60 80 60 Z" fill="#EF4444" />
            <path d="M76 60 Q80 56 84 60" fill="none" stroke="#22C55E" strokeWidth="3" />
          </g>
        );

      case 'jelly':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FDF2F8" />
            <ellipse cx="80" cy="94" rx="54" ry="12" fill="#E2E8F0" />
            <ellipse cx="80" cy="90" rx="50" ry="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {/* Wobbly pink pudding/jelly dome */}
            <path d="M46 88 Q46 38 80 38 Q114 38 114 88 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="2.5" />
            <path d="M60 52 Q66 44 74 46" fill="none" stroke="#FBCFE8" strokeWidth="5" strokeLinecap="round" />
            {/* Whipped cream & cherry */}
            <ellipse cx="80" cy="36" rx="14" ry="6" fill="#FFFFFF" />
            <circle cx="80" cy="27" r="7" fill="#EF4444" />
          </g>
        );

      case 'juice':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            {/* Straw */}
            <path d="M88 38 L100 14 L114 14" fill="none" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Glass of orange juice */}
            <polygon points="54,34 106,34 98,104 62,104" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
            <polygon points="58,46 102,46 95,100 65,100" fill="#FB923C" />
            {/* Orange slice */}
            <circle cx="104" cy="36" r="12" fill="#F97316" stroke="#FEF08A" strokeWidth="3" />
          </g>
        );

      case 'cake':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FDF2F8" />
            <ellipse cx="80" cy="98" rx="52" ry="10" fill="#E2E8F0" />
            <rect x="44" y="54" width="72" height="42" rx="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <path d="M44 64 Q56 74 68 64 T92 64 T116 64 L116 54 Q80 46 44 54 Z" fill="#F472B6" />
            <rect x="76" y="30" width="8" height="22" rx="2" fill="#38BDF8" />
            <path d="M80 18 Q86 26 80 31 Q74 26 80 18 Z" fill="#F59E0B" />
          </g>
        );

      /* === UNIT 8: VILLAGE === */
      case 'van':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <rect x="0" y="96" width="160" height="24" rx="8" fill="#CBD5E1" />
            {/* Boxy van body */}
            <path d="M24 88 L24 44 Q24 36 34 36 L106 36 L132 60 L136 88 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
            <rect x="34" y="44" width="28" height="20" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <rect x="68" y="44" width="26" height="20" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <polygon points="100,44 114,44 126,64 100,64" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <circle cx="48" cy="90" r="12" fill="#1E293B" />
            <circle cx="48" cy="90" r="5" fill="#CBD5E1" />
            <circle cx="112" cy="90" r="12" fill="#1E293B" />
            <circle cx="112" cy="90" r="5" fill="#CBD5E1" />
          </g>
        );

      case 'car':
      case 'driving':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEF2F2" />
            <rect x="0" y="96" width="160" height="24" rx="8" fill="#CBD5E1" />
            <path d="M26 86 L34 62 L56 42 L106 42 L124 62 L136 68 L136 86 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="58,48 78,48 78,64 44,64" fill="#E0F2FE" />
            <polygon points="84,48 104,48 116,64 84,64" fill="#E0F2FE" />
            <circle cx="50" cy="88" r="12" fill="#1E293B" />
            <circle cx="50" cy="88" r="5" fill="#E2E8F0" />
            <circle cx="112" cy="88" r="12" fill="#1E293B" />
            <circle cx="112" cy="88" r="5" fill="#E2E8F0" />
          </g>
        );

      case 'village':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <path d="M0 78 Q50 64 100 74 Q130 80 160 72 L160 120 L0 120 Z" fill="#86EFAC" />
            {/* House 1 */}
            <rect x="24" y="64" width="38" height="32" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <polygon points="18,64 43,42 68,64" fill="#EF4444" />
            <rect x="38" y="76" width="10" height="20" fill="#92400E" />
            {/* House 2 */}
            <rect x="86" y="58" width="44" height="36" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
            <polygon points="80,58 108,34 136,58" fill="#F97316" />
            <rect x="102" y="74" width="12" height="20" fill="#78350F" />
            {/* Tree */}
            <circle cx="74" cy="64" r="10" fill="#16A34A" />
            <rect x="72" y="72" width="4" height="16" fill="#78350F" />
          </g>
        );

      case 'volleyball':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            <circle cx="80" cy="60" r="36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <path d="M52 38 Q80 56 108 38" fill="none" stroke="#3B82F6" strokeWidth="5" />
            <path d="M46 66 Q80 48 114 66" fill="none" stroke="#FACC15" strokeWidth="5" />
            <path d="M62 90 Q80 62 98 90" fill="none" stroke="#3B82F6" strokeWidth="5" />
          </g>
        );

      case 'football':
      case 'playing-football':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#ECFDF5" />
            <circle cx="80" cy="60" r="36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <polygon points="80,46 93,56 88,71 72,71 67,56" fill="#1E293B" />
            <line x1="80" y1="46" x2="80" y2="24" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="93" y1="56" x2="114" y2="48" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="67" y1="56" x2="46" y2="48" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="88" y1="71" x2="102" y2="90" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="72" y1="71" x2="58" y2="90" stroke="#1E293B" strokeWidth="2.5" />
          </g>
        );

      /* === UNIT 9: GROCERY STORE === */
      case 'yogurt':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FDF2F8" />
            {/* Spoon */}
            <path d="M96 36 L116 16" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            {/* Yogurt cup */}
            <polygon points="48,44 112,44 102,100 58,100" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" />
            <rect x="44" y="36" width="72" height="10" rx="5" fill="#38BDF8" />
            <ellipse cx="80" cy="74" rx="14" ry="12" fill="#FBCFE8" />
            <circle cx="80" cy="74" r="6" fill="#EC4899" />
          </g>
        );

      case 'milk':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <rect x="56" y="40" width="48" height="64" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
            <polygon points="56,40 80,20 104,40" fill="#93C5FD" stroke="#2563EB" strokeWidth="2.5" />
            <rect x="56" y="62" width="48" height="22" fill="#3B82F6" />
            <circle cx="80" cy="73" r="6" fill="#FFFFFF" />
          </g>
        );

      case 'yams':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#F5F3FF" />
            {/* Cute purple/brown yams (củ khoai sọ) */}
            <ellipse cx="62" cy="72" rx="28" ry="18" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" transform="rotate(-16 62 72)" />
            <ellipse cx="102" cy="76" rx="26" ry="17" fill="#9333EA" stroke="#581C87" strokeWidth="2.5" transform="rotate(14 102 76)" />
            <ellipse cx="82" cy="54" rx="24" ry="15" fill="#C084FC" stroke="#7E22CE" strokeWidth="2.5" />
            <circle cx="72" cy="52" r="2" fill="#581C87" />
            <circle cx="90" cy="56" r="2" fill="#581C87" />
            <circle cx="58" cy="74" r="2" fill="#581C87" />
          </g>
        );

      case 'yo-yos':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            <path d="M56 14 L56 54" stroke="#64748B" strokeWidth="2.5" />
            <circle cx="56" cy="70" r="24" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
            <circle cx="56" cy="70" r="11" fill="#FDE047" />
            <path d="M108 14 L108 62" stroke="#64748B" strokeWidth="2.5" />
            <circle cx="108" cy="78" r="22" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
            <circle cx="108" cy="78" r="10" fill="#34D399" />
          </g>
        );

      case 'spinning-top':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            <rect x="75" y="20" width="10" height="22" rx="4" fill="#EF4444" />
            <ellipse cx="80" cy="52" rx="36" ry="14" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            <polygon points="48,56 112,56 80,104" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
            <polygon points="74,94 86,94 80,108" fill="#64748B" />
          </g>
        );

      /* === UNIT 10: ZOO === */
      case 'zoo':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#ECFDF5" />
            <rect x="0" y="90" width="160" height="30" rx="8" fill="#86EFAC" />
            {/* Zoo entrance arch */}
            <path d="M30 92 L30 46 Q80 14 130 46 L130 92" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
            <circle cx="54" cy="78" r="12" fill="#F97316" />
            <circle cx="106" cy="78" r="12" fill="#94A3B8" />
            <circle cx="80" cy="70" r="14" fill="#FDE047" />
          </g>
        );

      case 'zebra':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#F8FAFC" />
            <rect x="0" y="92" width="160" height="28" rx="8" fill="#86EFAC" />
            {/* Zebra body */}
            <rect x="50" y="54" width="60" height="30" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="64" y1="54" x2="64" y2="84" stroke="#1E293B" strokeWidth="5" />
            <line x1="78" y1="54" x2="78" y2="84" stroke="#1E293B" strokeWidth="5" />
            <line x1="92" y1="54" x2="92" y2="84" stroke="#1E293B" strokeWidth="5" />
            {/* Neck & head */}
            <polygon points="44,62 56,30 70,34 62,62" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="48" cy="36" rx="14" ry="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="44" cy="34" r="2.5" fill="#1E293B" />
            {/* Legs */}
            <rect x="56" y="82" width="6" height="22" fill="#1E293B" />
            <rect x="98" y="82" width="6" height="22" fill="#1E293B" />
          </g>
        );

      case 'zebu':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            <rect x="0" y="92" width="160" height="28" rx="8" fill="#BBF7D0" />
            {/* Distinctive Zebu shoulder hump! */}
            <ellipse cx="68" cy="48" rx="14" ry="14" fill="#B45309" />
            <rect x="52" y="54" width="58" height="32" rx="14" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
            <circle cx="44" cy="54" r="14" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
            <path d="M36 42 Q32 32 40 30 M50 42 Q54 32 46 30" fill="none" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="40" cy="52" r="2.5" fill="#1E293B" />
            <rect x="58" y="84" width="7" height="20" fill="#78350F" />
            <rect x="96" y="84" width="7" height="20" fill="#78350F" />
          </g>
        );

      case 'tiger':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            <circle cx="80" cy="60" r="32" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
            <circle cx="56" cy="36" r="10" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
            <circle cx="104" cy="36" r="10" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
            <path d="M72 32 L76 42 M80 30 L80 42 M88 32 L84 42" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="68" cy="56" r="4" fill="#1E293B" />
            <circle cx="92" cy="56" r="4" fill="#1E293B" />
            <ellipse cx="80" cy="70" rx="14" ry="10" fill="#FEF3C7" />
            <polygon points="75,65 85,65 80,71" fill="#1E293B" />
          </g>
        );

      case 'monkey':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            <circle cx="46" cy="58" r="12" fill="#92400E" />
            <circle cx="114" cy="58" r="12" fill="#92400E" />
            <circle cx="80" cy="58" r="30" fill="#92400E" />
            <ellipse cx="80" cy="66" rx="22" ry="18" fill="#FDE68A" />
            <circle cx="70" cy="52" r="4" fill="#1E293B" />
            <circle cx="90" cy="52" r="4" fill="#1E293B" />
            <path d="M70 72 Q80 80 90 72" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      /* === UNIT 11: PLAYGROUND === */
      case 'sliding':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <rect x="0" y="94" width="160" height="26" rx="8" fill="#86EFAC" />
            {/* Slide ladder & chute */}
            <line x1="42" y1="34" x2="42" y2="96" stroke="#2563EB" strokeWidth="5" />
            <line x1="56" y1="34" x2="56" y2="96" stroke="#2563EB" strokeWidth="5" />
            <line x1="42" y1="50" x2="56" y2="50" stroke="#FACC15" strokeWidth="4" />
            <line x1="42" y1="68" x2="56" y2="68" stroke="#FACC15" strokeWidth="4" />
            <path d="M54 36 Q84 36 102 68 Q116 92 134 92" fill="none" stroke="#EF4444" strokeWidth="10" strokeLinecap="round" />
            {/* Happy kid sliding */}
            <circle cx="90" cy="46" r="10" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
            <circle cx="96" cy="62" r="9" fill="#EC4899" />
          </g>
        );

      /* === UNIT 12: CAFÉ === */
      case 'grapes':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#F5F3FF" />
            <path d="M80 18 L80 34" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="94" cy="28" rx="12" ry="6" fill="#22C55E" transform="rotate(-20 94 28)" />
            <g fill="#9333EA" stroke="#6B21A8" strokeWidth="2">
              <circle cx="62" cy="44" r="11" />
              <circle cx="80" cy="44" r="11" />
              <circle cx="98" cy="44" r="11" />
              <circle cx="68" cy="62" r="11" />
              <circle cx="86" cy="62" r="11" />
              <circle cx="77" cy="80" r="11" />
              <circle cx="77" cy="96" r="10" />
            </g>
          </g>
        );

      case 'table':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            <rect x="24" y="48" width="112" height="14" rx="5" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            <rect x="34" y="62" width="10" height="44" rx="3" fill="#B45309" />
            <rect x="116" y="62" width="10" height="44" rx="3" fill="#B45309" />
          </g>
        );

      case 'cake-on-table':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FDF2F8" />
            {/* Table */}
            <rect x="24" y="72" width="112" height="12" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="34" y="84" width="9" height="28" fill="#B45309" />
            <rect x="117" y="84" width="9" height="28" fill="#B45309" />
            {/* Cake on top */}
            <rect x="56" y="42" width="48" height="28" rx="7" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <path d="M56 50 Q68 58 80 50 Q92 58 104 50 L104 42 L56 42 Z" fill="#EC4899" />
            <rect x="78" y="26" width="4" height="15" fill="#38BDF8" />
            <circle cx="80" cy="22" r="4" fill="#F59E0B" />
          </g>
        );

      case 'grapes-on-table':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#F5F3FF" />
            <rect x="24" y="72" width="112" height="12" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="34" y="84" width="9" height="28" fill="#B45309" />
            <rect x="117" y="84" width="9" height="28" fill="#B45309" />
            {/* Grapes on plate */}
            <ellipse cx="80" cy="69" rx="30" ry="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <g fill="#9333EA" stroke="#6B21A8" strokeWidth="1.5">
              <circle cx="68" cy="54" r="8" />
              <circle cx="80" cy="52" r="8" />
              <circle cx="92" cy="54" r="8" />
              <circle cx="74" cy="62" r="8" />
              <circle cx="86" cy="62" r="8" />
            </g>
            <ellipse cx="82" cy="40" rx="8" ry="4" fill="#22C55E" />
          </g>
        );

      case 'apple-on-table':
      case 'apple':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEF2F2" />
            {id === 'apple-on-table' && (
              <>
                <rect x="24" y="74" width="112" height="12" rx="4" fill="#D97706" />
                <rect x="34" y="86" width="9" height="26" fill="#B45309" />
                <rect x="117" y="86" width="9" height="26" fill="#B45309" />
              </>
            )}
            <circle cx="80" cy={id === 'apple-on-table' ? 54 : 64} r="22" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
            <line x1="80" y1={id === 'apple-on-table' ? 32 : 42} x2="80" y2={id === 'apple-on-table' ? 22 : 32} stroke="#78350F" strokeWidth="3.5" />
            <ellipse cx="90" cy={id === 'apple-on-table' ? 27 : 37} rx="8" ry="4" fill="#22C55E" />
          </g>
        );

      case 'bananas-on-table':
      case 'banana':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            {id === 'bananas-on-table' && (
              <>
                <rect x="24" y="74" width="112" height="12" rx="4" fill="#D97706" />
                <rect x="34" y="86" width="9" height="26" fill="#B45309" />
                <rect x="117" y="86" width="9" height="26" fill="#B45309" />
              </>
            )}
            <path d="M52 56 Q78 76 110 46 Q92 66 56 64 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <path d="M46 44 Q74 64 104 34 Q88 54 50 52 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          </g>
        );

      /* === UNITS 13 & 14: NUMBERS (NUMERIC DIGITS ONLY, NEVER ENGLISH WORDS) === */
      case 'num-11':
      case 'num-12':
      case 'num-13':
      case 'num-14':
      case 'num-15':
      case 'num-16':
      case 'num-17':
      case 'num-18':
      case 'num-19':
      case 'num-20': {
        const num = id.replace('num-', '');
        const palettes: Record<string, { bg: string; card: string; stroke: string; text: string }> = {
          '11': { bg: '#FFF7ED', card: '#FFEDD5', stroke: '#F97316', text: '#C2410C' },
          '12': { bg: '#FDF2F8', card: '#FCE7F3', stroke: '#EC4899', text: '#BE185D' },
          '13': { bg: '#EFF6FF', card: '#DBEAFE', stroke: '#3B82F6', text: '#1D4ED8' },
          '14': { bg: '#ECFDF5', card: '#D1FAE5', stroke: '#10B981', text: '#047857' },
          '15': { bg: '#F5F3FF', card: '#EDE9FE', stroke: '#8B5CF6', text: '#6D28D9' },
          '16': { bg: '#FEFCE8', card: '#FEF9C3', stroke: '#EAB308', text: '#A16207' },
          '17': { bg: '#F0F9FF', card: '#E0F2FE', stroke: '#0EA5E9', text: '#0369A1' },
          '18': { bg: '#FFF1F2', card: '#FFE4E6', stroke: '#F43F5E', text: '#BE123C' },
          '19': { bg: '#ECFDF5', card: '#CCFBF1', stroke: '#14B8A6', text: '#0F766E' },
          '20': { bg: '#FAF5FF', card: '#F3E8FF', stroke: '#A855F7', text: '#7E22CE' },
        };
        const p = palettes[num] ?? palettes['11'];
        return (
          <g>
            <rect width="160" height="120" rx="18" fill={p.bg} />
            <rect x="28" y="16" width="104" height="88" rx="22" fill={p.card} stroke={p.stroke} strokeWidth="4" />
            <text x="80" y="78" textAnchor="middle" fontSize="54" fontWeight="900" fill={p.text}>
              {num}
            </text>
          </g>
        );
      }

      /* === UNIT 14: FAMILY & BIRTHDAY AGES === */
      case 'brother':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <path d="M52 108 Q52 78 80 78 Q108 78 108 108 Z" fill="#3B82F6" />
            <circle cx="80" cy="48" r="24" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <path d="M56 44 Q62 20 80 22 Q100 20 104 44 Q92 34 80 36 Q66 34 56 44 Z" fill="#1E293B" />
            <circle cx="71" cy="48" r="3" fill="#1E293B" />
            <circle cx="89" cy="48" r="3" fill="#1E293B" />
            <path d="M72 58 Q80 65 88 58" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'sister':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FDF2F8" />
            {/* Pigtails */}
            <circle cx="48" cy="44" r="11" fill="#451A03" />
            <circle cx="112" cy="44" r="11" fill="#451A03" />
            <circle cx="56" cy="40" r="4" fill="#EC4899" />
            <circle cx="104" cy="40" r="4" fill="#EC4899" />
            <path d="M52 108 Q52 78 80 78 Q108 78 108 108 Z" fill="#EC4899" />
            <circle cx="80" cy="48" r="24" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <path d="M56 44 Q64 20 80 22 Q98 20 104 44 Q88 32 80 34 Q70 32 56 44 Z" fill="#451A03" />
            <circle cx="71" cy="48" r="3" fill="#1E293B" />
            <circle cx="89" cy="48" r="3" fill="#1E293B" />
            <path d="M72 58 Q80 65 88 58" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'grandmother':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FAF5FF" />
            <circle cx="80" cy="22" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <path d="M50 108 Q50 78 80 78 Q110 78 110 108 Z" fill="#A855F7" />
            <circle cx="80" cy="50" r="24" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <path d="M56 46 Q62 24 80 26 Q98 24 104 46 Q92 38 80 38 Q68 38 56 46 Z" fill="#CBD5E1" />
            {/* Glasses */}
            <circle cx="70" cy="50" r="7" fill="none" stroke="#475569" strokeWidth="2.2" />
            <circle cx="90" cy="50" r="7" fill="none" stroke="#475569" strokeWidth="2.2" />
            <line x1="77" y1="50" x2="83" y2="50" stroke="#475569" strokeWidth="2.2" />
            <path d="M73 62 Q80 68 87 62" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );

      case 'boy-cake-12':
      case 'boy-cake-16':
      case 'boy-cake-17':
      case 'boy-cake-20':
      case 'girl-cake-17':
      case 'girl-cake-18':
      case 'girl-cake-19':
      case 'girl-cake-20': {
        const isBoy = id.startsWith('boy-');
        const age = id.split('-').pop() ?? '16';
        return (
          <g>
            <rect width="160" height="120" rx="18" fill={isBoy ? '#EFF6FF' : '#FDF2F8'} />
            {/* Character on left */}
            <circle cx="46" cy="48" r="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            {!isBoy && (
              <>
                <circle cx="26" cy="44" r="7" fill="#451A03" />
                <circle cx="66" cy="44" r="7" fill="#451A03" />
              </>
            )}
            <path d="M28 44 Q36 26 46 28 Q58 26 64 44 Z" fill={isBoy ? '#1E293B' : '#451A03'} />
            <circle cx="40" cy="48" r="2.5" fill="#1E293B" />
            <circle cx="52" cy="48" r="2.5" fill="#1E293B" />
            <path d="M40 56 Q46 61 52 56" fill="none" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <path d="M24 106 Q24 72 46 72 Q68 72 68 106 Z" fill={isBoy ? '#3B82F6' : '#EC4899'} />
            {/* Birthday Cake with age number */}
            <rect x="82" y="58" width="58" height="40" rx="9" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
            <path d="M82 68 Q96 76 111 68 Q126 76 140 68 L140 58 L82 58 Z" fill={isBoy ? '#38BDF8' : '#F472B6'} />
            <rect x="92" y="24" width="38" height="30" rx="8" fill="#FFFFFF" stroke={isBoy ? '#2563EB' : '#DB2777'} strokeWidth="2.5" />
            <text x="111" y="46" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBoy ? '#1D4ED8' : '#BE185D'}>
              {age}
            </text>
          </g>
        );
      }

      /* === UNIT 15: CLOTHES SHOP === */
      case 'shirts':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#EFF6FF" />
            <polygon points="44,30 62,22 98,22 116,30 130,52 112,62 104,48 104,98 56,98 56,48 48,62 30,52" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="66,22 80,38 94,22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
            <circle cx="80" cy="52" r="3" fill="#FFFFFF" />
            <circle cx="80" cy="66" r="3" fill="#FFFFFF" />
            <circle cx="80" cy="80" r="3" fill="#FFFFFF" />
          </g>
        );

      case 'shoes':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEF2F2" />
            {/* Pair of cute sneakers */}
            <path d="M22 82 L22 60 L44 58 L54 70 L74 72 Q82 74 82 84 L22 84 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
            <rect x="20" y="82" width="64" height="7" rx="3" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2" />
            <path d="M84 94 L84 72 L106 70 L116 82 L136 84 Q144 86 144 96 L84 96 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
            <rect x="82" y="94" width="64" height="7" rx="3" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          </g>
        );

      case 'shorts':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#ECFDF5" />
            <polygon points="46,26 114,26 122,94 86,94 80,66 74,94 38,94" fill="#10B981" stroke="#047857" strokeWidth="3" strokeLinejoin="round" />
            <rect x="46" y="26" width="68" height="12" fill="#059669" />
            <line x1="80" y1="38" x2="80" y2="66" stroke="#047857" strokeWidth="2.5" />
          </g>
        );

      /* === UNIT 16: CAMPSITE === */
      case 'tent':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <rect x="0" y="90" width="160" height="30" rx="8" fill="#86EFAC" />
            <polygon points="80,22 134,94 26,94" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="80,48 102,94 58,94" fill="#1E293B" />
            <line x1="80" y1="22" x2="80" y2="12" stroke="#92400E" strokeWidth="3" />
            <polygon points="80,12 96,17 80,22" fill="#FACC15" />
          </g>
        );

      case 'teapot':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FEFCE8" />
            {/* Spout & handle */}
            <path d="M50 64 Q30 56 32 42" fill="none" stroke="#EC4899" strokeWidth="7" strokeLinecap="round" />
            <path d="M110 54 Q130 54 128 72 Q126 86 108 82" fill="none" stroke="#EC4899" strokeWidth="7" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="80" cy="70" rx="32" ry="26" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
            <ellipse cx="80" cy="44" rx="18" ry="6" fill="#EC4899" stroke="#BE185D" strokeWidth="2.5" />
            <circle cx="80" cy="36" r="5" fill="#FDE047" stroke="#BE185D" strokeWidth="2" />
            <circle cx="80" cy="72" r="8" fill="#FDE047" />
          </g>
        );

      case 'blanket':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FAF5FF" />
            {/* Folded checkered cozy blanket */}
            <rect x="34" y="34" width="92" height="58" rx="10" fill="#A855F7" stroke="#6B21A8" strokeWidth="3" />
            <line x1="34" y1="54" x2="126" y2="54" stroke="#E9D5FF" strokeWidth="5" />
            <line x1="34" y1="74" x2="126" y2="74" stroke="#E9D5FF" strokeWidth="5" />
            <line x1="64" y1="34" x2="64" y2="92" stroke="#FDE047" strokeWidth="4" />
            <line x1="96" y1="34" x2="96" y2="92" stroke="#FDE047" strokeWidth="4" />
          </g>
        );

      case 'teapot-on-table':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            <rect x="24" y="72" width="112" height="12" rx="4" fill="#D97706" />
            <rect x="34" y="84" width="9" height="28" fill="#B45309" />
            <rect x="117" y="84" width="9" height="28" fill="#B45309" />
            {/* Teapot ON table */}
            <path d="M62 54 Q50 48 52 38" fill="none" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" />
            <path d="M98 48 Q110 48 108 60 Q106 68 96 66" fill="none" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="80" cy="56" rx="18" ry="15" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
            <circle cx="80" cy="39" r="4" fill="#FDE047" />
          </g>
        );

      case 'teapot-near-table':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FFF7ED" />
            <rect x="0" y="96" width="160" height="24" rx="8" fill="#BBF7D0" />
            {/* Table on left */}
            <rect x="18" y="64" width="66" height="10" rx="4" fill="#D97706" />
            <rect x="26" y="74" width="8" height="26" fill="#B45309" />
            <rect x="68" y="74" width="8" height="26" fill="#B45309" />
            {/* Teapot NEAR table on the ground */}
            <path d="M104 82 Q94 78 96 70" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="120" cy="86" rx="16" ry="13" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
            <circle cx="120" cy="71" r="3.5" fill="#FDE047" />
          </g>
        );

      case 'blanket-on-table':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#FAF5FF" />
            <rect x="24" y="72" width="112" height="12" rx="4" fill="#D97706" />
            <rect x="34" y="84" width="9" height="28" fill="#B45309" />
            <rect x="117" y="84" width="9" height="28" fill="#B45309" />
            <rect x="52" y="42" width="56" height="28" rx="6" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
            <line x1="52" y1="56" x2="108" y2="56" stroke="#E9D5FF" strokeWidth="4" />
          </g>
        );

      case 'blanket-in-tent':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <rect x="0" y="92" width="160" height="28" rx="8" fill="#86EFAC" />
            <polygon points="80,20 138,94 22,94" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
            <polygon points="80,44 108,94 52,94" fill="#FFFBEB" />
            {/* Purple blanket INSIDE tent */}
            <rect x="64" y="74" width="32" height="18" rx="4" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
            <line x1="64" y1="83" x2="96" y2="83" stroke="#FDE047" strokeWidth="3" />
          </g>
        );

      case 'blanket-near-tent':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <rect x="0" y="92" width="160" height="28" rx="8" fill="#86EFAC" />
            <polygon points="58,28 102,94 14,94" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
            <polygon points="58,52 74,94 42,94" fill="#1E293B" />
            {/* Purple blanket OUTSIDE / NEAR tent */}
            <rect x="108" y="78" width="36" height="20" rx="4" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
            <line x1="108" y1="88" x2="144" y2="88" stroke="#FDE047" strokeWidth="3" />
          </g>
        );

      case 'table-in-tent':
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#E0F2FE" />
            <rect x="0" y="92" width="160" height="28" rx="8" fill="#86EFAC" />
            <polygon points="80,20 138,94 22,94" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
            <polygon points="80,42 110,94 50,94" fill="#FFFBEB" />
            {/* Mini table INSIDE tent */}
            <rect x="62" y="72" width="36" height="6" rx="2" fill="#D97706" />
            <rect x="66" y="78" width="4" height="15" fill="#92400E" />
            <rect x="90" y="78" width="4" height="15" fill="#92400E" />
          </g>
        );

      default:
        return (
          <g>
            <rect width="160" height="120" rx="18" fill="#F5F3FF" />
            <circle cx="80" cy="60" r="30" fill="#A78BFA" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 160 120"
      className={`${className} select-none`}
      role="img"
      aria-hidden="true"
    >
      {renderScene()}
    </svg>
  );
};
