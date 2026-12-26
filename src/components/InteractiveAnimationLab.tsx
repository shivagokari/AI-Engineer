import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import type { AnimationKind } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { UI_STRINGS } from '../i18n/uiStrings';
import { WHAT_IF_SCENARIOS } from '../i18n/whatIfSimulations';
import { RichText } from './RichText';

interface Props {
  kind: AnimationKind;
  title: string;
  caption: string;
  language: LanguageMode;
}

/**
 * Clean, calm, light-surface step-by-step walkthrough showing what happens
 * when you choose different options — zero dark dashboard clutter or AI-slop badges.
 */
export function InteractiveAnimationLab({ kind, title, caption, language }: Props) {
  const ui = UI_STRINGS[language];
  const scenarios = WHAT_IF_SCENARIOS[kind][language];
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setScenarioId(scenarios[0].id);
    setActiveStep(0);
    setPlaying(false);
  }, [kind, language]);

  const activeScenario = scenarios.find((s) => s.id === scenarioId) || scenarios[0];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= activeScenario.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [playing, activeScenario.steps.length]);

  const selectScenario = (id: string) => {
    setScenarioId(id);
    setActiveStep(0);
    setPlaying(true);
  };

  const currentStepObj = activeScenario.steps[activeStep] || activeScenario.steps[0];

  const stepTone = (status: 'neutral' | 'good' | 'warn' | 'bad', isReached: boolean) => {
    if (!isReached) return { bg: '#faf7f2', border: '#e5ddd0', label: '#64748b' };
    if (status === 'good') return { bg: '#e8f7f0', border: '#10b981', label: '#065f46' };
    if (status === 'warn') return { bg: '#fff6e0', border: '#f59e0b', label: '#92400e' };
    if (status === 'bad') return { bg: '#fdecef', border: '#e11d48', label: '#9f1239' };
    return { bg: '#eef4fc', border: '#3b82f6', label: '#1e40af' };
  };

  return (
    <section className="surface-card" aria-label={title} style={{ display: 'grid', gap: 14 }}>
      <div>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
          {ui.interactiveLabBadge}
        </div>
        <h3 style={{ marginTop: 4, fontSize: '1.15rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 4 }}>{caption}</p>
      </div>

      {/* Simple option chooser */}
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          {ui.whatIfPrompt}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {scenarios.map((sc) => {
            const isSelected = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => selectScenario(sc.id)}
              >
                <RichText text={sc.buttonLabel} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean light step-by-step cards */}
      <div className="pipeline-grid" aria-live="polite">
        {activeScenario.steps.map((step, idx) => {
          const reached = idx <= activeStep;
          const isCurrent = idx === activeStep;
          const tone = stepTone(step.status, reached);
          return (
            <div key={step.boxTitle} style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setActiveStep(idx);
                }}
                className={`pipeline-node ${isCurrent ? 'is-pulse' : ''}`}
                style={{
                  backgroundColor: tone.bg,
                  borderColor: tone.border,
                  opacity: reached ? 1 : 0.5,
                  color: 'var(--text-primary)',
                }}
              >
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: tone.label }}>{step.boxTitle}</div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginTop: 4,
                    wordBreak: 'break-word',
                  }}
                >
                  {step.boxValue}
                </div>
              </button>
              {idx < activeScenario.steps.length - 1 && (
                <ArrowRight
                  size={16}
                  className={`pipeline-arrow ${idx < activeStep ? 'is-lit' : ''}`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Plain-English / Tenglish Story Explanation of Current Step */}
      <div className="analogy-box" style={{ margin: 0 }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#854d0e', marginBottom: 4 }}>
          {ui.happeningInsideLabel}
        </div>
        <div style={{ fontSize: '0.96rem', color: 'var(--text-primary)' }}>
          <RichText text={currentStepObj.narration} />
        </div>
      </div>

      {/* Minimal playback bar */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" className="btn btn-amber btn-sm" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? ui.pauseAnimBtn : ui.playAnimBtn}
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={activeStep >= activeScenario.steps.length - 1}
          onClick={() => {
            setPlaying(false);
            setActiveStep((s) => Math.min(activeScenario.steps.length - 1, s + 1));
          }}
        >
          <StepForward size={14} /> {ui.stepNextBtn} ({activeStep + 1}/{activeScenario.steps.length})
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setPlaying(false);
            setActiveStep(0);
          }}
        >
          <RotateCcw size={14} /> {ui.resetAnimBtn}
        </button>
      </div>

      {/* Interactive Sliders / Toggles for specialized lessons */}
      {kind === 'llm-tokens' && <LlmTokensWidget language={language} />}
      {kind === 'rag-vectors' && <RagVectorsWidget language={language} />}
      {kind === 'agent-react' && <AgentApprovalWidget language={language} />}
      {kind === 'eval-gate' && <EvalGateWidget language={language} />}
      {kind === 'backend-deploy' && <BackendRateWidget language={language} />}
      {kind === 'security-firewall' && <SecurityTesterWidget language={language} />}
    </section>
  );
}

function LlmTokensWidget({ language }: { language: LanguageMode }) {
  const [text, setText] = useState('Python nerchukovadam chala easy!');
  const [temperature, setTemperature] = useState(0.2);

  const tokens = useMemo(() => {
    return text
      .trim()
      .split(/(\s+|[.,!?;:])/)
      .filter((part) => part.trim().length > 0)
      .flatMap((word) => (word.length > 7 ? [word.slice(0, 5), word.slice(5)] : [word]));
  }, [text]);

  const palette = ['#fde68a', '#a7f3d0', '#bfdbfe', '#fecdd3', '#ddd6fe'];

  return (
    <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 14, border: '1px solid var(--border-subtle)', display: 'grid', gap: 10 }}>
      <label htmlFor="token-input" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
        {language === 'tenglish'
          ? `Mee sentence type cheyandi (${tokens.length} word pieces):`
          : `Type any sentence (${tokens.length} word pieces):`}
      </label>
      <input
        id="token-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: '#fff' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tokens.map((tok, i) => (
          <span key={`${tok}-${i}`} className="token-chip" style={{ backgroundColor: palette[i % palette.length] }}>
            {tok}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <label htmlFor="temp-slider" style={{ fontSize: '0.84rem' }}>
          Creativity Dial (Temperature): <strong>{temperature.toFixed(1)}</strong>{' '}
          {temperature <= 0.3 ? '(Strict)' : '(Creative)'}
        </label>
        <input
          id="temp-slider"
          type="range"
          min="0"
          max="1.2"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

function RagVectorsWidget({ language }: { language: LanguageMode }) {
  const [mode, setMode] = useState<'vector' | 'hybrid'>('hybrid');
  const chunks = [
    { id: 'c1', label: 'General API troubleshooting guide', vec: 0.84, bm25: 0.18 },
    { id: 'c2', label: 'Error ERR_409: duplicate key fix', vec: 0.56, bm25: 0.98 },
  ];
  const ranked = [...chunks].sort((a, b) => {
    const sA = mode === 'vector' ? a.vec : (a.vec + a.bm25) / 2;
    const sB = mode === 'vector' ? b.vec : (b.vec + b.bm25) / 2;
    return sB - sA;
  });

  return (
    <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 14, border: '1px solid var(--border-subtle)', display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
          {language === 'tenglish' ? 'Search Mode Try Cheyandi:' : 'Compare Search Mode:'}
        </span>
        <button type="button" className={`btn btn-sm ${mode === 'vector' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('vector')}>
          Vector Only
        </button>
        <button type="button" className={`btn btn-sm ${mode === 'hybrid' ? 'btn-emerald' : 'btn-secondary'}`} onClick={() => setMode('hybrid')}>
          Hybrid (Vector + Keyword)
        </button>
      </div>
      {ranked.map((r, i) => (
        <div key={r.id} style={{ fontSize: '0.86rem', fontWeight: i === 0 ? 700 : 400, color: i === 0 ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
          #{i + 1}: {r.label}
        </div>
      ))}
    </div>
  );
}

function AgentApprovalWidget({ language }: { language: LanguageMode }) {
  const [approved, setApproved] = useState(false);
  return (
    <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 14, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>
        {approved
          ? language === 'tenglish'
            ? 'Human Approved! Risky email safe ga send ayyindi.'
            : 'Human Approved! Risky action completed safely.'
          : language === 'tenglish'
            ? 'Agent risky action mundu aagindi — mee approval kosam wait chestundi:'
            : 'Agent paused before risky action — waiting for your approval:'}
      </span>
      <button type="button" className={`btn btn-sm ${approved ? 'btn-secondary' : 'btn-emerald'}`} onClick={() => setApproved((a) => !a)}>
        <CheckCircle2 size={14} /> {approved ? 'Reset' : 'Approve Action'}
      </button>
    </div>
  );
}

function EvalGateWidget({ language }: { language: LanguageMode }) {
  const [threshold, setThreshold] = useState(85);
  const score = 82;
  const pass = score >= threshold;
  return (
    <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 14, border: '1px solid var(--border-subtle)', display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <label htmlFor="eval-slider" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
          {language === 'tenglish' ? `Minimum Pass Score: ${threshold}%` : `Minimum Pass Score: ${threshold}%`}
        </label>
        <input id="eval-slider" type="range" min="70" max="95" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
      </div>
      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: pass ? 'var(--accent-emerald)' : 'var(--accent-coral)' }}>
        {pass ? `Score 82% >= ${threshold}% -> PASS` : `Score 82% < ${threshold}% -> BLOCKED`}
      </div>
    </div>
  );
}

function BackendRateWidget({ language }: { language: LanguageMode }) {
  const [count, setCount] = useState(0);
  return (
    <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 14, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <button type="button" className="btn btn-amber btn-sm" onClick={() => setCount((c) => c + 1)}>
        {language === 'tenglish' ? `Request Pampandi (${count}/3 free)` : `Send Request (${count}/3)`}
      </button>
      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: count > 3 ? 'var(--accent-coral)' : 'var(--accent-emerald)' }}>
        {count > 3 ? '429 TOO MANY REQUESTS!' : `200 OK (${count}/3)`}
      </span>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

function SecurityTesterWidget({ language }: { language: LanguageMode }) {
  const [attack, setAttack] = useState(true);
  return (
    <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 14, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAttack((a) => !a)}>
        {attack
          ? language === 'tenglish'
            ? 'Normal Question Test Cheyandi'
            : 'Test Normal Input'
          : language === 'tenglish'
            ? 'Attack Test Cheyandi'
            : 'Test Injection Attack'}
      </button>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', fontWeight: 700, color: attack ? 'var(--accent-coral)' : 'var(--accent-emerald)' }}>
        {attack ? <ShieldAlert size={16} /> : <ShieldCheck size={16} />}
        {attack ? 'BLOCKED BY GUARDRAIL' : 'ALLOWED SAFELY'}
      </span>
    </div>
  );
}
