export type PhaseId =
  | 'phase-0'
  | 'phase-1'
  | 'phase-2'
  | 'phase-3'
  | 'phase-4'
  | 'phase-5'
  | 'phase-6'
  | 'phase-7'
  | 'finish';

export type AreaId =
  | 'foundations'
  | 'llm'
  | 'rag'
  | 'agents'
  | 'evals'
  | 'sysdesign'
  | 'security'
  | 'deployment'
  | 'backend'
  | 'portfolio';

export type AnimationKind =
  | 'python-flow'
  | 'sql-http-stream'
  | 'llm-tokens'
  | 'rag-vectors'
  | 'agent-react'
  | 'eval-gate'
  | 'backend-deploy'
  | 'system-routing'
  | 'security-firewall'
  | 'portfolio-blueprint';

export interface RoadmapAreaMeta {
  id: AreaId;
  code: string;
  numberLabel: string;
  title: string;
  phaseLabel: string;
  tagline: string;
  buildThisTitle: string;
  buildThisDescription: string;
  learnFrom: string[];
}

export interface RoadmapConcept {
  id: string;
  areaId: AreaId;
  number: number;
  title: string;
  summary: string;
  tier: 'foundation' | 'base' | 'production';
  lessonId: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

export interface PracticeExercise {
  title: string;
  prompt: string;
  starterCode: string;
  hint: string;
  solutionCode: string;
  expectedOutputContains: string[];
  verifyNote: string;
}

export interface Lesson {
  id: string;
  day: number;
  phaseId: PhaseId;
  areaId: AreaId;
  phaseBadge: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  conceptIds: string[];
  beginnerAnalogy: string;
  plainEnglishExplanation: string[];
  keyTakeaways: string[];
  commonMistake: string;
  codeExampleTitle: string;
  codeExample: string;
  codeExampleWalkthrough: string[];
  practice: PracticeExercise;
  animationKind: AnimationKind;
  animationTitle: string;
  animationCaption: string;
  buildProjectNote?: string;
  quiz: QuizQuestion[];
}

export interface MistakeItem {
  lessonId: string;
  questionId: string;
  prompt: string;
  selectedIndex: number;
  correctIndex: number;
  options: string[];
  explanation: string;
  conceptTag: string;
  missedAt: string;
  reviewCount: number;
  nextReviewAt: string;
  mastered: boolean;
}

export interface QuizAttempt {
  lessonId: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  completedAt: string;
  answers: Record<string, number>;
}

export interface UserProgress {
  completedLessonIds: string[];
  lastOpenedLessonId: string;
  lastCompletedLessonId: string | null;
  masteredConceptIds: string[];
  practiceCompletedIds: string[];
  quizAttempts: Record<string, QuizAttempt>;
  mistakes: MistakeItem[];
  streakDays: number;
  lastActiveDate: string;
  xp: number;
  startedFromZero: boolean;
}

export type ActiveView = 'home' | 'roadmap' | 'lesson' | 'revision' | 'projects';
