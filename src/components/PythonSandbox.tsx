import { useEffect, useState } from 'react';
import { Play, CheckCircle2, RotateCcw, Lightbulb, Eye, AlertCircle } from 'lucide-react';
import type { PracticeExercise } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { UI_STRINGS } from '../i18n/uiStrings';
import {
  diagnosePythonMistake,
  runPythonSafely,
  verifyPracticeOutput,
  type MistakeDiagnosis,
  type PythonRunResult,
} from '../utils/pythonRunner';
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
  const [passed, setPassed] = useState<boolean | null>(null);
  const [diagnosis, setDiagnosis] = useState<MistakeDiagnosis | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(practice.starterCode);
    setResult(null);
    setPassed(null);
    setDiagnosis(null);
    setShowHint(false);
  }, [lessonId, practice.starterCode]);

  const handleRun = () => {
    const run = runPythonSafely(code);
    setResult(run);
    const check = verifyPracticeOutput(run, practice.expectedOutputContains);
    setPassed(check.passed);
    if (check.passed) {
      setDiagnosis(null);
      onPracticePassed(lessonId);
    } else {
      setDiagnosis(diagnosePythonMistake(code, run, practice.expectedOutputContains, language));
    }
  };

  return (
    <section className="surface-card" aria-label="Learn by Typing Python Workspace">
      <div className="fcc-split">
        {/* Left: Task Instructions (freeCodeCamp style) */}
        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              {ui.sandboxBadge}
            </span>
            {isCompleted && (
              <span className="pill-tag pill-emerald">
                <CheckCircle2 size={14} /> {language === 'tenglish' ? 'Done (+25 XP)' : 'Completed (+25 XP)'}
              </span>
            )}
          </div>

          <h3 style={{ fontSize: '1.2rem' }}>{practice.title}</h3>
          <p style={{ color: 'var(--text-primary)', fontSize: '0.98rem' }}>
            <RichText text={practice.prompt} />
          </p>

          <div style={{ background: 'var(--bg-canvas)', borderRadius: 10, padding: 12, border: '1px solid var(--border-subtle)', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <strong>{language === 'tenglish' ? 'Goal Check:' : 'Pass Criteria:'}</strong> {practice.verifyNote}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
                setPassed(null);
                setDiagnosis(null);
              }}
            >
              <RotateCcw size={15} /> {ui.resetAnimBtn}
            </button>
          </div>

          {showHint && (
            <div className="analogy-box" style={{ margin: 0 }}>
              <strong>Hint:</strong> <RichText text={practice.hint} />
            </div>
          )}
        </div>

        {/* Right: Typing Editor + Output + Congrats / Mistake Diagnosis */}
        <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
          <label htmlFor={`py-editor-${lessonId}`} style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {language === 'tenglish'
              ? 'Ikkada Mee Code Type Cheyandi (Type your Python here):'
              : 'Type Your Python Code Here:'}
          </label>
          <textarea
            id={`py-editor-${lessonId}`}
            className="code-editor"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />

          <button type="button" className="btn btn-emerald" onClick={handleRun}>
            <Play size={16} /> {ui.runPythonBtn}
          </button>

          {result && (
            <div style={{ display: 'grid', gap: 10 }}>
              <pre className={`output-console ${result.ok ? '' : 'is-error'}`} style={{ margin: 0 }}>
                {result.ok ? result.stdout || '(No output printed)' : `${result.stdout ? `${result.stdout}\n` : ''}${result.stderr}`}
              </pre>

              {passed && (
                <div
                  role="status"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 10,
                    backgroundColor: 'var(--accent-emerald-soft)',
                    borderLeft: '4px solid var(--accent-emerald)',
                    display: 'grid',
                    gap: 4,
                  }}
                >
                  <strong style={{ color: '#065f46', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={17} />
                    {language === 'tenglish'
                      ? 'Shabash! Congratulations — Mee Code 100% Correct!'
                      : 'Congratulations — Your Code Passed!'}
                  </strong>
                  <span style={{ fontSize: '0.9rem', color: '#064e3b' }}>
                    {language === 'tenglish'
                      ? 'Super! Meeru task ni sarigga complete chesaru (+25 XP saved). Ippudu kinda Quiz ki vellandi!'
                      : 'Great work typing and running this yourself (+25 XP saved). Continue to the Quick Quiz next!'}
                  </span>
                </div>
              )}

              {passed === false && diagnosis && (
                <div
                  role="status"
                  className="mistake-box"
                  style={{ margin: 0, display: 'grid', gap: 4 }}
                >
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#9f1239' }}>
                    <AlertCircle size={17} /> {diagnosis.headline}
                  </strong>
                  <div style={{ fontSize: '0.9rem' }}>
                    <strong>{language === 'tenglish' ? 'Mistake Ekkada Undi: ' : 'Where the mistake is: '}</strong>
                    {diagnosis.where}
                  </div>
                  <div style={{ fontSize: '0.9rem' }}>
                    <strong>{language === 'tenglish' ? 'Ela Fix Cheyali: ' : 'How to fix it: '}</strong>
                    {diagnosis.howToFix}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
