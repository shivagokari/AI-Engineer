import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  ClipboardCheck,
  AlertTriangle,
  Bot,
  X,
  Lock,
} from 'lucide-react';
import type { Lesson, UserProgress } from '../types/quest';
import { isLessonUnlocked, type QuizCalculationResult } from '../utils/progressStore';
import type { LanguageMode } from '../i18n/uiStrings';
import { UI_STRINGS } from '../i18n/uiStrings';
import { LESSON_TENGLISH } from '../i18n/lessonTranslations';
import { InteractiveAnimationLab } from './InteractiveAnimationLab';
import { PythonSandbox } from './PythonSandbox';
import { QuizEngine } from './QuizEngine';
import { TutorPanel } from './TutorPanel';
import { RichText } from './RichText';

interface Props {
  lesson: Lesson;
  allLessons: Lesson[];
  progress: UserProgress;
  language: LanguageMode;
  requestedTab: 'learn' | 'practice' | 'quiz';
  onTabChange: (tab: 'learn' | 'practice' | 'quiz') => void;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
  onSelectLesson: (lessonId: string) => void;
  onPracticePassed: (lessonId: string) => void;
  onSubmitQuiz: (lesson: Lesson, answers: Record<string, number>) => QuizCalculationResult;
  onOpenRevision: () => void;
}

