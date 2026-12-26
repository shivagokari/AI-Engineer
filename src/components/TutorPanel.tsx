import { useEffect, useState } from 'react';
import { Send, Bot, Sparkles, WifiOff } from 'lucide-react';
import type { Lesson } from '../types/quest';
import type { LanguageMode } from '../i18n/uiStrings';
import { UI_STRINGS } from '../i18n/uiStrings';
import { LESSON_TENGLISH } from '../i18n/lessonTranslations';
import { askLessonTutor, checkTutorHealth, type TutorHealthStatus, type TutorResponse } from '../utils/tutorClient';
import { RichText } from './RichText';

interface Props {
  lesson: Lesson;
  language: LanguageMode;
}

export function TutorPanel({ lesson, language }: Props) {
  const ui = UI_STRINGS[language];
  const localized = language === 'tenglish' ? LESSON_TENGLISH[lesson.id] : undefined;
  const lessonTitle = localized?.title || lesson.title;

  const [health, setHealth] = useState<TutorHealthStatus>({ ok: true, geminiConfigured: false, model: null });
  const [fallbackActive, setFallbackActive] = useState(false);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'tutor'; text: string; mode?: string }>>([]);

  useEffect(() => {
    void checkTutorHealth().then(setHealth);
  }, []);

  useEffect(() => {
    setFallbackActive(false);
    setMessages([
      {
        role: 'tutor',
        text:
          language === 'tenglish'
            ? `Hi! Day ${lesson.day} ("${lessonTitle}") gurinchi emaina doubt unte Tenglish lo adagandi. Story tho easy ga chepthanu!`
            : `Hi! Ask me anything about Day ${lesson.day}: "${lessonTitle}". I explain things simply and work with or without an API key.`,
        mode: health.geminiConfigured ? 'gemini' : 'offline',
      },
    ]);
  }, [lesson.id, language, lessonTitle, health.geminiConfigured]);

  const submitQuestion = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed || loading) return;
    setQuestion('');
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setLoading(true);
    const localizedLesson: Lesson = localized
      ? {
          ...lesson,
          title: localized.title,
          beginnerAnalogy: localized.beginnerAnalogy,
          plainEnglishExplanation: localized.plainEnglishExplanation,
          keyTakeaways: localized.keyTakeaways,
          commonMistake: localized.commonMistake,
        }
      : lesson;
    const res: TutorResponse = await askLessonTutor(localizedLesson, trimmed, language);
    setLoading(false);
    if (res.mode !== 'gemini') {
      setFallbackActive(true);
    } else {
      setFallbackActive(false);
    }
    setMessages((prev) => [
      ...prev,
      {
        role: 'tutor',
        text: res.warning ? `${res.reply}\n\n(${res.warning})` : res.reply,
        mode: res.mode,
      },
    ]);
  };

  const quickPrompts =
    language === 'tenglish'
      ? [
          `${lessonTitle} ni chinna story tho explain cheyandi`,
          'Code example line by line cheppandi',
          'Ikkada beginners em tappu chestaru?',
        ]
      : [
          `Explain ${lessonTitle} like I am brand new`,
          'Walk me through the Python code example',
          'What common mistake should I avoid?',
        ];

  const showingLiveGemini = health.geminiConfigured && !fallbackActive;

  return (
    <aside aria-label="AI Engineering Tutor">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bot size={18} />
          <h3 style={{ fontSize: '1.02rem' }}>{ui.tutorHeader}</h3>
        </div>
        <span className={`pill-tag ${showingLiveGemini ? 'pill-emerald' : 'pill-sky'}`}>
          {showingLiveGemini ? <Sparkles size={13} /> : <WifiOff size={13} />}
          {showingLiveGemini ? ui.tutorConnected : ui.tutorOffline}
        </span>
      </div>

      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
        {showingLiveGemini
          ? language === 'tenglish'
            ? `Server Gemini (${health.model}) active ga undi. Mee question ki Tenglish lo reply vastundi.`
            : `Server-side Gemini (${health.model}) is active. API key stays protected on the backend.`
          : language === 'tenglish'
            ? 'API key lekapoyina Built-in Offline Tutor Tenglish lo help chestundi.'
            : 'Using Built-in Offline Tutor mode (works without requiring a Gemini API key).'}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        {quickPrompts.map((qp) => (
          <button
            key={qp}
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '0.78rem', padding: '5px 9px', textAlign: 'left' }}
            onClick={() => void submitQuestion(qp)}
          >
            {qp}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gap: 8,
          maxHeight: 200,
          overflowY: 'auto',
          padding: 10,
          backgroundColor: 'var(--bg-canvas)',
          borderRadius: 10,
          border: '1px solid var(--border-subtle)',
          marginBottom: 10,
        }}
      >
        {messages.map((m, idx) => (
          <div
            key={`${m.role}-${idx}`}
            style={{
              padding: '9px 11px',
              borderRadius: 8,
              backgroundColor: m.role === 'user' ? 'var(--bg-ink)' : 'var(--bg-surface)',
              color: m.role === 'user' ? 'var(--text-on-ink)' : 'var(--text-primary)',
              border: m.role === 'user' ? 'none' : '1px solid var(--border-subtle)',
              fontSize: '0.86rem',
              whiteSpace: 'pre-wrap',
            }}
          >
            <RichText text={m.text} />
          </div>
        ))}
        {loading && (
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {language === 'tenglish' ? 'Alochistunnanu...' : 'Thinking...'}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submitQuestion(question);
        }}
        style={{ display: 'flex', gap: 8 }}
      >
        <input
          type="text"
          aria-label="Ask the AI tutor"
          placeholder={ui.tutorPlaceholder}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{
            flex: 1,
            minWidth: 0,
            padding: '9px 12px',
            borderRadius: 8,
            border: '1px solid var(--border-strong)',
          }}
        />
        <button type="submit" className="btn btn-primary btn-sm" disabled={loading || !question.trim()} aria-label="Send tutor question">
          <Send size={15} />
        </button>
      </form>
    </aside>
  );
}
