import React from 'react';
import { ScienceVisualId } from '../types';

interface ScienceVisualProps {
  visualId: ScienceVisualId;
  className?: string;
}

/** Small numbered badge inside SVG scenes (never leaks answers) */
const NumBadge: React.FC<{ cx: number; cy: number; n: string; bg?: string }> = ({
  cx,
  cy,
  n,
  bg = '#10B981',
}) => (
  <g>
    <circle cx={cx} cy={cy} r={11} fill="#FFFFFF" stroke={bg} strokeWidth={2.2} />
    <text
      x={cx}
      y={cy + 4}
      textAnchor="middle"
      fontSize="11"
      fontWeight="800"
      fill={bg}
      fontFamily="Nunito, sans-serif"
    >
      {n}
    </text>
  </g>
);

/** Reusable cute Grade-2 child silhouette */
const CutePerson: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirt: string;
  pants?: string;
  hair?: string;
  skin?: string;
  isElder?: boolean;
  hasGlasses?: boolean;
  isGirl?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  shirt,
  pants = '#3B82F6',
  hair = '#334155',
  skin = '#FDE2C4',
  isElder = false,
  hasGlasses = false,
  isGirl = false,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {/* Legs / Pants */}
    <rect x={-10} y={24} width={8} height={18} rx={3.5} fill={pants} />
    <rect x={2} y={24} width={8} height={18} rx={3.5} fill={pants} />
    {/* Torso */}
    {isGirl ? (
      <path d="M-12 6 L12 6 L16 28 L-16 28 Z" fill={shirt} />
    ) : (
      <rect x={-13} y={6} width={26} height={21} rx={6} fill={shirt} />
    )}
    {/* Arms */}
    <rect x={-18} y={8} width={6} height={15} rx={3} fill={skin} />
    <rect x={12} y={8} width={6} height={15} rx={3} fill={skin} />
    {/* Head */}
    <circle cx={0} cy={-7} r={13} fill={skin} />
    {/* Hair */}
    <path
      d="M-13 -9 C-13 -21 13 -21 13 -9 C9 -14 -9 -14 -13 -9 Z"
      fill={isElder ? '#94A3B8' : hair}
    />
    {isGirl && (
      <>
        <circle cx={-13} cy={-12} r={4.5} fill={isElder ? '#94A3B8' : hair} />
        <circle cx={13} cy={-12} r={4.5} fill={isElder ? '#94A3B8' : hair} />
      </>
    )}
    {/* Eyes & smile */}
    <circle cx={-4.5} cy={-7} r={1.6} fill="#1E293B" />
    <circle cx={4.5} cy={-7} r={1.6} fill="#1E293B" />
    {hasGlasses && (
      <g stroke="#475569" strokeWidth={1.2} fill="none">
        <circle cx={-4.5} cy={-7} r={3.5} />
        <circle cx={4.5} cy={-7} r={3.5} />
        <line x1={-1} y1={-7} x2={1} y2={-7} />
      </g>
    )}
    <path d="M-3.5 -2 Q0 1.5 3.5 -2" stroke="#B45309" strokeWidth={1.5} fill="none" strokeLinecap="round" />
  </g>
);

