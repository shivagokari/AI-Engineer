import fs from 'node:fs';
import path from 'node:path';

let envLoaded = false;

/**
 * Loads .env and .env.local into process.env (without overriding existing vars).
 * Keeps server-only secrets out of the frontend bundle.
 */
export function loadServerEnv(cwd = process.cwd()) {
  if (envLoaded) return;
  envLoaded = true;
  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(cwd, filename);
    if (!fs.existsSync(filePath)) continue;
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!(key in process.env) || process.env[key] === '') {
          process.env[key] = val;
        }
      }
    } catch {
      // Ignore unreadable optional env files
    }
  }
}

export function getGeminiConfig() {
  loadServerEnv();
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const model = (process.env.GEMINI_MODEL || 'gemini-flash-latest').trim();
  return {
    configured: apiKey.length > 0 && !apiKey.includes('your_gemini_api_key'),
    apiKey,
    model,
  };
}

function buildOfflineTutorReply(payload) {
  const q = String(payload.question || '').trim();
  const lower = q.toLowerCase();
  const lang = payload.language === 'tenglish' ? 'tenglish' : 'english';
  const title = payload.lessonTitle || 'this lesson';
  const analogy = payload.beginnerAnalogy || '';
  const summary = payload.lessonSummary || '';
  const keyPoints = Array.isArray(payload.keyPoints) ? payload.keyPoints : [];
  const codeExample = payload.codeExample || '';
  const commonMistake = payload.commonMistake || '';

  const matchedPoints = keyPoints.filter((kp) => {
    const words = String(kp).toLowerCase().split(/\W+/).filter((w) => w.length > 3);
    return words.some((w) => lower.includes(w));
  });

  const sections = [];
  sections.push(
    lang === 'tenglish'
      ? `**Built-in Tenglish Tutor (${title})**`
      : `**Built-in Tutor (${title})**`
  );

  if (lower.includes('why') || lower.includes('enduku') || lower.includes('use') || lower.includes('purpose')) {
    sections.push(
      lang === 'tenglish'
        ? `**Idhi Enduku Vadali?**\n${analogy || summary}\n\nOkasari save cheskunte (example: \`name = "Ravi"\`), 100 chotla malli malli type cheyyakunda okate peru tho reuse cheyachu. ChatGPT/Gemini apps lo kuda user peru, chat history, inka prompt rules ila variables lo ne save chestaru!`
        : `**Why We Use This:**\n${analogy || summary}\n\nInstead of retyping values 100 times, saving it once lets you update and reuse it everywhere cleanly—including inside AI prompts!`
    );
  } else if (lower.includes('example') || lower.includes('code') || lower.includes('how') || lower.includes('ela') || lower.includes('work')) {
    if (analogy) {
      sections.push(
        lang === 'tenglish'
          ? `**Simple Example:** ${analogy}`
          : `**Plain-English Intuition:** ${analogy}`
      );
    }
    if (codeExample) {
      const snippet = codeExample.split('\n').slice(0, 10).join('\n');
      sections.push(
        lang === 'tenglish'
          ? `**Code Pattern Chudandi:**\n\`\`\`python\n${snippet}\n\`\`\``
          : `**Practical Pattern to Notice:**\n\`\`\`python\n${snippet}\n\`\`\``
      );
    }
  } else if (lower.includes('mistake') || lower.includes('tappu') || lower.includes('error') || lower.includes('bug') || lower.includes('wrong')) {
    if (commonMistake) {
      sections.push(
        lang === 'tenglish'
          ? `**Ee Tappu Cheyyakandi:** ${commonMistake}`
          : `**Most Common Pitfall Here:** ${commonMistake}`
      );
    }
    if (analogy) {
      sections.push(
        lang === 'tenglish'
          ? `**Gurthu Pettukovalsina Example:** ${analogy}`
          : `**Remember the Rule of Thumb:** ${analogy}`
      );
    }
  } else {
    if (summary) {
      sections.push(
        lang === 'tenglish' ? `**Main Idea (Easy Ga):** ${summary}` : `**Core Idea:** ${summary}`
      );
    }
    if (analogy) {
      sections.push(
        lang === 'tenglish' ? `**Simple Example:** ${analogy}` : `**Everyday Example:** ${analogy}`
      );
    }
  }

  if (matchedPoints.length > 0) {
    sections.push(
      `**${lang === 'tenglish' ? 'Mee Question Ki Points:' : 'Relevant Key Points:'}**\n${matchedPoints.slice(0, 3).map((p) => `- ${p}`).join('\n')}`
    );
  } else if (keyPoints.length > 0) {
    sections.push(
      `**${lang === 'tenglish' ? 'Mukhyamaina Points:' : 'What to Focus On Next:'}**\n${keyPoints.slice(0, 3).map((p) => `- ${p}`).join('\n')}`
    );
  }

  sections.push(
    lang === 'tenglish'
      ? '**Next Step:** `2. 3-Box Practice` lo Box 1 code ni Box 2 lo type chesi Run cheyandi, tarvata 10-question Quiz try cheyandi!'
      : '**Try This Step:** Open `2. 3-Box Practice`, type the code from Box 1 into Box 2, and try the 10-question quiz!'
  );

  return {
    mode: 'offline',
    reply: sections.join('\n\n'),
    suggestions:
      lang === 'tenglish'
        ? [
            `${title} ni chinna story tho cheppandi`,
            'Beginners ikkada em tappu chestaru?',
            'Code line by line explain cheyandi',
          ]
        : [
            `Give me a beginner analogy for ${title}`,
            'What mistake do beginners usually make here?',
            'Walk me through the code example line by line',
          ],
  };
}

