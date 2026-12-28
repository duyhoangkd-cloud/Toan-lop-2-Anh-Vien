import { ButChiProgress, EnglishUnit } from '../types';
import { ENGLISH_TERM1_UNITS } from './englishTerm1';
import { ENGLISH_TERM2_UNITS } from './englishTerm2';

export const ENGLISH_UNITS: EnglishUnit[] = [
  ...ENGLISH_TERM1_UNITS,
  ...ENGLISH_TERM2_UNITS,
];

export function getEnglishUnitsByCategory(
  category: 'term-1' | 'term-2' | 'review-1' | 'review-2'
): EnglishUnit[] {
  return ENGLISH_UNITS.filter((u) => u.category === category).sort(
    (a, b) => a.order - b.order
  );
}

export function computeEnglishPercent(progress: ButChiProgress): number {
  const maxStars = ENGLISH_UNITS.length * 3;
  if (maxStars === 0) return 0;
  const stats = progress.englishStats ?? {};
  const earned = ENGLISH_UNITS.reduce(
    (acc, unit) => acc + Math.min(3, stats[unit.id]?.stars ?? 0),
    0
  );
  return Math.min(100, Math.round((earned / maxStars) * 100));
}
