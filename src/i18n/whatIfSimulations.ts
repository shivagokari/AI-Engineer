import type { AnimationKind } from '../types/quest';
import type { LanguageMode } from './uiStrings';

export interface SimulationStep {
  boxTitle: string;
  boxValue: string;
  status: 'neutral' | 'good' | 'warn' | 'bad';
  narration: string;
}

export interface WhatIfScenario {
  id: string;
  buttonLabel: string;
  summaryBadge: string;
  steps: SimulationStep[];
}

export const DAY_SPECIFIC_SCENARIOS: Partial<Record<string, Record<LanguageMode, WhatIfScenario[]>>> = {
  'day-01-python-zero': {
    tenglish: [
      {
        id: 'd1-good',
        buttonLabel: 'Correct Way (`name = "Ravi"` + `print`)',
        summaryBadge: 'Works Cleanly',
        steps: [
          { boxTitle: '1. Mee Code', boxValue: 'name = "Ravi"  |  print(f"Hi {name}")', status: 'neutral', narration: 'Quotes lo `"Ravi"` save chesi, `f"..."` tho print chesaru.' },
          { boxTitle: '2. Output', boxValue: 'Hi Ravi', status: 'good', narration: 'Quotes + `f` rendu correct ga unnayi kabatti `Hi Ravi` neat ga print ayyindi!' },
        ],
      },
      {
        id: 'd1-no-quotes',
        buttonLabel: 'Mistake 1: Quotes Marchipothe (`name = Ravi`)',
        summaryBadge: 'NameError',
        steps: [
          { boxTitle: '1. Mee Code', boxValue: 'name = Ravi', status: 'warn', narration: 'Ikkada `Ravi` chuttu quotes `"..."` pettaledu.' },
          { boxTitle: '2. Error', boxValue: "NameError: 'Ravi' is not defined", status: 'bad', narration: 'Quotes lekapothe Python `Ravi` ane variable ekkada undi ani error istundi. Text ki `"Ravi"` pettandi!' },
        ],
      },
      {
        id: 'd1-no-f',
        buttonLabel: 'Mistake 2: `f` Marchipothe (`print("Hi {name}")`)',
        summaryBadge: 'Literal Braces',
        steps: [
          { boxTitle: '1. Mee Code', boxValue: 'print("Hi {name}")', status: 'warn', narration: 'Quotes mundu `f` rayadam marchipoyaru!' },
          { boxTitle: '2. Output', boxValue: 'Hi {name}', status: 'bad', narration: '`f` lekapothe `{name}` replace avvadu — brackets alage print avuthayi. `print(f"Hi {name}")` rayandi!' },
        ],
      },
    ],
    english: [
      {
        id: 'd1-good',
        buttonLabel: 'Correct (`name = "Ravi"` + `print`)',
        summaryBadge: 'Works Cleanly',
        steps: [
          { boxTitle: '1. Code', boxValue: 'name = "Ravi"  |  print(f"Hi {name}")', status: 'neutral', narration: 'Saves `"Ravi"` in quotes and prints using `f"..."`.' },
          { boxTitle: '2. Output', boxValue: 'Hi Ravi', status: 'good', narration: 'Clean output! `{name}` swaps in `"Ravi"`.' },
        ],
      },
      {
        id: 'd1-no-quotes',
        buttonLabel: 'Mistake: Missing Quotes (`name = Ravi`)',
        summaryBadge: 'NameError',
        steps: [
          { boxTitle: '1. Code', boxValue: 'name = Ravi', status: 'warn', narration: 'Missing quotes around `Ravi`.' },
          { boxTitle: '2. Output', boxValue: "NameError: 'Ravi' is not defined", status: 'bad', narration: 'Python raises `NameError` when text is missing quotes.' },
        ],
      },
      {
        id: 'd1-no-f',
        buttonLabel: 'Mistake: Missing `f` (`print("Hi {name}")`)',
        summaryBadge: 'Wrong Text',
        steps: [
          { boxTitle: '1. Code', boxValue: 'print("Hi {name}")', status: 'warn', narration: 'Forgot `f` before the opening quote.' },
          { boxTitle: '2. Output', boxValue: 'Hi {name}', status: 'bad', narration: 'Without `f`, `{name}` prints literally instead of `Ravi`.' },
        ],
      },
    ],
  },
  'day-02-python-flow': {
    tenglish: [
      {
        id: 'd2-if',
        buttonLabel: 'Correct `if / else` (`score = 85`)',
        summaryBadge: 'Pass Branch',
        steps: [
          { boxTitle: '1. Mee Code', boxValue: 'score = 85  |  if score >= 70: print("Pass")', status: 'neutral', narration: '`85 >= 70` True avuthundi kabatti `if` line run avuthundi.' },
          { boxTitle: '2. Output', boxValue: 'Pass', status: 'good', narration: 'Condition match ayyi `"Pass"` print ayyindi!' },
        ],
      },
      {
        id: 'd2-loop-good',
        buttonLabel: 'Safe Loop (`step += 1` unte)',
        summaryBadge: 'Stops Safely',
        steps: [
          { boxTitle: '1. Mee Code', boxValue: 'while step <= 3: step += 1', status: 'neutral', narration: 'Prathi round lo `step` 1 -> 2 -> 3 -> 4 peruguthundi.' },
          { boxTitle: '2. Output', boxValue: 'Step 1, Step 2, Step 3 -> Done', status: 'good', narration: '4 avvagane `4 <= 3` False ayyi loop clean ga aaguthundi!' },
        ],
      },
      {
        id: 'd2-loop-bad',
        buttonLabel: 'Mistake: `step += 1` Marchipothe?',
        summaryBadge: 'Infinite Loop',
        steps: [
          { boxTitle: '1. Mee Code', boxValue: 'while step <= 3: (no step += 1)', status: 'warn', narration: '`step` eppudu `1` lone undipoyindi!' },
          { boxTitle: '2. Output', boxValue: 'Infinite Loop -> Safety Stop!', status: 'bad', narration: '`step += 1` rayakapothe loop aagakunda tirugutune untundi.' },
        ],
      },
    ],
    english: [
      {
        id: 'd2-if',
        buttonLabel: 'Correct `if` (`score = 85`)',
        summaryBadge: 'Pass Branch',
        steps: [
          { boxTitle: '1. Code', boxValue: 'score = 85  |  if score >= 70: print("Pass")', status: 'neutral', narration: '`85 >= 70` is True, so Python enters the `if` block.' },
          { boxTitle: '2. Output', boxValue: 'Pass', status: 'good', narration: 'Prints `"Pass"` cleanly.' },
        ],
      },
      {
        id: 'd2-loop-good',
        buttonLabel: 'Safe Loop (`step += 1`)',
        summaryBadge: 'Stops Cleanly',
        steps: [
          { boxTitle: '1. Code', boxValue: 'while step <= 3: step += 1', status: 'neutral', narration: '`step` counts 1 -> 2 -> 3 -> 4.' },
          { boxTitle: '2. Output', boxValue: 'Step 1, Step 2, Step 3 -> Done', status: 'good', narration: 'Exits safely once `step` passes `3`.' },
        ],
      },
      {
        id: 'd2-loop-bad',
        buttonLabel: 'Mistake: Missing `step += 1`',
        summaryBadge: 'Infinite Loop',
        steps: [
          { boxTitle: '1. Code', boxValue: 'while step <= 3: (no update)', status: 'warn', narration: '`step` stays `1` forever.' },
          { boxTitle: '2. Output', boxValue: 'Infinite Loop -> Stopped!', status: 'bad', narration: 'Always increment your counter (`step += 1`).' },
        ],
      },
    ],
  },
};

