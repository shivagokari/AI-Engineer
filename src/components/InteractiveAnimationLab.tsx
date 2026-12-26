import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import type { AnimationKind } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { DAY_SPECIFIC_SCENARIOS, WHAT_IF_SCENARIOS } from '../i18n/whatIfSimulations';
import { RichText } from './RichText';

interface Props {
  lessonId: string;
  kind: AnimationKind;
  title: string;
  caption: string;
  language: LanguageMode;
}

/**
 * Simple, zero-confusion "Right Way vs Mistake" example card:
 * Click an option -> immediately see Code -> Output -> Short Reason in one glance.
 */
export function InteractiveAnimationLab({ lessonId, kind, title, language }: Props) {
  const scenarios =
    DAY_SPECIFIC_SCENARIOS[lessonId]?.[language] || WHAT_IF_SCENARIOS[kind][language];
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);

  useEffect(() => {
    setScenarioId(scenarios[0].id);
  }, [lessonId, kind, language]);

  const activeScenario = scenarios.find((s) => s.id === scenarioId) || scenarios[0];
  const firstStep = activeScenario.steps[0];
  const lastStep = activeScenario.steps[activeScenario.steps.length - 1];
  const isGood = lastStep.status === 'good';
  const te = language === 'tenglish';

  return (
    <section className="surface-card" aria-label={title} style={{ display: 'grid', gap: 14 }}>
      <div>
        <h3 style={{ fontSize: '1.12rem' }}>
          {te ? 'Click Chesi Difference Chudandi (Right vs Mistake)' : 'Click to Compare (Right vs Mistake)'}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 2 }}>
          {te
            ? 'Ye option click chesina daani code, output, inka enduku ala jarigindo simple ga chupistundi:'
            : 'Click any option below to see what happens in plain words:'}
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {scenarios.map((sc) => {
          const isSelected = sc.id === activeScenario.id;
          return (
            <button
              key={sc.id}
              type="button"
              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setScenarioId(sc.id)}
            >
              <RichText text={sc.buttonLabel} />
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12,
          alignItems: 'stretch',
        }}
      >
        <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'var(--bg-canvas)' }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {te ? 'MEERU RASINA CODE / INPUT' : 'WHAT YOU WROTE'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 600, marginTop: 6 }}>
            {firstStep.boxValue}
          </div>
        </div>

        <div
          style={{
            padding: 14,
            borderRadius: 10,
            border: `1px solid ${isGood ? '#9ddbc2' : '#f2b4bc'}`,
            background: isGood ? 'var(--accent-emerald-soft)' : 'var(--accent-coral-soft)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', fontWeight: 700, color: isGood ? '#065f46' : '#9f1239' }}>
            {isGood ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
            <ArrowRight size={13} />
            <span>{te ? 'SCREEN MEEDA OUTPUT' : 'WHAT HAPPENS'}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 700, marginTop: 6 }}>
            {lastStep.boxValue}
          </div>
        </div>
      </div>

      <div className="analogy-box" style={{ margin: 0, padding: '12px 14px', fontSize: '0.94rem' }}>
        <strong>{te ? 'Enduku Ila Ayyindi: ' : 'Why This Happened: '}</strong>
        <RichText text={lastStep.narration} />
      </div>
    </section>
  );
}
