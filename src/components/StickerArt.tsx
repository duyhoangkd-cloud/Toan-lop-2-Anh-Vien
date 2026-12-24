import React from 'react';
import { DinoStickerItem } from '../types';

interface StickerArtProps {
  sticker: DinoStickerItem;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const StickerArt: React.FC<StickerArtProps> = ({
  sticker,
  unlocked,
  size = 'md',
}) => {
  const dim =
    size === 'sm'
      ? 'w-10 h-10'
      : size === 'lg'
      ? 'w-28 h-28'
      : 'w-20 h-20';

  return (
    <div
      className={`${dim} rounded-2xl flex items-center justify-center shrink-0 border ${
        unlocked ? 'border-[#F9C6D9] shadow-xs' : 'border-dashed border-[#E9C5D7] bg-[#FFF0F6]/70'
      }`}
      style={unlocked ? { backgroundColor: sticker.bgTint } : undefined}
      aria-label={unlocked ? sticker.name : 'Huy hiệu chưa mở khóa'}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-[88%] h-[88%] ${unlocked ? '' : 'opacity-30 grayscale'}`}
      >
        {/* Die-cut sticker creamy white backdrop */}
        <circle cx="50" cy="50" r="44" fill="#FFFFFF" stroke="#F9C6D9" strokeWidth="2.5" />

        {/* 1. Nơ Hồng Lấp Lánh */}
        {sticker.artType === 'trex-star' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#FFE4EE" />
            <ellipse cx="34" cy="48" rx="16" ry="12" fill="#FF85B3" stroke="#D81B60" strokeWidth="2.4" />
            <ellipse cx="66" cy="48" rx="16" ry="12" fill="#FF85B3" stroke="#D81B60" strokeWidth="2.4" />
            <path d="M44 55 L35 76 L46 70 Z" fill="#FF85B3" stroke="#D81B60" strokeWidth="2" />
            <path d="M56 55 L65 76 L54 70 Z" fill="#FF85B3" stroke="#D81B60" strokeWidth="2" />
            <circle cx="50" cy="48" r="8" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <path d="M26 28 L28 33 L33 34 L29 37 L30 42 L26 39 L22 42 L23 37 L19 34 L24 33 Z" fill="#FACC15" />
          </g>
        )}

        {/* 2. Bánh Kem Dâu Tây */}
        {sticker.artType === 'stego-rocket' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#FFF0F6" />
            {/* Cupcake wrapper */}
            <polygon points="32,56 68,56 62,78 38,78" fill="#FDE047" stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
            {/* Pink cream swirl */}
            <path
              d="M28 56 C28 42, 40 36, 50 36 C60 36, 72 42, 72 56 Z"
              fill="#FF85B3"
              stroke="#D81B60"
              strokeWidth="2.2"
            />
            <circle cx="50" cy="30" r="7" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.8" />
            <path d="M47 23 Q50 18 54 22" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="40" cy="48" r="2.2" fill="#FFF3C4" />
            <circle cx="58" cy="46" r="2.2" fill="#FFF3C4" />
            <circle cx="50" cy="51" r="2.2" fill="#FFFFFF" />
          </g>
        )}

        {/* 3. Sổ Tay Bí Kíp Melody */}
        {sticker.artType === 'trike-math' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#F3E8FF" />
            <rect x="27" y="28" width="46" height="46" rx="8" fill="#FF85B3" stroke="#BE185D" strokeWidth="2.4" />
            <rect x="33" y="34" width="34" height="34" rx="5" fill="#FFF9FB" />
            <path
              d="M50 42 C50 38, 44 38, 44 42 C44 46, 50 50, 50 52 C50 50, 56 46, 56 42 C56 38, 50 38, 50 42 Z"
              fill="#FF5C9D"
            />
            <text x="50" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#3B2335">
              + − ×
            </text>
          </g>
        )}

        {/* 4. Mây Hồng Trăng Sao */}
        {sticker.artType === 'brachi-moon' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#FFF3C4" />
            {/* Crescent moon */}
            <path d="M62 24 A16 16 0 1 0 74 52 A12 12 0 1 1 62 24 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
            {/* Fluffy pastel pink cloud */}
            <circle cx="38" cy="62" r="12" fill="#FFE4EE" stroke="#FF85B3" strokeWidth="2.2" />
            <circle cx="54" cy="58" r="14" fill="#FFE4EE" stroke="#FF85B3" strokeWidth="2.2" />
            <circle cx="68" cy="64" r="10" fill="#FFE4EE" stroke="#FF85B3" strokeWidth="2.2" />
            <rect x="34" y="62" width="36" height="12" fill="#FFE4EE" />
          </g>
        )}

        {/* 5. Cầu Vồng Kẹo Bông */}
        {sticker.artType === 'ptero-rainbow' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#FFF9FB" />
            <path d="M22 64 A28 28 0 0 1 78 64" fill="none" stroke="#FF85B3" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M28 64 A22 22 0 0 1 72 64" fill="none" stroke="#FDE047" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M34 64 A16 16 0 0 1 66 64" fill="none" stroke="#C084FC" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="24" cy="65" r="8" fill="#FFFFFF" stroke="#F9C6D9" strokeWidth="2" />
            <circle cx="76" cy="65" r="8" fill="#FFFFFF" stroke="#F9C6D9" strokeWidth="2" />
          </g>
        )}

        {/* 6. Vương Miện Ngọc Hồng */}
        {sticker.artType === 'anky-crown' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#FFF3C4" />
            <path
              d="M25 66 L30 36 L44 50 L50 30 L56 50 L70 36 L75 66 Z"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="55" r="5.5" fill="#FF5C9D" stroke="#BE185D" strokeWidth="1.4" />
            <circle cx="30" cy="34" r="3.5" fill="#FFE4EE" stroke="#D81B60" strokeWidth="1.2" />
            <circle cx="50" cy="28" r="4" fill="#FFE4EE" stroke="#D81B60" strokeWidth="1.2" />
            <circle cx="70" cy="34" r="3.5" fill="#FFE4EE" stroke="#D81B60" strokeWidth="1.2" />
          </g>
        )}

        {/* 7. Kẹo Mút Trái Tim */}
        {sticker.artType === 'cosmic-egg' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#FFE4EE" />
            <line x1="50" y1="56" x2="50" y2="82" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
            <path
              d="M50 36 C50 25, 30 25, 30 39 C30 52, 50 60, 50 66 C50 60, 70 52, 70 39 C70 25, 50 25, 50 36 Z"
              fill="#FF5C9D"
              stroke="#BE185D"
              strokeWidth="2.4"
            />
            <path d="M40 36 Q45 31 48 36" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="44" cy="68" rx="6" ry="3.5" fill="#FACC15" />
            <ellipse cx="56" cy="68" rx="6" ry="3.5" fill="#FACC15" />
          </g>
        )}

        {/* 8. Lâu Đài Ánh Viên */}
        {sticker.artType === 'butchi-rocket' && (
          <g>
            <circle cx="50" cy="50" r="36" fill="#F3E8FF" />
            {/* Side towers */}
            <rect x="26" y="46" width="14" height="30" rx="2" fill="#FFF9FB" stroke="#D81B60" strokeWidth="2" />
            <polygon points="24,46 33,31 42,46" fill="#FF85B3" stroke="#D81B60" strokeWidth="2" strokeLinejoin="round" />
            <rect x="60" y="46" width="14" height="30" rx="2" fill="#FFF9FB" stroke="#D81B60" strokeWidth="2" />
            <polygon points="58,46 67,31 76,46" fill="#FF85B3" stroke="#D81B60" strokeWidth="2" strokeLinejoin="round" />
            {/* Center tower */}
            <rect x="40" y="38" width="20" height="38" rx="2" fill="#FFE4EE" stroke="#D81B60" strokeWidth="2" />
            <polygon points="38,38 50,20 62,38" fill="#F43F8E" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
            {/* Castle arched door */}
            <path d="M44 76 L44 62 A6 6 0 0 1 56 62 L56 76 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
          </g>
        )}
      </svg>
    </div>
  );
};
