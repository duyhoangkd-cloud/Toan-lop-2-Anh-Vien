import React from 'react';
import { CheckCircle2, PencilLine, RotateCcw, XCircle } from 'lucide-react';
import { ReviewMathVisualSpec } from '../data/reviewExamHK1';

interface ReviewMathVisualProps {
  visual: ReviewMathVisualSpec;
}

const WEEKDAY_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const BalanceScaleSVG: React.FC<{ leftLabel: string; rightWeights: number[] }> = ({
  leftLabel,
  rightWeights,
}) => {
  const isBasket = leftLabel.toLowerCase().includes('cam') || leftLabel.toLowerCase().includes('giỏ');
  const weightCount = rightWeights.length;
  const weightWidth = weightCount <= 2 ? 44 : 36;
  const gap = 6;
  const totalW = weightCount * weightWidth + Math.max(0, weightCount - 1) * gap;
  const startX = 295 - totalW / 2;

  return (
    <div className="my-3 rounded-2xl bg-[#FFFDF9] border border-amber-200/80 p-3 sm:p-4">
      <svg
        viewBox="0 0 420 185"
        className="w-full max-w-[440px] mx-auto h-auto select-none"
        role="img"
        aria-label={`Cân thăng bằng: đĩa trái có ${leftLabel}, đĩa phải có các quả cân ${rightWeights.join(' kg, ')} kg`}
      >
        {/* Base & central pillar */}
        <path d="M 155 170 L 265 170 L 248 152 L 172 152 Z" fill="#D97706" />
        <rect x="203" y="54" width="14" height="100" rx="5" fill="#F59E0B" />
        {/* Balance beam (perfectly horizontal = balanced) */}
        <rect x="92" y="52" width="236" height="9" rx="4.5" fill="#B45309" />
        {/* Center pivot & upright pointer */}
        <polygon points="210,32 204,52 216,52" fill="#EF4444" />
        <circle cx="210" cy="56" r="7" fill="#FFFBEB" stroke="#B45309" strokeWidth="3" />

        {/* Left strings & pan */}
        <line x1="125" y1="60" x2="88" y2="118" stroke="#92400E" strokeWidth="2.2" />
        <line x1="125" y1="60" x2="162" y2="118" stroke="#92400E" strokeWidth="2.2" />
        <path d="M 74 118 Q 125 138 176 118 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />

        {/* Left object (rice bag or orange basket) */}
        {isBasket ? (
          <g>
            {/* Orange basket */}
            <circle cx="109" cy="91" r="9" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
            <circle cx="125" cy="87" r="9.5" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
            <circle cx="141" cy="91" r="9" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
            <path d="M 97 94 L 153 94 L 146 118 L 104 118 Z" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <line x1="102" y1="104" x2="148" y2="104" stroke="#92400E" strokeWidth="1.5" />
            <line x1="115" y1="94" x2="118" y2="118" stroke="#92400E" strokeWidth="1.5" />
            <line x1="135" y1="94" x2="132" y2="118" stroke="#92400E" strokeWidth="1.5" />
          </g>
        ) : (
          <g>
            {/* Rice bag */}
            <path
              d="M 110 74 Q 125 80 140 74 L 136 84 Q 152 94 148 118 L 102 118 Q 98 94 114 84 Z"
              fill="#FEF3C7"
              stroke="#B45309"
              strokeWidth="2.2"
            />
            <line x1="112" y1="84" x2="138" y2="84" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
            <text x="125" y="106" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">
              ? kg
            </text>
          </g>
        )}
        <text x="125" y="148" textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350F">
          {leftLabel}
        </text>

        {/* Right strings & pan */}
        <line x1="295" y1="60" x2="258" y2="118" stroke="#92400E" strokeWidth="2.2" />
        <line x1="295" y1="60" x2="332" y2="118" stroke="#92400E" strokeWidth="2.2" />
        <path d="M 232 118 Q 295 138 358 118 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />

        {/* Right weights */}
        {rightWeights.map((kg, idx) => {
          const wx = startX + idx * (weightWidth + gap);
          const h = kg >= 5 ? 36 : kg >= 2 ? 30 : 25;
          const wy = 118 - h;
          return (
            <g key={`${kg}-${idx}`}>
              {/* Weight handle */}
              <circle
                cx={wx + weightWidth / 2}
                cy={wy - 3}
                r="4.5"
                fill="none"
                stroke="#334155"
                strokeWidth="2.5"
              />
              {/* Weight body */}
              <rect
                x={wx}
                y={wy}
                width={weightWidth}
                height={h}
                rx="5"
                fill="#475569"
                stroke="#1E293B"
                strokeWidth="1.8"
              />
              <text
                x={wx + weightWidth / 2}
                y={wy + h / 2 + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#FFFFFF"
              >
                {kg} kg
              </text>
            </g>
          );
        })}
        <text x="295" y="148" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
          Các quả cân
        </text>
      </svg>
    </div>
  );
};

const WaterCansSVG: React.FC<{ cans: { label: string; liters: number; color: string }[] }> = ({
  cans,
}) => {
  const maxL = Math.max(...cans.map((c) => c.liters), 15);
  return (
    <div className="my-3 rounded-2xl bg-sky-50/70 border border-sky-200/80 p-3 sm:p-4">
      <svg
        viewBox="0 0 420 155"
        className="w-full max-w-[440px] mx-auto h-auto select-none"
        role="img"
        aria-label={cans.map((c) => `${c.label} ${c.liters} lít`).join(', ')}
      >
        {cans.map((can, idx) => {
          const cx = 75 + idx * 135;
          const ratio = Math.max(0.35, can.liters / maxL);
          const fillH = Math.round(62 * ratio);
          return (
            <g key={can.label}>
              {/* Cap & handle */}
              <rect x={cx - 12} y="16" width="24" height="10" rx="3" fill="#475569" />
              <path
                d={`M ${cx + 12} 28 L ${cx + 28} 28 Q ${cx + 34} 28 ${cx + 34} 38 L ${cx + 34} 52`}
                fill="none"
                stroke="#64748B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Can outline */}
              <rect
                x={cx - 32}
                y="28"
                width="64"
                height="84"
                rx="12"
                fill="#FFFFFF"
                stroke="#334155"
                strokeWidth="2.5"
              />
              {/* Liquid fill */}
              <rect
                x={cx - 29}
                y={109 - fillH}
                width="58"
                height={fillH}
                rx="9"
                fill={can.color}
                fillOpacity="0.28"
              />
              <line
                x1={cx - 28}
                y1={109 - fillH}
                x2={cx + 28}
                y2={109 - fillH}
                stroke={can.color}
                strokeWidth="2.5"
              />
              {/* Volume label inside can */}
              <text
                x={cx}
                y="79"
                textAnchor="middle"
                fontSize="16"
                fontWeight="900"
                fill="#0F172A"
              >
                {can.liters} l
              </text>
              {/* Can name below */}
              <text
                x={cx}
                y="134"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill="#1E293B"
              >
                {can.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const GeometryPanelSVG: React.FC<{
  variant: 'exam1-polyline-collinear' | 'exam2-lines-quads' | 'exam3-collinear-polyline';
}> = ({ variant }) => {
  if (variant === 'exam1-polyline-collinear') {
    return (
      <div className="my-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl bg-indigo-50/50 border border-indigo-200/80 p-3">
          <div className="text-xs font-extrabold text-indigo-800 mb-1.5">
            Hình 1: Đường gấp khúc ABCD
          </div>
          <svg
            viewBox="0 0 260 130"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Đường gấp khúc ABCD gồm các đoạn AB 14 cm, BC 18 cm, CD 15 cm"
          >
            <polyline
              points="24,96 86,34 166,92 234,36"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              { x: 24, y: 96, name: 'A', dx: -4, dy: 20 },
              { x: 86, y: 34, name: 'B', dx: 0, dy: -12 },
              { x: 166, y: 92, name: 'C', dx: 0, dy: 22 },
              { x: 234, y: 36, name: 'D', dx: 4, dy: -12 },
            ].map((pt) => (
              <g key={pt.name}>
                <circle cx={pt.x} cy={pt.y} r="5.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={pt.x + pt.dx}
                  y={pt.y + pt.dy}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="900"
                  fill="#1E1B4B"
                >
                  {pt.name}
                </text>
              </g>
            ))}
            <text x="42" y="56" fontSize="11.5" fontWeight="800" fill="#4338CA">
              14 cm
            </text>
            <text x="128" y="55" fontSize="11.5" fontWeight="800" fill="#4338CA">
              18 cm
            </text>
            <text x="196" y="82" fontSize="11.5" fontWeight="800" fill="#4338CA">
              15 cm
            </text>
          </svg>
        </div>

        <div className="rounded-2xl bg-emerald-50/50 border border-emerald-200/80 p-3">
          <div className="text-xs font-extrabold text-emerald-800 mb-1.5">
            Hình 2: Các điểm M, N, P, Q
          </div>
          <svg
            viewBox="0 0 260 130"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Đường thẳng đi qua ba điểm M, N, P và điểm Q nằm phía trên không thẳng hàng"
          >
            <line
              x1="20"
              y1="92"
              x2="240"
              y2="92"
              stroke="#059669"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {[
              { x: 48, y: 92, name: 'M', dy: 22 },
              { x: 130, y: 92, name: 'N', dy: 22 },
              { x: 212, y: 92, name: 'P', dy: 22 },
              { x: 130, y: 36, name: 'Q', dy: -12 },
            ].map((pt) => (
              <g key={pt.name}>
                <circle cx={pt.x} cy={pt.y} r="6" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={pt.x}
                  y={pt.y + pt.dy}
                  textAnchor="middle"
                  fontSize="13.5"
                  fontWeight="900"
                  fill="#064E3B"
                >
                  {pt.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  }

  if (variant === 'exam2-lines-quads') {
    return (
      <div className="my-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl bg-sky-50/55 border border-sky-200/80 p-3">
          <div className="text-xs font-extrabold text-sky-900 mb-1.5">
            Hình 1: Các đường a, b và đường MNP
          </div>
          <svg
            viewBox="0 0 260 146"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Ba đường: đường a thẳng, đường b uốn cong, đường c gấp khúc MNP gồm MN 12 cm và NP 19 cm"
          >
            {/* Line a: straight */}
            <text x="14" y="28" fontSize="13" fontWeight="900" fill="#0369A1">
              a)
            </text>
            <line x1="40" y1="24" x2="236" y2="24" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />

            {/* Line b: curved */}
            <text x="14" y="68" fontSize="13" fontWeight="900" fill="#7C3AED">
              b)
            </text>
            <path
              d="M 40 66 Q 88 38 138 66 T 236 62"
              fill="none"
              stroke="#7C3AED"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Line c: polyline MNP */}
            <text x="14" y="114" fontSize="13" fontWeight="900" fill="#DB2777">
              c)
            </text>
            <polyline
              points="44,126 124,90 232,124"
              fill="none"
              stroke="#DB2777"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              { x: 44, y: 126, name: 'M', dy: 15 },
              { x: 124, y: 90, name: 'N', dy: -9 },
              { x: 232, y: 124, name: 'P', dy: 15 },
            ].map((pt) => (
              <g key={pt.name}>
                <circle cx={pt.x} cy={pt.y} r="5" fill="#BE185D" stroke="#FFFFFF" strokeWidth="1.8" />
                <text
                  x={pt.x}
                  y={pt.y + pt.dy}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="900"
                  fill="#831843"
                >
                  {pt.name}
                </text>
              </g>
            ))}
            <text x="68" y="102" fontSize="11.5" fontWeight="800" fill="#9D174D">
              12 cm
            </text>
            <text x="176" y="102" fontSize="11.5" fontWeight="800" fill="#9D174D">
              19 cm
            </text>
          </svg>
        </div>

        <div className="rounded-2xl bg-amber-50/60 border border-amber-200/80 p-3">
          <div className="text-xs font-extrabold text-amber-900 mb-1.5">
            Hình 2: Đếm số hình tứ giác
          </div>
          <svg
            viewBox="0 0 260 146"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Một hình chữ nhật lớn được chia dọc thành hai hình chữ nhật nhỏ ghép sát nhau"
          >
            <rect
              x="44"
              y="26"
              width="172"
              height="94"
              fill="#FEF3C7"
              stroke="#B45309"
              strokeWidth="3.5"
            />
            <line x1="130" y1="26" x2="130" y2="120" stroke="#B45309" strokeWidth="3.5" />
          </svg>
        </div>
      </div>
    );
  }

  // exam3-collinear-polyline
  return (
    <div className="my-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="rounded-2xl bg-teal-50/55 border border-teal-200/80 p-3">
        <div className="text-xs font-extrabold text-teal-900 mb-1.5">
          Hình 1: Ba điểm A, B, C thẳng hàng
        </div>
        <svg
          viewBox="0 0 260 126"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Đoạn thẳng có ba điểm A, B, C nằm thẳng hàng"
        >
          <line x1="34" y1="68" x2="226" y2="68" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          {[
            { x: 34, name: 'A' },
            { x: 124, name: 'B' },
            { x: 226, name: 'C' },
          ].map((pt) => (
            <g key={pt.name}>
              <circle cx={pt.x} cy="68" r="6" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />
              <text
                x={pt.x}
                y="48"
                textAnchor="middle"
                fontSize="14"
                fontWeight="900"
                fill="#115E59"
              >
                {pt.name}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-2xl bg-violet-50/55 border border-violet-200/80 p-3">
        <div className="text-xs font-extrabold text-violet-900 mb-1.5">
          Hình 2: Đường gấp khúc PQRS
        </div>
        <svg
          viewBox="0 0 260 126"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Đường gấp khúc PQRS gồm PQ 15 cm, QR 16 cm, RS 19 cm"
        >
          <polyline
            points="24,94 88,36 164,90 236,34"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            { x: 24, y: 94, name: 'P', dy: 20 },
            { x: 88, y: 36, name: 'Q', dy: -12 },
            { x: 164, y: 90, name: 'R', dy: 21 },
            { x: 236, y: 34, name: 'S', dy: -12 },
          ].map((pt) => (
            <g key={pt.name}>
              <circle cx={pt.x} cy={pt.y} r="5.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />
              <text
                x={pt.x}
                y={pt.y + pt.dy}
                textAnchor="middle"
                fontSize="13"
                fontWeight="900"
                fill="#4C1D95"
              >
                {pt.name}
              </text>
            </g>
          ))}
          <text x="42" y="56" fontSize="11.5" fontWeight="800" fill="#5B21B6">
            15 cm
          </text>
          <text x="128" y="56" fontSize="11.5" fontWeight="800" fill="#5B21B6">
            16 cm
          </text>
          <text x="198" y="80" fontSize="11.5" fontWeight="800" fill="#5B21B6">
            19 cm
          </text>
        </svg>
      </div>
    </div>
  );
};

const ClockAndCalendarVisual: React.FC<{
  clockHour: number;
  clockMinute: number;
  calendarMonth: number;
  calendarDays: number;
  calendarStartWeekday: number;
  highlightDay?: number;
}> = ({
  clockHour,
  clockMinute,
  calendarMonth,
  calendarDays,
  calendarStartWeekday,
  highlightDay,
}) => {
  // Exact trigonometric angles (0 deg = 3 o'clock, -90 deg = 12 o'clock)
  const hourAngleDeg = ((clockHour % 12) + clockMinute / 60) * 30 - 90;
  const minAngleDeg = clockMinute * 6 - 90;
  const hourRad = (hourAngleDeg * Math.PI) / 180;
  const minRad = (minAngleDeg * Math.PI) / 180;

  const cx = 85;
  const cy = 85;
  const hx = cx + Math.cos(hourRad) * 36;
  const hy = cy + Math.sin(hourRad) * 36;
  const mx = cx + Math.cos(minRad) * 52;
  const my = cy + Math.sin(minRad) * 52;

  const calendarCells: (number | null)[] = [];
  for (let i = 0; i < calendarStartWeekday; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= calendarDays; d++) {
    calendarCells.push(d);
  }
  while (calendarCells.length % 7 !== 0) {
    calendarCells.push(null);
  }

  return (
    <div className="my-3 grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
      {/* Analog Clock (NO digital time readout!) */}
      <div className="rounded-2xl bg-amber-50/55 border border-amber-200/80 p-3.5 flex flex-col items-center justify-center">
        <div className="text-xs font-extrabold text-amber-900 mb-2">Đồng hồ</div>
        <svg
          viewBox="0 0 170 170"
          className="w-40 h-40 select-none"
          role="img"
          aria-label="Mặt đồng hồ kim chỉ giờ và phút"
        >
          {/* Outer rim */}
          <circle cx={cx} cy={cy} r="76" fill="#F59E0B" />
          <circle cx={cx} cy={cy} r="69" fill="#FFFFFF" stroke="#FEF3C7" strokeWidth="2" />

          {/* 60 minute ticks */}
          {Array.from({ length: 60 }).map((_, i) => {
            const rad = ((i * 6 - 90) * Math.PI) / 180;
            const isMajor = i % 5 === 0;
            const r1 = isMajor ? 58 : 62;
            const r2 = 66;
            return (
              <line
                key={i}
                x1={cx + Math.cos(rad) * r1}
                y1={cy + Math.sin(rad) * r1}
                x2={cx + Math.cos(rad) * r2}
                y2={cy + Math.sin(rad) * r2}
                stroke={isMajor ? '#1E293B' : '#CBD5E1'}
                strokeWidth={isMajor ? 2.4 : 1.1}
                strokeLinecap="round"
              />
            );
          })}

          {/* Numbers 1..12 */}
          {Array.from({ length: 12 }).map((_, i) => {
            const num = i + 1;
            const rad = ((num * 30 - 90) * Math.PI) / 180;
            const tx = cx + Math.cos(rad) * 48;
            const ty = cy + Math.sin(rad) * 48 + 4.5;
            return (
              <text
                key={num}
                x={tx}
                y={ty}
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="900"
                fill="#1E293B"
              >
                {num}
              </text>
            );
          })}

          {/* Minute hand (long blue) */}
          <line
            x1={cx}
            y1={cy}
            x2={mx}
            y2={my}
            stroke="#2563EB"
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Hour hand (shorter dark rose) */}
          <line
            x1={cx}
            y1={cy}
            x2={hx}
            y2={hy}
            stroke="#E11D48"
            strokeWidth="5.2"
            strokeLinecap="round"
          />

          {/* Center pin */}
          <circle cx={cx} cy={cy} r="5.2" fill="#1E293B" />
          <circle cx={cx} cy={cy} r="2.2" fill="#FDE047" />
        </svg>
        <div className="mt-1.5 flex items-center gap-3 text-[11px] font-bold text-slate-600">
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-1.5 rounded-full bg-rose-600 inline-block" /> Kim giờ
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-1 rounded-full bg-blue-600 inline-block" /> Kim phút
          </span>
        </div>
      </div>

      {/* Month Calendar */}
      <div className="rounded-2xl bg-white border border-sky-200/90 p-3 flex flex-col justify-between">
        <div className="rounded-xl bg-sky-600 text-white text-center py-1.5 text-sm font-extrabold tracking-wide mb-2">
          THÁNG {calendarMonth}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {WEEKDAY_HEADERS.map((wd, idx) => (
            <div
              key={wd}
              className={`text-[11px] font-extrabold py-0.5 rounded ${
                idx === 6 ? 'text-rose-600 bg-rose-50' : 'text-slate-600 bg-slate-50'
              }`}
            >
              {wd}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center tabular-nums">
          {calendarCells.map((day, idx) => {
            const isSunday = idx % 7 === 6;
            const isHighlight = day !== null && highlightDay === day;
            return (
              <div
                key={idx}
                className={`h-7 flex items-center justify-center rounded-lg text-xs font-bold ${
                  day === null
                    ? ''
                    : isHighlight
                    ? 'bg-amber-100 text-amber-900 ring-2 ring-amber-400 font-black'
                    : isSunday
                    ? 'text-rose-600'
                    : 'text-slate-700'
                }`}
              >
                {day ?? ''}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ReviewMathVisual: React.FC<ReviewMathVisualProps> = ({ visual }) => {
  switch (visual.kind) {
    case 'balance-scale':
      return <BalanceScaleSVG leftLabel={visual.leftLabel} rightWeights={visual.rightWeights} />;
    case 'water-cans':
      return <WaterCansSVG cans={visual.cans} />;
    case 'geometry-panel':
      return <GeometryPanelSVG variant={visual.variant} />;
    case 'clock-calendar':
      return (
        <ClockAndCalendarVisual
          clockHour={visual.clockHour}
          clockMinute={visual.clockMinute}
          calendarMonth={visual.calendarMonth}
          calendarDays={visual.calendarDays}
          calendarStartWeekday={visual.calendarStartWeekday}
          highlightDay={visual.highlightDay}
        />
      );
    default:
      return null;
  }
};

// =========================================================================
// INTERACTIVE RULER DRAWER FOR "VẼ ĐOẠN THẲNG"
// =========================================================================

interface InteractiveRulerDrawerProps {
  segmentName: string;
  targetCm: number;
  maxCm: number;
  paperTip: string;
  startCm: number | null;
  endCm: number | null;
  onChange: (start: number | null, end: number | null) => void;
  submitted: boolean;
}

export const InteractiveRulerDrawer: React.FC<InteractiveRulerDrawerProps> = ({
  segmentName,
  targetCm,
  maxCm,
  paperTip,
  startCm,
  endCm,
  onChange,
  submitted,
}) => {
  const firstLetter = segmentName.charAt(0) || 'A';
  const secondLetter = segmentName.charAt(1) || 'B';

  const handleTickClick = (cm: number) => {
    if (submitted) return;
    if (startCm === null) {
      onChange(cm, null);
    } else if (endCm === null) {
      if (cm === startCm) {
        onChange(null, null);
      } else {
        onChange(startCm, cm);
      }
    } else {
      // Start fresh from newly tapped tick
      onChange(cm, null);
    }
  };

  const hasSegment = startCm !== null && endCm !== null;
  const drawnLength = hasSegment ? Math.abs(endCm - startCm) : null;
  const isCorrect = drawnLength !== null && drawnLength === targetCm;

  const padX = 28;
  const usableW = 544;
  const svgW = usableW + padX * 2;
  const cmToX = (cm: number) => padX + (cm / maxCm) * usableW;

  const leftPoint = hasSegment ? Math.min(startCm, endCm) : startCm;
  const rightPoint = hasSegment ? Math.max(startCm, endCm) : null;

  return (
    <div className="mt-3 rounded-2xl bg-[#FFFDF8] border border-amber-200/90 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs sm:text-sm font-bold text-[#3B2335]">
          {startCm === null
            ? `Chạm vào 1 vạch số trên thước để đặt điểm ${firstLetter} (gợi ý: vạch 0 cm).`
            : endCm === null
            ? `Đã đặt điểm ${firstLetter} tại vạch ${startCm} cm. Hãy chạm vạch tiếp theo để đặt điểm ${secondLetter}!`
            : `Đã vẽ đoạn thẳng ${segmentName} từ vạch ${leftPoint} cm đến vạch ${rightPoint} cm (dài ${drawnLength} cm).`}
        </div>
        {!submitted && (startCm !== null || endCm !== null) && (
          <button
            type="button"
            onClick={() => onChange(null, null)}
            className="min-h-[36px] px-3 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-xs font-extrabold text-amber-800 inline-flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Xóa vẽ lại
          </button>
        )}
      </div>

      {/* SVG Ruler + Live Drawn Segment */}
      <div className="overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${svgW} 138`}
          className="w-full min-w-[460px] h-auto select-none"
          role="img"
          aria-label={`Thước kẻ có vạch chia xăng-ti-mét từ 0 đến ${maxCm} cm`}
        >
          {/* Drawing area above ruler */}
          {hasSegment && leftPoint !== null && rightPoint !== null && (
            <g>
              <line
                x1={cmToX(leftPoint)}
                y1={38}
                x2={cmToX(rightPoint)}
                y2={38}
                stroke={submitted ? (isCorrect ? '#10B981' : '#EF4444') : '#EC4899'}
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Dotted drop guides to ruler */}
              <line
                x1={cmToX(leftPoint)}
                y1={38}
                x2={cmToX(leftPoint)}
                y2={64}
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <line
                x1={cmToX(rightPoint)}
                y1={38}
                x2={cmToX(rightPoint)}
                y2={64}
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              {/* Length label above midpoint */}
              <text
                x={(cmToX(leftPoint) + cmToX(rightPoint)) / 2}
                y={22}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="900"
                fill={submitted ? (isCorrect ? '#047857' : '#B91C1C') : '#BE185D'}
              >
                {drawnLength} cm
              </text>
            </g>
          )}

          {/* First endpoint dot */}
          {startCm !== null && (
            <g>
              <circle
                cx={cmToX(startCm)}
                cy={38}
                r="7"
                fill={submitted ? (isCorrect ? '#10B981' : '#EF4444') : '#EC4899'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <text
                x={cmToX(startCm)}
                y={22}
                textAnchor="middle"
                fontSize="14"
                fontWeight="900"
                fill="#1E293B"
              >
                {hasSegment && endCm !== null && endCm < startCm ? secondLetter : firstLetter}
              </text>
            </g>
          )}

          {/* Second endpoint dot */}
          {endCm !== null && (
            <g>
              <circle
                cx={cmToX(endCm)}
                cy={38}
                r="7"
                fill={submitted ? (isCorrect ? '#10B981' : '#EF4444') : '#EC4899'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <text
                x={cmToX(endCm)}
                y={22}
                textAnchor="middle"
                fontSize="14"
                fontWeight="900"
                fill="#1E293B"
              >
                {startCm !== null && endCm < startCm ? firstLetter : secondLetter}
              </text>
            </g>
          )}

          {/* Yellow wooden/plastic ruler body */}
          <rect
            x="10"
            y="64"
            width={svgW - 20}
            height="62"
            rx="8"
            fill="#FEF08A"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />

          {/* Half-cm ticks */}
          {Array.from({ length: maxCm }).map((_, i) => {
            const x = cmToX(i + 0.5);
            return (
              <line
                key={`half-${i}`}
                x1={x}
                y1="64"
                x2={x}
                y2="78"
                stroke="#A16207"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Major cm ticks + numbers + clickable columns */}
          {Array.from({ length: maxCm + 1 }).map((_, cm) => {
            const x = cmToX(cm);
            const isSelected = cm === startCm || cm === endCm;
            return (
              <g
                key={cm}
                onClick={() => handleTickClick(cm)}
                className={submitted ? 'cursor-default' : 'cursor-pointer'}
              >
                {/* Generous invisible hit box */}
                <rect x={x - 16} y="54" width="32" height="78" fill="transparent" />
                <line
                  x1={x}
                  y1="64"
                  x2={x}
                  y2="88"
                  stroke={isSelected ? '#BE185D' : '#713F12'}
                  strokeWidth={isSelected ? 3.5 : 2.2}
                />
                {isSelected && (
                  <circle cx={x} cy="107" r="12" fill="#EC4899" fillOpacity="0.18" />
                )}
                <text
                  x={x}
                  y="112"
                  textAnchor="middle"
                  fontSize="13.5"
                  fontWeight={isSelected ? '900' : '800'}
                  fill={isSelected ? '#BE185D' : '#713F12'}
                >
                  {cm}
                </text>
              </g>
            );
          })}

          {/* Unit label */}
          <text x={svgW - 22} y="112" textAnchor="end" fontSize="11" fontWeight="800" fill="#854D0E">
            cm
          </text>
        </svg>
      </div>

      {/* Quick touch buttons for smaller mobile screens */}
      {!submitted && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {Array.from({ length: maxCm + 1 }).map((_, cm) => {
            const isSelected = cm === startCm || cm === endCm;
            return (
              <button
                key={cm}
                type="button"
                onClick={() => handleTickClick(cm)}
                className={`min-w-[36px] min-h-[36px] px-2 rounded-xl text-xs font-extrabold tabular-nums transition-all border ${
                  isSelected
                    ? 'bg-pink-600 text-white border-pink-600 shadow-xs'
                    : 'bg-white text-[#3B2335] border-amber-200 hover:bg-amber-50'
                }`}
              >
                {cm}
              </button>
            );
          })}
        </div>
      )}

      {/* Result & Paper Practice Guide */}
      {submitted && (
        <div
          className={`rounded-xl p-3 border text-xs sm:text-sm space-y-1.5 ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2 font-extrabold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Chính xác! Con đã vẽ đoạn thẳng {segmentName} dài đúng {targetCm} cm.
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                {hasSegment
                  ? `Đoạn thẳng con vẽ dài ${drawnLength} cm, cần vẽ đúng ${targetCm} cm.`
                  : `Con chưa hoàn thành vẽ đoạn thẳng ${segmentName} dài ${targetCm} cm.`}
              </>
            )}
          </div>
          <div className="flex items-start gap-2 text-slate-700 font-semibold">
            <PencilLine className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-900">Mẹo vẽ ra giấy thi:</strong> {paperTip}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
