import { ButChiProgress, VietnameseUnit } from '../types';
import { VIETNAMESE_TERM_1_UNITS } from './vietnameseTerm1';
import { VIETNAMESE_TERM_2_UNITS } from './vietnameseTerm2';

export { VIETNAMESE_TERM_1_UNITS, VIETNAMESE_TERM_2_UNITS };

export const ALL_VIETNAMESE_UNITS: VietnameseUnit[] = [
  ...VIETNAMESE_TERM_1_UNITS,
  ...VIETNAMESE_TERM_2_UNITS,
];

export function getVietnameseUnitsByTerm(term: 1 | 2): VietnameseUnit[] {
  return term === 1 ? VIETNAMESE_TERM_1_UNITS : VIETNAMESE_TERM_2_UNITS;
}

export function getVietnameseUnitById(id: string): VietnameseUnit | undefined {
  return ALL_VIETNAMESE_UNITS.find((u) => u.id === id);
}

export function computeVietnamesePercent(progress: ButChiProgress): number {
  const maxStars = ALL_VIETNAMESE_UNITS.length * 3;
  if (maxStars === 0) return 0;
  const earned = ALL_VIETNAMESE_UNITS.reduce(
    (acc, unit) => acc + Math.min(3, progress.vietnameseStats[unit.id]?.stars ?? 0),
    0
  );
  return Math.min(100, Math.round((earned / maxStars) * 100));
}
