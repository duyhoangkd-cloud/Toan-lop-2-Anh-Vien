import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  AngleMeasureWalkthrough,
  ConceptStepsWalkthrough,
  ConvenientAddWalkthrough,
  MakeTenWalkthrough,
  MoreLessWalkthrough,
  PolylineSumWalkthrough,
  RobotMood,
  SumDiffWalkthrough,
  ThreeStepWalkthrough,
  UnitConvertWalkthrough,
  VerticalCalcWalkthrough,
  WalkthroughSpec,
} from '../types';
import { PlanetDemoPreset } from '../engine/walkthroughBuilder';
import { formatVN } from '../engine/questionGenerator';
import { soundEngine, speechReader } from '../utils/sound';
import { RobotMascot } from './RobotMascot';
import { MathVisual } from './MathVisual';

interface RobotDemoModalProps {
  open: boolean;
  spec: WalkthroughSpec | null;
  title?: string;
  presets?: PlanetDemoPreset[];
  activePresetIndex?: number;
  onSelectPreset?: (index: number) => void;
  onClose: () => void;
}

interface StepMeta {
  shortLabel: string;
  narration: string;
  mood: RobotMood;
}

interface VerticalColumnStep {
  placeName: string;
  topDigit: number;
  bottomDigit: number;
  carryIn: number;
  resultDigit: number;
  carryOut: number;
  explanation: string;
}

const PLACE_NAMES = [
  'hàng đơn vị',
  'hàng chục',
  'hàng trăm',
  'hàng nghìn',
  'hàng chục nghìn',
  'hàng trăm nghìn',
  'hàng triệu',
];

function computeVerticalColumns(spec: VerticalCalcWalkthrough): {
  colCount: number;
  topDigits: (number | null)[];
  bottomDigits: (number | null)[];
  resultDigits: number[];
  steps: VerticalColumnStep[];
} {
  const topStr = String(spec.topNum);
  const bottomStr = String(spec.bottomNum);
  const resStr = String(spec.result);
  const colCount = Math.max(topStr.length, bottomStr.length, resStr.length);

  const padDigits = (s: string): (number | null)[] => {
    const arr: (number | null)[] = Array(colCount).fill(null);
    for (let i = 0; i < s.length; i++) {
      arr[colCount - 1 - i] = Number(s[s.length - 1 - i]);
    }
    return arr;
  };

  const topDigits = padDigits(topStr);
  const bottomDigits = padDigits(bottomStr);
  const resultDigits = padDigits(resStr).map((d) => d ?? 0);

  const steps: VerticalColumnStep[] = [];
  let carry = 0;

  for (let offset = 0; offset < colCount; offset++) {
    const idx = colCount - 1 - offset;
    const t = topDigits[idx] ?? 0;
    const b = bottomDigits[idx] ?? 0;
    const placeName = PLACE_NAMES[offset] ?? `cột ${offset + 1}`;

    if (spec.op === '+') {
      const total = t + b + carry;
      const resultDigit = total % 10;
      const nextCarry = Math.floor(total / 10);
      const carryText = carry > 0 ? ` + ${carry} (nhớ)` : '';
      const outText =
        nextCarry > 0
          ? `viết ${resultDigit}, nhớ ${nextCarry}`
          : `viết ${resultDigit}`;
      steps.push({
        placeName,
        topDigit: t,
        bottomDigit: b,
        carryIn: carry,
        resultDigit,
        carryOut: nextCarry,
        explanation: `Cộng ${placeName}: ${t} + ${b}${carryText} = ${total}, ${outText}.`,
      });
      carry = nextCarry;
    } else {
      const subtrahend = b + carry;
      let minuend = t;
      let nextBorrow = 0;
      if (minuend < subtrahend) {
        minuend += 10;
        nextBorrow = 1;
      }
      const resultDigit = minuend - subtrahend;
      const borrowInText = carry > 0 ? ` (trả nhớ ${carry})` : '';
      const explanation =
        nextBorrow > 0
          ? `Trừ ${placeName}: ${t} không trừ được ${subtrahend}${borrowInText}, lấy ${minuend} trừ ${subtrahend} bằng ${resultDigit}, viết ${resultDigit}, nhớ 1.`
          : `Trừ ${placeName}: ${t} trừ ${subtrahend}${borrowInText} bằng ${resultDigit}, viết ${resultDigit}.`;
      steps.push({
        placeName,
        topDigit: t,
        bottomDigit: b,
        carryIn: carry,
        resultDigit,
        carryOut: nextBorrow,
        explanation,
      });
      carry = nextBorrow;
    }
  }

  return { colCount, topDigits, bottomDigits, resultDigits, steps };
}

