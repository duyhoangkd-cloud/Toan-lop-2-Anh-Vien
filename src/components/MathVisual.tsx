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

  // Arrow-Chain 3-Step Calculation Visual (Đề 1 Câu 2)
  if (visual.kind === 'arrow-chain') {
    const { start, steps } = visual;
    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 380 104"
          className="w-full max-w-[390px] h-auto"
          role="img"
          aria-label="Sơ đồ chuỗi phép tính theo chiều mũi tên"
        >
          <rect
            x="4"
            y="6"
            width="372"
            height="92"
            rx="18"
            fill="#FFF9FB"
            stroke="#F9C6D9"
            strokeWidth="1.5"
          />
          <defs>
            <marker
              id="pinkArrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="#E11D74" />
            </marker>
          </defs>

          {/* Start Pink Circle */}
          <circle cx="44" cy="54" r="24" fill="#FFE4EE" stroke="#FF85B3" strokeWidth="2.4" />
          <text
            x="44"
            y="60"
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            fill="#3B2335"
          >
            {start}
          </text>

          {/* Step 1 Arrow + Mint Node */}
          {steps[0] && (
            <>
              <text x="92" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BE185D">
                {steps[0].op === '-' ? '−' : '+'} {steps[0].val}
              </text>
              <line
                x1="71"
                y1="54"
                x2="112"
                y2="54"
                stroke="#E11D74"
                strokeWidth="2.4"
                markerEnd="url(#pinkArrow)"
              />
              <rect
                x="118"
                y="32"
                width="44"
                height="44"
                rx="14"
                fill="#DCFCE7"
                stroke="#34D399"
                strokeWidth="2.2"
              />
              <text x="140" y="59" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065F46">
                ...
              </text>
            </>
          )}

          {/* Step 2 Arrow + Lavender Node */}
          {steps[1] && (
            <>
              <text x="188" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BE185D">
                {steps[1].op === '-' ? '−' : '+'} {steps[1].val}
              </text>
              <line
                x1="166"
                y1="54"
                x2="207"
                y2="54"
                stroke="#E11D74"
                strokeWidth="2.4"
                markerEnd="url(#pinkArrow)"
              />
              <rect
                x="213"
                y="32"
                width="44"
                height="44"
                rx="14"
                fill="#F3E8FF"
                stroke="#C084FC"
                strokeWidth="2.2"
              />
              <text x="235" y="59" textAnchor="middle" fontSize="14" fontWeight="800" fill="#6B21A8">
                ...
              </text>
            </>
          )}

          {/* Step 3 Arrow + Golden Star Target */}
          {steps[2] && (
            <>
              <text x="284" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BE185D">
                {steps[2].op === '-' ? '−' : '+'} {steps[2].val}
              </text>
              <line
                x1="261"
                y1="54"
                x2="301"
                y2="54"
                stroke="#E11D74"
                strokeWidth="2.4"
                markerEnd="url(#pinkArrow)"
              />
              <polygon
                points="335,23 343,42 364,44 348,57 353,77 335,66 317,77 322,57 306,44 327,42"
                fill="#FEF08A"
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <text x="335" y="59" textAnchor="middle" fontSize="18" fontWeight="900" fill="#92400E">
                ?
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  // Monthly Calendar Table Visual (Đề 3 & Đề 4)
  if (visual.kind === 'calendar') {
    const { month, daysInMonth, startWeekday, highlightDay } = visual;
    const headers = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const cells: (number | null)[] = [];
    for (let i = 0; i < startWeekday; i += 1) cells.push(null);
    for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);

    return (
      <div className="flex justify-center py-2">
        <div
          className="w-full max-w-[350px] rounded-2xl border-2 border-[#F8C8DC] bg-[#FFF9FB] overflow-hidden shadow-xs"
          role="img"
          aria-label={`Tờ lịch Tháng ${month}`}
        >
          <div className="bg-[#FFE4EE] px-4 py-2 text-center border-b border-[#F8C8DC]">
            <span className="text-sm font-extrabold text-[#BE185D] tracking-wide">
              Tờ lịch Tháng {month}
            </span>
          </div>
          <div className="grid grid-cols-7 text-center text-xs font-extrabold border-b border-[#F8C8DC] bg-white">
            {headers.map((h, idx) => (
              <div
                key={h}
                className={`py-1.5 ${
                  idx === 6 ? 'text-[#E11D48] bg-[#FFF1F2]' : 'text-[#4A2545]'
                }`}
              >
                {h}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 text-center text-sm font-bold tabular-nums">
            {cells.map((day, idx) => {
              const isSunday = idx % 7 === 6;
              const isHighlighted = day !== null && day === highlightDay;
              return (
                <div
                  key={idx}
                  className={`py-1.5 border-b border-r border-[#FCE7F3] last:border-r-0 flex items-center justify-center ${
                    isSunday ? 'bg-[#FFF5F7]' : 'bg-white'
                  }`}
                >
                  {day !== null ? (
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center ${
                        isHighlighted
                          ? 'bg-[#FFE4EE] text-[#BE185D] ring-2 ring-[#FF5C8D] font-extrabold'
                          : isSunday
                          ? 'text-[#E11D48]'
                          : 'text-[#3B2335]'
                      }`}
                    >
                      {day}
                    </span>
                  ) : (
                    <span className="w-7 h-7" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Authentic HK1 Exam Geometry Figures (Đề 1–10)
  if (visual.kind === 'exam-shape') {
    const fig = visual.figureId;
    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 300 172"
          className="w-full max-w-[310px] h-auto"
          role="img"
          aria-label="Hình vẽ hình học ôn thi Toán lớp 2"
        >
          <rect
            x="6"
            y="6"
            width="288"
            height="160"
            rx="16"
            fill="#FFF9FB"
            stroke="#F9C6D9"
            strokeWidth="1.5"
          />

          {/* Đề 1 Câu 6 & Đề 8 Câu 5: Right triangle + rectangle with X diagonals (4 hình tứ giác) */}
          {fig === 'tri-rect-x' && (
            <g stroke="#3B2335" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
              <polygon points="44,140 124,38 256,38 256,140" fill="#FFE4EE" fillOpacity="0.45" />
              <line x1="124" y1="38" x2="124" y2="140" />
              <line x1="124" y1="38" x2="256" y2="140" />
              <line x1="124" y1="140" x2="256" y2="38" />
            </g>
          )}

          {/* Đề 2 Câu 5: Split triangle / diamond (6 hình tam giác) */}
          {fig === 'split-tri-6' && (
            <g stroke="#3B2335" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
              <polygon points="142,20 56,106 146,154 240,106" fill="#F3E8FF" fillOpacity="0.55" />
              <line x1="56" y1="106" x2="240" y2="106" />
              <line x1="142" y1="20" x2="142" y2="106" />
              <line x1="142" y1="106" x2="191" y2="63" />
            </g>
          )}

          {/* Đề 3 Câu 6 & Đề 9 Câu 6: Trapezoid + vertical divider + left diagonal (4 hình tứ giác) */}
          {fig === 'trap-left-diag' && (
            <g stroke="#3B2335" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
              <polygon points="88,36 212,36 256,138 44,138" fill="#FFF3C4" fillOpacity="0.65" />
              <line x1="150" y1="36" x2="150" y2="138" />
              <line x1="150" y1="36" x2="44" y2="138" />
            </g>
          )}

          {/* Đề 4 Câu 4: Inverted trapezoid + vertical divider + left diagonal (4 tứ giác, 2 tam giác) */}
          {fig === 'inv-trap-diag' && (
            <g stroke="#3B2335" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
              <polygon points="46,36 254,36 210,138 90,138" fill="#FFE4EE" fillOpacity="0.55" />
              <line x1="150" y1="36" x2="150" y2="138" />
              <line x1="150" y1="36" x2="90" y2="138" />
            </g>
          )}

          {/* Đề 5 Câu 4: Trapezoid ABCD with H on DC, segments AH & BH (8 đoạn thẳng) */}
          {fig === 'trap-segments-8' && (
            <g>
              <polygon
                points="106,36 196,36 246,134 54,134"
                fill="#E0F2FE"
                fillOpacity="0.55"
                stroke="#2563EB"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <line x1="106" y1="36" x2="106" y2="134" stroke="#2563EB" strokeWidth="2.8" />
              <line x1="196" y1="36" x2="106" y2="134" stroke="#2563EB" strokeWidth="2.8" />
              {[
                { x: 106, y: 36, lbl: 'A', dx: 0, dy: -10 },
                { x: 196, y: 36, lbl: 'B', dx: 0, dy: -10 },
                { x: 246, y: 134, lbl: 'C', dx: 6, dy: 16 },
                { x: 54, y: 134, lbl: 'D', dx: -6, dy: 16 },
                { x: 106, y: 134, lbl: 'H', dx: 0, dy: 18 },
              ].map((pt) => (
                <g key={pt.lbl}>
                  <circle cx={pt.x} cy={pt.y} r="4.2" fill="#E11D74" />
                  <text
                    x={pt.x + pt.dx}
                    y={pt.y + pt.dy}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="800"
                    fill="#3B2335"
                  >
                    {pt.lbl}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Đề 6 Câu 5: Triangle with horizontal midline + vertical midline (3 hình tứ giác) */}
          {fig === 'tri-cross-3' && (
            <g stroke="#3B2335" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
              <polygon points="150,22 60,144 240,144" fill="#DCFCE7" fillOpacity="0.55" />
              <line x1="105" y1="83" x2="195" y2="83" />
              <line x1="150" y1="22" x2="150" y2="144" />
            </g>
          )}

          {/* Đề 7 Câu 4: Trapezoid with 2 lines from top-right to base (6 điểm, 3 tam giác, 3 tứ giác) */}
          {fig === 'trap-right-tri' && (
            <g>
              <polygon
                points="74,38 194,38 242,136 48,136"
                fill="#FEF3C7"
                fillOpacity="0.6"
                stroke="#3B2335"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <line x1="194" y1="38" x2="146" y2="136" stroke="#3B2335" strokeWidth="2.8" />
              <line x1="194" y1="38" x2="194" y2="136" stroke="#3B2335" strokeWidth="2.8" />
              {[
                [74, 38],
                [194, 38],
                [242, 136],
                [194, 136],
                [146, 136],
                [48, 136],
              ].map(([px, py], i) => (
                <circle key={i} cx={px} cy={py} r="4.2" fill="#E11D74" />
              ))}
            </g>
          )}

          {/* Đề 10 Câu 4: Trapezoid ABCD with M, N, P (3 cặp thẳng hàng, 3 tam giác, 5 tứ giác) */}
          {fig === 'trap-mnp-collinear' && (
            <g>
              <polygon
                points="92,34 200,34 238,136 54,136"
                fill="#F3E8FF"
                fillOpacity="0.5"
                stroke="#3B2335"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <line x1="146" y1="34" x2="54" y2="136" stroke="#3B2335" strokeWidth="2.6" />
              <line x1="146" y1="34" x2="146" y2="136" stroke="#3B2335" strokeWidth="2.6" />
              <line x1="146" y1="136" x2="225" y2="101" stroke="#3B2335" strokeWidth="2.6" />
              {[
                { x: 92, y: 34, lbl: 'A', dx: -4, dy: -10 },
                { x: 146, y: 34, lbl: 'M', dx: 0, dy: -10 },
                { x: 200, y: 34, lbl: 'B', dx: 6, dy: -10 },
                { x: 225, y: 101, lbl: 'P', dx: 14, dy: 4 },
                { x: 238, y: 136, lbl: 'C', dx: 12, dy: 12 },
                { x: 146, y: 136, lbl: 'N', dx: 0, dy: 18 },
                { x: 54, y: 136, lbl: 'D', dx: -12, dy: 12 },
              ].map((pt) => (
                <g key={pt.lbl}>
                  <circle cx={pt.x} cy={pt.y} r="3.8" fill="#E11D74" />
                  <text
                    x={pt.x + pt.dx}
                    y={pt.y + pt.dy}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#3B2335"
                  >
                    {pt.lbl}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>
    );
  }

  // Segment Sum Visual (Đề 10 Câu 6: A --- len1 --- B --- len2 --- C, total AC = ?)
  if (visual.kind === 'segment-sum') {
    const [p1, p2, p3] = visual.labels;
    const total = visual.len1 + visual.len2;
    const splitX = 48 + Math.max(70, Math.min(200, Math.round((visual.len1 / total) * 236)));
    return (
      <div className="flex justify-center py-2">
        <svg
          viewBox="0 0 332 126"
          className="w-full max-w-[340px] h-auto"
          role="img"
          aria-label={`Đoạn thẳng ${p1}${p3} gồm ${p1}${p2} và ${p2}${p3}`}
        >
          <rect
            x="6"
            y="6"
            width="320"
            height="114"
            rx="16"
            fill="#FFF9FB"
            stroke="#F9C6D9"
            strokeWidth="1.5"
          />
          {/* Top braces */}
          <path
            d={`M 48 58 Q ${(48 + splitX) / 2} 36 ${splitX} 58`}
            fill="none"
            stroke="#EC4899"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <text
            x={(48 + splitX) / 2}
            y="36"
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#BE185D"
          >
            {visual.len1} {visual.unit}
          </text>
          <path
            d={`M ${splitX} 58 Q ${(splitX + 284) / 2} 36 284 58`}
            fill="none"
            stroke="#7E22CE"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <text
            x={(splitX + 284) / 2}
            y="36"
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#6B21A8"
          >
            {visual.len2} {visual.unit}
          </text>

          {/* Main line */}
          <line x1="48" y1="64" x2="284" y2="64" stroke="#3B2335" strokeWidth="3.2" strokeLinecap="round" />
          {[
            { x: 48, lbl: p1 },
            { x: splitX, lbl: p2 },
            { x: 284, lbl: p3 },
          ].map((pt) => (
            <g key={pt.lbl}>
              <circle cx={pt.x} cy="64" r="5" fill="#E11D74" />
              <text x={pt.x} y="54" textAnchor="middle" fontSize="14" fontWeight="900" fill="#3B2335">
                {pt.lbl}
              </text>
            </g>
          ))}

          {/* Bottom total bracket */}
          <path
            d="M 48 74 Q 166 100 284 74"
            fill="none"
            stroke="#D97706"
            strokeWidth="2.2"
          />
          <text x="166" y="108" textAnchor="middle" fontSize="15" fontWeight="900" fill="#92400E">
            ? {visual.unit}
          </text>
        </svg>
      </div>
    );
  }

  // Cute Flower Logic Puzzle Visual (Đề 2 Tự luận Câu 3)
  if (visual.kind === 'flower-puzzle') {
    const { rose, daisy, sunflower } = visual;
    const eq1 = rose * 3;
    const eq2 = rose + daisy * 2;
    const eq3 = daisy - sunflower * 2;

    const RoseIcon = () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 inline-block shrink-0" aria-hidden="true">
        <path d="M14 15 L14 26" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M14 21 Q9 19 8 16 Q12 16 14 20" fill="#22C55E" />
        <path d="M9 12 C9 6 14 4 14 4 C14 4 19 6 19 12 C19 15 16.8 17 14 17 C11.2 17 9 15 9 12 Z" fill="#F43F5E" />
        <path d="M11 8 L14 12 L17 8" fill="none" stroke="#FFE4E6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );

    const DaisyIcon = () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 inline-block shrink-0" aria-hidden="true">
        <path d="M14 16 L14 26" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={14 + 5.2 * Math.cos((deg * Math.PI) / 180)}
            cy={11 + 5.2 * Math.sin((deg * Math.PI) / 180)}
            r="3.4"
            fill="#C084FC"
          />
        ))}
        <circle cx="14" cy="11" r="3.6" fill="#FDE047" />
      </svg>
    );

    const SunIcon = () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 inline-block shrink-0" aria-hidden="true">
        <path d="M14 16 L14 26" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx={14 + 5.6 * Math.cos((deg * Math.PI) / 180)}
            cy={11 + 5.6 * Math.sin((deg * Math.PI) / 180)}
            r="2.6"
            fill="#FACC15"
          />
        ))}
        <circle cx="14" cy="11" r="4" fill="#92400E" />
      </svg>
    );

    return (
      <div className="flex justify-center py-2">
        <div
          className="w-full max-w-[340px] rounded-2xl border-2 border-[#F8C8DC] bg-[#FFF9FB] px-4 py-3 space-y-2 text-base sm:text-lg font-extrabold text-[#3B2335]"
          role="img"
          aria-label="Bài toán đố vui tìm giá trị các bông hoa"
        >
          <div className="flex items-center justify-center gap-2">
            <RoseIcon /> <span>+</span> <RoseIcon /> <span>+</span> <RoseIcon />{' '}
            <span>=</span> <span className="text-[#E11D74]">{eq1}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <RoseIcon /> <span>+</span> <DaisyIcon /> <span>+</span> <DaisyIcon />{' '}
            <span>=</span> <span className="text-[#7E22CE]">{eq2}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <DaisyIcon /> <span>−</span>{' '}
            <span className="inline-flex items-center -space-x-1.5 bg-[#FEF9C3] px-1.5 py-0.5 rounded-lg border border-[#FDE047]">
              <SunIcon />
              <SunIcon />
            </span>{' '}
            <span>=</span> <span className="text-[#D97706]">{eq3}</span>
          </div>
          <div className="pt-1.5 border-t border-dashed border-[#F8C8DC] flex items-center justify-center gap-2">
            <SunIcon /> <span>+</span> <RoseIcon /> <span>+</span> <DaisyIcon />{' '}
            <span>=</span>{' '}
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#FFE4EE] text-[#BE185D] border border-[#FF85B3]">
              ?
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
