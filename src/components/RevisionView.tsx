import { useState } from 'react';
import { CheckCircle2, RotateCcw, Eye, BookOpen, Sparkles } from 'lucide-react';
import type { Lesson, MistakeItem, UserProgress } from '../types/quest';
import { getDueMistakes } from '../utils/progressStore';

interface Props {
  progress: UserProgress;
  lessons: Lesson[];
  onReviewMistake: (questionId: string, remembered: boolean) => void;
  onOpenLesson: (lessonId: string) => void;
}

export function RevisionView({ progress, lessons, onReviewMistake, onOpenLesson }: Props) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [quizChoices, setQuizChoices] = useState<Record<string, number>>({});

  const dueMistakes = getDueMistakes(progress);
  const activeMistakes = progress.mistakes.filter((m) => !m.mastered);
  const masteredMistakes = progress.mistakes.filter((m) => m.mastered);

  const findLessonTitle = (lessonId: string) => {
    const found = lessons.find((l) => l.id === lessonId);
    return found ? `Day ${found.day}: ${found.title}` : lessonId;
  };

  const renderCard = (item: MistakeItem, isDue: boolean) => {
    const revealed = Boolean(revealedIds[item.questionId]);
    const picked = quizChoices[item.questionId];

    return (
      <div key={item.questionId} className="surface-card" style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className={`pill-tag ${isDue ? 'pill-coral' : 'pill-sky'}`}>
            {isDue ? 'Due for Review Now' : `Scheduled (${item.reviewCount}/2 recalls)`}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onOpenLesson(item.lessonId)}
          >
            <BookOpen size={14} /> {findLessonTitle(item.lessonId)}
          </button>
        </div>

        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Concept: {item.conceptTag}
          </div>
          <h3 style={{ marginTop: 4, fontSize: '1.06rem' }}>{item.prompt}</h3>
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          {item.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (revealed) {
              if (idx === item.correctIndex) cls += ' is-correct';
              else if (idx === picked) cls += ' is-wrong';
            } else if (picked === idx) {
              cls += ' is-selected';
            }
            return (
              <button
                key={`${item.questionId}-rev-${idx}`}
                type="button"
                className={cls}
                onClick={() => setQuizChoices((prev) => ({ ...prev, [item.questionId]: idx }))}
                disabled={revealed}
              >
                <span style={{ fontWeight: 700 }}>{String.fromCharCode(65 + idx)}.</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {!revealed ? (
          <div>
            <button
              type="button"
              className="btn btn-amber btn-sm"
              onClick={() => setRevealedIds((prev) => ({ ...prev, [item.questionId]: true }))}
            >
              <Eye size={15} /> Check &amp; Reveal Explanation
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            <div className="analogy-box" style={{ margin: 0 }}>
              <strong>Explanation:</strong> {item.explanation}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-emerald btn-sm"
                onClick={() => {
                  onReviewMistake(item.questionId, true);
                  setRevealedIds((p) => ({ ...p, [item.questionId]: false }));
                  setQuizChoices((p) => {
                    const copy = { ...p };
                    delete copy[item.questionId];
                    return copy;
                  });
                }}
              >
                <CheckCircle2 size={15} /> I Got It (+15 XP · Advance Spacing)
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  onReviewMistake(item.questionId, false);
                  setRevealedIds((p) => ({ ...p, [item.questionId]: false }));
                  setQuizChoices((p) => {
                    const copy = { ...p };
                    delete copy[item.questionId];
                    return copy;
                  });
                }}
              >
                <RotateCcw size={15} /> Practice Again Soon
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="ink-card">
        <span className="pill-tag pill-amber">Spaced-Repetition Revision System</span>
        <h2 style={{ marginTop: 10, fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>
          Turn Mistakes into Permanent Mastery
        </h2>
        <p style={{ color: '#d5dde7', marginTop: 8, maxWidth: '62ch' }}>
          Every missed quiz question lands here automatically. Recall a question twice across spaced intervals
          (1 day → 3 days → Mastered) to graduate it.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 16 }}>
          <span className="pill-tag pill-coral">Due Now: {dueMistakes.length}</span>
          <span className="pill-tag pill-amber">Active Queue: {activeMistakes.length}</span>
          <span className="pill-tag pill-emerald">Mastered from Mistakes: {masteredMistakes.length}</span>
        </div>
      </div>

      {activeMistakes.length === 0 ? (
        <div className="surface-card" style={{ textAlign: 'center', padding: 36 }}>
          <Sparkles size={28} style={{ color: 'var(--accent-emerald)', marginBottom: 8 }} />
          <h3>No Mistakes Pending Review</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8, maxWidth: '52ch', marginInline: 'auto' }}>
            {masteredMistakes.length > 0
              ? `Great work! You have mastered all ${masteredMistakes.length} previously missed question(s).`
              : 'Complete a daily lesson quiz to test your understanding. Any missed questions will appear right here for spaced review.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 16 }}>
          {dueMistakes.map((m) => renderCard(m, true))}
          {activeMistakes
            .filter((m) => !dueMistakes.some((d) => d.questionId === m.questionId))
            .map((m) => renderCard(m, false))}
        </div>
      )}
    </div>
  );
}