function buildStepsMeta(spec: WalkthroughSpec): StepMeta[] {
  switch (spec.kind) {
    case 'sum-diff': {
      const unitStr = spec.unit ? ` ${spec.unit}` : '';
      return [
        {
          shortLabel: 'Vẽ sơ đồ',
          mood: 'happy',
          narration: `Bước 1: Melody vẽ 2 đoạn thẳng biểu diễn ${spec.labelSmall} và ${spec.labelBig}, tổng hai số là ${formatVN(spec.sum)}${unitStr}.`,
        },
        {
          shortLabel: 'Bớt phần Hiệu',
          mood: 'thinking',
          narration: `Bước 2: Phần dư ra của ${spec.labelBig} chính là Hiệu (${formatVN(spec.diff)}). Ta cắt bớt phần Hiệu để còn 2 đoạn bằng nhau!`,
        },
        {
          shortLabel: 'Tìm Số bé',
          mood: 'happy',
          narration: `Bước 3: ${spec.labelSmall} = (${formatVN(spec.sum)} − ${formatVN(spec.diff)}) : 2 = ${formatVN(spec.small)}${unitStr}.`,
        },
        {
          shortLabel: 'Tìm Số lớn',
          mood: 'celebrate',
          narration: `Bước 4: ${spec.labelBig} = ${formatVN(spec.small)} + ${formatVN(spec.diff)} = ${formatVN(spec.big)}${unitStr}. Ánh Viên chốt đáp số nhé!`,
        },
      ];
    }
    case 'convenient-add':
      return [
        {
          shortLabel: 'Tìm cặp tròn',
          mood: 'thinking',
          narration: `Bước 1: Ánh Viên tinh mắt nhìn xem! ${formatVN(spec.a)} và ${formatVN(spec.c)} cộng lại vừa tròn ${formatVN(spec.roundSum)} đấy!`,
        },
        {
          shortLabel: 'Đưa vào ngoặc',
          mood: 'happy',
          narration: `Bước 2: Ta đổi chỗ và gom (${formatVN(spec.a)} + ${formatVN(spec.c)}) vào chung một dấu ngoặc.`,
        },
        {
          shortLabel: 'Tính nhẩm nhanh',
          mood: 'celebrate',
          narration:
            'Mình ghép các số tạo thành tròn chục, tròn trăm trước để Ánh Viên nhẩm thật nhanh nhé!',
        },
      ];
    case 'three-step':
      return [
        {
          shortLabel: 'Bước 1',
          mood: 'happy',
          narration: `Bước 1: ${spec.step1Title} → ${spec.step1Expr} = ${spec.step1Result} ${spec.unit}.`,
        },
        {
          shortLabel: 'Bước 2',
          mood: 'thinking',
          narration: `Bước 2: ${spec.step2Title} → ${spec.step2Expr} = ${spec.step2Result} ${spec.unit}.`,
        },
        {
          shortLabel: 'Bước 3',
          mood: 'happy',
          narration: `Bước 3: ${spec.step3Title} → ${spec.step3Expr} = ${spec.step3Result} ${spec.unit}.`,
        },
        {
          shortLabel: 'Đáp số',
          mood: 'celebrate',
          narration: `Xong cả 3 bước rồi Ánh Viên ơi! Đáp số cuối cùng là ${spec.step3Result} ${spec.unit}.`,
        },
      ];
    case 'angle-measure': {
      const ruleText =
        spec.degrees < 90
          ? 'bé hơn góc vuông (90°)'
          : spec.degrees === 90
          ? 'bằng đúng 90°'
          : spec.degrees < 180
          ? 'lớn hơn góc vuông (90°) nhưng bé hơn góc bẹt (180°)'
          : 'bằng đúng 180° (gấp đôi góc vuông)';
      return [
        {
          shortLabel: 'Đặt vạch 0°',
          mood: 'happy',
          narration:
            spec.mode === 'clock'
              ? `Bước 1: Kim phút chỉ đúng số 12. Melody bắt đầu quay kim giờ tới số ${spec.hour ?? 3} nhé!`
              : 'Bước 1: Đặt tâm thước đo góc trùng đỉnh góc, một cạnh nằm đúng vạch 0°.',
        },
        {
          shortLabel: 'Quét mở góc',
          mood: 'thinking',
          narration: `Bước 2: Quan sát tia góc mở dần từ 0° đến đúng ${spec.degrees}° và nhìn màu sắc thay đổi nè!`,
        },
        {
          shortLabel: 'Gọi tên góc',
          mood: 'celebrate',
          narration: `Bước 3: Góc đo được ${spec.degrees}° (${ruleText}) nên đây chính là ${spec.angleName} đó Ánh Viên!`,
        },
      ];
    }
    case 'unit-convert': {
      if (spec.category === 'century' && spec.yearForCentury && spec.centuryNum) {
        return [
          {
            shortLabel: 'Tách số năm',
            mood: 'happy',
            narration: `Bước 1: Ta tách năm ${spec.yearForCentury} thành hai chữ số đầu và hai chữ số cuối.`,
          },
          {
            shortLabel: 'Quy tắc Thế kỉ',
            mood: 'thinking',
            narration: `Bước 2: Vì 2 chữ số cuối khác 00 nên ta lấy hai chữ số đầu cộng thêm 1!`,
          },
          {
            shortLabel: 'Kết quả',
            mood: 'celebrate',
            narration: `Bước 3: Năm ${spec.yearForCentury} thuộc ${spec.finalResult}. Siêu dễ nhớ phải không Ánh Viên!`,
          },
        ];
      }
      return [
        {
          shortLabel: 'Xem bậc đơn vị',
          mood: 'happy',
          narration: `Bước 1: Từ ${spec.fromUnit} đổi sang ${spec.toUnit}, ta nhảy bậc và nhân ${spec.multiplierLabel}.`,
        },
        {
          shortLabel:
            spec.zerosToFly > 0 ? `Thêm ${spec.zerosToFly} số 0` : 'Tính đổi đơn vị',
          mood: 'thinking',
          narration:
            spec.zerosToFly > 0
              ? `Bước 2: Nhìn ${spec.zerosToFly} chữ số 0 bay vào sau số ${formatVN(spec.fromValue)} thành ${formatVN(spec.convertedMain)} ${spec.toUnit}!`
              : `Bước 2: Ta tính ${formatVN(spec.fromValue)} ${spec.multiplierLabel} = ${formatVN(spec.convertedMain)} ${spec.toUnit}.`,
        },
        {
          shortLabel: 'Gộp kết quả',
          mood: 'celebrate',
          narration: spec.extraValue
            ? `Bước 3: Cộng thêm ${formatVN(spec.extraValue)} ${spec.extraUnit ?? spec.toUnit} là ra ngay ${spec.finalResult}!`
            : `Bước 3: Đáp án cuối cùng là ${spec.finalResult}. Quá đỉnh Ánh Viên ơi!`,
        },
      ];
    }
    case 'vertical-calc': {
      const { steps } = computeVerticalColumns(spec);
      return [
        {
          shortLabel: 'Đặt tính thẳng cột',
          mood: 'happy',
          narration:
            'Bước 1: Đặt tính sao cho các chữ số cùng hàng thẳng cột với nhau, rồi tính từ phải sang trái.',
        },
        ...steps.map((st, i) => ({
          shortLabel: `Cột ${i + 1}`,
          mood: 'thinking' as RobotMood,
          narration: st.explanation,
        })),
        {
          shortLabel: 'Kết quả',
          mood: 'celebrate',
          narration: `Hoàn thành! ${formatVN(spec.topNum)} ${spec.op === '+' ? '+' : '−'} ${formatVN(spec.bottomNum)} = ${formatVN(spec.result)}.`,
        },
      ];
    }
    case 'make-ten':
      if (spec.op === '+') {
        return [
          {
            shortLabel: 'Tách số sau',
            mood: 'happy',
            narration: `Bước 1: Để tính ${spec.a} + ${spec.b}, ta tách số ${spec.b} thành ${spec.part1} và ${spec.part2} để gộp với ${spec.a} cho đủ 10!`,
          },
          {
            shortLabel: 'Gộp cho đủ 10',
            mood: 'thinking',
            narration: `Bước 2: Lấy ${spec.a} cộng ${spec.part1} bằng đúng 10 (tròn chục siêu đẹp!).`,
          },
          {
            shortLabel: 'Cộng phần còn lại',
            mood: 'celebrate',
            narration: `Bước 3: Lấy 10 cộng tiếp ${spec.part2} bằng ${spec.result}. Vậy ${spec.a} + ${spec.b} = ${spec.result}!`,
          },
        ];
      }
      return [
        {
          shortLabel: 'Tách thành 10 + đơn vị',
          mood: 'happy',
          narration: `Bước 1: Để tính ${spec.a} − ${spec.b}, Ánh Viên tách ${spec.a} thành 10 và ${spec.part1} nhé!`,
        },
        {
          shortLabel: 'Lấy 10 trừ trước',
          mood: 'thinking',
          narration: `Bước 2: Lấy 10 trừ ${spec.b} bằng ${spec.part2}.`,
        },
        {
          shortLabel: 'Cộng phần đơn vị',
          mood: 'celebrate',
          narration: `Bước 3: Lấy ${spec.part2} cộng thêm ${spec.part1} bằng ${spec.result}. Vậy ${spec.a} − ${spec.b} = ${spec.result}!`,
        },
      ];
    case 'more-less':
      if (spec.mode === 'more') {
        return [
          {
            shortLabel: 'Vẽ thanh đã biết',
            mood: 'happy',
            narration: `Bước 1: Ta biết ${spec.knownLabel} có ${spec.knownValue} ${spec.unit}.`,
          },
          {
            shortLabel: 'Thêm phần nhiều hơn',
            mood: 'thinking',
            narration: `Bước 2: Vì ${spec.targetLabel} có NHIỀU HƠN ${spec.diffValue} ${spec.unit}, ta nối thêm một đoạn ${spec.diffValue} vào!`,
          },
          {
            shortLabel: 'Làm phép cộng',
            mood: 'celebrate',
            narration: `Bước 3: ${spec.knownValue} + ${spec.diffValue} = ${spec.result} (${spec.unit}). Ánh Viên làm giỏi quá!`,
          },
        ];
      }
      if (spec.mode === 'less') {
        return [
          {
            shortLabel: 'Vẽ thanh đã biết',
            mood: 'happy',
            narration: `Bước 1: Ta biết ${spec.knownLabel} có ${spec.knownValue} ${spec.unit}.`,
          },
          {
            shortLabel: 'Bớt phần ít hơn',
            mood: 'thinking',
            narration: `Bước 2: Vì ${spec.targetLabel} có ÍT HƠN ${spec.diffValue} ${spec.unit}, ta bớt đi một đoạn ${spec.diffValue}!`,
          },
          {
            shortLabel: 'Làm phép trừ',
            mood: 'celebrate',
            narration: `Bước 3: ${spec.knownValue} − ${spec.diffValue} = ${spec.result} (${spec.unit}). Chính xác luôn!`,
          },
        ];
      }
      return [
        {
          shortLabel: 'So sánh 2 thanh',
          mood: 'happy',
          narration: `Bước 1: ${spec.knownLabel} có ${spec.knownValue} ${spec.unit}, còn ${spec.targetLabel} có ${spec.diffValue} ${spec.unit}.`,
        },
        {
          shortLabel: 'Nhìn phần hơn nhau',
          mood: 'thinking',
          narration: `Bước 2: Phần nhô ra chính là phần hơn kém nhau giữa hai bên!`,
        },
        {
          shortLabel: 'Lấy số lớn trừ số bé',
          mood: 'celebrate',
          narration: `Bước 3: Ta lấy ${spec.knownValue} − ${spec.diffValue} = ${spec.result} (${spec.unit}). Tuyệt vời Ánh Viên!`,
        },
      ];
    case 'polyline-sum':
      return [
        {
          shortLabel: 'Đếm các đoạn thẳng',
          mood: 'happy',
          narration: `Bước 1: Đường gấp khúc ${spec.name} gồm ${spec.lengths.length} đoạn thẳng nối tiếp nhau.`,
        },
        {
          shortLabel: 'Ghi độ dài từng đoạn',
          mood: 'thinking',
          narration: `Bước 2: Ta đọc lần lượt độ dài các đoạn: ${spec.lengths.map((l) => `${l} ${spec.unit}`).join(', ')}.`,
        },
        {
          shortLabel: 'Cộng tổng độ dài',
          mood: 'celebrate',
          narration: `Bước 3: Cộng tất cả lại: ${spec.lengths.join(' + ')} = ${spec.total} (${spec.unit})!`,
        },
      ];
    case 'concept-steps':
      return spec.steps.map((s, idx) => ({
        shortLabel: `Bước ${idx + 1}`,
        mood:
          idx === spec.steps.length - 1
            ? 'celebrate'
            : idx === 0
            ? 'happy'
            : 'thinking',
        narration: s.narration,
      }));
  }
}

