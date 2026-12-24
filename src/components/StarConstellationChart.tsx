import React from 'react';
import { ButChiProgress, PlanetConfig } from '../types';
import { TERM_1_PLANETS } from '../data/curriculum';
import { soundEngine } from '../utils/sound';

interface StarConstellationChartProps {
  progress: ButChiProgress;
  onSelectPlanet: (planet: PlanetConfig) => void;
}

/**
 * 6-Point Star Mastery Chart showing Công chúa Ánh Viên's stars
 * across all 6 Term 1 Candy Kingdom Castles.
 */
export const StarConstellationChart: React.FC<StarConstellationChartProps> = ({
  progress,
  onSelectPlanet,
}) => {
  const cx = 210;
  const cy = 165;
  const maxR = 104;
  const levels = [1, 2, 3]; // 1 star, 2 stars, 3 stars rings

  const getPoint = (index: number, radius: number) => {
    const angle = (index * 60 - 90) * (Math.PI / 180);
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  };

  // Compute star score (0..3) per castle; even 0-star castles with attempts get a tiny visible node
  const planetScores = TERM_1_PLANETS.map((planet) => {
    const stat = progress.planetStats[planet.id];
    const stars = stat?.stars ?? 0;
    const accuracy =
      stat && stat.attempted > 0 ? stat.correct / stat.attempted : 0;
    const effectiveLevel =
      stars > 0 ? stars : stat && stat.attempted > 0 ? Math.max(0.45, accuracy * 1.2) : 0.25;
    return {
      planet,
      stars,
      accuracyPct: stat && stat.attempted > 0 ? Math.round(accuracy * 100) : null,
      radius: (effectiveLevel / 3) * maxR,
    };
  });

  const dataPolygonPoints = planetScores
    .map((item, idx) => {
      const p = getPoint(idx, item.radius);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs sm:text-sm font-bold text-[#BE185D]">
            Biểu đồ Sao Vương Quốc Học Kì 1 · Chạm Lâu đài để luyện ngay
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#3B2335]">
            Biểu đồ Sao 6 Lâu Đài Kẹo Ngọt
          </h2>
        </div>
        <p className="text-xs font-semibold text-[#6E4E66] tabular-nums">
          Mỗi vòng = 1 sao · Tối đa 3 sao/lâu đài
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Star Chart */}
        <div className="lg:col-span-7 flex justify-center">
          <svg
            viewBox="0 0 420 330"
            className="w-full max-w-[420px] h-auto select-none"
            role="img"
            aria-label="Biểu đồ dạng sao tiến độ 6 Lâu đài Học kì 1 của Công chúa Ánh Viên"
          >
            {/* Gentle blush backdrop circle */}
            <circle cx={cx} cy={cy} r={maxR + 12} fill="#FFF0F6" stroke="#F9C6D9" strokeWidth="1.5" />

            {/* Concentric hexagon rings (1 star, 2 stars, 3 stars) */}
            {levels.map((lvl) => {
              const r = (lvl / 3) * maxR;
              const pts = TERM_1_PLANETS.map((_, idx) => {
                const p = getPoint(idx, r);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              }).join(' ');
              return (
                <g key={lvl}>
                  <polygon
                    points={pts}
                    fill="none"
                    stroke={lvl === 3 ? '#F9A8D4' : '#FBCFE8'}
                    strokeWidth={lvl === 3 ? '1.8' : '1.2'}
                    strokeDasharray={lvl === 3 ? undefined : '4 3'}
                  />
                  <text
                    x={cx + 5}
                    y={cy - r + 12}
                    fontSize="10"
                    fontWeight="700"
                    fill="#9D174D"
                  >
                    {lvl}★
                  </text>
                </g>
              );
            })}

            {/* Spokes from center to each castle vertex */}
            {TERM_1_PLANETS.map((planet, idx) => {
              const edge = getPoint(idx, maxR);
              return (
                <line
                  key={planet.id}
                  x1={cx}
                  y1={cy}
                  x2={edge.x}
                  y2={edge.y}
                  stroke="#FBCFE8"
                  strokeWidth="1.2"
                />
              );
            })}

            {/* Filled Pink-Gold Star Polygon */}
            <polygon
              points={dataPolygonPoints}
              fill="#FF85B3"
              fillOpacity="0.32"
              stroke="#E11D74"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Glowing Star Vertices + Clickable Castle Labels */}
            {planetScores.map((item, idx) => {
              const pt = getPoint(idx, item.radius);
              const labelPt = getPoint(idx, maxR + 30);
              const textAnchor =
                idx === 0 || idx === 3
                  ? 'middle'
                  : idx === 1 || idx === 2
                  ? 'start'
                  : 'end';
              const dx = idx === 1 || idx === 2 ? -6 : idx === 4 || idx === 5 ? 6 : 0;
              const dy = idx === 0 ? -4 : idx === 3 ? 8 : 0;

              return (
                <g
                  key={item.planet.id}
                  className="cursor-pointer group"
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectPlanet(item.planet);
                  }}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={item.stars > 0 ? 8 : 5}
                    fill={item.stars > 0 ? '#F59E0B' : '#F3D1E0'}
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                  />
                  <text
                    x={labelPt.x + dx}
                    y={labelPt.y + dy}
                    textAnchor={textAnchor}
                    fontSize="12"
                    fontWeight="700"
                    fill="#3B2335"
                    className="group-hover:fill-[#E11D74] transition-colors"
                  >
                    LĐ {item.planet.order}: {item.planet.shortName}
                  </text>
                  <text
                    x={labelPt.x + dx}
                    y={labelPt.y + dy + 15}
                    textAnchor={textAnchor}
                    fontSize="11"
                    fontWeight="700"
                    fill={item.stars > 0 ? '#D97706' : '#C084A5'}
                  >
                    {item.stars > 0 ? '★'.repeat(item.stars) + '☆'.repeat(3 - item.stars) : '☆☆☆'}
                    {item.accuracyPct !== null ? ` (${item.accuracyPct}%)` : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Clean Star Legend List beside Chart */}
        <div className="lg:col-span-5 divide-y divide-[#FFE4EE]">
          {planetScores.map(({ planet, stars, accuracyPct }) => (
            <button
              key={planet.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSelectPlanet(planet);
              }}
              className="w-full py-2.5 px-2 flex items-center justify-between gap-3 text-left hover:bg-[#FFE4EE]/60 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: planet.planetColor }}
                />
                <span className="text-sm font-bold text-[#3B2335] truncate">
                  {planet.order}. {planet.shortName}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 tabular-nums">
                <span className="text-sm font-bold text-[#F59E0B] tracking-tight">
                  {'★'.repeat(stars)}
                  <span className="text-[#F3D1E0]">{'★'.repeat(3 - stars)}</span>
                </span>
                <span className="text-xs font-semibold text-[#6E4E66] w-10 text-right">
                  {accuracyPct !== null ? `${accuracyPct}%` : '—'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
