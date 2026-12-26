import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { getGeminiConfig, handleTutorQuery } from './server/tutorCore.mjs';

function tutorApiPlugin(): Plugin {
  return {
    name: 'ai-quest-tutor-api',
    configureServer(server) {
      server.middlewares.use('/api/health', (_req, res) => {
        const { configured, model } = getGeminiConfig();
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: true, geminiConfigured: configured, model: configured ? model : null }));
      });

      server.middlewares.use('/api/tutor', (req, res, next) => {
        if (req.method === 'GET') {
          const { configured, model } = getGeminiConfig();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: true, geminiConfigured: configured, model: configured ? model : null }));
          return;
        }
        if (req.method !== 'POST') {
          next();
          return;
        }
        const chunks: Buffer[] = [];
        req.on('data', (c: Buffer) => chunks.push(c));
        req.on('end', async () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf8');
            const body = raw ? JSON.parse(raw) : {};
            const result = await handleTutorQuery(body);
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(JSON.stringify(result.data));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Invalid JSON request body.' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tutorApiPlugin()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
