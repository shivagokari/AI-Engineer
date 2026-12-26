export interface PythonRunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  runtime: 'sandbox-js' | 'pyodide-worker';
  durationMs: number;
}

const BLOCKED_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  { pattern: /\bimport\s+(os|sys|subprocess|socket|shutil|pathlib|ctypes)\b/, reason: 'System/OS imports are disabled in the learning sandbox.' },
  { pattern: /\bfrom\s+(os|sys|subprocess|socket|shutil|pathlib|ctypes)\b/, reason: 'System/OS imports are disabled in the learning sandbox.' },
  { pattern: /\b(open|exec|eval|compile|__import__)\s*\(/, reason: 'Dynamic file/code execution calls are blocked in the sandbox.' },
];

const MAX_EXECUTION_STEPS = 2500;
const MAX_RECURSION_DEPTH = 40;

type PyVal = unknown;
type Env = Record<string, PyVal>;

interface ReturnSignal {
  __return__: true;
  value: PyVal;
}

function isReturnSignal(val: unknown): val is ReturnSignal {
  return Boolean(val && typeof val === 'object' && '__return__' in (val as Record<string, unknown>));
}

function formatPyValue(val: PyVal, reprMode = false): string {
  if (val === null || val === undefined) return 'None';
  if (val === true) return 'True';
  if (val === false) return 'False';
  if (typeof val === 'number') return String(val);
  if (typeof val === 'string') return reprMode ? `'${val}'` : val;
  if (Array.isArray(val)) {
    return `[${val.map((item) => formatPyValue(item, true)).join(', ')}]`;
  }
  if (typeof val === 'object') {
    const entries = Object.entries(val as Record<string, PyVal>).map(
      ([k, v]) => `'${k}': ${formatPyValue(v, true)}`
    );
    return `{${entries.join(', ')}}`;
  }
  return String(val);
}

function isTruthy(val: PyVal): boolean {
  if (val === null || val === undefined || val === false || val === 0 || val === '') return false;
  if (Array.isArray(val)) return val.length > 0;
  if (typeof val === 'object') return Object.keys(val as Record<string, unknown>).length > 0;
  return true;
}

function splitTopLevel(expr: string, sep = ','): string[] {
  const parts: string[] = [];
  let current = '';
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let quote: string | null = null;

  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : '';
    if (quote) {
      current += ch;
      if (ch === quote && prev !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === '(') depthParen += 1;
    else if (ch === ')') depthParen -= 1;
    else if (ch === '[') depthBracket += 1;
    else if (ch === ']') depthBracket -= 1;
    else if (ch === '{') depthBrace += 1;
    else if (ch === '}') depthBrace -= 1;

    if (
      depthParen === 0 &&
      depthBracket === 0 &&
      depthBrace === 0 &&
      expr.slice(i, i + sep.length) === sep
    ) {
      parts.push(current.trim());
      current = '';
      i += sep.length - 1;
      continue;
    }
    current += ch;
  }
  if (current.trim() !== '') parts.push(current.trim());
  return parts;
}

function stripInlineComment(line: string): string {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    const prev = i > 0 ? line[i - 1] : '';
    if (quote) {
      if (ch === quote && prev !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '#') {
      return line.slice(0, i).replace(/\s+$/, '');
    }
  }
  return line.replace(/\s+$/, '');
}

function findTopLevelOperator(expr: string, op: string): number {
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let quote: string | null = null;

  for (let i = 0; i <= expr.length - op.length; i += 1) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : '';
    if (quote) {
      if (ch === quote && prev !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '(') depthParen += 1;
    else if (ch === ')') depthParen -= 1;
    else if (ch === '[') depthBracket += 1;
    else if (ch === ']') depthBracket -= 1;
    else if (ch === '{') depthBrace += 1;
    else if (ch === '}') depthBrace -= 1;

    if (depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      if (expr.slice(i, i + op.length) === op) {
        // Avoid matching single '=' inside '==', '!=', '<=', '>='
        if (op === '=' && (expr[i + 1] === '=' || expr[i - 1] === '!' || expr[i - 1] === '<' || expr[i - 1] === '>')) {
          continue;
        }
        return i;
      }
    }
  }
  return -1;
}

