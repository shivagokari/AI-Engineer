import { describe, expect, it } from 'vitest';
import { diagnosePythonMistake, runPythonSafely, verifyPracticeOutput } from '../utils/pythonRunner';

describe('Safe Python Sandbox Runner', () => {
  it('runs beginner Python variables, f-strings, lists, dicts, loops, and functions', () => {
    const res = runPythonSafely(`
name = "AI"
scores = [10, 20, 30]
def avg(vals):
    return sum(vals) / len(vals)
print(f"{name} avg: {avg(scores)}")
`);
    expect(res.ok).toBe(true);
    expect(res.stdout).toContain('AI avg: 20');
  });

  it('blocks dangerous OS/file/eval imports safely', () => {
    const osAttempt = runPythonSafely('import os\nprint("hi")');
    expect(osAttempt.ok).toBe(false);
    expect(osAttempt.stderr).toContain('Sandbox Security Guard');

    const evalAttempt = runPythonSafely('eval("1+1")');
    expect(evalAttempt.ok).toBe(false);
    expect(evalAttempt.stderr).toContain('Sandbox Security Guard');
  });

  it('stops infinite while loops safely without hanging', () => {
    const res = runPythonSafely(`
x = 0
while True:
    x += 1
`);
    expect(res.ok).toBe(false);
    expect(res.stderr).toContain('infinite loop protection');
  });

  it('verifies expected stdout snippets accurately and diagnoses mistakes clearly', () => {
    const res = runPythonSafely('print("Recall@3: 1.0")');
    expect(verifyPracticeOutput(res, ['Recall@3:', '1']).passed).toBe(true);
    expect(verifyPracticeOutput(res, ['Recall@3:', '999']).passed).toBe(false);

    const errRun = runPythonSafely('print(ravi)');
    const diag = diagnosePythonMistake('print(ravi)', errRun, ['ravi'], 'tenglish');
    expect(diag.headline).toContain('ravi');
    expect(diag.howToFix).toContain('quotes');

    const missingF = runPythonSafely('learner_name = "Ravi"\nprint("Hi {learner_name}, goal: 1 AI Engineer")');
    expect(verifyPracticeOutput(missingF, ['AI Engineer', 'goal:'], 'print(f"Hi {learner_name}")').passed).toBe(false);
    const fDiag = diagnosePythonMistake('print("Hi {learner_name}")', missingF, ['AI Engineer'], 'tenglish', 'print(f"Hi {learner_name}")');
    expect(fDiag.headline).toContain('`f`');
  });
});
