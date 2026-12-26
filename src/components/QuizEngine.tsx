import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  ListChecks,
} from 'lucide-react';
import type { Lesson, QuizAttempt } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { UI_STRINGS } from '../i18n/uiStrings';
import { PASS_PERCENTAGE, calculateQuizResult, type QuizCalculationResult } from '../utils/progressStore';
import { LESSON_TENGLISH } from '../i18n/lessonTranslations';
import { RichText } from './RichText';

interface Props {
  lesson: Lesson;
  language: LanguageMode;
  existingAttempt?: QuizAttempt;
  hasNextLesson: boolean;
  onSubmitQuiz: (answers: Record<string, number>) => QuizCalculationResult;
  onOpenRevision: () => void;
  onNextLesson: () => void;
}

export function QuizEngine({
  lesson,
  language,
  existingAttempt,
  hasNextLesson,
  onSubmitQuiz,
  onOpenRevision,
  onNextLesson,
}: Props) {
  const ui = UI_STRINGS[language];
  const [answers, setAnswers] = useState<Record<string, number>>(existingAttempt?.answers || {});
  const [submittedResult, setSubmittedResult] = useState<QuizCalculationResult | null>(
    existingAttempt ? calculateQuizResult(lesson, existingAttempt.answers) : null
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAllQuestions, setShowAllQuestions] = useState(Boolean(existingAttempt));

  useEffect(() => {
    setAnswers(existingAttempt?.answers || {});
    setSubmittedResult(existingAttempt ? calculateQuizResult(lesson, existingAttempt.answers) : null);
    setCurrentIdx(0);
    setShowAllQuestions(Boolean(existingAttempt));
  }, [lesson.id]);

  const answeredCount = lesson.quiz.filter((q) => typeof answers[q.id] === 'number').length;
  const allAnswered = answeredCount === lesson.quiz.length;

  const handleSelect = (questionId: string, optionIndex: number) => {
    // Lock choice once selected so learner gets honest instant feedback right away
    if (submittedResult || typeof answers[questionId] === 'number') return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    const res = onSubmitQuiz(answers);
    setSubmittedResult(res);
    setShowAllQuestions(true);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmittedResult(null);
    setCurrentIdx(0);
    setShowAllQuestions(false);
  };

  const currentQuestion = lesson.quiz[currentIdx] || lesson.quiz[0];
  const quizTl = language === 'tenglish' ? LESSON_TENGLISH[lesson.id]?.quizTranslations : undefined;

  const renderQuestionCard = (q: Lesson['quiz'][number], qIdx: number) => {
    const tq = quizTl?.[qIdx];
    const promptText = tq?.prompt || q.prompt;
    const optionList = tq?.options || q.options;
    const explanationText = tq?.explanation || q.explanation;

    const selected = answers[q.id];
    const isRevealed = Boolean(submittedResult) || typeof selected === 'number';
    const isCorrect = selected === q.correctIndex;
    const selectedLetter = typeof selected === 'number' && selected >= 0 ? String.fromCharCode(65 + selected) : '-';
    const correctLetter = String.fromCharCode(65 + q.correctIndex);

    return (
      <div
        key={q.id}
        style={{
          border: '1px solid var(--border-subtle)',
          borderRadius: 12,
          padding: 18,
          backgroundColor: '#fdfbf7',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            Question {qIdx + 1} of {lesson.quiz.length} · {q.conceptTag}
          </span>
          {isRevealed && (
            <span className={`pill-tag ${isCorrect ? 'pill-emerald' : 'pill-coral'}`}>
              {isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              {isCorrect
                ? language === 'tenglish'
                  ? 'Correct!'
                  : 'Correct'
                : language === 'tenglish'
                  ? 'Wrong Answer'
                  : 'Wrong Answer'}
            </span>
          )}
        </div>

        <p style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: 14 }}>
          <RichText text={promptText} />
        </p>

        <div style={{ display: 'grid', gap: 8 }}>
          {optionList.map((opt, optIdx) => {
            let cls = 'quiz-option';
            if (isRevealed) {
              if (optIdx === q.correctIndex) cls += ' is-correct';
              else if (optIdx === selected) cls += ' is-wrong';
            } else if (selected === optIdx) {
              cls += ' is-selected';
            }

            return (
              <button
                key={`${q.id}-opt-${optIdx}`}
                type="button"
                className={cls}
                onClick={() => handleSelect(q.id, optIdx)}
                disabled={isRevealed}
              >
                <span style={{ fontWeight: 700, minWidth: 22 }}>{String.fromCharCode(65 + optIdx)}.</span>
                <span>
                  <RichText text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        {isRevealed && (
          <div
            role="status"
            style={{
              marginTop: 12,
              padding: '12px 14px',
              borderRadius: 10,
              backgroundColor: isCorrect ? 'var(--accent-emerald-soft)' : 'var(--accent-coral-soft)',
              borderLeft: `4px solid ${isCorrect ? 'var(--accent-emerald)' : 'var(--accent-coral)'}`,
              fontSize: '0.94rem',
              display: 'grid',
              gap: 4,
            }}
          >
            <strong>
              {isCorrect
                ? language === 'tenglish'
                  ? `Super! Meeru ${selectedLetter} select chesaru — Idi Correct Answer!`
                  : `You selected ${selectedLetter} — That is Right!`
                : language === 'tenglish'
                  ? `Meeru ${selectedLetter} select chesaru (Wrong Answer) — Correct Answer: ${correctLetter}`
                  : `You selected ${selectedLetter} (Wrong Answer) — Correct Answer is ${correctLetter}`}
            </strong>
            <div>
              <strong>{language === 'tenglish' ? 'Ela Vachindi (Short Explanation): ' : 'Why: '}</strong>
              <RichText text={explanationText} />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="surface-card" aria-label={`Day ${lesson.day} Quiz`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <div>
          <span className="pill-tag pill-sky">Quick Check · {lesson.quiz.length} Questions</span>
          <h3 style={{ marginTop: 8, fontSize: '1.25rem' }}>
            {ui.quizTitlePrefix} {lesson.day} Quiz ({ui.quizPassLabel})
          </h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {answeredCount} / {lesson.quiz.length} answered
          </span>
          {!submittedResult && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowAllQuestions((v) => !v)}
            >
              <ListChecks size={15} /> {showAllQuestions ? '1-by-1 Focus' : 'View All 10'}
            </button>
          )}
        </div>
      </div>

      <div className="progress-track" style={{ marginBottom: 20 }}>
        <div
          className="progress-fill"
          style={{
            transform: `scaleX(${lesson.quiz.length > 0 ? answeredCount / lesson.quiz.length : 0})`,
          }}
        />
      </div>

      {submittedResult && (
        <div
          className={submittedResult.passed ? 'analogy-box' : 'mistake-box'}
          style={{
            backgroundColor: submittedResult.passed ? 'var(--accent-emerald-soft)' : 'var(--accent-coral-soft)',
            borderColor: submittedResult.passed ? '#9ddbc2' : '#f2b4bc',
            borderLeftColor: submittedResult.passed ? 'var(--accent-emerald)' : 'var(--accent-coral)',
            marginBottom: 20,
          }}
          role="status"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <strong style={{ fontSize: '1.12rem' }}>
                Score: {submittedResult.score} / {submittedResult.total} ({submittedResult.percentage}%) —{' '}
                {submittedResult.passed ? 'Lesson Completed!' : `Need ${PASS_PERCENTAGE}% to Complete`}
              </strong>
              <p style={{ marginTop: 4, fontSize: '0.94rem' }}>
                {submittedResult.wrongQuestions.length === 0
                  ? language === 'tenglish'
                    ? 'Super! Anni questions correct ga chepparu.'
                    : 'Awesome job! You got every single question right.'
                  : language === 'tenglish'
                    ? `${submittedResult.wrongQuestions.length} incorrect answer(s) Revision tab lo save ayyayi.`
                    : `${submittedResult.wrongQuestions.length} incorrect answer(s) saved to your Revision tab.`}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleRetake}>
                <RotateCcw size={15} /> {ui.retakeQuizBtn}
              </button>
              {submittedResult.wrongQuestions.length > 0 && (
                <button type="button" className="btn btn-amber btn-sm" onClick={onOpenRevision}>
                  <BookOpenCheck size={15} /> {ui.reviewMistakesBtn}
                </button>
              )}
              {submittedResult.passed && hasNextLesson && (
                <button type="button" className="btn btn-emerald btn-sm" onClick={onNextLesson}>
                  {ui.nextLessonBtn} <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {showAllQuestions ? (
        <div style={{ display: 'grid', gap: 16 }}>
          {lesson.quiz.map((q, idx) => renderQuestionCard(q, idx))}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {renderQuestionCard(currentQuestion, currentIdx)}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={15} /> Previous
            </button>

            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {lesson.quiz.map((q, idx) => {
                const picked = answers[q.id];
                const isAnswered = typeof picked === 'number';
                const rightChoice = isAnswered && picked === q.correctIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    aria-label={`Jump to question ${idx + 1}`}
                    onClick={() => setCurrentIdx(idx)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      border: idx === currentIdx ? '2px solid var(--bg-ink)' : '1px solid var(--border-strong)',
                      backgroundColor: !isAnswered
                        ? '#ffffff'
                        : rightChoice
                          ? 'var(--accent-emerald-soft)'
                          : 'var(--accent-coral-soft)',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {currentIdx < lesson.quiz.length - 1 ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setCurrentIdx((i) => Math.min(lesson.quiz.length - 1, i + 1))}
              >
                Next <ArrowRight size={15} />
              </button>
            ) : (
              <button type="button" className="btn btn-amber" disabled={!allAnswered} onClick={handleSubmit}>
                {ui.submitQuizBtn}
              </button>
            )}
          </div>
        </div>
      )}

      {showAllQuestions && !submittedResult && (
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {allAnswered
              ? language === 'tenglish'
                ? 'Anni questions answer chesaru — score save cheyataniki submit cheyandi!'
                : 'All questions answered! Submit to save your score and progress.'
              : `${lesson.quiz.length - answeredCount} left to answer.`}
          </span>
          <button type="button" className="btn btn-amber" disabled={!allAnswered} onClick={handleSubmit}>
            {ui.submitQuizBtn}
          </button>
        </div>
      )}
    </section>
  );
}
