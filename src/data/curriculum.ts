import { PHASE_0_LESSONS } from './lessonsPhase0';
import { CORE_1_LESSONS } from './lessonsCore1';
import { CORE_2_LESSONS } from './lessonsCore2';
import {
  FOUNDATION_MILESTONES,
  ROADMAP_AREAS,
  ROADMAP_CONCEPTS,
  ROADMAP_PHASES,
  ROADMAP_THREE_RULES,
} from './roadmapCatalog';
import type { Lesson, RoadmapConcept } from '../types/quest';

export const LESSONS: Lesson[] = [...PHASE_0_LESSONS, ...CORE_1_LESSONS, ...CORE_2_LESSONS].sort(
  (a, b) => a.day - b.day
);

export const ALL_CONCEPTS: RoadmapConcept[] = [...FOUNDATION_MILESTONES, ...ROADMAP_CONCEPTS];

export function getLessonById(id: string): Lesson {
  return LESSONS.find((lesson) => lesson.id === id) || LESSONS[0];
}

export function getNextLesson(currentLessonId: string): Lesson | null {
  const idx = LESSONS.findIndex((l) => l.id === currentLessonId);
  if (idx < 0 || idx >= LESSONS.length - 1) return null;
  return LESSONS[idx + 1];
}

export function getPrevLesson(currentLessonId: string): Lesson | null {
  const idx = LESSONS.findIndex((l) => l.id === currentLessonId);
  if (idx <= 0) return null;
  return LESSONS[idx - 1];
}

export {
  FOUNDATION_MILESTONES,
  ROADMAP_AREAS,
  ROADMAP_CONCEPTS,
  ROADMAP_PHASES,
  ROADMAP_THREE_RULES,
};
