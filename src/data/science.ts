import { ButChiProgress, ScienceLesson } from '../types';
import { SCIENCE_TERM_1_LESSONS } from './scienceTerm1';
import { SCIENCE_TERM_2_LESSONS } from './scienceTerm2';

export const ALL_SCIENCE_LESSONS: ScienceLesson[] = [
  ...SCIENCE_TERM_1_LESSONS,
  ...SCIENCE_TERM_2_LESSONS,
];

export type ScienceActiveCategory = 'term-1' | 'term-2' | 'review-1' | 'review-2';

export function getScienceLessonsByCategory(
  category: ScienceActiveCategory
): ScienceLesson[] {
  return ALL_SCIENCE_LESSONS.filter((lesson) => lesson.category === category).sort(
    (a, b) => a.order - b.order
  );
}

export interface ScienceThemeGroup {
  themeNumber: number;
  themeTitle: string;
  lessons: ScienceLesson[];
}

export function groupScienceLessonsByTheme(
  lessons: ScienceLesson[]
): ScienceThemeGroup[] {
  const map = new Map<number, ScienceThemeGroup>();
  for (const lesson of lessons) {
    const existing = map.get(lesson.themeNumber);
    if (existing) {
      existing.lessons.push(lesson);
    } else {
      map.set(lesson.themeNumber, {
        themeNumber: lesson.themeNumber,
        themeTitle: lesson.themeTitle,
        lessons: [lesson],
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.themeNumber - b.themeNumber);
}

export function computeSciencePercent(progress: ButChiProgress): number {
  const total = ALL_SCIENCE_LESSONS.length;
  if (total === 0) return 0;
  const completed = ALL_SCIENCE_LESSONS.filter(
    (lesson) => (progress.scienceStats?.[lesson.id]?.stars ?? 0) >= 1
  ).length;
  return Math.round((completed / total) * 100);
}