/* =========================================================================
 * 1. TÌM HAI SỐ KHI BIẾT TỔNG VÀ HIỆU
 * ========================================================================= */
const SumDiffStage: React.FC<{ spec: SumDiffWalkthrough; step: number }> = ({
  spec,
  step,
}) => {
  const unitStr = spec.unit ? ` ${spec.unit}` : '';
  const smallW = 148;
  const diffW = 86;
  const bigW = smallW + diffW;
  const barX = 76;

  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 380 144"
        className="w-full max-w-[380px] h-auto mx-auto block"
        aria-label="Sơ đồ đoạn thẳng Tổng và Hiệu"
      >
        {/* Label Small */}
        <text x="10" y="42" fill="#1E2B48" fontSize="12" fontWeight="700">
          {spec.labelSmall}
        </text>
        {/* Label Big */}
        <text x="10" y="96" fill="#1E2B48" fontSize="12" fontWeight="700">
          {spec.labelBig}
        </text>

        {/* Small bar */}
        <g key={`bars-${step === 0 ? 'draw' : 'steady'}`}>
          <rect
            x={barX}
            y="24"
            width={smallW}
            height="28"
            rx="8"
            fill={step >= 2 ? '#CCFBF1' : '#DBEAFE'}
            stroke={step >= 2 ? '#0D9488' : '#3B82F6'}
            strokeWidth="2.4"
            className={step === 0 ? 'animate-bar-grow' : ''}
          />
          {step >= 2 && (
            <text
              x={barX + smallW / 2}
              y="43"
              textAnchor="middle"
              fill="#0F766E"
              fontSize="13"
              fontWeight="800"
              className="animate-pop"
            >
              {formatVN(spec.small)}
            </text>
          )}

          {/* Big bar: equal portion */}
          <rect
            x={barX}
            y="78"
            width={smallW}
            height="28"
            rx="8"
            fill={step >= 2 ? '#CCFBF1' : '#DBEAFE'}
            stroke={step >= 2 ? '#0D9488' : '#3B82F6'}
            strokeWidth="2.4"
            className={step === 0 ? 'animate-bar-grow' : ''}
          />
          {step >= 2 && (
            <text
              x={barX + smallW / 2}
              y="97"
              textAnchor="middle"
              fill="#0F766E"
              fontSize="13"
              fontWeight="800"
            >
              {formatVN(spec.small)}
            </text>
          )}

          {/* Big bar: extra Hiệu segment */}
          <g
            style={{
              transition: 'transform 450ms ease, opacity 450ms ease',
              transform:
                step === 1
                  ? 'translate(10px, 0px)'
                  : step === 2
                  ? 'translate(14px, 0px)'
                  : 'translate(0px, 0px)',
              opacity: step === 2 ? 0.35 : 1,
            }}
          >
            <rect
              x={barX + smallW + 2}
              y="78"
              width={diffW}
              height="28"
              rx="8"
              fill={step >= 1 ? '#FEF3C7' : '#FED7AA'}
              stroke={step === 1 ? '#EA580C' : '#F59E0B'}
              strokeWidth={step === 1 ? '3' : '2.2'}
              strokeDasharray={step === 1 ? '5 3' : undefined}
              className={step === 0 ? 'animate-bar-grow' : step === 1 ? 'animate-pulse' : ''}
            />
            <text
              x={barX + smallW + 2 + diffW / 2}
              y="97"
              textAnchor="middle"
              fill="#B45309"
              fontSize="12"
              fontWeight="800"
            >
              +{formatVN(spec.diff)}
            </text>
          </g>
        </g>

        {/* Step 1: Cut dashed scissor line between smallW and diffW */}
        {step >= 1 && (
          <g>
            <line
              x1={barX + smallW + 1}
              y1="62"
              x2={barX + smallW + 1}
              y2="122"
              stroke="#EA580C"
              strokeWidth="2"
              strokeDasharray="4 4"
              className={step === 1 ? 'animate-stroke-draw' : ''}
            />
            <text
              x={barX + smallW + diffW / 2 + 6}
              y="130"
              textAnchor="middle"
              fill="#C2410C"
              fontSize="11"
              fontWeight="700"
            >
              {step === 1 ? '✂ Cắt bỏ Hiệu' : `Hiệu = ${formatVN(spec.diff)}`}
            </text>
          </g>
        )}

        {/* Right curly brace for Tổng */}
        <path
          d={`M ${barX + bigW + 14} 24 Q ${barX + bigW + 26} 24 ${barX + bigW + 26} 44 L ${barX + bigW + 26} 56 Q ${barX + bigW + 26} 65 ${barX + bigW + 34} 65 Q ${barX + bigW + 26} 65 ${barX + bigW + 26} 74 L ${barX + bigW + 26} 88 Q ${barX + bigW + 26} 106 ${barX + bigW + 14} 106`}
          fill="none"
          stroke="#4F46E5"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={step === 0 ? 'animate-stroke-draw' : ''}
        />
        <text
          x={barX + bigW + 38}
          y="60"
          fill="#4F46E5"
          fontSize="11"
          fontWeight="700"
        >
          Tổng
        </text>
        <text
          x={barX + bigW + 38}
          y="76"
          fill="#1E2B48"
          fontSize="13"
          fontWeight="800"
        >
          {formatVN(spec.sum)}
        </text>
      </svg>

      {/* Progressive Equation Steps */}
      <div className="space-y-2">
        {step >= 2 && (
          <div
            className={`rounded-xl px-3.5 py-2.5 border transition-all animate-slide-up ${
              step === 2
                ? 'bg-[#F0FDFA] border-[#14B8A6] shadow-xs'
                : 'bg-white border-[#D6E4F7]'
            }`}
          >
            <div className="text-xs font-bold text-[#0F766E]">
              Công thức tìm {spec.labelSmall}:
            </div>
            <div className="text-sm sm:text-[15px] font-bold text-[#1E2B48] mt-0.5 flex flex-wrap items-center gap-1.5 tabular-nums">
              <span>
                ({formatVN(spec.sum)} − {formatVN(spec.diff)}) : 2 ={' '}
                {formatVN(spec.sum - spec.diff)} : 2 =
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-[#CCFBF1] text-[#0F766E] font-extrabold">
                {formatVN(spec.small)}
                {unitStr}
              </span>
            </div>
          </div>
        )}

        {step >= 3 && (
          <div className="rounded-xl px-3.5 py-2.5 bg-[#FFFBEB] border-2 border-[#F59E0B] shadow-xs animate-slide-up space-y-1.5">
            <div className="text-xs font-bold text-[#B45309]">
              Công thức tìm {spec.labelBig}:
            </div>
            <div className="text-sm sm:text-[15px] font-bold text-[#1E2B48] tabular-nums">
              {formatVN(spec.small)} + {formatVN(spec.diff)} ={' '}
              <span className="px-2 py-0.5 rounded-lg bg-[#FEF3C7] text-[#B45309] font-extrabold">
                {formatVN(spec.big)}
                {unitStr}
              </span>
            </div>
            <div className="pt-1.5 border-t border-[#FDE68A] text-sm font-extrabold text-[#1E2B48]">
              Đáp số:{' '}
              <span className="text-[#EA580C]">
                {spec.askBig
                  ? `${spec.labelBig}: ${formatVN(spec.big)}${unitStr}`
                  : `${spec.labelSmall}: ${formatVN(spec.small)}${unitStr} · ${spec.labelBig}: ${formatVN(spec.big)}${unitStr}`}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
 * 2. TÍNH BẰNG CÁCH THUẬN TIỆN
 * ========================================================================= */
const ConvenientAddStage: React.FC<{
  spec: ConvenientAddWalkthrough;
  step: number;
}> = ({ spec, step }) => {
  return (
    <div className="space-y-3.5 py-1">
      {/* Step 0: Original expression + glowing matching pair + curved SVG arc */}
      <div className="flex flex-col items-center">
        <div className="w-full max-w-[340px]">
          <svg
            viewBox="0 0 340 54"
            className="w-full h-auto block"
            aria-hidden="true"
          >
            <path
              key={`arc-${step}`}
              d="M 54 48 Q 170 4 286 48"
              fill="none"
              stroke="#0D9488"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="6 4"
              className="animate-stroke-draw"
            />
            <rect
              x="118"
              y="6"
              width="104"
              height="22"
              rx="11"
              fill="#CCFBF1"
              stroke="#14B8A6"
              strokeWidth="1.5"
            />
            <text
              x="170"
              y="21"
              textAnchor="middle"
              fill="#0F766E"
              fontSize="11.5"
              fontWeight="800"
            >
              Ghép tròn {formatVN(spec.roundSum)}!
            </text>
          </svg>

          <div className="flex items-center justify-center gap-2 sm:gap-3 text-lg sm:text-xl font-extrabold tabular-nums">
            <span className="px-3 py-2 rounded-xl bg-[#CCFBF1] border-2 border-[#14B8A6] text-[#0F766E] shadow-xs">
              {formatVN(spec.a)}
            </span>
            <span className="text-[#54688A]">+</span>
            <span className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-[#334B73]">
              {formatVN(spec.b)}
            </span>
            <span className="text-[#54688A]">+</span>
            <span className="px-3 py-2 rounded-xl bg-[#CCFBF1] border-2 border-[#14B8A6] text-[#0F766E] shadow-xs">
              {formatVN(spec.c)}
            </span>
          </div>
        </div>
      </div>

      {/* Step 1: Regrouped into parentheses */}
      {step >= 1 && (
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-base sm:text-lg font-extrabold tabular-nums animate-slide-up">
          <span className="text-[#54688A]">=</span>
          <span className="px-3 py-2 rounded-2xl bg-[#F0FDFA] border-2 border-[#0D9488] text-[#0F766E]">
            ({formatVN(spec.a)} + {formatVN(spec.c)})
          </span>
          <span className="text-[#54688A]">+</span>
          <span className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-[#334B73]">
            {formatVN(spec.b)}
          </span>
        </div>
      )}

      {/* Step 2: Collapsed to round sum + final framed answer */}
      {step >= 2 && (
        <div className="space-y-2.5 animate-slide-up">
          <div className="flex items-center justify-center gap-2 text-base sm:text-lg font-extrabold tabular-nums">
            <span className="text-[#54688A]">=</span>
            <span className="px-3.5 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#B45309] animate-pop">
              {formatVN(spec.roundSum)}
            </span>
            <span className="text-[#54688A]">+</span>
            <span className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-[#1E2B48]">
              {formatVN(spec.b)}
            </span>
          </div>

          <div className="mx-auto max-w-[280px] rounded-2xl bg-[#FFF7ED] border-2 border-[#F97316] px-4 py-2.5 text-center">
            <span className="text-xs font-bold text-[#C2410C] block">
              Kết quả tính nhẩm siêu tốc
            </span>
            <span className="text-2xl font-extrabold text-[#EA580C] tabular-nums">
              = {formatVN(spec.total)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 3. BÀI TOÁN 3 BƯỚC TÍNH (FLOWCHART)
 * ========================================================================= */
const ThreeStepStage: React.FC<{ spec: ThreeStepWalkthrough; step: number }> = ({
  spec,
  step,
}) => {
  const blocks = [
    {
      num: 1,
      title: spec.step1Title,
      expr: spec.step1Expr,
      result: spec.step1Result,
      colorBorder: 'border-[#0D9488]',
      colorBg: 'bg-[#F0FDFA]',
      badgeBg: 'bg-[#0D9488]',
    },
    {
      num: 2,
      title: spec.step2Title,
      expr: spec.step2Expr,
      result: spec.step2Result,
      colorBorder: 'border-[#4F46E5]',
      colorBg: 'bg-[#EEF2FF]',
      badgeBg: 'bg-[#4F46E5]',
    },
    {
      num: 3,
      title: spec.step3Title,
      expr: spec.step3Expr,
      result: spec.step3Result,
      colorBorder: 'border-[#EA580C]',
      colorBg: 'bg-[#FFF7ED]',
      badgeBg: 'bg-[#EA580C]',
    },
  ];

  return (
    <div className="space-y-1.5">
      {blocks.map((blk, i) => {
        const isReached = step >= i;
        const isActive = step === i;
        return (
          <React.Fragment key={blk.num}>
            <div
              className={`rounded-2xl border-2 px-3.5 py-2.5 transition-all duration-300 ${
                isActive
                  ? `${blk.colorBorder} ${blk.colorBg} shadow-sm scale-[1.01]`
                  : isReached
                  ? 'border-[#CBD5E1] bg-white'
                  : 'border-dashed border-[#D6E4F7] bg-white/50 opacity-45'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`w-6 h-6 rounded-full text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                    isReached ? blk.badgeBg : 'bg-[#94A3B8]'
                  }`}
                >
                  {blk.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm font-bold text-[#1E2B48]">
                    {blk.title}
                  </div>
                  {isReached ? (
                    <div className="text-sm sm:text-[15px] font-extrabold text-[#0F766E] mt-0.5 tabular-nums animate-slide-up">
                      {blk.expr} ={' '}
                      <span className="text-[#1E2B48]">
                        {blk.result} {spec.unit}
                      </span>
                    </div>
                  ) : (
                    <div className="text-xs text-[#64748B] mt-0.5">
                      Đang chờ bước trước...
                    </div>
                  )}
                </div>
              </div>
            </div>

            {i < 2 && (
              <div className="flex justify-center py-0.5">
                <svg
                  width="24"
                  height="20"
                  viewBox="0 0 24 20"
                  aria-hidden="true"
                >
                  <path
                    key={`arrow-${i}-${step >= i + 1}`}
                    d="M 12 2 L 12 16 M 7 11 L 12 17 L 17 11"
                    fill="none"
                    stroke={step >= i + 1 ? '#0D9488' : '#CBD5E1'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={step === i + 1 ? 'animate-stroke-draw' : ''}
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}

      {step >= 3 && (
        <div className="mt-2 rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] px-4 py-2.5 text-center animate-pop">
          <span className="text-xs font-bold text-[#B45309] block">
            Đáp số hoàn chỉnh
          </span>
          <span className="text-lg sm:text-xl font-extrabold text-[#1E2B48] tabular-nums">
            {spec.step3Result} {spec.unit}
          </span>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 4. GÓC & ĐO GÓC (PROTRACTOR & CLOCK LIVE SWEEP)
 * ========================================================================= */
function getAngleStyle(deg: number): {
  stroke: string;
  fill: string;
  label: string;
  badgeBg: string;
  badgeText: string;
} {
  if (deg < 90) {
    return {
      stroke: '#10B981',
      fill: 'rgba(16, 185, 129, 0.24)',
      label: 'Góc nhọn (< 90°)',
      badgeBg: 'bg-[#ECFDF5] border-[#34D399]',
      badgeText: 'text-[#047857]',
    };
  }
  if (deg === 90) {
    return {
      stroke: '#F59E0B',
      fill: 'rgba(245, 158, 11, 0.28)',
      label: 'Góc vuông (= 90°)',
      badgeBg: 'bg-[#FFFBEB] border-[#FBBF24]',
      badgeText: 'text-[#B45309]',
    };
  }
  if (deg < 180) {
    return {
      stroke: '#F97316',
      fill: 'rgba(249, 115, 22, 0.24)',
      label: 'Góc tù (> 90°)',
      badgeBg: 'bg-[#FFF7ED] border-[#FB923C]',
      badgeText: 'text-[#C2410C]',
    };
  }
  return {
    stroke: '#7C3AED',
    fill: 'rgba(124, 58, 237, 0.22)',
    label: 'Góc bẹt (= 180°)',
    badgeBg: 'bg-[#F5F3FF] border-[#A78BFA]',
    badgeText: 'text-[#6D28D9]',
  };
}

const AngleMeasureStage: React.FC<{
  spec: AngleMeasureWalkthrough;
  step: number;
}> = ({ spec, step }) => {
  const [liveDeg, setLiveDeg] = useState(0);

  useEffect(() => {
    if (step === 0) {
      setLiveDeg(0);
      return;
    }
    if (step >= 2) {
      setLiveDeg(spec.degrees);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLiveDeg(spec.degrees);
      return;
    }

    let rafId = 0;
    const duration = 1150;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setLiveDeg(Math.round(eased * spec.degrees));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLiveDeg(spec.degrees);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step, spec.degrees]);

  const style = getAngleStyle(liveDeg === 0 && step === 0 ? 1 : liveDeg);

  if (spec.mode === 'clock') {
    const cx = 110;
    const cy = 110;
    const r = 84;
    const sectorR = 48;
    // Minute hand stays at 12 o'clock (-90°), hour hand sweeps clockwise by liveDeg
    const startAngleRad = -Math.PI / 2;
    const sweepDir = (spec.hour ?? 3) > 6 ? -1 : 1;
    const endAngleRad = startAngleRad + (sweepDir * liveDeg * Math.PI) / 180;
    const hourX = cx + 48 * Math.cos(endAngleRad);
    const hourY = cy + 48 * Math.sin(endAngleRad);

    const sx = cx + sectorR * Math.cos(startAngleRad);
    const sy = cy + sectorR * Math.sin(startAngleRad);
    const ex = cx + sectorR * Math.cos(endAngleRad);
    const ey = cy + sectorR * Math.sin(endAngleRad);
    const sweepFlag = sweepDir > 0 ? 1 : 0;
    const largeArc = liveDeg > 180 ? 1 : 0;

    return (
      <div className="flex flex-col items-center space-y-2.5">
        <svg
          viewBox="0 0 220 220"
          className="w-48 sm:w-52 h-auto block"
          aria-label={`Đồng hồ đo góc ${spec.degrees} độ`}
        >
          <circle
            cx={cx}
            cy={cy}
            r={r + 8}
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="5"
          />
          <circle cx={cx} cy={cy} r={r} fill="#F8FBFF" />

          {/* Animated colored angle sector */}
          {liveDeg > 0 && (
            <path
              d={`M ${cx} ${cy} L ${sx} ${sy} A ${sectorR} ${sectorR} 0 ${largeArc} ${sweepFlag} ${ex} ${ey} Z`}
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth="2"
            />
          )}

          {/* Clock numbers */}
          {Array.from({ length: 12 }, (_, i) => {
            const num = i + 1;
            const ang = ((num * 30 - 90) * Math.PI) / 180;
            const tx = cx + 68 * Math.cos(ang);
            const ty = cy + 68 * Math.sin(ang) + 4;
            return (
              <text
                key={num}
                x={tx}
                y={ty}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#334B73"
              >
                {num}
              </text>
            );
          })}

          {/* Minute hand fixed at 12 */}
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy - 62}
            stroke="#1E2B48"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Sweeping Hour hand */}
          <line
            x1={cx}
            y1={cy}
            x2={hourX}
            y2={hourY}
            stroke={style.stroke}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r="5.5" fill="#1E2B48" />
        </svg>

        <div
          className={`px-4 py-2 rounded-xl border text-sm font-extrabold tabular-nums transition-colors ${style.badgeBg} ${style.badgeText}`}
        >
          {liveDeg}° · {step === 0 ? 'Vạch xuất phát 0°' : style.label}
        </div>
      </div>
    );
  }

  // Protractor mode
  const cx = 170;
  const cy = 152;
  const protractorR = 122;
  const rayLen = 114;
  const sectorR = 76;
  const rad = (liveDeg * Math.PI) / 180;
  const ray2X = cx + rayLen * Math.cos(-rad);
  const ray2Y = cy + rayLen * Math.sin(-rad);
  const secX = cx + sectorR * Math.cos(-rad);
  const secY = cy + sectorR * Math.sin(-rad);

  return (
    <div className="flex flex-col items-center space-y-2.5">
      <svg
        viewBox="0 0 340 182"
        className="w-full max-w-[340px] h-auto block"
        aria-label={`Thước đo góc ${spec.degrees} độ`}
      >
        {/* Protractor semi-circle */}
        <path
          d={`M ${cx - protractorR} ${cy} A ${protractorR} ${protractorR} 0 0 1 ${cx + protractorR} ${cy} Z`}
          fill="#FFFFFF"
          stroke="#94A3B8"
          strokeWidth="2"
        />
        <path
          d={`M ${cx - 42} ${cy} A 42 42 0 0 1 ${cx + 42} ${cy}`}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1.4"
        />

        {/* Degree ticks every 10° */}
        {Array.from({ length: 19 }, (_, idx) => {
          const d = idx * 10;
          const a = (-d * Math.PI) / 180;
          const isMajor = d % 30 === 0;
          const innerR = isMajor ? protractorR - 13 : protractorR - 7;
          const x1 = cx + innerR * Math.cos(a);
          const y1 = cy + innerR * Math.sin(a);
          const x2 = cx + protractorR * Math.cos(a);
          const y2 = cy + protractorR * Math.sin(a);
          const lx = cx + (protractorR - 23) * Math.cos(a);
          const ly = cy + (protractorR - 23) * Math.sin(a) + 3.5;

          return (
            <g key={d}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={d === 90 ? '#F59E0B' : isMajor ? '#475569' : '#CBD5E1'}
                strokeWidth={d === 90 ? '2.2' : isMajor ? '1.6' : '1'}
              />
              {isMajor && (
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={d === 90 ? '800' : '600'}
                  fill={d === 90 ? '#B45309' : '#475569'}
                >
                  {d}°
                </text>
              )}
            </g>
          );
        })}

        {/* Animated Sector Fill */}
        {liveDeg > 0 && (
          <path
            d={`M ${cx} ${cy} L ${cx + sectorR} ${cy} A ${sectorR} ${sectorR} 0 0 0 ${secX} ${secY} Z`}
            fill={style.fill}
            stroke={style.stroke}
            strokeWidth="2"
          />
        )}

        {/* Right angle little square mark when exactly 90° */}
        {liveDeg === 90 && (
          <path
            d={`M ${cx + 18} ${cy} L ${cx + 18} ${cy - 18} L ${cx} ${cy - 18}`}
            fill="none"
            stroke="#D97706"
            strokeWidth="2.5"
          />
        )}

        {/* Base ray at 0° */}
        <line
          x1={cx}
          y1={cy}
          x2={cx + rayLen}
          y2={cy}
          stroke="#1E2B48"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Sweeping Ray */}
        <line
          x1={cx}
          y1={cy}
          x2={ray2X}
          y2={ray2Y}
          stroke={style.stroke}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Vertex Dot */}
        <circle cx={cx} cy={cy} r="5.5" fill="#1E2B48" />
        <text
          x={cx}
          y={cy + 18}
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#1E2B48"
        >
          Đỉnh O
        </text>
      </svg>

      {/* Live readout & color legend */}
      <div className="flex flex-col items-center gap-2 w-full">
        <div
          className={`px-4 py-1.5 rounded-xl border text-sm sm:text-base font-extrabold tabular-nums transition-colors ${style.badgeBg} ${style.badgeText}`}
        >
          Số đo: {liveDeg}° {step >= 1 ? `· ${style.label}` : '· Vạch 0°'}
        </div>

        <div className="flex flex-wrap justify-center gap-2 text-[11px] font-bold">
          <span className="text-[#047857]">● Nhọn &lt; 90°</span>
          <span className="text-[#B45309]">● Vuông = 90°</span>
          <span className="text-[#C2410C]">● Tù &gt; 90°</span>
          <span className="text-[#6D28D9]">● Bẹt = 180°</span>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
 * 5. ĐỔI ĐƠN VỊ ĐO ĐẠI LƯỢNG (LADDER + FLYING ZEROS)
 * ========================================================================= */
const UnitConvertStage: React.FC<{
  spec: UnitConvertWalkthrough;
  step: number;
}> = ({ spec, step }) => {
  if (spec.category === 'century' && spec.yearForCentury && spec.centuryNum) {
    const yearStr = String(spec.yearForCentury).padStart(4, '0');
    const firstTwo = yearStr.slice(0, 2);
    const lastTwo = yearStr.slice(2);
    const needPlusOne = lastTwo !== '00';

    return (
      <div className="space-y-3 py-1 text-center">
        <div className="flex items-center justify-center gap-2 text-2xl sm:text-3xl font-extrabold tabular-nums">
          <span className="px-3.5 py-2 rounded-2xl bg-[#CCFBF1] border-2 border-[#0D9488] text-[#0F766E]">
            {firstTwo}
          </span>
          <span className="px-3.5 py-2 rounded-2xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#B45309]">
            {lastTwo}
          </span>
        </div>
        <div className="text-xs font-bold text-[#54688A]">
          2 chữ số đầu ({firstTwo}) · 2 chữ số cuối ({lastTwo})
        </div>

        {step >= 1 && (
          <div className="rounded-xl bg-white border border-[#D6E4F7] px-4 py-2.5 text-sm sm:text-base font-bold text-[#1E2B48] animate-slide-up">
            {needPlusOne ? (
              <>
                Vì <strong>{lastTwo} &gt; 00</strong> nên ta tính:{' '}
                <span className="text-[#0D9488] font-extrabold">
                  {Number(firstTwo)} + 1 = {spec.centuryNum}
                </span>
              </>
            ) : (
              <>
                Vì 2 số cuối là <strong>00</strong> nên giữ nguyên:{' '}
                <span className="text-[#0D9488] font-extrabold">
                  {spec.centuryNum}
                </span>
              </>
            )}
          </div>
        )}

        {step >= 2 && (
          <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] px-4 py-2.5 animate-pop">
            <span className="text-xs font-bold text-[#B45309] block">
              Kết quả chính xác
            </span>
            <span className="text-xl font-extrabold text-[#1E2B48]">
              Năm {spec.yearForCentury} thuộc {spec.finalResult}
            </span>
          </div>
        )}
      </div>
    );
  }

  const fromIdx = spec.ladder.indexOf(spec.fromUnit);
  const toIdx = spec.ladder.indexOf(spec.toUnit);
  const cellW = 76;
  const totalW = Math.max(240, spec.ladder.length * cellW + 16);
  const startX = (fromIdx >= 0 ? fromIdx : 0) * cellW + 8 + cellW / 2;
  const endX = (toIdx >= 0 ? toIdx : spec.ladder.length - 1) * cellW + 8 + cellW / 2;
  const midX = (startX + endX) / 2;

  return (
    <div className="space-y-3">
      {/* Visual Unit Ladder */}
      <svg
        viewBox={`0 0 ${totalW} 96`}
        className="w-full max-w-[340px] h-auto mx-auto block"
        aria-label="Bảng bậc đơn vị đo"
      >
        {/* Curved jump arrow */}
        <path
          key={`jump-${step}`}
          d={`M ${startX} 44 Q ${midX} 6 ${endX} 44`}
          fill="none"
          stroke="#EA580C"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="animate-stroke-draw"
        />
        <polygon
          points={`${endX},46 ${endX - 5},37 ${endX + 5},37`}
          fill="#EA580C"
        />
        <rect
          x={Math.max(8, midX - 78)}
          y="4"
          width="156"
          height="20"
          rx="10"
          fill="#FFF7ED"
          stroke="#FDBA74"
          strokeWidth="1.4"
        />
        <text
          x={midX}
          y="17.5"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fill="#C2410C"
        >
          {spec.multiplierLabel}
        </text>

        {/* Unit cells */}
        {spec.ladder.map((u, idx) => {
          const x = idx * cellW + 8;
          const isFrom = idx === fromIdx;
          const isTo = idx === toIdx;
          const isBetween =
            fromIdx >= 0 && toIdx >= 0 && idx > fromIdx && idx < toIdx;
          return (
            <g key={u}>
              <rect
                x={x + 4}
                y="50"
                width={cellW - 8}
                height="36"
                rx="10"
                fill={
                  isFrom
                    ? '#CCFBF1'
                    : isTo
                    ? '#FEF3C7'
                    : isBetween
                    ? '#EFF6FF'
                    : '#FFFFFF'
                }
                stroke={
                  isFrom
                    ? '#0D9488'
                    : isTo
                    ? '#F59E0B'
                    : isBetween
                    ? '#93C5FD'
                    : '#CBD5E1'
                }
                strokeWidth={isFrom || isTo ? '2.4' : '1.4'}
              />
              <text
                x={x + cellW / 2}
                y="73"
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill={isFrom ? '#0F766E' : isTo ? '#B45309' : '#334B73'}
              >
                {u}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Step 1+: Flying Zeros OR × 60 calculation */}
      {step >= 1 && (
        <div className="rounded-2xl bg-white border border-[#D6E4F7] p-3.5 text-center space-y-1.5 animate-slide-up">
          <div className="text-xs font-bold text-[#54688A]">
            Đổi {formatVN(spec.fromValue)} {spec.fromUnit} sang {spec.toUnit}:
          </div>

          {spec.zerosToFly > 0 ? (
            <div className="flex items-center justify-center flex-wrap gap-1.5 text-xl sm:text-2xl font-extrabold tabular-nums">
              <span className="px-3 py-1.5 rounded-xl bg-[#CCFBF1] text-[#0F766E] border border-[#14B8A6]">
                {spec.fromValue}
              </span>
              {Array.from({ length: spec.zerosToFly }, (_, zIdx) => (
                <span
                  key={zIdx}
                  style={{ animationDelay: `${zIdx * 180}ms` }}
                  className="px-2.5 py-1.5 rounded-xl bg-[#FEF3C7] text-[#D97706] border-2 border-[#F59E0B] animate-zero-fly"
                >
                  0
                </span>
              ))}
              <span className="text-base sm:text-lg text-[#1E2B48] ml-1">
                {spec.toUnit}
              </span>
            </div>
          ) : (
            <div className="text-lg sm:text-xl font-extrabold text-[#0F766E] tabular-nums">
              {formatVN(spec.fromValue)} {spec.multiplierLabel} ={' '}
              {formatVN(spec.convertedMain)} {spec.toUnit}
            </div>
          )}
        </div>
      )}

      {/* Step 2: Add extra value + final box */}
      {step >= 2 && (
        <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] px-4 py-2.5 text-center animate-pop space-y-1">
          {spec.extraValue && spec.extraValue > 0 ? (
            <div className="text-sm font-bold text-[#92400E] tabular-nums">
              {formatVN(spec.convertedMain)} + {formatVN(spec.extraValue)} ={' '}
              <span className="text-lg font-extrabold text-[#1E2B48]">
                {spec.finalResult}
              </span>
            </div>
          ) : (
            <div className="text-lg font-extrabold text-[#1E2B48] tabular-nums">
              Đáp án: {spec.finalResult}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 6. ĐẶT TÍNH CỘT DỌC (PHẢI SANG TRÁI)
 * ========================================================================= */
const VerticalCalcStage: React.FC<{
  spec: VerticalCalcWalkthrough;
  step: number;
}> = ({ spec, step }) => {
  const { colCount, topDigits, bottomDigits, resultDigits, steps } = useMemo(
    () => computeVerticalColumns(spec),
    [spec]
  );

  // step 0: setup, step 1..colCount: column offset (step - 1) from right, step colCount+1: finished
  const activeOffset = step >= 1 && step <= colCount ? step - 1 : -1;
  const activeColIdx = activeOffset >= 0 ? colCount - 1 - activeOffset : -1;
  const revealedFromIdx =
    step === 0 ? colCount : step > colCount ? 0 : colCount - step;

  const currentColStep = activeOffset >= 0 ? steps[activeOffset] : null;

  return (
    <div className="space-y-3 flex flex-col items-center">
      <div className="bg-white border border-[#D6E4F7] rounded-2xl px-4 py-3.5 shadow-xs">
        <div className="flex flex-col items-end font-extrabold tabular-nums">
          {/* Carry / Borrow indicator row */}
          <div className="flex items-center gap-1 h-6 mb-0.5">
            <span className="w-6" />
            {Array.from({ length: colCount }, (_, cIdx) => {
              const offsetFromRight = colCount - 1 - cIdx;
              const prevStep =
                offsetFromRight > 0 ? steps[offsetFromRight - 1] : null;
              const showCarry =
                prevStep &&
                prevStep.carryOut > 0 &&
                step >= offsetFromRight &&
                step <= colCount;
              return (
                <span
                  key={cIdx}
                  className="w-8 sm:w-9 text-center text-[11px] font-bold text-[#EA580C]"
                >
                  {showCarry ? `+${prevStep.carryOut}` : ''}
                </span>
              );
            })}
          </div>

          {/* Top number row */}
          <div className="flex items-center gap-1">
            <span className="w-6" />
            {topDigits.map((d, cIdx) => (
              <span
                key={cIdx}
                className={`w-8 sm:w-9 h-9 rounded-lg flex items-center justify-center text-xl sm:text-2xl transition-colors ${
                  cIdx === activeColIdx
                    ? 'bg-[#CCFBF1] text-[#0F766E] ring-2 ring-[#14B8A6]'
                    : 'text-[#1E2B48]'
                }`}
              >
                {d ?? ''}
              </span>
            ))}
          </div>

          {/* Bottom number row with operator */}
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-6 text-center text-xl font-extrabold text-[#EA580C]">
              {spec.op === '+' ? '+' : '−'}
            </span>
            {bottomDigits.map((d, cIdx) => (
              <span
                key={cIdx}
                className={`w-8 sm:w-9 h-9 rounded-lg flex items-center justify-center text-xl sm:text-2xl transition-colors ${
                  cIdx === activeColIdx
                    ? 'bg-[#CCFBF1] text-[#0F766E] ring-2 ring-[#14B8A6]'
                    : 'text-[#1E2B48]'
                }`}
              >
                {d ?? ''}
              </span>
            ))}
          </div>

          {/* Divider line */}
          <div className="w-full h-0.5 bg-[#1E2B48] my-1.5 rounded-full" />

          {/* Result digits row */}
          <div className="flex items-center gap-1">
            <span className="w-6" />
            {resultDigits.map((d, cIdx) => {
              const isVisible = cIdx >= revealedFromIdx;
              const isJustRevealed = cIdx === activeColIdx;
              return (
                <span
                  key={cIdx}
                  className={`w-8 sm:w-9 h-9 rounded-lg flex items-center justify-center text-xl sm:text-2xl transition-all ${
                    step > colCount
                      ? 'bg-[#FEF3C7] text-[#B45309]'
                      : isJustRevealed
                      ? 'bg-[#FFF7ED] text-[#EA580C] ring-2 ring-[#F97316] animate-pop'
                      : isVisible
                      ? 'text-[#0F766E]'
                      : 'text-transparent'
                  }`}
                >
                  {d}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active column explanation pill */}
      {currentColStep && (
        <div className="w-full rounded-xl bg-[#F0FDFA] border border-[#99F6E4] px-3.5 py-2 text-center text-xs sm:text-sm font-bold text-[#0F766E] animate-slide-up">
          {currentColStep.explanation}
        </div>
      )}

      {step > colCount && (
        <div className="rounded-xl bg-[#FFFBEB] border-2 border-[#F59E0B] px-4 py-2 text-center text-base font-extrabold text-[#1E2B48] animate-pop tabular-nums">
          Kết quả: {formatVN(spec.result)}
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 7. GRADE 2: TÁCH SỐ QUA 10 (PHẠM VI 20 — Bài 7–11)
 * ========================================================================= */
const MakeTenStage: React.FC<{ spec: MakeTenWalkthrough; step: number }> = ({
  spec,
  step,
}) => {
  const isAdd = spec.op === '+';
  return (
    <div className="space-y-3.5">
      <div className="bg-white border border-[#D6E4F7] rounded-2xl p-4 text-center space-y-3">
        <div className="text-2xl sm:text-3xl font-extrabold text-[#1E2B48] tabular-nums">
          {spec.a} {isAdd ? '+' : '−'} {spec.b} ={' '}
          <span className={step >= 2 ? 'text-[#EA580C] animate-pop inline-block' : 'text-[#94A3B8]'}>
            {step >= 2 ? spec.result : '?'}
          </span>
        </div>

        {/* Visual split diagram */}
        <div className="flex flex-col items-center gap-2 pt-1">
          {isAdd ? (
            <>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] px-3.5 py-1.5 rounded-xl animate-pop">
                Tách {spec.b} = <strong className="text-[#EA580C]">{spec.part1}</strong> +{' '}
                <strong className="text-[#2563EB]">{spec.part2}</strong>
              </div>
              {step >= 1 && (
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#1E2B48] bg-[#FEF3C7] border border-[#FCD34D] px-4 py-2 rounded-xl animate-slide-up tabular-nums">
                  <span>
                    {spec.a} + <span className="text-[#EA580C]">{spec.part1}</span> ={' '}
                    <span className="text-[#0D9488]">10</span>
                  </span>
                </div>
              )}
              {step >= 2 && (
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#1E2B48] bg-[#ECFDF5] border-2 border-[#10B981] px-4 py-2 rounded-xl animate-pop tabular-nums">
                  <span>
                    10 + <span className="text-[#2563EB]">{spec.part2}</span> ={' '}
                    <span className="text-[#EA580C]">{spec.result}</span>
                  </span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] px-3.5 py-1.5 rounded-xl animate-pop">
                Tách {spec.a} = <strong className="text-[#0D9488]">10</strong> +{' '}
                <strong className="text-[#2563EB]">{spec.part1}</strong>
              </div>
              {step >= 1 && (
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#1E2B48] bg-[#FEF3C7] border border-[#FCD34D] px-4 py-2 rounded-xl animate-slide-up tabular-nums">
                  <span>
                    10 − {spec.b} = <span className="text-[#EA580C]">{spec.part2}</span>
                  </span>
                </div>
              )}
              {step >= 2 && (
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#1E2B48] bg-[#ECFDF5] border-2 border-[#10B981] px-4 py-2 rounded-xl animate-pop tabular-nums">
                  <span>
                    {spec.part2} + <span className="text-[#2563EB]">{spec.part1}</span> ={' '}
                    <span className="text-[#EA580C]">{spec.result}</span>
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
 * 8. GRADE 2: BÀI TOÁN NHIỀU HƠN, ÍT HƠN, HƠN KÉM NHAU (Bài 4 & Bài 13)
 * ========================================================================= */
const MoreLessStage: React.FC<{ spec: MoreLessWalkthrough; step: number }> = ({
  spec,
  step,
}) => {
  const maxVal = Math.max(spec.knownValue, spec.result, spec.diffValue, 1);
  const scaleW = (v: number) => Math.max(46, Math.round((v / maxVal) * 210));
  const bar1W = scaleW(spec.knownValue);
  const bar2W =
    spec.mode === 'diff'
      ? scaleW(spec.diffValue)
      : scaleW(spec.result);

  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 360 124"
        className="w-full max-w-[360px] h-auto mx-auto block"
        aria-label="Sơ đồ nhiều hơn ít hơn"
      >
        <text x="10" y="38" fill="#1E2B48" fontSize="12" fontWeight="700">
          {spec.knownLabel}
        </text>
        <rect
          x="96"
          y="20"
          width={bar1W}
          height="28"
          rx="8"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="2.4"
        />
        <text
          x={96 + bar1W / 2}
          y="39"
          textAnchor="middle"
          fill="#1E40AF"
          fontSize="13"
          fontWeight="800"
        >
          {spec.knownValue} {spec.unit}
        </text>

        <text x="10" y="88" fill="#1E2B48" fontSize="12" fontWeight="700">
          {spec.targetLabel}
        </text>
        {step >= 1 && (
          <g className="animate-pop">
            <rect
              x="96"
              y="70"
              width={bar2W}
              height="28"
              rx="8"
              fill={step >= 2 ? '#CCFBF1' : '#FEF3C7'}
              stroke={step >= 2 ? '#0D9488' : '#F59E0B'}
              strokeWidth="2.4"
            />
            <text
              x={96 + bar2W / 2}
              y="89"
              textAnchor="middle"
              fill={step >= 2 ? '#0F766E' : '#B45309'}
              fontSize="13"
              fontWeight="800"
            >
              {spec.mode === 'diff'
                ? `${spec.diffValue} ${spec.unit}`
                : step >= 2
                ? `${spec.result} ${spec.unit}`
                : '?'}
            </text>
          </g>
        )}
      </svg>

      {step >= 2 && (
        <div className="rounded-xl bg-[#FFFBEB] border-2 border-[#F59E0B] px-4 py-2 text-center text-sm sm:text-base font-extrabold text-[#1E2B48] animate-pop tabular-nums">
          {spec.mode === 'more'
            ? `${spec.knownValue} + ${spec.diffValue} = ${spec.result} (${spec.unit})`
            : `${spec.knownValue} − ${spec.diffValue} = ${spec.result} (${spec.unit})`}
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 9. GRADE 2: TÍNH ĐỘ DÀI ĐƯỜNG GẤP KHÚC (Bài 26 & Bài 28)
 * ========================================================================= */
const PolylineSumStage: React.FC<{ spec: PolylineSumWalkthrough; step: number }> = ({
  spec,
  step,
}) => {
  return (
    <div className="space-y-3">
      <MathVisual
        visual={{
          kind: 'polyline',
          labels: spec.labels,
          lengths: spec.lengths,
          unit: spec.unit,
        }}
      />

      {step >= 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 animate-slide-up">
          {spec.lengths.map((len, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#D6E4F7] text-xs sm:text-sm font-extrabold text-[#1E2B48] tabular-nums"
            >
              {spec.labels[idx]}
              {spec.labels[idx + 1]} = {len} {spec.unit}
            </span>
          ))}
        </div>
      )}

      {step >= 2 && (
        <div className="rounded-xl bg-[#ECFDF5] border-2 border-[#10B981] px-4 py-2 text-center text-sm sm:text-base font-extrabold text-[#065F46] animate-pop tabular-nums">
          Độ dài {spec.name} = {spec.lengths.join(' + ')} = {spec.total} ({spec.unit})
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 10. CONCEPT / GEOMETRY / GENERAL STEPS
 * ========================================================================= */
const ConceptStepsStage: React.FC<{
  spec: ConceptStepsWalkthrough;
  step: number;
}> = ({ spec, step }) => {
  return (
    <div className="space-y-3">
      {spec.visual && (
        <div className="flex justify-center">
          <MathVisual visual={spec.visual} />
        </div>
      )}
      <div className="space-y-2">
        {spec.steps.map((item, i) => {
          const isReached = step >= i;
          const isActive = step === i;
          return (
            <div
              key={i}
              className={`rounded-2xl border-2 px-3.5 py-2.5 transition-all duration-300 ${
                isActive
                  ? 'border-[#0D9488] bg-[#F0FDFA] shadow-xs animate-slide-up'
                  : isReached
                  ? 'border-[#D6E4F7] bg-white'
                  : 'border-dashed border-[#D6E4F7] bg-white/45 opacity-40'
              }`}
            >
              <div className="text-xs font-bold text-[#0F766E]">
                {item.heading}
              </div>
              {isReached && (
                <div className="text-sm sm:text-[15px] font-extrabold text-[#1E2B48] mt-1 leading-relaxed">
                  {item.formula}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
 * MAIN MINI VIDEO PLAYER MODAL
 * ========================================================================= */
export const RobotDemoModal: React.FC<RobotDemoModalProps> = ({
  open,
  spec,
  title,
  presets,
  activePresetIndex = 0,
  onSelectPreset,
  onClose,
}) => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const speechId = `demo-${spec?.kind ?? 'none'}-${step}`;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechSupported = speechReader.isSupported();

  const stepsMeta = useMemo(() => (spec ? buildStepsMeta(spec) : []), [spec]);
  const totalSteps = stepsMeta.length;

  // Reset when modal opens or spec switches
  useEffect(() => {
    if (open && spec) {
      setStep(0);
      setIsPlaying(true);
    } else {
      speechReader.stop();
    }
  }, [open, spec]);

  // Keep speech state synced and stop previous step narration cleanly
  useEffect(() => {
    setIsSpeaking(speechReader.getActiveId() === speechId);
    const unsub = speechReader.subscribe((activeId) => {
      setIsSpeaking(activeId === speechId);
    });
    return () => {
      unsub();
      if (speechReader.getActiveId() === speechId) {
        speechReader.stop();
      }
    };
  }, [speechId]);

  // Auto-advance timer when playing (pauses gently while reading aloud)
  useEffect(() => {
    if (!open || !isPlaying || totalSteps <= 1) return;
    if (step >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setStep((prev) => {
        const next = Math.min(totalSteps - 1, prev + 1);
        soundEngine.playStep();
        if (next === totalSteps - 1) {
          setIsPlaying(false);
        }
        return next;
      });
    }, 3400);

    return () => window.clearTimeout(timer);
  }, [open, isPlaying, step, totalSteps]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        speechReader.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !spec || totalSteps === 0) return null;

  const safeStep = Math.min(step, totalSteps - 1);
  const currentMeta = stepsMeta[safeStep];
  const isAtEnd = safeStep >= totalSteps - 1;

  const handleCloseModal = () => {
    speechReader.stop();
    soundEngine.playClick();
    onClose();
  };

  const handleTogglePlay = () => {
    soundEngine.playClick();
    if (isPlaying) {
      setIsPlaying(false);
    } else if (isAtEnd) {
      speechReader.stop();
      soundEngine.playStep();
      setStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    if (safeStep <= 0) return;
    speechReader.stop();
    soundEngine.playStep();
    setIsPlaying(false);
    setStep((s) => Math.max(0, s - 1));
  };

  const handleNext = () => {
    if (safeStep >= totalSteps - 1) return;
    speechReader.stop();
    soundEngine.playStep();
    setIsPlaying(false);
    setStep((s) => Math.min(totalSteps - 1, s + 1));
  };

  const handleSpeakNarration = () => {
    // Pause auto-advance when Bút Chì taps to listen carefully
    if (!isSpeaking) {
      setIsPlaying(false);
    }
    speechReader.toggleSpeak(speechId, currentMeta.narration);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B2335]/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Melody giải mẫu từng bước"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleCloseModal();
        }
      }}
    >
      <div className="w-full max-w-xl max-h-[92dvh] bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-pop">
        {/* Top Title Header */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-[#FFE4EE]/60 border-b border-[#F9C6D9] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#F3E8FF] text-[#7E22CE] flex items-center justify-center shrink-0">
              <Film className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-[#3B2335] truncate">
                Melody giúp con giải bài này nhé!
              </h3>
              <p className="text-xs text-[#6E4E66] truncate">
                {title ?? currentMeta.shortLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Đóng khung giải mẫu"
            className="min-w-[44px] min-h-[44px] rounded-xl text-[#6E4E66] hover:text-[#3B2335] hover:bg-[#FFE4EE] flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Optional Multi-Preset Switcher (used in Flashcards) */}
        {presets && presets.length > 1 && onSelectPreset && (
          <div className="px-4 py-2 bg-[#FFF9FB] border-b border-[#FFE4EE] flex items-center gap-2 overflow-x-auto shrink-0">
            {presets.map((p, i) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onSelectPreset(i);
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                  i === activePresetIndex
                    ? 'bg-[#E11D74] text-white'
                    : 'bg-[#FFE4EE]/70 text-[#4A2545] hover:bg-[#FFE4EE]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        {/* Scrollable Animation Stage + Melody Explanation */}
        <div className="flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 space-y-3.5">
          {/* Interactive Animation Stage */}
          <div className="bg-white border border-[#F9C6D9] rounded-2xl p-3 sm:p-4 overflow-hidden">
            {spec.kind === 'sum-diff' && (
              <SumDiffStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'convenient-add' && (
              <ConvenientAddStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'three-step' && (
              <ThreeStepStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'angle-measure' && (
              <AngleMeasureStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'unit-convert' && (
              <UnitConvertStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'vertical-calc' && (
              <VerticalCalcStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'make-ten' && (
              <MakeTenStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'more-less' && (
              <MoreLessStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'polyline-sum' && (
              <PolylineSumStage spec={spec} step={safeStep} />
            )}
            {spec.kind === 'concept-steps' && (
              <ConceptStepsStage spec={spec} step={safeStep} />
            )}
          </div>

          {/* Synchronized Robot Narration + Vietnamese Read-Aloud Speaker */}
          <div className="flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <RobotMascot
                mood={currentMeta.mood}
                message={currentMeta.narration}
                size="sm"
              />
            </div>
            {speechSupported && (
              <button
                type="button"
                onClick={handleSpeakNarration}
                aria-label={
                  isSpeaking
                    ? 'Dừng đọc lời giải thích'
                    : 'Nghe Melody đọc lời giải thích tiếng Việt'
                }
                title={isSpeaking ? 'Dừng đọc' : 'Nghe đọc lời giải thích'}
                className={`min-w-[42px] min-h-[42px] rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                  isSpeaking
                    ? 'bg-[#FFE4EE] border-[#FF85B3] text-[#BE185D]'
                    : 'bg-white border-[#F9C6D9] text-[#4A2545] hover:bg-[#FFE4EE] hover:text-[#BE185D]'
                }`}
              >
                {isSpeaking ? (
                  <Square className="w-4 h-4 fill-current" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Sticky Mini Video Player Controls */}
        <div className="px-4 py-3 sm:px-5 bg-[#FFE4EE]/45 border-t border-[#F9C6D9] space-y-2.5 shrink-0">
          {/* Segmented Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#6E4E66] tabular-nums">
              <span>
                Bước {safeStep + 1} / {totalSteps}:{' '}
                <strong className="text-[#3B2335]">{currentMeta.shortLabel}</strong>
              </span>
              <span className={isPlaying ? 'text-[#E11D74]' : 'text-[#6E4E66]'}>
                {isPlaying ? 'Đang phát...' : isAtEnd ? 'Đã xong' : 'Tạm dừng'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {stepsMeta.map((m, i) => (
                <button
                  key={`${m.shortLabel}-${i}`}
                  type="button"
                  onClick={() => {
                    speechReader.stop();
                    soundEngine.playStep();
                    setIsPlaying(false);
                    setStep(i);
                  }}
                  aria-label={`Chuyển đến bước ${i + 1}: ${m.shortLabel}`}
                  className="flex-1 py-1.5 group focus-visible:outline-none"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      i < safeStep
                        ? 'bg-[#FF85B3]'
                        : i === safeStep
                        ? 'bg-[#E11D74]'
                        : 'bg-[#F3D1E0] group-hover:bg-[#F9A8D4]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Playback Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={safeStep <= 0}
              className="min-h-[46px] px-2.5 py-2 rounded-xl bg-white border border-[#F9C6D9] text-[#3B2335] disabled:opacity-40 font-bold text-xs sm:text-sm hover:bg-[#FFE4EE] transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              Bước trước
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className="min-h-[46px] px-3 py-2 rounded-xl bg-[#E11D74] hover:bg-[#BE185D] text-white font-bold text-xs sm:text-sm shadow-xs active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 shrink-0" />
                  Tạm dừng
                </>
              ) : isAtEnd ? (
                <>
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  Xem lại
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 shrink-0" />
                  Phát tiếp
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isAtEnd}
              className="min-h-[46px] px-2.5 py-2 rounded-xl bg-white border border-[#F9C6D9] text-[#3B2335] disabled:opacity-40 font-bold text-xs sm:text-sm hover:bg-[#FFE4EE] transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
            >
              Bước tiếp
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
