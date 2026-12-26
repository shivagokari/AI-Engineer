import { useEffect, useState } from 'react';
import {
  Compass,
  BookOpen,
  RotateCcw,
  Rocket,
  Sparkles,
  Flame,
  ArrowRight,
  Menu,
  X,
  Download,
  Upload,
  CheckCircle2,
  Map as MapIcon,
} from 'lucide-react';
import {
  ALL_CONCEPTS,
  LESSONS,
  ROADMAP_PHASES,
  getLessonById,
  getNextLesson,
  getPrevLesson,
} from './data/curriculum';
import type { ActiveView, Lesson, UserProgress } from './types/quest';
import { UI_STRINGS, type LanguageMode } from './i18n/uiStrings';
import { LESSON_TENGLISH } from './i18n/lessonTranslations';
import {
  createInitialProgress,
  exportProgressJson,
  getDueMistakes,
  getResumeLessonId,
  importProgressJson,
  loadProgress,
  markLessonOpened,
  markPracticeCompleted,
  recordQuizAttempt,
  reviewMistake,
  saveProgress,
  toggleConceptMastered,
} from './utils/progressStore';
import { LessonWorkspace } from './components/LessonWorkspace';
import { RoadmapMapView } from './components/RoadmapMapView';
import { RevisionView } from './components/RevisionView';
import { ProjectsView } from './components/ProjectsView';

const LANG_STORAGE_KEY = 'ai_engineering_quest_lang_v1';

function loadInitialLanguage(): LanguageMode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'english' || saved === 'tenglish') return saved;
  } catch {
    // ignore storage errors
  }
  return 'tenglish';
}

