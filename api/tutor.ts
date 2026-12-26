import { getGeminiConfig, handleTutorQuery } from '../server/tutorCore.mjs';

interface ReqLike {
  method?: string;
  body?: unknown;
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: ReqLike, res: ResLike) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    const { configured, model } = getGeminiConfig();
    res.status(200).json({ ok: true, geminiConfigured: configured, model: configured ? model : null });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ error: 'Invalid JSON body' });
      return;
    }
  }

  const result = await handleTutorQuery(body);
  res.status(result.status).json(result.data);
}
