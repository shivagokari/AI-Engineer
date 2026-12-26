import { describe, expect, it } from 'vitest';
import {
  FOUNDATION_MILESTONES,
  LESSONS,
  ROADMAP_AREAS,
  ROADMAP_CONCEPTS,
} from '../data/curriculum';
import { LESSON_TENGLISH } from '../i18n/lessonTranslations';
import { WHAT_IF_SCENARIOS } from '../i18n/whatIfSimulations';
import { runPythonSafely, verifyPracticeOutput } from '../utils/pythonRunner';

describe('Curriculum & Roadmap Integrity', () => {
  it('contains sequential daily lessons starting at Day 1 Python from zero', () => {
    expect(LESSONS.length).toBe(22);
    expect(LESSONS[0].id).toBe('day-01-python-zero');
    expect(LESSONS[0].title.toLowerCase()).toContain('python');
    LESSONS.forEach((lesson, idx) => {
      expect(lesson.day).toBe(idx + 1);
      expect(lesson.beginnerAnalogy.trim().length).toBeGreaterThan(20);
      expect(lesson.plainEnglishExplanation.length).toBeGreaterThanOrEqual(2);
      expect(lesson.codeExample.trim().length).toBeGreaterThan(10);
    });
  });

  it('covers all 8 roadmap areas x 20 concepts = 160 core concepts + 5 foundations with unique IDs', () => {
    expect(ROADMAP_AREAS.length).toBe(8);
    expect(ROADMAP_CONCEPTS.length).toBe(160);
    expect(FOUNDATION_MILESTONES.length).toBe(5);

    const ids = new Set([...FOUNDATION_MILESTONES, ...ROADMAP_CONCEPTS].map((c) => c.id));
    expect(ids.size).toBe(165);

    const lessonIds = new Set(LESSONS.map((l) => l.id));
    for (const c of [...FOUNDATION_MILESTONES, ...ROADMAP_CONCEPTS]) {
      expect(lessonIds.has(c.lessonId)).toBe(true);
    }
  });

  it('has 10 to 15 validated quiz questions per daily lesson with non-empty explanations', () => {
    const questionIds = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(10);
      expect(lesson.quiz.length).toBeLessThanOrEqual(15);
      for (const q of lesson.quiz) {
        expect(questionIds.has(q.id)).toBe(false);
        questionIds.add(q.id);
        expect(q.options.length).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanation.trim().length).toBeGreaterThan(15);
      }
    }
  });

  it('executes every lesson codeExample and practice solutionCode cleanly in the Python sandbox', () => {
    for (const lesson of LESSONS) {
      expect(LESSON_TENGLISH[lesson.id], `Missing Tenglish content for ${lesson.id}`).toBeDefined();
      expect(WHAT_IF_SCENARIOS[lesson.animationKind].tenglish.length).toBeGreaterThanOrEqual(2);
      expect(WHAT_IF_SCENARIOS[lesson.animationKind].english.length).toBeGreaterThanOrEqual(2);

      const exampleRun = runPythonSafely(lesson.codeExample);
      expect(exampleRun.ok, `Example failed in ${lesson.id}: ${exampleRun.stderr}`).toBe(true);

      const solutionRun = runPythonSafely(lesson.practice.solutionCode);
      expect(solutionRun.ok, `Solution failed in ${lesson.id}: ${solutionRun.stderr}`).toBe(true);

      const check = verifyPracticeOutput(solutionRun, lesson.practice.expectedOutputContains);
      expect(
        check.passed,
        `Practice output check failed in ${lesson.id}; missing: ${check.missing.join(', ')}; stdout: ${solutionRun.stdout}`
      ).toBe(true);
    }
  });
});