export function App() {
  const [language, setLanguage] = useState<LanguageMode>(() => loadInitialLanguage());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress(LESSONS[0].id));
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [activeLessonId, setActiveLessonId] = useState<string>(() =>
    getResumeLessonId(loadProgress(LESSONS[0].id), LESSONS)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const ui = UI_STRINGS[language];
  const dueMistakes = getDueMistakes(progress);
  const resumeLessonId = getResumeLessonId(progress, LESSONS);
  const resumeLesson = getLessonById(resumeLessonId);
  const resumeTitle = (language === 'tenglish' ? LESSON_TENGLISH[resumeLesson.id]?.title : undefined) || resumeLesson.title;
  const activeLesson = getLessonById(activeLessonId);
  const isBrandNewBeginner =
    !progress.startedFromZero &&
    progress.completedLessonIds.length === 0 &&
    Object.keys(progress.quizAttempts).length === 0;

  const openLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveView('lesson');
    setMobileMenuOpen(false);
    setProgress((prev) => markLessonOpened(prev, lessonId));
  };

  const navigateView = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const handlePracticePassed = (lessonId: string) => {
    setProgress((prev) => markPracticeCompleted(prev, lessonId));
  };

  const handleSubmitQuiz = (lesson: Lesson, answers: Record<string, number>) => {
    const outcome = recordQuizAttempt(progress, lesson, answers);
    setProgress(outcome.nextProgress);
    return outcome.result;
  };

  const handleReviewMistake = (questionId: string, remembered: boolean) => {
    setProgress((prev) => reviewMistake(prev, questionId, remembered));
  };

  const handleToggleConcept = (conceptId: string) => {
    setProgress((prev) => toggleConceptMastered(prev, conceptId));
  };

  const handleExport = () => {
    const data = exportProgressJson(progress);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-engineering-quest-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    setBackupFeedback('Progress exported to JSON.');
  };

  const handleImport = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = importProgressJson(String(reader.result || ''), LESSONS[0].id);
      if (!parsed) {
        setBackupFeedback('Could not import file: invalid progress JSON.');
        return;
      }
      setProgress(parsed);
      setActiveLessonId(getResumeLessonId(parsed, LESSONS));
      setBackupFeedback('Progress restored successfully!');
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    const fresh = createInitialProgress(LESSONS[0].id);
    setProgress(fresh);
    setActiveLessonId(LESSONS[0].id);
    setBackupFeedback(language === 'tenglish' ? 'Progress Day 1 ki reset ayyindi.' : 'Progress reset to Day 1.');
  };

  const navItems: Array<{ id: ActiveView; label: string; badge?: number }> = [
    { id: 'home', label: ui.navHome },
    { id: 'roadmap', label: ui.navRoadmap },
    { id: 'lesson', label: `${ui.navDayPrefix} ${activeLesson.day}` },
    { id: 'revision', label: ui.navRevision, badge: dueMistakes.length },
    { id: 'projects', label: ui.navProjects },
  ];

  const renderLanguageToggle = () => (
    <div className="lang-switch" role="group" aria-label="Language switcher">
      <button
        type="button"
        className={`lang-btn ${language === 'tenglish' ? 'is-active' : ''}`}
        onClick={() => setLanguage('tenglish')}
      >
        Tenglish
      </button>
      <button
        type="button"
        className={`lang-btn ${language === 'english' ? 'is-active' : ''}`}
        onClick={() => setLanguage('english')}
      >
        English
      </button>
    </div>
  );

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="container header-inner">
          <button type="button" className="brand-btn" onClick={() => navigateView('home')}>
            <span className="brand-mark" aria-hidden="true">
              <Compass size={19} />
            </span>
            <span>
              <span className="brand-title">AI Engineering Quest</span>
              <span className="brand-sub">{ui.brandSub}</span>
            </span>
          </button>

          <nav className="nav-links" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${activeView === item.id ? 'is-active' : ''}`}
                onClick={() => navigateView(item.id)}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="badge-count">{item.badge}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            {renderLanguageToggle()}
            <span className="xp-pill" title="Learning XP & Streak">
              <Flame size={15} /> {progress.xp} XP · {progress.streakDays}d
            </span>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Language:</span>
            {renderLanguageToggle()}
          </div>
          {navItems.map((item) => (
            <button
              key={`mob-${item.id}`}
              type="button"
              className={`nav-btn ${activeView === item.id ? 'is-active' : ''}`}
              onClick={() => navigateView(item.id)}
            >
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="badge-count">{item.badge}</span>
              )}
            </button>
          ))}
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {activeView === 'home' && (
            <div className="focus-column" style={{ display: 'grid', gap: 22 }}>
              {/* Clean Single-Focus Welcome Hero */}
              <section className="hero-single">
                <span className="pill-tag pill-amber">
                  {isBrandNewBeginner ? ui.heroBadgeNew : ui.heroBadgeReturn}
                </span>
                <h1 className="hero-title">
                  {isBrandNewBeginner
                    ? ui.heroTitleNew
                    : `${ui.heroTitleReturnPrefix} ${resumeLesson.day}: ${resumeTitle}`}
                </h1>
                <p className="hero-lead">
                  {isBrandNewBeginner ? ui.heroLeadNew : ui.heroLeadReturn}
                </p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-amber"
                    onClick={() => openLesson(isBrandNewBeginner ? LESSONS[0].id : resumeLessonId)}
                  >
                    {isBrandNewBeginner ? ui.btnStartZero : `${ui.btnResumePrefix} ${resumeLesson.day}`}
                    <ArrowRight size={17} />
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => navigateView('roadmap')}>
                    <MapIcon size={17} /> {ui.btnViewMap}
                  </button>
                </div>
              </section>

              {/* Calm 3-number progress bar */}
              <section className="stats-grid" aria-label="Learning Progress Summary">
                <div className="stat-card">
                  <div className="stat-label">{ui.statLessons}</div>
                  <div className="stat-value">
                    {progress.completedLessonIds.length} / {LESSONS.length}
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">{ui.statConcepts}</div>
                  <div className="stat-value">
                    {progress.masteredConceptIds.length} / {ALL_CONCEPTS.length}
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">{ui.statMistakes}</div>
                  <div className="stat-value">{dueMistakes.length}</div>
                </div>
              </section>

              {/* Visual Stepping-Stone Learning Path */}
              <section className="surface-card" style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <h2 style={{ fontSize: '1.25rem' }}>{ui.pathHeading}</h2>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: 2 }}>{ui.pathSub}</p>
                  </div>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => openLesson('day-01-python-zero')}>
                    <BookOpen size={15} /> {ui.btnDay1Shortcut}
                  </button>
                </div>

                <div className="step-path">
                  {ROADMAP_PHASES.map((phase, idx) => {
                    const phaseLessons = LESSONS.filter((l) => l.phaseId === phase.id);
                    const doneCount = phaseLessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
                    const isDone = phaseLessons.length > 0 && doneCount === phaseLessons.length;
                    const isCurrent = phaseLessons.some((l) => l.id === resumeLessonId);
                    const firstTarget = phaseLessons[0]?.id || LESSONS[0].id;

                    return (
                      <button
                        key={phase.id}
                        type="button"
                        className={`step-stone ${isDone ? 'is-done' : ''} ${isCurrent && !isDone ? 'is-current' : ''}`}
                        onClick={() => openLesson(firstTarget)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                          <span
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 999,
                              backgroundColor: isDone ? 'var(--accent-emerald)' : isCurrent ? '#f59e0b' : 'var(--bg-subtle)',
                              color: isDone ? '#ffffff' : '#141b24',
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 700,
                              fontSize: '0.88rem',
                              flexShrink: 0,
                            }}
                          >
                            {isDone ? '✓' : idx}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                              {phase.label}: {phase.title}
                            </div>
                            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{phase.summary}</div>
                          </div>
                        </div>
                        <span className={`pill-tag ${isDone ? 'pill-emerald' : isCurrent ? 'pill-amber' : ''}`} style={{ flexShrink: 0 }}>
                          {doneCount}/{phaseLessons.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Progress Backup & Restore */}
              <section className="surface-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)', verticalAlign: 'text-bottom', marginRight: 6 }} />
                  {backupFeedback || ui.autoSaveNote}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleExport}>
                    <Download size={14} /> Export
                  </button>
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                    <Upload size={14} /> Import
                    <input
                      type="file"
                      accept="application/json"
                      style={{ display: 'none' }}
                      onChange={(e) => handleImport(e.target.files?.[0])}
                    />
                  </label>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
                    <RotateCcw size={14} /> Reset
                  </button>
                </div>
              </section>
            </div>
          )}

          {activeView === 'roadmap' && (
            <RoadmapMapView
              progress={progress}
              lessons={LESSONS}
              language={language}
              onOpenLesson={openLesson}
              onToggleConcept={handleToggleConcept}
            />
          )}

          {activeView === 'lesson' && (
            <LessonWorkspace
              lesson={activeLesson}
              allLessons={LESSONS}
              progress={progress}
              language={language}
              prevLesson={getPrevLesson(activeLesson.id)}
              nextLesson={getNextLesson(activeLesson.id)}
              onSelectLesson={openLesson}
              onPracticePassed={handlePracticePassed}
              onSubmitQuiz={handleSubmitQuiz}
              onOpenRevision={() => navigateView('revision')}
            />
          )}

          {activeView === 'revision' && (
            <RevisionView
              progress={progress}
              lessons={LESSONS}
              language={language}
              onReviewMistake={handleReviewMistake}
              onOpenLesson={openLesson}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView progress={progress} onOpenLesson={openLesson} />
          )}
        </div>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '16px 0', backgroundColor: 'var(--bg-surface)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} /> AI Engineering Quest · {ui.brandSub}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigateView('roadmap')}>
              {ui.navRoadmap}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigateView('projects')}>
              <Rocket size={13} /> {ui.navProjects}
            </button>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
