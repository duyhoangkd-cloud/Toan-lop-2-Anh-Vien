import React, { useState } from 'react';
import { DinoReward } from '../types';

interface DinoAvatarProps {
  dino: DinoReward;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const DinoAvatar: React.FC<DinoAvatarProps> = ({ dino, unlocked, size = 'md' }) => {
  const [imgError, setImgError] = useState(false);
  const dim =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-32 h-32 sm:w-36 sm:h-36' : 'w-24 h-24';

  // Locked state: Cute Wrapped Pink Ribbon Mystery Gift Box
  if (!unlocked) {
    return (
      <div
        className={`${dim} rounded-2xl bg-[#FFE4EE]/70 border border-dashed border-[#F9A8D4] flex items-center justify-center relative overflow-hidden shrink-0`}
        aria-label="Hộp quà nơ hồng chưa mở"
      >
        <svg viewBox="0 0 100 100" className="w-4/5 h-4/5">
          {/* Box body */}
          <rect x="22" y="42" width="56" height="42" rx="8" fill="#FFF9FB" stroke="#FF85B3" strokeWidth="3" />
          {/* Box lid */}
          <rect x="18" y="32" width="64" height="14" rx="5" fill="#FFE4EE" stroke="#FF85B3" strokeWidth="3" />
          {/* Vertical ribbon */}
          <rect x="44" y="32" width="12" height="52" fill="#FF85B3" />
          {/* Cute ribbon bow on top */}
          <ellipse cx="40" cy="25" rx="11" ry="7" fill="#FF85B3" stroke="#D81B60" strokeWidth="2" />
          <ellipse cx="60" cy="25" rx="11" ry="7" fill="#FF85B3" stroke="#D81B60" strokeWidth="2" />
          <circle cx="50" cy="26" r="5.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          {/* Sparkles */}
          <circle cx="20" cy="20" r="2.5" fill="#FACC15" />
          <circle cx="82" cy="22" r="2.5" fill="#C084FC" />
        </svg>
      </div>
    );
  }

  // Optional custom image slot (e.g. /melody.png for Công Chúa Melody Vương Miện) with automatic cute SVG fallback
  if (dino.imageUrl && !imgError) {
    return (
      <div className={`${dim} rounded-2xl overflow-hidden border border-[#F9C6D9] bg-[#FFF9FB] shrink-0`}>
        <img
          src={dino.imageUrl}
          alt={dino.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Handcrafted pastel Candy Kingdom friends SVGs
  return (
    <div
      className={`${dim} rounded-2xl overflow-hidden border border-[#F9C6D9] flex items-center justify-center shrink-0`}
      style={{ backgroundColor: `${dino.accentColor}1E` }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label={dino.name}>
        {/* Sparkles & floating hearts */}
        <circle cx="18" cy="22" r="3" fill="#FACC15" />
        <circle cx="102" cy="24" r="2.8" fill="#FF85B3" />
        <circle cx="98" cy="98" r="2.8" fill="#C084FC" />

        {/* 1. Thỏ Bông Dâu Tây */}
        {dino.id === 'dino-trike' && (
          <g>
            <ellipse cx="46" cy="30" rx="10" ry="22" fill="#FFFDF9" stroke="#D81B60" strokeWidth="2.5" />
            <ellipse cx="46" cy="30" rx="5" ry="14" fill="#FFE4EE" />
            <ellipse cx="74" cy="30" rx="10" ry="22" fill="#FFFDF9" stroke="#D81B60" strokeWidth="2.5" />
            <ellipse cx="74" cy="30" rx="5" ry="14" fill="#FFE4EE" />
            <circle cx="60" cy="68" r="30" fill="#FFFDF9" stroke="#D81B60" strokeWidth="2.5" />
            {/* Pink ribbon bow */}
            <ellipse cx="52" cy="40" rx="8" ry="5.5" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.6" />
            <ellipse cx="68" cy="40" rx="8" ry="5.5" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.6" />
            <circle cx="60" cy="40" r="4" fill="#FACC15" />
            {/* Face */}
            <circle cx="49" cy="65" r="3.2" fill="#3B2335" />
            <circle cx="71" cy="65" r="3.2" fill="#3B2335" />
            <ellipse cx="42" cy="73" rx="5" ry="3" fill="#FFA6C9" />
            <ellipse cx="78" cy="73" rx="5" ry="3" fill="#FFA6C9" />
            <ellipse cx="60" cy="71" rx="2.8" ry="2" fill="#FACC15" />
            <path d="M55 77 Q60 82 65 77" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {/* 2. Gấu Mây Kẹo Bông */}
        {dino.id === 'dino-stego' && (
          <g>
            <circle cx="35" cy="40" r="13" fill="#FFE4EE" stroke="#BE185D" strokeWidth="2.5" />
            <circle cx="35" cy="40" r="6" fill="#FF85B3" />
            <circle cx="85" cy="40" r="13" fill="#FFE4EE" stroke="#BE185D" strokeWidth="2.5" />
            <circle cx="85" cy="40" r="6" fill="#FF85B3" />
            <circle cx="60" cy="66" r="30" fill="#FFF0F6" stroke="#BE185D" strokeWidth="2.5" />
            <ellipse cx="60" cy="74" rx="13" ry="10" fill="#FFFFFF" />
            <circle cx="48" cy="61" r="3.2" fill="#3B2335" />
            <circle cx="72" cy="61" r="3.2" fill="#3B2335" />
            <ellipse cx="60" cy="71" rx="4" ry="2.8" fill="#D81B60" />
            <path d="M55 77 Q60 81 65 77" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
            {/* Cotton candy puff */}
            <circle cx="94" cy="78" r="11" fill="#F3E8FF" stroke="#A855F7" strokeWidth="2" />
            <line x1="94" y1="89" x2="94" y2="106" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* 3. Mèo Nơ Oải Hương */}
        {dino.id === 'dino-anky' && (
          <g>
            <polygon points="32,56 36,24 54,44" fill="#F3E8FF" stroke="#7E22CE" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="88,56 84,24 66,44" fill="#F3E8FF" stroke="#7E22CE" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="60" cy="68" r="29" fill="#FFFDF9" stroke="#7E22CE" strokeWidth="2.5" />
            {/* Lavender Bow */}
            <ellipse cx="75" cy="39" rx="8" ry="5" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.6" />
            <ellipse cx="89" cy="43" rx="8" ry="5" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.6" />
            <circle cx="82" cy="41" r="3.8" fill="#FACC15" />
            {/* Whiskers & Face */}
            <line x1="25" y1="68" x2="40" y2="70" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" />
            <line x1="25" y1="76" x2="40" y2="75" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="70" x2="95" y2="68" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="75" x2="95" y2="76" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" />
            <circle cx="49" cy="65" r="3.2" fill="#3B2335" />
            <circle cx="71" cy="65" r="3.2" fill="#3B2335" />
            <ellipse cx="43" cy="73" rx="4.5" ry="2.8" fill="#FFA6C9" />
            <ellipse cx="77" cy="73" rx="4.5" ry="2.8" fill="#FFA6C9" />
            <path d="M55 75 Q60 80 65 75" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {/* 4. Sóc Bánh Kem Vàng */}
        {dino.id === 'dino-brachi' && (
          <g>
            {/* Fluffy tail */}
            <path d="M84 88 C108 82, 108 42, 86 46 C76 48, 76 62, 82 68" fill="#FFF3C4" stroke="#B45309" strokeWidth="2.5" />
            <circle cx="40" cy="42" r="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <circle cx="76" cy="42" r="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <circle cx="58" cy="68" r="28" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
            {/* Mini cupcake hat */}
            <path d="M46 42 L70 42 L67 32 L49 32 Z" fill="#FF85B3" stroke="#BE185D" strokeWidth="1.6" />
            <circle cx="58" cy="27" r="4.5" fill="#F43F5E" />
            <circle cx="48" cy="65" r="3.2" fill="#3B2335" />
            <circle cx="68" cy="65" r="3.2" fill="#3B2335" />
            <ellipse cx="42" cy="73" rx="5" ry="3" fill="#FFA6C9" />
            <ellipse cx="74" cy="73" rx="5" ry="3" fill="#FFA6C9" />
            <path d="M53 76 Q58 81 63 76" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {/* 5. Cừu Trắng Mây Hồng */}
        {dino.id === 'dino-ptero' && (
          <g>
            {/* Fluffy cloud wool */}
            <circle cx="38" cy="52" r="16" fill="#FFE4EE" stroke="#E11D74" strokeWidth="2.2" />
            <circle cx="82" cy="52" r="16" fill="#FFE4EE" stroke="#E11D74" strokeWidth="2.2" />
            <circle cx="60" cy="40" r="18" fill="#FFE4EE" stroke="#E11D74" strokeWidth="2.2" />
            <circle cx="38" cy="78" r="15" fill="#FFE4EE" stroke="#E11D74" strokeWidth="2.2" />
            <circle cx="82" cy="78" r="15" fill="#FFE4EE" stroke="#E11D74" strokeWidth="2.2" />
            <circle cx="60" cy="86" r="16" fill="#FFE4EE" stroke="#E11D74" strokeWidth="2.2" />
            {/* Sweet face */}
            <ellipse cx="60" cy="68" rx="22" ry="18" fill="#FFFDF9" stroke="#E11D74" strokeWidth="2.2" />
            <circle cx="51" cy="65" r="3" fill="#3B2335" />
            <circle cx="69" cy="65" r="3" fill="#3B2335" />
            <ellipse cx="45" cy="72" rx="4.5" ry="2.6" fill="#FFA6C9" />
            <ellipse cx="75" cy="72" rx="4.5" ry="2.6" fill="#FFA6C9" />
            <path d="M55 74 Q60 79 65 74" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {/* 6. Cáo Nhỏ Đồng Hồ */}
        {dino.id === 'dino-para' && (
          <g>
            <polygon points="30,58 34,22 54,44" fill="#FDE68A" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="90,58 86,22 66,44" fill="#FDE68A" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="60" cy="68" rx="30" ry="26" fill="#FFF3C4" stroke="#7C3AED" strokeWidth="2.5" />
            <path d="M35 74 Q60 58 85 74 Q60 96 35 74 Z" fill="#FFFFFF" />
            <circle cx="49" cy="63" r="3.2" fill="#3B2335" />
            <circle cx="71" cy="63" r="3.2" fill="#3B2335" />
            <circle cx="60" cy="73" r="3" fill="#7C3AED" />
            <path d="M55 79 Q60 83 65 79" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
            {/* Little ribbon clock charm */}
            <circle cx="92" cy="86" r="11" fill="#FFF9FB" stroke="#FF85B3" strokeWidth="2.4" />
            <line x1="92" y1="86" x2="92" y2="79" stroke="#3B2335" strokeWidth="2" strokeLinecap="round" />
            <line x1="92" y1="86" x2="98" y2="86" stroke="#E11D74" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* 7. Công Chúa Melody Vương Miện (Fallback when /melody.png not provided) */}
        {(dino.id === 'dino-trex' ||
          !['dino-trike', 'dino-stego', 'dino-anky', 'dino-brachi', 'dino-ptero', 'dino-para'].includes(
            dino.id
          )) && (
          <g>
            {/* Long Melody bunny hood ears */}
            <path d="M42 54 C34 26, 36 14, 46 15 C54 16, 56 32, 54 50 Z" fill="#FF85B3" stroke="#BE185D" strokeWidth="2.5" />
            <path d="M70 50 C70 28, 78 16, 88 20 C96 24, 100 40, 94 50 C88 56, 82 46, 80 40 Z" fill="#FF85B3" stroke="#BE185D" strokeWidth="2.5" />
            {/* Golden Princess Crown */}
            <path
              d="M44 43 L48 25 L56 34 L60 20 L64 34 L72 25 L76 43 Z"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="35" r="3.5" fill="#FF5C9D" />
            {/* Hood & Face */}
            <ellipse cx="60" cy="72" rx="32" ry="27" fill="#FF85B3" stroke="#BE185D" strokeWidth="2.6" />
            <ellipse cx="60" cy="75" rx="23" ry="19" fill="#FFFDF9" stroke="#BE185D" strokeWidth="2" />
            <circle cx="50" cy="73" r="3.2" fill="#3B2335" />
            <circle cx="70" cy="73" r="3.2" fill="#3B2335" />
            <ellipse cx="44" cy="79" rx="4.8" ry="2.8" fill="#FFA6C9" />
            <ellipse cx="76" cy="79" rx="4.8" ry="2.8" fill="#FFA6C9" />
            <ellipse cx="60" cy="77" rx="2.8" ry="2" fill="#FACC15" />
            <path d="M55 83 Q60 88 65 83" fill="none" stroke="#3B2335" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};
