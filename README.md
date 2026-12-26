# AI Engineering Quest

An interactive, zero-to-production AI Engineering learning platform built around the **160-Concept AI Engineer Roadmap** (`ai-engineer-roadmap.pdf` · 8 areas × 20 concepts + Phase 0 Foundations).

## Features
- **Start From Zero (Phase 0 → Phase 7 + Portfolio):** 22 structured Daily Quests starting from Day 1 Python (variables, loops, lists/dicts, classes, `venv`, `pip`, Git, basic SQL, Backend 01–10) through LLM, RAG, AI Agents, Evals, Deployment, Backend 11–20, AI System Design, AI Security, and Portfolio Capstones.
- **Interactive 160-Concept Roadmap Map:** Visual 8 × 20 concept matrix tracking mastered concepts and direct jumps to each daily lesson.
- **10 Interactive Visual Labs:** Live token splitter & temperature dial, vector/hybrid search ranker, ReAct agent loop + human approval stepper, CI eval gate, SSE token streamer, rate limiter & canary rollback, model router, and AI security guardrail simulator.
- **Safe In-Browser Python Sandbox:** Runs beginner exercises safely in-browser with OS-import blocking and infinite-loop step protection.
- **10-Question Daily Quizzes + Spaced-Repetition Revision:** Every daily lesson includes 10 verified questions with detailed explanations for wrong answers and automatic spaced-repetition review (`1d → 3d → Mastered`).
- **Protected AI Tutor + Zero-Key Offline Mode:** Uses server-side `GEMINI_API_KEY` via `/api/tutor` when configured, and seamlessly falls back to a built-in contextual offline tutor when no API key is set.
- **Auto-Save & Resume:** Automatically persists completed lessons, quiz history, mastered concepts, XP, streaks, and revision queue in `localStorage` with JSON export/import.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Optional: Enable Live Gemini Tutor
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Add your server-side key in `.env.local`:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```
3. Restart `npm run dev` (or `npm start` for production). Never prefix `GEMINI_API_KEY` with `VITE_`.

## Scripts
- `npm run dev` — Start Vite dev server with `/api/tutor` and `/api/health` middleware.
- `npm run lint` — Run TypeScript typecheck (`tsc --noEmit`).
- `npm test` — Run all Vitest unit, security, curriculum, and E2E journey tests.
- `npm run build` — Compile TypeScript and build production assets into `dist/`.
- `npm start` — Serve production `dist/` + `/api/tutor` proxy via `server.mjs`.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel, Docker, and Node deployment instructions.