function findTopLevelOperatorFromRight(expr: string, ops: string[]): { idx: number; op: string } | null {
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let quote: string | null = null;
  let match: { idx: number; op: string } | null = null;

  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : '';
    if (quote) {
      if (ch === quote && prev !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '(') depthParen += 1;
    else if (ch === ')') depthParen -= 1;
    else if (ch === '[') depthBracket += 1;
    else if (ch === ']') depthBracket -= 1;
    else if (ch === '{') depthBrace += 1;
    else if (ch === '}') depthBrace -= 1;

    if (depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      for (const op of ops) {
        if (expr.slice(i, i + op.length) === op) {
          // Do not match single '*' inside '**' or single '/' inside '//'
          if (op === '*' && (expr[i + 1] === '*' || expr[i - 1] === '*')) continue;
          if (op === '/' && (expr[i + 1] === '/' || expr[i - 1] === '/')) continue;
          // Ensure unary +/- at start or after operator isn't treated as binary
          if ((op === '+' || op === '-') && i === 0) continue;
          if ((op === '+' || op === '-') && /[+\-*/%(<>=,]/.test(expr.slice(0, i).trim().slice(-1))) continue;
          match = { idx: i, op };
          i += op.length - 1;
          break;
        }
      }
    }
  }
  return match;
}

interface SandboxContext {
  stdout: string[];
  steps: number;
  depth: number;
  functions: Record<string, { params: Array<{ name: string; defaultExpr?: string }>; body: string[]; env: Env }>;
}

function tickStep(ctx: SandboxContext) {
  ctx.steps += 1;
  if (ctx.steps > MAX_EXECUTION_STEPS) {
    throw new Error('Execution stopped: loop exceeded 2,500 safe sandbox steps (infinite loop protection).');
  }
}

function evalFString(inner: string, env: Env, ctx: SandboxContext): string {
  let out = '';
  let i = 0;
  while (i < inner.length) {
    if (inner[i] === '{') {
      if (inner[i + 1] === '{') {
        out += '{';
        i += 2;
        continue;
      }
      const close = inner.indexOf('}', i + 1);
      if (close === -1) throw new Error('Unclosed { in f-string');
      const token = inner.slice(i + 1, close);
      const colonIdx = token.indexOf(':');
      const exprPart = colonIdx >= 0 ? token.slice(0, colonIdx).trim() : token.trim();
      const fmtPart = colonIdx >= 0 ? token.slice(colonIdx + 1).trim() : '';
      const val = evalExpr(exprPart, env, ctx);
      if (fmtPart.endsWith('f') && typeof val === 'number') {
        const decimals = Number(fmtPart.replace('.', '').replace('f', '')) || 2;
        out += val.toFixed(decimals);
      } else {
        out += formatPyValue(val, false);
      }
      i = close + 1;
    } else if (inner[i] === '}' && inner[i + 1] === '}') {
      out += '}';
      i += 2;
    } else {
      out += inner[i];
      i += 1;
    }
  }
  return out;
}

function hasOuterParens(expr: string): boolean {
  if (!expr.startsWith('(') || !expr.endsWith(')')) return false;
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : '';
    if (quote) {
      if (ch === quote && prev !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') depth += 1;
    else if (ch === ')') {
      depth -= 1;
      if (depth === 0 && i < expr.length - 1) return false;
    }
  }
  return depth === 0;
}

function evalExpr(rawExpr: string, env: Env, ctx: SandboxContext): PyVal {
  tickStep(ctx);
  let expr = rawExpr.trim();
  while (hasOuterParens(expr)) {
    expr = expr.slice(1, -1).trim();
  }

  if (expr === 'True') return true;
  if (expr === 'False') return false;
  if (expr === 'None') return null;
  if (/^-?\d[\d_]*(\.[\d_]+)?$/.test(expr)) return Number(expr.replace(/_/g, ''));

  // Unary - / + (only when no top-level binary operator splits this expression)
  if (expr.startsWith('-') && !findTopLevelOperatorFromRight(expr, ['+', '-'])) {
    return -Number(evalExpr(expr.slice(1), env, ctx));
  }

  // Inline ternary: a if cond else b
  const ifTernaryIdx = findTopLevelOperator(expr, ' if ');
  if (ifTernaryIdx > -1) {
    const elseTernaryIdx = findTopLevelOperator(expr.slice(ifTernaryIdx + 4), ' else ');
    if (elseTernaryIdx > -1) {
      const trueExpr = expr.slice(0, ifTernaryIdx);
      const condExpr = expr.slice(ifTernaryIdx + 4, ifTernaryIdx + 4 + elseTernaryIdx);
      const falseExpr = expr.slice(ifTernaryIdx + 4 + elseTernaryIdx + 6);
      return isTruthy(evalExpr(condExpr, env, ctx))
        ? evalExpr(trueExpr, env, ctx)
        : evalExpr(falseExpr, env, ctx);
    }
  }

  // f-string
  if ((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) {
    return evalFString(expr.slice(2, -1), env, ctx);
  }

  // Regular string literal (must wrap entire expression)
  if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
    let quoteClean = true;
    const q = expr[0];
    for (let i = 1; i < expr.length - 1; i += 1) {
      if (expr[i] === q && expr[i - 1] !== '\\') {
        quoteClean = false;
        break;
      }
    }
    if (quoteClean) {
      return expr.slice(1, -1).replace(/\\n/g, '\n').replace(/\\t/g, '\t');
    }
  }

  // Boolean operators: or / and / not
  const orIdx = findTopLevelOperator(expr, ' or ');
  if (orIdx > -1) {
    const left = evalExpr(expr.slice(0, orIdx), env, ctx);
    return isTruthy(left) ? left : evalExpr(expr.slice(orIdx + 4), env, ctx);
  }
  const andIdx = findTopLevelOperator(expr, ' and ');
  if (andIdx > -1) {
    const left = evalExpr(expr.slice(0, andIdx), env, ctx);
    return isTruthy(left) ? evalExpr(expr.slice(andIdx + 5), env, ctx) : left;
  }
  if (expr.startsWith('not ')) {
    return !isTruthy(evalExpr(expr.slice(4), env, ctx));
  }

  // Comparisons
  for (const op of ['==', '!=', '>=', '<=', '>', '<', ' not in ', ' in ']) {
    const idx = findTopLevelOperator(expr, op);
    if (idx > -1) {
      const left = evalExpr(expr.slice(0, idx), env, ctx);
      const right = evalExpr(expr.slice(idx + op.length), env, ctx);
      if (op === '==') return left === right;
      if (op === '!=') return left !== right;
      if (op === '>=') return (left as number) >= (right as number);
      if (op === '<=') return (left as number) <= (right as number);
      if (op === '>') return (left as number) > (right as number);
      if (op === '<') return (left as number) < (right as number);
      if (op === ' in ') {
        if (Array.isArray(right)) return right.includes(left);
        if (typeof right === 'string') return right.includes(String(left));
        if (right && typeof right === 'object') return String(left) in (right as Record<string, unknown>);
        return false;
      }
      if (op === ' not in ') {
        if (Array.isArray(right)) return !right.includes(left);
        if (typeof right === 'string') return !right.includes(String(left));
        if (right && typeof right === 'object') return !(String(left) in (right as Record<string, unknown>));
        return true;
      }
    }
  }

  // Arithmetic +/- then *///% then **
  const addSub = findTopLevelOperatorFromRight(expr, ['+', '-']);
  if (addSub) {
    const left = evalExpr(expr.slice(0, addSub.idx), env, ctx);
    const right = evalExpr(expr.slice(addSub.idx + 1), env, ctx);
    if (addSub.op === '+') {
      if (Array.isArray(left) && Array.isArray(right)) return [...left, ...right];
      if (typeof left === 'string' || typeof right === 'string') return `${String(left)}${String(right)}`;
      return (left as number) + (right as number);
    }
    return (left as number) - (right as number);
  }

  const mulDiv = findTopLevelOperatorFromRight(expr, ['//', '*', '/', '%']);
  if (mulDiv) {
    const left = evalExpr(expr.slice(0, mulDiv.idx), env, ctx);
    const right = evalExpr(expr.slice(mulDiv.idx + mulDiv.op.length), env, ctx);
    if (mulDiv.op === '*') {
      if (typeof left === 'string' && typeof right === 'number') return left.repeat(right);
      return (left as number) * (right as number);
    }
    if (mulDiv.op === '//') return Math.floor((left as number) / (right as number));
    if (mulDiv.op === '/') return (left as number) / (right as number);
    return (left as number) % (right as number);
  }

  const powOp = findTopLevelOperatorFromRight(expr, ['**']);
  if (powOp) {
    const left = evalExpr(expr.slice(0, powOp.idx), env, ctx);
    const right = evalExpr(expr.slice(powOp.idx + 2), env, ctx);
    return Math.pow(left as number, right as number);
  }

  // List literal or list comprehension
  if (expr.startsWith('[') && expr.endsWith(']')) {
    const inner = expr.slice(1, -1).trim();
    if (!inner) return [];
    const compMatch = inner.match(/^(.+?)\s+for\s+(.+?)\s+in\s+(.+?)(?:\s+if\s+(.+))?$/);
    if (compMatch) {
      const [, mapExpr, targetSpec, iterExpr, filterExpr] = compMatch;
      const iterable = toIterable(evalExpr(iterExpr, env, ctx));
      const out: PyVal[] = [];
      for (const item of iterable) {
        const localEnv = { ...env };
        assignTarget(targetSpec, item, localEnv);
        if (!filterExpr || isTruthy(evalExpr(filterExpr, localEnv, ctx))) {
          out.push(evalExpr(mapExpr, localEnv, ctx));
        }
      }
      return out;
    }
    return splitTopLevel(inner).map((item) => evalExpr(item, env, ctx));
  }

  // Dict literal
  if (expr.startsWith('{') && expr.endsWith('}')) {
    const inner = expr.slice(1, -1).trim();
    if (!inner) return {};
    const obj: Record<string, PyVal> = {};
    for (const entry of splitTopLevel(inner)) {
      const colonIdx = findTopLevelOperator(entry, ':');
      if (colonIdx === -1) throw new Error(`Invalid dictionary entry: ${entry}`);
      const k = evalExpr(entry.slice(0, colonIdx), env, ctx);
      const v = evalExpr(entry.slice(colonIdx + 1), env, ctx);
      obj[String(k)] = v;
    }
    return obj;
  }

  // Indexing obj[idx] or slice obj[start:end]
  if (expr.endsWith(']') && !expr.startsWith('[') && expr.includes('[')) {
    let depth = 0;
    let openBracket = -1;
    let quoteChar: string | null = null;
    for (let i = expr.length - 1; i >= 0; i -= 1) {
      const ch = expr[i];
      if (ch === '"' || ch === "'") {
        quoteChar = quoteChar === ch ? null : quoteChar ?? ch;
        continue;
      }
      if (quoteChar) continue;
      if (ch === ']') depth += 1;
      else if (ch === '[') {
        depth -= 1;
        if (depth === 0) {
          openBracket = i;
          break;
        }
      }
    }
    if (openBracket > 0) {
      const targetExpr = expr.slice(0, openBracket).trim();
      const indexExpr = expr.slice(openBracket + 1, -1).trim();
      if (/^[A-Za-z_]\w*(\.[A-Za-z_]\w*|\[.+\]|\(.+\))*$/.test(targetExpr)) {
        const target = evalExpr(targetExpr, env, ctx);
        const colonIdx = findTopLevelOperator(indexExpr, ':');
        if (colonIdx > -1 && (Array.isArray(target) || typeof target === 'string')) {
          const startPart = indexExpr.slice(0, colonIdx).trim();
          const endPart = indexExpr.slice(colonIdx + 1).trim();
          const startVal = startPart ? Number(evalExpr(startPart, env, ctx)) : undefined;
          const endVal = endPart ? Number(evalExpr(endPart, env, ctx)) : undefined;
          return target.slice(startVal, endVal);
        }
        const key = evalExpr(indexExpr, env, ctx);
        if (Array.isArray(target) || typeof target === 'string') {
          const num = Number(key);
          const actualIdx = num < 0 ? target.length + num : num;
          return target[actualIdx];
        }
        if (target && typeof target === 'object') {
          return (target as Record<string, PyVal>)[String(key)];
        }
      }
    }
  }

  // Tuple literal (a, b) or generator expression
  const tupleParts = splitTopLevel(expr);
  if (tupleParts.length > 1) {
    return tupleParts.map((p) => evalExpr(p, env, ctx));
  }

  // Method call or function call: something(args)
  if (expr.endsWith(')') && expr.includes('(')) {
    const openIdx = findCallOpenParen(expr);
    if (openIdx > 0) {
      const callee = expr.slice(0, openIdx).trim();
      const argsRaw = expr.slice(openIdx + 1, -1).trim();
      let args: PyVal[] = [];
      const topForIdx = findTopLevelOperator(argsRaw, ' for ');
      const genMatch =
        topForIdx > -1 && splitTopLevel(argsRaw.slice(0, topForIdx)).length === 1
          ? argsRaw.match(/^(.+?)\s+for\s+(.+?)\s+in\s+(.+?)(?:\s+if\s+(.+))?$/)
          : null;
      if (genMatch) {
        const [, mapExpr, targetSpec, iterExpr, filterExpr] = genMatch;
        const iterable = toIterable(evalExpr(iterExpr, env, ctx));
        const genOut: PyVal[] = [];
        for (const item of iterable) {
          const localEnv = { ...env };
          assignTarget(targetSpec, item, localEnv);
          if (!filterExpr || isTruthy(evalExpr(filterExpr, localEnv, ctx))) {
            genOut.push(evalExpr(mapExpr, localEnv, ctx));
          }
        }
        args = [genOut];
      } else {
        args = argsRaw ? splitTopLevel(argsRaw).map((a) => evalExpr(a, env, ctx)) : [];
      }

      if (callee.includes('.')) {
        const lastDot = callee.lastIndexOf('.');
        const objExpr = callee.slice(0, lastDot);
        const method = callee.slice(lastDot + 1);
        const target = evalExpr(objExpr, env, ctx);
        return callMethod(target, method, args);
      }

      return callBuiltinOrUserFunction(callee, args, env, ctx);
    }
  }

  // Variable lookup
  if (/^[A-Za-z_]\w*$/.test(expr)) {
    if (expr in env) return env[expr];
    throw new Error(`NameError: name '${expr}' is not defined`);
  }

  throw new Error(`SyntaxError: could not evaluate expression '${expr}'`);
}

function findCallOpenParen(expr: string): number {
  let depth = 0;
  let quote: string | null = null;
  for (let i = expr.length - 1; i >= 0; i -= 1) {
    const ch = expr[i];
    if (ch === '"' || ch === "'") {
      quote = quote === ch ? null : quote ?? ch;
      continue;
    }
    if (quote) continue;
    if (ch === ')') depth += 1;
    else if (ch === '(') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function callMethod(target: PyVal, method: string, args: PyVal[]): PyVal {
  if (Array.isArray(target)) {
    if (method === 'append') {
      target.push(args[0]);
      return null;
    }
    if (method === 'pop') {
      return target.pop();
    }
  }
  if (typeof target === 'string') {
    if (method === 'lower') return target.toLowerCase();
    if (method === 'upper') return target.toUpperCase();
    if (method === 'strip') return target.trim();
    if (method === 'split') return target.split(args[0] ? String(args[0]) : /\s+/);
    if (method === 'join' && Array.isArray(args[0])) return args[0].map((v) => String(v)).join(target);
    if (method === 'replace') return target.split(String(args[0])).join(String(args[1]));
  }
  if (target && typeof target === 'object' && !Array.isArray(target)) {
    const dict = target as Record<string, PyVal>;
    if (method === 'get') return args[0] !== undefined && String(args[0]) in dict ? dict[String(args[0])] : args[1] ?? null;
    if (method === 'keys') return Object.keys(dict);
    if (method === 'values') return Object.values(dict);
    if (method === 'items') return Object.entries(dict);
  }
  throw new Error(`AttributeError: '${typeof target}' object has no method '${method}'`);
}

function toIterable(val: PyVal): PyVal[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') return val.split('');
  if (val && typeof val === 'object') return Object.keys(val as Record<string, PyVal>);
  throw new Error('TypeError: object is not iterable');
}

function callBuiltinOrUserFunction(
  name: string,
  args: PyVal[],
  _env: Env,
  ctx: SandboxContext
): PyVal {
  if (name === 'print') {
    ctx.stdout.push(args.map((a) => formatPyValue(a, false)).join(' '));
    return null;
  }
  if (name === 'len') {
    const item = args[0];
    if (Array.isArray(item) || typeof item === 'string') return item.length;
    if (item && typeof item === 'object') return Object.keys(item as Record<string, PyVal>).length;
    throw new Error('TypeError: object has no len()');
  }
  if (name === 'range') {
    let start = 0;
    let stop = 0;
    let step = 1;
    if (args.length === 1) stop = Number(args[0]);
    else if (args.length === 2) {
      start = Number(args[0]);
      stop = Number(args[1]);
    } else if (args.length >= 3) {
      start = Number(args[0]);
      stop = Number(args[1]);
      step = Number(args[2]);
    }
    const out: number[] = [];
    if (step > 0) {
      for (let i = start; i < stop && out.length < 1000; i += step) out.push(i);
    } else if (step < 0) {
      for (let i = start; i > stop && out.length < 1000; i += step) out.push(i);
    }
    return out;
  }
  if (name === 'sum') {
    const arr = Array.isArray(args[0]) ? args[0] : [];
    return arr.reduce<number>((acc, cur) => acc + Number(cur), 0);
  }
  if (name === 'min') {
    const arr = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
    return Math.min(...arr.map(Number));
  }
  if (name === 'max') {
    const arr = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
    return Math.max(...arr.map(Number));
  }
  if (name === 'abs') return Math.abs(Number(args[0]));
  if (name === 'round') {
    const val = Number(args[0]);
    const digits = args[1] !== undefined ? Number(args[1]) : 0;
    const factor = 10 ** digits;
    return Math.round(val * factor) / factor;
  }
  if (name === 'int') return parseInt(String(args[0]), 10);
  if (name === 'float') return Number(args[0]);
  if (name === 'str') return formatPyValue(args[0], false);
  if (name === 'bool') return isTruthy(args[0]);
  if (name === 'type') {
    const v = args[0];
    if (v === null) return "<class 'NoneType'>";
    if (typeof v === 'boolean') return "<class 'bool'>";
    if (typeof v === 'number') return Number.isInteger(v) ? "<class 'int'>" : "<class 'float'>";
    if (typeof v === 'string') return "<class 'str'>";
    if (Array.isArray(v)) return "<class 'list'>";
    return "<class 'dict'>";
  }
  if (name === 'enumerate') {
    const arr = toIterable(args[0]);
    const start = args[1] !== undefined ? Number(args[1]) : 0;
    return arr.map((item, idx) => [start + idx, item]);
  }
  if (name === 'sorted') {
    const arr = [...toIterable(args[0])];
    return arr.sort((a, b) => (Number(a) < Number(b) ? -1 : Number(a) > Number(b) ? 1 : 0));
  }
  if (name === 'zip') {
    const a = toIterable(args[0]);
    const b = toIterable(args[1]);
    const len = Math.min(a.length, b.length);
    const out: PyVal[][] = [];
    for (let i = 0; i < len; i += 1) out.push([a[i], b[i]]);
    return out;
  }

  const fn = ctx.functions[name];
  if (!fn) {
    throw new Error(`NameError: function '${name}' is not defined`);
  }
  if (ctx.depth >= MAX_RECURSION_DEPTH) {
    throw new Error('RecursionError: maximum recursion depth exceeded in sandbox');
  }
  const fnEnv: Env = { ...fn.env };
  fn.params.forEach((param, idx) => {
    if (idx < args.length && args[idx] !== undefined) {
      fnEnv[param.name] = args[idx];
    } else if (param.defaultExpr !== undefined) {
      fnEnv[param.name] = evalExpr(param.defaultExpr, fn.env, ctx);
    } else {
      fnEnv[param.name] = undefined;
    }
  });
  ctx.depth += 1;
  try {
    const res = executeBlock(fn.body, fnEnv, ctx);
    if (isReturnSignal(res)) return res.value;
    return null;
  } finally {
    ctx.depth -= 1;
  }
}

function getIndent(line: string): number {
  let count = 0;
  for (const ch of line) {
    if (ch === ' ') count += 1;
    else if (ch === '\t') count += 4;
    else break;
  }
  return count;
}

function collectIndentedBlock(lines: string[], startIdx: number, parentIndent: number): { block: string[]; nextIdx: number } {
  const block: string[] = [];
  let i = startIdx;
  while (i < lines.length) {
    const clean = stripInlineComment(lines[i]);
    if (!clean.trim()) {
      i += 1;
      continue;
    }
    const indent = getIndent(lines[i]);
    if (indent <= parentIndent) break;
    block.push(lines[i]);
    i += 1;
  }
  return { block, nextIdx: i };
}

function joinMultilineStatements(lines: string[]): string[] {
  const joined: string[] = [];
  let buffer = '';
  let depth = 0;

  for (const rawLine of lines) {
    const clean = stripInlineComment(rawLine);
    if (!clean.trim() && depth === 0) {
      joined.push('');
      continue;
    }

    buffer = buffer ? `${buffer} ${clean.trim()}` : clean;
    let quote: string | null = null;
    for (let i = 0; i < clean.length; i += 1) {
      const ch = clean[i];
      const prev = i > 0 ? clean[i - 1] : '';
      if (quote) {
        if (ch === quote && prev !== '\\') quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(' || ch === '[' || ch === '{') depth += 1;
      else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
    }

    if (depth === 0) {
      joined.push(buffer);
      buffer = '';
    }
  }
  if (buffer) joined.push(buffer);
  return joined;
}

function assignTarget(targetRaw: string, value: PyVal, env: Env) {
  let target = targetRaw.trim();
  while (hasOuterParens(target)) target = target.slice(1, -1).trim();
  const parts = splitTopLevel(target);
  if (parts.length > 1 && Array.isArray(value)) {
    parts.forEach((part, idx) => assignTarget(part, value[idx], env));
    return;
  }
  env[target] = value;
}

function executeBlock(lines: string[], env: Env, ctx: SandboxContext): PyVal {
  let i = 0;
  while (i < lines.length) {
    tickStep(ctx);
    const rawLine = lines[i];
    const clean = stripInlineComment(rawLine);
    const trimmed = clean.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }
    const indent = getIndent(rawLine);

    if (trimmed === 'pass') {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('return')) {
      const expr = trimmed.slice(6).trim();
      if (!expr) return { __return__: true, value: null };
      const returnParts = splitTopLevel(expr);
      const val = returnParts.length > 1 ? returnParts.map((p) => evalExpr(p, env, ctx)) : evalExpr(expr, env, ctx);
      return { __return__: true, value: val };
    }

    // Function definition
    if (trimmed.startsWith('def ') && trimmed.endsWith(':')) {
      const match = trimmed.match(/^def\s+([A-Za-z_]\w*)\s*\(([^)]*)\):$/);
      if (!match) throw new Error(`SyntaxError in function definition: ${trimmed}`);
      const [, fnName, paramsStr] = match;
      const params = paramsStr.trim()
        ? splitTopLevel(paramsStr.trim()).map((p) => {
            const eq = p.indexOf('=');
            if (eq > -1) {
              return { name: p.slice(0, eq).trim(), defaultExpr: p.slice(eq + 1).trim() };
            }
            return { name: p.trim() };
          })
        : [];
      const { block, nextIdx } = collectIndentedBlock(lines, i + 1, indent);
      ctx.functions[fnName] = { params, body: block, env };
      i = nextIdx;
      continue;
    }

    // if / elif / else
    if (trimmed.startsWith('if ') && trimmed.endsWith(':')) {
      const cond = trimmed.slice(3, -1).trim();
      const ifPart = collectIndentedBlock(lines, i + 1, indent);
      const branches: Array<{ cond: string | null; block: string[] }> = [{ cond, block: ifPart.block }];
      let cursor = ifPart.nextIdx;

      while (cursor < lines.length) {
        const nextClean = stripInlineComment(lines[cursor]).trim();
        if (!nextClean) {
          cursor += 1;
          continue;
        }
        const nextIndent = getIndent(lines[cursor]);
        if (nextIndent !== indent) break;
        if (nextClean.startsWith('elif ') && nextClean.endsWith(':')) {
          const elifCond = nextClean.slice(5, -1).trim();
          const part = collectIndentedBlock(lines, cursor + 1, indent);
          branches.push({ cond: elifCond, block: part.block });
          cursor = part.nextIdx;
        } else if (nextClean === 'else:') {
          const part = collectIndentedBlock(lines, cursor + 1, indent);
          branches.push({ cond: null, block: part.block });
          cursor = part.nextIdx;
          break;
        } else {
          break;
        }
      }

      for (const branch of branches) {
        if (branch.cond === null || isTruthy(evalExpr(branch.cond, env, ctx))) {
          const res = executeBlock(branch.block, env, ctx);
          if (isReturnSignal(res)) return res;
          break;
        }
      }
      i = cursor;
      continue;
    }

    // for loop
    if (trimmed.startsWith('for ') && trimmed.endsWith(':')) {
      const match = trimmed.match(/^for\s+(.+?)\s+in\s+(.+):$/);
      if (!match) throw new Error(`SyntaxError in for loop: ${trimmed}`);
      const [, targetStr, iterExpr] = match;
      const { block, nextIdx } = collectIndentedBlock(lines, i + 1, indent);
      const iterable = toIterable(evalExpr(iterExpr, env, ctx));
      for (const item of iterable) {
        tickStep(ctx);
        assignTarget(targetStr, item, env);
        const res = executeBlock(block, env, ctx);
        if (isReturnSignal(res)) return res;
      }
      i = nextIdx;
      continue;
    }

    // while loop
    if (trimmed.startsWith('while ') && trimmed.endsWith(':')) {
      const cond = trimmed.slice(6, -1).trim();
      const { block, nextIdx } = collectIndentedBlock(lines, i + 1, indent);
      while (isTruthy(evalExpr(cond, env, ctx))) {
        tickStep(ctx);
        const res = executeBlock(block, env, ctx);
        if (isReturnSignal(res)) return res;
      }
      i = nextIdx;
      continue;
    }

    // Augmented assignments
    let handledAssign = false;
    for (const aug of ['+=', '-=', '*=']) {
      const idx = findTopLevelOperator(trimmed, aug);
      if (idx > -1) {
        const lhs = trimmed.slice(0, idx).trim();
        const rhs = evalExpr(trimmed.slice(idx + 2), env, ctx);
        const targetMatch = lhs.match(/^([A-Za-z_]\w*)\[(.+)\]$/);
        if (targetMatch) {
          const container = env[targetMatch[1]];
          const key = evalExpr(targetMatch[2], env, ctx);
          if (Array.isArray(container)) {
            const k = Number(key);
            const cur = container[k];
            container[k] = aug === '+=' ? Number(cur) + Number(rhs) : aug === '-=' ? Number(cur) - Number(rhs) : Number(cur) * Number(rhs);
          } else if (container && typeof container === 'object') {
            const dict = container as Record<string, PyVal>;
            const k = String(key);
            const cur = dict[k];
            dict[k] =
              aug === '+='
                ? typeof cur === 'string' || typeof rhs === 'string'
                  ? `${String(cur)}${String(rhs)}`
                  : Number(cur) + Number(rhs)
                : aug === '-='
                  ? Number(cur) - Number(rhs)
                  : Number(cur) * Number(rhs);
          }
        } else {
          const current = env[lhs];
          if (aug === '+=') {
            env[lhs] =
              typeof current === 'string' || typeof rhs === 'string'
                ? `${String(current)}${String(rhs)}`
                : Number(current) + Number(rhs);
          } else if (aug === '-=') env[lhs] = Number(current) - Number(rhs);
          else env[lhs] = Number(current) * Number(rhs);
        }
        handledAssign = true;
        break;
      }
    }
    if (handledAssign) {
      i += 1;
      continue;
    }

    // Assignment
    const eqIdx = findTopLevelOperator(trimmed, '=');
    if (eqIdx > -1) {
      const lhs = trimmed.slice(0, eqIdx).trim();
      const rhs = evalExpr(trimmed.slice(eqIdx + 1), env, ctx);
      const dictIdxMatch = lhs.match(/^([A-Za-z_]\w*)\[(.+)\]$/);
      if (dictIdxMatch) {
        const target = env[dictIdxMatch[1]];
        const key = evalExpr(dictIdxMatch[2], env, ctx);
        if (Array.isArray(target)) target[Number(key)] = rhs;
        else if (target && typeof target === 'object') (target as Record<string, PyVal>)[String(key)] = rhs;
      } else {
        const targets = splitTopLevel(lhs);
        if (targets.length > 1 && Array.isArray(rhs)) {
          targets.forEach((t, idx) => {
            env[t] = rhs[idx];
          });
        } else {
          env[lhs] = rhs;
        }
      }
      i += 1;
      continue;
    }

    // Expression statement (e.g. print(...), list.append(...))
    evalExpr(trimmed, env, ctx);
    i += 1;
  }
  return null;
}

/**
 * Safely runs beginner Python exercises inside an isolated deterministic JS interpreter
 * with strict import blocking and an infinite-loop step cap.
 */
export function runPythonSafely(code: string): PythonRunResult {
  const started = performance.now();
  const normalized = code.replace(/\r\n/g, '\n');

  for (const rule of BLOCKED_PATTERNS) {
    if (rule.pattern.test(normalized)) {
      return {
        ok: false,
        stdout: '',
        stderr: `Sandbox Security Guard: ${rule.reason}`,
        runtime: 'sandbox-js',
        durationMs: Math.round(performance.now() - started),
      };
    }
  }

  const ctx: SandboxContext = {
    stdout: [],
    steps: 0,
    depth: 0,
    functions: {},
  };

  try {
    executeBlock(joinMultilineStatements(normalized.split('\n')), {}, ctx);
    return {
      ok: true,
      stdout: ctx.stdout.join('\n'),
      stderr: '',
      runtime: 'sandbox-js',
      durationMs: Math.round(performance.now() - started),
    };
  } catch (err) {
    return {
      ok: false,
      stdout: ctx.stdout.join('\n'),
      stderr: err instanceof Error ? err.message : 'Python execution failed.',
      runtime: 'sandbox-js',
      durationMs: Math.round(performance.now() - started),
    };
  }
}

export interface MistakeDiagnosis {
  headline: string;
  where: string;
  howToFix: string;
}

export function diagnosePythonMistake(
  code: string,
  result: PythonRunResult,
  expectedSnippets: string[],
  language: 'tenglish' | 'english',
  solutionCode?: string
): MistakeDiagnosis {
  const te = language === 'tenglish';
  const findFirstDiffLine = (): number | null => {
    if (!solutionCode) return null;
    const userLines = code.replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd());
    const solLines = solutionCode.replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd());
    const maxLen = Math.max(userLines.length, solLines.length);
    for (let i = 0; i < maxLen; i += 1) {
      if ((userLines[i] || '') !== (solLines[i] || '')) {
        return i + 1;
      }
    }
    return null;
  };
  const diffLine = findFirstDiffLine();

  if (!result.ok) {
    const err = result.stderr;
    if (err.includes('NameError')) {
      const m = err.match(/name '([^']+)'/);
      const missingName = m ? m[1] : 'word';
      return {
        headline: te
          ? `Mistake: '${missingName}' computer ki teliyadu (NameError)`
          : `Mistake: '${missingName}' is not defined (NameError)`,
        where: te
          ? `${diffLine ? `Line ${diffLine} lo ` : ''}'${missingName}' ani rasaru kani quotes pettaledu leda mundu save cheyyaledu.`
          : `${diffLine ? `On line ${diffLine}, ` : ''}you used '${missingName}' without quotes or before saving it.`,
        howToFix: te
          ? `Text aithe quotes ("${missingName}") pettandi, leda Box 1 lo ${diffLine ? `Line ${diffLine}` : 'code'} tho compare cheyandi.`
          : `If it is text, wrap it in quotes ("${missingName}"), or compare with Box 1.`,
      };
    }
    if (err.includes('infinite loop')) {
      return {
        headline: te ? 'Mistake: Loop aagakunda tiruguthundi!' : 'Mistake: Infinite loop detected!',
        where: te ? 'while loop condition eppudu True ga ne undipoyindi.' : 'Your while-loop condition stayed True forever.',
        howToFix: te ? 'Loop lopala counter penchandi (example: step += 1).' : 'Update your counter inside the loop (e.g., step += 1).',
      };
    }
    if (err.includes('Sandbox Security Guard')) {
      return {
        headline: te ? 'Blocked: Safe Sandbox Rule' : 'Blocked by Safe Sandbox',
        where: err,
        howToFix: te ? 'OS/file imports badulu standard Python (print, def, for, if) vadandi.' : 'Use standard Python without OS or file imports.',
      };
    }
    return {
      headline: te ? 'Syntax Mistake dorikindi' : 'Syntax Error in your code',
      where: diffLine
        ? te
          ? `Line ${diffLine} daggara syntax mistake undi (${err}).`
          : `Syntax mistake near line ${diffLine} (${err}).`
        : err,
      howToFix: te
        ? `Box 1 lo ${diffLine ? `Line ${diffLine}` : 'code'} chusi quotes (" "), brackets (), inka colon (:) exact ga match cheyandi.`
        : `Compare ${diffLine ? `line ${diffLine} ` : ''}with Box 1 — check quotes (" "), parentheses (), and colons (:).`,
    };
  }

  if (
    result.ok &&
    (result.stdout.includes('{') || result.stdout.includes('}')) &&
    solutionCode?.includes('f"')
  ) {
    return {
      headline: te
        ? 'Mistake: Quotes mundu `f` marchipoyaru!'
        : 'Mistake: You forgot the `f` before the quotes!',
      where: te
        ? `Mee output lo { } brackets alage print ayyayi: "${result.stdout.trim()}".`
        : `Your output printed literal { } brackets: "${result.stdout.trim()}".`,
      howToFix: te
        ? 'print("...") lo opening quote mundu `f` pettandi — ila: print(f"Hi {learner_name}...").'
        : 'Put an `f` right before the opening quote: print(f"Hi {learner_name}...").',
    };
  }

  const lowerOut = result.stdout.toLowerCase();
  const missing = expectedSnippets.filter((s) => !lowerOut.includes(s.toLowerCase()));
  return {
    headline: te ? 'Code run ayyindi, kani expected output raledu' : 'Code ran, but output does not match Box 3 Expected Output yet',
    where: te
      ? `${diffLine ? `Box 1 tho compare chesthe Line ${diffLine} daggara difference undi. ` : ''}Output lo (${missing.join(', ')}) miss ayyindi.`
      : `${diffLine ? `Line ${diffLine} differs from Box 1. ` : ''}Missing in output: ${missing.join(', ')}.`,
    howToFix: te
      ? `Box 1 lo unna code pattern ni Box 2 lo type cheyandi — appudu Box 3 lo expected output print avuthundi!`
      : `Follow the exact code pattern in Box 1 so Box 3 prints the expected output!`,
  };
}

export function verifyPracticeOutput(
  result: PythonRunResult,
  expectedOutputContains: string[],
  solutionCode?: string
): { passed: boolean; missing: string[] } {
  if (!result.ok) {
    return { passed: false, missing: expectedOutputContains };
  }
  if ((result.stdout.includes('{') || result.stdout.includes('}')) && solutionCode?.includes('f"')) {
    return { passed: false, missing: ['formatted variable value (missing f before quote)'] };
  }
  const lowerOut = result.stdout.toLowerCase();
  const missing = expectedOutputContains.filter(
    (snippet) => !lowerOut.includes(snippet.toLowerCase())
  );
  return {
    passed: missing.length === 0,
    missing,
  };
}
