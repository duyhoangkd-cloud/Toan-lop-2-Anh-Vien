import React from 'react';
import { VietnameseVisualId } from '../types';

interface VietnameseVisualProps {
  visualId: VietnameseVisualId;
  className?: string;
}

/**
 * Bright, cute Grade-2 storybook SVG illustrations.
 * IMPORTANT: Strictly zero answer-revealing text labels inside any SVG.
 */
export const VietnameseVisual: React.FC<VietnameseVisualProps> = ({
  visualId,
  className = '',
}) => {
  const renderScene = () => {
    switch (visualId) {
      case 'luong-the-vinh':
        // Boy pouring water into a deep hole so round pomelos float up under a banyan tree
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#E0F7FA" />
            <circle cx="310" cy="36" r="20" fill="#FDE047" />
            <ellipse cx="75" cy="40" rx="28" ry="13" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="95" cy="36" rx="18" ry="10" fill="#FFFFFF" opacity="0.9" />
            {/* Grass & ground */}
            <rect x="0" y="122" width="360" height="68" fill="#86EFAC" />
            <path d="M0 132 Q180 116 360 132 L360 190 L0 190 Z" fill="#4ADE80" />
            {/* Banyan tree on left */}
            <rect x="34" y="64" width="22" height="66" rx="8" fill="#92400E" />
            <circle cx="45" cy="54" r="32" fill="#22C55E" />
            <circle cx="24" cy="64" r="22" fill="#16A34A" />
            <circle cx="68" cy="64" r="22" fill="#16A34A" />
            {/* Deep hole with rising water & floating pomelos */}
            <ellipse cx="222" cy="148" rx="48" ry="18" fill="#78350F" />
            <ellipse cx="222" cy="152" rx="42" ry="14" fill="#38BDF8" />
            {/* Floating pomelos */}
            <circle cx="206" cy="147" r="11" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
            <ellipse cx="206" cy="136" rx="4" ry="2.2" fill="#16A34A" />
            <circle cx="228" cy="149" r="11.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            <ellipse cx="228" cy="137" rx="4" ry="2.2" fill="#16A34A" />
            <circle cx="245" cy="144" r="9.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
            {/* Cute boy tilting a water bucket */}
            <circle cx="145" cy="88" r="16" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <path d="M130 82 Q145 66 160 82 Z" fill="#3B2335" />
            <circle cx="141" cy="88" r="2" fill="#2B1B27" />
            <circle cx="151" cy="88" r="2" fill="#2B1B27" />
            <path d="M142 94 Q146 98 150 94" stroke="#E11D74" strokeWidth="2" fill="none" strokeLinecap="round" />
            <rect x="133" y="104" width="24" height="30" rx="10" fill="#FB7185" />
            {/* Water bucket & stream */}
            <path d="M164 102 L184 96 L188 118 L168 122 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
            <path d="M186 112 Q204 120 212 146" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" fill="none" />
            <circle cx="200" cy="130" r="3" fill="#BAE6FD" />
            <circle cx="218" cy="138" r="2.5" fill="#BAE6FD" />
            {/* Basket with pomelos on right */}
            <path d="M292 126 Q315 152 338 126 Z" fill="#D97706" />
            <circle cx="308" cy="124" r="8" fill="#FACC15" />
            <circle cx="322" cy="124" r="8" fill="#FDE047" />
          </svg>
        );

      case 'cay-si-gia':
        // Friendly old banyan tree by village pond talking to a gentle little boy
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#FEF9C3" />
            <circle cx="52" cy="38" r="18" fill="#FBBF24" />
            {/* Village pond */}
            <ellipse cx="268" cy="158" rx="92" ry="30" fill="#7DD3FC" />
            <path d="M225 156 Q240 151 255 156" stroke="#E0F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M275 166 Q290 161 305 166" stroke="#E0F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Grass bank */}
            <path d="M0 130 Q140 118 220 148 L220 190 L0 190 Z" fill="#86EFAC" />
            {/* Old banyan tree with gentle smile */}
            <path d="M104 148 Q112 108 110 74 L148 74 Q146 112 156 148 Z" fill="#92400E" />
            <circle cx="128" cy="58" r="46" fill="#22C55E" />
            <circle cx="88" cy="68" r="32" fill="#16A34A" />
            <circle cx="170" cy="68" r="34" fill="#16A34A" />
            {/* Aerial roots */}
            <path d="M168 94 Q174 118 172 136" stroke="#A16207" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M180 96 Q186 116 184 132" stroke="#A16207" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Kind face on tree trunk */}
            <circle cx="121" cy="100" r="2.5" fill="#FFFBEB" />
            <circle cx="137" cy="100" r="2.5" fill="#FFFBEB" />
            <path d="M123 110 Q129 116 135 110" stroke="#FFFBEB" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            {/* Boy apologizing & hugging/leaning near tree */}
            <circle cx="72" cy="112" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <path d="M58 108 Q72 92 86 108 Z" fill="#3B2335" />
            <circle cx="68" cy="112" r="1.8" fill="#2B1B27" />
            <circle cx="77" cy="112" r="1.8" fill="#2B1B27" />
            <path d="M70 118 Q73 121 76 118" stroke="#E11D74" strokeWidth="1.8" fill="none" />
            <rect x="61" y="126" width="22" height="28" rx="9" fill="#60A5FA" />
            {/* Small pink heart between boy and tree */}
            <path d="M98 106 C98 101 91 101 91 106 C91 111 98 115 98 115 C98 115 105 111 105 106 C105 101 98 101 98 106 Z" fill="#F472B6" />
          </svg>
        );

      case 'bay-huou':
        // Herd of gentle deer sharing green shoots by a sparkling forest stream
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#ECFDF5" />
            {/* Distant green hills & stream */}
            <path d="M0 105 Q95 72 195 102 T360 95 L360 190 L0 190 Z" fill="#A7F3D0" />
            <path d="M0 142 Q120 128 240 150 T360 140 L360 190 L0 190 Z" fill="#6EE7B7" />
            <path d="M180 110 Q215 135 190 190 L248 190 Q268 135 224 106 Z" fill="#7DD3FC" />
            {/* Big friendly deer */}
            <g transform="translate(82,78)">
              <ellipse cx="44" cy="48" rx="28" ry="16" fill="#D97706" />
              <rect x="24" y="58" width="6" height="24" rx="3" fill="#B45309" />
              <rect x="38" y="60" width="6" height="22" rx="3" fill="#B45309" />
              <rect x="54" y="58" width="6" height="24" rx="3" fill="#B45309" />
              <circle cx="70" cy="28" r="12" fill="#F59E0B" />
              <rect x="58" y="34" width="12" height="18" rx="6" fill="#D97706" />
              <path d="M68 16 L64 4 M66 10 L72 6 M74 16 L80 4" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="74" cy="26" r="2" fill="#2B1B27" />
              <circle cx="38" cy="44" r="3" fill="#FEF3C7" />
              <circle cx="49" cy="48" r="2.5" fill="#FEF3C7" />
              <circle cx="32" cy="52" r="2" fill="#FEF3C7" />
            </g>
            {/* Baby deer eating green shoots */}
            <g transform="translate(238,100)">
              <ellipse cx="32" cy="36" rx="20" ry="12" fill="#F59E0B" />
              <rect x="18" y="44" width="5" height="18" rx="2.5" fill="#B45309" />
              <rect x="38" y="44" width="5" height="18" rx="2.5" fill="#B45309" />
              <circle cx="14" cy="22" r="9.5" fill="#FBBF24" />
              <ellipse cx="18" cy="11" rx="3.5" ry="6" fill="#F59E0B" />
              <circle cx="11" cy="21" r="1.8" fill="#2B1B27" />
              <circle cx="30" cy="33" r="2.2" fill="#FEF3C7" />
              <circle cx="38" cy="37" r="2" fill="#FEF3C7" />
            </g>
            {/* Fresh green shoots */}
            <path d="M214 148 Q224 134 234 144" stroke="#15803D" strokeWidth="3" fill="none" />
            <ellipse cx="222" cy="138" rx="7" ry="4" fill="#22C55E" transform="rotate(-20 222 138)" />
            <ellipse cx="232" cy="142" rx="7" ry="4" fill="#16A34A" transform="rotate(15 232 142)" />
          </svg>
        );

      case 'ho-san-moi':
        // Cute cartoon tiger crouching softly in tall jungle grass
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#FEF3C7" />
            <circle cx="300" cy="40" r="20" fill="#FDE047" />
            <rect x="0" y="122" width="360" height="68" fill="#86EFAC" />
            {/* Jungle leaves left & right */}
            <ellipse cx="36" cy="132" rx="28" ry="12" fill="#16A34A" transform="rotate(-30 36 132)" />
            <ellipse cx="322" cy="132" rx="28" ry="12" fill="#16A34A" transform="rotate(28 322 132)" />
            {/* Crouching friendly tiger */}
            <g transform="translate(108,74)">
              {/* Tail */}
              <path d="M18 52 Q-8 46 -2 24" stroke="#F97316" strokeWidth="8" fill="none" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="70" cy="54" rx="52" ry="24" fill="#FB923C" />
              {/* Stripes */}
              <path d="M46 34 L50 48 M64 31 L66 47 M82 33 L80 48" stroke="#3B2335" strokeWidth="4" strokeLinecap="round" />
              {/* Paws */}
              <ellipse cx="34" cy="74" rx="14" ry="8" fill="#FDBA74" />
              <ellipse cx="110" cy="74" rx="15" ry="8" fill="#FDBA74" />
              {/* Head */}
              <circle cx="122" cy="42" r="24" fill="#FB923C" />
              <circle cx="104" cy="22" r="8" fill="#FB923C" />
              <circle cx="138" cy="22" r="8" fill="#FB923C" />
              <circle cx="104" cy="22" r="4" fill="#FDE68A" />
              <circle cx="138" cy="22" r="4" fill="#FDE68A" />
              <ellipse cx="122" cy="48" rx="14" ry="10" fill="#FFF7ED" />
              <circle cx="114" cy="38" r="3" fill="#2B1B27" />
              <circle cx="130" cy="38" r="3" fill="#2B1B27" />
              <polygon points="118,45 126,45 122,50" fill="#EC4899" />
              <path d="M116 24 L122 30 L128 24" stroke="#3B2335" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
            {/* Foreground grass blades */}
            <path d="M62 172 L70 144 L78 172 M270 172 L278 142 L286 172" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        );

      case 'hoa-giay':
        // Colorful bougainvillea trellis (red, light purple, orange, pure white) over a cozy house
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#E0F2FE" />
            <circle cx="310" cy="34" r="20" fill="#FACC15" />
            <rect x="0" y="142" width="360" height="48" fill="#FEF3C7" />
            {/* Cozy house behind */}
            <rect x="128" y="84" width="124" height="66" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
            <polygon points="114,88 190,40 266,88" fill="#FB7185" />
            <rect x="174" y="108" width="28" height="42" rx="5" fill="#D97706" />
            <rect x="142" y="102" width="20" height="20" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="216" y="102" width="20" height="20" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            {/* Bougainvillea arch & petals in 4 vivid colors from the text */}
            <path d="M66 152 Q70 36 184 36 Q298 36 300 152" stroke="#15803D" strokeWidth="8" fill="none" strokeLinecap="round" />
            {[
              { x: 74, y: 88, c: '#E11D48' },
              { x: 96, y: 58, c: '#C084FC' },
              { x: 132, y: 40, c: '#FB923C' },
              { x: 170, y: 34, c: '#FFFFFF' },
              { x: 208, y: 36, c: '#E11D48' },
              { x: 248, y: 44, c: '#C084FC' },
              { x: 280, y: 68, c: '#FB923C' },
              { x: 294, y: 102, c: '#FFFFFF' },
              { x: 112, y: 74, c: '#E11D48' },
              { x: 266, y: 88, c: '#E11D48' },
            ].map((f, idx) => (
              <g key={idx}>
                <circle cx={f.x} cy={f.y} r="10" fill={f.c} stroke="#F43F5E" strokeOpacity="0.2" />
                <circle cx={f.x + 8} cy={f.y + 6} r="7" fill={f.c} />
                <circle cx={f.x - 6} cy={f.y + 7} r="6.5" fill={f.c} />
              </g>
            ))}
            {/* Petals scattered on courtyard */}
            <ellipse cx="96" cy="166" rx="6" ry="3.5" fill="#E11D48" />
            <ellipse cx="145" cy="172" rx="6" ry="3.5" fill="#C084FC" />
            <ellipse cx="220" cy="168" rx="6" ry="3.5" fill="#FB923C" />
            <ellipse cx="272" cy="174" rx="6" ry="3.5" fill="#FFFFFF" />
          </svg>
        );

      case 'xom-nho':
        // Small riverside alley with modest tiled houses and winding path
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#E2E8F0" />
            {/* River on right */}
            <path d="M248 118 Q290 112 360 120 L360 190 L224 190 Z" fill="#93C5FD" />
            {/* Winding alley */}
            <path d="M0 142 L252 142 L226 190 L0 190 Z" fill="#D6D3D1" />
            <path d="M120 190 Q152 152 178 142 L202 142 Q178 158 164 190 Z" fill="#A8A29E" />
            {/* Modest houses */}
            <rect x="26" y="88" width="76" height="54" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
            <polygon points="18,90 64,58 110,90" fill="#B45309" />
            <rect x="54" y="112" width="20" height="30" fill="#78350F" />
            <rect x="116" y="96" width="84" height="46" fill="#FED7AA" stroke="#92400E" strokeWidth="1.5" />
            <polygon points="108,98 158,68 208,98" fill="#C2410C" />
            <rect x="148" y="116" width="18" height="26" fill="#78350F" />
            {/* Green bamboo cluster */}
            <path d="M236 142 L236 74 M246 142 L248 80" stroke="#15803D" strokeWidth="4" />
            <circle cx="242" cy="70" r="18" fill="#4ADE80" />
          </svg>
        );

      case 'khong-khi-tet':
        // Bright Tet market: pink peach blossoms, kumquat tree, red lanterns
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#FFF1F2" />
            <rect x="0" y="140" width="360" height="50" fill="#FDE68A" />
            {/* Hanging red lanterns */}
            {[86, 180, 274].map((x) => (
              <g key={x}>
                <line x1={x} y1="0" x2={x} y2="24" stroke="#991B1B" strokeWidth="2" />
                <ellipse cx={x} cy="40" rx="15" ry="18" fill="#EF4444" stroke="#FACC15" strokeWidth="2" />
                <rect x={x - 6} y="20" width="12" height="5" fill="#FACC15" />
                <rect x={x - 6} y="56" width="12" height="5" fill="#FACC15" />
                <line x1={x} y1="61" x2={x} y2="74" stroke="#F59E0B" strokeWidth="2.5" />
              </g>
            ))}
            {/* Pink peach blossom tree on left */}
            <path d="M84 152 L84 96 M84 116 L58 96 M84 110 L112 92" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            {[
              [56, 94], [74, 84], [92, 82], [112, 92], [68, 108], [102, 104],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="10" fill="#F472B6" stroke="#FBCFE8" strokeWidth="2" />
            ))}
            {/* Kumquat tree in red pot on right */}
            <polygon points="256,156 296,156 290,134 262,134" fill="#DC2626" />
            <circle cx="276" cy="108" r="28" fill="#22C55E" />
            {[
              [264, 102], [284, 98], [274, 114], [288, 114], [262, 118], [276, 92],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#F97316" />
            ))}
            {/* Joyful children admiring lanterns */}
            <circle cx="164" cy="116" r="12" fill="#FDE68A" />
            <rect x="154" y="128" width="20" height="24" rx="8" fill="#EC4899" />
            <circle cx="198" cy="118" r="11" fill="#FDE68A" />
            <rect x="189" y="129" width="18" height="23" rx="8" fill="#3B82F6" />
          </svg>
        );

      case 'hoa-mi-hot':
        // Singing nightingale perched on spring blossom branch with musical notes and bright sun
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#E0F2FE" />
            <circle cx="58" cy="40" r="22" fill="#FDE047" />
            {/* Fluffy white clouds */}
            <ellipse cx="268" cy="44" rx="34" ry="14" fill="#FFFFFF" />
            <ellipse cx="290" cy="38" rx="22" ry="12" fill="#FFFFFF" />
            {/* Lake ripples below */}
            <rect x="0" y="144" width="360" height="46" fill="#7DD3FC" />
            <path d="M54 162 Q78 156 102 162 M210 168 Q236 162 262 168" stroke="#E0F2FE" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Spring blossom branch */}
            <path d="M0 124 Q130 92 276 112" stroke="#92400E" strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="90" cy="108" r="8" fill="#F472B6" />
            <circle cx="230" cy="106" r="8" fill="#FB7185" />
            <ellipse cx="116" cy="100" rx="10" ry="5" fill="#4ADE80" transform="rotate(-25 116 100)" />
            {/* Cute singing bird */}
            <g transform="translate(148,54)">
              <ellipse cx="30" cy="38" rx="24" ry="16" fill="#D97706" />
              <ellipse cx="32" cy="42" rx="14" ry="9" fill="#FEF3C7" />
              <circle cx="50" cy="24" r="13" fill="#B45309" />
              <polygon points="62,22 76,26 62,30" fill="#FACC15" />
              <circle cx="53" cy="22" r="2.3" fill="#FFFFFF" />
              <circle cx="54" cy="22" r="1.2" fill="#1E293B" />
              <polygon points="8,36 -10,28 -4,44" fill="#92400E" />
            </g>
            {/* Musical notes */}
            <circle cx="242" cy="64" r="5" fill="#EC4899" />
            <path d="M247 64 L247 42 L262 38 L262 58" stroke="#EC4899" strokeWidth="3" fill="none" />
            <circle cx="257" cy="58" r="5" fill="#EC4899" />
            <circle cx="282" cy="76" r="4.5" fill="#8B5CF6" />
            <path d="M286 76 L286 58 L296 56" stroke="#8B5CF6" strokeWidth="2.8" fill="none" />
          </svg>
        );

      case 'bac-ho-vong-bac':
        // Warm scene of a shiny silver bracelet gift in a green mountain village (Pác Bó)
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#ECFDF5" />
            {/* Gentle green mountains */}
            <path d="M0 130 Q75 56 155 124 T360 116 L360 190 L0 190 Z" fill="#A7F3D0" />
            <rect x="0" y="136" width="360" height="54" fill="#6EE7B7" />
            {/* Glowing silver bracelet in center */}
            <circle cx="180" cy="96" r="48" fill="#FEF9C3" opacity="0.7" />
            <circle cx="180" cy="96" r="32" fill="none" stroke="#94A3B8" strokeWidth="10" />
            <circle cx="180" cy="96" r="32" fill="none" stroke="#F8FAFC" strokeWidth="4" />
            {/* Sparkles around silver bracelet */}
            <path d="M138 66 L142 54 L146 66 L158 70 L146 74 L142 86 L138 74 L126 70 Z" fill="#FACC15" />
            <path d="M224 62 L226 54 L228 62 L236 64 L228 66 L226 74 L224 66 L216 64 Z" fill="#F59E0B" />
            {/* Red heart below */}
            <path d="M180 144 C180 136 168 136 168 144 C168 152 180 160 180 160 C180 160 192 152 192 144 C192 136 180 136 180 144 Z" fill="#F43F5E" />
          </svg>
        );

      case 'en-con-qua-song':
        // Little swallow holding a green leaf flying across a wide blue river with swallow parents
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa câu chuyện">
            <rect width="360" height="190" rx="18" fill="#E0F2FE" />
            {/* Wide blue river below */}
            <rect x="0" y="128" width="360" height="62" fill="#38BDF8" />
            <path d="M20 148 Q55 138 90 148 T160 148 T230 148 T300 148 T360 148" stroke="#BAE6FD" strokeWidth="3.5" fill="none" />
            <path d="M0 170 Q45 160 90 170 T180 170 T270 170 T360 170" stroke="#E0F2FE" strokeWidth="3" fill="none" />
            {/* Parent swallows flying ahead */}
            <path d="M242 54 Q260 36 276 52 Q292 36 308 54 Q288 52 276 62 Q264 52 242 54 Z" fill="#1E293B" />
            <path d="M276 82 Q290 68 302 80 Q314 68 326 82 Q312 80 302 88 Q292 80 276 82 Z" fill="#334155" />
            {/* Little brave swallow carrying a bright green leaf */}
            <g transform="translate(108,58)">
              <path d="M0 24 Q24 2 44 22 Q62 4 86 24 Q58 26 44 38 Q26 26 0 24 Z" fill="#0F172A" />
              <ellipse cx="44" cy="28" rx="12" ry="8" fill="#F8FAFC" />
              <circle cx="52" cy="24" r="2" fill="#FFFFFF" />
              {/* Green leaf held gently */}
              <ellipse cx="66" cy="36" rx="14" ry="7" fill="#22C55E" transform="rotate(15 66 36)" />
              <line x1="54" y1="34" x2="78" y2="39" stroke="#15803D" strokeWidth="1.8" />
            </g>
            {/* Fluffy cloud */}
            <ellipse cx="68" cy="38" rx="28" ry="12" fill="#FFFFFF" />
          </svg>
        );

      case 'six-objects-sgk':
        // 6 familiar household/school items (SGK Tập 1 tr.73) — numbered 1..6 ONLY, ZERO text labels!
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" role="img" aria-label="6 đồ vật quen thuộc">
            <rect width="360" height="220" rx="18" fill="#FFF9FB" stroke="#F8C8DC" strokeWidth="2" />
            {/* 6 item cells */}
            {[
              { x: 12, y: 12, n: '1' },
              { x: 126, y: 12, n: '2' },
              { x: 240, y: 12, n: '3' },
              { x: 12, y: 114, n: '4' },
              { x: 126, y: 114, n: '5' },
              { x: 240, y: 114, n: '6' },
            ].map((cell) => (
              <g key={cell.n}>
                <rect x={cell.x} y={cell.y} width="108" height="92" rx="14" fill="#FFFFFF" stroke="#FBCFE8" strokeWidth="2" />
                <circle cx={cell.x + 16} cy={cell.y + 16} r="10" fill="#FFE4EE" />
                <text x={cell.x + 16} y={cell.y + 20} textAnchor="middle" fontSize="11" fontWeight="800" fill="#BE185D">
                  {cell.n}
                </text>
              </g>
            ))}

            {/* 1. Scissors */}
            <g transform="translate(38,24)">
              <circle cx="14" cy="56" r="10" fill="none" stroke="#EC4899" strokeWidth="5" />
              <circle cx="42" cy="56" r="10" fill="none" stroke="#EC4899" strokeWidth="5" />
              <path d="M18 48 L44 10 L50 14 L26 48 Z" fill="#94A3B8" />
              <path d="M38 48 L12 10 L6 14 L30 48 Z" fill="#CBD5E1" />
              <circle cx="28" cy="34" r="3" fill="#475569" />
            </g>

            {/* 2. Face Towel */}
            <g transform="translate(150,28)">
              <rect x="6" y="10" width="54" height="52" rx="8" fill="#F9A8D4" stroke="#EC4899" strokeWidth="2" />
              <rect x="6" y="44" width="54" height="8" fill="#FFFFFF" opacity="0.7" />
              <path d="M12 62 L12 68 M22 62 L22 68 M32 62 L32 68 M42 62 L42 68 M52 62 L52 68" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* 3. Alarm Clock */}
            <g transform="translate(264,24)">
              <circle cx="14" cy="14" r="8" fill="#F59E0B" />
              <circle cx="48" cy="14" r="8" fill="#F59E0B" />
              <circle cx="31" cy="38" r="24" fill="#FACC15" stroke="#D97706" strokeWidth="2.5" />
              <circle cx="31" cy="38" r="18" fill="#FFFFFF" />
              <line x1="31" y1="38" x2="31" y2="26" stroke="#3B2335" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="31" y1="38" x2="41" y2="38" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
              <circle cx="31" cy="38" r="2.5" fill="#3B2335" />
            </g>

            {/* 4. Spoon */}
            <g transform="translate(36,126)">
              <ellipse cx="32" cy="24" rx="14" ry="18" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
              <ellipse cx="32" cy="22" rx="8" ry="11" fill="#F1F5F9" />
              <rect x="28" y="40" width="8" height="32" rx="4" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />
            </g>

            {/* 5. Color Pencils / Crayons */}
            <g transform="translate(152,126)">
              {[
                { x: 4, c: '#EF4444' },
                { x: 16, c: '#F59E0B' },
                { x: 28, c: '#22C55E' },
                { x: 40, c: '#3B82F6' },
                { x: 52, c: '#A855F7' },
              ].map((p) => (
                <g key={p.x}>
                  <polygon points={`${p.x},22 ${p.x + 5},8 ${p.x + 10},22`} fill="#FDE68A" />
                  <polygon points={`${p.x + 3},14 ${p.x + 5},8 ${p.x + 7},14`} fill={p.c} />
                  <rect x={p.x} y="22" width="10" height="44" rx="2" fill={p.c} />
                </g>
              ))}
            </g>

            {/* 6. Plate / Dish */}
            <g transform="translate(260,126)">
              <ellipse cx="36" cy="40" rx="32" ry="20" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
              <ellipse cx="36" cy="40" rx="20" ry="12" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
            </g>
          </svg>
        );

      case 'four-school-items':
        // 4 school items (Ruler, White Notebook, Sharp Pencil, Purple Ink Bottle) — ZERO text labels!
        return (
          <svg viewBox="0 0 360 150" className="w-full h-full" role="img" aria-label="4 đồ dùng học tập">
            <rect width="360" height="150" rx="18" fill="#FFF9FB" stroke="#F8C8DC" strokeWidth="2" />
            {/* 1. Straight yellow ruler */}
            <g transform="translate(18,22)">
              <rect x="0" y="34" width="72" height="24" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
              {[10, 20, 30, 40, 50, 60].map((tx) => (
                <line key={tx} x1={tx} y1="34" x2={tx} y2={tx % 20 === 0 ? 46 : 42} stroke="#92400E" strokeWidth="2" />
              ))}
            </g>
            {/* 2. Pure white open notebook */}
            <g transform="translate(106,24)">
              <rect x="4" y="12" width="66" height="72" rx="6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="14" y1="12" x2="14" y2="84" stroke="#F472B6" strokeWidth="2" />
              {[28, 40, 52, 64, 74].map((ly) => (
                <line key={ly} x1="18" y1={ly} x2="62" y2={ly} stroke="#CBD5E1" strokeWidth="1.5" />
              ))}
            </g>
            {/* 3. Sharp pencil */}
            <g transform="translate(196,24)">
              <g transform="rotate(-35 34 48)">
                <rect x="26" y="18" width="14" height="58" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
                <rect x="26" y="76" width="14" height="10" rx="2" fill="#F472B6" />
                <polygon points="26,18 33,0 40,18" fill="#FDE68A" />
                <polygon points="30.5,7 33,0 35.5,7" fill="#1E293B" />
              </g>
            </g>
            {/* 4. Deep purple ink bottle */}
            <g transform="translate(278,24)">
              <rect x="22" y="10" width="24" height="14" rx="3" fill="#4C1D95" />
              <rect x="10" y="24" width="48" height="58" rx="10" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" />
              <rect x="16" y="42" width="36" height="24" rx="4" fill="#F3E8FF" />
            </g>
          </svg>
        );

      case 'three-animals-simile':
        // 3 animals (Squirrel, Turtle, Elephant) — ZERO text labels!
        return (
          <svg viewBox="0 0 360 140" className="w-full h-full" role="img" aria-label="3 loài vật">
            <rect width="360" height="140" rx="18" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2" />
            {/* Squirrel (fast) */}
            <g transform="translate(22,26)">
              <rect x="0" y="0" width="96" height="88" rx="14" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
              <path d="M26 66 Q8 38 28 18 Q48 16 42 48" fill="#EA580C" />
              <ellipse cx="52" cy="58" rx="16" ry="13" fill="#F97316" />
              <circle cx="64" cy="38" r="11" fill="#FB923C" />
              <polygon points="58,28 62,18 66,28" fill="#EA580C" />
              <circle cx="68" cy="36" r="2" fill="#1E293B" />
              <circle cx="75" cy="40" r="2" fill="#3B2335" />
            </g>
            {/* Turtle (slow) */}
            <g transform="translate(132,26)">
              <rect x="0" y="0" width="96" height="88" rx="14" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
              <path d="M22 62 A24 22 0 0 1 70 62 Z" fill="#15803D" />
              <path d="M32 62 A14 14 0 0 1 60 62 Z" fill="#22C55E" />
              <circle cx="76" cy="54" r="9" fill="#4ADE80" />
              <circle cx="79" cy="52" r="1.8" fill="#1E293B" />
              <rect x="26" y="62" width="10" height="8" rx="3" fill="#4ADE80" />
              <rect x="54" y="62" width="10" height="8" rx="3" fill="#4ADE80" />
            </g>
            {/* Elephant (strong) */}
            <g transform="translate(242,26)">
              <rect x="0" y="0" width="96" height="88" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
              <ellipse cx="42" cy="52" rx="22" ry="18" fill="#94A3B8" />
              <rect x="24" y="64" width="10" height="12" rx="3" fill="#64748B" />
              <rect x="48" y="64" width="10" height="12" rx="3" fill="#64748B" />
              <circle cx="64" cy="44" r="14" fill="#94A3B8" />
              <ellipse cx="52" cy="44" rx="9" ry="13" fill="#CBD5E1" />
              <path d="M76 46 Q86 52 80 64" stroke="#94A3B8" strokeWidth="6" fill="none" strokeLinecap="round" />
              <circle cx="68" cy="41" r="2" fill="#1E293B" />
            </g>
          </svg>
        );

      case 'do-dac-trong-nha':
        // Cozy room with table, woven fan, clock, night lamp
        return (
          <svg viewBox="0 0 360 170" className="w-full h-full" role="img" aria-label="Minh họa đồ đạc trong nhà">
            <rect width="360" height="170" rx="18" fill="#FFF7ED" />
            <rect x="0" y="128" width="360" height="42" fill="#FED7AA" />
            {/* Wall clock */}
            <circle cx="72" cy="54" r="24" fill="#FFFFFF" stroke="#FB7185" strokeWidth="4" />
            <line x1="72" y1="54" x2="72" y2="40" stroke="#3B2335" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="72" y1="54" x2="84" y2="54" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
            {/* Desk & glowing night lamp */}
            <rect x="132" y="96" width="110" height="12" rx="4" fill="#D97706" />
            <rect x="142" y="108" width="10" height="36" fill="#B45309" />
            <rect x="222" y="108" width="10" height="36" fill="#B45309" />
            <rect x="172" y="88" width="26" height="8" rx="3" fill="#F472B6" />
            <line x1="185" y1="88" x2="185" y2="68" stroke="#9D174D" strokeWidth="3.5" />
            <polygon points="168,68 202,68 194,46 176,46" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
            {/* Bamboo fan on right */}
            <path d="M294 126 L294 94" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
            <circle cx="294" cy="78" r="24" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          </svg>
        );

      case 'gia-dinh':
        // Happy family smiling together in pastel living room
        return (
          <svg viewBox="0 0 360 170" className="w-full h-full" role="img" aria-label="Minh họa gia đình">
            <rect width="360" height="170" rx="18" fill="#FFF1F2" />
            <rect x="0" y="128" width="360" height="42" fill="#FFE4EE" />
            {/* Floating hearts */}
            <path d="M180 28 C180 21 170 21 170 28 C170 35 180 42 180 42 C180 42 190 35 190 28 C190 21 180 21 180 28 Z" fill="#F43F5E" />
            {/* Dad */}
            <circle cx="118" cy="70" r="16" fill="#FDE68A" />
            <rect x="102" y="88" width="32" height="48" rx="12" fill="#3B82F6" />
            {/* Mom */}
            <circle cx="242" cy="72" r="15" fill="#FDE68A" />
            <path d="M226 88 L258 88 L264 136 L220 136 Z" fill="#EC4899" />
            {/* Child in middle */}
            <circle cx="180" cy="88" r="14" fill="#FDE68A" />
            <path d="M166 102 L194 102 L198 136 L162 136 Z" fill="#F59E0B" />
          </svg>
        );

      case 'gio-ra-choi':
        // Schoolyard recess with jump rope & shuttlecock
        return (
          <svg viewBox="0 0 360 170" className="w-full h-full" role="img" aria-label="Minh họa giờ ra chơi">
            <rect width="360" height="170" rx="18" fill="#E0F2FE" />
            <circle cx="310" cy="34" r="18" fill="#FDE047" />
            <rect x="0" y="122" width="360" height="48" fill="#FEF3C7" />
            {/* School building silhouette */}
            <rect x="26" y="54" width="106" height="68" rx="6" fill="#FECDD3" stroke="#FB7185" strokeWidth="2" />
            <polygon points="18,56 79,28 140,56" fill="#E11D48" />
            {/* Jump rope arc */}
            <path d="M168 112 Q226 42 284 112" stroke="#EC4899" strokeWidth="3.5" fill="none" strokeDasharray="6 4" />
            <circle cx="168" cy="96" r="11" fill="#FDE68A" />
            <rect x="159" y="108" width="18" height="24" rx="7" fill="#3B82F6" />
            <circle cx="226" cy="88" r="11" fill="#FDE68A" />
            <rect x="217" y="100" width="18" height="22" rx="7" fill="#F472B6" />
            <circle cx="284" cy="96" r="11" fill="#FDE68A" />
            <rect x="275" y="108" width="18" height="24" rx="7" fill="#10B981" />
          </svg>
        );

      case 'cham-soc-cay':
      case 'truong-xanh-sach-dep':
        // Children watering young trees and blooming flowers
        return (
          <svg viewBox="0 0 360 170" className="w-full h-full" role="img" aria-label="Minh họa chăm sóc cây xanh">
            <rect width="360" height="170" rx="18" fill="#ECFDF5" />
            <circle cx="54" cy="34" r="18" fill="#FDE047" />
            <rect x="0" y="126" width="360" height="44" fill="#86EFAC" />
            {/* Sapling tree */}
            <rect x="174" y="84" width="12" height="48" rx="4" fill="#92400E" />
            <circle cx="180" cy="70" r="28" fill="#22C55E" />
            <circle cx="160" cy="78" r="18" fill="#4ADE80" />
            <circle cx="200" cy="78" r="18" fill="#4ADE80" />
            {/* Watering can pouring drops */}
            <rect x="234" y="86" width="30" height="22" rx="5" fill="#38BDF8" />
            <path d="M234 94 L214 84" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
            <circle cx="206" cy="96" r="3" fill="#38BDF8" />
            <circle cx="200" cy="108" r="3" fill="#38BDF8" />
            <circle cx="212" cy="112" r="3" fill="#38BDF8" />
            {/* Flowers */}
            <circle cx="88" cy="126" r="8" fill="#F472B6" />
            <circle cx="88" cy="126" r="3.5" fill="#FDE047" />
            <circle cx="288" cy="126" r="8" fill="#FB923C" />
            <circle cx="288" cy="126" r="3.5" fill="#FEF08A" />
          </svg>
        );

      case 'canh-dong-que':
        // Sunrise over golden-green rice fields
        return (
          <svg viewBox="0 0 360 170" className="w-full h-full" role="img" aria-label="Minh họa cánh đồng quê">
            <rect width="360" height="170" rx="18" fill="#FEF3C7" />
            <circle cx="180" cy="84" r="32" fill="#FB7185" />
            <path d="M0 106 Q90 88 180 106 T360 100 L360 170 L0 170 Z" fill="#4ADE80" />
            <path d="M0 128 Q120 112 240 132 T360 124 L360 170 L0 170 Z" fill="#22C55E" />
            <path d="M40 144 Q180 130 320 146" stroke="#FDE047" strokeWidth="3" fill="none" strokeDasharray="10 8" />
          </svg>
        );

      case 'song-huong':
        // Peaceful river lined with red flamboyant trees under glowing summer/moonlight sky
        return (
          <svg viewBox="0 0 360 170" className="w-full h-full" role="img" aria-label="Minh họa Sông Hương">
            <rect width="360" height="170" rx="18" fill="#FCE7F3" />
            <circle cx="294" cy="36" r="18" fill="#FDE047" />
            {/* Red phoenix blossom trees on riverbank */}
            <rect x="52" y="76" width="12" height="36" fill="#78350F" />
            <circle cx="58" cy="64" r="24" fill="#EF4444" />
            <circle cx="42" cy="70" r="16" fill="#F97316" />
            <rect x="242" y="78" width="10" height="34" fill="#78350F" />
            <circle cx="247" cy="66" r="22" fill="#EF4444" />
            {/* Pink-gold shimmering river */}
            <rect x="0" y="106" width="360" height="64" fill="#F9A8D4" />
            <path d="M40 126 Q110 118 180 126 T320 126" stroke="#FEF08A" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M70 146 Q150 138 230 146 T340 146" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
          </svg>
        );

      case 'cau-chuyen-bo-dua':
        // Elderly father holding a tied bundle of chopsticks & single chopsticks with gold pouch
        return (
          <svg viewBox="0 0 360 180" className="w-full h-full" role="img" aria-label="Minh họa Câu chuyện bó đũa">
            <rect width="360" height="180" rx="18" fill="#FEF3C7" />
            <rect x="0" y="122" width="360" height="58" fill="#D97706" opacity="0.25" />
            {/* Wooden table */}
            <rect x="30" y="112" width="300" height="16" rx="6" fill="#92400E" />
            <rect x="52" y="128" width="14" height="44" fill="#78350F" />
            <rect x="294" y="128" width="14" height="44" fill="#78350F" />
            {/* Kind elderly father */}
            <circle cx="115" cy="58" r="20" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <path d="M95 54 Q115 32 135 54 Z" fill="#E2E8F0" />
            <circle cx="109" cy="57" r="2" fill="#334155" />
            <circle cx="121" cy="57" r="2" fill="#334155" />
            <path d="M108 66 Q115 72 122 66" stroke="#B45309" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M103 74 Q115 86 127 74 Z" fill="#F8FAFC" />
            <rect x="92" y="78" width="46" height="34" rx="14" fill="#3B82F6" />
            {/* Tied bundle of chopsticks */}
            <g transform="translate(168, 78) rotate(-8)">
              <rect x="0" y="0" width="90" height="6" rx="3" fill="#B45309" />
              <rect x="0" y="6" width="90" height="6" rx="3" fill="#D97706" />
              <rect x="0" y="12" width="90" height="6" rx="3" fill="#92400E" />
              <rect x="0" y="18" width="90" height="6" rx="3" fill="#B45309" />
              {/* Red ribbon tie */}
              <rect x="38" y="-2" width="12" height="28" rx="3" fill="#EF4444" />
            </g>
            {/* Money pouch on table */}
            <ellipse cx="292" cy="96" rx="20" ry="18" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <path d="M282 78 L302 78 L296 86 L288 86 Z" fill="#D97706" />
            <line x1="280" y1="84" x2="304" y2="84" stroke="#EF4444" strokeWidth="3" />
          </svg>
        );

      case 'chim-hai-au':
        // Friendly white seagull perched on a coastal rock greeting two seabirds by ocean waves
        return (
          <svg viewBox="0 0 360 180" className="w-full h-full" role="img" aria-label="Minh họa chim hải âu trên biển">
            <rect width="360" height="180" rx="18" fill="#E0F2FE" />
            <circle cx="308" cy="36" r="20" fill="#FDE047" />
            <ellipse cx="94" cy="34" rx="26" ry="11" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="212" cy="42" rx="22" ry="9" fill="#FFFFFF" opacity="0.85" />
            {/* Ocean */}
            <rect x="0" y="106" width="360" height="74" fill="#38BDF8" />
            <path d="M18 128 Q58 118 98 128 T178 128 T258 128 T342 128" stroke="#E0F2FE" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M36 150 Q80 140 124 150 T212 150 T300 150" stroke="#BAE6FD" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Coastal rock */}
            <path d="M24 180 L48 112 Q115 96 176 118 L194 180 Z" fill="#64748B" />
            <path d="M48 112 Q110 100 166 118 L152 140 L44 136 Z" fill="#94A3B8" />
            {/* Cheerful white seagull */}
            <ellipse cx="144" cy="96" rx="18" ry="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="134" cy="80" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <polygon points="124,80 113,83 124,86" fill="#F97316" />
            <circle cx="131" cy="78" r="2" fill="#1E293B" />
            <path d="M138 92 Q154 88 166 96 L154 104 Z" fill="#94A3B8" />
            <line x1="140" y1="108" x2="138" y2="118" stroke="#F97316" strokeWidth="2.5" />
            <line x1="148" y1="108" x2="150" y2="118" stroke="#F97316" strokeWidth="2.5" />
            {/* Two listening sea birds on left rock */}
            <ellipse cx="78" cy="100" rx="13" ry="9" fill="#0284C7" />
            <circle cx="86" cy="88" r="7" fill="#0284C7" />
            <polygon points="92,88 102,90 92,92" fill="#F59E0B" />
            <ellipse cx="102" cy="104" rx="11" ry="7" fill="#334155" />
            <circle cx="108" cy="94" r="6" fill="#334155" />
          </svg>
        );

      case 'cho-tet-to-he':
        // Split illustration: Left = Tet kumquat & peach blossom market; Right = artisan shaping colorful to he
        return (
          <svg viewBox="0 0 360 180" className="w-full h-full" role="img" aria-label="Minh họa chợ hoa Tết và nặn tò he">
            <rect width="360" height="180" rx="18" fill="#FFF7ED" />
            {/* Left panel: Tet market */}
            <rect x="10" y="12" width="166" height="156" rx="14" fill="#FEF3C7" stroke="#FDBA74" strokeWidth="2" />
            {/* Kumquat tree */}
            <rect x="46" y="122" width="32" height="24" rx="4" fill="#B45309" />
            <circle cx="62" cy="94" r="28" fill="#16A34A" />
            <circle cx="52" cy="86" r="5" fill="#F97316" />
            <circle cx="72" cy="90" r="5" fill="#FB923C" />
            <circle cx="60" cy="104" r="5" fill="#F97316" />
            <circle cx="48" cy="102" r="4.5" fill="#FACC15" />
            {/* Peach blossom branch & lanterns */}
            <path d="M110 146 L124 88 L156 64" stroke="#78350F" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="128" cy="78" r="7" fill="#F472B6" />
            <circle cx="144" cy="68" r="8" fill="#EC4899" />
            <circle cx="152" cy="84" r="7" fill="#F9A8D4" />
            <circle cx="38" cy="34" r="10" fill="#EF4444" />
            <circle cx="70" cy="32" r="9" fill="#EF4444" />
            {/* Right panel: Artisan shaping clay figurines */}
            <rect x="184" y="12" width="166" height="156" rx="14" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
            {/* Artisan */}
            <circle cx="268" cy="58" r="16" fill="#FDE68A" />
            <path d="M252 54 Q268 38 284 54 Z" fill="#CBD5E1" />
            <rect x="248" y="76" width="40" height="32" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Work table with colorful clay balls */}
            <rect x="218" y="108" width="100" height="14" rx="5" fill="#B45309" />
            <circle cx="240" cy="102" r="6" fill="#EF4444" />
            <circle cx="256" cy="102" r="6" fill="#FACC15" />
            <circle cx="272" cy="102" r="6" fill="#22C55E" />
            <circle cx="288" cy="102" r="6" fill="#EC4899" />
            {/* Happy kids watching */}
            <circle cx="210" cy="134" r="12" fill="#FDE68A" />
            <rect x="200" y="146" width="20" height="20" rx="6" fill="#F472B6" />
            <circle cx="324" cy="134" r="12" fill="#FDE68A" />
            <rect x="314" y="146" width="20" height="20" rx="6" fill="#38BDF8" />
          </svg>
        );

      case 'bien-xom-mien':
        // Three numbered landscape scenes for iên / yên fill-in (zero answer words)
        return (
          <svg viewBox="0 0 360 140" className="w-full h-full" role="img" aria-label="Minh họa 3 cảnh thiên nhiên">
            <rect width="360" height="140" rx="18" fill="#F8FAFC" />
            {/* 1. Vast ocean */}
            <rect x="10" y="12" width="108" height="116" rx="12" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="2" />
            <rect x="10" y="64" width="108" height="64" rx="10" fill="#0284C7" />
            <path d="M20 82 Q44 74 68 82 T108 82" stroke="#E0F2FE" strokeWidth="2.5" fill="none" />
            <path d="M24 102 Q52 94 80 102 T108 102" stroke="#BAE6FD" strokeWidth="2" fill="none" />
            <polygon points="56,56 76,56 72,64 60,64" fill="#FFFFFF" />
            <circle cx="26" cy="28" r="10" fill="#0284C7" />
            <text x="26" y="32" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">1</text>

            {/* 2. Peaceful village */}
            <rect x="126" y="12" width="108" height="116" rx="12" fill="#ECFDF5" stroke="#34D399" strokeWidth="2" />
            <rect x="126" y="84" width="108" height="44" rx="10" fill="#86EFAC" />
            {/* Village gate & red roofs */}
            <rect x="158" y="66" width="44" height="36" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <polygon points="152,66 180,46 208,66" fill="#EF4444" />
            <rect x="172" y="80" width="16" height="22" rx="8" fill="#92400E" />
            <circle cx="144" cy="76" r="12" fill="#22C55E" />
            <circle cx="216" cy="78" r="11" fill="#16A34A" />
            <circle cx="142" cy="28" r="10" fill="#059669" />
            <text x="142" y="32" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">2</text>

            {/* 3. Mountain terraced fields */}
            <rect x="242" y="12" width="108" height="116" rx="12" fill="#E0F2FE" stroke="#60A5FA" strokeWidth="2" />
            <path d="M242 92 Q272 48 300 72 Q328 42 350 78 L350 128 L242 128 Z" fill="#22C55E" />
            <path d="M250 100 Q296 86 344 102" stroke="#BBF7D0" strokeWidth="2.5" fill="none" />
            <path d="M250 112 Q296 98 344 114" stroke="#86EFAC" strokeWidth="2.5" fill="none" />
            <path d="M256 122 Q296 112 340 124" stroke="#DCFCE7" strokeWidth="2.5" fill="none" />
            <circle cx="258" cy="28" r="10" fill="#2563EB" />
            <text x="258" y="32" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">3</text>
          </svg>
        );

      case 'ga-me-dan-con':
        // Four numbered frames: mother hen & chicks from dawn to noon
        return (
          <svg viewBox="0 0 360 190" className="w-full h-full" role="img" aria-label="Minh họa 4 tranh gà mẹ và đàn con">
            <rect width="360" height="190" rx="18" fill="#FEFCE8" />
            {/* Frame 1: Sunrise by coop */}
            <rect x="10" y="10" width="166" height="80" rx="12" fill="#E0F2FE" stroke="#FBBF24" strokeWidth="2" />
            <rect x="10" y="60" width="166" height="30" rx="10" fill="#86EFAC" />
            <circle cx="96" cy="28" r="10" fill="#F97316" />
            <rect x="122" y="38" width="40" height="32" fill="#D97706" />
            <polygon points="116,38 142,20 168,38" fill="#92400E" />
            <ellipse cx="92" cy="68" rx="12" ry="8" fill="#B45309" />
            <circle cx="74" cy="74" r="4.5" fill="#FACC15" />
            <circle cx="110" cy="74" r="4.5" fill="#FACC15" />
            <circle cx="24" cy="24" r="9" fill="#EA580C" />
            <text x="24" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">1</text>

            {/* Frame 2: Playing on grass */}
            <rect x="184" y="10" width="166" height="80" rx="12" fill="#ECFDF5" stroke="#34D399" strokeWidth="2" />
            <rect x="184" y="58" width="166" height="32" rx="10" fill="#4ADE80" />
            <ellipse cx="290" cy="64" rx="18" ry="12" fill="#B45309" />
            <circle cx="278" cy="50" r="8" fill="#B45309" />
            <circle cx="292" cy="48" r="5" fill="#FDE047" />
            <circle cx="232" cy="66" r="5.5" fill="#FDE047" />
            <circle cx="252" cy="72" r="5.5" fill="#FACC15" />
            <circle cx="322" cy="72" r="5.5" fill="#FDE047" />
            <circle cx="198" cy="24" r="9" fill="#059669" />
            <text x="198" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">2</text>

            {/* Frame 3: Looking for food */}
            <rect x="10" y="100" width="166" height="80" rx="12" fill="#F0FDF4" stroke="#22C55E" strokeWidth="2" />
            <rect x="10" y="148" width="166" height="32" rx="10" fill="#86EFAC" />
            <ellipse cx="94" cy="148" rx="18" ry="12" fill="#B45309" />
            <circle cx="110" cy="142" r="8" fill="#B45309" />
            <path d="M118 144 Q124 148 128 144" stroke="#16A34A" strokeWidth="3" fill="none" />
            <circle cx="58" cy="160" r="5.5" fill="#FACC15" />
            <circle cx="76" cy="164" r="5.5" fill="#FDE047" />
            <circle cx="136" cy="160" r="5.5" fill="#FACC15" />
            <circle cx="24" cy="114" r="9" fill="#16A34A" />
            <text x="24" y="118" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">3</text>

            {/* Frame 4: Noon rest under giant leaf */}
            <rect x="184" y="100" width="166" height="80" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <path d="M236 122 Q290 96 336 130 Q292 150 236 122 Z" fill="#16A34A" />
            <ellipse cx="268" cy="154" rx="26" ry="15" fill="#B45309" />
            <circle cx="268" cy="134" r="9" fill="#B45309" />
            <circle cx="246" cy="164" r="5.5" fill="#FDE047" />
            <circle cx="260" cy="166" r="5.5" fill="#FACC15" />
            <circle cx="276" cy="166" r="5.5" fill="#FDE047" />
            <circle cx="290" cy="164" r="5.5" fill="#FACC15" />
            <circle cx="198" cy="114" r="9" fill="#D97706" />
            <text x="198" y="118" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">4</text>
          </svg>
        );

      case 'co-va-lua':
        // Bright golden rice field beside green wild grass under warm sun
        return (
          <svg viewBox="0 0 360 180" className="w-full h-full" role="img" aria-label="Minh họa Cỏ và lúa">
            <rect width="360" height="180" rx="18" fill="#E0F2FE" />
            <circle cx="304" cy="36" r="22" fill="#FACC15" />
            <ellipse cx="88" cy="34" rx="28" ry="12" fill="#FFFFFF" opacity="0.9" />
            {/* Left half: wild green grass */}
            <rect x="0" y="114" width="160" height="66" fill="#D6D3D1" />
            <path d="M28 134 Q20 100 34 86 Q34 112 44 134" fill="#22C55E" />
            <path d="M56 138 Q66 96 82 90 Q70 116 74 138" fill="#16A34A" />
            <path d="M98 136 Q90 104 106 94 Q108 118 116 136" fill="#4ADE80" />
            <circle cx="34" cy="96" r="3" fill="#E0F2FE" />
            <circle cx="78" cy="100" r="3" fill="#E0F2FE" />
            {/* Right half: golden ripe rice field */}
            <rect x="160" y="106" width="200" height="74" fill="#FDE047" />
            <rect x="160" y="136" width="200" height="44" fill="#EAB308" />
            {/* Golden drooping rice ears */}
            {[186, 218, 250, 282, 314].map((x) => (
              <g key={x}>
                <path d={`M${x} 148 Q${x - 4} 102 ${x + 12} 84`} stroke="#65A30D" strokeWidth="3" fill="none" />
                <ellipse cx={x + 14} cy="86" rx="8" ry="4" transform={`rotate(25 ${x + 14} 86)`} fill="#F59E0B" />
                <ellipse cx={x + 8} cy="92" rx="7" ry="3.5" transform={`rotate(20 ${x + 8} 92)`} fill="#FACC15" />
              </g>
            ))}
          </svg>
        );

      default:
        return null;
    }
  };

  const scene = renderScene();
  if (!scene) return null;

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border-2 border-[#FBCFE8] bg-[#FFF9FB] shadow-xs ${className}`}
    >
      {scene}
    </div>
  );
};
