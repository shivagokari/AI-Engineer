import { useEffect, useState } from 'react';
import { Play, CheckCircle2, RotateCcw, Lightbulb, Eye, Shield } from 'lucide-react';
import type { PracticeExercise } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { UI_STRINGS } from '../i18n/uiStrings';
import { runPythonSafely, verifyPracticeOutput, type PythonRunResult } from '../utils/pythonRunner';
import { RichText } from './RichText';

interface Props {
  lessonId: string;
  practice: PracticeExercise;
  language: LanguageMode;
  isCompleted: boolean;
  onPracticePassed: (lessonId: string) => void;
}

export function PythonSandbox({ lessonId, practice, language, isCompleted, onPracticePassed }: Props) {
  const ui = UI_STRINGS[language];
  const [code, setCode] = useState(practice.starterCode);
  const [result, setResult] = useState<PythonRunResult | null>(null);
  const [verification, setVerification] = useState<{ passed: boolean; missing: string[] } | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(practice.starterCode);
    setResult(null);
    setVerification(null);
    setShowHint(false);
  }, [lessonId, practice.starterCode]);

  const handleRun = () => {
    const run = runPythonSafely(code);
    setResult(run);
    const check = verifyPracticeOutput(run, practice.expectedOutputContains);
    setVerification(check);
    if (check.passed) {
      onPracticePassed(lessonId);
    }
  };

  return (
    <section className="surface-card" aria-label="Python Practice Sandbox">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <div>
          <span className="pill-tag pill-emerald">
            <Shield size={14} /> {ui.sandboxBadge}
          </span>
          <h3 style={{ marginTop: 8, fontSize: '1.15rem' }}>{practice.title}</h3>
        </div>
        {isCompleted && (
          <span className="pill-tag pill-emerald">
            <CheckCircle2 size={14} /> {language === 'tenglish' ? 'Practice Complete (+25 XP)' : 'Practice Completed (+25 XP)'}
          </span>
        )}
      </div>

      <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
        <RichText text={practice.prompt} />
      </p>

      <label htmlFor={`py-editor-${lessonId}`} style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 6 }}>
        {language === 'tenglish'
          ? 'Python Editor (browser lo ne safe ga run avuthundi — OS imports block chesam):'
          : 'Python Code Editor (runs safely in-browser with OS imports blocked & loop protection):'}
      </label>
      <textarea
        id={`py-editor-${lessonId}`}
        className="code-editor"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
      />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
        <button type="button" className="btn btn-amber" onClick={handleRun}>
          <Play size={16} /> {ui.runPythonBtn}
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
          <Lightbulb size={15} /> {showHint ? ui.hideHintBtn : ui.showHintBtn}
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCode(practice.solutionCode)}>
          <Eye size={15} /> {ui.loadSolutionBtn}
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setCode(practice.starterCode);
            setResult(null);
            setVerification(null);
          }}
        >
          <RotateCcw size={15} /> {ui.resetAnimBtn}
        </button>
      </div>

      {showHint && (
        <div className="analogy-box" style={{ marginTop: 12 }}>
          <strong>Hint:</strong> <RichText text={practice.hint} />
        </div>
      )}

      {result && (
        <div style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span>Output Console ({result.durationMs} ms)</span>
            {verification && (
              <span className={`pill-tag ${verification.passed ? 'pill-emerald' : 'pill-coral'}`}>
                {verification.passed
                  ? language === 'tenglish'
                    ? 'Exercise Check Passed!'
                    : 'Exercise Check Passed'
                  : language === 'tenglish'
                    ? 'Output Inka Complete Avvaledu'
                    : 'Output Check Incomplete'}
              </span>
            )}
          </div>
          <pre className={`output-console ${result.ok ? '' : 'is-error'}`}>
            {result.ok ? result.stdout || '(No output printed)' : `${result.stdout ? `${result.stdout}\n` : ''}${result.stderr}`}
          </pre>
          {verification && !verification.passed && result.ok && (
            <p style={{ marginTop: 8, fontSize: '0.88rem', color: 'var(--accent-coral)' }}>
              {practice.verifyNote} Missing expected text: {verification.missing.join(', ')}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
