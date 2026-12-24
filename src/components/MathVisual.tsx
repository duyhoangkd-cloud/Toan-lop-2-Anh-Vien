import React from 'react';
import { MathVisualSpec } from '../types';

interface MathVisualProps {
  visual: MathVisualSpec;
}

export const MathVisual: React.FC<MathVisualProps> = ({ visual }) => {
  if (visual.kind === 'clock') {
    const cx = 110;
    const cy = 110;
    const r = 84;
    const hourDeg = ((visual.hour % 12) + visual.minute / 60) * 30 - 90;
    const minDeg = visual.minute * 6 - 90;

    const toRad = (d: number) => (d * Math.PI) / 180;
    const hx = cx + 48 * Math.cos(toRad(hourDeg));
    const hy = cy + 48 * Math.sin(toRad(hourDeg));
    const mx = cx + 68 * Math.cos(toRad(minDeg));
    const my = cy + 68 * Math.sin(toRad(minDeg));

    const rawDiff = ((visual.hour % 12) * 30) % 360;
    const clockwise = rawDiff <= 180;
    const arcR = 30;
    const startX = cx + arcR * Math.cos(toRad(minDeg));
    const startY = cy + arcR * Math.sin(toRad(minDeg));
    const endX = cx + arcR * Math.cos(toRad(hourDeg));
    const endY = cy + arcR * Math.sin(toRad(hourDeg));
    const sweepFlag = clockwise ? 1 : 0;

    const minuteText = visual.minute > 0 ? ` ${visual.minute} phút` : '';

    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 220 220"
          className="w-48 h-48 sm:w-52 sm:h-52"
          role="img"
          aria-label={`Đồng hồ chỉ ${visual.hour} giờ${minuteText}`}
        >
          {/* Outer Candy Kingdom pink clock bezel */}
          <circle cx={cx} cy={cy} r={r + 10} fill="#FFE4EE" stroke="#FF85B3" strokeWidth="3.5" />
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#3B2335" strokeWidth="2.5" />

          {/* Optional angle sector */}
          {visual.showAngleArc && rawDiff > 0 && (
            <path
              d={`M ${cx} ${cy} L ${startX} ${startY} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${endX} ${endY} Z`}
              fill="#FEF08A"
              stroke="#D97706"
              strokeWidth="2"
              opacity="0.85"
            />
          )}

          {/* Clock numbers */}
          {Array.from({ length: 12 }, (_, idx) => {
            const num = idx + 1;
            const angle = toRad(num * 30 - 90);
            const nx = cx + (r - 17) * Math.cos(angle);
            const ny = cy + (r - 17) * Math.sin(angle);
            const tx1 = cx + (r - 5) * Math.cos(angle);
            const ty1 = cy + (r - 5) * Math.sin(angle);
            const tx2 = cx + r * Math.cos(angle);
            const ty2 = cy + r * Math.sin(angle);
            return (
              <g key={num}>
                <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="#94A3B8" strokeWidth="2" />
                <text
                  x={nx}
                  y={ny + 4.5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#1E2B48"
                >
                  {num}
                </text>
              </g>
            );
          })}

          {/* Minute hand (long teal) */}
          <line x1={cx} y1={cy} x2={mx} y2={my} stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
          {/* Hour hand (short orange) */}
          <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#EA580C" strokeWidth="5.5" strokeLinecap="round" />
          {/* Center pin */}
          <circle cx={cx} cy={cy} r="5.5" fill="#1E2B48" />
        </svg>
      </div>
    );
  }

  /* =====================================================================
   * GRADE 2: NUMBER LINE (TIA SỐ — Bài 2, Bài 6, Bài 51)
   * ===================================================================== */
  if (visual.kind === 'number-line') {
    const count = Math.max(4, Math.min(8, visual.count));
    const leftX = 32;
    const rightX = 314;
    const stepPx = (rightX - leftX) / (count - 1);
    const axisY = 58;

    return (
      <div className="flex flex-col items-center py-2">
        {visual.label && (
          <p className="text-xs font-semibold text-[#54688A] mb-1">{visual.label}</p>
        )}
        <svg
          viewBox="0 0 360 112"
          className="w-full max-w-[360px] h-auto"
          role="img"
          aria-label="Tia số"
        >
          <rect x="4" y="6" width="352" height="100" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
          {/* Main ray with arrow */}
          <line x1="20" y1={axisY} x2="342" y2={axisY} stroke="#1E2B48" strokeWidth="3" strokeLinecap="round" />
          <polygon points="346,58 334,51 334,65" fill="#1E2B48" />

          {Array.from({ length: count }, (_, idx) => {
            const x = leftX + idx * stepPx;
            const val = visual.start + idx * visual.step;
            const isMissing = visual.missingIndex === idx;
            const isHighlight = visual.highlightIndex === idx;

            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={axisY - 9}
                  x2={x}
                  y2={axisY + 9}
                  stroke={isMissing ? '#EA580C' : isHighlight ? '#0D9488' : '#475569'}
                  strokeWidth={isMissing || isHighlight ? '3.5' : '2.2'}
                  strokeLinecap="round"
                />
                {isHighlight && !isMissing && (
                  <circle cx={x} cy={axisY} r="6" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2" />
                )}
                {isMissing ? (
                  <g>
                    <rect
                      x={x - 19}
                      y={axisY + 14}
                      width="38"
                      height="26"
                      rx="8"
                      fill="#FEF3C7"
                      stroke="#F59E0B"
                      strokeWidth="2.2"
                      strokeDasharray="4 2"
                    />
                    <text
                      x={x}
                      y={axisY + 32}
                      textAnchor="middle"
                      fontSize="15"
                      fontWeight="800"
                      fill="#B45309"
                    >
                      ?
                    </text>
                  </g>
                ) : (
                  <text
                    x={x}
                    y={axisY + 32}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="800"
                    fill={isHighlight ? '#0F766E' : '#1E2B48'}
                  >
                    {val}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  /* =====================================================================
   * GRADE 2: POLYLINE (ĐƯỜNG GẤP KHÚC — Bài 26, Bài 28)
   * ===================================================================== */
  if (visual.kind === 'polyline') {
    const segCount = visual.lengths.length;
    const pts: [number, number][] =
      segCount === 2
        ? [
            [42, 118],
            [164, 40],
            [298, 118],
          ]
        : segCount === 4
        ? [
            [28, 118],
            [96, 44],
            [176, 112],
            [250, 44],
            [316, 116],
          ]
        : [
            [34, 118],
            [118, 42],
            [218, 116],
            [308, 46],
          ];

    const segColors = ['#0D9488', '#F97316', '#3B82F6', '#8B5CF6'];

    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 344 156"
          className="w-full max-w-[344px] h-auto"
          role="img"
          aria-label={`Đường gấp khúc ${visual.labels.join('')}`}
        >
          <rect x="4" y="6" width="336" height="144" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />

          {/* Segments + length badges */}
          {visual.lengths.map((len, idx) => {
            const p1 = pts[idx];
            const p2 = pts[idx + 1];
            if (!p1 || !p2) return null;
            const mx = (p1[0] + p2[0]) / 2;
            const my = (p1[1] + p2[1]) / 2;
            const color = segColors[idx % segColors.length];
            const badgeOffsetY = p2[1] < p1[1] ? -16 : 20;
            return (
              <g key={idx}>
                <line
                  x1={p1[0]}
                  y1={p1[1]}
                  x2={p2[0]}
                  y2={p2[1]}
                  stroke={color}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <rect
                  x={mx - 24}
                  y={my + badgeOffsetY - 12}
                  width="48"
                  height="21"
                  rx="7"
                  fill="#FFFFFF"
                  stroke={color}
                  strokeWidth="1.8"
                />
                <text
                  x={mx}
                  y={my + badgeOffsetY + 2.5}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="#1E2B48"
                >
                  {len} {visual.unit}
                </text>
              </g>
            );
          })}

          {/* Vertices + labels */}
          {pts.slice(0, visual.labels.length).map((p, idx) => {
            const labelAbove = p[1] < 75;
            return (
              <g key={idx}>
                <circle cx={p[0]} cy={p[1]} r="5.5" fill="#1E2B48" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={p[0]}
                  y={labelAbove ? p[1] - 12 : p[1] + 21}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill="#1E2B48"
                >
                  {visual.labels[idx]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  /* =====================================================================
   * GRADE 2: 2D GEOMETRY (Điểm, Đoạn thẳng, Thẳng hàng, Đường cong, Tứ giác)
   * ===================================================================== */
  if (visual.kind === 'geometry2d') {
    const pts = visual.points ?? ['A', 'B', 'C'];

    if (visual.variant === 'segment-ruler') {
      const cm = Math.max(3, Math.min(11, visual.rulerCm ?? 6));
      const startX = 28;
      const pxPerCm = 24;
      const endX = startX + cm * pxPerCm;
      const [pA, pB] = [pts[0] ?? 'A', pts[1] ?? 'B'];

      return (
        <div className="flex justify-center py-2">
          <svg
            viewBox="0 0 340 132"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label={`Đoạn thẳng ${pA}${pB} đo bằng thước xăng-ti-mét`}
          >
            <rect x="4" y="6" width="332" height="120" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
            {/* Segment AB above ruler */}
            <line x1={startX} y1="42" x2={endX} y2="42" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx={startX} cy="42" r="5" fill="#1E2B48" />
            <circle cx={endX} cy="42" r="5" fill="#1E2B48" />
            <text x={startX} y="27" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E2B48">
              {pA}
            </text>
            <text x={endX} y="27" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E2B48">
              {pB}
            </text>
            {/* Dashed alignment drops */}
            <line x1={startX} y1="47" x2={startX} y2="62" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1={endX} y1="47" x2={endX} y2="62" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="3 3" />

            {/* Yellow cm ruler */}
            <rect x="16" y="62" width="308" height="46" rx="8" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
            {Array.from({ length: 12 }, (_, i) => {
              const x = startX + i * pxPerCm;
              return (
                <g key={i}>
                  <line x1={x} y1="62" x2={x} y2="76" stroke="#92400E" strokeWidth="2" />
                  {i < 11 && (
                    <line
                      x1={x + pxPerCm / 2}
                      y1="62"
                      x2={x + pxPerCm / 2}
                      y2="70"
                      stroke="#B45309"
                      strokeWidth="1.2"
                    />
                  )}
                  <text x={x} y="96" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#78350F">
                    {i}
                  </text>
                </g>
              );
            })}
            <text x="312" y="96" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#92400E">
              cm
            </text>
          </svg>
        </div>
      );
    }

    if (visual.variant === 'collinear' || visual.variant === 'non-collinear') {
      const isCollinear = visual.variant === 'collinear';
      const coords: [number, number][] = isCollinear
        ? [
            [62, 82],
            [154, 68],
            [248, 54],
          ]
        : [
            [64, 96],
            [156, 38],
            [246, 94],
          ];

      return (
        <div className="flex justify-center py-2">
          <svg
            viewBox="0 0 310 132"
            className="w-full max-w-[310px] h-auto"
            role="img"
            aria-label={`Ba điểm ${pts.join(', ')}`}
          >
            <rect x="4" y="6" width="302" height="120" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
            {isCollinear ? (
              <line x1="28" y1="87" x2="282" y2="49" stroke="#0D9488" strokeWidth="3" strokeDasharray="6 4" />
            ) : (
              <line x1="36" y1="96" x2="274" y2="94" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
            )}
            {coords.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="7" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.2" />
                <text x={x} y={y - 13} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1E2B48">
                  {pts[i] ?? ''}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    if (visual.variant === 'line-vs-curve') {
      const isCurve = visual.subLabel === 'curve';
      return (
        <div className="flex justify-center py-2">
          <svg
            viewBox="0 0 300 120"
            className="w-full max-w-[300px] h-auto"
            role="img"
            aria-label={isCurve ? 'Đường cong' : 'Đường thẳng'}
          >
            <rect x="4" y="6" width="292" height="108" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
            {isCurve ? (
              <path
                d="M 32 76 Q 92 18, 152 64 T 268 48"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            ) : (
              <line x1="28" y1="74" x2="272" y2="46" stroke="#0D9488" strokeWidth="4.5" strokeLinecap="round" />
            )}
          </svg>
        </div>
      );
    }

    if (visual.variant === 'count-quads') {
      return (
        <div className="flex justify-center py-2">
          <svg
            viewBox="0 0 290 148"
            className="w-full max-w-[290px] h-auto"
            role="img"
            aria-label="Hình ghép gồm các hình tứ giác"
          >
            <rect x="6" y="6" width="278" height="136" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
            <polygon
              points="54,32 146,32 134,116 54,116"
              fill="#CCFBF1"
              stroke="#0D9488"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <polygon
              points="146,32 236,32 236,116 134,116"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <text x="95" y="79" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0F766E">
              (1)
            </text>
            <text x="188" y="79" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              (2)
            </text>
          </svg>
        </div>
      );
    }

    // Default: quadrilateral
    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 280 148"
          className="w-full max-w-[280px] h-auto"
          role="img"
          aria-label="Hình tứ giác"
        >
          <rect x="6" y="6" width="268" height="136" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
          <polygon
            points="72,34 202,26 226,114 54,108"
            fill="#DBEAFE"
            stroke="#2563EB"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {[
            [72, 34, pts[0] ?? 'A', -12, -4],
            [202, 26, pts[1] ?? 'B', 14, -4],
            [226, 114, pts[2] ?? 'C', 14, 12],
            [54, 108, pts[3] ?? 'D', -14, 12],
          ].map(([x, y, lbl, dx, dy], idx) => (
            <g key={idx}>
              <circle cx={x as number} cy={y as number} r="4.5" fill="#1E2B48" />
              <text
                x={(x as number) + (dx as number)}
                y={(y as number) + (dy as number)}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill="#1E2B48"
              >
                {lbl as string}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  /* =====================================================================
   * GRADE 2: BALANCE SCALE (CÂN ĐĨA — Bài 15, Bài 17)
   * ===================================================================== */
  if (visual.kind === 'scale') {
    const angle =
      visual.tilt === 'left-heavier' ? -10 : visual.tilt === 'right-heavier' ? 10 : 0;
    const cx = 160;
    const pivotY = 104;

    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 320 166"
          className="w-full max-w-[320px] h-auto"
          role="img"
          aria-label="Cân đĩa ki-lô-gam"
        >
          <rect x="4" y="6" width="312" height="154" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
          {/* Base stand */}
          <path d="M 122 146 L 198 146 L 176 106 L 144 106 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <circle cx={cx} cy={pivotY} r="7" fill="#1E2B48" />
          {/* Balance indicator arrow */}
          <line x1={cx} y1={pivotY} x2={cx} y2={pivotY - 26} stroke="#0D9488" strokeWidth="2.5" strokeDasharray="3 2" />

          {/* Tilting beam */}
          <g transform={`rotate(${angle} ${cx} ${pivotY})`}>
            <line x1="58" y1={pivotY} x2="262" y2={pivotY} stroke="#1E2B48" strokeWidth="5" strokeLinecap="round" />

            {/* Left pan */}
            <line x1="74" y1={pivotY} x2="74" y2={pivotY - 14} stroke="#64748B" strokeWidth="2.5" />
            <path d="M 32 90 Q 74 100 116 90 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <rect x="38" y="48" width="72" height="40" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.2" />
            <text x="74" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">
              {visual.leftLabel}
            </text>

            {/* Right pan */}
            <line x1="246" y1={pivotY} x2="246" y2={pivotY - 14} stroke="#64748B" strokeWidth="2.5" />
            <path d="M 204 90 Q 246 100 288 90 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />

            {visual.rightLabel ? (
              <>
                <rect x="210" y="48" width="72" height="40" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.2" />
                <text x="246" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1E40AF">
                  {visual.rightLabel}
                </text>
              </>
            ) : (
              visual.rightWeights.map((w, idx) => {
                const count = visual.rightWeights.length;
                const boxW = count >= 3 ? 28 : 34;
                const gap = 5;
                const totalW = count * boxW + (count - 1) * gap;
                const startX = 246 - totalW / 2;
                const x = startX + idx * (boxW + gap);
                return (
                  <g key={idx}>
                    <rect x={x + boxW / 2 - 5} y="44" width="10" height="7" rx="3" fill="#475569" />
                    <rect x={x} y="50" width={boxW} height="38" rx="7" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
                    <text
                      x={x + boxW / 2}
                      y="73"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fill="#FEF08A"
                    >
                      {w}kg
                    </text>
                  </g>
                );
              })
            )}
          </g>

          {/* Status caption */}
          <text x={cx} y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748B">
            {visual.tilt === 'balanced'
              ? 'Cân đang thăng bằng'
              : visual.tilt === 'left-heavier'
              ? 'Bên trái thấp hơn'
              : 'Bên phải thấp hơn'}
          </text>
        </svg>
      </div>
    );
  }

  /* =====================================================================
   * GRADE 2 TERM 2: 3D SOLIDS (Khối trụ, Khối cầu, Khối lập phương, Khối hộp)
   * ===================================================================== */
  if (visual.kind === 'solid3d') {
    return (
      <div className="flex flex-col items-center py-2">
        <svg
          viewBox="0 0 240 154"
          className="w-56 h-auto"
          role="img"
          aria-label="Khối hình không gian"
        >
          <rect x="6" y="6" width="228" height="142" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />

          {visual.solid === 'cylinder' && (
            <g>
              <path
                d="M 76 42 L 76 112 A 44 15 0 0 0 164 112 L 164 42 Z"
                fill="#BAE6FD"
                stroke="#0284C7"
                strokeWidth="3"
              />
              <ellipse cx="120" cy="42" rx="44" ry="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <path
                d="M 76 112 A 44 15 0 0 1 164 112"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </g>
          )}

          {visual.solid === 'sphere' && (
            <g>
              <defs>
                <radialGradient id="sphereGrad" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="55%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#EA580C" />
                </radialGradient>
              </defs>
              <circle cx="120" cy="78" r="46" fill="url(#sphereGrad)" stroke="#C2410C" strokeWidth="2.8" />
              <ellipse
                cx="120"
                cy="78"
                rx="46"
                ry="14"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="5 4"
                opacity="0.7"
              />
              <ellipse cx="102" cy="56" rx="10" ry="6" fill="#FFFFFF" opacity="0.55" transform="rotate(-25 102 56)" />
            </g>
          )}

          {visual.solid === 'cube' && (
            <g>
              {/* Front face */}
              <polygon points="74,56 140,56 140,122 74,122" fill="#A7F3D0" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
              {/* Top face */}
              <polygon points="74,56 102,32 168,32 140,56" fill="#D1FAE5" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
              {/* Right face */}
              <polygon points="140,56 168,32 168,98 140,122" fill="#34D399" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
            </g>
          )}

          {visual.solid === 'cuboid' && (
            <g>
              <polygon points="50,62 158,62 158,120 50,120" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="3" strokeLinejoin="round" />
              <polygon points="50,62 84,36 192,36 158,62" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="3" strokeLinejoin="round" />
              <polygon points="158,62 192,36 192,94 158,120" fill="#A78BFA" stroke="#6D28D9" strokeWidth="3" strokeLinejoin="round" />
            </g>
          )}
        </svg>
        {visual.objectHint && (
          <p className="text-xs font-semibold text-[#54688A] mt-1">{visual.objectHint}</p>
        )}
      </div>
    );
  }

  if (visual.kind === 'angle') {
    const cx = 160;
    const cy = 152;
    const rayLen = 108;
    const baseRot = visual.showProtractor ? 0 : visual.rotationOffset ?? 0;
    const toRad = (d: number) => (d * Math.PI) / 180;
    const radA = toRad(-baseRot);
    const radB = toRad(-(baseRot + visual.degrees));
    const ax = cx + rayLen * Math.cos(radA);
    const ay = cy + rayLen * Math.sin(radA);
    const bx = cx + rayLen * Math.cos(radB);
    const by = cy + rayLen * Math.sin(radB);
    const arcR = 36;
    const asx = cx + arcR * Math.cos(radA);
    const asy = cy + arcR * Math.sin(radA);
    const aex = cx + arcR * Math.cos(radB);
    const aey = cy + arcR * Math.sin(radB);
    const largeArc = visual.degrees > 180 ? 1 : 0;

    return (
      <div className="flex justify-center py-2">
        <svg viewBox="0 0 320 190" className="w-full max-w-[320px] h-auto" role="img" aria-label={`Góc ${visual.degrees} độ`}>
          <path
            d={`M ${cx} ${cy} L ${asx} ${asy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${aex} ${aey} Z`}
            fill="#FDE68A"
            fillOpacity="0.7"
            stroke="#EA580C"
            strokeWidth="2.2"
          />
          <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="5" fill="#1E2B48" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'lines') {
    return (
      <div className="flex justify-center py-2">
        <svg viewBox="0 0 280 140" className="w-full max-w-[280px] h-auto" role="img" aria-label="Đường thẳng">
          <rect x="8" y="8" width="264" height="124" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
          <line x1="36" y1="54" x2="244" y2="54" stroke="#0D9488" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="36" y1="96" x2="244" y2="96" stroke="#3B82F6" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'shape') {
    const [vA, vB, vC, vD] = visual.vertexLabels;
    return (
      <div className="flex justify-center py-2">
        <svg viewBox="0 0 280 160" className="w-full max-w-[280px] h-auto" role="img" aria-label={`Hình tứ giác ${vA}${vB}${vC}${vD}`}>
          <rect x="8" y="6" width="264" height="148" rx="16" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
          <polygon
            points="64,34 216,34 216,124 64,124"
            fill="#E0F2FE"
            stroke="#2563EB"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  // Bar Chart / Pictogram Count Visual (Term 2 Statistics)
  if (visual.kind === 'barchart') {
    const maxVal = Math.max(...visual.bars.map((b) => b.value), 1);
    return (
      <div className="flex flex-col items-center py-2">
        <p className="text-xs font-semibold text-[#54688A] mb-2">
          {visual.title} ({visual.unit})
        </p>
        <svg viewBox="0 0 300 175" className="w-full max-w-[300px] h-auto" role="img" aria-label={visual.title}>
          <rect x="6" y="6" width="288" height="163" rx="14" fill="#FFF9FB" stroke="#F9C6D9" strokeWidth="1.5" />
          <line x1="28" y1="138" x2="276" y2="138" stroke="#94A3B8" strokeWidth="2" />
          {visual.bars.map((bar, idx) => {
            const barW = 38;
            const gap = 22;
            const x = 42 + idx * (barW + gap);
            const h = Math.max(16, Math.round((bar.value / maxVal) * 95));
            const y = 138 - h;
            return (
              <g key={bar.label}>
                <rect x={x} y={y} width={barW} height={h} rx="8" fill={bar.color} />
                <text
                  x={x + barW / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#1E2B48"
                >
                  {bar.value}
                </text>
                <text
                  x={x + barW / 2}
                  y={156}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#475569"
                >
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return null;
};
