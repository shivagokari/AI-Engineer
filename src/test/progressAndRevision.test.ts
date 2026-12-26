import { beforeEach, describe, expect, it } from 'vitest';
import { LESSONS } from '../data/curriculum';
import {
  PROGRESS_STORAGE_KEY,
  calculateQuizResult,
  createInitialProgress,
  exportProgressJson,
  getDueMistakes,
  getResumeLessonId,
  importProgressJson,
  isLessonUnlocked,
  loadProgress,
  recordQuizAttempt,
  reviewMistake,
  saveProgress,
} from '../utils/progressStore';

describe('Quiz Scoring, Auto-Save, Resume & Revision Engine', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('calculates quiz scores, pass threshold, and wrong-question explanations accurately', () => {
    const day1 = LESSONS[0];
    const answers: Record<string, number> = {};
    day1.quiz.forEach((q, idx) => {
      // Intentionally answer first 2 wrong, remaining 8 right -> 80% pass
      answers[q.id] = idx < 2 ? (q.correctIndex + 1) % 4 : q.correctIndex;
    });

    const result = calculateQuizResult(day1, answers);
    expect(result.score).toBe(day1.quiz.length - 2);
    expect(result.total).toBe(day1.quiz.length);
    expect(result.percentage).toBe(80);
    expect(result.passed).toBe(true);
    expect(result.wrongQuestions.length).toBe(2);
    expect(result.wrongQuestions[0].question.explanation.length).toBeGreaterThan(10);
  });

  it('saves progress automatically and resumes at the next uncompleted lesson', () => {
    const day1 = LESSONS[0];
    const answers: Record<string, number> = {};
    day1.quiz.forEach((q) => {
      answers[q.id] = q.correctIndex;
    });

    const initial = createInitialProgress(day1.id);
    const { nextProgress } = recordQuizAttempt(initial, day1, answers);
    expect(saveProgress(nextProgress)).toBe(true);
    expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeTruthy();

    const reloaded = loadProgress(day1.id);
    expect(reloaded.completedLessonIds).toContain(day1.id);
    expect(getResumeLessonId(reloaded, LESSONS)).toBe(LESSONS[1].id);
  });

  it('locks every future day strictly until all previous days are completed', () => {
    const initial = createInitialProgress(LESSONS[0].id);
    expect(isLessonUnlocked(LESSONS[0].id, initial, LESSONS)).toBe(true);
    expect(isLessonUnlocked(LESSONS[1].id, initial, LESSONS)).toBe(false);
    expect(isLessonUnlocked(LESSONS[10].id, initial, LESSONS)).toBe(false);

    const answers: Record<string, number> = {};
    LESSONS[0].quiz.forEach((q) => {
      answers[q.id] = q.correctIndex;
    });
    const { nextProgress } = recordQuizAttempt(initial, LESSONS[0], answers);
    expect(isLessonUnlocked(LESSONS[1].id, nextProgress, LESSONS)).toBe(true);
    expect(isLessonUnlocked(LESSONS[2].id, nextProgress, LESSONS)).toBe(false);
  });

  it('tracks missed questions in spaced-repetition revision and graduates after 2 recalls', () => {
    const day1 = LESSONS[0];
    const answers: Record<string, number> = {};
    day1.quiz.forEach((q, idx) => {
      answers[q.id] = idx === 0 ? (q.correctIndex + 1) % 4 : q.correctIndex;
    });

    const now = new Date('2026-12-26T10:00:00Z');
    const { nextProgress } = recordQuizAttempt(createInitialProgress(day1.id), day1, answers, now);
    expect(getDueMistakes(nextProgress, now).length).toBe(1);

    const wrongId = day1.quiz[0].id;
    const afterFirstRecall = reviewMistake(nextProgress, wrongId, true, now);
    expect(afterFirstRecall.mistakes[0].mastered).toBe(false);
    expect(afterFirstRecall.mistakes[0].reviewCount).toBe(1);

    const twoDaysLater = new Date('2026-12-28T10:00:00Z');
    expect(getDueMistakes(afterFirstRecall, twoDaysLater).length).toBe(1);

    const afterSecondRecall = reviewMistake(afterFirstRecall, wrongId, true, twoDaysLater);
    expect(afterSecondRecall.mistakes[0].mastered).toBe(true);
    expect(getDueMistakes(afterSecondRecall, twoDaysLater).length).toBe(0);
  });

  it('exports and restores progress via JSON safely', () => {
    const p = createInitialProgress(LESSONS[0].id);
    p.xp = 240;
    p.completedLessonIds = [LESSONS[0].id];
    const raw = exportProgressJson(p);
    const restored = importProgressJson(raw, LESSONS[0].id);
    expect(restored?.xp).toBe(240);
    expect(restored?.completedLessonIds).toEqual([LESSONS[0].id]);
    expect(importProgressJson('not json', LESSONS[0].id)).toBeNull();
  });
});
