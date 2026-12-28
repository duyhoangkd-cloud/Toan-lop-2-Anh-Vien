import { ButChiProgress, SubjectSubTab, VietnameseUnit } from '../types';
import { VIETNAMESE_TERM_1_UNITS } from './vietnameseTerm1';
import { VIETNAMESE_TERM_2_UNITS } from './vietnameseTerm2';
import {
  VIETNAMESE_EXAM_1_UNITS,
  VIETNAMESE_REVIEW_1_UNITS,
} from './vietnameseReviewExam1';

export {
  VIETNAMESE_TERM_1_UNITS,
  VIETNAMESE_TERM_2_UNITS,
  VIETNAMESE_REVIEW_1_UNITS,
  VIETNAMESE_EXAM_1_UNITS,
};

export const ALL_VIETNAMESE_UNITS: VietnameseUnit[] = [
  ...VIETNAMESE_TERM_1_UNITS,
  ...VIETNAMESE_TERM_2_UNITS,
  ...VIETNAMESE_REVIEW_1_UNITS,
  ...VIETNAMESE_EXAM_1_UNITS,
];

export function getVietnameseUnitsByTerm(term: 1 | 2): VietnameseUnit[] {
  return term === 1 ? VIETNAMESE_TERM_1_UNITS : VIETNAMESE_TERM_2_UNITS;
}

export function getVietnameseUnitsByCategory(
  category: SubjectSubTab
): VietnameseUnit[] {
  switch (category) {
    case 'term-1':
      return VIETNAMESE_TERM_1_UNITS;
    case 'term-2':
      return VIETNAMESE_TERM_2_UNITS;
    case 'review-1':
      return VIETNAMESE_REVIEW_1_UNITS;
    case 'exam-1':
      return VIETNAMESE_EXAM_1_UNITS;
    default:
      return [];
  }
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