export const ScienceVisual: React.FC<ScienceVisualProps> = ({
  visualId,
  className = 'w-full max-w-[460px] mx-auto',
}) => {
  const renderScene = () => {
    switch (visualId) {
      /* ================= CHỦ ĐỀ 1: GIA ĐÌNH ================= */
      case 'family-park':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Gia đình Hoa đi chơi công viên">
            <defs>
              <linearGradient id="skyPark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
            </defs>
            <rect width="420" height="220" rx="18" fill="url(#skyPark)" />
            {/* Sun & Clouds */}
            <circle cx="52" cy="40" r="20" fill="#FDE047" />
            <ellipse cx="145" cy="36" rx="28" ry="12" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="320" cy="44" rx="34" ry="13" fill="#FFFFFF" opacity="0.9" />
            {/* Park ground & path */}
            <rect x="0" y="135" width="420" height="85" fill="#86EFAC" />
            <path d="M60 220 Q200 155 340 220 Z" fill="#FDE68A" />
            {/* Trees */}
            <rect x="26" y="88" width="14" height="52" fill="#92400E" />
            <circle cx="33" cy="74" r="30" fill="#22C55E" />
            <rect x="372" y="85" width="14" height="55" fill="#92400E" />
            <circle cx="379" cy="70" r="32" fill="#16A34A" />
            {/* Bench for grandparents */}
            <rect x="262" y="138" width="96" height="12" rx="4" fill="#D97706" />
            <rect x="268" y="150" width="8" height="22" fill="#92400E" />
            <rect x="344" y="150" width="8" height="22" fill="#92400E" />
            {/* Grandparents (Row 1 - Elder) */}
            <CutePerson x={290} y={120} scale={0.85} shirt="#A855F7" pants="#475569" isElder isGirl />
            <CutePerson x={332} y={120} scale={0.88} shirt="#38BDF8" pants="#78350F" isElder hasGlasses />
            {/* Mother, Little brother, Father, Hoa taking photo */}
            <CutePerson x={102} y={136} scale={0.95} shirt="#EF4444" pants="#2563EB" isGirl />
            <CutePerson x={144} y={158} scale={0.68} shirt="#14B8A6" pants="#1D4ED8" />
            <CutePerson x={188} y={132} scale={1} shirt="#F8FAFC" pants="#1E3A8A" hasGlasses />
            <CutePerson x={236} y={154} scale={0.78} shirt="#FACC15" pants="#FDE047" isGirl />
            {/* Camera in Hoa's hand */}
            <rect x={218} y={150} width={14} height={9} rx={2} fill="#334155" />
            <circle cx={225} cy={154.5} r={2.5} fill="#38BDF8" />
          </svg>
        );

      case 'family-tree':
        return (
          <svg viewBox="0 0 420 230" className="w-full h-auto rounded-2xl" role="img" aria-label="Sơ đồ các thế hệ trong gia đình Hoa">
            <rect width="420" height="230" rx="18" fill="#ECFDF5" />
            {/* Connecting lines */}
            <line x1="160" y1="54" x2="260" y2="54" stroke="#F43F5E" strokeWidth="3" strokeDasharray="5 4" />
            <line x1="210" y1="54" x2="210" y2="115" stroke="#10B981" strokeWidth="3" />
            <line x1="150" y1="115" x2="270" y2="115" stroke="#F43F5E" strokeWidth="3" strokeDasharray="5 4" />
            <line x1="210" y1="115" x2="210" y2="178" stroke="#10B981" strokeWidth="3" />
            <line x1="150" y1="178" x2="270" y2="178" stroke="#10B981" strokeWidth="3" />
            {/* Hearts */}
            <circle cx="210" cy="54" r="9" fill="#FB7185" />
            <circle cx="210" cy="115" r="9" fill="#FB7185" />
            {/* Generation 1: Grandparents */}
            <circle cx="152" cy="54" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
            <CutePerson x={152} y={54} scale={0.55} shirt="#38BDF8" isElder hasGlasses />
            <circle cx="268" cy="54" r="24" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
            <CutePerson x={268} y={54} scale={0.55} shirt="#A855F7" isElder isGirl />
            {/* Generation 2: Parents */}
            <circle cx="152" cy="115" r="24" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="3" />
            <CutePerson x={152} y={115} scale={0.55} shirt="#EF4444" isGirl />
            <circle cx="268" cy="115" r="24" fill="#E0E7FF" stroke="#6366F1" strokeWidth="3" />
            <CutePerson x={268} y={115} scale={0.55} shirt="#F8FAFC" hasGlasses />
            {/* Generation 3: Children */}
            <circle cx="152" cy="178" r="24" fill="#FEF9C3" stroke="#EAB308" strokeWidth="3" />
            <CutePerson x={152} y={178} scale={0.52} shirt="#FACC15" isGirl />
            <circle cx="268" cy="178" r="24" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="3" />
            <CutePerson x={268} y={178} scale={0.48} shirt="#14B8A6" />
            {/* Row badges 1, 2, 3 */}
            <NumBadge cx={52} cy={54} n="1" bg="#F59E0B" />
            <NumBadge cx={52} cy={115} n="2" bg="#3B82F6" />
            <NumBadge cx={52} cy={178} n="3" bg="#10B981" />
          </svg>
        );

      case 'family-care-situations':
        return (
          <svg viewBox="0 0 420 210" className="w-full h-auto rounded-2xl" role="img" aria-label="Tình huống quan tâm chia sẻ trong gia đình">
            <rect width="420" height="210" rx="18" fill="#FFF7ED" />
            {/* Panel 1: Mother returning late with groceries */}
            <rect x="12" y="14" width="192" height="182" rx="14" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
            <circle cx="46" cy="48" r="16" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.5" />
            <line x1="46" y1="48" x2="46" y2="36" stroke="#1E293B" strokeWidth="2" />
            <line x1="46" y1="48" x2="46" y2="59" stroke="#EF4444" strokeWidth="2" />
            <CutePerson x={115} y={114} scale={0.9} shirt="#F97316" pants="#EA580C" isGirl />
            {/* Grocery bag */}
            <rect x={132} y={124} width={22} height={26} rx={4} fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} />
            <circle cx={143} cy={121} r={6} fill="#22C55E" />
            <CutePerson x={64} y={136} scale={0.68} shirt="#F472B6" isGirl />
            <CutePerson x={168} y={136} scale={0.68} shirt="#38BDF8" />
            <NumBadge cx={108} cy={180} n="1" bg="#F97316" />
            {/* Panel 2: Grandpa with newspaper & friend inviting to play */}
            <rect x="216" y="14" width="192" height="182" rx="14" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="2" />
            {/* Armchair */}
            <rect x="232" y="106" width="54" height="52" rx="10" fill="#22C55E" />
            <CutePerson x={259} y={114} scale={0.82} shirt="#BAE6FD" pants="#64748B" isElder />
            {/* Newspaper */}
            <rect x="278" y="102" width="28" height="24" rx="3" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="283" y1="110" x2="301" y2="110" stroke="#64748B" strokeWidth="2" />
            <line x1="283" y1="117" x2="298" y2="117" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Boy deciding & friend at door */}
            <CutePerson x={338} y={126} scale={0.76} shirt="#FACC15" pants="#1D4ED8" />
            <rect x="366" y="50" width="32" height="108" rx="4" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
            <CutePerson x={382} y={118} scale={0.65} shirt="#FB923C" />
            <NumBadge cx={312} cy={180} n="2" bg="#10B981" />
          </svg>
        );

      case 'jobs-gallery':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Các nghề nghiệp của người lớn">
            <rect width="420" height="220" rx="18" fill="#F0F9FF" />
            {/* 6 tiles: 2x3 */}
            {/* 1. Fisherman casting net */}
            <rect x="12" y="12" width="124" height="92" rx="12" fill="#BAE6FD" />
            <rect x="12" y="72" width="124" height="32" rx="10" fill="#38BDF8" />
            <path d="M24 78 Q55 92 86 78 Z" fill="#B45309" />
            <CutePerson x={52} y={56} scale={0.55} shirt="#22C55E" />
            <ellipse cx="102" cy="54" rx="22" ry="18" fill="none" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="3 2" />
            <NumBadge cx={28} cy={28} n="1" bg="#0284C7" />

            {/* 2. Navy soldier at island milestone */}
            <rect x="148" y="12" width="124" height="92" rx="12" fill="#DBEAFE" />
            <rect x="164" y="34" width="30" height="58" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <polygon points="179,42 182,50 190,50 183,55 186,62 179,57 172,62 175,55 168,50 176,50" fill="#EF4444" />
            <CutePerson x={228} y={64} scale={0.65} shirt="#FFFFFF" pants="#1E3A8A" />
            <rect x="216" y="42" width="24" height="6" rx="2" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
            <NumBadge cx={164} cy={28} n="2" bg="#2563EB" />

            {/* 3. Garment worker sewing */}
            <rect x="284" y="12" width="124" height="92" rx="12" fill="#ECFEFF" />
            <rect x="296" y="70" width="100" height="24" rx="4" fill="#94A3B8" />
            <rect x="304" y="48" width="26" height="22" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
            <CutePerson x={356} y={56} scale={0.6} shirt="#0EA5E9" isGirl />
            <NumBadge cx={300} cy={28} n="3" bg="#0891B2" />

            {/* 4. Conical hat maker */}
            <rect x="12" y="114" width="124" height="92" rx="12" fill="#FEF3C7" />
            <CutePerson x={86} y={160} scale={0.62} shirt="#A855F7" isGirl />
            <polygon points="56,144 30,178 82,178" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
            <NumBadge cx={28} cy={130} n="4" bg="#D97706" />

            {/* 5. Farmer harvesting rice */}
            <rect x="148" y="114" width="124" height="92" rx="12" fill="#FEF9C3" />
            <rect x="148" y="162" width="124" height="44" rx="10" fill="#EAB308" />
            <CutePerson x={212} y={154} scale={0.62} shirt="#92400E" pants="#78350F" />
            <NumBadge cx={164} cy={130} n="5" bg="#CA8A04" />

            {/* 6. Fruit vendor stall */}
            <rect x="284" y="114" width="124" height="92" rx="12" fill="#FEE2E2" />
            <rect x="292" y="120" width="108" height="16" rx="4" fill="#EF4444" />
            <CutePerson x={346} y={158} scale={0.56} shirt="#38BDF8" />
            <rect x="294" y="172" width="104" height="26" rx="5" fill="#B45309" />
            <circle cx="312" cy="170" r="7" fill="#22C55E" />
            <circle cx="332" cy="170" r="7" fill="#F97316" />
            <circle cx="354" cy="170" r="7" fill="#FACC15" />
            <circle cx="378" cy="170" r="7" fill="#EF4444" />
            <NumBadge cx={300} cy={130} n="6" bg="#DC2626" />
          </svg>
        );

      case 'volunteer-work':
        return (
          <svg viewBox="0 0 420 210" className="w-full h-auto rounded-2xl" role="img" aria-label="Các công việc tình nguyện không nhận lương">
            <rect width="420" height="210" rx="18" fill="#F0FDF4" />
            {/* 1. Youth volunteers repairing road */}
            <rect x="12" y="14" width="124" height="182" rx="14" fill="#DCFCE7" stroke="#4ADE80" strokeWidth="2" />
            <rect x="12" y="138" width="124" height="58" rx="12" fill="#A8A29E" />
            <CutePerson x={52} y={116} scale={0.72} shirt="#2563EB" pants="#78350F" />
            <CutePerson x={96} y={120} scale={0.68} shirt="#2563EB" pants="#475569" isGirl />
            <line x1="64" y1="120" x2="78" y2="156" stroke="#78350F" strokeWidth="3.5" />
            <NumBadge cx={74} cy={176} n="1" bg="#2563EB" />

            {/* 2. Free medical checkup */}
            <rect x="148" y="14" width="124" height="182" rx="14" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="2" />
            <rect x="184" y="28" width="52" height="36" rx="6" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
            <rect x="206" y="34" width="8" height="24" fill="#EF4444" />
            <rect x="198" y="42" width="24" height="8" fill="#EF4444" />
            <CutePerson x={182} y={122} scale={0.68} shirt="#FACC15" />
            <CutePerson x={238} y={118} scale={0.74} shirt="#FFFFFF" pants="#64748B" />
            <rect x="166" y="140" width="88" height="16" rx="4" fill="#E2E8F0" />
            <NumBadge cx={210} cy={176} n="2" bg="#EF4444" />

            {/* 3. Charity classroom */}
            <rect x="284" y="14" width="124" height="182" rx="14" fill="#FEF9C3" stroke="#FCD34D" strokeWidth="2" />
            <rect x="298" y="34" width="96" height="52" rx="6" fill="#15803D" stroke="#92400E" strokeWidth="3" />
            <line x1="312" y1="54" x2="378" y2="54" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="312" y1="68" x2="362" y2="68" stroke="#BBF7D0" strokeWidth="2" strokeLinecap="round" />
            <CutePerson x={312} y={112} scale={0.62} shirt="#38BDF8" isGirl />
            <CutePerson x={352} y={134} scale={0.55} shirt="#F97316" />
            <CutePerson x={384} y={134} scale={0.55} shirt="#EC4899" isGirl />
            <NumBadge cx={346} cy={176} n="3" bg="#D97706" />
          </svg>
        );

      case 'food-poisoning':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Các nguy cơ gây ngộ độc ở nhà">
            <rect width="420" height="215" rx="18" fill="#FFFBEB" />
            {/* 1. Moldy fruit & bread */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
            <ellipse cx="96" cy="58" rx="42" ry="20" fill="#D97706" />
            <circle cx="80" cy="52" r="6" fill="#84CC16" opacity="0.85" />
            <circle cx="106" cy="60" r="7" fill="#65A30D" opacity="0.85" />
            <circle cx="122" cy="50" r="5" fill="#A3E635" opacity="0.85" />
            <circle cx="164" cy="64" r="16" fill="#FB923C" />
            <circle cx="170" cy="60" r="8" fill="#BEF264" />
            <NumBadge cx={28} cy={28} n="1" bg="#D97706" />

            {/* 2. Dish soap bottle next to cooking oil */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="2" />
            <rect x="270" y="34" width="32" height="54" rx="8" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
            <rect x="280" y="24" width="12" height="10" rx="2" fill="#EF4444" />
            <circle cx="286" cy="62" r="8" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
            <path d="M282 58 L290 66 M290 58 L282 66" stroke="#EF4444" strokeWidth="2" />
            <rect x="322" y="34" width="32" height="54" rx="8" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
            <rect x="332" y="24" width="12" height="10" rx="2" fill="#F59E0B" />
            <NumBadge cx={232} cy={28} n="2" bg="#EF4444" />

            {/* 3. Uncovered food with flies */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
            <rect x="42" y="158" width="132" height="28" rx="6" fill="#D97706" />
            <ellipse cx="88" cy="156" rx="26" ry="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="88" cy="153" r="8" fill="#22C55E" />
            <ellipse cx="142" cy="156" rx="24" ry="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <ellipse cx="142" cy="153" rx="12" ry="5" fill="#EF4444" />
            {/* Flies */}
            <circle cx="82" cy="134" r="3" fill="#1E293B" />
            <circle cx="138" cy="130" r="3" fill="#1E293B" />
            <path d="M76 138 Q84 128 96 136" stroke="#64748B" strokeWidth="1.2" fill="none" strokeDasharray="2 2" />
            <path d="M130 136 Q142 124 154 134" stroke="#64748B" strokeWidth="1.2" fill="none" strokeDasharray="2 2" />
            <NumBadge cx={28} cy={128} n="3" bg="#F97316" />

            {/* 4. Medicine cabinet mixed with candy jar */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
            <rect x="264" y="120" width="96" height="76" rx="6" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
            <line x1="264" y1="158" x2="360" y2="158" stroke="#94A3B8" strokeWidth="2" />
            <rect x="278" y="132" width="14" height="22" rx="3" fill="#3B82F6" />
            <rect x="300" y="136" width="14" height="18" rx="3" fill="#EF4444" />
            <rect x="322" y="132" width="18" height="22" rx="3" fill="#10B981" />
            {/* Candy jar inside */}
            <rect x="282" y="166" width="28" height="24" rx="6" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.5" />
            <circle cx="290" cy="180" r="4" fill="#F43F5E" />
            <circle cx="301" cy="182" r="4" fill="#FACC15" />
            <circle cx="296" cy="173" r="4" fill="#A855F7" />
            <NumBadge cx={232} cy={128} n="4" bg="#3B82F6" />
          </svg>
        );

      case 'safe-storage':
        return (
          <svg viewBox="0 0 420 205" className="w-full h-auto rounded-2xl" role="img" aria-label="Ba vị trí bảo quản đồ dùng và thức ăn an toàn">
            <rect width="420" height="205" rx="18" fill="#F0FDF4" />
            {/* A: Chemical cabinet with lock */}
            <rect x="22" y="34" width="112" height="130" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
            <rect x="44" y="64" width="24" height="58" rx="5" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <rect x="82" y="76" width="22" height="46" rx="5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            <rect x="108" y="106" width="16" height="16" rx="3" fill="#EF4444" />
            <NumBadge cx={78} cy={180} n="A" bg="#D97706" />

            {/* B: Refrigerator */}
            <rect x="154" y="24" width="112" height="140" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="154" y1="78" x2="266" y2="78" stroke="#0284C7" strokeWidth="2.5" />
            <rect x="166" y="42" width="6" height="24" rx="3" fill="#0369A1" />
            <rect x="166" y="92" width="6" height="34" rx="3" fill="#0369A1" />
            <circle cx="218" cy="116" r="14" fill="#22C55E" opacity="0.85" />
            <circle cx="238" cy="126" r="10" fill="#EF4444" opacity="0.85" />
            <NumBadge cx={210} cy={180} n="B" bg="#0284C7" />

            {/* C: Medicine cabinet with red cross */}
            <rect x="286" y="38" width="112" height="126" rx="12" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.5" />
            <rect x="336" y="16" width="12" height="28" fill="#EF4444" />
            <rect x="328" y="24" width="28" height="12" fill="#EF4444" />
            <line x1="286" y1="102" x2="398" y2="102" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="304" y="62" width="20" height="32" rx="4" fill="#3B82F6" />
            <rect x="336" y="68" width="22" height="26" rx="4" fill="#10B981" />
            <rect x="312" y="118" width="58" height="24" rx="4" fill="#FEE2E2" stroke="#F87171" strokeWidth="1.5" />
            <NumBadge cx={342} cy={180} n="C" bg="#EF4444" />
          </svg>
        );

      case 'clean-house-steps':
        return (
          <svg viewBox="0 0 420 200" className="w-full h-auto rounded-2xl" role="img" aria-label="Các bước giữ sạch nhà ở">
            <rect width="420" height="200" rx="18" fill="#EFF6FF" />
            {/* 1. Dump into yellow trash bin */}
            <rect x="14" y="16" width="122" height="168" rx="14" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
            <rect x="28" y="96" width="32" height="46" rx="5" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <CutePerson x={92} y={96} scale={0.7} shirt="#38BDF8" pants="#F97316" />
            <NumBadge cx={75} cy={166} n="1" bg="#2563EB" />
            {/* 2. Sweeping with broom */}
            <rect x="149" y="16" width="122" height="168" rx="14" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
            <CutePerson x={206} y={92} scale={0.72} shirt="#38BDF8" pants="#F97316" />
            <line x1="186" y1="78" x2="226" y2="136" stroke="#0EA5E9" strokeWidth="3.5" />
            <polygon points="218,132 238,132 242,146 214,146" fill="#F59E0B" />
            <NumBadge cx={210} cy={166} n="2" bg="#0284C7" />
            {/* 3. Dustpan collecting trash */}
            <rect x="284" y="16" width="122" height="168" rx="14" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
            <line x1="345" y1="54" x2="345" y2="112" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M316 112 L374 112 L366 144 L324 144 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
            <circle cx="342" cy="130" r="5" fill="#94A3B8" />
            <circle cx="354" cy="134" r="4" fill="#EF4444" />
            <NumBadge cx={345} cy={166} n="3" bg="#16A34A" />
          </svg>
        );

      /* ================= CHỦ ĐỀ 2: TRƯỜNG HỌC ================= */
      case 'opening-day':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Hoạt động trong lễ khai giảng">
            <rect width="420" height="215" rx="18" fill="#EFF6FF" />
            {/* Stage red backdrop */}
            <rect x="16" y="16" width="236" height="182" rx="14" fill="#FEE2E2" stroke="#F87171" strokeWidth="2" />
            <rect x="30" y="28" width="208" height="62" rx="8" fill="#DC2626" />
            {/* School drum on stage */}
            <ellipse cx="134" cy="132" rx="34" ry="26" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
            <ellipse cx="152" cy="132" rx="16" ry="24" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
            {/* Principal striking drum */}
            <CutePerson x={80} y={130} scale={0.85} shirt="#22C55E" pants="#15803D" isGirl />
            <line x1="94" y1="130" x2="148" y2="132" stroke="#78350F" strokeWidth="3.5" />
            {/* Red flag with gold star */}
            <line x1="200" y1="96" x2="200" y2="180" stroke="#78350F" strokeWidth="3" />
            <rect x="200" y="96" width="34" height="24" fill="#EF4444" />
            <polygon points="217,101 219,107 225,107 220,111 222,116 217,113 212,116 214,111 209,107 215,107" fill="#FDE047" />
            {/* Right column: Grade 1 welcome & dancing */}
            <rect x="264" y="16" width="140" height="86" rx="12" fill="#FEF9C3" stroke="#FACC15" strokeWidth="2" />
            <CutePerson x={302} y={62} scale={0.58} shirt="#FFFFFF" pants="#3B82F6" />
            <CutePerson x={342} y={56} scale={0.65} shirt="#FACC15" isGirl />
            <CutePerson x={378} y={62} scale={0.55} shirt="#FFFFFF" pants="#3B82F6" isGirl />
            <NumBadge cx={280} cy={32} n="1" bg="#D97706" />

            <rect x="264" y="112" width="140" height="86" rx="12" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2" />
            <CutePerson x={302} y={156} scale={0.56} shirt="#EC4899" isGirl />
            <CutePerson x={342} y={154} scale={0.58} shirt="#FACC15" isGirl />
            <CutePerson x={380} y={156} scale={0.56} shirt="#EC4899" isGirl />
            <NumBadge cx={280} cy={128} n="2" bg="#DB2777" />
          </svg>
        );

      case 'book-festival':
        return (
          <svg viewBox="0 0 420 210" className="w-full h-auto rounded-2xl" role="img" aria-label="Ngày hội đọc sách của chúng em">
            <rect width="420" height="210" rx="18" fill="#FFF7ED" />
            {/* Display table with colorful books */}
            <rect x="46" y="132" width="328" height="44" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2.5" />
            <rect x="74" y="114" width="38" height="22" rx="3" fill="#3B82F6" />
            <rect x="122" y="112" width="40" height="24" rx="3" fill="#EF4444" />
            <rect x="174" y="116" width="36" height="20" rx="3" fill="#10B981" />
            <rect x="224" y="112" width="40" height="24" rx="3" fill="#F59E0B" />
            <rect x="278" y="114" width="38" height="22" rx="3" fill="#8B5CF6" />
            {/* Bookshelf in background */}
            <rect x="308" y="20" width="88" height="78" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <line x1="308" y1="58" x2="396" y2="58" stroke="#D97706" strokeWidth="2" />
            <rect x="318" y="30" width="16" height="26" rx="2" fill="#EC4899" />
            <rect x="340" y="30" width="16" height="26" rx="2" fill="#38BDF8" />
            <rect x="362" y="30" width="16" height="26" rx="2" fill="#22C55E" />
            {/* Students reading & sharing books */}
            <CutePerson x={96} y={84} scale={0.78} shirt="#FFFFFF" pants="#3B82F6" />
            <CutePerson x={174} y={84} scale={0.78} shirt="#FFFFFF" pants="#0EA5E9" isGirl />
            <CutePerson x={246} y={84} scale={0.78} shirt="#FFFFFF" pants="#3B82F6" />
            {/* Open book icon above */}
            <path d="M168 38 Q192 24 210 38 Q228 24 252 38 L252 60 Q228 48 210 60 Q192 48 168 60 Z" fill="#FFFFFF" stroke="#F97316" strokeWidth="2.5" />
            <line x1="210" y1="38" x2="210" y2="60" stroke="#F97316" strokeWidth="2" />
          </svg>
        );

      case 'school-safety':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Tình huống an toàn và nguy hiểm khi ở trường">
            <rect width="420" height="220" rx="18" fill="#F0F9FF" />
            {/* 1. Pushing near hot soup tray */}
            <rect x="12" y="12" width="124" height="92" rx="12" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
            <CutePerson x={46} y={62} scale={0.6} shirt="#FFFFFF" pants="#2563EB" isGirl />
            <rect x="18" y="58" width="24" height="6" rx="2" fill="#94A3B8" />
            <CutePerson x={82} y={66} scale={0.56} shirt="#FFFFFF" pants="#0284C7" isGirl />
            <CutePerson x={112} y={66} scale={0.56} shirt="#FFFFFF" pants="#0284C7" />
            <NumBadge cx={28} cy={28} n="1" bg="#EF4444" />

            {/* 2. Running around swimming pool */}
            <rect x="148" y="12" width="124" height="92" rx="12" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
            <rect x="156" y="68" width="108" height="28" rx="6" fill="#0EA5E9" />
            <CutePerson x={188} y={54} scale={0.55} shirt="#F43F5E" isGirl />
            <CutePerson x={228} y={54} scale={0.55} shirt="#22C55E" />
            <NumBadge cx={164} cy={28} n="2" bg="#EF4444" />

            {/* 3. Playing spinning tops with whipping cords */}
            <rect x="284" y="12" width="124" height="92" rx="12" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="2" />
            <CutePerson x={324} y={58} scale={0.56} shirt="#FFFFFF" pants="#2563EB" />
            <CutePerson x={374} y={58} scale={0.56} shirt="#FFFFFF" pants="#2563EB" />
            <path d="M332 62 Q350 40 368 74" stroke="#78350F" strokeWidth="2" fill="none" />
            <polygon points="350,86 344,76 356,76" fill="#EF4444" />
            <NumBadge cx={300} cy={28} n="3" bg="#F97316" />

            {/* 4. Playing chess on park bench */}
            <rect x="12" y="114" width="124" height="92" rx="12" fill="#DCFCE7" stroke="#4ADE80" strokeWidth="2" />
            <rect x="52" y="156" width="44" height="24" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
            <rect x="52" y="156" width="11" height="12" fill="#334155" />
            <rect x="74" y="156" width="11" height="12" fill="#334155" />
            <rect x="63" y="168" width="11" height="12" fill="#334155" />
            <CutePerson x={38} y={162} scale={0.54} shirt="#FFFFFF" pants="#0284C7" />
            <CutePerson x={110} y={162} scale={0.54} shirt="#FFFFFF" pants="#0284C7" isGirl />
            <NumBadge cx={28} cy={130} n="4" bg="#16A34A" />

            {/* 5. Spraying water near friend's face in garden */}
            <rect x="148" y="114" width="124" height="92" rx="12" fill="#ECFDF5" stroke="#34D399" strokeWidth="2" />
            <CutePerson x={182} y={164} scale={0.55} shirt="#1E3A8A" isGirl />
            <CutePerson x={236} y={164} scale={0.55} shirt="#1E3A8A" />
            <path d="M196 160 L224 150 M196 164 L224 162" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
            <NumBadge cx={164} cy={130} n="5" bg="#EF4444" />

            {/* 6. Plugging into electrical socket */}
            <rect x="284" y="114" width="124" height="92" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="2" />
            <rect x="358" y="146" width="22" height="26" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <circle cx="365" cy="158" r="2.2" fill="#1E293B" />
            <circle cx="373" cy="158" r="2.2" fill="#1E293B" />
            <CutePerson x={324} y={162} scale={0.58} shirt="#FFFFFF" pants="#2563EB" />
            <path d="M369 132 L363 142 L371 142 L366 150" stroke="#EF4444" strokeWidth="2" fill="none" />
            <NumBadge cx={300} cy={130} n="6" bg="#DC2626" />
          </svg>
        );

      case 'school-hygiene':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Giữ vệ sinh trường học">
            <rect width="420" height="215" rx="18" fill="#ECFDF5" />
            {/* 1. Running on wet hallway floor */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <polygon points="36,88 54,54 72,88" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <ellipse cx="106" cy="84" rx="34" ry="8" fill="#38BDF8" opacity="0.6" />
            <CutePerson x={112} y={56} scale={0.56} shirt="#FFFFFF" pants="#3B82F6" />
            <CutePerson x={164} y={58} scale={0.56} shirt="#FFFFFF" pants="#0284C7" isGirl />
            <NumBadge cx={28} cy={28} n="1" bg="#EF4444" />

            {/* 2. Littering milk carton in schoolyard */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#FEE2E2" stroke="#F87171" strokeWidth="2" />
            <CutePerson x={274} y={56} scale={0.58} shirt="#FFFFFF" pants="#0284C7" />
            <rect x="292" y="78" width="14" height="10" rx="2" fill="#EF4444" transform="rotate(20 299 83)" />
            <CutePerson x={346} y={58} scale={0.58} shirt="#FFFFFF" pants="#0284C7" isGirl />
            <NumBadge cx={232} cy={28} n="2" bg="#EF4444" />

            {/* 3. Sweeping & stacking chairs neatly */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
            <CutePerson x={64} y={158} scale={0.56} shirt="#FFFFFF" pants="#0284C7" isGirl />
            <line x1="76" y1="156" x2="90" y2="190" stroke="#B45309" strokeWidth="3" />
            <CutePerson x={138} y={158} scale={0.56} shirt="#FFFFFF" pants="#0284C7" />
            <rect x="150" y="156" width="20" height="22" rx="3" fill="#EF4444" />
            <NumBadge cx={28} cy={128} n="3" bg="#16A34A" />

            {/* 4. Watering flower bed & planting trees */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" />
            <ellipse cx="312" cy="182" rx="46" ry="14" fill="#16A34A" />
            <circle cx="292" cy="176" r="6" fill="#FACC15" />
            <circle cx="312" cy="174" r="6" fill="#F43F5E" />
            <circle cx="332" cy="178" r="6" fill="#FB923C" />
            <CutePerson x={256} y={156} scale={0.54} shirt="#FFFFFF" pants="#0284C7" />
            <CutePerson x={368} y={156} scale={0.54} shirt="#FFFFFF" pants="#0284C7" isGirl />
            <NumBadge cx={232} cy={128} n="4" bg="#059669" />
          </svg>
        );

      /* ================= CHỦ ĐỀ 3: CỘNG ĐỒNG ĐỊA PHƯƠNG ================= */
      case 'goods-shopping':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Các nơi mua bán hàng hoá">
            <rect width="420" height="215" rx="18" fill="#F0FDFA" />
            {/* 1. Supermarket shelves & cart */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#FFFFFF" stroke="#5EEAD4" strokeWidth="2" />
            <rect x="28" y="34" width="70" height="54" rx="6" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <line x1="28" y1="52" x2="98" y2="52" stroke="#3B82F6" strokeWidth="1.5" />
            <line x1="28" y1="70" x2="98" y2="70" stroke="#3B82F6" strokeWidth="1.5" />
            <rect x="34" y="38" width="12" height="12" fill="#22C55E" />
            <rect x="52" y="38" width="12" height="12" fill="#F59E0B" />
            <rect x="70" y="38" width="18" height="12" fill="#EF4444" />
            <CutePerson x={136} y={58} scale={0.58} shirt="#F97316" />
            <rect x="156" y="66" width="30" height="20" rx="3" fill="none" stroke="#475569" strokeWidth="2" />
            <circle cx="162" cy="90" r="4" fill="#334155" />
            <circle cx="180" cy="90" r="4" fill="#334155" />
            <NumBadge cx={28} cy={28} n="1" bg="#0D9488" />

            {/* 2. Traditional market with umbrellas */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="2" />
            <path d="M236 52 Q276 22 316 52 Z" fill="#10B981" />
            <line x1="276" y1="52" x2="276" y2="92" stroke="#78350F" strokeWidth="2.5" />
            <path d="M320 52 Q358 22 396 52 Z" fill="#38BDF8" />
            <line x1="358" y1="52" x2="358" y2="92" stroke="#78350F" strokeWidth="2.5" />
            <rect x="244" y="76" width="64" height="16" rx="4" fill="#F87171" />
            <rect x="328" y="76" width="60" height="16" rx="4" fill="#22C55E" />
            <NumBadge cx={232} cy={28} n="2" bg="#D97706" />

            {/* 3. Bakery shop */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
            <rect x="34" y="136" width="76" height="54" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
            <ellipse cx="56" cy="154" rx="12" ry="6" fill="#D97706" />
            <ellipse cx="86" cy="154" rx="12" ry="6" fill="#D97706" />
            <ellipse cx="70" cy="174" rx="16" ry="7" fill="#F59E0B" />
            <CutePerson x={142} y={160} scale={0.56} shirt="#F59E0B" />
            <CutePerson x={176} y={166} scale={0.48} shirt="#38BDF8" />
            <NumBadge cx={28} cy={128} n="3" bg="#E11D48" />

            {/* 4. Floating market on boats */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
            <rect x="216" y="156" width="192" height="46" rx="10" fill="#0EA5E9" />
            <path d="M236 168 Q276 190 316 168 Z" fill="#92400E" />
            <circle cx="264" cy="162" r="7" fill="#FACC15" />
            <circle cx="280" cy="162" r="7" fill="#22C55E" />
            <path d="M318 176 Q356 194 394 176 Z" fill="#B45309" />
            <circle cx="348" cy="170" r="7" fill="#F97316" />
            <circle cx="364" cy="170" r="7" fill="#EF4444" />
            <NumBadge cx={232} cy={128} n="4" bg="#0284C7" />
          </svg>
        );

      case 'transport-modes':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Bốn loại phương tiện giao thông">
            <rect width="420" height="215" rx="18" fill="#EFF6FF" />
            {/* 1. Airplane */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#BAE6FD" />
            <path d="M52 60 L158 46 Q172 48 164 58 L62 70 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
            <polygon points="104,54 84,32 100,32 124,52" fill="#38BDF8" />
            <polygon points="102,66 86,84 102,84 122,63" fill="#0284C7" />
            <NumBadge cx={28} cy={28} n="1" bg="#0284C7" />

            {/* 2. Coach bus on road */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#E0F2FE" />
            <rect x="216" y="76" width="192" height="26" rx="8" fill="#64748B" />
            <rect x="256" y="38" width="124" height="44" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <rect x="266" y="46" width="24" height="16" rx="3" fill="#38BDF8" />
            <rect x="296" y="46" width="24" height="16" rx="3" fill="#38BDF8" />
            <rect x="326" y="46" width="24" height="16" rx="3" fill="#38BDF8" />
            <rect x="356" y="46" width="16" height="16" rx="3" fill="#FACC15" />
            <circle cx="284" cy="84" r="9" fill="#1E293B" />
            <circle cx="352" cy="84" r="9" fill="#1E293B" />
            <NumBadge cx={232} cy={28} n="2" bg="#2563EB" />

            {/* 3. Train on railway */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#DCFCE7" />
            <line x1="72" y1="202" x2="96" y2="156" stroke="#64748B" strokeWidth="4" />
            <line x1="144" y1="202" x2="120" y2="156" stroke="#64748B" strokeWidth="4" />
            <line x1="78" y1="192" x2="138" y2="192" stroke="#92400E" strokeWidth="3" />
            <line x1="86" y1="178" x2="130" y2="178" stroke="#92400E" strokeWidth="3" />
            <rect x="74" y="122" width="68" height="44" rx="10" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <rect x="86" y="132" width="44" height="16" rx="4" fill="#1E293B" />
            <circle cx="90" cy="156" r="4" fill="#FDE047" />
            <circle cx="126" cy="156" r="4" fill="#FDE047" />
            <NumBadge cx={28} cy={128} n="3" bg="#DB2777" />

            {/* 4. Canoe/Motorboat on sea */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#E0F2FE" />
            <rect x="216" y="168" width="192" height="34" rx="8" fill="#0EA5E9" />
            <path d="M254 168 L368 168 L352 184 L268 184 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <path d="M294 168 L314 146 L354 146 L358 168 Z" fill="#1E3A8A" />
            <NumBadge cx={232} cy={128} n="4" bg="#0369A1" />
          </svg>
        );

      case 'traffic-signs':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Sáu biển báo giao thông">
            <rect width="420" height="220" rx="18" fill="#F0FDF4" />
            {/* 1. No bicycles (Red circle, white fill, slash) */}
            <g transform="translate(76,58)">
              <circle r="34" fill="#FFFFFF" stroke="#DC2626" strokeWidth="8" />
              <circle cx="-11" cy="7" r="8" fill="none" stroke="#1E293B" strokeWidth="2.5" />
              <circle cx="11" cy="7" r="8" fill="none" stroke="#1E293B" strokeWidth="2.5" />
              <path d="M-11 7 L0 -6 L11 7 M0 -6 L-8 -6 M5 -6 L11 -11" stroke="#1E293B" strokeWidth="2.5" fill="none" />
              <line x1="-22" y1="-22" x2="22" y2="22" stroke="#DC2626" strokeWidth="6" />
            </g>
            <NumBadge cx={32} cy={26} n="1" bg="#DC2626" />

            {/* 2. No cars (Red circle, white fill, slash) */}
            <g transform="translate(210,58)">
              <circle r="34" fill="#FFFFFF" stroke="#DC2626" strokeWidth="8" />
              <rect x="-15" y="-2" width="30" height="13" rx="3" fill="#1E293B" />
              <path d="M-11 -2 L-7 -12 L7 -12 L11 -2 Z" fill="#1E293B" />
              <circle cx="-9" cy="12" r="4" fill="#1E293B" />
              <circle cx="9" cy="12" r="4" fill="#1E293B" />
              <line x1="-22" y1="-22" x2="22" y2="22" stroke="#DC2626" strokeWidth="6" />
            </g>
            <NumBadge cx={166} cy={26} n="2" bg="#DC2626" />

            {/* 3. Roadworks ahead (Yellow triangle, red border) */}
            <g transform="translate(344,62)">
              <polygon points="0,-36 36,28 -36,28" fill="#FACC15" stroke="#DC2626" strokeWidth="7" strokeLinejoin="round" />
              <circle cx="-4" cy="-6" r="4.5" fill="#1E293B" />
              <path d="M-4 -1 L-8 14 M-4 3 L8 12 M-10 18 L-4 12 L2 18" stroke="#1E293B" strokeWidth="3" fill="none" />
              <polygon points="6,20 18,10 24,20" fill="#1E293B" />
            </g>
            <NumBadge cx={300} cy={26} n="3" bg="#D97706" />

            {/* 4. Railway crossing with barrier (Yellow triangle, red border) */}
            <g transform="translate(76,164)">
              <polygon points="0,-36 36,28 -36,28" fill="#FACC15" stroke="#DC2626" strokeWidth="7" strokeLinejoin="round" />
              <line x1="-18" y1="6" x2="18" y2="6" stroke="#1E293B" strokeWidth="3" />
              <line x1="-18" y1="16" x2="18" y2="16" stroke="#1E293B" strokeWidth="3" />
              <line x1="-12" y1="0" x2="-12" y2="22" stroke="#1E293B" strokeWidth="2.8" />
              <line x1="-4" y1="0" x2="-4" y2="22" stroke="#1E293B" strokeWidth="2.8" />
              <line x1="4" y1="0" x2="4" y2="22" stroke="#1E293B" strokeWidth="2.8" />
              <line x1="12" y1="0" x2="12" y2="22" stroke="#1E293B" strokeWidth="2.8" />
            </g>
            <NumBadge cx={32} cy={132} n="4" bg="#D97706" />

            {/* 5. Pedestrian overpass (Blue square) */}
            <g transform="translate(210,160)">
              <rect x="-32" y="-32" width="64" height="64" rx="8" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" />
              <path d="M-22 22 L-10 22 L-10 12 L2 12 L2 2 L14 2 L14 -8 L24 -8" stroke="#FFFFFF" strokeWidth="3.5" fill="none" />
              <circle cx="-10" cy="-16" r="5" fill="#FFFFFF" />
              <path d="M-10 -10 L-10 4 M-10 -6 L-2 -1 M-10 4 L-16 14 M-10 4 L-4 14" stroke="#FFFFFF" strokeWidth="3" fill="none" />
            </g>
            <NumBadge cx={166} cy={132} n="5" bg="#2563EB" />

            {/* 6. Accessible parking (Blue square) */}
            <g transform="translate(344,160)">
              <rect x="-32" y="-32" width="64" height="64" rx="8" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" />
              <circle cx="-4" cy="-16" r="5" fill="#FFFFFF" />
              <path d="M-4 -10 L-4 6 L12 6 L16 18" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="-6" cy="12" r="11" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
            </g>
            <NumBadge cx={300} cy={132} n="6" bg="#2563EB" />
          </svg>
        );

      case 'traffic-sign-parts':
        return (
          <svg viewBox="0 0 420 205" className="w-full h-auto rounded-2xl" role="img" aria-label="Ghép biển báo giao thông cột A và cột B">
            <rect width="420" height="205" rx="18" fill="#ECFEFF" />
            {/* Row 1: Blue square + Hospital bed & red cross */}
            <rect x="64" y="16" width="46" height="46" rx="6" fill="#0EA5E9" />
            <text x="150" y="45" fontSize="20" fontWeight="800" fill="#64748B">+</text>
            <g transform="translate(226,39)">
              <rect x="-24" y="-22" width="48" height="44" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="4" y="-16" width="6" height="16" fill="#EF4444" />
              <rect x="-1" y="-11" width="16" height="6" fill="#EF4444" />
              <rect x="-18" y="6" width="32" height="8" rx="2" fill="#0EA5E9" />
              <line x1="-18" y1="0" x2="-18" y2="18" stroke="#0EA5E9" strokeWidth="3" />
              <line x1="14" y1="6" x2="14" y2="18" stroke="#0EA5E9" strokeWidth="3" />
            </g>
            <NumBadge cx={34} cy={39} n="1" bg="#0284C7" />

            {/* Row 2: Red prohibition circle + Motorcycle */}
            <g transform="translate(87,102)">
              <circle r="24" fill="#FFFFFF" stroke="#DC2626" strokeWidth="6" />
              <line x1="-16" y1="-16" x2="16" y2="16" stroke="#DC2626" strokeWidth="5" />
            </g>
            <text x="150" y="109" fontSize="20" fontWeight="800" fill="#64748B">+</text>
            <g transform="translate(226,102)">
              <rect x="-24" y="-22" width="48" height="44" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <circle cx="-11" cy="8" r="7" fill="none" stroke="#1E293B" strokeWidth="2.5" />
              <circle cx="11" cy="8" r="7" fill="none" stroke="#1E293B" strokeWidth="2.5" />
              <path d="M-11 8 L0 -2 L11 8 M-4 -6 L6 -6" stroke="#1E293B" strokeWidth="2.8" fill="none" />
              <circle cx="2" cy="-12" r="3.5" fill="#1E293B" />
            </g>
            <NumBadge cx={34} cy={102} n="2" bg="#DC2626" />

            {/* Row 3: Yellow warning triangle + Slippery road car */}
            <g transform="translate(87,168)">
              <polygon points="0,-24 25,20 -25,20" fill="#FACC15" stroke="#DC2626" strokeWidth="5" strokeLinejoin="round" />
            </g>
            <text x="150" y="173" fontSize="20" fontWeight="800" fill="#64748B">+</text>
            <g transform="translate(226,166)">
              <rect x="-24" y="-22" width="48" height="44" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="-12" y="-16" width="22" height="12" rx="3" fill="#1E293B" transform="rotate(-12)" />
              <path d="M-12 2 Q0 8 -8 16 M4 2 Q16 8 8 16" stroke="#1E293B" strokeWidth="2.5" fill="none" />
            </g>
            <NumBadge cx={34} cy={166} n="3" bg="#D97706" />

            {/* Question mark column on right */}
            <rect x="288" y="20" width="108" height="38" rx="10" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 3" />
            <text x="342" y="45" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0284C7">?</text>
            <rect x="288" y="83" width="108" height="38" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
            <text x="342" y="108" textAnchor="middle" fontSize="16" fontWeight="800" fill="#DC2626">?</text>
            <rect x="288" y="147" width="108" height="38" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
            <text x="342" y="172" textAnchor="middle" fontSize="16" fontWeight="800" fill="#D97706">?</text>
          </svg>
        );

      case 'traffic-safety':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="An toàn khi tham gia giao thông">
            <rect width="420" height="215" rx="18" fill="#F0F9FF" />
            {/* 1. Helmet on motorbike */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
            <rect x="12" y="76" width="192" height="26" rx="8" fill="#94A3B8" />
            <circle cx="78" cy="84" r="10" fill="#1E293B" />
            <circle cx="136" cy="84" r="10" fill="#1E293B" />
            <path d="M76 80 L138 80 L126 62 L84 62 Z" fill="#EF4444" />
            <CutePerson x={112} y={48} scale={0.55} shirt="#FACC15" />
            <path d="M102 38 Q112 26 122 38 Z" fill="#3B82F6" />
            <CutePerson x={86} y={52} scale={0.48} shirt="#38BDF8" isGirl />
            <path d="M78 44 Q86 34 94 44 Z" fill="#EC4899" />
            <NumBadge cx={28} cy={28} n="1" bg="#16A34A" />

            {/* 2. Life jackets on boat */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="2" />
            <rect x="216" y="68" width="192" height="34" rx="8" fill="#38BDF8" />
            <path d="M244 74 Q312 96 380 74 Z" fill="#F59E0B" />
            <CutePerson x={288} y={56} scale={0.52} shirt="#F97316" />
            <CutePerson x={324} y={56} scale={0.52} shirt="#F97316" isGirl />
            <CutePerson x={358} y={52} scale={0.58} shirt="#EA580C" />
            <NumBadge cx={232} cy={28} n="2" bg="#0284C7" />

            {/* 3. Drinking beer vs taking taxi */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#FEF2F2" stroke="#F87171" strokeWidth="2" />
            <rect x="38" y="148" width="14" height="36" rx="3" fill="#16A34A" />
            <rect x="58" y="156" width="16" height="28" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
            <line x1="34" y1="146" x2="78" y2="188" stroke="#DC2626" strokeWidth="4" />
            <rect x="108" y="154" width="76" height="28" rx="8" fill="#22C55E" />
            <rect x="126" y="142" width="38" height="14" rx="4" fill="#FACC15" />
            <circle cx="126" cy="184" r="7" fill="#1E293B" />
            <circle cx="166" cy="184" r="7" fill="#1E293B" />
            <NumBadge cx={28} cy={128} n="3" bg="#DC2626" />

            {/* 4. Railway crossing barrier closed */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <line x1="226" y1="162" x2="398" y2="162" stroke="#DC2626" strokeWidth="6" strokeDasharray="14 10" />
            <rect x="340" y="124" width="58" height="28" rx="6" fill="#2563EB" />
            <CutePerson x={274} y={162} scale={0.54} shirt="#FACC15" />
            <CutePerson x={312} y={160} scale={0.56} shirt="#EC4899" isGirl />
            <NumBadge cx={232} cy={128} n="4" bg="#D97706" />
          </svg>
        );

      /* ================= CHỦ ĐỀ 4: THỰC VẬT VÀ ĐỘNG VẬT ================= */
      case 'plants-habitat':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Các loài thực vật và môi trường sống">
            <rect width="420" height="215" rx="18" fill="#ECFDF5" />
            {/* 1. Lotus in pond */}
            <rect x="12" y="12" width="124" height="90" rx="12" fill="#BAE6FD" />
            <rect x="12" y="64" width="124" height="38" rx="10" fill="#0284C7" />
            <ellipse cx="48" cy="76" rx="22" ry="8" fill="#22C55E" />
            <ellipse cx="102" cy="80" rx="20" ry="7" fill="#16A34A" />
            <line x1="74" y1="78" x2="74" y2="48" stroke="#15803D" strokeWidth="3" />
            <ellipse cx="74" cy="46" rx="14" ry="10" fill="#F472B6" />
            <ellipse cx="74" cy="44" rx="8" ry="12" fill="#FBCFE8" />
            <NumBadge cx={28} cy={28} n="1" bg="#0284C7" />

            {/* 2. Water spinach floating */}
            <rect x="148" y="12" width="124" height="90" rx="12" fill="#E0F2FE" />
            <rect x="148" y="54" width="124" height="48" rx="10" fill="#0EA5E9" />
            <path d="M164 68 Q210 58 256 70" stroke="#15803D" strokeWidth="3.5" fill="none" />
            <ellipse cx="182" cy="56" rx="9" ry="5" fill="#22C55E" transform="rotate(-25 182 56)" />
            <ellipse cx="212" cy="54" rx="9" ry="5" fill="#22C55E" transform="rotate(20 212 54)" />
            <ellipse cx="240" cy="58" rx="9" ry="5" fill="#22C55E" transform="rotate(-15 240 58)" />
            <NumBadge cx={164} cy={28} n="2" bg="#0891B2" />

            {/* 3. Cactus in desert */}
            <rect x="284" y="12" width="124" height="90" rx="12" fill="#FEF3C7" />
            <rect x="284" y="72" width="124" height="30" rx="10" fill="#D97706" />
            <rect x="340" y="28" width="14" height="54" rx="7" fill="#15803D" />
            <path d="M340 56 L326 56 L326 40" stroke="#15803D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M354 50 L368 50 L368 36" stroke="#15803D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <NumBadge cx={300} cy={28} n="3" bg="#D97706" />

            {/* 4. Mangrove roots in water */}
            <rect x="12" y="112" width="124" height="90" rx="12" fill="#DCFCE7" />
            <rect x="12" y="176" width="124" height="26" rx="8" fill="#0D9488" />
            <path d="M74 156 L52 184 M74 156 L66 184 M74 156 L82 184 M74 156 L96 184" stroke="#78350F" strokeWidth="3" />
            <circle cx="74" cy="140" r="24" fill="#16A34A" />
            <NumBadge cx={28} cy={128} n="4" bg="#0D9488" />

            {/* 5. Banana & coconut on land */}
            <rect x="148" y="112" width="124" height="90" rx="12" fill="#FEF9C3" />
            <rect x="148" y="178" width="124" height="24" rx="8" fill="#84CC16" />
            <rect x="206" y="136" width="10" height="48" fill="#92400E" />
            <path d="M210 138 Q182 126 172 146 M210 138 Q238 126 248 146 M210 138 Q190 116 178 124 M210 138 Q232 116 244 124" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" fill="none" />
            <circle cx="204" cy="144" r="5" fill="#78350F" />
            <circle cx="216" cy="144" r="5" fill="#78350F" />
            <NumBadge cx={164} cy={128} n="5" bg="#16A34A" />

            {/* 6. Moss on tiled roof */}
            <rect x="284" y="112" width="124" height="90" rx="12" fill="#FFEDD5" />
            <rect x="294" y="132" width="104" height="58" rx="8" fill="#EA580C" />
            <line x1="294" y1="150" x2="398" y2="150" stroke="#9A3412" strokeWidth="2" />
            <line x1="294" y1="170" x2="398" y2="170" stroke="#9A3412" strokeWidth="2" />
            <ellipse cx="362" cy="158" rx="28" ry="18" fill="#65A30D" opacity="0.9" />
            <ellipse cx="348" cy="170" rx="20" ry="12" fill="#84CC16" opacity="0.9" />
            <NumBadge cx={300} cy={128} n="6" bg="#65A30D" />
          </svg>
        );

      case 'water-hyacinth-experiment':
        return (
          <svg viewBox="0 0 420 190" className="w-full h-auto rounded-2xl" role="img" aria-label="Thí nghiệm đưa cây lục bình từ nước lên cạn">
            <rect width="420" height="190" rx="18" fill="#ECFDF5" />
            {/* Left circle: Fresh green water hyacinth on water */}
            <circle cx="110" cy="95" r="70" fill="#0284C7" stroke="#38BDF8" strokeWidth="4" />
            <ellipse cx="86" cy="100" rx="20" ry="14" fill="#22C55E" />
            <ellipse cx="122" cy="86" rx="22" ry="15" fill="#16A34A" />
            <ellipse cx="132" cy="112" rx="18" ry="13" fill="#4ADE80" />
            <circle cx="108" cy="68" r="10" fill="#A855F7" />
            <NumBadge cx={44} cy={38} n="1" bg="#0284C7" />
            {/* Arrow */}
            <path d="M192 95 L224 95 M216 85 L228 95 L216 105" stroke="#10B981" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Right circle: Wilted water hyacinth in dry soil pot */}
            <circle cx="310" cy="95" r="70" fill="#78350F" stroke="#FDBA74" strokeWidth="4" />
            <ellipse cx="290" cy="98" rx="18" ry="9" fill="#A16207" transform="rotate(15 290 98)" />
            <ellipse cx="326" cy="90" rx="20" ry="9" fill="#854D0E" transform="rotate(-18 326 90)" />
            <ellipse cx="314" cy="114" rx="16" ry="8" fill="#CA8A04" />
            <NumBadge cx={244} cy={38} n="2" bg="#B45309" />
          </svg>
        );

      case 'animals-habitat':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Động vật sống trên cạn, dưới nước và cả hai môi trường">
            <rect width="420" height="220" rx="18" fill="#E0F2FE" />
            {/* Land on right */}
            <path d="M240 100 L420 100 L420 220 L220 220 Z" fill="#86EFAC" />
            <path d="M220 130 L420 130 L420 220 L220 220 Z" fill="#92400E" />
            {/* Pond on left */}
            <rect x="0" y="96" width="246" height="124" fill="#38BDF8" />
            <rect x="0" y="138" width="246" height="82" fill="#0284C7" />
            {/* Lily pad + Frog (1) */}
            <ellipse cx="64" cy="116" rx="30" ry="9" fill="#22C55E" />
            <circle cx="64" cy="108" r="9" fill="#16A34A" />
            <circle cx="60" cy="102" r="2.5" fill="#FFFFFF" />
            <circle cx="68" cy="102" r="2.5" fill="#FFFFFF" />
            <NumBadge cx={28} cy={112} n="1" bg="#16A34A" />
            {/* Duck swimming (2) */}
            <ellipse cx="164" cy="108" rx="22" ry="12" fill="#FFFFFF" />
            <circle cx="148" cy="94" r="10" fill="#FFFFFF" />
            <polygon points="138,94 128,97 138,100" fill="#F97316" />
            <NumBadge cx={192} cy={92} n="2" bg="#F59E0B" />
            {/* Fish underwater (3) */}
            <ellipse cx="114" cy="176" rx="24" ry="13" fill="#FB923C" />
            <polygon points="136,176 152,164 152,188" fill="#EA580C" />
            <circle cx="102" cy="173" r="2.5" fill="#1E293B" />
            <NumBadge cx={72} cy={176} n="3" bg="#0284C7" />
            {/* Crab on bottom (4) */}
            <ellipse cx="182" cy="202" rx="14" ry="9" fill="#DC2626" />
            <line x1="168" y1="198" x2="158" y2="192" stroke="#DC2626" strokeWidth="2.5" />
            <line x1="196" y1="198" x2="206" y2="192" stroke="#DC2626" strokeWidth="2.5" />
            <NumBadge cx={216} cy={200} n="4" bg="#DC2626" />
            {/* Cow on grass (5) */}
            <rect x="292" y="72" width="54" height="30" rx="10" fill="#B45309" />
            <circle cx="286" cy="78" r="12" fill="#B45309" />
            <rect x="298" y="100" width="7" height="22" fill="#78350F" />
            <rect x="334" y="100" width="7" height="22" fill="#78350F" />
            <NumBadge cx={372} cy={84} n="5" bg="#92400E" />
            {/* Swallows flying (6) */}
            <path d="M274 36 Q284 24 294 36 Q304 24 314 36" stroke="#1E293B" strokeWidth="3" fill="none" />
            <path d="M332 48 Q340 38 348 48 Q356 38 364 48" stroke="#1E293B" strokeWidth="2.5" fill="none" />
            <NumBadge cx={256} cy={34} n="6" bg="#334155" />
          </svg>
        );

      case 'animal-danger':
        return (
          <svg viewBox="0 0 420 205" className="w-full h-auto rounded-2xl" role="img" aria-label="Động vật gặp nguy hiểm khi thay đổi môi trường sống">
            <rect width="420" height="205" rx="18" fill="#EFF6FF" />
            {/* 1. Cat struggling in water */}
            <rect x="14" y="14" width="190" height="176" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <rect x="14" y="14" width="190" height="44" rx="12" fill="#86EFAC" />
            <rect x="14" y="54" width="190" height="136" rx="12" fill="#38BDF8" />
            {/* Cat head splashing */}
            <circle cx="110" cy="116" r="18" fill="#64748B" />
            <polygon points="94,104 98,90 106,100" fill="#64748B" />
            <polygon points="126,104 122,90 114,100" fill="#64748B" />
            <circle cx="104" cy="114" r="2.5" fill="#FFFFFF" />
            <circle cx="116" cy="114" r="2.5" fill="#FFFFFF" />
            <path d="M74 126 Q110 142 146 126" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeDasharray="6 4" />
            <NumBadge cx={109} cy={170} n="1" bg="#EF4444" />

            {/* 2. Fish stranded on dry land */}
            <rect x="216" y="14" width="190" height="176" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <rect x="216" y="14" width="190" height="46" rx="12" fill="#7DD3FC" />
            <rect x="216" y="58" width="190" height="132" rx="12" fill="#D97706" opacity="0.7" />
            <ellipse cx="312" cy="116" rx="34" ry="17" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <polygon points="280,116 260,100 260,132" fill="#64748B" />
            <circle cx="332" cy="112" r="3" fill="#1E293B" />
            <NumBadge cx={311} cy={170} n="2" bg="#EF4444" />
          </svg>
        );

      case 'env-protection':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Bảo vệ môi trường sống của thực vật và động vật">
            <rect width="420" height="215" rx="18" fill="#F0FDF4" />
            {/* 1. Clean green nature */}
            <rect x="12" y="12" width="192" height="190" rx="14" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2.5" />
            <rect x="40" y="96" width="16" height="62" fill="#92400E" />
            <circle cx="48" cy="78" r="32" fill="#16A34A" />
            <circle cx="112" cy="150" r="8" fill="#FACC15" />
            <circle cx="144" cy="146" r="8" fill="#F472B6" />
            <circle cx="170" cy="154" r="8" fill="#FB923C" />
            <path d="M128 54 Q138 42 148 54 Q158 42 168 54" stroke="#0369A1" strokeWidth="2.5" fill="none" />
            <NumBadge cx={108} cy={182} n="1" bg="#16A34A" />

            {/* 2. Polluted garbage & cut trees */}
            <rect x="216" y="12" width="192" height="190" rx="14" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.5" />
            {/* Tree stumps */}
            <rect x="240" y="130" width="24" height="26" rx="4" fill="#92400E" />
            <ellipse cx="252" cy="130" rx="12" ry="4" fill="#FDE68A" />
            {/* Trash bags & bottles */}
            <ellipse cx="326" cy="150" rx="22" ry="18" fill="#334155" />
            <ellipse cx="364" cy="154" rx="18" ry="14" fill="#1E293B" />
            <rect x="282" y="154" width="18" height="10" rx="3" fill="#38BDF8" />
            <circle cx="306" cy="162" r="6" fill="#EF4444" />
            {/* Odor lines */}
            <path d="M318 118 Q312 108 320 98 M340 116 Q334 106 342 96" stroke="#64748B" strokeWidth="2" fill="none" />
            <NumBadge cx={312} cy={182} n="2" bg="#DC2626" />
          </svg>
        );

      /* ================= CHỦ ĐỀ 5: CON NGƯỜI VÀ SỨC KHOẺ ================= */
      case 'locomotor-system':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Bộ xương và hệ cơ của cơ quan vận động">
            <rect width="420" height="220" rx="18" fill="#FFF7ED" />
            {/* 1. Skeleton silhouette */}
            <rect x="18" y="14" width="184" height="192" rx="14" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
            <circle cx="110" cy="44" r="14" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <line x1="110" y1="58" x2="110" y2="122" stroke="#D97706" strokeWidth="5" strokeDasharray="6 3" />
            {/* Ribcage */}
            <ellipse cx="110" cy="84" rx="22" ry="18" fill="none" stroke="#B45309" strokeWidth="2.5" />
            <line x1="90" y1="78" x2="130" y2="78" stroke="#B45309" strokeWidth="2" />
            <line x1="90" y1="88" x2="130" y2="88" stroke="#B45309" strokeWidth="2" />
            {/* Pelvis */}
            <ellipse cx="110" cy="124" rx="18" ry="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            {/* Arms & joints */}
            <line x1="88" y1="68" x2="66" y2="118" stroke="#B45309" strokeWidth="4" />
            <line x1="132" y1="68" x2="154" y2="118" stroke="#B45309" strokeWidth="4" />
            <circle cx="88" cy="68" r="4.5" fill="#F59E0B" />
            <circle cx="132" cy="68" r="4.5" fill="#F59E0B" />
            <circle cx="77" cy="93" r="4.5" fill="#F59E0B" />
            <circle cx="143" cy="93" r="4.5" fill="#F59E0B" />
            {/* Legs & knee joints */}
            <line x1="98" y1="132" x2="94" y2="192" stroke="#B45309" strokeWidth="4.5" />
            <line x1="122" y1="132" x2="126" y2="192" stroke="#B45309" strokeWidth="4.5" />
            <circle cx="96" cy="162" r="5" fill="#F59E0B" />
            <circle cx="124" cy="162" r="5" fill="#F59E0B" />
            <NumBadge cx={38} cy={34} n="1" bg="#D97706" />

            {/* 2. Muscular system silhouette */}
            <rect x="218" y="14" width="184" height="192" rx="14" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="2" />
            <circle cx="310" cy="44" r="14" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2" />
            <path d="M286 64 Q310 56 334 64 L328 126 L292 126 Z" fill="#EF4444" />
            <ellipse cx="276" cy="90" rx="9" ry="22" fill="#F87171" transform="rotate(14 276 90)" />
            <ellipse cx="344" cy="90" rx="9" ry="22" fill="#F87171" transform="rotate(-14 344 90)" />
            <ellipse cx="298" cy="158" rx="10" ry="30" fill="#EF4444" />
            <ellipse cx="322" cy="158" rx="10" ry="30" fill="#EF4444" />
            <NumBadge cx={238} cy={34} n="2" bg="#DC2626" />
          </svg>
        );

      case 'arm-muscle-flex':
        return (
          <svg viewBox="0 0 420 195" className="w-full h-auto rounded-2xl" role="img" aria-label="Cơ cánh tay khi co tay và khi duỗi tay">
            <rect width="420" height="195" rx="18" fill="#FFF7ED" />
            {/* 1. Bent arm — bulging biceps */}
            <rect x="16" y="14" width="188" height="166" rx="14" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
            <path d="M62 42 L62 122 L152 84" stroke="#FDE2C4" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M62 48 L62 122 L148 86" stroke="#D97706" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="76" cy="84" rx="14" ry="26" fill="#EF4444" />
            <NumBadge cx={38} cy={34} n="1" bg="#EA580C" />

            {/* 2. Straight arm — relaxed muscle */}
            <rect x="216" y="14" width="188" height="166" rx="14" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
            <path d="M294 36 L332 158" stroke="#FDE2C4" strokeWidth="24" strokeLinecap="round" fill="none" />
            <path d="M294 42 L330 154" stroke="#D97706" strokeWidth="6" strokeLinecap="round" fill="none" />
            <ellipse cx="308" cy="82" rx="8" ry="26" fill="#F87171" transform="rotate(-17 308 82)" />
            <NumBadge cx={238} cy={34} n="2" bg="#EA580C" />
          </svg>
        );

      case 'posture-check':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="So sánh tư thế ngồi học và đeo cặp đúng sai">
            <rect width="420" height="215" rx="18" fill="#FFFBEB" />
            {/* Pair 1: Sitting at desk (a: hunched, b: straight) */}
            <rect x="12" y="14" width="192" height="186" rx="14" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="2" />
            {/* Desk a */}
            <rect x="24" y="114" width="66" height="8" rx="2" fill="#94A3B8" />
            <circle cx="72" cy="96" r="10" fill="#FDE2C4" />
            <path d="M44 132 Q50 96 70 104" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" fill="none" />
            <NumBadge cx={56} cy={174} n="1a" bg="#EF4444" />
            {/* Desk b */}
            <rect x="122" y="114" width="66" height="8" rx="2" fill="#94A3B8" />
            <circle cx="144" cy="72" r="10" fill="#FDE2C4" />
            <line x1="144" y1="86" x2="144" y2="128" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
            <NumBadge cx={154} cy={174} n="1b" bg="#16A34A" />

            {/* Pair 2: Wearing backpack (2a: both straps, 2b: one shoulder) */}
            <rect x="216" y="14" width="192" height="186" rx="14" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="2" />
            {/* 2a: Two straps balanced */}
            <CutePerson x={268} y={96} scale={0.95} shirt="#FFFFFF" pants="#EF4444" />
            <rect x="252" y="96" width="32" height="34" rx="7" fill="#2563EB" />
            <NumBadge cx={268} cy={174} n="2a" bg="#16A34A" />
            {/* 2b: One shoulder tilted */}
            <CutePerson x={354} y={96} scale={0.95} shirt="#FFFFFF" pants="#EF4444" />
            <rect x="360" y="102" width="24" height="32" rx="6" fill="#38BDF8" transform="rotate(14 372 118)" />
            <NumBadge cx={354} cy={174} n="2b" bg="#EF4444" />
          </svg>
        );

      case 'respiratory-system':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Sơ đồ cơ quan hô hấp và hoạt động hít vào thở ra">
            <rect width="420" height="220" rx="18" fill="#EFF6FF" />
            {/* Left: Organ model with numbered pointers 1, 2, 3, 4 (NO text labels!) */}
            <rect x="14" y="14" width="204" height="192" rx="14" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
            {/* Nose / Head profile */}
            <circle cx="116" cy="48" r="18" fill="#FDE2C4" />
            <circle cx="96" cy="48" r="5" fill="#FB7185" />
            {/* Trachea */}
            <rect x="110" y="64" width="12" height="44" rx="4" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
            {/* Bronchi */}
            <line x1="116" y1="106" x2="90" y2="128" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
            <line x1="116" y1="106" x2="142" y2="128" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
            {/* Lungs */}
            <ellipse cx="82" cy="144" rx="24" ry="38" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
            <ellipse cx="150" cy="144" rx="24" ry="38" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
            {/* Pointer lines + numbers */}
            <line x1="56" y1="48" x2="92" y2="48" stroke="#475569" strokeWidth="1.5" />
            <NumBadge cx={42} cy={48} n="1" bg="#0284C7" />
            <line x1="56" y1="86" x2="110" y2="86" stroke="#475569" strokeWidth="1.5" />
            <NumBadge cx={42} cy={86} n="2" bg="#EA580C" />
            <line x1="172" y1="110" x2="132" y2="118" stroke="#475569" strokeWidth="1.5" />
            <NumBadge cx={188} cy={110} n="3" bg="#7C3AED" />
            <line x1="186" y1="162" x2="164" y2="156" stroke="#475569" strokeWidth="1.5" />
            <NumBadge cx={194} cy={168} n="4" bg="#E11D48" />

            {/* Right: Inhale (a) vs Exhale (b) arrows */}
            <rect x="230" y="14" width="176" height="90" rx="12" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
            <ellipse cx="332" cy="64" rx="28" ry="22" fill="#FB7185" />
            <path d="M268 58 L302 58 M294 50 L304 58 L294 66" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" />
            <NumBadge cx={250} cy={34} n="a" bg="#16A34A" />

            <rect x="230" y="116" width="176" height="90" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <ellipse cx="332" cy="164" rx="18" ry="15" fill="#F43F5E" />
            <path d="M306 160 L268 160 M276 152 L266 160 L276 168" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" fill="none" />
            <NumBadge cx={250} cy={136} n="b" bg="#D97706" />
          </svg>
        );

      case 'respiratory-care':
        return (
          <svg viewBox="0 0 420 205" className="w-full h-auto rounded-2xl" role="img" aria-label="Chăm sóc và bảo vệ cơ quan hô hấp">
            <rect width="420" height="205" rx="18" fill="#F0FDF4" />
            {/* 1. Wearing face mask outdoors */}
            <rect x="14" y="14" width="122" height="176" rx="14" fill="#FFFFFF" stroke="#4ADE80" strokeWidth="2" />
            <CutePerson x={75} y={96} scale={0.95} shirt="#38BDF8" isGirl />
            <rect x="64" y="88" width="22" height="11" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <NumBadge cx={75} cy={168} n="1" bg="#16A34A" />

            {/* 2. Washing hands cleanly */}
            <rect x="149" y="14" width="122" height="176" rx="14" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
            <rect x="176" y="114" width="68" height="24" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <path d="M210 74 L210 108" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
            <circle cx="202" cy="110" r="6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="218" cy="112" r="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
            <NumBadge cx={210} cy={168} n="2" bg="#0284C7" />

            {/* 3. Avoiding smoke / cold ice */}
            <rect x="284" y="14" width="122" height="176" rx="14" fill="#FEF2F2" stroke="#F87171" strokeWidth="2" />
            <rect x="316" y="96" width="54" height="12" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <rect x="316" y="96" width="16" height="12" rx="2" fill="#F59E0B" />
            <path d="M372 90 Q380 78 370 68" stroke="#94A3B8" strokeWidth="3" fill="none" />
            <circle cx="345" cy="96" r="36" fill="none" stroke="#DC2626" strokeWidth="5" />
            <line x1="320" y1="72" x2="370" y2="122" stroke="#DC2626" strokeWidth="5" />
            <NumBadge cx={345} cy={168} n="3" bg="#DC2626" />
          </svg>
        );

      case 'urinary-system':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Sơ đồ cơ quan bài tiết nước tiểu">
            <rect width="420" height="220" rx="18" fill="#FFF7ED" />
            {/* Torso outline */}
            <rect x="136" y="18" width="148" height="184" rx="32" fill="#FDE2C4" stroke="#FDBA74" strokeWidth="2.5" />
            {/* Blood vessels */}
            <rect x="198" y="24" width="10" height="114" fill="#3B82F6" opacity="0.7" />
            <rect x="212" y="24" width="10" height="114" fill="#EF4444" opacity="0.7" />
            {/* 1. Two kidneys */}
            <ellipse cx="174" cy="74" rx="16" ry="22" fill="#9A3412" transform="rotate(-12 174 74)" />
            <ellipse cx="246" cy="74" rx="16" ry="22" fill="#9A3412" transform="rotate(12 246 74)" />
            {/* 2. Ureters */}
            <path d="M180 92 Q186 132 198 158" stroke="#EAB308" strokeWidth="5" fill="none" />
            <path d="M240 92 Q234 132 222 158" stroke="#EAB308" strokeWidth="5" fill="none" />
            {/* 3. Bladder */}
            <ellipse cx="210" cy="166" rx="22" ry="16" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            {/* 4. Urethra */}
            <rect x="206" y="180" width="8" height="18" rx="3" fill="#EAB308" stroke="#CA8A04" strokeWidth="1.5" />

            {/* Pointer badges 1, 2, 3, 4 (NO text labels!) */}
            <line x1="94" y1="74" x2="156" y2="74" stroke="#475569" strokeWidth="2" />
            <NumBadge cx={78} cy={74} n="1" bg="#9A3412" />
            <line x1="238" y1="124" x2="326" y2="124" stroke="#475569" strokeWidth="2" />
            <NumBadge cx={342} cy={124} n="2" bg="#CA8A04" />
            <line x1="94" y1="166" x2="188" y2="166" stroke="#475569" strokeWidth="2" />
            <NumBadge cx={78} cy={166} n="3" bg="#EA580C" />
            <line x1="214" y1="190" x2="326" y2="190" stroke="#475569" strokeWidth="2" />
            <NumBadge cx={342} cy={190} n="4" bg="#0284C7" />
          </svg>
        );

      case 'urinary-care':
        return (
          <svg viewBox="0 0 420 205" className="w-full h-auto rounded-2xl" role="img" aria-label="Chăm sóc cơ quan bài tiết nước tiểu">
            <rect width="420" height="205" rx="18" fill="#EFF6FF" />
            {/* 1. Drink enough clean water */}
            <rect x="14" y="14" width="122" height="176" rx="14" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
            <rect x="52" y="64" width="46" height="66" rx="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
            <rect x="56" y="84" width="38" height="42" rx="4" fill="#38BDF8" />
            <path d="M75 34 Q86 50 75 56 Q64 50 75 34 Z" fill="#0EA5E9" />
            <NumBadge cx={75} cy={166} n="1" bg="#0284C7" />

            {/* 2. Shower & clean clothes */}
            <rect x="149" y="14" width="122" height="176" rx="14" fill="#FFFFFF" stroke="#4ADE80" strokeWidth="2" />
            <CutePerson x={210} y={102} scale={0.8} shirt="#60A5FA" isGirl />
            <circle cx="192" cy="72" r="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="228" cy="78" r="7" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="212" cy="60" r="6" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
            <NumBadge cx={210} cy={166} n="2" bg="#16A34A" />

            {/* 3. Avoid too salty food */}
            <rect x="284" y="14" width="122" height="176" rx="14" fill="#FEF2F2" stroke="#F87171" strokeWidth="2" />
            <rect x="326" y="68" width="38" height="54" rx="10" fill="#FBCFE8" stroke="#EC4899" strokeWidth="2" />
            <rect x="334" y="56" width="22" height="12" rx="4" fill="#94A3B8" />
            <circle cx="345" cy="96" r="36" fill="none" stroke="#DC2626" strokeWidth="4.5" />
            <line x1="320" y1="72" x2="370" y2="120" stroke="#DC2626" strokeWidth="4.5" />
            <NumBadge cx={345} cy={166} n="3" bg="#DC2626" />
          </svg>
        );

      /* ================= CHỦ ĐỀ 6: TRÁI ĐẤT VÀ BẦU TRỜI ================= */
      case 'four-seasons':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Bốn mùa trong năm">
            <rect width="420" height="215" rx="18" fill="#F0F9FF" />
            {/* 1. Spring: blooming pink flowers */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2" />
            <rect x="12" y="76" width="192" height="26" rx="8" fill="#4ADE80" />
            <circle cx="62" cy="48" r="14" fill="#F472B6" />
            <circle cx="84" cy="38" r="12" fill="#F9A8D4" />
            <circle cx="104" cy="52" r="12" fill="#EC4899" />
            <CutePerson x={150} y={60} scale={0.56} shirt="#FACC15" isGirl />
            <NumBadge cx={28} cy={28} n="1" bg="#DB2777" />

            {/* 2. Summer: bright sun & beach */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="376" cy="34" r="14" fill="#FACC15" />
            <rect x="216" y="64" width="192" height="18" fill="#0EA5E9" />
            <rect x="216" y="80" width="192" height="22" rx="8" fill="#FDE68A" />
            <polygon points="300,88 312,62 324,88" fill="#F59E0B" />
            <CutePerson x={268} y={64} scale={0.52} shirt="#F472B6" isGirl />
            <NumBadge cx={232} cy={28} n="2" bg="#0284C7" />

            {/* 3. Autumn: falling golden leaves */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <rect x="44" y="148" width="12" height="44" fill="#78350F" />
            <circle cx="50" cy="138" r="22" fill="#F97316" />
            <ellipse cx="96" cy="148" rx="6" ry="3" fill="#EA580C" transform="rotate(25 96 148)" />
            <ellipse cx="118" cy="164" rx="6" ry="3" fill="#F59E0B" transform="rotate(-20 118 164)" />
            <CutePerson x={152} y={160} scale={0.56} shirt="#FB923C" />
            <NumBadge cx={28} cy={128} n="3" bg="#D97706" />

            {/* 4. Winter: snow & warm coats */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <rect x="216" y="176" width="192" height="26" rx="8" fill="#FFFFFF" />
            <circle cx="268" cy="132" r="3" fill="#FFFFFF" />
            <circle cx="312" cy="126" r="3.5" fill="#FFFFFF" />
            <circle cx="364" cy="136" r="3" fill="#FFFFFF" />
            <CutePerson x={294} y={160} scale={0.56} shirt="#EF4444" isGirl />
            <CutePerson x={346} y={160} scale={0.56} shirt="#2563EB" />
            <NumBadge cx={232} cy={128} n="4" bg="#475569" />
          </svg>
        );

      case 'seasonal-clothes':
        return (
          <svg viewBox="0 0 420 200" className="w-full h-auto rounded-2xl" role="img" aria-label="Lựa chọn trang phục phù hợp theo mùa">
            <rect width="420" height="200" rx="18" fill="#F8FAFC" />
            {/* 1. Thin shirt shivering in wind */}
            <rect x="14" y="14" width="122" height="172" rx="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <path d="M26 54 Q66 44 106 54 M34 74 Q74 64 114 74" stroke="#64748B" strokeWidth="2.5" fill="none" />
            <CutePerson x={75} y={108} scale={0.78} shirt="#FFFFFF" pants="#3B82F6" isGirl />
            <NumBadge cx={75} cy={166} n="1" bg="#64748B" />

            {/* 2. Bringing raincoat when raining */}
            <rect x="149" y="14" width="122" height="172" rx="14" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
            <line x1="176" y1="34" x2="170" y2="54" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="212" y1="32" x2="206" y2="52" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="246" y1="36" x2="240" y2="56" stroke="#0284C7" strokeWidth="2.5" />
            <CutePerson x={210} y={108} scale={0.78} shirt="#FACC15" pants="#0284C7" />
            <NumBadge cx={210} cy={166} n="2" bg="#0284C7" />

            {/* 3. Sun hat & long-sleeve sun coat in hot sun */}
            <rect x="284" y="14" width="122" height="172" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="378" cy="36" r="13" fill="#FACC15" />
            <CutePerson x={345} y={110} scale={0.78} shirt="#F59E0B" pants="#EF4444" isGirl />
            <ellipse cx="345" cy="92" rx="18" ry="5" fill="#F43F5E" />
            <NumBadge cx={345} cy={166} n="3" bg="#D97706" />
          </svg>
        );

      case 'natural-disasters':
        return (
          <svg viewBox="0 0 420 220" className="w-full h-auto rounded-2xl" role="img" aria-label="Một số thiên tai thường gặp">
            <rect width="420" height="220" rx="18" fill="#F1F5F9" />
            {/* 1. Thunderstorm & lightning */}
            <rect x="12" y="12" width="124" height="90" rx="12" fill="#334155" />
            <ellipse cx="74" cy="34" rx="34" ry="14" fill="#64748B" />
            <polygon points="78,44 62,72 74,72 64,96 90,64 78,64" fill="#FDE047" />
            <NumBadge cx={28} cy={28} n="1" bg="#F59E0B" />

            {/* 2. Flash flood muddy river */}
            <rect x="148" y="12" width="124" height="90" rx="12" fill="#FEF3C7" />
            <path d="M160 102 Q196 54 226 12 L272 12 Q238 66 226 102 Z" fill="#B45309" />
            <path d="M180 86 Q204 72 222 82" stroke="#FDE68A" strokeWidth="2.5" fill="none" />
            <NumBadge cx={164} cy={28} n="2" bg="#B45309" />

            {/* 3. Storm / Typhoon bending trees */}
            <rect x="284" y="12" width="124" height="90" rx="12" fill="#CBD5E1" />
            <path d="M320 94 Q326 62 354 50" stroke="#78350F" strokeWidth="6" fill="none" />
            <ellipse cx="364" cy="48" rx="22" ry="12" fill="#15803D" />
            <path d="M298 42 L342 36 M298 62 L338 56" stroke="#475569" strokeWidth="2.5" />
            <NumBadge cx={300} cy={28} n="3" bg="#475569" />

            {/* 4. Severe cold / snow */}
            <rect x="12" y="112" width="124" height="90" rx="12" fill="#E0F2FE" />
            <rect x="12" y="170" width="124" height="32" rx="8" fill="#FFFFFF" />
            <polygon points="74,132 52,172 96,172" fill="#94A3B8" />
            <polygon points="74,132 64,150 84,150" fill="#FFFFFF" />
            <NumBadge cx={28} cy={128} n="4" bg="#0284C7" />

            {/* 5. Drought cracked earth */}
            <rect x="148" y="112" width="124" height="90" rx="12" fill="#FEF9C3" />
            <circle cx="248" cy="130" r="11" fill="#F97316" />
            <rect x="148" y="156" width="124" height="46" rx="8" fill="#B45309" />
            <path d="M164 166 L194 176 L180 194 M210 164 L234 180 L256 172" stroke="#451A03" strokeWidth="2" fill="none" />
            <NumBadge cx={164} cy={128} n="5" bg="#EA580C" />

            {/* 6. Flooded houses */}
            <rect x="284" y="112" width="124" height="90" rx="12" fill="#DBEAFE" />
            <polygon points="318,166 346,140 374,166" fill="#DC2626" />
            <rect x="284" y="164" width="124" height="38" rx="8" fill="#0284C7" opacity="0.85" />
            <NumBadge cx={300} cy={128} n="6" bg="#2563EB" />
          </svg>
        );

      case 'disaster-response':
        return (
          <svg viewBox="0 0 420 215" className="w-full h-auto rounded-2xl" role="img" aria-label="Biện pháp phòng tránh và ứng phó thiên tai">
            <rect width="420" height="215" rx="18" fill="#ECFDF5" />
            {/* 1. Loudspeaker weather warning */}
            <rect x="12" y="12" width="192" height="90" rx="12" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
            <rect x="104" y="42" width="8" height="52" fill="#475569" />
            <polygon points="104,48 70,38 70,62 104,54" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <polygon points="112,48 146,38 146,62 112,54" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <path d="M62 44 Q56 50 62 56 M154 44 Q160 50 154 56" stroke="#EF4444" strokeWidth="2.5" fill="none" />
            <NumBadge cx={28} cy={28} n="1" bg="#0284C7" />

            {/* 2. Reinforcing house roof with sandbags */}
            <rect x="216" y="12" width="192" height="90" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <rect x="266" y="54" width="94" height="40" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
            <polygon points="256,56 313,26 370,56" fill="#D97706" />
            <ellipse cx="294" cy="40" rx="10" ry="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <ellipse cx="332" cy="40" rx="10" ry="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <NumBadge cx={232} cy={28} n="2" bg="#D97706" />

            {/* 3. Emergency supplies: flashlight, water, food */}
            <rect x="12" y="112" width="192" height="90" rx="12" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="2" />
            {/* Water bottle */}
            <rect x="52" y="136" width="22" height="46" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            {/* Flashlight */}
            <rect x="92" y="152" width="44" height="16" rx="4" fill="#10B981" stroke="#047857" strokeWidth="2" />
            <polygon points="136,152 148,144 148,176 136,168" fill="#FACC15" />
            {/* Food pack */}
            <rect x="158" y="144" width="32" height="36" rx="5" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
            <NumBadge cx={28} cy={128} n="3" bg="#0284C7" />

            {/* 4. Planting trees along riverbank */}
            <rect x="216" y="112" width="192" height="90" rx="12" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
            <path d="M216 178 Q312 162 408 182 L408 202 L216 202 Z" fill="#38BDF8" />
            <rect x="276" y="146" width="8" height="28" fill="#92400E" />
            <circle cx="280" cy="138" r="16" fill="#16A34A" />
            <rect x="342" y="144" width="8" height="30" fill="#92400E" />
            <circle cx="346" cy="136" r="18" fill="#22C55E" />
            <NumBadge cx={232} cy={128} n="4" bg="#16A34A" />
          </svg>
        );
    }
  };

  return (
    <div className={className}>
      <div className="bg-white/95 border border-slate-200/90 rounded-2xl p-2 shadow-xs">
        {renderScene()}
      </div>
    </div>
  );
};
