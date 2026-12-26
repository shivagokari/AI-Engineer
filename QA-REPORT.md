# Engineering & QA Audit Report — AI Engineering Quest

**Audit Date:** December 26, 2026  
**Repository:** `https://github.com/shivagokari/AI-Engineer`  
**Scope:** Complete 20-point functional, security, curriculum, build, and end-to-end beginner journey audit across desktop (`1280×800`) and mobile (`375×812`).

---

## 1. 20-Point Audit Checklist Summary

| # | Check | Status | Verification Evidence |
|---|---|---|---|
| 1 | Can a new beginner start from zero? | **PASS** | Landing hero offers **"Start From Zero (Day 1 Python)"** with no prior coding assumed (`src/App.tsx`, `src/data/lessonsPhase0.ts`). |
| 2 | Can I open the first Python lesson? | **PASS** | Verified in Vitest (`appJourney.test.tsx`) and live browser (`http://localhost:4173`): opens Day 1 *"Your Very First Python Lesson"*. |
| 3 | Are technical concepts explained in beginner-friendly language? | **PASS** | Every lesson includes a plain-English *Simple Story* analogy, short step-by-step explanations, 3 takeaways, and a *Beginner Trap* warning. |
| 4 | Does every lesson contain practical examples? | **PASS** | All 22 lessons contain runnable code examples + line-by-line walkthroughs (`curriculum.test.ts`). |
| 5 | Do interactive animations actually work? | **PASS** | 10 interactive labs (`InteractiveAnimationLab.tsx`) with live Step/Play/Slider/Scenario toggles; Day 1 stepper verified in live browser. |
| 6 | Can I run Python practice exercises safely? | **PASS** | In-browser Python sandbox (`pythonRunner.ts`) blocks OS/file/eval calls (`import os`, `open()`, `eval()`) and terminates infinite loops at 2,500 steps (`pythonRunner.test.ts`); all 22 lesson examples & solutions pass (`curriculum.test.ts`). |
| 7 | Are quiz questions and answers correct? | **PASS** | All 220 questions checked for 4 options, valid `correctIndex` bounds `[0..3]`, unique IDs, and aligned explanations (`curriculum.test.ts`). |
| 8 | Are there 10–15 questions per daily lesson? | **PASS** | Enforced by test: all 22 daily lessons have 10 questions each (`220` total). |
| 9 | Does the quiz calculate scores correctly? | **PASS** | Verified exact score, percentage, 70% pass threshold, and mistake capture (`progressAndRevision.test.ts`, live browser 9/10 = 90%). |
| 10 | Does the application explain incorrect answers? | **PASS** | Submitting a quiz highlights wrong choices and displays the explanation for every missed and correct question (`QuizEngine.tsx`, verified in browser). |
| 11 | Does progress save automatically? | **PASS** | Auto-persists on every state update to `localStorage` (`ai_engineering_quest_progress_v1`) + JSON export/import (`progressStore.ts`). |
| 12 | Can I resume from my last completed lesson? | **PASS** | Verified across unmount/remount in Vitest and full page reload in browser: displays **"Resume Day 2"** and opens Day 2. |
| 13 | Does the revision system work? | **PASS** | Missed questions enter `RevisionView` (`Due Now` queue), reveal explanations, and advance spaced intervals (`1d → 3d → Mastered`) across 2 recalls. |
| 14 | Does the application display properly on mobile? | **PASS** | Verified at `375×812` in live browser across Home, Day 1/Day 2 Lessons, and 160-Concept Roadmap Map with `0` horizontal overflow and working mobile drawer. |
| 15 | Does the Gemini tutor work with a configured API key? | **PASS** | Verified server-side proxy (`server/tutorCore.mjs`) against `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent` both in unit tests and live browser (`Gemini Connected`). |
| 16 | Does the application still work without the Gemini API key? | **PASS** | When `GEMINI_API_KEY` is absent or upstream returns `404`/`429`/`503`, `/api/tutor` and `tutorClient.ts` serve the Built-in Offline Tutor with zero crashes (`tutorApi.test.ts`). |
| 17 | Are there broken links, nonfunctional buttons, console errors, or runtime errors? | **PASS** | Live browser audit observed `0` console errors, `0` uncaught page errors, and working controls across all views. |
| 18 | Does the production build succeed? | **PASS** | `tsc -b && vite build` succeeds cleanly producing `dist/`. |
| 19 | Are security-sensitive API keys protected? | **PASS** | `GEMINI_API_KEY` is server-only (`process.env`), sent via `x-goog-api-key` header (not URL), excluded via `.gitignore`, and confirmed absent from `dist/assets/*.js`. |
| 20 | Are deployment instructions complete? | **PASS** | Complete instructions documented in `README.md`, `DEPLOYMENT.md`, `.env.example`, `vercel.json`, `api/tutor.ts`, and `server.mjs`. |

---

## 2. Issues Discovered & Fixes Implemented

