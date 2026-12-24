import React from 'react';
import { CastleRoomItemId } from '../types';
import { MELODY_ART_PATH } from './RobotMascot';

interface MelodyRoomCanvasProps {
  placedItems: CastleRoomItemId[];
  totalOwned: number;
  totalCatalog: number;
}

/**
 * Interactive Storybook Princess Chamber for Melody & Ánh Viên.
 * Every furniture / decor / pet item Ánh Viên buys automatically appears in place inside the room!
 */
export const MelodyRoomCanvas: React.FC<MelodyRoomCanvasProps> = ({
  placedItems,
  totalOwned,
  totalCatalog,
}) => {
  const has = (id: CastleRoomItemId) => placedItems.includes(id);

  return (
    <div className="relative bg-white/95 border-2 border-[#F8C8DC] rounded-[28px] p-3 sm:p-4 shadow-[0_12px_32px_rgba(244,114,182,0.14)] overflow-hidden">
      <div className="relative w-full aspect-[16/9] min-h-[230px] sm:min-h-[300px] rounded-[20px] overflow-hidden border border-[#FCE4EE] bg-[#FFF5F8]">
        {/* Full Interactive Room SVG Layer */}
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full block"
          role="img"
          aria-label="Căn phòng Lâu đài của Công chúa Melody và Ánh Viên"
        >
          <defs>
            <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE8F0" />
              <stop offset="100%" stopColor="#FFF5F8" />
            </linearGradient>
            <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE8D7" />
              <stop offset="100%" stopColor="#F8D2BA" />
            </linearGradient>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DBEAFE" />
              <stop offset="65%" stopColor="#FCE7F3" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
            <radialGradient id="lampGlow" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
            </radialGradient>
            <clipPath id="windowClip">
              <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" />
            </clipPath>
          </defs>

          {/* Back Wall with gentle pastel stripes */}
          <rect x="0" y="0" width="800" height="315" fill="url(#wallGrad)" />
          {[40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map((x) => (
            <rect key={x} x={x} y="0" width="38" height="315" fill="#FFFFFF" opacity="0.34" />
          ))}

          {/* Wainscoting & Wall Molding */}
          <rect x="0" y="255" width="800" height="60" fill="#FFF9FB" />
          <line x1="0" y1="255" x2="800" y2="255" stroke="#F8C6DA" strokeWidth="4" />

          {/* Warm Wooden Floor */}
          <rect x="0" y="315" width="800" height="135" fill="url(#floorGrad)" />
          <line x1="0" y1="315" x2="800" y2="315" stroke="#EAB89B" strokeWidth="3" />
          <line x1="0" y1="355" x2="800" y2="355" stroke="#EFC6AE" strokeWidth="1.5" />
          <line x1="0" y1="398" x2="800" y2="398" stroke="#EFC6AE" strokeWidth="1.5" />

          {/* Arched Palace Window */}
          <g>
            <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="url(#skyGrad)" />
            <g clipPath="url(#windowClip)">
              {/* Fluffy window clouds */}
              <g fill="#FFFFFF" opacity="0.9">
                <circle cx="335" cy="212" r="24" />
                <circle cx="366" cy="218" r="20" />
                <circle cx="458" cy="214" r="24" />
                <circle cx="430" cy="222" r="18" />
              </g>

              {/* ITEM: RAINBOW OUTSIDE WINDOW */}
              {has('room-rainbow') && (
                <g className="animate-pop">
                  <path d="M 308 215 A 92 84 0 0 1 492 215" fill="none" stroke="#FF6B9D" strokeWidth="11" strokeLinecap="round" />
                  <path d="M 318 215 A 82 74 0 0 1 482 215" fill="none" stroke="#FBBF24" strokeWidth="11" strokeLinecap="round" />
                  <path d="M 328 215 A 72 64 0 0 1 472 215" fill="none" stroke="#34D399" strokeWidth="10" strokeLinecap="round" />
                  <path d="M 338 215 A 62 54 0 0 1 462 215" fill="none" stroke="#60A5FA" strokeWidth="10" strokeLinecap="round" />
                  <path d="M 348 215 A 52 44 0 0 1 452 215" fill="none" stroke="#C084FC" strokeWidth="9" strokeLinecap="round" />
                  <path d="M352 104 L355 111 L362 112 L357 117 L358 124 L352 120 L346 124 L347 117 L342 112 L349 111 Z" fill="#FACC15" />
                  <path d="M446 98 L448 103 L453 104 L449 107 L450 112 L446 109 L442 112 L443 107 L439 104 L444 103 Z" fill="#FACC15" />
                </g>
              )}
            </g>
            {/* Window Frame & Mullions */}
            <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="none" stroke="#FFFFFF" strokeWidth="9" />
            <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="none" stroke="#F472B6" strokeWidth="2.4" />
            <line x1="400" y1="52" x2="400" y2="245" stroke="#FFFFFF" strokeWidth="5" />
            <line x1="310" y1="162" x2="490" y2="162" stroke="#FFFFFF" strokeWidth="5" />
            <rect x="296" y="242" width="208" height="12" rx="6" fill="#FFFFFF" stroke="#F472B6" strokeWidth="2" />

            {/* Soft Pink Drapes on Window Sides */}
            <path d="M294 65 Q332 100 312 180 Q302 225 292 252 L276 252 L276 65 Z" fill="#FFB7D5" stroke="#EC4899" strokeWidth="2" />
            <path d="M506 65 Q468 100 488 180 Q498 225 508 252 L524 252 L524 65 Z" fill="#FFB7D5" stroke="#EC4899" strokeWidth="2" />
          </g>

          {/* ITEM: HANGING STAR CHANDELIER LAMP */}
          {has('room-starlamp') && (
            <g className="animate-pop">
              <circle cx="400" cy="86" r="95" fill="url(#lampGlow)" />
              <line x1="400" y1="0" x2="400" y2="38" stroke="#D97706" strokeWidth="3.5" />
              <line x1="358" y1="0" x2="358" y2="54" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
              <line x1="442" y1="0" x2="442" y2="54" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
              {/* Center big glowing star */}
              <path
                d="M400 28 L409 49 L431 51 L414 65 L419 86 L400 74 L381 86 L386 65 L369 51 L391 49 Z"
                fill="#FDE047"
                stroke="#D97706"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Mini side stars */}
              <path d="M358 46 L362 54 L370 55 L364 60 L366 68 L358 64 L350 68 L352 60 L346 55 L354 54 Z" fill="#FACC15" stroke="#D97706" strokeWidth="1.4" />
              <path d="M442 46 L446 54 L454 55 L448 60 L450 68 L442 64 L434 68 L436 60 L430 55 L438 54 Z" fill="#FACC15" stroke="#D97706" strokeWidth="1.4" />
            </g>
          )}

          {/* ITEM: RIBBON BOOKSHELF (Right Wall) */}
          {has('room-bookshelf') && (
            <g className="animate-pop" transform="translate(596, 118)">
              <rect x="0" y="0" width="136" height="198" rx="14" fill="#FFF9FB" stroke="#EC4899" strokeWidth="2.6" />
              {/* Decorative bow top */}
              <ellipse cx="56" cy="-4" rx="13" ry="8" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" />
              <ellipse cx="80" cy="-4" rx="13" ry="8" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" />
              <circle cx="68" cy="-4" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
              {/* Shelves */}
              <rect x="10" y="54" width="116" height="7" rx="3" fill="#F8C6DA" />
              <rect x="10" y="114" width="116" height="7" rx="3" fill="#F8C6DA" />
              <rect x="10" y="170" width="116" height="7" rx="3" fill="#F8C6DA" />
              {/* Colorful Math & Story Books */}
              <rect x="18" y="18" width="14" height="36" rx="3" fill="#FF5C8D" />
              <rect x="34" y="24" width="13" height="30" rx="3" fill="#FACC15" />
              <rect x="49" y="16" width="15" height="38" rx="3" fill="#A855F7" />
              <rect x="66" y="22" width="13" height="32" rx="3" fill="#38BDF8" />
              <circle cx="102" cy="36" r="14" fill="#FFE4EE" stroke="#EC4899" strokeWidth="2" />
              <path d="M102 31 C102 28, 97 28, 97 32 C97 36, 102 39, 102 41 C102 39, 107 36, 107 32 C107 28, 102 28, 102 31 Z" fill="#FF5C8D" />
              {/* Row 2 Books */}
              <rect x="20" y="78" width="16" height="36" rx="3" fill="#FB7185" />
              <rect x="38" y="84" width="14" height="30" rx="3" fill="#34D399" />
              <rect x="54" y="74" width="16" height="40" rx="3" fill="#F472B6" />
              <rect x="84" y="84" width="32" height="30" rx="6" fill="#FFF3C4" stroke="#F59E0B" strokeWidth="2" />
              {/* Row 3 Storage Baskets */}
              <rect x="18" y="136" width="46" height="34" rx="8" fill="#FFE4EE" stroke="#F472B6" strokeWidth="2" />
              <rect x="72" y="136" width="46" height="34" rx="8" fill="#F3E8FF" stroke="#C084FC" strokeWidth="2" />
            </g>
          )}

          {/* ITEM: PLUSH HEART RUG (Center Floor) */}
          {has('room-rug') && (
            <g className="animate-pop">
              <ellipse cx="400" cy="390" rx="175" ry="44" fill="#FFE4EE" stroke="#FF85B3" strokeWidth="4" strokeDasharray="10 6" />
              <ellipse cx="400" cy="390" rx="146" ry="33" fill="#FFB7D5" opacity="0.5" />
              <path
                d="M400 374 C400 364, 376 364, 376 377 C376 392, 400 403, 400 410 C400 403, 424 392, 424 377 C424 364, 400 364, 400 374 Z"
                fill="#FFFFFF"
                opacity="0.72"
              />
            </g>
          )}

          {/* ITEM: PINK PRINCESS SOFA (Left) */}
          {has('room-sofa') && (
            <g className="animate-pop" transform="translate(52, 224)">
              {/* Backrest */}
              <path d="M18 42 C18 4, 182 4, 182 42 L182 104 L18 104 Z" fill="#FF85B3" stroke="#BE185D" strokeWidth="2.8" />
              {/* Tufting buttons */}
              <circle cx="62" cy="46" r="3.5" fill="#BE185D" opacity="0.45" />
              <circle cx="100" cy="38" r="3.5" fill="#BE185D" opacity="0.45" />
              <circle cx="138" cy="46" r="3.5" fill="#BE185D" opacity="0.45" />
              {/* Seat cushion */}
              <rect x="16" y="84" width="168" height="44" rx="16" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2.6" />
              {/* Armrests */}
              <rect x="0" y="64" width="28" height="68" rx="14" fill="#FF5C8D" stroke="#BE185D" strokeWidth="2.6" />
              <rect x="172" y="64" width="28" height="68" rx="14" fill="#FF5C8D" stroke="#BE185D" strokeWidth="2.6" />
              {/* Legs */}
              <rect x="24" y="130" width="12" height="16" rx="4" fill="#F59E0B" />
              <rect x="164" y="130" width="12" height="16" rx="4" fill="#F59E0B" />
              {/* Star Throw Pillow */}
              <rect x="44" y="56" width="38" height="32" rx="10" transform="rotate(-8 63 72)" fill="#FFF3C4" stroke="#D97706" strokeWidth="2" />
              <path d="M63 63 L65 69 L71 70 L66 74 L67 80 L63 77 L59 80 L60 74 L55 70 L61 69 Z" fill="#F59E0B" />
            </g>
          )}

          {/* ITEM: SWEET TEA TABLE WITH CAKE & TEAPOT (Right Foreground) */}
          {has('room-teatable') && (
            <g className="animate-pop" transform="translate(534, 286)">
              {/* Table Legs */}
              <rect x="24" y="42" width="10" height="72" rx="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
              <rect x="142" y="42" width="10" height="72" rx="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
              {/* Scalloped Tablecloth Top */}
              <ellipse cx="88" cy="36" rx="84" ry="22" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.6" />
              <path d="M12 42 Q32 58 52 46 Q72 60 88 48 Q106 60 126 46 Q146 58 164 42" fill="#FFE4EE" stroke="#EC4899" strokeWidth="2" />
              {/* Teapot */}
              <ellipse cx="52" cy="24" rx="15" ry="12" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2" />
              <circle cx="52" cy="10" r="3.5" fill="#FACC15" />
              <path d="M66 18 C74 18, 74 30, 65 28" fill="none" stroke="#BE185D" strokeWidth="2.5" />
              {/* Strawberry Cake on Plate */}
              <ellipse cx="118" cy="30" rx="22" ry="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <rect x="104" y="13" width="28" height="16" rx="4" fill="#FFF5F8" stroke="#EC4899" strokeWidth="2" />
              <path d="M104 16 Q111 22 118 16 Q125 22 132 16 L132 13 L104 13 Z" fill="#FF5C8D" />
              <circle cx="118" cy="10" r="4.5" fill="#F43F5E" />
            </g>
          )}

          {/* ITEM: CUTE PET PINK KITTY (Front Left Floor) */}
          {has('room-petcat') && (
            <g className="animate-pop" transform="translate(186, 336)">
              {/* Tail */}
              <path d="M68 56 C86 48, 92 28, 78 24" fill="none" stroke="#FF85B3" strokeWidth="7" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="44" cy="54" rx="26" ry="18" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2.2" />
              {/* Head */}
              <polygon points="22,28 18,8 34,20" fill="#FFB7D5" stroke="#DB2777" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="50,28 54,8 38,20" fill="#FFB7D5" stroke="#DB2777" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="36" cy="32" r="17" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2.2" />
              <circle cx="30" cy="31" r="2.3" fill="#3B2335" />
              <circle cx="42" cy="31" r="2.3" fill="#3B2335" />
              <polygon points="34,35 38,35 36,38" fill="#FF5C8D" />
              {/* Collar & golden bell */}
              <path d="M24 46 Q36 52 48 46" fill="none" stroke="#FF5C8D" strokeWidth="4" strokeLinecap="round" />
              <circle cx="36" cy="51" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="1.3" />
              {/* Yarn ball */}
              <circle cx="84" cy="64" r="10" fill="#C084FC" stroke="#7E22CE" strokeWidth="1.8" />
              <path d="M77 62 Q84 56 91 64" fill="none" stroke="#F3E8FF" strokeWidth="1.5" />
            </g>
          )}

          {/* ITEM: MINI UNICORN PET (Front Right Floor) */}
          {has('room-petunicorn') && (
            <g className="animate-pop" transform="translate(656, 314)">
              {/* Rainbow tail */}
              <path d="M68 62 Q92 52 88 76" fill="none" stroke="#FF5C8D" strokeWidth="6" strokeLinecap="round" />
              <path d="M68 66 Q90 62 84 82" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
              <path d="M66 70 Q86 70 80 86" fill="none" stroke="#60A5FA" strokeWidth="4.5" strokeLinecap="round" />
              {/* Legs */}
              <rect x="26" y="74" width="8" height="24" rx="4" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
              <rect x="44" y="76" width="8" height="22" rx="4" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
              <rect x="58" y="74" width="8" height="24" rx="4" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
              {/* Body */}
              <ellipse cx="48" cy="66" rx="25" ry="16" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.2" />
              {/* Rainbow mane */}
              <path d="M34 30 Q48 34 46 50" fill="none" stroke="#FF5C8D" strokeWidth="5" strokeLinecap="round" />
              <path d="M36 38 Q50 42 46 56" fill="none" stroke="#C084FC" strokeWidth="4.5" strokeLinecap="round" />
              {/* Head */}
              <ellipse cx="28" cy="40" rx="16" ry="13" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.2" />
              {/* Golden Horn */}
              <polygon points="24,29 14,10 32,26" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
              {/* Eye & cheek */}
              <circle cx="24" cy="39" r="2.5" fill="#3B2335" />
              <ellipse cx="19" cy="44" rx="3.5" ry="2" fill="#FF85B3" opacity="0.7" />
            </g>
          )}
        </svg>

        {/* Princess Melody Standing Proudly Inside Her Decorated Room! */}
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-[12%]">
          <img
            src={MELODY_ART_PATH}
            alt="Công chúa Melody trong căn phòng lâu đài"
            className="h-[52%] sm:h-[56%] w-auto object-contain animate-mascot-float drop-shadow-[0_10px_18px_rgba(236,72,153,0.25)] select-none"
          />
        </div>

        {/* Subtle Top-Left Room Progress Counter */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs border border-[#F8C8DC] rounded-xl px-3 py-1.5 text-xs font-extrabold text-[#5E4357] tabular-nums shadow-xs">
          Phòng của Công chúa Melody · {totalOwned}/{totalCatalog} món đồ
        </div>
      </div>
    </div>
  );
};

/** Clean miniature preview thumbnail for each Castle Room catalog card */
export const RoomItemThumb: React.FC<{ itemId: CastleRoomItemId }> = ({ itemId }) => {
  return (
    <div className="w-16 h-16 rounded-2xl bg-[#FFF5F8] border border-[#F8C6DA] flex items-center justify-center shrink-0">
      <svg viewBox="0 0 64 64" className="w-13 h-13" aria-hidden="true">
        {itemId === 'room-rug' && (
          <g>
            <ellipse cx="32" cy="36" rx="24" ry="13" fill="#FFE4EE" stroke="#FF5C8D" strokeWidth="2.4" strokeDasharray="5 3" />
            <path d="M32 31 C32 27, 25 27, 25 32 C25 37, 32 41, 32 43 C32 41, 39 37, 39 32 C39 27, 32 27, 32 31 Z" fill="#FF85B3" />
          </g>
        )}
        {itemId === 'room-starlamp' && (
          <g>
            <line x1="32" y1="6" x2="32" y2="20" stroke="#D97706" strokeWidth="2.5" />
            <path d="M32 16 L36.5 28 L49 29 L39 37 L42 49 L32 42 L22 49 L25 37 L15 29 L27.5 28 Z" fill="#FDE047" stroke="#D97706" strokeWidth="2" strokeLinejoin="round" />
          </g>
        )}
        {itemId === 'room-sofa' && (
          <g>
            <path d="M12 28 C12 16, 52 16, 52 28 L52 44 L12 44 Z" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" />
            <rect x="10" y="34" width="44" height="14" rx="5" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2" />
            <rect x="6" y="30" width="9" height="19" rx="4" fill="#FF5C8D" stroke="#BE185D" strokeWidth="1.8" />
            <rect x="49" y="30" width="9" height="19" rx="4" fill="#FF5C8D" stroke="#BE185D" strokeWidth="1.8" />
          </g>
        )}
        {itemId === 'room-teatable' && (
          <g>
            <rect x="18" y="36" width="5" height="18" rx="2" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.6" />
            <rect x="41" y="36" width="5" height="18" rx="2" fill="#F9A8D4" stroke="#DB2777" strokeWidth="1.6" />
            <ellipse cx="32" cy="34" rx="22" ry="8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2" />
            <rect x="24" y="20" width="16" height="11" rx="3" fill="#FFE4EE" stroke="#DB2777" strokeWidth="1.8" />
            <circle cx="32" cy="17" r="3" fill="#F43F5E" />
          </g>
        )}
        {itemId === 'room-rainbow' && (
          <g>
            <path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#FF5C8D" strokeWidth="5" strokeLinecap="round" />
            <path d="M15 44 A17 17 0 0 1 49 44" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
            <path d="M20 44 A12 12 0 0 1 44 44" fill="none" stroke="#60A5FA" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="14" cy="45" r="6" fill="#FFFFFF" stroke="#F8C6DA" strokeWidth="1.5" />
            <circle cx="50" cy="45" r="6" fill="#FFFFFF" stroke="#F8C6DA" strokeWidth="1.5" />
          </g>
        )}
        {itemId === 'room-petcat' && (
          <g>
            <polygon points="18,30 16,14 29,22" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="46,30 48,14 35,22" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="32" cy="36" rx="17" ry="14" fill="#FFE4EE" stroke="#BE185D" strokeWidth="2" />
            <circle cx="26" cy="35" r="2.2" fill="#3B2335" />
            <circle cx="38" cy="35" r="2.2" fill="#3B2335" />
            <circle cx="32" cy="48" r="3.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
          </g>
        )}
        {itemId === 'room-bookshelf' && (
          <g>
            <rect x="14" y="10" width="36" height="44" rx="5" fill="#FFF9FB" stroke="#EC4899" strokeWidth="2.2" />
            <line x1="16" y1="28" x2="48" y2="28" stroke="#F8C6DA" strokeWidth="2.5" />
            <line x1="16" y1="42" x2="48" y2="42" stroke="#F8C6DA" strokeWidth="2.5" />
            <rect x="19" y="15" width="6" height="12" rx="1.5" fill="#FF5C8D" />
            <rect x="27" y="17" width="6" height="10" rx="1.5" fill="#FACC15" />
            <rect x="35" y="14" width="7" height="13" rx="1.5" fill="#A855F7" />
            <rect x="20" y="31" width="7" height="10" rx="1.5" fill="#34D399" />
            <rect x="29" y="30" width="7" height="11" rx="1.5" fill="#F472B6" />
          </g>
        )}
        {itemId === 'room-petunicorn' && (
          <g>
            <path d="M36 22 Q48 24 46 38" fill="none" stroke="#FF5C8D" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M37 28 Q48 32 45 44" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="30" cy="38" rx="14" ry="12" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.2" />
            <polygon points="27,27 20,10 34,24" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="26" cy="37" r="2.2" fill="#3B2335" />
          </g>
        )}
      </svg>
    </div>
  );
};
