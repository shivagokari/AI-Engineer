import { useEffect, useState } from 'react';
import {
  Compass,
  BookOpen,
  RotateCcw,
  Rocket,
  Flame,
  ArrowRight,
  Menu,
  X,
  Download,
  Upload,
  CheckCircle2,
  Map as MapIcon,
  Lock,
} from 'lucide-react';
import {
  LESSONS,
  ROADMAP_CONCEPTS,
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
  isLessonUnlocked,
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
  const [lessonTab, setLessonTab] = useState<'learn' | 'practice' | 'quiz'>('learn');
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

  const openLesson = (lessonId: string, initialTab: 'learn' | 'practice' | 'quiz' = 'learn') => {
    // Strictly block opening any locked future day!
    if (!isLessonUnlocked(lessonId, progress, LESSONS)) {
      return;
    }
    setActiveLessonId(lessonId);
    setLessonTab(initialTab);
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
    setLessonTab('learn');
    setBackupFeedback(language === 'tenglish' ? 'Progress Day 1 ki reset ayyindi.' : 'Progress reset to Day 1.');
  };

  const isPracticeActive = activeView === 'lesson' && lessonTab === 'practice';
  const isLessonLearnActive = activeView === 'lesson' && lessonTab !== 'practice';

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
            <button
              type="button"
              className={`nav-btn ${activeView === 'home' ? 'is-active' : ''}`}
              onClick={() => navigateView('home')}
            >
              {ui.navHome}
            </button>
            <button
              type="button"
              className={`nav-btn ${isLessonLearnActive ? 'is-active' : ''}`}
              onClick={() => openLesson(activeLesson.id, 'learn')}
            >
              {ui.navDayPrefix} {activeLesson.day}
            </button>
            <button
              type="button"
              className={`nav-btn ${isPracticeActive ? 'is-active' : ''}`}
              onClick={() => openLesson(activeLesson.id, 'practice')}
            >
              Practice
            </button>
            <button
              type="button"
              className={`nav-btn ${activeView === 'roadmap' ? 'is-active' : ''}`}
              onClick={() => navigateView('roadmap')}
            >
              {ui.navRoadmap}
            </button>
            <button
              type="button"
              className={`nav-btn ${activeView === 'revision' ? 'is-active' : ''}`}
              onClick={() => navigateView('revision')}
            >
              <span>{ui.navRevision}</span>
              {dueMistakes.length > 0 && <span className="badge-count">{dueMistakes.length}</span>}
            </button>
            <button
              type="button"
              className={`nav-btn ${activeView === 'projects' ? 'is-active' : ''}`}
              onClick={() => navigateView('projects')}
            >
              {ui.navProjects}
            </button>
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
          <button type="button" className={`nav-btn ${activeView === 'home' ? 'is-active' : ''}`} onClick={() => navigateView('home')}>
            {ui.navHome}
          </button>
          <button type="button" className={`nav-btn ${isLessonLearnActive ? 'is-active' : ''}`} onClick={() => openLesson(activeLesson.id, 'learn')}>
            {ui.navDayPrefix} {activeLesson.day}
          </button>
          <button type="button" className={`nav-btn ${isPracticeActive ? 'is-active' : ''}`} onClick={() => openLesson(activeLesson.id, 'practice')}>
            Practice (3-Box)
          </button>
          <button type="button" className={`nav-btn ${activeView === 'roadmap' ? 'is-active' : ''}`} onClick={() => navigateView('roadmap')}>
            {ui.navRoadmap}
          </button>
          <button type="button" className={`nav-btn ${activeView === 'revision' ? 'is-active' : ''}`} onClick={() => navigateView('revision')}>
            <span>{ui.navRevision}</span>
            {dueMistakes.length > 0 && <span className="badge-count">{dueMistakes.length}</span>}
          </button>
          <button type="button" className={`nav-btn ${activeView === 'projects' ? 'is-active' : ''}`} onClick={() => navigateView('projects')}>
            {ui.navProjects}
          </button>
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
                    onClick={() => openLesson(isBrandNewBeginner ? LESSONS[0].id : resumeLessonId, 'learn')}
                  >
                    {isBrandNewBeginner ? ui.btnStartZero : `${ui.btnResumePrefix} ${resumeLesson.day}`}
                    <ArrowRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => openLesson(isBrandNewBeginner ? LESSONS[0].id : resumeLessonId, 'practice')}
                  >
                    {language === 'tenglish' ? '3-Box Practice Open Cheyi' : 'Open 3-Box Practice'}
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
                    {progress.masteredConceptIds.filter((id) => !id.startsWith('fnd-')).length} / {ROADMAP_CONCEPTS.length}
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">{ui.statMistakes}</div>
                  <div className="stat-value">{dueMistakes.length}</div>
                </div>
              </section>

              {/* Visual Stepping-Stone Learning Path (Strictly Day-by-Day Locked) */}
              <section className="surface-card" style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <h2 style={{ fontSize: '1.25rem' }}>{ui.pathHeading}</h2>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {language === 'tenglish'
                        ? 'Oka day complete chesina tarvate next day unlock avuthundi (Step-by-Step Lock).'
                        : 'One day unlocks the next — complete each day to unlock the next level.'}
                    </p>
                  </div>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => openLesson('day-01-python-zero', 'learn')}>
                    <BookOpen size={15} /> {ui.btnDay1Shortcut}
                  </button>
                </div>

                <div className="step-path">
                  {ROADMAP_PHASES.map((phase, idx) => {
                    const phaseLessons = LESSONS.filter((l) => l.phaseId === phase.id);
                    const doneCount = phaseLessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
                    const isDone = phaseLessons.length > 0 && doneCount === phaseLessons.length;
                    const firstTarget = phaseLessons[0]?.id || LESSONS[0].id;
                    const unlocked = isLessonUnlocked(firstTarget, progress, LESSONS);
                    const isCurrent = phaseLessons.some((l) => l.id === resumeLessonId);
                    const friendlyStepLabels = [
                      'Step 1: Python & Basics (Start Here)',
                      'Step 2: How AI Models Work & Prompting',
                      'Step 3: Search Your Own Documents (RAG)',
                      'Step 4: Build AI Agents That Use Tools',
                      'Step 5: Check & Measure AI Quality',
                      'Step 6: Put Your App Online Safely',
                      'Step 7: Make AI Fast & Affordable',
                      'Step 8: Protect AI From Attacks (Security)',
                      'Final Step: Build Your Portfolio',
                    ];
                    const friendlySummaries =
                      language === 'tenglish'
                        ? [
                            'Zero nunchi Python, data save cheyadam, inka modati AI call.',
                            'ChatGPT/Gemini laanti AI models ela pani chestayo inka manchi prompts ela rayalo.',
                            'Mee own PDFs/notes nunchi AI correct answers icchela cheyadam.',
                            'AI kevalam matladadam kaadu — tools vaadi panulu chese Agent cheyadam.',
                            'Mee AI abaddalu cheppakunda exact ga test cheyadam.',
                            'Mee app ni internet lo upload chesi andariki access ivvadam.',
                            'Chala mandi users vachina speed ga inka takkuva kharchu tho nadapadam.',
                            'Hackers & wrong inputs nunchi mee AI app ni protect cheyadam.',
                            'Mee own working AI projects ready chesi showcase cheyadam.',
                          ]
                        : [
                            'Python from zero, saving data, and your very first AI call.',
                            'Understand how AI models work and write better prompts.',
                            'Make AI answer accurately from your own PDFs and notes.',
                            'Build AI Agents that use tools step by step.',
                            'Test and measure whether your AI answers accurately.',
                            'Publish your AI app online and keep it running smoothly.',
                            'Keep your app fast and affordable with real users.',
                            'Protect your AI app and user data from attacks.',
                            'Finish 1–2 real projects you can share with anyone.',
                          ];

                    return (
                      <button
                        key={phase.id}
                        type="button"
                        disabled={!unlocked}
                        className={`step-stone ${isDone ? 'is-done' : ''} ${isCurrent && !isDone ? 'is-current' : ''}`}
                        style={{ opacity: unlocked ? 1 : 0.62, cursor: unlocked ? 'pointer' : 'not-allowed' }}
                        onClick={() => openLesson(firstTarget, 'learn')}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                          <span
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 999,
                              backgroundColor: isDone ? 'var(--accent-emerald)' : unlocked && isCurrent ? '#f59e0b' : 'var(--bg-subtle)',
                              color: isDone ? '#ffffff' : '#141b24',
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 700,
                              fontSize: '0.88rem',
                              flexShrink: 0,
                            }}
                          >
                            {isDone ? '✓' : unlocked ? idx + 1 : <Lock size={14} />}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                              {friendlyStepLabels[idx] || `${phase.label}: ${phase.title}`}
                            </div>
                            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                              {friendlySummaries[idx] || phase.summary}
                            </div>
                          </div>
                        </div>
                        <span className={`pill-tag ${isDone ? 'pill-emerald' : unlocked && isCurrent ? 'pill-amber' : ''}`} style={{ flexShrink: 0 }}>
                          {unlocked ? `${doneCount}/${phaseLessons.length}` : 'Locked'}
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
              onOpenLesson={(id) => openLesson(id, 'learn')}
              onToggleConcept={handleToggleConcept}
            />
          )}

          {activeView === 'lesson' && (
            <LessonWorkspace
              lesson={activeLesson}
              allLessons={LESSONS}
              progress={progress}
              language={language}
              requestedTab={lessonTab}
              onTabChange={setLessonTab}
              prevLesson={getPrevLesson(activeLesson.id)}
              nextLesson={getNextLesson(activeLesson.id)}
              onSelectLesson={(id) => openLesson(id, 'learn')}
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
              onOpenLesson={(id) => openLesson(id, 'learn')}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView progress={progress} onOpenLesson={(id) => openLesson(id, 'learn')} />
          )}
        </div>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '16px 0', backgroundColor: 'var(--bg-surface)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          <span>AI Engineering Quest · {ui.brandSub}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => openLesson(activeLesson.id, 'practice')}>
              Practice
            </button>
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
