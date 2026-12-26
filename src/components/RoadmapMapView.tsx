import { useState } from 'react';
import { Check, ArrowRight, Compass, Layers, Lock } from 'lucide-react';
import type { Lesson, RoadmapConcept, UserProgress } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { LESSON_TENGLISH } from '../i18n/lessonTranslations';
import { isLessonUnlocked } from '../utils/progressStore';
import {
  FOUNDATION_MILESTONES,
  ROADMAP_AREAS,
  ROADMAP_CONCEPTS,
  ROADMAP_PHASES,
  ROADMAP_THREE_RULES,
} from '../data/curriculum';

interface Props {
  progress: UserProgress;
  lessons: Lesson[];
  language: LanguageMode;
  onOpenLesson: (lessonId: string) => void;
  onToggleConcept: (conceptId: string) => void;
}

export function RoadmapMapView({ progress, lessons, language, onOpenLesson, onToggleConcept }: Props) {
  const [selectedAreaId, setSelectedAreaId] = useState<string>('llm');
  const [selectedConcept, setSelectedConcept] = useState<RoadmapConcept | null>(null);

  const masteredSet = new Set(progress.masteredConceptIds);
  const completedLessonsSet = new Set(progress.completedLessonIds);

  const areaConcepts = ROADMAP_CONCEPTS.filter((c) => c.areaId === selectedAreaId);
  const activeAreaMeta = ROADMAP_AREAS.find((a) => a.id === selectedAreaId) || ROADMAP_AREAS[0];

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* Visual 8x20 Matrix inspired by AI Engineer Roadmap */}
      <section className="matrix-card" aria-label="160-Concept AI Engineer Roadmap Matrix">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 18 }}>
          <div>
            <span className="pill-tag pill-amber">8 Areas · 20 Concepts Each · 160 Concepts</span>
            <h2 style={{ marginTop: 10, fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>
              {language === 'tenglish' ? '160-Concept Visual AI Engineer Map' : 'Interactive AI Engineer Roadmap Map'}
            </h2>
            <p style={{ color: '#c8d3e0', marginTop: 6, maxWidth: '64ch' }}>
              {language === 'tenglish'
                ? 'Ee grid lo ye box click chesina aa concept gurinchi chudachu, code lo vaadaka tick cheyachu, leda direct ga lesson open cheyachu!'
                : 'Click any tile to inspect the concept, mark it mastered after coding with it, or jump straight into its daily lesson.'}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fcd34d' }}>
              {progress.masteredConceptIds.filter((id) => !id.startsWith('fnd-')).length} / 160
            </div>
            <div style={{ fontSize: '0.84rem', color: '#b4c2d4' }}>Core Concepts Mastered</div>
          </div>
        </div>

        <div>
          {ROADMAP_AREAS.map((area) => {
            const concepts = ROADMAP_CONCEPTS.filter((c) => c.areaId === area.id);
            return (
              <div key={area.id} className="matrix-row">
                <button
                  type="button"
                  className="matrix-area-btn"
                  onClick={() => {
                    setSelectedAreaId(area.id);
                    setSelectedConcept(null);
                  }}
                >
                  <span style={{ color: '#fcd34d', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {area.numberLabel}
                  </span>
                  <span>{area.title}</span>
                </button>
                <div className="matrix-cells">
                  {concepts.map((c) => {
                    const isMastered = masteredSet.has(c.id);
                    const isSelected = selectedConcept?.id === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        title={`${c.number}. ${c.title}: ${c.summary}`}
                        aria-label={`${area.title} concept ${c.number}: ${c.title}`}
                        className={`matrix-cell ${isMastered ? 'is-mastered' : ''} ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => {
                          setSelectedAreaId(area.id);
                          setSelectedConcept(c);
                        }}
                      >
                        {c.number}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {selectedConcept && (
          <div
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 10,
              backgroundColor: '#182436',
              border: '1px solid #304561',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: '#fcd34d', fontWeight: 700 }}>
                {selectedConcept.tier === 'base' ? '01–10 · THE BASE' : '11–20 · PRODUCTION LEVEL'}
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 2 }}>
                {String(selectedConcept.number).padStart(2, '0')} · {selectedConcept.title}
              </div>
              <p style={{ color: '#d5e0ec', fontSize: '0.9rem', marginTop: 4 }}>{selectedConcept.summary}</p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onToggleConcept(selectedConcept.id)}
              >
                <Check size={15} /> {masteredSet.has(selectedConcept.id) ? 'Unmark Used' : 'Mark Used in Code'}
              </button>
              <button
                type="button"
                className="btn btn-amber btn-sm"
                disabled={!isLessonUnlocked(selectedConcept.lessonId, progress, lessons)}
                onClick={() => onOpenLesson(selectedConcept.lessonId)}
              >
                {isLessonUnlocked(selectedConcept.lessonId, progress, lessons) ? (
                  <>
                    Open Lesson <ArrowRight size={15} />
                  </>
                ) : (
                  <>
                    <Lock size={14} /> Complete Earlier Days First
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Phase 0 Foundations */}
      <section className="surface-card" aria-label="Phase 0 Foundations">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <div>
            <span className="pill-tag pill-emerald">Start Here · Weeks 1–2</span>
            <h3 style={{ marginTop: 8, fontSize: '1.25rem' }}>Phase 0: Zero-to-Ready Foundations</h3>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenLesson('day-01-python-zero')}>
            Open Day 1 Python Lesson <ArrowRight size={15} />
          </button>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {FOUNDATION_MILESTONES.map((item) => {
            const done = completedLessonsSet.has(item.lessonId) || masteredSet.has(item.id);
            const unlocked = isLessonUnlocked(item.lessonId, progress, lessons);
            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                  padding: '12px 14px',
                  borderRadius: 10,
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: done ? 'var(--accent-emerald-soft)' : '#fdfbf7',
                  opacity: unlocked ? 1 : 0.72,
                }}
              >
                <div>
                  <strong>{item.title}</strong>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 2 }}>{item.summary}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!unlocked}
                  onClick={() => onOpenLesson(item.lessonId)}
                >
                  {!unlocked ? (
                    <>
                      <Lock size={14} /> Locked
                    </>
                  ) : done ? (
                    <>
                      Review Lesson <ArrowRight size={14} />
                    </>
                  ) : (
                    <>
                      Start Lesson <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Area Inspector */}
      <section className="surface-card" aria-label={`${activeAreaMeta.title} Concept Checklist`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          <div>
            <span className="pill-tag pill-sky">{activeAreaMeta.code} · {activeAreaMeta.phaseLabel}</span>
            <h3 style={{ marginTop: 8, fontSize: '1.35rem' }}>{activeAreaMeta.title}: 20 Concepts</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{activeAreaMeta.tagline}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {ROADMAP_AREAS.map((a) => (
              <button
                key={a.id}
                type="button"
                className={`btn btn-sm ${a.id === selectedAreaId ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSelectedAreaId(a.id)}
              >
                {a.numberLabel} {a.title}
              </button>
            ))}
          </div>
        </div>

        <div className="two-col">
          {(['base', 'production'] as const).map((tier) => (
            <div key={tier} style={{ display: 'grid', gap: 8 }}>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                {tier === 'base' ? '01–10 · The Base (Learn & Ship First)' : '11–20 · Production Level'}
              </h4>
              {areaConcepts
                .filter((c) => c.tier === tier)
                .map((c) => {
                  const checked = masteredSet.has(c.id);
                  return (
                    <div
                      key={c.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 10,
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: checked ? 'var(--accent-emerald-soft)' : '#fdfbf7',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleConcept(c.id)}
                        aria-label={`Toggle ${c.title} mastered`}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 6,
                          border: checked ? '1px solid var(--accent-emerald)' : '1px solid var(--border-strong)',
                          backgroundColor: checked ? 'var(--accent-emerald)' : '#ffffff',
                          color: '#ffffff',
                          display: 'grid',
                          placeItems: 'center',
                          cursor: 'pointer',
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      >
                        {checked && <Check size={14} />}
                      </button>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                          {String(c.number).padStart(2, '0')}. {c.title}
                        </div>
                        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>{c.summary}</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        disabled={!isLessonUnlocked(c.lessonId, progress, lessons)}
                        onClick={() => onOpenLesson(c.lessonId)}
                      >
                        {isLessonUnlocked(c.lessonId, progress, lessons) ? 'Lesson' : <Lock size={13} />}
                      </button>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>

        <div className="ink-card" style={{ marginTop: 18, padding: 18 }}>
          <div style={{ fontSize: '0.78rem', color: '#fcd34d', fontWeight: 700 }}>BUILD THIS PROJECT</div>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 4 }}>{activeAreaMeta.buildThisTitle}</div>
          <p style={{ color: '#d8e1ec', fontSize: '0.9rem', marginTop: 4 }}>{activeAreaMeta.buildThisDescription}</p>
        </div>
      </section>

      {/* Suggested Phase Timeline + All 22 Daily Lessons */}
      <section className="two-col">
        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Compass size={18} />
            <h3>Suggested 6-Month Order</h3>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: '#fdfbf7',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-amber)' }}>
                  <span>{phase.label}</span>
                  <span>{phase.weeks}</span>
                </div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>{phase.title}</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>{phase.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Layers size={18} />
            <h3>All {lessons.length} Daily Quests</h3>
          </div>
          <div style={{ display: 'grid', gap: 8, maxHeight: 540, overflowY: 'auto', paddingRight: 4 }}>
            {lessons.map((lesson) => {
              const done = completedLessonsSet.has(lesson.id);
              const unlocked = isLessonUnlocked(lesson.id, progress, lessons);
              const attempt = progress.quizAttempts[lesson.id];
              const tl = language === 'tenglish' ? LESSON_TENGLISH[lesson.id] : undefined;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onOpenLesson(lesson.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: done ? 'var(--accent-emerald-soft)' : '#ffffff',
                    opacity: unlocked ? 1 : 0.65,
                    cursor: unlocked ? 'pointer' : 'not-allowed',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      Day {lesson.day} · {tl?.phaseBadge || lesson.phaseBadge}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>
                      {(tl?.title || lesson.title).replace(/`/g, '')}
                    </div>
                  </div>
                  <span className={`pill-tag ${done ? 'pill-emerald' : unlocked ? 'pill-sky' : ''}`}>
                    {done ? `Done (${attempt?.percentage ?? 100}%)` : unlocked ? (language === 'tenglish' ? 'Open Cheyi' : 'Open') : '🔒 Locked'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Rules */}
      <section className="three-col" aria-label="Three Roadmap Rules">
        {ROADMAP_THREE_RULES.map((rule, idx) => (
          <div key={rule.title} className="surface-card">
            <span className="pill-tag pill-amber">Rule {idx + 1}</span>
            <h3 style={{ marginTop: 10, fontSize: '1.08rem' }}>{rule.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 6 }}>{rule.detail}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
