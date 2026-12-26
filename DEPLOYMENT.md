# Deployment Guide — AI Engineering Quest

## Security Rules Before Deploying
1. **Never commit `.env` or `.env.local`.** Both are listed in `.gitignore`.
2. **Never expose `GEMINI_API_KEY` with a `VITE_` prefix.** Vite embeds `VITE_*` variables into client JavaScript bundles visible to every browser visitor.
3. This project keeps `GEMINI_API_KEY` strictly on the backend (`server/tutorCore.mjs`, `api/tutor.ts`, `server.mjs`), calling Gemini with the `x-goog-api-key` header.
4. If `GEMINI_API_KEY` is omitted, the app remains 100% functional using the built-in contextual offline tutor.

---

## Option 1: Deploy to Vercel (Recommended)
This repo includes `api/tutor.ts` and `vercel.json` out of the box.

1. Push the repository to GitHub.
2. Import the repository in the Vercel dashboard (`Framework Preset: Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. Add **Environment Variables** in Vercel Project Settings (Production & Preview):
   - `GEMINI_API_KEY` = *(optional, your Gemini API key)*
   - `GEMINI_MODEL` = `gemini-2.5-flash`
4. Deploy. Verify `/api/health` returns `{"ok":true,"geminiConfigured":true}` (or `false` if omitted).

---

## Option 2: Self-Hosted Node.js Server
Runs both the static frontend (`dist/`) and `/api/tutor` API proxy from one process (`server.mjs`).

```bash
npm ci
npm run lint
npm test
npm run build
PORT=3000 GEMINI_API_KEY="your_key_here" npm start
```

Verify health check:
```bash
curl http://localhost:3000/api/health
```

---

## Option 3: Static Hosting (GitHub Pages / Netlify Static)
If deployed to a static-only host without serverless functions:
1. Run `npm run build` and publish `dist/`.
2. The app detects `/api/tutor` is unavailable and automatically serves the built-in offline tutor with zero runtime errors.

---

## Pre-Release Verification Checklist
- [ ] `npm run lint` passes with 0 errors
- [ ] `npm test` passes all automated tests
- [ ] `npm run build` succeeds cleanly
- [ ] No API key appears anywhere inside `dist/assets/*.js`
- [ ] Mobile viewport (`375×812`) and desktop (`1280×800`) inspected without horizontal overflow
