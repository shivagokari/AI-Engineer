import { afterEach, describe, expect, it, vi } from 'vitest';
import { handleTutorQuery } from '../../server/tutorCore.mjs';

describe('Tutor API Proxy & Key Security', () => {
  const originalKey = process.env.GEMINI_API_KEY;

  afterEach(() => {
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
  });

  it('rejects empty or oversized questions cleanly', async () => {
    const emptyRes = await handleTutorQuery({ question: '   ' });
    expect(emptyRes.status).toBe(400);

    const longRes = await handleTutorQuery({ question: 'a'.repeat(1001) });
    expect(longRes.status).toBe(400);
  });

  it('works cleanly in built-in offline tutor mode when GEMINI_API_KEY is missing', async () => {
    delete process.env.GEMINI_API_KEY;
    const res = await handleTutorQuery({
      question: 'Give me an example of variables',
      lessonTitle: 'Python from Zero',
      beginnerAnalogy: 'Think of a variable like a labeled jar.',
      lessonSummary: 'Variables store text and numbers.',
      keyPoints: ['Use snake_case names'],
      codeExample: 'x = 1\nprint(x)',
    });
    expect(res.status).toBe(200);
    expect(res.data.mode).toBe('offline');
    expect(res.data.reply).toContain('labeled jar');
  });

  it('sends configured GEMINI_API_KEY in x-goog-api-key header (never in URL) and never leaks key', async () => {
    process.env.GEMINI_API_KEY = 'secret-test-key-123';
    const fakeFetch = vi.fn(async (url: string, init: RequestInit) => {
      expect(url).not.toContain('secret-test-key-123');
      expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe('secret-test-key-123');
      return new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Variables hold values with labels.' }] } }],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const res = await handleTutorQuery(
      { question: 'What is a variable?', lessonTitle: 'Python from Zero' },
      fakeFetch as unknown as typeof fetch
    );
    expect(res.status).toBe(200);
    expect(res.data.mode).toBe('gemini');
    expect(res.data.reply).toContain('Variables hold values');
    expect(JSON.stringify(res)).not.toContain('secret-test-key-123');
  });

  it('falls back safely if Gemini upstream returns an error status', async () => {
    process.env.GEMINI_API_KEY = 'secret-test-key-123';
    const failingFetch = vi.fn(async () => new Response('Quota exceeded', { status: 429 }));

    const res = await handleTutorQuery(
      {
        question: 'Explain RAG',
        lessonTitle: 'RAG Base',
        beginnerAnalogy: 'Like an open-book exam.',
      },
      failingFetch as unknown as typeof fetch
    );
    expect(res.status).toBe(200);
    expect(res.data.mode).toBe('offline-fallback');
    expect(res.data.reply).toContain('open-book exam');
  });
});
