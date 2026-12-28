import { ButChiProgress, MathHK2Castle } from '../types';
import { MATH_HK2_PART_1 } from './mathHK2Part1';
import { MATH_HK2_PART_2 } from './mathHK2Part2';
import { MATH_REVIEW_HK2 } from './mathReviewHK2';
import { TERM_1_PLANETS } from './curriculum';

export const MATH_TERM2_CASTLES: MathHK2Castle[] = [
  ...MATH_HK2_PART_1,
  ...MATH_HK2_PART_2,
];

export const MATH_REVIEW2_CASTLES: MathHK2Castle[] = MATH_REVIEW_HK2;

export const ALL_MATH_HK2_CASTLES: MathHK2Castle[] = [
  ...MATH_TERM2_CASTLES,
  ...MATH_REVIEW2_CASTLES,
];

export function getMathHK2CastlesByCategory(
  category: 'term-2' | 'review-2'
): MathHK2Castle[] {
  return category === 'term-2' ? MATH_TERM2_CASTLES : MATH_REVIEW2_CASTLES;
}

export function groupMathHK2CastlesByChapter(
  castles: MathHK2Castle[]
): { chapterNumber: number; chapterTitle: string; castles: MathHK2Castle[] }[] {
  const groups: {
    chapterNumber: number;
    chapterTitle: string;
    castles: MathHK2Castle[];
  }[] = [];
  for (const c of castles) {
    let found = groups.find((g) => g.chapterNumber === c.chapterNumber);
    if (!found) {
      found = {
        chapterNumber: c.chapterNumber,
        chapterTitle: c.chapterTitle,
        castles: [],
      };
      groups.push(found);
    }
    found.castles.push(c);
  }
  return groups;
}

export function computeCombinedMathProgress(progress: ButChiProgress): {
  percent: number;
  completedCastles: number;
  totalCastles: number;
} {
  const term1Total = TERM_1_PLANETS.length; // 6 castles
  const hk2Total = ALL_MATH_HK2_CASTLES.length; // 24 castles (16 HK2 + 8 Ôn tập HK2)
  const totalCastles = term1Total + hk2Total;

  const term1Stars = TERM_1_PLANETS.reduce(
    (acc, p) => acc + Math.min(3, progress.planetStats[p.id]?.stars ?? 0),
    0
  );
  const hk2Stars = ALL_MATH_HK2_CASTLES.reduce(
    (acc, c) => acc + Math.min(3, progress.mathHK2Stats?.[c.id]?.stars ?? 0),
    0
  );

  const term1Completed = TERM_1_PLANETS.filter(
    (p) => (progress.planetStats[p.id]?.stars ?? 0) >= 1
  ).length;
  const hk2Completed = ALL_MATH_HK2_CASTLES.filter(
    (c) => (progress.mathHK2Stats?.[c.id]?.stars ?? 0) >= 1
  ).length;

  const maxStars = totalCastles * 3;
  const percent =
    maxStars > 0 ? Math.min(100, Math.round(((term1Stars + hk2Stars) / maxStars) * 100)) : 0;

  return {
    percent,
    completedCastles: term1Completed + hk2Completed,
    totalCastles,
  };
}