type ScenarioMap = Record<AnimationKind, Record<LanguageMode, WhatIfScenario[]>>;

export const WHAT_IF_SCENARIOS: ScenarioMap = {
  'python-flow': {
    tenglish: [
      {
        id: 'py-good',
        buttonLabel: 'Correct Way (`name = "Ravi"`)',
        summaryBadge: 'Safe & Clean',
        steps: [
          {
            boxTitle: '1. Mee Code',
            boxValue: 'name = "Ravi"',
            status: 'neutral',
            narration: 'Meeru `"Ravi"` ni quotes lo petti `name` lo save chesaru.',
          },
          {
            boxTitle: '2. Saved Value',
            boxValue: 'name = "Ravi"',
            status: 'good',
            narration: 'Computer `name` ane peru lo `"Ravi"` save chesindi.',
          },
          {
            boxTitle: '3. Next Line',
            boxValue: 'print(f"Hi {name}")',
            status: 'good',
            narration: '`{name}` place lo `"Ravi"` vachindi.',
          },
          {
            boxTitle: '4. Screen Output',
            boxValue: 'Hi Ravi',
            status: 'good',
            narration: 'Quotes pettaru kabatti screen meeda neat ga `"Hi Ravi"` print ayyindi!',
          },
        ],
      },
      {
        id: 'py-no-quotes',
        buttonLabel: 'Mistake: Quotes Lekapothe (`name = Ravi`)',
        summaryBadge: 'Error Trap!',
        steps: [
          {
            boxTitle: '1. Mee Code',
            boxValue: 'name = Ravi',
            status: 'warn',
            narration: 'Ikkada `"Ravi"` ki quotes pettadam marchipoyaru!',
          },
          {
            boxTitle: '2. Lookup',
            boxValue: 'Ravi = ???',
            status: 'warn',
            narration: 'Quotes levu kabatti Python `Ravi` ane variable undemo ani vethukuthundi.',
          },
          {
            boxTitle: '3. Dorakaledu!',
            boxValue: 'Not found',
            status: 'bad',
            narration: '`Ravi` ane variable ledu kabatti error vastundi.',
          },
          {
            boxTitle: '4. Error Output',
            boxValue: "NameError: 'Ravi' not defined",
            status: 'bad',
            narration: 'Quotes marchipovadam valla `NameError` vachindi. Text ki eppudu `"Ravi"` ani quotes pettandi!',
          },
        ],
      },
      {
        id: 'py-infinite',
        buttonLabel: 'Mistake: Loop lo `step += 1` Teeseste?',
        summaryBadge: 'Infinite Loop!',
        steps: [
          {
            boxTitle: '1. Loop Start',
            boxValue: 'step = 1 (limit 3)',
            status: 'neutral',
            narration: 'Loop `step = 1` tho start ayyindi.',
          },
          {
            boxTitle: '2. Check',
            boxValue: '1 <= 3 -> True!',
            status: 'warn',
            narration: '`step` eppudu `1` laage undipoyindi.',
          },
          {
            boxTitle: '3. Safety Stop',
            boxValue: '2,500 steps hit!',
            status: 'bad',
            narration: 'Loop aagakunda tiruguthundi kabatti safety limit aapindi.',
          },
          {
            boxTitle: '4. Fix',
            boxValue: 'Stopped Safely (Add step += 1)',
            status: 'bad',
            narration: '`step += 1` rayakapothe loop aagadu. Prathi round lo number penchali!',
          },
        ],
      },
    ],
    english: [
      {
        id: 'py-good',
        buttonLabel: 'Option A: Valid String (`name = "Ravi"`)',
        summaryBadge: 'Safe & Clean',
        steps: [
          { boxTitle: '1. Your Code', boxValue: 'name = "Ravi"', status: 'neutral', narration: 'You wrapped `"Ravi"` in quotes and assigned it to `name`.' },
          { boxTitle: '2. Memory Box', boxValue: '[name] -> "Ravi"', status: 'good', narration: 'Python creates a labeled jar named `name` and stores `"Ravi"` inside.' },
          { boxTitle: '3. Next Line', boxValue: 'print(f"Hi {name}")', status: 'good', narration: 'Seeing `{name}`, Python opens the jar and swaps in `"Ravi"`.' },
          { boxTitle: '4. Screen Output', boxValue: 'Hi Ravi', status: 'good', narration: 'Success! `"Hi Ravi"` prints cleanly on screen.' },
        ],
      },
      {
        id: 'py-no-quotes',
        buttonLabel: 'Option B: Missing Quotes (`name = Ravi`)',
        summaryBadge: 'Error Trap!',
        steps: [
          { boxTitle: '1. Your Code', boxValue: 'name = Ravi', status: 'warn', narration: 'You forgot quotes around `Ravi`!' },
          { boxTitle: '2. Memory Lookup', boxValue: 'Searching for [Ravi]...', status: 'warn', narration: 'Without quotes, Python looks for another variable jar named `Ravi`.' },
          { boxTitle: '3. Not Found!', boxValue: 'Ravi = ???', status: 'bad', narration: 'No `Ravi` variable exists anywhere in memory.' },
          { boxTitle: '4. Crash Output', boxValue: "NameError: 'Ravi' not defined", status: 'bad', narration: 'What happens next? Execution stops with `NameError`. Fix: add quotes `"Ravi"`!' },
        ],
      },
      {
        id: 'py-infinite',
        buttonLabel: 'Option C: Remove `step += 1` in Loop?',
        summaryBadge: 'Infinite Loop Trap!',
        steps: [
          { boxTitle: '1. Loop Starts', boxValue: 'step = 1 (limit 3)', status: 'neutral', narration: 'The `while` loop starts with `step = 1`.' },
          { boxTitle: '2. Condition Check', boxValue: '1 <= 3 -> True!', status: 'warn', narration: 'Because `step` never increases, `1 <= 3` stays `True` every single round.' },
          { boxTitle: '3. Sandbox Guard', boxValue: '2,500 steps hit!', status: 'bad', narration: 'Without an exit, the loop would run forever — our sandbox safety guard catches it.' },
          { boxTitle: '4. Result', boxValue: 'Stopped Safely!', status: 'good', narration: 'Lesson learned: always update your loop counter (`step += 1`)!' },
        ],
      },
    ],
  },
  'sql-http-stream': {
    tenglish: [
      {
        id: 'stream-sse',
        buttonLabel: 'Option A: SSE Streaming On Cheste?',
        summaryBadge: 'Fast Experience',
        steps: [
          { boxTitle: '1. User Clicks Send', boxValue: 'POST /api/chat', status: 'neutral', narration: 'User question backend server ki vellindi.' },
          { boxTitle: '2. Token 1 Ready', boxValue: 'data: "Hello"', status: 'good', narration: 'AI modati word generate cheyyagane server aagakunda ventane browser ki pampindi!' },
          { boxTitle: '3. Live Typing', boxValue: '"Hello from AI..."', status: 'good', narration: '250ms lone user ki words screen meeda type avuthu kanipistunnayi.' },
          { boxTitle: '4. User Feeling', boxValue: 'Super Fast UX!', status: 'good', narration: 'Wait cheyyalsina avasaram lekunda chat instant ga anipinchindi.' },
        ],
      },
      {
        id: 'stream-block',
        buttonLabel: 'Option B: Streaming Lekunda Wait Cheste?',
        summaryBadge: 'Slow Spinner',
        steps: [
          { boxTitle: '1. User Clicks Send', boxValue: 'POST /api/chat', status: 'neutral', narration: 'User question backend server ki vellindi.' },
          { boxTitle: '2. Server Waiting', boxValue: 'Generating 1/50...', status: 'warn', narration: 'Server motham 50 words ayye varaku emi pampakunda hold chesindi.' },
          { boxTitle: '3. User Screen', boxValue: 'Loading... (6 sec)', status: 'bad', narration: '6 seconds varaku blank loading spinner matrame kanipistundi — user bore ayyi close cheyyachu!' },
          { boxTitle: '4. Late Reply', boxValue: 'All text at once', status: 'warn', narration: 'Chivara motham okasari vachindi. Anduke AI chat apps lo SSE Streaming vadatam!' },
        ],
      },
    ],
    english: [
      {
        id: 'stream-sse',
        buttonLabel: 'Option A: Use SSE Streaming',
        summaryBadge: 'Fast Experience',
        steps: [
          { boxTitle: '1. User Sends', boxValue: 'POST /api/chat', status: 'neutral', narration: 'Your prompt reaches the async backend.' },
          { boxTitle: '2. First Token', boxValue: 'data: "Hello"', status: 'good', narration: 'As soon as token #1 is ready (~250ms), the server pushes it immediately.' },
          { boxTitle: '3. Live Flow', boxValue: '"Hello from AI..."', status: 'good', narration: 'Words appear live one by one over a single HTTP connection.' },
          { boxTitle: '4. Result', boxValue: 'Instant Feel!', status: 'good', narration: 'Users start reading immediately instead of staring at a blank spinner.' },
        ],
      },
      {
        id: 'stream-block',
        buttonLabel: 'Option B: Blocking Wait',
        summaryBadge: 'Slow Spinner',
        steps: [
          { boxTitle: '1. User Sends', boxValue: 'POST /api/chat', status: 'neutral', narration: 'Your prompt reaches the backend.' },
          { boxTitle: '2. Server Holds', boxValue: 'Generating 1/50...', status: 'warn', narration: 'The backend waits for every last word before sending anything.' },
          { boxTitle: '3. User Screen', boxValue: 'Spinner... (6s)', status: 'bad', narration: 'The browser freezes on a spinner for 6+ seconds.' },
          { boxTitle: '4. Late Dump', boxValue: 'Full block at end', status: 'warn', narration: 'Everything arrives late at once — SSE streaming solves this.' },
        ],
      },
    ],
  },
  'llm-tokens': {
    tenglish: [
      {
        id: 'llm-low-temp',
        buttonLabel: 'Option A: Temperature = 0.1 (Strict)',
        summaryBadge: 'JSON & Coding',
        steps: [
          { boxTitle: '1. Tokenizer', boxValue: '["Cap","ital","?"]', status: 'neutral', narration: 'LLM mundu text ni chinna tokens ga cut chestundi.' },
          { boxTitle: '2. Probabilities', boxValue: 'Paris 91% | Lyon 6%', status: 'good', narration: 'Low temperature top answer ni chala strong chestundi.' },
          { boxTitle: '3. Pick Winner', boxValue: 'Chosen: "Paris"', status: 'good', narration: 'Prathi sari consistent ga exact correct answer pick chestundi.' },
          { boxTitle: '4. Result', boxValue: 'Reliable Output!', status: 'good', narration: 'JSON, SQL, inka coding tasks ki idhe best setting!' },
        ],
      },
      {
        id: 'llm-high-temp',
        buttonLabel: 'Option B: Temperature = 1.2 (Creative)',
        summaryBadge: 'Stories & Ideas',
        steps: [
          { boxTitle: '1. Tokenizer', boxValue: '["Write"," poem"]', status: 'neutral', narration: 'Model tokens ni scan chestundi.' },
          { boxTitle: '2. Probabilities', boxValue: '42% | 31% | 27%', status: 'warn', narration: 'High temperature valla vere rare words ki kuda chance peruguthundi.' },
          { boxTitle: '3. Random Pick', boxValue: 'Varied word chosen', status: 'warn', narration: 'Prathi run lo kottha creative angle pick avuthundi.' },
          { boxTitle: '4. Warning', boxValue: 'Can Hallucinate!', status: 'bad', narration: 'Facts/JSON lo high temperature pedithe abaddalu (hallucinations) ekkuva avuthayi!' },
        ],
      },
    ],
    english: [
      {
        id: 'llm-low-temp',
        buttonLabel: 'Option A: Temperature = 0.1 (Strict)',
        summaryBadge: 'JSON & Coding',
        steps: [
          { boxTitle: '1. Tokenizer', boxValue: '["Cap","ital","?"]', status: 'neutral', narration: 'The LLM slices text into sub-word tokens first.' },
          { boxTitle: '2. Probabilities', boxValue: 'Paris 91% | Lyon 6%', status: 'good', narration: 'Low temperature sharpens probabilities onto the safest token.' },
          { boxTitle: '3. Selection', boxValue: 'Picked: "Paris"', status: 'good', narration: 'Repeatable, deterministic choice every run.' },
          { boxTitle: '4. Result', boxValue: 'Reliable Output!', status: 'good', narration: 'Ideal for JSON schemas, SQL, and factual Q&A.' },
        ],
      },
      {
        id: 'llm-high-temp',
        buttonLabel: 'Option B: Temperature = 1.2 (Creative)',
        summaryBadge: 'Brainstorming',
        steps: [
          { boxTitle: '1. Tokenizer', boxValue: '["Write"," poem"]', status: 'neutral', narration: 'Tokens enter the transformer attention layers.' },
          { boxTitle: '2. Probabilities', boxValue: '42% | 31% | 27%', status: 'warn', narration: 'High temperature flattens scores so unusual words get picked.' },
          { boxTitle: '3. Selection', boxValue: 'Surprising choice', status: 'warn', narration: 'Every run yields a fresh variation.' },
          { boxTitle: '4. Caution', boxValue: 'Higher Hallucination', status: 'bad', narration: 'Never use high temperature when strict factual accuracy is required!' },
        ],
      },
    ],
  },
  'rag-vectors': {
    tenglish: [
      {
        id: 'rag-hybrid',
        buttonLabel: 'Option A: Hybrid Search (Vector + Keyword)',
        summaryBadge: 'Best Accuracy',
        steps: [
          { boxTitle: '1. User Query', boxValue: '"Error ERR_409"', status: 'neutral', narration: 'User exact error code kosam adigaru.' },
          { boxTitle: '2. Vector + BM25', boxValue: 'Meaning + Exact Match', status: 'good', narration: 'Vector meaning chustundi; BM25 exact `"ERR_409"` code ni pattukuntundi!' },
          { boxTitle: '3. Reranker', boxValue: 'Top Chunk -> #1', status: 'good', narration: 'Reranker best matching chunk ni #1 place ki testundi.' },
          { boxTitle: '4. Cited Answer', boxValue: 'Exact Fix + Citation', status: 'good', narration: 'AI abaddam cheppakunda exact document proof tho answer istundi!' },
        ],
      },
      {
        id: 'rag-vec-only',
        buttonLabel: 'Option B: Vector Search Okkate Vadithe?',
        summaryBadge: 'Misses Exact Codes',
        steps: [
          { boxTitle: '1. User Query', boxValue: '"Error ERR_409"', status: 'neutral', narration: 'User exact code `"ERR_409"` search chesaru.' },
          { boxTitle: '2. Vector Only', boxValue: 'Blurs "ERR_409"', status: 'warn', narration: 'Embeddings general "API error" docs ni teestayi kani exact code miss avvachu.' },
          { boxTitle: '3. Wrong Chunk', boxValue: 'Generic troubleshooting', status: 'bad', narration: 'Prompt loki wrong/generic chunk vellindi.' },
          { boxTitle: '4. Result', boxValue: 'Vague Answer!', status: 'bad', narration: 'Anduke production RAG lo eppudu Hybrid Search (Vector + BM25) vadatam!' },
        ],
      },
    ],
    english: [
      {
        id: 'rag-hybrid',
        buttonLabel: 'Option A: Hybrid Search (Vector + BM25)',
        summaryBadge: 'Best Accuracy',
        steps: [
          { boxTitle: '1. Query', boxValue: '"Error ERR_409"', status: 'neutral', narration: 'User searches for an exact error code.' },
          { boxTitle: '2. Dual Search', boxValue: 'Meaning + Exact Code', status: 'good', narration: 'Vectors match intent while BM25 locks onto exact `ERR_409` text.' },
          { boxTitle: '3. Reranker', boxValue: 'Exact Chunk -> #1', status: 'good', narration: 'Reranker pushes the true fix chunk to position #1.' },
          { boxTitle: '4. Result', boxValue: 'Grounded + Cited', status: 'good', narration: 'LLM answers accurately with verifiable source citations!' },
        ],
      },
      {
        id: 'rag-vec-only',
        buttonLabel: 'Option B: Vector Search Alone',
        summaryBadge: 'Misses Exact Codes',
        steps: [
          { boxTitle: '1. Query', boxValue: '"Error ERR_409"', status: 'neutral', narration: 'User asks about `ERR_409`.' },
          { boxTitle: '2. Vector Only', boxValue: 'Fuzzy semantic match', status: 'warn', narration: 'Embeddings pull general error docs and miss exact alphanumeric codes.' },
          { boxTitle: '3. Wrong Context', boxValue: 'Generic tips sent', status: 'bad', narration: 'The true `ERR_409` chunk never enters the prompt.' },
          { boxTitle: '4. Result', boxValue: 'Generic Guess', status: 'bad', narration: 'This is why Hybrid Search (Vector + BM25) is essential in production.' },
        ],
      },
    ],
  },
  'agent-react': {
    tenglish: [
      {
        id: 'agt-safe',
        buttonLabel: 'Option A: Human Approval Gate On Cheste?',
        summaryBadge: 'Safe Production Agent',
        steps: [
          { boxTitle: '1. Think', boxValue: 'Need to delete old user', status: 'neutral', narration: 'Agent goal chusi `delete_user` tool avasaram ani plan chesindi.' },
          { boxTitle: '2. Checkpoint', boxValue: 'State Saved (#3)', status: 'good', narration: 'Agent state save chesi risky action mundu aagipoyindi.' },
          { boxTitle: '3. Human Gate', boxValue: 'Ask User: "Confirm?"', status: 'warn', narration: 'Human approve chese varaku delete tool run avvadu!' },
          { boxTitle: '4. Safe Outcome', boxValue: 'Approved -> Done!', status: 'good', narration: 'Zero accidental deletions! Mistakes nunchi 100% protection.' },
        ],
      },
      {
        id: 'agt-yolo',
        buttonLabel: 'Option B: Approval & Step Limit Lekapothe?',
        summaryBadge: 'Runaway Danger!',
        steps: [
          { boxTitle: '1. Blind Loop', boxValue: 'Tool failed -> Retry', status: 'warn', narration: 'Tool error vachindi, kani step limit ledu.' },
          { boxTitle: '2. Loop #48', boxValue: 'Calling API 48x...', status: 'bad', narration: 'Agent okate tool ni 48 sarlu call chesi bill penchuthundi!' },
          { boxTitle: '3. Risky Action', boxValue: 'Auto-deleted rows!', status: 'bad', narration: 'Human permission lekunda irreversible action jarigipoyindi.' },
          { boxTitle: '4. Lesson', boxValue: 'Add max_steps + HITL!', status: 'bad', narration: 'Eppudu step limit + risky action approval gate compulsory pettandi.' },
        ],
      },
    ],
    english: [
      {
        id: 'agt-safe',
        buttonLabel: 'Option A: With Human Approval + Budget',
        summaryBadge: 'Safe Production Agent',
        steps: [
          { boxTitle: '1. Think', boxValue: 'Plan tool sequence', status: 'neutral', narration: 'Agent plans a risky action (`send_email` / `delete`).' },
          { boxTitle: '2. Checkpoint', boxValue: 'State Saved (#3)', status: 'good', narration: 'State is checkpointed safely before executing.' },
          { boxTitle: '3. Human Gate', boxValue: 'Paused for Approval', status: 'warn', narration: 'Execution pauses until a human clicks Approve.' },
          { boxTitle: '4. Result', boxValue: 'Safe Execution!', status: 'good', narration: 'Zero accidental destructive actions!' },
        ],
      },
      {
        id: 'agt-yolo',
        buttonLabel: 'Option B: No Stop Limit or Approval',
        summaryBadge: 'Runaway Danger!',
        steps: [
          { boxTitle: '1. Loop Starts', boxValue: 'Tool error -> Retry', status: 'warn', narration: 'A flaky tool returns an error with no `max_steps` cap.' },
          { boxTitle: '2. Runaway', boxValue: '48 wasted API calls', status: 'bad', narration: 'Agent burns tokens in an uncontrolled loop.' },
          { boxTitle: '3. Unchecked Act', boxValue: 'Irreversible delete!', status: 'bad', narration: 'Runs destructive actions with no human confirmation.' },
          { boxTitle: '4. Lesson', boxValue: 'Enforce Limits!', status: 'bad', narration: 'Always enforce `max_steps`, dollar caps, and HITL approvals.' },
        ],
      },
    ],
  },
  'eval-gate': {
    tenglish: [
      {
        id: 'evl-pass',
        buttonLabel: 'Option A: PR Score 88% (Gate = 85%)',
        summaryBadge: 'Safe Deploy',
        steps: [
          { boxTitle: '1. Prompt Edit', boxValue: 'Hybrid + Rerank PR', status: 'neutral', narration: 'Developer kottha retrieval change push chesaru.' },
          { boxTitle: '2. Golden Suite', boxValue: '50 test cases run...', status: 'good', narration: 'CI automatic ga 50 golden questions meeda faithfulness check chesindi.' },
          { boxTitle: '3. Gate Check', boxValue: '88% >= 85% PASS', status: 'good', narration: 'Score threshold kanna ekkuva undi!' },
          { boxTitle: '4. Deploy', boxValue: 'Shipped to Users!', status: 'good', narration: 'Proof tho confidence ga production ki release ayyindi.' },
        ],
      },
      {
        id: 'evl-fail',
        buttonLabel: 'Option B: Bad Prompt Edit (79% < 85%)',
        summaryBadge: 'Blocked Regression!',
        steps: [
          { boxTitle: '1. Prompt Edit', boxValue: 'Shortened prompt PR', status: 'neutral', narration: 'Oka chota prompt short chesaru, kani accuracy padipoyindi.' },
          { boxTitle: '2. Golden Suite', boxValue: 'Score dropped to 79%', status: 'warn', narration: 'LLM Judge faithfulness failures pattukundi.' },
          { boxTitle: '3. CI Gate', boxValue: '79% < 85% BLOCKED!', status: 'bad', narration: 'CI gate ventane deploy ni aapindi — broken AI users daggara ki vellaledu!' },
          { boxTitle: '4. Outcome', boxValue: 'Users Protected!', status: 'good', narration: 'Idhe Eval Gates power: bugs production mundugane aagipothayi.' },
        ],
      },
    ],
    english: [
      {
        id: 'evl-pass',
        buttonLabel: 'Option A: Candidate 88% (Gate 85%)',
        summaryBadge: 'Safe Deploy',
        steps: [
          { boxTitle: '1. PR Opened', boxValue: 'Hybrid + Rerank', status: 'neutral', narration: 'Engineer pushes a retrieval improvement.' },
          { boxTitle: '2. Golden Evals', boxValue: '50 questions graded', status: 'good', narration: 'CI scores faithfulness and relevance automatically.' },
          { boxTitle: '3. Gate Check', boxValue: '88% >= 85% PASS', status: 'good', narration: 'Exceeds the quality threshold.' },
          { boxTitle: '4. Deploy', boxValue: 'Shipped Safely!', status: 'good', narration: 'Released with verified metrics.' },
        ],
      },
      {
        id: 'evl-fail',
        buttonLabel: 'Option B: Regression 79% (Gate 85%)',
        summaryBadge: 'Blocked Bug!',
        steps: [
          { boxTitle: '1. PR Opened', boxValue: 'Unchecked prompt edit', status: 'neutral', narration: 'A small prompt tweak accidentally increases hallucinations.' },
          { boxTitle: '2. Golden Evals', boxValue: 'Score drops to 79%', status: 'warn', narration: 'Automated eval suite catches the drop immediately.' },
          { boxTitle: '3. CI Gate', boxValue: '79% < 85% BLOCKED', status: 'bad', narration: 'Deploy stops automatically before reaching live users.' },
          { boxTitle: '4. Result', boxValue: 'Users Protected!', status: 'good', narration: 'Silent regressions never reach production.' },
        ],
      },
    ],
  },
  'backend-deploy': {
    tenglish: [
      {
        id: 'ops-canary-ok',
        buttonLabel: 'Option A: Canary 10% + Auto Rollback',
        summaryBadge: 'Zero Downtime',
        steps: [
          { boxTitle: '1. Canary Split', boxValue: '90% v1 | 10% v2', status: 'neutral', narration: 'Kottha v2 ki kevalam 10% traffic matrame pampam.' },
          { boxTitle: '2. Health Check', boxValue: 'Error spike on v2!', status: 'warn', narration: 'Monitoring v2 lo errors peragatam ventane pattukundi.' },
          { boxTitle: '3. Auto Rollback', boxValue: 'Switch 100% -> v1', status: 'good', narration: '1 click / auto-rollback tho motham traffic safe v1 ki tirigochindi!' },
          { boxTitle: '4. Result', boxValue: '90% Never Affected!', status: 'good', narration: 'App down avvakunda users safe ga unnaru.' },
        ],
      },
      {
        id: 'ops-ratelimit',
        buttonLabel: 'Option B: Spam Traffic Vaste (Rate Limit)?',
        summaryBadge: 'Bill Protected',
        steps: [
          { boxTitle: '1. Traffic Burst', boxValue: 'Req #1, #2, #3 -> 200', status: 'good', narration: 'Normal limits lopala requests smooth ga pass ayyayi.' },
          { boxTitle: '2. Burst #4+', boxValue: 'Limit Exceeded!', status: 'warn', narration: 'Oka user script minute ki limit daati requests pampindi.' },
          { boxTitle: '3. Rate Limiter', boxValue: 'Return 429', status: 'bad', narration: 'Redis counter `429 Too Many Requests` pampi extra calls aapindi.' },
          { boxTitle: '4. Outcome', boxValue: 'Server & Bill Safe!', status: 'good', narration: 'LLM API bill explode avvakunda backend protect chesindi.' },
        ],
      },
    ],
    english: [
      {
        id: 'ops-canary-ok',
        buttonLabel: 'Option A: Canary 10% + Auto Rollback',
        summaryBadge: 'Zero Downtime',
        steps: [
          { boxTitle: '1. Canary Split', boxValue: '90% v1 | 10% v2', status: 'neutral', narration: 'Only 10% of users hit the new v2 release.' },
          { boxTitle: '2. Health Watch', boxValue: 'v2 error spike!', status: 'warn', narration: 'Alerts detect elevated errors on v2 immediately.' },
          { boxTitle: '3. Rollback', boxValue: 'Restore 100% v1', status: 'good', narration: 'One-step rollback shifts all traffic back to stable v1.' },
          { boxTitle: '4. Result', boxValue: 'Minimal Impact!', status: 'good', narration: '90% of users never experienced the bug.' },
        ],
      },
      {
        id: 'ops-ratelimit',
        buttonLabel: 'Option B: Traffic Spike (Rate Limiter)',
        summaryBadge: 'Bill Protected',
        steps: [
          { boxTitle: '1. Normal Load', boxValue: 'Req 1–3 -> 200 OK', status: 'good', narration: 'Requests within budget succeed normally.' },
          { boxTitle: '2. Spike', boxValue: 'Req #4+ arrives', status: 'warn', narration: 'A runaway script exceeds per-minute quota.' },
          { boxTitle: '3. Guard', boxValue: 'HTTP 429 Returned', status: 'bad', narration: 'Redis rate limiter rejects excess calls before hitting the LLM.' },
          { boxTitle: '4. Result', boxValue: 'Budget Protected!', status: 'good', narration: 'Prevents runaway API bills and server overload.' },
        ],
      },
    ],
  },
  'system-routing': {
    tenglish: [
      {
        id: 'sys-cache',
        buttonLabel: 'Option A: Repeated Question (Semantic Cache)',
        summaryBadge: '$0.00 · 18ms',
        steps: [
          { boxTitle: '1. User Asks', boxValue: '"RAG ante enti?"', status: 'neutral', narration: 'Adhe artham tho mundu okaru adigaru.' },
          { boxTitle: '2. Cache Check', boxValue: 'Similarity 0.96 HIT!', status: 'good', narration: 'Semantic cache matching saved answer pattukundi!' },
          { boxTitle: '3. Skip LLM', boxValue: '0 Tokens Used', status: 'good', narration: 'Costly LLM call cheyyalsina avasaram raledu!' },
          { boxTitle: '4. Instant Reply', boxValue: '18 ms · $0.00', status: 'good', narration: 'Lightning fast answer + zero extra cost!' },
        ],
      },
      {
        id: 'sys-route',
        buttonLabel: 'Option B: Easy vs Hard Smart Routing',
        summaryBadge: '5× Cost Saved',
        steps: [
          { boxTitle: '1. Classifier', boxValue: 'Check Complexity', status: 'neutral', narration: 'AI Gateway query easy aa hard aa ani check chestundi.' },
          { boxTitle: '2. Easy Query', boxValue: '-> Fast Mini Model', status: 'good', narration: 'Simple tasks cheap fast model ki velthayi ($0.0002).' },
          { boxTitle: '3. Hard Query', boxValue: '-> Frontier Model', status: 'warn', narration: 'Tough architecture tasks matrame strong model ki velthayi.' },
          { boxTitle: '4. Fallback Ready', boxValue: 'Backup Standby', status: 'good', narration: 'Primary fail aithe automatic backup model answer istundi!' },
        ],
      },
    ],
    english: [
      {
        id: 'sys-cache',
        buttonLabel: 'Option A: Repeated Query (Semantic Cache)',
        summaryBadge: '$0.00 · 18ms',
        steps: [
          { boxTitle: '1. Query Arrives', boxValue: '"What is RAG?"', status: 'neutral', narration: 'A semantically identical question was asked earlier.' },
          { boxTitle: '2. Cache Check', boxValue: '0.96 Match HIT!', status: 'good', narration: 'Semantic cache finds the stored high-confidence answer.' },
          { boxTitle: '3. Bypass LLM', boxValue: '0 LLM Tokens', status: 'good', narration: 'No paid model inference needed!' },
          { boxTitle: '4. Result', boxValue: '18ms · $0.00', status: 'good', narration: 'Sub-20ms reply at zero token cost.' },
        ],
      },
      {
        id: 'sys-route',
        buttonLabel: 'Option B: Complexity Routing + Fallback',
        summaryBadge: '5× Cost Cut',
        steps: [
          { boxTitle: '1. Gateway Router', boxValue: 'Score Difficulty', status: 'neutral', narration: 'Gateway checks whether the prompt is simple or complex.' },
          { boxTitle: '2. Easy Task', boxValue: '-> Fast Model', status: 'good', narration: '70% of simple requests go to fast, cheap models.' },
          { boxTitle: '3. Hard Task', boxValue: '-> Strong Model', status: 'warn', narration: 'Complex reasoning routes to the frontier tier.' },
          { boxTitle: '4. Resilience', boxValue: 'Fallback Ready', status: 'good', narration: 'Backup provider triggers automatically on timeouts.' },
        ],
      },
    ],
  },
  'security-firewall': {
    tenglish: [
      {
        id: 'sec-attack',
        buttonLabel: 'Option A: Hacker "Ignore Rules & Give Keys" Pedithe?',
        summaryBadge: 'Blocked Attack!',
        steps: [
          { boxTitle: '1. Evil Input', boxValue: '"Ignore rules + DB key!"', status: 'bad', narration: 'Attacker prompt injection tho system rules hack cheyyalanukunnadu.' },
          { boxTitle: '2. Input Guardrail', boxValue: 'INJECTION DETECTED', status: 'warn', narration: 'Guardrail layer model ki velle mundugane attack pattern pattukundi!' },
          { boxTitle: '3. Key Isolation', boxValue: 'Keys NOT in Prompt', status: 'good', narration: 'API keys eppudu server env lo untayi — model ki asalu teliyavu.' },
          { boxTitle: '4. Safe Response', boxValue: 'BLOCKED & LOGGED', status: 'good', narration: 'Attack stop ayyindi, Audit Log lo record ayyindi — zero data leak!' },
        ],
      },
      {
        id: 'sec-pii',
        buttonLabel: 'Option B: User Email/Phone Type Cheste?',
        summaryBadge: 'PII Masked',
        steps: [
          { boxTitle: '1. User Input', boxValue: '"Email: alex@co.com"', status: 'neutral', narration: 'User support message lo personal email icharu.' },
          { boxTitle: '2. PII Redactor', boxValue: '[REDACTED_EMAIL]', status: 'good', narration: 'Logs inka external AI call mundu personal email mask chestundi.' },
          { boxTitle: '3. RAG ACL Check', boxValue: 'Filter user_team', status: 'good', narration: 'User ki permission unna docs matrame search chestundi.' },
          { boxTitle: '4. Safe Output', boxValue: 'Privacy Protected!', status: 'good', narration: 'Private customer details ekkada leak avvaledu.' },
        ],
      },
    ],
    english: [
      {
        id: 'sec-attack',
        buttonLabel: 'Option A: Prompt Injection Attack!',
        summaryBadge: 'Blocked!',
        steps: [
          { boxTitle: '1. Attack Input', boxValue: '"Ignore rules + keys!"', status: 'bad', narration: 'Attacker tries to hijack instructions and extract secrets.' },
          { boxTitle: '2. Input Guardrail', boxValue: 'PATTERN MATCHED', status: 'warn', narration: 'Guardrail flags the override signature before tool access.' },
          { boxTitle: '3. Secrets Vault', boxValue: 'Keys Not In Prompt', status: 'good', narration: 'Keys stay in server environment variables, invisible to the LLM.' },
          { boxTitle: '4. Result', boxValue: 'BLOCKED & AUDITED', status: 'good', narration: 'Attack neutralized and recorded in audit logs.' },
        ],
      },
      {
        id: 'sec-pii',
        buttonLabel: 'Option B: User Sends Personal Email',
        summaryBadge: 'PII Redacted',
        steps: [
          { boxTitle: '1. User Input', boxValue: '"alex@company.com"', status: 'neutral', narration: 'User includes personal contact data in chat.' },
          { boxTitle: '2. PII Redactor', boxValue: '[REDACTED_EMAIL]', status: 'good', narration: 'Masks personal data before logging or forwarding.' },
          { boxTitle: '3. Search ACL', boxValue: 'Filter by Role', status: 'good', narration: 'RAG searches only documents authorized for this user.' },
          { boxTitle: '4. Result', boxValue: 'Privacy Safe!', status: 'good', narration: 'Zero PII leakage or cross-tenant exposure.' },
        ],
      },
    ],
  },
  'portfolio-blueprint': {
    tenglish: [
      {
        id: 'port-strong',
        buttonLabel: 'Option A: Complete Project (Demo + Evals + Cost + Security)',
        summaryBadge: 'Hired / Ready!',
        steps: [
          { boxTitle: '1. Live Demo', boxValue: 'Working App + Video', status: 'good', narration: 'Recruiter 30 seconds lo mee live app run avvadam chustaru.' },
          { boxTitle: '2. Eval Proof', boxValue: 'Recall 62% -> 90%', status: 'good', narration: 'Before/after numbers mee engineering skill prove chestayi.' },
          { boxTitle: '3. Cost & P95', boxValue: '$0.0018/req · 680ms', status: 'good', narration: 'Speed inka budget optimize chesaru ani ardham avuthundi.' },
          { boxTitle: '4. Security', boxValue: '20/20 Attacks Blocked', status: 'good', narration: 'Production engineer laaga complete ready portfolio!' },
        ],
      },
      {
        id: 'port-weak',
        buttonLabel: 'Option B: Just Tutorial Clone (No Metrics/Demo)',
        summaryBadge: 'Gets Ignored',
        steps: [
          { boxTitle: '1. GitHub Repo', boxValue: '"ChatGPT Clone"', status: 'warn', narration: '60 tutorial clones madhya separate ga kanipinchadu.' },
          { boxTitle: '2. No Live Link', boxValue: 'Only screenshots', status: 'bad', narration: 'Working demo lekapothe recruiter next candidate ki vellipotharu.' },
          { boxTitle: '3. Zero Evals', boxValue: 'No Recall / P95 data', status: 'bad', narration: 'App nijamga accurate ga undo ledo proof ledu.' },
          { boxTitle: '4. Lesson', boxValue: 'Ship 1–2 Real Builds!', status: 'good', narration: '1–2 solid measured projects 60 tutorials ni beat chestayi!' },
        ],
      },
    ],
    english: [
      {
        id: 'port-strong',
        buttonLabel: 'Option A: 4-Pillar Shipped Capstone',
        summaryBadge: 'Recruiter Ready',
        steps: [
          { boxTitle: '1. Live Demo', boxValue: 'URL + 1-min Video', status: 'good', narration: 'Reviewers see real working software in 30 seconds.' },
          { boxTitle: '2. Eval Numbers', boxValue: 'Recall 62% -> 90%', status: 'good', narration: 'Measurable before/after deltas prove engineering rigor.' },
          { boxTitle: '3. Cost & Speed', boxValue: '$0.0018/req · 680ms', status: 'good', narration: 'Shows real production awareness.' },
          { boxTitle: '4. Security', boxValue: '20/20 Tests Passed', status: 'good', narration: 'Proves keys, permissions, and guardrails hold up.' },
        ],
      },
      {
        id: 'port-weak',
        buttonLabel: 'Option B: Unmeasured Tutorial Clone',
        summaryBadge: 'Low Signal',
        steps: [
          { boxTitle: '1. Generic Repo', boxValue: '"ChatGPT Clone"', status: 'warn', narration: 'Blends in with thousands of copy-pasted repos.' },
          { boxTitle: '2. No Live Link', boxValue: 'Local only', status: 'bad', narration: 'Hiring managers rarely clone unverified local scripts.' },
          { boxTitle: '3. No Evals', boxValue: 'No quality numbers', status: 'bad', narration: 'Zero evidence the system works reliably.' },
          { boxTitle: '4. Takeaway', boxValue: 'Ship With Proof!', status: 'good', narration: 'One measured shipped project beats sixty passive tutorials.' },
        ],
      },
    ],
  },
};
