import React from 'react';
import { CastleRoomItemId } from '../types';
import { REWARD_THEME_META } from '../data/rewards';
import { CompanionAvatar } from './CompanionAvatar';
import { usePersonalization } from '../context/PersonalizationContext';

interface MelodyRoomCanvasProps {
  placedItems: CastleRoomItemId[];
  totalOwned: number;
  totalCatalog: number;
}

export const MelodyRoomCanvas: React.FC<MelodyRoomCanvasProps> = ({
  placedItems,
  totalOwned,
  totalCatalog,
}) => {
  const { profile, themeConfig, childName } = usePersonalization();
  const theme = profile.theme;
  const roomMeta = REWARD_THEME_META[theme];
  const has = (id: CastleRoomItemId) => placedItems.includes(id);

  return (
    <div
      className={`relative bg-white/95 border-2 ${themeConfig.softBorder} rounded-[28px] p-3 sm:p-4 shadow-sm overflow-hidden`}
    >
      <div
        className={`relative w-full aspect-[16/9] min-h-[230px] sm:min-h-[300px] rounded-[20px] overflow-hidden border ${themeConfig.dividerBorder} ${themeConfig.subtleBg}`}
      >
        {/* =============================================================== */}
        {/* THEME 1: GIRL — PINK CASTLE ROOM                                */}
        {/* =============================================================== */}
        {theme === 'girl' && (
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full block"
            role="img"
            aria-label={`Căn phòng Lâu đài của ${themeConfig.companionName} và ${childName}`}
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
                <g fill="#FFFFFF" opacity="0.9">
                  <circle cx="335" cy="212" r="24" />
                  <circle cx="366" cy="218" r="20" />
                  <circle cx="458" cy="214" r="24" />
                  <circle cx="430" cy="222" r="18" />
                </g>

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
              <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="none" stroke="#FFFFFF" strokeWidth="9" />
              <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="none" stroke="#F472B6" strokeWidth="2.4" />
              <line x1="400" y1="52" x2="400" y2="245" stroke="#FFFFFF" strokeWidth="5" />
              <line x1="310" y1="162" x2="490" y2="162" stroke="#FFFFFF" strokeWidth="5" />
              <rect x="296" y="242" width="208" height="12" rx="6" fill="#FFFFFF" stroke="#F472B6" strokeWidth="2" />

              {/* Soft Pink Drapes */}
              <path d="M294 65 Q332 100 312 180 Q302 225 292 252 L276 252 L276 65 Z" fill="#FFB7D5" stroke="#EC4899" strokeWidth="2" />
              <path d="M506 65 Q468 100 488 180 Q498 225 508 252 L524 252 L524 65 Z" fill="#FFB7D5" stroke="#EC4899" strokeWidth="2" />
            </g>

            {has('room-starlamp') && (
              <g className="animate-pop">
                <circle cx="400" cy="86" r="95" fill="url(#lampGlow)" />
                <line x1="400" y1="0" x2="400" y2="38" stroke="#D97706" strokeWidth="3.5" />
                <line x1="358" y1="0" x2="358" y2="54" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="442" y1="0" x2="442" y2="54" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
                <path
                  d="M400 28 L409 49 L431 51 L414 65 L419 86 L400 74 L381 86 L386 65 L369 51 L391 49 Z"
                  fill="#FDE047"
                  stroke="#D97706"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M358 46 L362 54 L370 55 L364 60 L366 68 L358 64 L350 68 L352 60 L346 55 L354 54 Z" fill="#FACC15" stroke="#D97706" strokeWidth="1.4" />
                <path d="M442 46 L446 54 L454 55 L448 60 L450 68 L442 64 L434 68 L436 60 L430 55 L438 54 Z" fill="#FACC15" stroke="#D97706" strokeWidth="1.4" />
              </g>
            )}

            {has('room-bookshelf') && (
              <g className="animate-pop" transform="translate(596, 118)">
                <rect x="0" y="0" width="136" height="198" rx="14" fill="#FFF9FB" stroke="#EC4899" strokeWidth="2.6" />
                <ellipse cx="56" cy="-4" rx="13" ry="8" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" />
                <ellipse cx="80" cy="-4" rx="13" ry="8" fill="#FF85B3" stroke="#BE185D" strokeWidth="2" />
                <circle cx="68" cy="-4" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
                <rect x="10" y="54" width="116" height="7" rx="3" fill="#F8C6DA" />
                <rect x="10" y="114" width="116" height="7" rx="3" fill="#F8C6DA" />
                <rect x="10" y="170" width="116" height="7" rx="3" fill="#F8C6DA" />
                <rect x="18" y="18" width="14" height="36" rx="3" fill="#FF5C8D" />
                <rect x="34" y="24" width="13" height="30" rx="3" fill="#FACC15" />
                <rect x="49" y="16" width="15" height="38" rx="3" fill="#A855F7" />
                <rect x="66" y="22" width="13" height="32" rx="3" fill="#38BDF8" />
                <circle cx="102" cy="36" r="14" fill="#FFE4EE" stroke="#EC4899" strokeWidth="2" />
                <path d="M102 31 C102 28, 97 28, 97 32 C97 36, 102 39, 102 41 C102 39, 107 36, 107 32 C107 28, 102 28, 102 31 Z" fill="#FF5C8D" />
                <rect x="20" y="78" width="16" height="36" rx="3" fill="#FB7185" />
                <rect x="38" y="84" width="14" height="30" rx="3" fill="#34D399" />
                <rect x="54" y="74" width="16" height="40" rx="3" fill="#F472B6" />
                <rect x="84" y="84" width="32" height="30" rx="6" fill="#FFF3C4" stroke="#F59E0B" strokeWidth="2" />
                <rect x="18" y="136" width="46" height="34" rx="8" fill="#FFE4EE" stroke="#F472B6" strokeWidth="2" />
                <rect x="72" y="136" width="46" height="34" rx="8" fill="#F3E8FF" stroke="#C084FC" strokeWidth="2" />
              </g>
            )}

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

            {has('room-sofa') && (
              <g className="animate-pop" transform="translate(52, 224)">
                <path d="M18 42 C18 4, 182 4, 182 42 L182 104 L18 104 Z" fill="#FF85B3" stroke="#BE185D" strokeWidth="2.8" />
                <circle cx="62" cy="46" r="3.5" fill="#BE185D" opacity="0.45" />
                <circle cx="100" cy="38" r="3.5" fill="#BE185D" opacity="0.45" />
                <circle cx="138" cy="46" r="3.5" fill="#BE185D" opacity="0.45" />
                <rect x="16" y="84" width="168" height="44" rx="16" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2.6" />
                <rect x="0" y="64" width="28" height="68" rx="14" fill="#FF5C8D" stroke="#BE185D" strokeWidth="2.6" />
                <rect x="172" y="64" width="28" height="68" rx="14" fill="#FF5C8D" stroke="#BE185D" strokeWidth="2.6" />
                <rect x="24" y="130" width="12" height="16" rx="4" fill="#F59E0B" />
                <rect x="164" y="130" width="12" height="16" rx="4" fill="#F59E0B" />
                <rect x="44" y="56" width="38" height="32" rx="10" transform="rotate(-8 63 72)" fill="#FFF3C4" stroke="#D97706" strokeWidth="2" />
                <path d="M63 63 L65 69 L71 70 L66 74 L67 80 L63 77 L59 80 L60 74 L55 70 L61 69 Z" fill="#F59E0B" />
              </g>
            )}

            {has('room-teatable') && (
              <g className="animate-pop" transform="translate(534, 286)">
                <rect x="24" y="42" width="10" height="72" rx="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
                <rect x="142" y="42" width="10" height="72" rx="4" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
                <ellipse cx="88" cy="36" rx="84" ry="22" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.6" />
                <path d="M12 42 Q32 58 52 46 Q72 60 88 48 Q106 60 126 46 Q146 58 164 42" fill="#FFE4EE" stroke="#EC4899" strokeWidth="2" />
                <ellipse cx="52" cy="24" rx="15" ry="12" fill="#FFB7D5" stroke="#BE185D" strokeWidth="2" />
                <circle cx="52" cy="10" r="3.5" fill="#FACC15" />
                <path d="M66 18 C74 18, 74 30, 65 28" fill="none" stroke="#BE185D" strokeWidth="2.5" />
                <ellipse cx="118" cy="30" rx="22" ry="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                <rect x="104" y="13" width="28" height="16" rx="4" fill="#FFF5F8" stroke="#EC4899" strokeWidth="2" />
                <path d="M104 16 Q111 22 118 16 Q125 22 132 16 L132 13 L104 13 Z" fill="#FF5C8D" />
                <circle cx="118" cy="10" r="4.5" fill="#F43F5E" />
              </g>
            )}

            {has('room-petcat') && (
              <g className="animate-pop" transform="translate(186, 336)">
                <path d="M68 56 C86 48, 92 28, 78 24" fill="none" stroke="#FF85B3" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="44" cy="54" rx="26" ry="18" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2.2" />
                <polygon points="22,28 18,8 34,20" fill="#FFB7D5" stroke="#DB2777" strokeWidth="2" strokeLinejoin="round" />
                <polygon points="50,28 54,8 38,20" fill="#FFB7D5" stroke="#DB2777" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="36" cy="32" r="17" fill="#FFE4EE" stroke="#DB2777" strokeWidth="2.2" />
                <circle cx="30" cy="31" r="2.3" fill="#3B2335" />
                <circle cx="42" cy="31" r="2.3" fill="#3B2335" />
                <polygon points="34,35 38,35 36,38" fill="#FF5C8D" />
                <path d="M24 46 Q36 52 48 46" fill="none" stroke="#FF5C8D" strokeWidth="4" strokeLinecap="round" />
                <circle cx="36" cy="51" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="1.3" />
                <circle cx="84" cy="64" r="10" fill="#C084FC" stroke="#7E22CE" strokeWidth="1.8" />
                <path d="M77 62 Q84 56 91 64" fill="none" stroke="#F3E8FF" strokeWidth="1.5" />
              </g>
            )}

            {has('room-petunicorn') && (
              <g className="animate-pop" transform="translate(656, 314)">
                <path d="M68 62 Q92 52 88 76" fill="none" stroke="#FF5C8D" strokeWidth="6" strokeLinecap="round" />
                <path d="M68 66 Q90 62 84 82" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
                <path d="M66 70 Q86 70 80 86" fill="none" stroke="#60A5FA" strokeWidth="4.5" strokeLinecap="round" />
                <rect x="26" y="74" width="8" height="24" rx="4" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
                <rect x="44" y="76" width="8" height="22" rx="4" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
                <rect x="58" y="74" width="8" height="24" rx="4" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
                <ellipse cx="48" cy="66" rx="25" ry="16" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.2" />
                <path d="M34 30 Q48 34 46 50" fill="none" stroke="#FF5C8D" strokeWidth="5" strokeLinecap="round" />
                <path d="M36 38 Q50 42 46 56" fill="none" stroke="#C084FC" strokeWidth="4.5" strokeLinecap="round" />
                <ellipse cx="28" cy="40" rx="16" ry="13" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.2" />
                <polygon points="24,29 14,10 32,26" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
                <circle cx="24" cy="39" r="2.5" fill="#3B2335" />
                <ellipse cx="19" cy="44" rx="3.5" ry="2" fill="#FF85B3" opacity="0.7" />
              </g>
            )}
          </svg>
        )}

        {/* =============================================================== */}
        {/* THEME 2: BOY — SPACE STATION / ASTRONAUT COMMAND CABIN          */}
        {/* =============================================================== */}
        {theme === 'boy' && (
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full block"
            role="img"
            aria-label={`Trạm Vũ Trụ của ${themeConfig.companionName} và ${childName}`}
          >
            <defs>
              <linearGradient id="spaceWallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DCEEFF" />
                <stop offset="100%" stopColor="#F0F9FF" />
              </linearGradient>
              <linearGradient id="spaceFloorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
              <radialGradient id="cosmosGrad" cx="45%" cy="40%" r="70%">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="60%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
              <radialGradient id="planetLampGlow" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
              <clipPath id="portholeClip">
                <circle cx="400" cy="158" r="92" />
              </clipPath>
            </defs>

            {/* Space Station Metallic Cabin Wall */}
            <rect x="0" y="0" width="800" height="315" fill="url(#spaceWallGrad)" />
            {/* Sleek vertical station panel seams */}
            {[110, 235, 565, 690].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="256" stroke="#BAE6FD" strokeWidth="2.5" />
            ))}
            {/* Subtle glowing LED cyan strip near ceiling */}
            <rect x="0" y="12" width="800" height="6" fill="#38BDF8" opacity="0.35" />
            {/* Cabin lower wall paneling */}
            <rect x="0" y="256" width="800" height="59" fill="#E0F2FE" />
            <line x1="0" y1="256" x2="800" y2="256" stroke="#7DD3FC" strokeWidth="4" />
            {/* Side Tech Wall Indicators */}
            <g opacity="0.8">
              <rect x="34" y="88" width="54" height="72" rx="10" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2.2" />
              <rect x="44" y="100" width="34" height="22" rx="5" fill="#0F172A" />
              <path d="M48 113 L55 107 L61 115 L68 104 L74 111" fill="none" stroke="#2DD4BF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="50" cy="138" r="4" fill="#38BDF8" />
              <circle cx="62" cy="138" r="4" fill="#14B8A6" />
              <circle cx="74" cy="138" r="4" fill="#FACC15" />
            </g>

            {/* Cool Metallic Deck Floor */}
            <rect x="0" y="315" width="800" height="135" fill="url(#spaceFloorGrad)" />
            <line x1="0" y1="315" x2="800" y2="315" stroke="#64748B" strokeWidth="3.5" />
            <line x1="0" y1="358" x2="800" y2="358" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />
            <line x1="0" y1="402" x2="800" y2="402" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.6" />
            <line x1="200" y1="315" x2="140" y2="450" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.5" />
            <line x1="600" y1="315" x2="660" y2="450" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.5" />

            {/* Circular Spacecraft Porthole Window Looking Out to Starry Space */}
            <g>
              <circle cx="400" cy="158" r="106" fill="#E2E8F0" stroke="#0284C7" strokeWidth="3.5" />
              <circle cx="400" cy="158" r="94" fill="url(#cosmosGrad)" />
              <g clipPath="url(#portholeClip)">
                {/* Distant Nebula Glow */}
                <circle cx="350" cy="126" r="42" fill="#38BDF8" opacity="0.18" />
                <circle cx="456" cy="196" r="38" fill="#14B8A6" opacity="0.2" />
                {/* Twinkling Stars */}
                {[
                  [334, 108, 2.2],
                  [372, 92, 1.8],
                  [432, 96, 2.4],
                  [466, 130, 1.8],
                  [336, 188, 2],
                  [456, 202, 2.2],
                  [392, 224, 1.6],
                  [354, 154, 1.5],
                  [420, 144, 1.6],
                ].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.92" />
                ))}
                {/* Small crescent moon always visible */}
                <circle cx="348" cy="196" r="16" fill="#E0F2FE" opacity="0.9" />
                <circle cx="344" cy="192" r="3.5" fill="#93C5FD" opacity="0.6" />
                <circle cx="355" cy="201" r="2.5" fill="#93C5FD" opacity="0.6" />

                {/* ITEM: SATURN PLANET & SHOOTING STARS OUTSIDE PORTHOLE */}
                {has('room-rainbow') && (
                  <g className="animate-pop">
                    {/* Shooting stars */}
                    <line x1="322" y1="114" x2="364" y2="136" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="364" cy="136" r="3.5" fill="#FEF08A" />
                    <line x1="426" y1="90" x2="462" y2="108" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="462" cy="108" r="3" fill="#BAE6FD" />
                    {/* Saturn Ring Back */}
                    <ellipse
                      cx="422"
                      cy="160"
                      rx="56"
                      ry="15"
                      transform="rotate(-18 422 160)"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="7"
                    />
                    {/* Saturn Body */}
                    <circle cx="422" cy="160" r="28" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
                    <path d="M396 154 Q422 162 448 152" fill="none" stroke="#F59E0B" strokeWidth="4" />
                    <path d="M398 168 Q422 175 446 166" fill="none" stroke="#FEF08A" strokeWidth="3" opacity="0.7" />
                    {/* Saturn Ring Front Arc */}
                    <path
                      d="M 369 177 A 56 15 -18 0 0 475 143"
                      fill="none"
                      stroke="#7DD3FC"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
              {/* Inner Metallic Porthole Rim & Rivets */}
              <circle cx="400" cy="158" r="93" fill="none" stroke="#0369A1" strokeWidth="4" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={400 + Math.cos(rad) * 100}
                    cy={158 + Math.sin(rad) * 100}
                    r="3.2"
                    fill="#64748B"
                  />
                );
              })}
            </g>

            {/* ITEM: PLANET CHANDELIER LAMP */}
            {has('room-starlamp') && (
              <g className="animate-pop">
                <circle cx="400" cy="62" r="88" fill="url(#planetLampGlow)" />
                <line x1="400" y1="0" x2="400" y2="30" stroke="#0284C7" strokeWidth="3.5" />
                <line x1="348" y1="0" x2="348" y2="48" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="452" y1="0" x2="452" y2="48" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
                {/* Glowing Planet Lamp */}
                <ellipse cx="400" cy="48" rx="34" ry="9" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
                <circle cx="400" cy="48" r="18" fill="#FDE047" stroke="#0284C7" strokeWidth="2.4" />
                <circle cx="394" cy="43" r="4" fill="#FFFFFF" opacity="0.7" />
                {/* Side Mini Stars */}
                <circle cx="348" cy="52" r="8" fill="#2DD4BF" stroke="#0F766E" strokeWidth="1.8" />
                <circle cx="452" cy="52" r="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
              </g>
            )}

            {/* ITEM: TELESCOPE & SCIENCE BOOKSHELF (Right Wall) */}
            {has('room-bookshelf') && (
              <g className="animate-pop" transform="translate(594, 114)">
                <rect x="0" y="0" width="140" height="202" rx="14" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.6" />
                <rect x="10" y="56" width="120" height="7" rx="3" fill="#BAE6FD" />
                <rect x="10" y="116" width="120" height="7" rx="3" fill="#BAE6FD" />
                <rect x="10" y="172" width="120" height="7" rx="3" fill="#BAE6FD" />
                {/* Top Shelf: Mini Telescope */}
                <g transform="translate(18, 12)">
                  <line x1="34" y1="26" x2="22" y2="44" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
                  <line x1="34" y1="26" x2="46" y2="44" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
                  <rect x="14" y="14" width="44" height="12" rx="4" transform="rotate(-18 36 20)" fill="#0284C7" stroke="#0F172A" strokeWidth="1.8" />
                  <rect x="52" y="8" width="10" height="15" rx="2" transform="rotate(-18 57 15)" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
                </g>
                {/* Mini Globe */}
                <circle cx="104" cy="36" r="14" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
                <path d="M96 32 Q103 28 110 34 Q105 42 98 40 Z" fill="#10B981" />
                {/* Row 2 Science & Math Books */}
                <rect x="18" y="76" width="16" height="40" rx="3" fill="#0284C7" />
                <rect x="36" y="82" width="15" height="34" rx="3" fill="#14B8A6" />
                <rect x="53" y="74" width="16" height="42" rx="3" fill="#F59E0B" />
                <rect x="71" y="80" width="14" height="36" rx="3" fill="#6366F1" />
                <rect x="92" y="84" width="32" height="32" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                <path d="M108 92 L111 98 L117 99 L112 103 L113 109 L108 106 L103 109 L104 103 L99 99 L105 98 Z" fill="#F59E0B" />
                {/* Row 3 Gear Storage Crates */}
                <rect x="18" y="136" width="48" height="34" rx="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
                <rect x="74" y="136" width="48" height="34" rx="8" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="2" />
              </g>
            )}

            {/* ITEM: GALAXY MAP RUG (Center Floor) */}
            {has('room-rug') && (
              <g className="animate-pop">
                <ellipse cx="400" cy="390" rx="178" ry="45" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
                <ellipse cx="400" cy="390" rx="152" ry="35" fill="none" stroke="#14B8A6" strokeWidth="2" strokeDasharray="8 6" />
                <ellipse cx="400" cy="390" rx="108" ry="22" fill="none" stroke="#38BDF8" strokeWidth="1.6" opacity="0.7" />
                {/* Center golden star & orbit dots */}
                <path d="M400 376 L404 385 L414 386 L406 392 L409 401 L400 396 L391 401 L394 392 L386 386 L396 385 Z" fill="#FACC15" />
                <circle cx="310" cy="384" r="5" fill="#38BDF8" />
                <circle cx="492" cy="394" r="6" fill="#2DD4BF" />
                <circle cx="348" cy="408" r="4" fill="#FDE047" />
                <circle cx="462" cy="374" r="4" fill="#60A5FA" />
              </g>
            )}

            {/* ITEM: ASTRONAUT COMMAND CHAIR (Left) */}
            {has('room-sofa') && (
              <g className="animate-pop" transform="translate(52, 218)">
                {/* High-tech backrest */}
                <path d="M22 36 C22 4, 178 4, 178 36 L184 108 L16 108 Z" fill="#0284C7" stroke="#0F172A" strokeWidth="2.8" />
                <path d="M48 34 C48 16, 152 16, 152 34 L152 84 L48 84 Z" fill="#38BDF8" />
                {/* Glowing shield emblem on headrest */}
                <path d="M100 22 L114 28 V38 C114 46 107 51 100 54 C93 51 86 46 86 38 V28 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
                {/* Seat cushion */}
                <rect x="16" y="88" width="168" height="44" rx="14" fill="#0EA5E9" stroke="#0F172A" strokeWidth="2.6" />
                {/* Sleek metallic armrests */}
                <rect x="0" y="68" width="26" height="66" rx="11" fill="#1E293B" stroke="#0284C7" strokeWidth="2.2" />
                <rect x="174" y="68" width="26" height="66" rx="11" fill="#1E293B" stroke="#0284C7" strokeWidth="2.2" />
                <circle cx="13" cy="82" r="4" fill="#2DD4BF" />
                <circle cx="187" cy="82" r="4" fill="#2DD4BF" />
                {/* Pedestal base */}
                <rect x="26" y="132" width="16" height="18" rx="4" fill="#475569" />
                <rect x="158" y="132" width="16" height="18" rx="4" fill="#475569" />
              </g>
            )}

            {/* ITEM: RADAR CONSOLE & MINI ROCKET MODEL (Right Foreground) */}
            {has('room-teatable') && (
              <g className="animate-pop" transform="translate(528, 280)">
                {/* Console Legs */}
                <rect x="26" y="48" width="12" height="72" rx="4" fill="#475569" stroke="#1E293B" strokeWidth="2" />
                <rect x="142" y="48" width="12" height="72" rx="4" fill="#475569" stroke="#1E293B" strokeWidth="2" />
                {/* Console Top */}
                <rect x="6" y="34" width="168" height="22" rx="10" fill="#E2E8F0" stroke="#0284C7" strokeWidth="2.6" />
                {/* Glowing Radar Screen */}
                <rect x="22" y="-4" width="70" height="42" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.4" />
                <circle cx="57" cy="17" r="14" fill="none" stroke="#14B8A6" strokeWidth="1.6" />
                <circle cx="57" cy="17" r="7" fill="none" stroke="#14B8A6" strokeWidth="1.2" opacity="0.7" />
                <line x1="57" y1="17" x2="67" y2="9" stroke="#2DD4BF" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="64" cy="12" r="2.5" fill="#FACC15" />
                {/* Mini Rocket Model on Stand */}
                <rect x="116" y="28" width="32" height="7" rx="3" fill="#64748B" />
                <path d="M132 -6 C122 6, 122 20, 124 28 L140 28 C142 20, 142 6, 132 -6 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                <path d="M132 -6 C127 1, 125 6, 125 9 L139 9 C139 6, 137 1, 132 -6 Z" fill="#EF4444" />
                <circle cx="132" cy="16" r="4" fill="#38BDF8" />
                <polygon points="124,20 116,28 124,28" fill="#0284C7" />
                <polygon points="140,20 148,28 140,28" fill="#0284C7" />
              </g>
            )}

            {/* ITEM: MINI HELPER ROBOT (Front Left Floor) */}
            {has('room-petcat') && (
              <g className="animate-pop" transform="translate(184, 326)">
                {/* Antenna */}
                <line x1="44" y1="6" x2="44" y2="20" stroke="#0284C7" strokeWidth="3" />
                <circle cx="44" cy="6" r="5" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
                {/* Robot Head */}
                <rect x="20" y="18" width="48" height="32" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
                <rect x="27" y="25" width="34" height="16" rx="6" fill="#0F172A" />
                {/* Glowing cyan eyes */}
                <circle cx="37" cy="33" r="3.5" fill="#2DD4BF" />
                <circle cx="51" cy="33" r="3.5" fill="#2DD4BF" />
                {/* Body */}
                <rect x="24" y="52" width="40" height="30" rx="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.4" />
                <circle cx="44" cy="67" r="7" fill="#FEF08A" stroke="#D97706" strokeWidth="1.6" />
                {/* Cute waving arms */}
                <path d="M24 60 L10 50" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
                <path d="M64 60 L78 52" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
                {/* Wheels */}
                <circle cx="32" cy="86" r="6" fill="#1E293B" />
                <circle cx="56" cy="86" r="6" fill="#1E293B" />
              </g>
            )}

            {/* ITEM: SUPER-SPEED MINI ROCKET (Front Right Floor) */}
            {has('room-petunicorn') && (
              <g className="animate-pop" transform="translate(658, 294)">
                {/* Thruster Flame */}
                <path d="M36 96 Q46 116 56 96 Z" fill="#F59E0B" />
                <path d="M40 96 Q46 108 52 96 Z" fill="#FEF08A" />
                {/* Side Fins */}
                <path d="M26 70 L8 92 L26 88 Z" fill="#0284C7" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
                <path d="M66 70 L84 92 L66 88 Z" fill="#0284C7" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
                {/* Rocket Fuselage */}
                <path d="M46 8 C24 30, 22 66, 26 94 L66 94 C70 66, 68 30, 46 8 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.6" />
                {/* Nose Cone */}
                <path d="M46 8 C36 18, 32 28, 30 36 L62 36 C60 28, 56 18, 46 8 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" />
                {/* Porthole */}
                <circle cx="46" cy="56" r="11" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.4" />
                <circle cx="43" cy="53" r="3" fill="#FFFFFF" opacity="0.8" />
                {/* Gold Star Stripe */}
                <rect x="27" y="76" width="38" height="8" rx="3" fill="#14B8A6" />
              </g>
            )}
          </svg>
        )}

        {/* =============================================================== */}
        {/* THEME 3: FOREST — SUNNY FOREST TREEHOUSE CABIN                  */}
        {/* =============================================================== */}
        {theme === 'forest' && (
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full block"
            role="img"
            aria-label={`Nhà Cây Rừng Xanh của ${themeConfig.companionName} và ${childName}`}
          >
            <defs>
              <linearGradient id="forestWallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DCFCE7" />
                <stop offset="100%" stopColor="#F0FDF4" />
              </linearGradient>
              <linearGradient id="forestFloorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E9D5B5" />
                <stop offset="100%" stopColor="#D6B588" />
              </linearGradient>
              <linearGradient id="forestSkyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="70%" stopColor="#FEF9C3" />
                <stop offset="100%" stopColor="#BBF7D0" />
              </linearGradient>
              <radialGradient id="fireflyGlow" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
              </radialGradient>
              <clipPath id="forestWindowClip">
                <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" />
              </clipPath>
            </defs>

            {/* Sage-Green Timber Wall */}
            <rect x="0" y="0" width="800" height="315" fill="url(#forestWallGrad)" />
            {[40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map((x) => (
              <rect key={x} x={x} y="0" width="38" height="315" fill="#FFFFFF" opacity="0.32" />
            ))}
            <rect x="0" y="255" width="800" height="60" fill="#ECFDF5" />
            <line x1="0" y1="255" x2="800" y2="255" stroke="#86EFAC" strokeWidth="4" />

            {/* Warm Oak Wood Floor */}
            <rect x="0" y="315" width="800" height="135" fill="url(#forestFloorGrad)" />
            <line x1="0" y1="315" x2="800" y2="315" stroke="#B68E5E" strokeWidth="3" />
            <line x1="0" y1="356" x2="800" y2="356" stroke="#C9A374" strokeWidth="1.5" />
            <line x1="0" y1="398" x2="800" y2="398" stroke="#C9A374" strokeWidth="1.5" />

            {/* Arched Forest Window */}
            <g>
              <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="url(#forestSkyGrad)" />
              <g clipPath="url(#forestWindowClip)">
                <circle cx="448" cy="96" r="20" fill="#FDE047" opacity="0.9" />
                <g fill="#34D399">
                  <circle cx="332" cy="236" r="36" />
                  <circle cx="384" cy="244" r="32" />
                  <circle cx="444" cy="240" r="36" />
                  <circle cx="486" cy="232" r="28" />
                </g>
                {has('room-rainbow') && (
                  <g className="animate-pop">
                    <path d="M 310 215 A 90 82 0 0 1 490 215" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
                    <path d="M 320 215 A 80 72 0 0 1 480 215" fill="none" stroke="#FDE047" strokeWidth="10" strokeLinecap="round" />
                    <path d="M 330 215 A 70 62 0 0 1 470 215" fill="none" stroke="#34D399" strokeWidth="10" strokeLinecap="round" />
                    <path d="M 340 215 A 60 52 0 0 1 460 215" fill="none" stroke="#38BDF8" strokeWidth="9" strokeLinecap="round" />
                  </g>
                )}
              </g>
              <path d="M 310 245 L 310 135 A 90 85 0 0 1 490 135 L 490 245 Z" fill="none" stroke="#92400E" strokeWidth="8" />
              <line x1="400" y1="52" x2="400" y2="245" stroke="#92400E" strokeWidth="4.5" />
              <line x1="310" y1="162" x2="490" y2="162" stroke="#92400E" strokeWidth="4.5" />
              <rect x="296" y="242" width="208" height="12" rx="6" fill="#B45309" />
              {/* Leafy Green Curtains */}
              <path d="M294 65 Q332 100 312 180 Q302 225 292 252 L276 252 L276 65 Z" fill="#86EFAC" stroke="#059669" strokeWidth="2" />
              <path d="M506 65 Q468 100 488 180 Q498 225 508 252 L524 252 L524 65 Z" fill="#86EFAC" stroke="#059669" strokeWidth="2" />
            </g>

            {has('room-starlamp') && (
              <g className="animate-pop">
                <circle cx="400" cy="78" r="90" fill="url(#fireflyGlow)" />
                <line x1="400" y1="0" x2="400" y2="34" stroke="#92400E" strokeWidth="3" />
                <line x1="354" y1="0" x2="354" y2="48" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="446" y1="0" x2="446" y2="48" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
                <rect x="382" y="34" width="36" height="44" rx="14" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
                <circle cx="400" cy="56" r="8" fill="#F59E0B" />
                <circle cx="354" cy="56" r="10" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
                <circle cx="446" cy="56" r="10" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
              </g>
            )}

            {has('room-bookshelf') && (
              <g className="animate-pop" transform="translate(596, 118)">
                <rect x="0" y="0" width="136" height="198" rx="14" fill="#FEFCE8" stroke="#059669" strokeWidth="2.6" />
                <rect x="10" y="54" width="116" height="7" rx="3" fill="#86EFAC" />
                <rect x="10" y="114" width="116" height="7" rx="3" fill="#86EFAC" />
                <rect x="10" y="170" width="116" height="7" rx="3" fill="#86EFAC" />
                <rect x="18" y="18" width="14" height="36" rx="3" fill="#10B981" />
                <rect x="34" y="24" width="13" height="30" rx="3" fill="#F59E0B" />
                <rect x="49" y="16" width="15" height="38" rx="3" fill="#059669" />
                <rect x="66" y="22" width="13" height="32" rx="3" fill="#38BDF8" />
                <circle cx="102" cy="36" r="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
                <rect x="20" y="78" width="16" height="36" rx="3" fill="#34D399" />
                <rect x="38" y="84" width="14" height="30" rx="3" fill="#FBBF24" />
                <rect x="54" y="74" width="16" height="40" rx="3" fill="#14B8A6" />
                <rect x="84" y="84" width="32" height="30" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                <rect x="18" y="136" width="46" height="34" rx="8" fill="#DCFCE7" stroke="#10B981" strokeWidth="2" />
                <rect x="72" y="136" width="46" height="34" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              </g>
            )}

            {has('room-rug') && (
              <g className="animate-pop">
                <ellipse cx="400" cy="390" rx="175" ry="44" fill="#DCFCE7" stroke="#10B981" strokeWidth="4" strokeDasharray="10 6" />
                <ellipse cx="400" cy="390" rx="140" ry="31" fill="#86EFAC" opacity="0.55" />
                <circle cx="400" cy="390" r="10" fill="#FDE047" />
                <circle cx="386" cy="386" r="6" fill="#FFFFFF" />
                <circle cx="414" cy="386" r="6" fill="#FFFFFF" />
                <circle cx="394" cy="398" r="6" fill="#FFFFFF" />
                <circle cx="406" cy="398" r="6" fill="#FFFFFF" />
              </g>
            )}

            {has('room-sofa') && (
              <g className="animate-pop" transform="translate(52, 224)">
                <path d="M18 42 C18 4, 182 4, 182 42 L182 104 L18 104 Z" fill="#10B981" stroke="#047857" strokeWidth="2.8" />
                <rect x="16" y="84" width="168" height="44" rx="16" fill="#6EE7B7" stroke="#047857" strokeWidth="2.6" />
                <rect x="0" y="64" width="28" height="68" rx="14" fill="#059669" stroke="#047857" strokeWidth="2.6" />
                <rect x="172" y="64" width="28" height="68" rx="14" fill="#059669" stroke="#047857" strokeWidth="2.6" />
                <rect x="24" y="130" width="12" height="16" rx="4" fill="#92400E" />
                <rect x="164" y="130" width="12" height="16" rx="4" fill="#92400E" />
                <rect x="44" y="56" width="38" height="32" rx="10" transform="rotate(-8 63 72)" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                <circle cx="63" cy="72" r="7" fill="#F59E0B" />
              </g>
            )}

            {has('room-teatable') && (
              <g className="animate-pop" transform="translate(534, 286)">
                <rect x="24" y="42" width="10" height="72" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2" />
                <rect x="142" y="42" width="10" height="72" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2" />
                <ellipse cx="88" cy="36" rx="84" ry="22" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.6" />
                {/* Honey Jar */}
                <rect x="42" y="12" width="26" height="24" rx="8" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
                <rect x="45" y="7" width="20" height="7" rx="3" fill="#92400E" />
                {/* Fresh Green & Red Apples */}
                <circle cx="110" cy="24" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
                <circle cx="128" cy="26" r="9" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
              </g>
            )}

            {has('room-petcat') && (
              <g className="animate-pop" transform="translate(186, 336)">
                {/* Fluffy Squirrel Tail */}
                <path d="M62 56 C92 48, 96 14, 72 16 C56 18, 58 40, 62 56 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.2" />
                <ellipse cx="44" cy="56" rx="22" ry="18" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" />
                <ellipse cx="40" cy="58" rx="12" ry="11" fill="#FFEDD5" />
                <circle cx="36" cy="30" r="16" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" />
                <circle cx="24" cy="18" r="6" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
                <circle cx="48" cy="18" r="6" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
                <circle cx="31" cy="29" r="2.3" fill="#1E293B" />
                <circle cx="41" cy="29" r="2.3" fill="#1E293B" />
                <ellipse cx="36" cy="34" rx="3" ry="2" fill="#7C2D12" />
                {/* Acorn */}
                <ellipse cx="22" cy="58" rx="7" ry="8" fill="#B45309" stroke="#78350F" strokeWidth="1.6" />
                <path d="M15 54 Q22 48 29 54 Z" fill="#78350F" />
              </g>
            )}

            {has('room-petunicorn') && (
              <g className="animate-pop" transform="translate(656, 314)">
                {/* Cute Little Spotted Deer */}
                <rect x="26" y="74" width="8" height="24" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2" />
                <rect x="44" y="76" width="8" height="22" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2" />
                <rect x="58" y="74" width="8" height="24" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2" />
                <ellipse cx="48" cy="66" rx="25" ry="16" fill="#F59E0B" stroke="#92400E" strokeWidth="2.2" />
                <circle cx="44" cy="60" r="3" fill="#FEF3C7" />
                <circle cx="56" cy="64" r="3.5" fill="#FEF3C7" />
                <circle cx="36" cy="66" r="2.5" fill="#FEF3C7" />
                <ellipse cx="28" cy="40" rx="16" ry="13" fill="#F59E0B" stroke="#92400E" strokeWidth="2.2" />
                {/* Little Antlers */}
                <path d="M24 27 L20 12 M22 18 L15 16" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M34 27 L38 12 M36 18 L43 16" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="24" cy="39" r="2.5" fill="#1E293B" />
                <ellipse cx="17" cy="43" rx="3" ry="2" fill="#78350F" />
              </g>
            )}
          </svg>
        )}

        {/* Companion Character Standing Proudly Inside The Decorated Room! */}
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-[12%]">
          <CompanionAvatar className="h-[52%] sm:h-[56%] w-auto object-contain animate-mascot-float drop-shadow-md select-none" />
        </div>

        {/* Subtle Top-Left Room Progress Counter */}
        <div
          className={`absolute top-3 left-3 bg-white/92 backdrop-blur-xs border ${themeConfig.softBorder} rounded-xl px-3 py-1.5 text-xs font-extrabold text-[#2B1B27] tabular-nums shadow-xs`}
        >
          {roomMeta.roomBadgePrefix} & {childName} · {totalOwned}/{totalCatalog} món đồ
        </div>
      </div>
    </div>
  );
};

