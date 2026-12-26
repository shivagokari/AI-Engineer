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
  exampleCode: string;
  language: LanguageMode;
  isCompleted: boolean;
  onPracticePassed: (lessonId: string) => void;
}

/**
 * freeCodeCamp-style 3-Box Practice Workspace:
 * Box 1: How to Write (Example + Task)
 * Box 2: Write Here (Editable Code Box)
 * Box 3: Output (What Prints + Congrats / Exact Mistake Check)
 */
export function PythonSandbox({
  lessonId,
  practice,
  exampleCode,
  language,
  isCompleted,
  onPracticePassed,
}: Props) {
  const ui = UI_STRINGS[language];
  const te = language === 'tenglish';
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
    <section aria-label="3-Box Python Practice Workspace" style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h3 style={{ fontSize: '1.22rem' }}>{practice.title}</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: 2 }}>
            {te
              ? 'Box 1 lo ela rayalo chudandi -> Box 2 lo meeru type cheyandi -> Box 3 lo result print avuthundi!'
              : 'Box 1 shows how to write it -> Box 2 is where you type -> Box 3 prints your output!'}
          </p>
        </div>
        {isCompleted && (
          <span className="pill-tag pill-emerald">
            <CheckCircle2 size={14} /> {te ? 'Practice Done (+25 XP)' : 'Practice Completed (+25 XP)'}
          </span>
        )}
      </div>

      <div className="fcc-three-box">
        {/* BOX 1: How to Write */}
        <div className="fcc-box">
          <div className="fcc-box-head">
            {te ? '1. Ela Rayali (How to Write)' : '1. How to Write (Guide)'}
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>
            <RichText text={practice.prompt} />
          </p>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {te ? 'Example Pattern:' : 'Example Pattern:'}
          </div>
          <pre className="code-block" style={{ margin: 0, fontSize: '0.8rem', padding: '12px' }}>
            <code>{exampleCode}</code>
          </pre>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 'auto' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
              <Lightbulb size={14} /> {showHint ? ui.hideHintBtn : ui.showHintBtn}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCode(practice.solutionCode)}>
              <Eye size={14} /> {ui.loadSolutionBtn}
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
              <RotateCcw size={14} /> {ui.resetAnimBtn}
            </button>
          </div>
          {showHint && (
            <div className="analogy-box" style={{ margin: 0, padding: '10px 12px', fontSize: '0.86rem' }}>
              <strong>Hint:</strong> <RichText text={practice.hint} />
            </div>
          )}
        </div>

        {/* BOX 2: Write Here */}
        <div className="fcc-box">
          <label htmlFor={`py-editor-${lessonId}`} className="fcc-box-head">
            {te ? '2. Ikkada Mee Code Rayandi (Write Here)' : '2. Write Your Code Here'}
          </label>
          <textarea
            id={`py-editor-${lessonId}`}
            className="code-editor"
            style={{ flex: 1, minHeight: 230 }}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />
          <button type="button" className="btn btn-emerald" onClick={handleRun}>
            <Play size={16} /> {ui.runPythonBtn}
          </button>
        </div>

        {/* BOX 3: Printed Output + Check */}
        <div className="fcc-box">
          <div className="fcc-box-head">
            {te ? '3. Mee Output (Print Ikkada Vastundi)' : '3. Output (What Prints)'}
          </div>
          {!result ? (
            <div
              style={{
                flex: 1,
                borderRadius: 10,
                backgroundColor: '#131b27',
                color: '#94a3b8',
                padding: 14,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
              }}
            >
              {te
                ? 'Box 2 lo type chesi "Code Run & Check Cheyandi" click chesthe output ikkada print avuthundi...'
                : 'Type in Box 2 and click Run & Check to see your printed output here...'}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              <pre className={`output-console ${result.ok ? '' : 'is-error'}`} style={{ margin: 0, minHeight: 90 }}>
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
                    {te ? 'Shabash! Congratulations — Mee Code 100% Correct!' : 'Congratulations — Your Code Passed!'}
                  </strong>
                  <span style={{ fontSize: '0.88rem', color: '#064e3b' }}>
                    {te
                      ? 'Super! Meeru sarigga type chesaru (+25 XP saved). Ippudu Quiz try cheyandi!'
                      : 'Great job! (+25 XP saved). Now try the Quick Quiz!'}
                  </span>
                </div>
              )}

              {passed === false && diagnosis && (
                <div role="status" className="mistake-box" style={{ margin: 0, padding: '12px 14px', display: 'grid', gap: 4 }}>
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#9f1239', fontSize: '0.92rem' }}>
                    <AlertCircle size={16} /> {diagnosis.headline}
                  </strong>
                  <div style={{ fontSize: '0.86rem' }}>
                    <strong>{te ? 'Mistake Ekkada Undi: ' : 'Where the mistake is: '}</strong>
                    {diagnosis.where}
                  </div>
                  <div style={{ fontSize: '0.86rem' }}>
                    <strong>{te ? 'Ela Fix Cheyali: ' : 'How to fix it: '}</strong>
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