export function LessonWorkspace({
  lesson,
  allLessons,
  progress,
  language,
  requestedTab,
  onTabChange,
  prevLesson,
  nextLesson,
  onSelectLesson,
  onPracticePassed,
  onSubmitQuiz,
  onOpenRevision,
}: Props) {
  const [tutorOpen, setTutorOpen] = useState(false);

  useEffect(() => {
    setTutorOpen(false);
  }, [lesson.id]);

  const ui = UI_STRINGS[language];
  const tl = language === 'tenglish' ? LESSON_TENGLISH[lesson.id] : undefined;

  const phaseBadge = tl?.phaseBadge || lesson.phaseBadge;
  const title = tl?.title || lesson.title;
  const subtitle = tl?.subtitle || lesson.subtitle;
  const beginnerAnalogy = tl?.beginnerAnalogy || lesson.beginnerAnalogy;
  const explanation = tl?.plainEnglishExplanation || lesson.plainEnglishExplanation;
  const takeaways = tl?.keyTakeaways || lesson.keyTakeaways;
  const commonMistake = tl?.commonMistake || lesson.commonMistake;
  const animationTitle = tl?.animationTitle || lesson.animationTitle;
  const animationCaption = tl?.animationCaption || lesson.animationCaption;
  const localizedPractice = tl
    ? {
        ...lesson.practice,
        title: tl.practiceTitle,
        prompt: tl.practicePrompt,
        hint: tl.practiceHint,
      }
    : lesson.practice;

  const isCompleted = progress.completedLessonIds.includes(lesson.id);
  const practiceDone = progress.practiceCompletedIds.includes(lesson.id);
  const existingAttempt = progress.quizAttempts[lesson.id];
  const nextUnlocked = nextLesson ? isLessonUnlocked(nextLesson.id, progress, allLessons) : false;

  return (
    <div style={{ display: 'grid', gap: 18, maxWidth: 980, margin: '0 auto' }}>
      {/* Clean Header */}
      <div className="surface-card" style={{ display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Day {lesson.day} of {allLessons.length} · {phaseBadge} · {lesson.estimatedMinutes} min
            {isCompleted ? ' · ✓ Completed' : ''}
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setTutorOpen((open) => !open)}
            >
              <Bot size={15} /> {tutorOpen ? ui.hideTutorBtn : ui.askTutorBtn}
            </button>
            <select
              aria-label="Jump to Day"
              value={lesson.id}
              onChange={(e) => onSelectLesson(e.target.value)}
              style={{
                padding: '7px 10px',
                borderRadius: 8,
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                maxWidth: 220,
                fontSize: '0.86rem',
              }}
            >
              {allLessons.map((item) => {
                const itemTl = language === 'tenglish' ? LESSON_TENGLISH[item.id] : undefined;
                const cleanTitle = (itemTl?.title || item.title).replace(/`/g, '');
                const unlocked = isLessonUnlocked(item.id, progress, allLessons);
                return (
                  <option key={item.id} value={item.id} disabled={!unlocked}>
                    {unlocked ? `Day ${item.day}: ${cleanTitle}` : `🔒 Day ${item.day}: Locked`}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.55rem, 3vw, 2.15rem)' }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
          <RichText text={subtitle} />
        </p>
      </div>

      {/* 3 Simple Steps Bar */}
      <div className="lesson-tabs" role="tablist" aria-label="Lesson Steps">
        <button
          type="button"
          role="tab"
          aria-selected={requestedTab === 'learn'}
          className={`tab-pill ${requestedTab === 'learn' ? 'is-active' : ''}`}
          onClick={() => onTabChange('learn')}
        >
          <BookOpen size={16} /> 1. {language === 'tenglish' ? 'Lesson Chadavandi' : 'Understand'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={requestedTab === 'practice'}
          className={`tab-pill ${requestedTab === 'practice' ? 'is-active' : ''}`}
          onClick={() => onTabChange('practice')}
        >
          <Code2 size={16} /> 2. {language === 'tenglish' ? '3-Box Practice' : '3-Box Practice'} {practiceDone ? '✓' : ''}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={requestedTab === 'quiz'}
          className={`tab-pill ${requestedTab === 'quiz' ? 'is-active' : ''}`}
          onClick={() => onTabChange('quiz')}
        >
          <ClipboardCheck size={16} /> 3. {language === 'tenglish' ? 'Quiz' : 'Quick Quiz'} ({lesson.quiz.length}) {isCompleted ? '✓' : ''}
        </button>
      </div>

      {/* Step 1: Simple Natural Explanation + Right vs Wrong Comparison */}
      {requestedTab === 'learn' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <section className="surface-card" style={{ display: 'grid', gap: 14 }}>
            <h2 style={{ fontSize: '1.22rem' }}>
              {language === 'tenglish' ? 'Simple Ga Ardham Chesukundam' : 'Plain-English Explanation'}
            </h2>

            <div className="analogy-box">
              <strong>{language === 'tenglish' ? 'Simple Example: ' : 'Simple Example: '}</strong>
              <RichText text={beginnerAnalogy} />
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: '1.02rem' }}>
              {explanation.map((para, idx) => (
                <p key={idx}>
                  <RichText text={para} />
                </p>
              ))}
            </div>

            <div style={{ backgroundColor: 'var(--bg-canvas)', borderRadius: 12, padding: 16 }}>
              <strong style={{ fontSize: '0.96rem' }}>{ui.threeThingsLabel}</strong>
              <ul style={{ margin: '8px 0 0', paddingLeft: 20, display: 'grid', gap: 6 }}>
                {takeaways.map((tip) => (
                  <li key={tip}>
                    <RichText text={tip} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mistake-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, marginBottom: 4 }}>
                <AlertTriangle size={16} /> {ui.trapLabel}
              </div>
              <p>
                <RichText text={commonMistake} />
              </p>
            </div>
          </section>

          <InteractiveAnimationLab
            lessonId={lesson.id}
            kind={lesson.animationKind}
            title={animationTitle}
            caption={animationCaption}
            language={language}
          />

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-amber" onClick={() => onTabChange('practice')}>
              {language === 'tenglish' ? 'Next: 3-Box Practice Open Cheyandi' : 'Next: Open 3-Box Practice'} <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onTabChange('quiz')}>
              {ui.jumpQuizBtn} ({lesson.quiz.length})
            </button>
          </div>
        </div>
      )}

      {/* Step 2: 3-Box freeCodeCamp-Style Typing Practice */}
      {requestedTab === 'practice' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <PythonSandbox
            lessonId={lesson.id}
            practice={localizedPractice}
            theoryTips={takeaways}
            language={language}
            isCompleted={practiceDone}
            onPracticePassed={onPracticePassed}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => onTabChange('learn')}>
              <ArrowLeft size={16} /> {ui.backToStoryBtn}
            </button>
            <button type="button" className="btn btn-amber" onClick={() => onTabChange('quiz')}>
              {ui.jumpQuizBtn} ({lesson.quiz.length}) <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: 10-Question Check (Passing unlocks the next day!) */}
      {requestedTab === 'quiz' && (
        <QuizEngine
          lesson={lesson}
          language={language}
          existingAttempt={existingAttempt}
          hasNextLesson={Boolean(nextLesson)}
          onSubmitQuiz={(answers) => onSubmitQuiz(lesson, answers)}
          onOpenRevision={onOpenRevision}
          onNextLesson={() => {
            if (nextLesson) onSelectLesson(nextLesson.id);
          }}
        />
      )}

      {/* Bottom Sequential Lock Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={!prevLesson}
          onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
        >
          <ArrowLeft size={15} /> {prevLesson ? `Day ${prevLesson.day}` : 'Start'}
        </button>

        {nextLesson && !nextUnlocked ? (
          <span className="pill-tag" style={{ color: 'var(--text-secondary)' }}>
            <Lock size={14} />{' '}
            {language === 'tenglish'
              ? `Day ${nextLesson.day} Unlock Cheyyataniki Day ${lesson.day} Quiz (70%+) Pass Avvandi`
              : `Pass Day ${lesson.day} Quiz (70%+) to Unlock Day ${nextLesson.day}`}
          </span>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={!nextLesson}
            onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
          >
            {nextLesson ? `Day ${nextLesson.day}: ${ui.nextLessonBtn}` : 'All 22 Days Complete!'} <ArrowRight size={15} />
          </button>
        )}
      </div>

      {/* Tutor Drawer */}
      {tutorOpen && (
        <div className="tutor-drawer surface-card" style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ fontSize: '0.92rem' }}>{ui.tutorHeader}</strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-label="Close AI Tutor"
              onClick={() => setTutorOpen(false)}
            >
              <X size={15} /> {ui.closeTutorBtn}
            </button>
          </div>
          <TutorPanel lesson={lesson} language={language} />
        </div>
      )}
    </div>
  );
}
