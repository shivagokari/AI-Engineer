import type { Lesson, MistakeItem, QuizAttempt, QuizQuestion, UserProgress } from '../types/quest';

export const PROGRESS_STORAGE_KEY = 'ai_engineering_quest_progress_v1';
export const PASS_PERCENTAGE = 70;

function todayIsoDate(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function createInitialProgress(firstLessonId = 'day-01-python-zero'): UserProgress {
  return {
    completedLessonIds: [],
    lastOpenedLessonId: firstLessonId,
    lastCompletedLessonId: null,
    masteredConceptIds: [],
    practiceCompletedIds: [],
    quizAttempts: {},
    mistakes: [],
    streakDays: 0,
    lastActiveDate: '',
    xp: 0,
    startedFromZero: false,
  };
}

export function loadProgress(firstLessonId = 'day-01-python-zero'): UserProgress {
  const fallback = createInitialProgress(firstLessonId);
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      ...fallback,
      ...parsed,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      masteredConceptIds: Array.isArray(parsed.masteredConceptIds) ? parsed.masteredConceptIds : [],
      practiceCompletedIds: Array.isArray(parsed.practiceCompletedIds) ? parsed.practiceCompletedIds : [],
      quizAttempts: parsed.quizAttempts && typeof parsed.quizAttempts === 'object' ? parsed.quizAttempts : {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(progress: UserProgress): boolean {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

function updateStreak(progress: UserProgress, now: Date): { streakDays: number; lastActiveDate: string } {
  const today = todayIsoDate(now);
  if (!progress.lastActiveDate) {
    return { streakDays: 1, lastActiveDate: today };
  }
  if (progress.lastActiveDate === today) {
    return { streakDays: Math.max(1, progress.streakDays), lastActiveDate: today };
  }
  const prevMs = Date.parse(`${progress.lastActiveDate}T00:00:00Z`);
  const todayMs = Date.parse(`${today}T00:00:00Z`);
  const diffDays = Math.round((todayMs - prevMs) / 86_400_000);
  if (diffDays === 1) {
    return { streakDays: progress.streakDays + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}

export interface QuizCalculationResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  wrongQuestions: Array<{
    question: QuizQuestion;
    selectedIndex: number;
  }>;
  correctQuestionIds: string[];
}

export function calculateQuizResult(
  lesson: Lesson,
  answers: Record<string, number>
): QuizCalculationResult {
  let score = 0;
  const wrongQuestions: Array<{ question: QuizQuestion; selectedIndex: number }> = [];
  const correctQuestionIds: string[] = [];

  for (const question of lesson.quiz) {
    const selectedIndex = answers[question.id];
    if (selectedIndex === question.correctIndex) {
      score += 1;
      correctQuestionIds.push(question.id);
    } else {
      wrongQuestions.push({
        question,
        selectedIndex: typeof selectedIndex === 'number' ? selectedIndex : -1,
      });
    }
  }

  const total = lesson.quiz.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= PASS_PERCENTAGE;

  return {
    score,
    total,
    percentage,
    passed,
    wrongQuestions,
    correctQuestionIds,
  };
}

export function recordQuizAttempt(
  progress: UserProgress,
  lesson: Lesson,
  answers: Record<string, number>,
  now = new Date()
): { nextProgress: UserProgress; result: QuizCalculationResult } {
  const result = calculateQuizResult(lesson, answers);
  const nowIso = now.toISOString();

  const attempt: QuizAttempt = {
    lessonId: lesson.id,
    score: result.score,
    total: result.total,
    percentage: result.percentage,
    passed: result.passed,
    completedAt: nowIso,
    answers: { ...answers },
  };

  const mistakeMap = new Map<string, MistakeItem>();
  for (const existing of progress.mistakes) {
    mistakeMap.set(existing.questionId, existing);
  }

  for (const qId of result.correctQuestionIds) {
    const existing = mistakeMap.get(qId);
    if (existing && !existing.mastered) {
      mistakeMap.set(qId, {
        ...existing,
        reviewCount: existing.reviewCount + 1,
        mastered: true,
      });
    }
  }

  for (const { question, selectedIndex } of result.wrongQuestions) {
    mistakeMap.set(question.id, {
      lessonId: lesson.id,
      questionId: question.id,
      prompt: question.prompt,
      selectedIndex,
      correctIndex: question.correctIndex,
      options: question.options,
      explanation: question.explanation,
      conceptTag: question.conceptTag,
      missedAt: nowIso,
      reviewCount: 0,
      nextReviewAt: nowIso,
      mastered: false,
    });
  }

  const wasAlreadyCompleted = progress.completedLessonIds.includes(lesson.id);
  const completedLessonIds =
    result.passed && !wasAlreadyCompleted
      ? [...progress.completedLessonIds, lesson.id]
      : progress.completedLessonIds;

  const masteredConceptSet = new Set(progress.masteredConceptIds);
  if (result.passed) {
    for (const cId of lesson.conceptIds) {
      masteredConceptSet.add(cId);
    }
  }

  const streak = updateStreak(progress, now);
  const earnedXp = result.score * 10 + (result.passed && !wasAlreadyCompleted ? 50 : 0);

  const nextProgress: UserProgress = {
    ...progress,
    completedLessonIds,
    lastOpenedLessonId: lesson.id,
    lastCompletedLessonId: result.passed ? lesson.id : progress.lastCompletedLessonId,
    masteredConceptIds: Array.from(masteredConceptSet),
    quizAttempts: {
      ...progress.quizAttempts,
      [lesson.id]: attempt,
    },
    mistakes: Array.from(mistakeMap.values()),
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    xp: progress.xp + earnedXp,
  };

  return { nextProgress, result };
}

export function reviewMistake(
  progress: UserProgress,
  questionId: string,
  remembered: boolean,
  now = new Date()
): UserProgress {
  const intervalDays = [1, 3, 7];
  const updatedMistakes = progress.mistakes.map((item) => {
    if (item.questionId !== questionId) return item;
    if (!remembered) {
      return {
        ...item,
        reviewCount: 0,
        nextReviewAt: now.toISOString(),
        mastered: false,
      };
    }
    const nextCount = item.reviewCount + 1;
    const mastered = nextCount >= 2;
    const days = intervalDays[Math.min(nextCount - 1, intervalDays.length - 1)];
    const nextDate = new Date(now.getTime() + days * 86_400_000).toISOString();
    return {
      ...item,
      reviewCount: nextCount,
      nextReviewAt: nextDate,
      mastered,
    };
  });

  return {
    ...progress,
    mistakes: updatedMistakes,
    xp: progress.xp + (remembered ? 15 : 5),
  };
}

export function getDueMistakes(progress: UserProgress, now = new Date()): MistakeItem[] {
  const nowMs = now.getTime();
  return progress.mistakes
    .filter((m) => !m.mastered && Date.parse(m.nextReviewAt) <= nowMs)
    .sort((a, b) => Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt));
}

export function isLessonUnlocked(
  lessonId: string,
  progress: UserProgress,
  lessons: Lesson[]
): boolean {
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true;
  for (let i = 0; i < idx; i += 1) {
    if (!progress.completedLessonIds.includes(lessons[i].id)) {
      return false;
    }
  }
  return true;
}

export function getResumeLessonId(progress: UserProgress, lessons: Lesson[]): string {
  if (lessons.length === 0) return 'day-01-python-zero';

  if (
    progress.lastOpenedLessonId &&
    lessons.some((l) => l.id === progress.lastOpenedLessonId) &&
    !progress.completedLessonIds.includes(progress.lastOpenedLessonId) &&
    isLessonUnlocked(progress.lastOpenedLessonId, progress, lessons)
  ) {
    return progress.lastOpenedLessonId;
  }

  const firstUncompleted = lessons.find(
    (l) => !progress.completedLessonIds.includes(l.id) && isLessonUnlocked(l.id, progress, lessons)
  );
  return firstUncompleted ? firstUncompleted.id : lessons[0].id;
}

export function markLessonOpened(progress: UserProgress, lessonId: string, now = new Date()): UserProgress {
  const streak = updateStreak(progress, now);
  return {
    ...progress,
    lastOpenedLessonId: lessonId,
    startedFromZero: true,
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
  };
}

export function toggleConceptMastered(progress: UserProgress, conceptId: string): UserProgress {
  const exists = progress.masteredConceptIds.includes(conceptId);
  const masteredConceptIds = exists
    ? progress.masteredConceptIds.filter((id) => id !== conceptId)
    : [...progress.masteredConceptIds, conceptId];
  return {
    ...progress,
    masteredConceptIds,
    xp: exists ? Math.max(0, progress.xp - 10) : progress.xp + 10,
  };
}

export function markPracticeCompleted(progress: UserProgress, lessonId: string): UserProgress {
  if (progress.practiceCompletedIds.includes(lessonId)) return progress;
  return {
    ...progress,
    practiceCompletedIds: [...progress.practiceCompletedIds, lessonId],
    xp: progress.xp + 25,
  };
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(raw: string, firstLessonId = 'day-01-python-zero'): UserProgress | null {
  try {
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.completedLessonIds)) {
      return null;
    }
    const base = createInitialProgress(firstLessonId);
    return {
      ...base,
      ...parsed,
      masteredConceptIds: Array.isArray(parsed.masteredConceptIds) ? parsed.masteredConceptIds : [],
      practiceCompletedIds: Array.isArray(parsed.practiceCompletedIds) ? parsed.practiceCompletedIds : [],
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      quizAttempts: parsed.quizAttempts && typeof parsed.quizAttempts === 'object' ? parsed.quizAttempts : {},
    };
  } catch {
    return null;
  }
}
