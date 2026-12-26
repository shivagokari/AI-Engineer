import type { Lesson } from '../types/quest';

export interface TutorResponse {
  mode: 'gemini' | 'offline' | 'offline-fallback';
  model?: string;
  warning?: string;
  reply: string;
  suggestions: string[];
}

export interface TutorHealthStatus {
  ok: boolean;
  geminiConfigured: boolean;
  model: string | null;
}

export async function checkTutorHealth(): Promise<TutorHealthStatus> {
  try {
    const res = await fetch('/api/health', { method: 'GET' });
    if (!res.ok) return { ok: false, geminiConfigured: false, model: null };
    return (await res.json()) as TutorHealthStatus;
  } catch {
    return { ok: false, geminiConfigured: false, model: null };
  }
}

export function buildLocalFallbackTutorReply(lesson: Lesson, question: string): TutorResponse {
  const lower = question.toLowerCase();
  const parts: string[] = [`**Built-in Tutor (${lesson.title})**`];

  if (lower.includes('example') || lower.includes('code')) {
    parts.push(`**Everyday Analogy:** ${lesson.beginnerAnalogy}`);
    parts.push(`**Code Pattern:**\n\`\`\`python\n${lesson.codeExample.split('\n').slice(0, 8).join('\n')}\n\`\`\``);
  } else if (lower.includes('mistake') || lower.includes('error') || lower.includes('bug')) {
    parts.push(`**Watch Out For:** ${lesson.commonMistake}`);
  } else {
    parts.push(`**Simple Explanation:** ${lesson.plainEnglishExplanation[0] || lesson.subtitle}`);
    parts.push(`**Analogy:** ${lesson.beginnerAnalogy}`);
  }

  parts.push(
    `**Key Takeaways:**\n${lesson.keyTakeaways.slice(0, 3).map((t) => `- ${t}`).join('\n')}`
  );

  return {
    mode: 'offline',
    reply: parts.join('\n\n'),
    suggestions: [
      `Give me an analogy for ${lesson.title}`,
      'What mistake do beginners usually make here?',
      'Walk me through the code example',
    ],
  };
}

export async function askLessonTutor(
  lesson: Lesson,
  question: string,
  language: 'tenglish' | 'english' = 'english'
): Promise<TutorResponse> {
  try {
    const res = await fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        language,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        lessonSummary: lesson.plainEnglishExplanation[0] || lesson.subtitle,
        beginnerAnalogy: lesson.beginnerAnalogy,
        keyPoints: lesson.keyTakeaways,
        codeExample: lesson.codeExample,
        commonMistake: lesson.commonMistake,
      }),
    });
    if (!res.ok) {
      return buildLocalFallbackTutorReply(lesson, question);
    }
    return (await res.json()) as TutorResponse;
  } catch {
    return buildLocalFallbackTutorReply(lesson, question);
  }
}