### During Automated Testing
1. **Multiline Python lists/dicts in sandbox (`day-03-python-data-functions`)**: `pythonRunner.ts` parsed line-by-line and failed on multiline `[...]` blocks.  
   - **Fix:** Added `joinMultilineStatements()` to track bracket/paren/brace depth across lines.
2. **Generator expressions with tuple unpacking (`day-09-rag-base`: `round(sum(x * y for x, y in zip(a, b)), 3)`)**: `splitTopLevel` split on the comma inside `for x, y`, and `genMatch` matched across outer multi-argument calls.  
   - **Fix:** Scoped generator detection using `findTopLevelOperator(argsRaw, ' for ')` + `assignTarget()` recursive tuple unpacking.
3. **Default function arguments (`day-09-rag-base`: `def rrf_score(vec_rank, kw_rank, k=60)`)**: `k` resolved to `undefined` (`NaN`).  
   - **Fix:** Stored parameter `defaultExpr` strings on function definition and evaluated defaults when omitted.
4. **Unary minus in slicing (`day-12-agents-prod`: `messages[-keep_last:]`) & container augmented assignment (`day-13-evals-base`: `counts[e] += 1`) & exponent precedence (`day-15-backend-prod`: `2 ** i`)**:  
   - **Fix:** Added unary `-` evaluation, `container[key] +=/-=/*=` support, and guarded `*` / `/` matching against `**` / `//`.
5. **TypeScript build declarations for `.mjs` server module**: `tsc -b` lacked types for `server/tutorCore.mjs` and `vite.config.ts` test config.  
   - **Fix:** Added `server/tutorCore.d.mts`, `src/vite-env.d.ts`, `@types/node`, and imported `defineConfig` from `vitest/config`.

### During Live Browser Inspection (`1280×800` & `375×812`)
6. **UI Simplicity & Beginner Tone Feedback**: Initial layout had dense multi-column text and technical phrasing.  
   - **Fix:** Redesigned `App.tsx`, `LessonWorkspace.tsx`, `QuizEngine.tsx`, and `lessonsPhase0.ts` into a calm, single-focus column, 1-question-at-a-time focus quiz (with `View All 10` toggle), stepping-stone path, and ELI5 *"Simple Story"* explanations.
7. **Roadmap Map Dark-on-Dark Heading Contrast & Blank Tiles**: Global `h2` color overrode `.matrix-card` text color, and 160 matrix cells had no numbers.  
   - **Fix:** Scoped `.matrix-card h2/h3/h4` to `var(--text-on-ink)` and added crisp `1–20` numbering inside matrix cells.
8. **Gemini API `404` on `gemini-2.5-flash` & Tutor Drawer Sizing / Badge Accuracy**: Upstream key supported `gemini-flash-latest` and `gemini-flash-lite-latest` rather than `gemini-2.5-flash`; drawer input scrolled below `1280×800` fold.  
   - **Fix:** Switched default model to `gemini-flash-latest` with multi-model fallback (`404`/`429`/`503`), docked Tutor drawer cleanly from Lesson Header (eliminating bottom-right button overlap on desktop & mobile), and synced the badge dynamically on fallback.
9. **Raw Markdown Punctuation in Lesson Copy & Lab Notes**: Backticks and `**bold**` showed literally.  
   - **Fix:** Added `RichText.tsx` rendering `**bold**`, `` `inline code` ``, and fenced ```` ``` ```` code blocks across lessons, labs, quizzes, and tutor replies.
10. **Header Nav Wrapping at `1280px`**: Top nav items wrapped across two lines.  
    - **Fix:** Added `white-space: nowrap` to `.nav-btn`, `.xp-pill`, and `.brand-title`.

---

## 3. Verification Runs After Final Edits

- **`npm run lint` (`tsc --noEmit`):** Exit code `0` (0 errors).
- **`npm test` (`vitest run`):** `5` test files, `17` tests passed (`curriculum.test.ts`, `pythonRunner.test.ts`, `progressAndRevision.test.ts`, `tutorApi.test.ts`, `appJourney.test.tsx`).
- **`npm run build` (`tsc -b && vite build`):** Exit code `0` (`dist/index.html`, `dist/assets/*.css`, `dist/assets/*.js`).
- **Live Browser E2E Audit (`http://localhost:4173`):** Passed across desktop (`1280×800`) and mobile (`375×812`) with `0` console/page errors.

---

## 4. Remaining Limitations

1. **In-Browser Python Sandbox Scope:** Exercises run in a deterministic, zero-network JS Python interpreter (`pythonRunner.ts`) supporting beginner/intermediate syntax (variables, f-strings, lists, dicts, comprehensions, functions, recursion, loops). Advanced third-party packages (`fastapi`, `langgraph`, `pgvector`, `torch`) or custom `class` methods are explained in code examples rather than executed in-browser.
2. **Browser-Local Progress Persistence:** Progress saves automatically in `localStorage` without user accounts/cloud sync; users switching devices should use **Export / Import JSON**.
3. **External Gemini Availability:** Live Gemini responses depend on `GEMINI_API_KEY` and external Google API uptime/quota (e.g., transient `503` responses trigger automatic fallback to the Built-in Offline Tutor).
