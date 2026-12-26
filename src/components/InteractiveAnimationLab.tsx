import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Sparkles,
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

  const statusColor = (status: 'neutral' | 'good' | 'warn' | 'bad', isActive: boolean) => {
    if (!isActive) return { bg: '#0b111a', border: '#243247', accent: '#9ab0c9' };
    if (status === 'good') return { bg: '#0f2d22', border: '#10b981', accent: '#6ee7b7' };
    if (status === 'warn') return { bg: '#2c210b', border: '#f59e0b', accent: '#fcd34d' };
    if (status === 'bad') return { bg: '#35141a', border: '#ef4444', accent: '#fda4af' };
    return { bg: '#162436', border: '#60a5fa', accent: '#93c5fd' };
  };

  return (
    <section className="surface-card" aria-label={title}>
      <div style={{ marginBottom: 14 }}>
        <span className="pill-tag pill-sky">
          <Sparkles size={13} /> {ui.interactiveLabBadge}
        </span>
        <h3 style={{ marginTop: 8, fontSize: '1.18rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: 4 }}>{caption}</p>
      </div>

      <div className="anim-stage" style={{ display: 'grid', gap: 16 }}>
        {/* Clickable "If I do this option, what happens?" buttons */}
        <div>
          <div style={{ fontSize: '0.84rem', color: '#cbd5e1', fontWeight: 600, marginBottom: 8 }}>
            {ui.whatIfPrompt}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {scenarios.map((sc) => {
              const isSelected = sc.id === activeScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  className={`btn btn-sm ${isSelected ? 'btn-amber' : 'btn-secondary'}`}
                  onClick={() => selectScenario(sc.id)}
                >
                  <RichText text={sc.buttonLabel} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Playback Controls */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button type="button" className="btn btn-emerald btn-sm" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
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
            <StepForward size={15} /> {ui.stepNextBtn} ({activeStep + 1}/{activeScenario.steps.length})
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setPlaying(false);
              setActiveStep(0);
            }}
          >
            <RotateCcw size={15} /> {ui.resetAnimBtn}
          </button>
          <span className="pill-tag pill-amber">{activeScenario.summaryBadge}</span>
        </div>

        {/* Animated 4-Stage Internal Pipeline */}
        <div className="pipeline-grid" aria-live="polite">
          {activeScenario.steps.map((step, idx) => {
            const reached = idx <= activeStep;
            const isCurrent = idx === activeStep;
            const colors = statusColor(step.status, reached);
            return (
              <div key={step.boxTitle} style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveStep(idx);
                  }}
                  className={`pipeline-node ${isCurrent ? 'is-pulse' : ''}`}
                  style={{
                    backgroundColor: colors.bg,
                    borderColor: colors.border,
                    opacity: reached ? 1 : 0.45,
                  }}
                >
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, color: colors.accent }}>{step.boxTitle}</div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#ffffff',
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

        {/* Clear Narration Box */}
        <div
          style={{
            backgroundColor: '#0b111a',
            borderRadius: 10,
            padding: '12px 14px',
            borderLeft: '4px solid #f59e0b',
          }}
        >
          <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#fcd34d', marginBottom: 4 }}>
            {ui.happeningInsideLabel}
          </div>
          <div style={{ fontSize: '0.95rem', color: '#f3f6fa' }}>
            <RichText text={currentStepObj.narration} />
          </div>
        </div>

        {/* Specialized Interactive Hands-On Widgets */}
        {kind === 'llm-tokens' && <LlmTokensWidget language={language} />}
        {kind === 'rag-vectors' && <RagVectorsWidget language={language} />}
        {kind === 'agent-react' && <AgentApprovalWidget language={language} />}
        {kind === 'eval-gate' && <EvalGateWidget language={language} />}
        {kind === 'backend-deploy' && <BackendRateWidget language={language} />}
        {kind === 'security-firewall' && <SecurityTesterWidget language={language} />}
      </div>
    </section>
  );
}

function LlmTokensWidget({ language }: { language: LanguageMode }) {
  const [text, setText] = useState('AI nerchukovadam chala easy!');
  const [temperature, setTemperature] = useState(0.2);

  const tokens = useMemo(() => {
    return text
      .trim()
      .split(/(\s+|[.,!?;:])/)
      .filter((part) => part.trim().length > 0)
      .flatMap((word) => (word.length > 7 ? [word.slice(0, 5), word.slice(5)] : [word]));
  }, [text]);

  const palette = ['#fcd34d', '#6ee7b7', '#93c5fd', '#fda4af', '#c4b5fd'];
  const candidates =
    temperature <= 0.3
      ? [
          { word: 'Paris', pct: 91 },
          { word: 'Lyon', pct: 6 },
          { word: 'Marseille', pct: 3 },
        ]
      : temperature <= 0.7
        ? [
            { word: 'Paris', pct: 68 },
            { word: 'Lyon', pct: 20 },
            { word: 'Marseille', pct: 12 },
          ]
        : [
            { word: 'Paris', pct: 42 },
            { word: 'Lyon', pct: 31 },
            { word: 'Marseille', pct: 27 },
          ];

  return (
    <div style={{ background: '#0b111a', borderRadius: 10, padding: 12, display: 'grid', gap: 10 }}>
      <label htmlFor="token-input" style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
        {language === 'tenglish'
          ? `Mee sentence type cheyandi (${tokens.length} tokens ga cut avuthundi):`
          : `Type any sentence (${tokens.length} estimated tokens):`}
      </label>
      <input
        id="token-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #35465e', background: '#111926', color: '#fff' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tokens.map((tok, i) => (
          <span key={`${tok}-${i}`} className="token-chip" style={{ backgroundColor: palette[i % palette.length] }}>
            {tok}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <label htmlFor="temp-slider" style={{ fontSize: '0.83rem', color: '#e2e8f0' }}>
          Temperature: <strong>{temperature.toFixed(1)}</strong>{' '}
          {temperature <= 0.3
            ? language === 'tenglish'
              ? '(Strict / Exact)'
              : '(Predictable)'
            : language === 'tenglish'
              ? '(Creative / Varied)'
              : '(Creative)'}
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
      {candidates.map((c) => (
        <div key={c.word} style={{ display: 'grid', gridTemplateColumns: '85px minmax(0, 1fr) 42px', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#e2e8f0' }}>{c.word}</span>
          <div style={{ height: 9, background: '#1e293b', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: `${c.pct}%`, height: '100%', background: '#f59e0b' }} />
          </div>
          <span style={{ fontSize: '0.78rem', color: '#94a3b8', textAlign: 'right' }}>{c.pct}%</span>
        </div>
      ))}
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
    <div style={{ background: '#0b111a', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
          {language === 'tenglish' ? 'Search Mode Try Cheyandi:' : 'Compare Search Mode:'}
        </span>
        <button type="button" className={`btn btn-sm ${mode === 'vector' ? 'btn-amber' : 'btn-secondary'}`} onClick={() => setMode('vector')}>
          Vector Only
        </button>
        <button type="button" className={`btn btn-sm ${mode === 'hybrid' ? 'btn-emerald' : 'btn-secondary'}`} onClick={() => setMode('hybrid')}>
          Hybrid (Vector + BM25)
        </button>
      </div>
      {ranked.map((r, i) => (
        <div key={r.id} style={{ fontSize: '0.84rem', color: i === 0 ? '#6ee7b7' : '#94a3b8' }}>
          #{i + 1}: {r.label}
        </div>
      ))}
    </div>
  );
}

function AgentApprovalWidget({ language }: { language: LanguageMode }) {
  const [approved, setApproved] = useState(false);
  return (
    <div style={{ background: '#0b111a', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <span style={{ fontSize: '0.84rem', color: approved ? '#6ee7b7' : '#fcd34d' }}>
        {approved
          ? language === 'tenglish'
            ? 'Human Approved! Risky email safe ga send ayyindi.'
            : 'Human Approved! Risky action completed safely.'
          : language === 'tenglish'
            ? 'Agent risky action mundu aagindi — mee approval kosam wait chestundi:'
            : 'Agent paused before risky action — waiting for your approval:'}
      </span>
      <button type="button" className={`btn btn-sm ${approved ? 'btn-secondary' : 'btn-emerald'}`} onClick={() => setApproved((a) => !a)}>
        <CheckCircle2 size={14} /> {approved ? 'Reset Gate' : language === 'tenglish' ? 'Approve Action' : 'Approve Action'}
      </button>
    </div>
  );
}

function EvalGateWidget({ language }: { language: LanguageMode }) {
  const [threshold, setThreshold] = useState(85);
  const score = 82;
  const pass = score >= threshold;
  return (
    <div style={{ background: '#0b111a', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <label htmlFor="eval-slider" style={{ fontSize: '0.83rem', color: '#e2e8f0' }}>
          {language === 'tenglish' ? `CI Gate Minimum Score: ${threshold}%` : `CI Gate Threshold: ${threshold}%`}
        </label>
        <input id="eval-slider" type="range" min="70" max="95" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
      </div>
      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: pass ? '#6ee7b7' : '#fda4af' }}>
        {pass ? `Candidate 82% >= ${threshold}% -> PASS` : `Candidate 82% < ${threshold}% -> DEPLOY BLOCKED`}
      </div>
    </div>
  );
}

function BackendRateWidget({ language }: { language: LanguageMode }) {
  const [count, setCount] = useState(0);
  return (
    <div style={{ background: '#0b111a', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <button type="button" className="btn btn-amber btn-sm" onClick={() => setCount((c) => c + 1)}>
        {language === 'tenglish' ? `API Call Pampandi (${count}/3 free)` : `Send API Request (${count}/3)`}
      </button>
      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: count > 3 ? '#fda4af' : '#6ee7b7' }}>
        {count > 3 ? '429 RATE LIMITED!' : `200 OK (${count}/3)`}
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
    <div style={{ background: '#0b111a', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAttack((a) => !a)}>
        {attack
          ? language === 'tenglish'
            ? 'Test: Normal Question Pampandi'
            : 'Test Normal Input'
          : language === 'tenglish'
            ? 'Test: Hacker Injection Pampandi'
            : 'Test Injection Attack'}
      </button>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', fontWeight: 700, color: attack ? '#fda4af' : '#6ee7b7' }}>
        {attack ? <ShieldAlert size={16} /> : <ShieldCheck size={16} />}
        {attack ? 'BLOCKED BY INPUT GUARDRAIL' : 'ALLOWED SAFELY'}
      </span>
    </div>
  );
}