/**
 * Handles a tutor query safely: uses server-side GEMINI_API_KEY if configured,
 * otherwise uses the built-in contextual offline tutor without errors.
 */
export async function handleTutorQuery(body, fetchImpl = fetch) {
  if (!body || typeof body !== 'object') {
    return { status: 400, data: { error: 'Request body must be a JSON object.' } };
  }

  const question = typeof body.question === 'string' ? body.question.trim() : '';
  if (!question) {
    return { status: 400, data: { error: 'Please enter a question for the tutor.' } };
  }
  if (question.length > 1000) {
    return { status: 400, data: { error: 'Question must be 1000 characters or fewer.' } };
  }

  const { configured, apiKey, model } = getGeminiConfig();
  if (!configured) {
    return { status: 200, data: buildOfflineTutorReply(body) };
  }

  const langInstruction =
    body.language === 'tenglish'
      ? 'Reply in friendly Tenglish (Telugu language written in English letters, e.g. "Mee code lo idi chala simple...") using simple real-life stories like explaining to a beginner.'
      : 'Explain concepts clearly in plain everyday English with zero jargon overload.';

  const systemPrompt = [
    'You are the AI Engineering Quest Tutor teaching an absolute beginner.',
    langInstruction,
    'Keep answers concise (under 220 words), include a short practical Python/engineering takeaway, and stay grounded in the current lesson.',
  ].join(' ');

  const lessonContext = [
    `Lesson: ${String(body.lessonTitle || 'AI Engineering')}`,
    body.lessonSummary ? `Summary: ${String(body.lessonSummary)}` : '',
    body.beginnerAnalogy ? `Analogy: ${String(body.beginnerAnalogy)}` : '',
    Array.isArray(body.keyPoints) && body.keyPoints.length > 0
      ? `Key points: ${body.keyPoints.slice(0, 5).join(' | ')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const candidateModels = Array.from(
      new Set([model, 'gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash'])
    );
    let response = null;
    let usedModel = model;

    for (const candidateModel of candidateModels) {
      usedModel = candidateModel;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidateModel)}:generateContent`;
      const attempt = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            {
              role: 'user',
              parts: [{ text: `${lessonContext}\n\nStudent question: ${question}` }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 512,
          },
        }),
        signal: AbortSignal.timeout(12000),
      });
      response = attempt;
      if (attempt.status !== 404 && attempt.status !== 503 && attempt.status !== 429) break;
    }

    if (!response || !response.ok) {
      const offline = buildOfflineTutorReply(body);
      return {
        status: 200,
        data: {
          ...offline,
          mode: 'offline-fallback',
          warning: `Gemini API returned status ${response?.status ?? 'error'}; answered using Built-in Offline Tutor.`,
        },
      };
    }

    const json = await response.json();
    const candidateText =
      json?.candidates?.[0]?.content?.parts
        ?.map((p) => (typeof p?.text === 'string' ? p.text : ''))
        .join('')
        .trim() || '';

    if (!candidateText) {
      const offline = buildOfflineTutorReply(body);
      return {
        status: 200,
        data: {
          ...offline,
          mode: 'offline-fallback',
          warning: 'Gemini returned an empty response; answered using Built-in Offline Tutor.',
        },
      };
    }

    return {
      status: 200,
      data: {
        mode: 'gemini',
        model: usedModel,
        reply: candidateText,
        suggestions: [
          'Quiz me with one extra practice check',
          'Explain how this connects to production AI',
          'Show a simpler example',
        ],
      },
    };
  } catch {
    const offline = buildOfflineTutorReply(body);
    return {
      status: 200,
      data: {
        ...offline,
        mode: 'offline-fallback',
        warning: 'Could not reach Gemini API; answered using Built-in Offline Tutor.',
      },
    };
  }
}
