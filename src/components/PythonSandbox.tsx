import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import { Play, CheckCircle2, RotateCcw, Lightbulb, AlertCircle, Trash2 } from 'lucide-react';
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
  theoryTips: string[];
  language: LanguageMode;
  isCompleted: boolean;
  onPracticePassed: (lessonId: string) => void;
}

/**
 * Ultra-clear 3-Box Practice Workspace:
 * Box 1: Tiny Theory + Exact Code to Type (zero horizontal scroll cutoff)
 * Box 2: Type Same Code Here (with Tab 4-space, auto-indent after :, Ctrl+Enter Run)
 * Box 3: Expected Output (what should print) + Your Actual Output + Congrats / Exact Line Mistake
 */
export function PythonSandbox({
  lessonId,
  practice,
  theoryTips,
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

  const expectedOutputPreview = useMemo(() => {
    const expectedRun = runPythonSafely(practice.solutionCode);
    return expectedRun.ok ? expectedRun.stdout : practice.expectedOutputContains.join('\n');
  }, [practice.solutionCode, practice.expectedOutputContains]);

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
    const check = verifyPracticeOutput(run, practice.expectedOutputContains, practice.solutionCode);
    setPassed(check.passed);
    if (check.passed) {
      setDiagnosis(null);
      onPracticePassed(lessonId);
    } else {
      setDiagnosis(
        diagnosePythonMistake(code, run, practice.expectedOutputContains, language, practice.solutionCode)
      );
    }
  };

  const handleEditorKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = `${code.slice(0, start)}    ${code.slice(end)}`;
      setCode(next);
      window.requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
      return;
    }
    if (e.key === 'Enter') {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const lineStart = code.lastIndexOf('\n', start - 1) + 1;
      const currentLine = code.slice(lineStart, start);
      const leadingSpaces = currentLine.match(/^\s*/)?.[0] || '';
      const extraIndent = currentLine.trimEnd().endsWith(':') ? '    ' : '';
      if (leadingSpaces || extraIndent) {
        e.preventDefault();
        const insert = `\n${leadingSpaces}${extraIndent}`;
        const next = `${code.slice(0, start)}${insert}${code.slice(end)}`;
        setCode(next);
        window.requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + insert.length;
        });
      }
    }
  };

  return (
    <section aria-label="3-Box Python Practice Workspace" style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h3 style={{ fontSize: '1.22rem' }}>{practice.title}</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: 2 }}>
            {te
              ? 'Box 1 lo code chudandi -> Box 2 lo same type cheyandi -> Run nokkithe Box 3 lo output print avuthundi!'
              : 'Look at Box 1 -> Type the same code in Box 2 -> Click Run to print in Box 3!'}
          </p>
        </div>
        {isCompleted && (
          <span className="pill-tag pill-emerald">
            <CheckCircle2 size={14} /> {te ? 'Practice Done (+25 XP)' : 'Practice Completed (+25 XP)'}
          </span>
        )}
      </div>

      <div className="fcc-three-box">
        {/* BOX 1: Small Theory + Exact Code to Type */}
        <div className="fcc-box">
          <div className="fcc-box-head">
            {te ? '1. Chinna Theory & Idi Type Cheyandi' : '1. Small Rule & Exact Code to Type'}
          </div>

          <div style={{ background: 'var(--bg-canvas)', borderRadius: 8, padding: 10, fontSize: '0.86rem', display: 'grid', gap: 4 }}>
            <strong style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {te ? 'Gurthu Pettukondi (Tiny Rules):' : 'Remember:'}
            </strong>
            {theoryTips.slice(0, 2).map((tip) => (
              <div key={tip}>• <RichText text={tip} /></div>
            ))}
          </div>

          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {te ? 'Box 2 lo Exact Ga Ee Code Type Cheyandi:' : 'Type This Exact Code in Box 2:'}
          </div>

          <pre
            className="code-block"
            style={{
              margin: 0,
              fontSize: '0.81rem',
              padding: '12px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              overflowX: 'visible',
            }}
          >
            <code>{practice.solutionCode}</code>
          </pre>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 'auto' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
              <Lightbulb size={14} /> {showHint ? ui.hideHintBtn : ui.showHintBtn}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCode(practice.solutionCode)}>
              {ui.loadSolutionBtn}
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
            <div className="analogy-box" style={{ margin: 0, padding: '10px 12px', fontSize: '0.85rem' }}>
              <strong>Hint:</strong> <RichText text={practice.hint} />
            </div>
          )}
        </div>

        {/* BOX 2: Write Here */}
        <div className="fcc-box">
          <div className="fcc-box-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label htmlFor={`py-editor-${lessonId}`}>
              {te ? '2. Ikkada Same Type Cheyandi' : '2. Type Same Code Here'}
            </label>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ padding: '3px 8px', fontSize: '0.74rem' }}
              onClick={() => {
                setCode('');
                setResult(null);
                setPassed(null);
                setDiagnosis(null);
              }}
            >
              <Trash2 size={12} /> {te ? 'Clear' : 'Clear'}
            </button>
          </div>
          <textarea
            id={`py-editor-${lessonId}`}
            className="code-editor"
            style={{ flex: 1, minHeight: 230 }}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleEditorKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            data-gramm="false"
          />
          <button type="button" className="btn btn-emerald" onClick={handleRun}>
            <Play size={16} /> {ui.runPythonBtn} (Ctrl+Enter)
          </button>
        </div>

        {/* BOX 3: Expected Output + Actual Printed Output */}
        <div className="fcc-box">
          <div className="fcc-box-head">
            {te ? '3. Output (Run Chesaka Idi Ravali)' : '3. Expected & Printed Output'}
          </div>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 4 }}>
              {te ? 'Expected Output (Ilanti Output Ravali):' : 'Expected Output:'}
            </div>
            <pre
              className="output-console"
              style={{
                margin: 0,
                minHeight: 46,
                backgroundColor: '#1b2636',
                color: '#cbd5e1',
                fontSize: '0.81rem',
              }}
            >
              {expectedOutputPreview}
            </pre>
          </div>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 4 }}>
              {te ? 'Mee Printed Output:' : 'Your Printed Output:'}
            </div>
            {!result ? (
              <div
                style={{
                  borderRadius: 8,
                  backgroundColor: '#0e1520',
                  color: '#94a3b8',
                  padding: 12,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  minHeight: 72,
                }}
              >
                {te
                  ? 'Box 2 lo type chesi green Run button click cheyandi...'
                  : 'Type in Box 2 and click Run to see your output here...'}
              </div>
            ) : (
              <pre className={`output-console ${result.ok ? '' : 'is-error'}`} style={{ margin: 0, minHeight: 72 }}>
                {result.ok ? result.stdout || '(No output printed)' : `${result.stdout ? `${result.stdout}\n` : ''}${result.stderr}`}
              </pre>
            )}
          </div>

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
              <span style={{ fontSize: '0.86rem', color: '#064e3b' }}>
                {te
                  ? 'Super! Exact output vachindi (+25 XP saved). Ippudu Quiz try cheyandi!'
                  : 'Great job! Output matches (+25 XP saved). Try the Quick Quiz next!'}
              </span>
            </div>
          )}

          {passed === false && diagnosis && (
            <div role="status" className="mistake-box" style={{ margin: 0, padding: '12px 14px', display: 'grid', gap: 4 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#9f1239', fontSize: '0.9rem' }}>
                <AlertCircle size={16} /> {diagnosis.headline}
              </strong>
              <div style={{ fontSize: '0.85rem' }}>
                <strong>{te ? 'Mistake Ekkada Undi: ' : 'Where the mistake is: '}</strong>
                {diagnosis.where}
              </div>
              <div style={{ fontSize: '0.85rem' }}>
                <strong>{te ? 'Ela Fix Cheyali: ' : 'How to fix it: '}</strong>
                {diagnosis.howToFix}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