/** Clean miniature preview thumbnail for each themed Room catalog card */
export const RoomItemThumb: React.FC<{ itemId: CastleRoomItemId }> = ({ itemId }) => {
  const { profile, themeConfig } = usePersonalization();
  const theme = profile.theme;

  return (
    <div
      className={`w-16 h-16 rounded-2xl ${themeConfig.subtleBg} border ${themeConfig.softBorder} flex items-center justify-center shrink-0`}
    >
      <svg viewBox="0 0 64 64" className="w-13 h-13" aria-hidden="true">
        {theme === 'boy' ? (
          <>
            {itemId === 'room-rug' && (
              <g>
                <ellipse cx="32" cy="35" rx="24" ry="13" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.4" />
                <ellipse cx="32" cy="35" rx="16" ry="8" fill="none" stroke="#14B8A6" strokeWidth="1.4" strokeDasharray="4 3" />
                <path d="M32 28 L34 33 L39 33.5 L35 36.5 L36.5 41 L32 38.5 L27.5 41 L29 36.5 L25 33.5 L30 33 Z" fill="#FACC15" />
              </g>
            )}
            {itemId === 'room-starlamp' && (
              <g>
                <line x1="32" y1="6" x2="32" y2="20" stroke="#0284C7" strokeWidth="2.5" />
                <ellipse cx="32" cy="34" rx="22" ry="6" fill="none" stroke="#38BDF8" strokeWidth="2.4" />
                <circle cx="32" cy="34" r="12" fill="#FDE047" stroke="#0284C7" strokeWidth="2" />
              </g>
            )}
            {itemId === 'room-sofa' && (
              <g>
                <path d="M13 26 C13 14, 51 14, 51 26 L51 44 L13 44 Z" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
                <rect x="11" y="34" width="42" height="14" rx="5" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
                <rect x="6" y="30" width="9" height="19" rx="4" fill="#1E293B" stroke="#0284C7" strokeWidth="1.6" />
                <rect x="49" y="30" width="9" height="19" rx="4" fill="#1E293B" stroke="#0284C7" strokeWidth="1.6" />
              </g>
            )}
            {itemId === 'room-teatable' && (
              <g>
                <rect x="14" y="38" width="36" height="8" rx="3" fill="#CBD5E1" stroke="#0284C7" strokeWidth="1.8" />
                <rect x="16" y="18" width="22" height="18" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
                <circle cx="27" cy="27" r="5" fill="none" stroke="#2DD4BF" strokeWidth="1.5" />
                <path d="M46 16 C42 22, 42 32, 43 37 L49 37 C50 32, 50 22, 46 16 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
                <circle cx="46" cy="27" r="2" fill="#EF4444" />
              </g>
            )}
            {itemId === 'room-rainbow' && (
              <g>
                <circle cx="32" cy="32" r="24" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <ellipse cx="32" cy="34" rx="20" ry="6" transform="rotate(-18 32 34)" fill="none" stroke="#38BDF8" strokeWidth="3" />
                <circle cx="32" cy="34" r="10" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
                <line x1="14" y1="18" x2="22" y2="22" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}
            {itemId === 'room-petcat' && (
              <g>
                <line x1="32" y1="10" x2="32" y2="18" stroke="#0284C7" strokeWidth="2" />
                <circle cx="32" cy="10" r="3" fill="#FACC15" />
                <rect x="16" y="18" width="32" height="22" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                <rect x="21" y="23" width="22" height="11" rx="4" fill="#0F172A" />
                <circle cx="27" cy="28.5" r="2.2" fill="#2DD4BF" />
                <circle cx="37" cy="28.5" r="2.2" fill="#2DD4BF" />
                <rect x="20" y="42" width="24" height="14" rx="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
              </g>
            )}
            {itemId === 'room-bookshelf' && (
              <g>
                <rect x="14" y="10" width="36" height="44" rx="5" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.2" />
                <line x1="16" y1="28" x2="48" y2="28" stroke="#BAE6FD" strokeWidth="2.5" />
                <line x1="16" y1="42" x2="48" y2="42" stroke="#BAE6FD" strokeWidth="2.5" />
                <rect x="19" y="15" width="6" height="12" rx="1.5" fill="#0284C7" />
                <rect x="27" y="17" width="6" height="10" rx="1.5" fill="#14B8A6" />
                <rect x="35" y="14" width="7" height="13" rx="1.5" fill="#F59E0B" />
                <rect x="20" y="31" width="7" height="10" rx="1.5" fill="#38BDF8" />
                <rect x="29" y="30" width="7" height="11" rx="1.5" fill="#6366F1" />
              </g>
            )}
            {itemId === 'room-petunicorn' && (
              <g>
                <path d="M22 42 L14 52 L22 50 Z" fill="#0284C7" />
                <path d="M42 42 L50 52 L42 50 Z" fill="#0284C7" />
                <path d="M32 10 C21 21, 21 38, 23 50 L41 50 C43 38, 43 21, 32 10 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
                <path d="M32 10 C27 16, 25 21, 25 24 L39 24 C39 21, 37 16, 32 10 Z" fill="#0EA5E9" />
                <circle cx="32" cy="34" r="5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.6" />
                <path d="M27 50 Q32 58 37 50 Z" fill="#F59E0B" />
              </g>
            )}
          </>
        ) : theme === 'forest' ? (
          <>
            {itemId === 'room-rug' && (
              <g>
                <ellipse cx="32" cy="36" rx="24" ry="13" fill="#DCFCE7" stroke="#059669" strokeWidth="2.4" strokeDasharray="5 3" />
                <circle cx="32" cy="36" r="5" fill="#FDE047" />
              </g>
            )}
            {itemId === 'room-starlamp' && (
              <g>
                <line x1="32" y1="6" x2="32" y2="18" stroke="#92400E" strokeWidth="2.4" />
                <rect x="20" y="18" width="24" height="30" rx="10" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
                <circle cx="32" cy="33" r="5" fill="#F59E0B" />
              </g>
            )}
            {itemId === 'room-sofa' && (
              <g>
                <path d="M12 28 C12 16, 52 16, 52 28 L52 44 L12 44 Z" fill="#10B981" stroke="#047857" strokeWidth="2" />
                <rect x="10" y="34" width="44" height="14" rx="5" fill="#6EE7B7" stroke="#047857" strokeWidth="2" />
                <rect x="6" y="30" width="9" height="19" rx="4" fill="#059669" stroke="#047857" strokeWidth="1.8" />
                <rect x="49" y="30" width="9" height="19" rx="4" fill="#059669" stroke="#047857" strokeWidth="1.8" />
              </g>
            )}
            {itemId === 'room-teatable' && (
              <g>
                <rect x="18" y="36" width="5" height="18" rx="2" fill="#B45309" />
                <rect x="41" y="36" width="5" height="18" rx="2" fill="#B45309" />
                <ellipse cx="32" cy="34" rx="22" ry="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
                <rect x="24" y="18" width="16" height="14" rx="4" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
              </g>
            )}
            {itemId === 'room-rainbow' && (
              <g>
                <path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
                <path d="M15 44 A17 17 0 0 1 49 44" fill="none" stroke="#34D399" strokeWidth="5" strokeLinecap="round" />
                <path d="M20 44 A12 12 0 0 1 44 44" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
              </g>
            )}
            {itemId === 'room-petcat' && (
              <g>
                <circle cx="22" cy="22" r="5" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" />
                <circle cx="42" cy="22" r="5" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" />
                <ellipse cx="32" cy="36" rx="16" ry="14" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
                <circle cx="27" cy="34" r="2.2" fill="#1E293B" />
                <circle cx="37" cy="34" r="2.2" fill="#1E293B" />
              </g>
            )}
            {itemId === 'room-bookshelf' && (
              <g>
                <rect x="14" y="10" width="36" height="44" rx="5" fill="#FEFCE8" stroke="#059669" strokeWidth="2.2" />
                <line x1="16" y1="28" x2="48" y2="28" stroke="#86EFAC" strokeWidth="2.5" />
                <line x1="16" y1="42" x2="48" y2="42" stroke="#86EFAC" strokeWidth="2.5" />
                <rect x="19" y="15" width="6" height="12" rx="1.5" fill="#10B981" />
                <rect x="27" y="17" width="6" height="10" rx="1.5" fill="#F59E0B" />
                <rect x="35" y="14" width="7" height="13" rx="1.5" fill="#059669" />
              </g>
            )}
            {itemId === 'room-petunicorn' && (
              <g>
                <path d="M26 24 L22 12 M38 24 L42 12" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
                <ellipse cx="32" cy="38" rx="15" ry="12" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
                <circle cx="27" cy="36" r="2.2" fill="#1E293B" />
                <circle cx="37" cy="36" r="2.2" fill="#1E293B" />
              </g>
            )}
          </>
        ) : (
          <>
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
          </>
        )}
      </svg>
    </div>
  );
};
