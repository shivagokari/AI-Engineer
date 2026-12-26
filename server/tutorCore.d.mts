export interface GeminiConfig {
  configured: boolean;
  apiKey: string;
  model: string;
}

export interface TutorQueryResult {
  status: number;
  data: Record<string, unknown>;
}

export function loadServerEnv(cwd?: string): void;
export function getGeminiConfig(): GeminiConfig;
export function handleTutorQuery(body: unknown, fetchImpl?: typeof fetch): Promise<TutorQueryResult>;
