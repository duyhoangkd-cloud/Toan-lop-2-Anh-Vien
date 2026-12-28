import React from 'react';
import { MathHK2SolidKind, MathHK2VisualSpec } from '../types';

interface MathHK2VisualProps {
  spec: MathHK2VisualSpec;
}

function renderSolidSVG(solid: MathHK2SolidKind, cx: number, cy: number, size = 38) {
  const r = size / 2;
  if (solid === 'cylinder') {
    return (
      <g>
        <path
          d={`M${cx - r * 0.72},${cy - r * 0.65} L${cx - r * 0.72},${cy + r * 0.65} A${r * 0.72},${r * 0.28} 0 0,0 ${cx + r * 0.72},${cy + r * 0.65} L${cx + r * 0.72},${cy - r * 0.65} Z`}
          fill="#60A5FA"
          stroke="#1D4ED8"
          strokeWidth="2.2"
        />
        <ellipse
          cx={cx}
          cy={cy - r * 0.65}
          rx={r * 0.72}
          ry={r * 0.28}
          fill="#93C5FD"
          stroke="#1D4ED8"
          strokeWidth="2.2"
        />
        <path
          d={`M${cx - r * 0.4},${cy - r * 0.2} L${cx - r * 0.4},${cy + r * 0.48}`}
          stroke="#DBEAFE"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (solid === 'sphere') {
    return (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={r * 0.86}
          fill="#FB7185"
          stroke="#BE123C"
          strokeWidth="2.2"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={r * 0.86}
          ry={r * 0.28}
          fill="none"
          stroke="#FECDD3"
          strokeWidth="1.8"
          strokeDasharray="3 3"
        />
        <circle cx={cx - r * 0.3} cy={cy - r * 0.32} r={r * 0.2} fill="#FFF1F2" opacity="0.85" />
      </g>
    );
  }

  if (solid === 'cube') {
    const s = r * 0.75;
    const dx = r * 0.42;
    const dy = r * 0.32;
    return (
      <g>
        {/* Front face */}
        <rect
          x={cx - s * 0.85}
          y={cy - s * 0.55}
          width={s * 1.45}
          height={s * 1.45}
          fill="#34D399"
          stroke="#047857"
          strokeWidth="2.1"
        />
        {/* Top face */}
        <polygon
          points={`${cx - s * 0.85},${cy - s * 0.55} ${cx - s * 0.85 + dx},${cy - s * 0.55 - dy} ${cx + s * 0.6 + dx},${cy - s * 0.55 - dy} ${cx + s * 0.6},${cy - s * 0.55}`}
          fill="#6EE7B7"
          stroke="#047857"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Right face */}
        <polygon
          points={`${cx + s * 0.6},${cy - s * 0.55} ${cx + s * 0.6 + dx},${cy - s * 0.55 - dy} ${cx + s * 0.6 + dx},${cy + s * 0.9 - dy} ${cx + s * 0.6},${cy + s * 0.9}`}
          fill="#10B981"
          stroke="#047857"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  // cuboid
  const w = r * 1.6;
  const h = r * 0.92;
  const dx = r * 0.44;
  const dy = r * 0.34;
  return (
    <g>
      <rect
        x={cx - w * 0.58}
        y={cy - h * 0.35}
        width={w}
        height={h}
        fill="#FBBF24"
        stroke="#B45309"
        strokeWidth="2.1"
      />
      <polygon
        points={`${cx - w * 0.58},${cy - h * 0.35} ${cx - w * 0.58 + dx},${cy - h * 0.35 - dy} ${cx + w * 0.42 + dx},${cy - h * 0.35 - dy} ${cx + w * 0.42},${cy - h * 0.35}`}
        fill="#FDE68A"
        stroke="#B45309"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <polygon
        points={`${cx + w * 0.42},${cy - h * 0.35} ${cx + w * 0.42 + dx},${cy - h * 0.35 - dy} ${cx + w * 0.42 + dx},${cy + h * 0.65 - dy} ${cx + w * 0.42},${cy + h * 0.65}`}
        fill="#F59E0B"
        stroke="#B45309"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </g>
  );
}

function renderMiniClock(
  cx: number,
  cy: number,
  radius: number,
  hour: number,
  minute: number
) {
  const hourAngleDeg = ((hour % 12) + minute / 60) * 30 - 90;
  const minAngleDeg = minute * 6 - 90;
  const hRad = (hourAngleDeg * Math.PI) / 180;
  const mRad = (minAngleDeg * Math.PI) / 180;
  const hx = cx + Math.cos(hRad) * radius * 0.5;
  const hy = cy + Math.sin(hRad) * radius * 0.5;
  const mx = cx + Math.cos(mRad) * radius * 0.74;
  const my = cy + Math.sin(mRad) * radius * 0.74;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={radius + 4}
        fill="#FEF3C7"
        stroke="#F59E0B"
        strokeWidth="2.5"
      />
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="#FFFFFF"
        stroke="#FBBF24"
        strokeWidth="1.5"
      />
      {Array.from({ length: 12 }, (_, idx) => {
        const num = idx + 1;
        const ang = ((num * 30 - 90) * Math.PI) / 180;
        const tx = cx + Math.cos(ang) * (radius * 0.78);
        const ty = cy + Math.sin(ang) * (radius * 0.78);
        const tick1x = cx + Math.cos(ang) * (radius * 0.92);
        const tick1y = cy + Math.sin(ang) * (radius * 0.92);
        const tick2x = cx + Math.cos(ang) * radius;
        const tick2y = cy + Math.sin(ang) * radius;
        return (
          <g key={num}>
            <line
              x1={tick1x}
              y1={tick1y}
              x2={tick2x}
              y2={tick2y}
              stroke="#94A3B8"
              strokeWidth={num % 3 === 0 ? 2 : 1.2}
            />
            <text
              x={tx}
              y={ty + 3.5}
              textAnchor="middle"
              fontSize={radius > 44 ? '11' : '8.5'}
              fontWeight="800"
              fill="#334155"
            >
              {num}
            </text>
          </g>
        );
      })}
      {/* Minute hand */}
      <line
        x1={cx}
        y1={cy}
        x2={mx}
        y2={my}
        stroke="#0284C7"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Hour hand */}
      <line
        x1={cx}
        y1={cy}
        x2={hx}
        y2={hy}
        stroke="#E11D48"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="3.5" fill="#1E293B" />
    </g>
  );
}

export const MathHK2Visual: React.FC<MathHK2VisualProps> = ({ spec }) => {
  switch (spec.kind) {
    case 'array-groups': {
      const cols = Math.min(spec.groups, 5);
      const rows = Math.ceil(spec.groups / cols);
      const boxW = 66;
      const boxH = 56;
      const gap = 10;
      const totalW = Math.max(260, cols * boxW + (cols - 1) * gap + 24);
      const totalH = rows * boxH + (rows - 1) * gap + (spec.caption ? 42 : 20);

      const renderItem = (ix: number, iy: number, key: number) => {
        if (spec.itemKind === 'apple') {
          return (
            <g key={key}>
              <circle cx={ix} cy={iy + 1} r="6.2" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.2" />
              <path d={`M${ix},${iy - 5} Q${ix + 3},${iy - 9} ${ix + 5},${iy - 6}`} stroke="#16A34A" strokeWidth="1.8" fill="none" />
            </g>
          );
        }
        if (spec.itemKind === 'flower') {
          return (
            <g key={key}>
              <circle cx={ix} cy={iy - 4} r="3.2" fill="#F472B6" />
              <circle cx={ix + 4} cy={iy} r="3.2" fill="#F472B6" />
              <circle cx={ix} cy={iy + 4} r="3.2" fill="#F472B6" />
              <circle cx={ix - 4} cy={iy} r="3.2" fill="#F472B6" />
              <circle cx={ix} cy={iy} r="2.8" fill="#FACC15" />
            </g>
          );
        }
        if (spec.itemKind === 'star') {
          return (
            <polygon
              key={key}
              points={`${ix},${iy - 6.5} ${ix + 2},${iy - 2} ${ix + 6.5},${iy - 1.5} ${ix + 3},${iy + 1.5} ${ix + 4},${iy + 6} ${ix},${iy + 3.5} ${ix - 4},${iy + 6} ${ix - 3},${iy + 1.5} ${ix - 6.5},${iy - 1.5} ${ix - 2},${iy - 2}`}
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="0.9"
            />
          );
        }
        if (spec.itemKind === 'nut') {
          return (
            <g key={key}>
              <ellipse cx={ix} cy={iy + 1} rx="5.5" ry="6" fill="#B45309" stroke="#78350F" strokeWidth="1.1" />
              <path d={`M${ix - 5},${iy - 2} Q${ix},${iy - 7} ${ix + 5},${iy - 2}`} fill="#92400E" />
            </g>
          );
        }
        if (spec.itemKind === 'crab') {
          return (
            <g key={key}>
              <ellipse cx={ix} cy={iy + 1} rx="6" ry="4.5" fill="#F97316" stroke="#C2410C" strokeWidth="1.1" />
              <circle cx={ix - 5} cy={iy - 4} r="2.4" fill="#EA580C" />
              <circle cx={ix + 5} cy={iy - 4} r="2.4" fill="#EA580C" />
              <circle cx={ix - 2} cy={iy} r="1" fill="#1E293B" />
              <circle cx={ix + 2} cy={iy} r="1" fill="#1E293B" />
            </g>
          );
        }
        if (spec.itemKind === 'bamboo') {
          return (
            <rect
              key={key}
              x={ix - 2.3}
              y={iy - 7}
              width="4.6"
              height="14"
              rx="2"
              fill="#22C55E"
              stroke="#15803D"
              strokeWidth="1"
            />
          );
        }
        return (
          <circle
            key={key}
            cx={ix}
            cy={iy}
            r="5.8"
            fill="#3B82F6"
            stroke="#1D4ED8"
            strokeWidth="1.2"
          />
        );
      };

      return (
        <div className="flex flex-col items-center">
          <svg
            viewBox={`0 0 ${totalW} ${totalH}`}
            className="w-full max-w-[390px] h-auto"
            role="img"
            aria-label={spec.caption ?? `Hình minh họa ${spec.groups} nhóm`}
          >
            {Array.from({ length: spec.groups }, (_, gIdx) => {
              const r = Math.floor(gIdx / cols);
              const c = gIdx % cols;
              const startX = (totalW - (Math.min(cols, spec.groups - r * cols) * boxW + (Math.min(cols, spec.groups - r * cols) - 1) * gap)) / 2;
              const bx = startX + c * (boxW + gap);
              const by = 10 + r * (boxH + gap);

              const positions: [number, number][] = [];
              if (spec.perGroup === 2) {
                positions.push([bx + 21, by + 28], [bx + 45, by + 28]);
              } else if (spec.perGroup === 3) {
                positions.push([bx + 17, by + 28], [bx + 33, by + 28], [bx + 49, by + 28]);
              } else if (spec.perGroup === 4) {
                positions.push([bx + 22, by + 19], [bx + 44, by + 19], [bx + 22, by + 38], [bx + 44, by + 38]);
              } else {
                positions.push(
                  [bx + 17, by + 19],
                  [bx + 33, by + 19],
                  [bx + 49, by + 19],
                  [bx + 25, by + 38],
                  [bx + 41, by + 38]
                );
              }

              return (
                <g key={gIdx}>
                  <rect
                    x={bx}
                    y={by}
                    width={boxW}
                    height={boxH}
                    rx="14"
                    fill="#FFFBEB"
                    stroke="#F59E0B"
                    strokeWidth="2"
                  />
                  {positions.slice(0, spec.perGroup).map(([px, py], i) => renderItem(px, py, i))}
                </g>
              );
            })}
            {spec.caption && (
              <text
                x={totalW / 2}
                y={totalH - 8}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#475569"
              >
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'solids-gallery': {
      const count = spec.items.length;
      const cellW = count <= 2 ? 150 : count === 3 ? 118 : 92;
      const totalW = Math.max(280, count * cellW + 20);
      return (
        <div className="flex flex-col items-center">
          <svg
            viewBox={`0 0 ${totalW} 124`}
            className="w-full max-w-[400px] h-auto"
            role="img"
            aria-label={spec.caption ?? 'Các hình khối'}
          >
            {spec.items.map((item, idx) => {
              const x0 = 10 + idx * cellW;
              const cx = x0 + cellW / 2;
              return (
                <g key={idx}>
                  <rect
                    x={x0 + 4}
                    y={6}
                    width={cellW - 8}
                    height={94}
                    rx="14"
                    fill="#F8FAFC"
                    stroke="#CBD5E1"
                    strokeWidth="1.8"
                  />
                  {renderSolidSVG(item.solid, cx, 42, 42)}
                  <text
                    x={cx}
                    y={82}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#1E293B"
                  >
                    {item.label}
                  </text>
                  {item.subLabel && (
                    <text
                      x={cx}
                      y={96}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="#0284C7"
                    >
                      {item.subLabel}
                    </text>
                  )}
                </g>
              );
            })}
            {spec.caption && (
              <text
                x={totalW / 2}
                y={116}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#475569"
              >
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'solid-pattern': {
      if (spec.mode === 'can-tower') {
        const stacks = [
          { label: 'Hình A', rows: [1] },
          { label: 'Hình B', rows: [1, 2] },
          { label: 'Hình C', rows: [1, 2, 3] },
          { label: 'Hình D', rows: [] },
        ];
        return (
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 380 120" className="w-full max-w-[390px] h-auto" role="img" aria-label="Quy luật xếp tháp lon hình trụ">
              {stacks.map((st, sIdx) => {
                const bx = 12 + sIdx * 90;
                const cx = bx + 42;
                return (
                  <g key={st.label}>
                    <rect x={bx} y={8} width={84} height={84} rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
                    {st.rows.length > 0 ? (
                      st.rows.map((cansInRow, rIdx) => {
                        const totalRows = st.rows.length;
                        const y = 76 - (totalRows - 1 - rIdx) * 19;
                        const startX = cx - ((cansInRow - 1) * 18) / 2;
                        return Array.from({ length: cansInRow }, (_, cIdx) => {
                          const x = startX + cIdx * 18;
                          return (
                            <g key={`${rIdx}-${cIdx}`}>
                              <rect x={x - 7} y={y - 11} width="14" height="16" rx="2.5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.4" />
                              <ellipse cx={x} cy={y - 11} rx="7" ry="2.6" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.2" />
                            </g>
                          );
                        });
                      })
                    ) : (
                      <text x={cx} y={56} textAnchor="middle" fontSize="26" fontWeight="900" fill="#E11D48">
                        ?
                      </text>
                    )}
                    <text x={cx} y={108} textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
                      {st.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        );
      }

      const seq = spec.sequence ?? ['sphere', 'cylinder', 'cuboid', 'sphere', 'cylinder'];
      const cellW = 54;
      const totalW = (seq.length + 1) * cellW + 24;
      return (
        <div className="flex flex-col items-center">
          <svg
            viewBox={`0 0 ${totalW} 102`}
            className="w-full max-w-[400px] h-auto"
            role="img"
            aria-label={spec.caption ?? 'Quy luật dãy hình khối'}
          >
            {seq.map((solid, i) => {
              const cx = 12 + i * cellW + cellW / 2;
              return (
                <g key={i}>
                  <rect x={cx - 23} y={10} width="46" height="62" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
                  {renderSolidSVG(solid, cx, 42, 32)}
                </g>
              );
            })}
            {/* Question mark slot */}
            <g>
              <rect
                x={12 + seq.length * cellW + 4}
                y={10}
                width="46"
                height="62"
                rx="10"
                fill="#FEF2F2"
                stroke="#F43F5E"
                strokeWidth="2.2"
                strokeDasharray="4 3"
              />
              <text
                x={12 + seq.length * cellW + 27}
                y={50}
                textAnchor="middle"
                fontSize="24"
                fontWeight="900"
                fill="#E11D48"
              >
                ?
              </text>
            </g>
            {spec.caption && (
              <text x={totalW / 2} y={92} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'base10-blocks': {
      return (
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 380 128"
            className="w-full max-w-[395px] h-auto"
            role="img"
            aria-label="Khối lập phương trăm, chục, đơn vị"
          >
            {/* Hundreds section */}
            <rect x="8" y="8" width="152" height="94" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
            <text x="84" y="23" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1D4ED8">
              Thẻ trăm (100)
            </text>
            {Array.from({ length: Math.min(spec.hundreds, 5) }, (_, i) => {
              const x = 18 + i * 26;
              const y = 30 + (i % 2) * 5;
              return (
                <g key={i}>
                  <rect x={x} y={y} width="46" height="46" rx="3" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.4" />
                  <line x1={x + 15} y1={y} x2={x + 15} y2={y + 46} stroke="#DBEAFE" strokeWidth="0.9" />
                  <line x1={x + 31} y1={y} x2={x + 31} y2={y + 46} stroke="#DBEAFE" strokeWidth="0.9" />
                  <line x1={x} y1={y + 15} x2={x + 46} y2={y + 15} stroke="#DBEAFE" strokeWidth="0.9" />
                  <line x1={x} y1={y + 31} x2={x + 46} y2={y + 31} stroke="#DBEAFE" strokeWidth="0.9" />
                  <text x={x + 23} y={y + 27} textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
                    100
                  </text>
                </g>
              );
            })}
            {spec.hundreds === 0 && (
              <text x="84" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94A3B8">
                (Không có)
              </text>
            )}

            {/* Tens section */}
            <rect x="168" y="8" width="106" height="94" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
            <text x="221" y="23" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">
              Thanh chục (10)
            </text>
            {Array.from({ length: Math.min(spec.tens, 9) }, (_, i) => {
              const x = 176 + i * 10;
              return (
                <g key={i}>
                  <rect x={x} y={32} width="7.5" height="60" rx="2" fill="#34D399" stroke="#047857" strokeWidth="1" />
                </g>
              );
            })}
            {spec.tens === 0 && (
              <text x="221" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94A3B8">
                (Không có)
              </text>
            )}

            {/* Ones section */}
            <rect x="282" y="8" width="90" height="94" rx="12" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.6" />
            <text x="327" y="23" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C2410C">
              Đơn vị (1)
            </text>
            {Array.from({ length: Math.min(spec.ones, 9) }, (_, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              return (
                <rect
                  key={i}
                  x={297 + col * 21}
                  y={34 + row * 20}
                  width="14"
                  height="14"
                  rx="2.5"
                  fill="#FB923C"
                  stroke="#C2410C"
                  strokeWidth="1.3"
                />
              );
            })}
            {spec.ones === 0 && (
              <text x="327" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94A3B8">
                (Không có)
              </text>
            )}

            {spec.caption && (
              <text x="190" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'number-line': {
      const n = spec.values.length;
      const startX = 28;
      const endX = 352;
      const stepX = n > 1 ? (endX - startX) / (n - 1) : 0;
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 380 86" className="w-full max-w-[400px] h-auto" role="img" aria-label="Tia số">
            <line x1="16" y1="36" x2="366" y2="36" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <polygon points="366,36 356,30 356,42" fill="#334155" />
            {spec.values.map((val, i) => {
              const x = startX + i * stepX;
              const isMissing = val === null;
              const isHighlight = spec.highlightIndex === i;
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={28}
                    x2={x}
                    y2={44}
                    stroke={isMissing || isHighlight ? '#E11D48' : '#334155'}
                    strokeWidth={isMissing || isHighlight ? '3' : '2.2'}
                  />
                  {isMissing ? (
                    <g>
                      <rect x={x - 16} y={48} width="32" height="22" rx="6" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.6" />
                      <text x={x} y={63} textAnchor="middle" fontSize="12" fontWeight="900" fill="#BE123C">
                        ?
                      </text>
                    </g>
                  ) : (
                    <text
                      x={x}
                      y={63}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight={isHighlight ? '900' : '700'}
                      fill={isHighlight ? '#E11D48' : '#1E293B'}
                    >
                      {val}
                    </text>
                  )}
                </g>
              );
            })}
            {spec.caption && (
              <text x="190" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'ruler-dm': {
      const startX = 28;
      const endX = 352;
      const unitW = (endX - startX) / spec.maxTick;
      const objX1 = startX + spec.objectFrom * unitW;
      const objX2 = startX + spec.objectTo * unitW;
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 380 100" className="w-full max-w-[395px] h-auto" role="img" aria-label={`Thước đo theo đơn vị ${spec.unit}`}>
            {/* Object bar above ruler */}
            <rect
              x={objX1}
              y={14}
              width={Math.max(12, objX2 - objX1)}
              height={22}
              rx="6"
              fill="#FB7185"
              stroke="#BE123C"
              strokeWidth="2"
            />
            <text
              x={(objX1 + objX2) / 2}
              y={29}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              fill="#FFFFFF"
            >
              {spec.objectLabel}
            </text>
            {/* Dashed alignment lines */}
            <line x1={objX1} y1={36} x2={objX1} y2={48} stroke="#E11D48" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1={objX2} y1={36} x2={objX2} y2={48} stroke="#E11D48" strokeWidth="1.5" strokeDasharray="3 2" />
            {/* Ruler body */}
            <rect x="18" y="48" width="344" height="38" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            {Array.from({ length: spec.maxTick + 1 }, (_, i) => {
              const x = startX + i * unitW;
              return (
                <g key={i}>
                  <line x1={x} y1={48} x2={x} y2={62} stroke="#92400E" strokeWidth="2" />
                  <text x={x} y={78} textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">
                    {i}
                  </text>
                </g>
              );
            })}
            <text x="354" y="78" textAnchor="end" fontSize="10.5" fontWeight="900" fill="#B45309">
              {spec.unit}
            </text>
          </svg>
        </div>
      );
    }

    case 'vietnam-money': {
      const palette: Record<100 | 200 | 500 | 1000, { bg: string; border: string; text: string; accent: string }> = {
        100: { bg: '#E2E8F0', border: '#64748B', text: '#334155', accent: '#94A3B8' },
        200: { bg: '#FEE2E2', border: '#DC2626', text: '#991B1B', accent: '#F87171' },
        500: { bg: '#FCE7F3', border: '#DB2777', text: '#9D174D', accent: '#F472B6' },
        1000: { bg: '#DCFCE7', border: '#16A34A', text: '#166534', accent: '#4ADE80' },
      };
      const cols = Math.min(spec.notes.length, 3);
      const rows = Math.ceil(spec.notes.length / cols);
      const w = 110;
      const h = 54;
      const gap = 10;
      const totalW = Math.max(260, cols * w + (cols - 1) * gap + 24);
      const totalH = rows * h + (rows - 1) * gap + (spec.caption ? 38 : 18);

      return (
        <div className="flex flex-col items-center">
          <svg
            viewBox={`0 0 ${totalW} ${totalH}`}
            className="w-full max-w-[390px] h-auto"
            role="img"
            aria-label="Tiền Việt Nam"
          >
            {spec.notes.map((val, idx) => {
              const r = Math.floor(idx / cols);
              const c = idx % cols;
              const rowCount = Math.min(cols, spec.notes.length - r * cols);
              const startX = (totalW - (rowCount * w + (rowCount - 1) * gap)) / 2;
              const x = startX + c * (w + gap);
              const y = 8 + r * (h + gap);
              const p = palette[val];
              const label = val === 1000 ? '1 000' : String(val);
              return (
                <g key={idx}>
                  <rect x={x} y={y} width={w} height={h} rx="8" fill={p.bg} stroke={p.border} strokeWidth="2.2" />
                  <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx="5" fill="none" stroke={p.accent} strokeWidth="1.2" strokeDasharray="3 2" />
                  <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize="16" fontWeight="900" fill={p.text}>
                    {label}
                  </text>
                  <text x={x + w / 2} y={y + 42} textAnchor="middle" fontSize="10" fontWeight="800" fill={p.text}>
                    ĐỒNG
                  </text>
                </g>
              );
            })}
            {spec.caption && (
              <text x={totalW / 2} y={totalH - 8} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'polyline': {
      const segs = spec.lengths.length;
      const pts: [number, number][] = [];
      const startX = 36;
      const endX = 344;
      const dx = (endX - startX) / segs;
      for (let i = 0; i <= segs; i++) {
        const x = startX + i * dx;
        const y = i % 2 === 0 ? 74 : 28;
        pts.push([x, y]);
      }
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 380 110" className="w-full max-w-[395px] h-auto" role="img" aria-label="Đường gấp khúc">
            {spec.lengths.map((len, i) => {
              const [x1, y1] = pts[i];
              const [x2, y2] = pts[i + 1];
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
                  <rect x={mx - 24} y={my - 11} width="48" height="20" rx="6" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
                  <text x={mx} y={my + 3} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
                    {len} {spec.unit}
                  </text>
                </g>
              );
            })}
            {pts.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="5.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={x}
                  y={y < 50 ? y - 10 : y + 18}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="900"
                  fill="#1E293B"
                >
                  {spec.labels[i] ?? ''}
                </text>
              </g>
            ))}
            {spec.caption && (
              <text x="190" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'geometry-figure': {
      if (spec.variant === 'six-segments') {
        // 3 collinear points A-B-C (3 segments: AB, BC, AC) + top triangle D-A, D-B, D-C -> clean 6 segments: A-B, B-C, A-C, A-D, B-D, C-D! Wait: 3 segments on bottom (AB, BC, AC) + 3 segments from D (DA, DB, DC) = 6 segments!
        return (
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 340 124" className="w-full max-w-[350px] h-auto" role="img" aria-label="Hình vẽ các đoạn thẳng">
              <line x1="65" y1="96" x2="275" y2="96" stroke="#2563EB" strokeWidth="3.2" />
              <line x1="170" y1="22" x2="65" y2="96" stroke="#2563EB" strokeWidth="3.2" />
              <line x1="170" y1="22" x2="170" y2="96" stroke="#2563EB" strokeWidth="3.2" />
              <line x1="170" y1="22" x2="275" y2="96" stroke="#2563EB" strokeWidth="3.2" />
              {[
                { x: 170, y: 22, label: 'D', dy: -8 },
                { x: 65, y: 96, label: 'A', dy: 18 },
                { x: 170, y: 96, label: 'B', dy: 18 },
                { x: 275, y: 96, label: 'C', dy: 18 },
              ].map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.8" />
                  <text x={p.x} y={p.y + p.dy} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        );
      }

      if (spec.variant === 'football-curves') {
        // Sân bóng với 3 đường cong (vòng tròn giữa sân + 2 cung tròn trước khung thành)
        return (
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 360 128" className="w-full max-w-[375px] h-auto" role="img" aria-label="Sân bóng đá minh họa đường thẳng và đường cong">
              <rect x="24" y="14" width="312" height="98" rx="4" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.6" />
              <line x1="180" y1="14" x2="180" y2="112" stroke="#15803D" strokeWidth="2.2" />
              {/* 1. Center circle curve */}
              <circle cx="180" cy="63" r="22" fill="none" stroke="#EA580C" strokeWidth="3" />
              {/* Left penalty box + 2. Left arc curve */}
              <rect x="24" y="37" width="44" height="52" fill="none" stroke="#15803D" strokeWidth="2" />
              <path d="M68,45 A22,22 0 0,1 68,81" fill="none" stroke="#EA580C" strokeWidth="3" />
              {/* Right penalty box + 3. Right arc curve */}
              <rect x="292" y="37" width="44" height="52" fill="none" stroke="#15803D" strokeWidth="2" />
              <path d="M292,45 A22,22 0 0,0 292,81" fill="none" stroke="#EA580C" strokeWidth="3" />
            </svg>
          </div>
        );
      }

      if (spec.variant === 'quadrilaterals') {
        // 4 hình: A (tam giác), B (tứ giác), C (tứ giác), D (tứ giác) -> 3 hình tứ giác!
        return (
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 380 112" className="w-full max-w-[395px] h-auto" role="img" aria-label="Nhận diện hình tứ giác">
              {/* A: Triangle */}
              <polygon points="50,20 18,78 82,78" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.4" strokeLinejoin="round" />
              <text x="50" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">Hình A</text>
              {/* B: Trapezoid (quad) */}
              <polygon points="116,24 166,24 180,78 104,78" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" strokeLinejoin="round" />
              <text x="142" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">Hình B</text>
              {/* C: Rectangle (quad) */}
              <rect x="200" y="26" width="66" height="52" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
              <text x="233" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">Hình C</text>
              {/* D: Irregular quadrilateral */}
              <polygon points="295,22 355,34 344,78 286,68" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.4" strokeLinejoin="round" />
              <text x="322" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">Hình D</text>
            </svg>
          </div>
        );
      }

      if (spec.variant === 'collinear-3') {
        return (
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 360 112" className="w-full max-w-[375px] h-auto" role="img" aria-label="Ba điểm thẳng hàng">
              <line x1="36" y1="74" x2="324" y2="34" stroke="#64748B" strokeWidth="2.4" strokeDasharray="5 4" />
              {[
                { x: 64, y: 70, label: 'M', color: '#2563EB' },
                { x: 180, y: 54, label: 'N', color: '#2563EB' },
                { x: 296, y: 38, label: 'P', color: '#2563EB' },
                { x: 192, y: 92, label: 'Q', color: '#EA580C' },
              ].map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r="6.5" fill={p.color} stroke="#FFFFFF" strokeWidth="2" />
                  <text x={p.x} y={p.y - 11} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        );
      }

      // snail-paths: Đường trên 12 cm + 27 cm vs Đường dưới 9 cm + 27 cm
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 380 120" className="w-full max-w-[395px] h-auto" role="img" aria-label="Hai đường đi của ốc sên">
            {/* Upper path (Đường 1) */}
            <polyline points="42,60 150,24 334,60" fill="none" stroke="#EC4899" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="64" y="20" width="46" height="19" rx="5" fill="#FDF2F8" stroke="#F472B6" strokeWidth="1.3" />
            <text x="87" y="33" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#BE185D">12 cm</text>
            <rect x="220" y="20" width="46" height="19" rx="5" fill="#FDF2F8" stroke="#F472B6" strokeWidth="1.3" />
            <text x="243" y="33" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#BE185D">27 cm</text>

            {/* Lower path (Đường 2) */}
            <polyline points="42,60 150,96 334,60" fill="none" stroke="#0EA5E9" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="66" y="82" width="42" height="19" rx="5" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="1.3" />
            <text x="87" y="95" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">9 cm</text>
            <rect x="220" y="82" width="46" height="19" rx="5" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="1.3" />
            <text x="243" y="95" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">27 cm</text>

            <circle cx="42" cy="60" r="9" fill="#F59E0B" />
            <text x="42" y="64" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFFFF">A</text>
            <circle cx="334" cy="60" r="9" fill="#16A34A" />
            <text x="334" y="64" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFFFF">B</text>
            <text x="190" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748B">
              Đường hồng (trên) · Đường xanh (dưới)
            </text>
          </svg>
        </div>
      );
    }

    case 'balance-scale': {
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 360 124" className="w-full max-w-[380px] h-auto" role="img" aria-label="Cân thăng bằng">
            {/* Base & pillar */}
            <polygon points="150,108 210,108 192,94 168,94" fill="#64748B" />
            <rect x="176" y="42" width="8" height="54" rx="3" fill="#475569" />
            {/* Beam */}
            <line x1="64" y1="46" x2="296" y2="46" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="180" cy="46" r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
            {/* Left pan */}
            <line x1="88" y1="46" x2="64" y2="78" stroke="#94A3B8" strokeWidth="2" />
            <line x1="88" y1="46" x2="112" y2="78" stroke="#94A3B8" strokeWidth="2" />
            <path d="M46,78 Q88,92 130,78 Z" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
            {/* Right pan */}
            <line x1="272" y1="46" x2="248" y2="78" stroke="#94A3B8" strokeWidth="2" />
            <line x1="272" y1="46" x2="296" y2="78" stroke="#94A3B8" strokeWidth="2" />
            <path d="M230,78 Q272,92 314,78 Z" fill="#93C5FD" stroke="#2563EB" strokeWidth="2" />

            {/* Left items badges */}
            {spec.leftItems.map((txt, idx) => {
              const bx = 88 - ((spec.leftItems.length - 1) * 44) / 2 + idx * 44;
              return (
                <g key={idx}>
                  <rect x={bx - 21} y={54} width="42" height="22" rx="6" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.6" />
                  <text x={bx} y={69} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9A3412">
                    {txt}
                  </text>
                </g>
              );
            })}
            {/* Right items badges */}
            {spec.rightItems.map((txt, idx) => {
              const bx = 272 - ((spec.rightItems.length - 1) * 44) / 2 + idx * 44;
              return (
                <g key={idx}>
                  <rect x={bx - 21} y={54} width="42" height="22" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.6" />
                  <text x={bx} y={69} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1E40AF">
                    {txt}
                  </text>
                </g>
              );
            })}
            {spec.caption && (
              <text x="180" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'water-cans': {
      const count = spec.cans.length;
      const cellW = Math.min(100, Math.floor(340 / count));
      const totalW = Math.max(260, count * cellW + 30);
      return (
        <div className="flex flex-col items-center">
          <svg viewBox={`0 0 ${totalW} 118`} className="w-full max-w-[380px] h-auto" role="img" aria-label="Các can nước theo đơn vị lít">
            {spec.cans.map((can, i) => {
              const cx = 15 + i * cellW + cellW / 2;
              const scale = can.liters >= 10 ? 1 : can.liters >= 5 ? 0.88 : 0.78;
              const w = 48 * scale;
              const h = 56 * scale;
              const yBottom = 88;
              return (
                <g key={i}>
                  {/* Handle & cap */}
                  <rect x={cx - 8} y={yBottom - h - 10} width="16" height="10" rx="2.5" fill="#475569" />
                  <path
                    d={`M${cx + w * 0.15},${yBottom - h} L${cx + w * 0.48},${yBottom - h} L${cx + w * 0.48},${yBottom - h + 16}`}
                    fill="none"
                    stroke={can.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {/* Can body */}
                  <rect
                    x={cx - w / 2}
                    y={yBottom - h}
                    width={w}
                    height={h}
                    rx="10"
                    fill={can.color}
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={yBottom - h / 2 + 5}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="900"
                    fill="#FFFFFF"
                  >
                    {can.liters} l
                  </text>
                  <text x={cx} y={104} textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">
                    {can.label}
                  </text>
                </g>
              );
            })}
            {spec.caption && (
              <text x={totalW / 2} y={116} textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748B">
                {spec.caption}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'clock-analog': {
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 180 162" className="w-40 sm:w-44 h-auto" role="img" aria-label="Đồng hồ kim">
            {renderMiniClock(90, 74, 58, spec.hour, spec.minute)}
            {spec.periodLabel && (
              <g>
                <rect x="34" y="138" width="112" height="20" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.4" />
                <text x="90" y="152" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400E">
                  {spec.periodLabel}
                </text>
              </g>
            )}
          </svg>
        </div>
      );
    }

    case 'clock-compare': {
      const count = spec.clocks.length;
      const cellW = 122;
      const totalW = count * cellW + 16;
      return (
        <div className="flex flex-col items-center">
          <svg viewBox={`0 0 ${totalW} 142`} className="w-full max-w-[400px] h-auto" role="img" aria-label="So sánh đồng hồ">
            {spec.clocks.map((c, idx) => {
              const cx = 8 + idx * cellW + cellW / 2;
              return (
                <g key={c.label}>
                  {renderMiniClock(cx, 56, 40, c.hour, c.minute)}
                  <text x={cx} y={114} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1E293B">
                    {c.label}
                  </text>
                </g>
              );
            })}
            {spec.targetLabel && (
              <text x={totalW / 2} y={134} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">
                {spec.targetLabel}
              </text>
            )}
          </svg>
        </div>
      );
    }

    case 'pictograph': {
      const renderIcon = (
        icon: MathHK2VisualSpec extends infer _ ? string : never,
        color: string,
        key: number
      ) => {
        if (icon === 'square') {
          return (
            <span
              key={key}
              className="inline-block w-5 h-5 rounded-[4px] border-2 border-slate-700/20 shadow-xs"
              style={{ backgroundColor: color }}
            />
          );
        }
        if (icon === 'rect') {
          return (
            <span
              key={key}
              className="inline-block w-7 h-4 rounded-[3px] border-2 border-slate-700/20 shadow-xs"
              style={{ backgroundColor: color }}
            />
          );
        }
        if (icon === 'triangle') {
          return (
            <svg key={key} viewBox="0 0 22 20" className="w-5 h-5 shrink-0">
              <polygon points="11,2 20,18 2,18" fill={color} stroke="#1E293B" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          );
        }
        if (icon === 'flower') {
          return (
            <svg key={key} viewBox="0 0 22 22" className="w-5 h-5 shrink-0">
              <circle cx="11" cy="5.5" r="3.6" fill={color} />
              <circle cx="16.5" cy="11" r="3.6" fill={color} />
              <circle cx="11" cy="16.5" r="3.6" fill={color} />
              <circle cx="5.5" cy="11" r="3.6" fill={color} />
              <circle cx="11" cy="11" r="3.2" fill="#FACC15" />
            </svg>
          );
        }
        if (icon === 'car') {
          return (
            <svg key={key} viewBox="0 0 28 20" className="w-6 h-5 shrink-0">
              <rect x="2" y="8" width="24" height="8" rx="3" fill={color} />
              <path d="M6,8 L9,3 L19,3 L22,8 Z" fill={color} opacity="0.85" />
              <circle cx="8" cy="16.5" r="2.6" fill="#1E293B" />
              <circle cx="20" cy="16.5" r="2.6" fill="#1E293B" />
            </svg>
          );
        }
        if (icon === 'bundle10') {
          return (
            <svg key={key} viewBox="0 0 26 24" className="w-6 h-6 shrink-0">
              <rect x="4" y="2" width="18" height="20" rx="3" fill={color} stroke="#1E293B" strokeWidth="1.3" />
              <line x1="9" y1="2" x2="9" y2="22" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.7" />
              <line x1="13" y1="2" x2="13" y2="22" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.7" />
              <line x1="17" y1="2" x2="17" y2="22" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.7" />
              <rect x="3" y="10" width="20" height="4" rx="1" fill="#FACC15" stroke="#92400E" strokeWidth="0.9" />
            </svg>
          );
        }
        if (icon === 'toy' || icon === 'chicken') {
          return (
            <svg key={key} viewBox="0 0 22 22" className="w-5 h-5 shrink-0">
              <circle cx="11" cy="12" r="7" fill={color} stroke="#1E293B" strokeWidth="1.2" />
              <circle cx="7" cy="6" r="3" fill={color} stroke="#1E293B" strokeWidth="1.1" />
              <circle cx="15" cy="6" r="3" fill={color} stroke="#1E293B" strokeWidth="1.1" />
              <circle cx="9" cy="11" r="1.1" fill="#1E293B" />
              <circle cx="13" cy="11" r="1.1" fill="#1E293B" />
            </svg>
          );
        }
        return (
          <span
            key={key}
            className="inline-block w-5 h-5 rounded-full border-2 border-slate-700/20 shadow-xs"
            style={{ backgroundColor: color }}
          />
        );
      };

      return (
        <div className="w-full max-w-[440px] mx-auto bg-white border-2 border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-3.5 py-2 bg-amber-50 border-b border-amber-200 text-center">
            <p className="text-xs sm:text-sm font-extrabold text-amber-900">{spec.title}</p>
            {spec.legend && (
              <p className="text-[11px] font-bold text-amber-700 mt-0.5">{spec.legend}</p>
            )}
          </div>
          <div className="divide-y divide-slate-100">
            {spec.rows.map((row) => (
              <div key={row.label} className="flex items-center gap-3 px-3 py-2">
                <div className="w-24 sm:w-28 shrink-0 text-xs sm:text-sm font-extrabold text-slate-700">
                  {row.label}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 flex-1">
                  {row.icon === 'bag10-dot1' ? (
                    <>
                      {Array.from({ length: row.bagsOfTen ?? 0 }, (_, idx) => (
                        <span
                          key={`bag-${idx}`}
                          className="inline-flex items-center justify-center px-1.5 h-6 rounded-lg border-2 border-slate-700/20 text-[11px] font-black text-white shadow-xs"
                          style={{ backgroundColor: row.color }}
                        >
                          10
                        </span>
                      ))}
                      {Array.from({ length: row.singleDots ?? 0 }, (_, idx) => (
                        <span
                          key={`dot-${idx}`}
                          className="inline-block w-3.5 h-3.5 rounded-full border border-slate-700/20"
                          style={{ backgroundColor: row.color }}
                        />
                      ))}
                    </>
                  ) : (
                    Array.from({ length: row.count }, (_, idx) => renderIcon(row.icon, row.color, idx))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'probability-box': {
      if (spec.mode === 'die') {
        return (
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 220 96" className="w-52 h-auto" role="img" aria-label="Con xúc xắc 6 mặt">
              <rect x="74" y="10" width="72" height="72" rx="14" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
              {[
                [94, 30],
                [126, 30],
                [94, 62],
                [126, 62],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="6.5" fill="#E11D48" />
              ))}
              {spec.caption && (
                <text x="110" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                  {spec.caption}
                </text>
              )}
            </svg>
          </div>
        );
      }

      const boxes = spec.boxes ?? [];
      const boxW = 110;
      const gap = 14;
      const totalW = Math.max(240, boxes.length * boxW + (boxes.length - 1) * gap + 24);
      const ballFill = { blue: '#3B82F6', red: '#EF4444', yellow: '#FACC15' };
      const ballStroke = { blue: '#1D4ED8', red: '#B91C1C', yellow: '#CA8A04' };

      return (
        <div className="flex flex-col items-center">
          <svg viewBox={`0 0 ${totalW} 116`} className="w-full max-w-[390px] h-auto" role="img" aria-label="Hộp bóng màu">
            {boxes.map((b, bIdx) => {
              const bx = 12 + bIdx * (boxW + gap);
              return (
                <g key={b.label}>
                  <rect x={bx} y={12} width={boxW} height={74} rx="12" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.2" />
                  {b.balls.map((col, idx) => {
                    const c = idx % 3;
                    const r = Math.floor(idx / 3);
                    const rowCount = Math.min(3, b.balls.length - r * 3);
                    const startX = bx + boxW / 2 - ((rowCount - 1) * 28) / 2;
                    const cx = startX + c * 28;
                    const cy = b.balls.length <= 3 ? 49 : 34 + r * 28;
                    return (
                      <circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r="10.5"
                        fill={ballFill[col]}
                        stroke={ballStroke[col]}
                        strokeWidth="1.8"
                      />
                    );
                  })}
                  <text x={bx + boxW / 2} y={104} textAnchor="middle" fontSize="12" fontWeight="800" fill="#1E293B">
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    case 'arrow-chain': {
      let current = spec.start;
      const nodes: { val: number | null }[] = [{ val: current }];
      for (const st of spec.steps) {
        if (st.op === '+') current += st.val;
        else if (st.op === '-') current -= st.val;
        else if (st.op === '×') current *= st.val;
        else current = Math.round(current / st.val);
        nodes.push({ val: st.hideResult ? null : current });
      }
      const stepW = 126;
      const totalW = 70 + spec.steps.length * stepW;
      return (
        <div className="flex flex-col items-center">
          <svg viewBox={`0 0 ${totalW} 74`} className="w-full max-w-[400px] h-auto" role="img" aria-label="Dãy phép tính theo mũi tên">
            {nodes.map((node, i) => {
              const cx = 38 + i * stepW;
              const isHidden = node.val === null;
              return (
                <g key={i}>
                  {i < spec.steps.length && (
                    <g>
                      <line x1={cx + 26} y1={42} x2={cx + stepW - 30} y2={42} stroke="#0284C7" strokeWidth="3" />
                      <polygon
                        points={`${cx + stepW - 26},42 ${cx + stepW - 35},36 ${cx + stepW - 35},48`}
                        fill="#0284C7"
                      />
                      <rect
                        x={cx + stepW / 2 - 24}
                        y={10}
                        width="48"
                        height="22"
                        rx="8"
                        fill="#E0F2FE"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                      />
                      <text
                        x={cx + stepW / 2}
                        y={25}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="900"
                        fill="#0369A1"
                      >
                        {spec.steps[i].op} {spec.steps[i].val}
                      </text>
                    </g>
                  )}
                  <rect
                    x={cx - 26}
                    y={24}
                    width="52"
                    height="36"
                    rx="12"
                    fill={isHidden ? '#FFE4E6' : '#FFFBEB'}
                    stroke={isHidden ? '#E11D48' : '#F59E0B'}
                    strokeWidth="2.4"
                  />
                  <text
                    x={cx}
                    y={47}
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="900"
                    fill={isHidden ? '#BE123C' : '#92400E'}
                  >
                    {isHidden ? '?' : node.val}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    case 'data-table': {
      return (
        <div className="w-full max-w-[440px] mx-auto bg-white border-2 border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-3.5 py-2 bg-sky-50 border-b border-sky-200 text-center">
            <p className="text-xs sm:text-sm font-extrabold text-sky-900">{spec.title}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {spec.headers.map((h, i) => (
                    <th key={i} className="px-3 py-2 text-left font-extrabold text-slate-700">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {spec.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3 py-2 ${
                          cIdx === 0
                            ? 'font-bold text-slate-800'
                            : 'font-extrabold text-sky-800 tabular-nums'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
  }
};
