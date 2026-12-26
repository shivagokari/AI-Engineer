import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  ClipboardCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Bot,
  X,
} from 'lucide-react';
import type { Lesson, UserProgress } from '../types/quest';
import type { QuizCalculationResult } from '../utils/progressStore';
import { InteractiveAnimationLab } from './InteractiveAnimationLab';
import { PythonSandbox } from './PythonSandbox';
import { QuizEngine } from './QuizEngine';
import { TutorPanel } from './TutorPanel';
import { RichText } from './RichText';

interface Props {
  lesson: Lesson;
  allLessons: Lesson[];
  progress: UserProgress;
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
  prevLesson,
  nextLesson,
  onSelectLesson,
  onPracticePassed,
  onSubmitQuiz,
  onOpenRevision,
}: Props) {
  const [activeTab, setActiveTab] = useState<'learn' | 'practice' | 'quiz'>('learn');
  const [tutorOpen, setTutorOpen] = useState(false);

  useEffect(() => {
    setActiveTab('learn');
  }, [lesson.id]);

  const isCompleted = progress.completedLessonIds.includes(lesson.id);
  const practiceDone = progress.practiceCompletedIds.includes(lesson.id);
  const existingAttempt = progress.quizAttempts[lesson.id];

  return (
    <div className="focus-column" style={{ display: 'grid', gap: 20 }}>
      {/* Clean Lesson Header */}
      <div className="surface-card" style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="pill-tag pill-amber">Day {lesson.day} of {allLessons.length}</span>
            <span className="pill-tag pill-sky">{lesson.phaseBadge}</span>
            <span className="pill-tag">
              <Clock size={13} /> {lesson.estimatedMinutes} min
            </span>
            {isCompleted && (
              <span className="pill-tag pill-emerald">
                <CheckCircle2 size={13} /> Completed
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setTutorOpen((open) => !open)}
            >
              <Bot size={15} /> {tutorOpen ? 'Hide Tutor' : 'Ask AI Tutor'}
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
              {allLessons.map((item) => (
                <option key={item.id} value={item.id}>
                  Day {item.day}: {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}>
          {lesson.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem' }}>
          <RichText text={lesson.subtitle} />
        </p>
      </div>

      {/* 3 Simple Steps Bar */}
      <div className="lesson-tabs" role="tablist" aria-label="Lesson Steps">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'learn'}
          className={`tab-pill ${activeTab === 'learn' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('learn')}
        >
          <BookOpen size={16} /> 1. Understand
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'practice'}
          className={`tab-pill ${activeTab === 'practice' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('practice')}
        >
          <Code2 size={16} /> 2. Try Code {practiceDone ? '✓' : ''}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          className={`tab-pill ${activeTab === 'quiz' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          <ClipboardCheck size={16} /> 3. Quick Quiz ({lesson.quiz.length}) {isCompleted ? '✓' : ''}
        </button>
      </div>

      {/* Step 1: Plain-English Story + Interactive Lab + Example */}
      {activeTab === 'learn' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <section className="surface-card" style={{ display: 'grid', gap: 14 }}>
            <h2 style={{ fontSize: '1.25rem' }}>Explain It Like I’m Brand New</h2>

            <div className="analogy-box">
              <strong>Simple Story:</strong> <RichText text={lesson.beginnerAnalogy} />
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: '1.02rem' }}>
              {lesson.plainEnglishExplanation.map((para, idx) => (
                <p key={idx}>
                  <RichText text={para} />
                </p>
              ))}
            </div>

            <div style={{ backgroundColor: 'var(--bg-canvas)', borderRadius: 12, padding: 16 }}>
              <strong style={{ fontSize: '0.96rem' }}>3 Things to Remember:</strong>
              <ul style={{ margin: '8px 0 0', paddingLeft: 20, display: 'grid', gap: 6 }}>
                {lesson.keyTakeaways.map((tip) => (
                  <li key={tip}>
                    <RichText text={tip} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mistake-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, marginBottom: 4 }}>
                <AlertTriangle size={16} /> Beginner Trap to Watch Out For
              </div>
              <p>
                <RichText text={lesson.commonMistake} />
              </p>
            </div>
          </section>

          <InteractiveAnimationLab
            kind={lesson.animationKind}
            title={lesson.animationTitle}
            caption={lesson.animationCaption}
          />

          <section className="surface-card" style={{ display: 'grid', gap: 12 }}>
            <div>
              <span className="pill-tag pill-emerald">See It In Action</span>
              <h3 style={{ marginTop: 8, fontSize: '1.15rem' }}>{lesson.codeExampleTitle}</h3>
            </div>

            <pre className="code-block" style={{ margin: 0 }}>
              <code>{lesson.codeExample}</code>
            </pre>

            <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, color: 'var(--text-secondary)' }}>
              {lesson.codeExampleWalkthrough.map((step) => (
                <li key={step}>
                  <RichText text={step} />
                </li>
              ))}
            </ol>

            {lesson.buildProjectNote && (
              <div className="ink-card" style={{ padding: 16 }}>
                <div style={{ fontSize: '0.78rem', color: '#fcd34d', fontWeight: 700 }}>MINI-PROJECT MILESTONE</div>
                <p style={{ marginTop: 4 }}>{lesson.buildProjectNote}</p>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
              <button type="button" className="btn btn-amber" onClick={() => setActiveTab('practice')}>
                Next: Try Code Yourself <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('quiz')}>
                Jump to {lesson.quiz.length}-Question Quiz
              </button>
            </div>
          </section>
        </div>
      )}

      {/* Step 2: Safe Practice Sandbox */}
      {activeTab === 'practice' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <PythonSandbox
            lessonId={lesson.id}
            practice={lesson.practice}
            isCompleted={practiceDone}
            onPracticePassed={onPracticePassed}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('learn')}>
              <ArrowLeft size={16} /> Back to Story
            </button>
            <button type="button" className="btn btn-amber" onClick={() => setActiveTab('quiz')}>
              Next: Take {lesson.quiz.length}-Question Quiz <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: 10-Question Check */}
      {activeTab === 'quiz' && (
        <QuizEngine
          lesson={lesson}
          existingAttempt={existingAttempt}
          hasNextLesson={Boolean(nextLesson)}
          onSubmitQuiz={(answers) => onSubmitQuiz(lesson, answers)}
          onOpenRevision={onOpenRevision}
          onNextLesson={() => {
            if (nextLesson) onSelectLesson(nextLesson.id);
          }}
        />
      )}

      {/* Bottom Lesson Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={!prevLesson}
          onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
        >
          <ArrowLeft size={15} /> {prevLesson ? `Day ${prevLesson.day}` : 'Start'}
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          disabled={!nextLesson}
          onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
        >
          {nextLesson ? `Day ${nextLesson.day}: Next Lesson` : 'All 22 Days Complete!'} <ArrowRight size={15} />
        </button>
      </div>

      {/* Clean Docked Tutor Drawer (zero overlap on footer/buttons) */}
      {tutorOpen && (
        <div className="tutor-drawer surface-card" style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ fontSize: '0.92rem' }}>AI Study Helper</strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-label="Close AI Tutor"
              onClick={() => setTutorOpen(false)}
            >
              <X size={15} /> Close Tutor
            </button>
          </div>
          <TutorPanel lesson={lesson} />
        </div>
      )}
    </div>
  );
}
