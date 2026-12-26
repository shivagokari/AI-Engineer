export type LanguageMode = 'tenglish' | 'english';

export interface UiStrings {
  brandSub: string;
  navHome: string;
  navRoadmap: string;
  navDayPrefix: string;
  navRevision: string;
  navProjects: string;
  heroBadgeNew: string;
  heroBadgeReturn: string;
  heroTitleNew: string;
  heroTitleReturnPrefix: string;
  heroLeadNew: string;
  heroLeadReturn: string;
  btnStartZero: string;
  btnResumePrefix: string;
  btnViewMap: string;
  statLessons: string;
  statConcepts: string;
  statMistakes: string;
  pathHeading: string;
  pathSub: string;
  btnDay1Shortcut: string;
  autoSaveNote: string;
  tabUnderstand: string;
  tabTryCode: string;
  tabQuiz: string;
  storySectionHeading: string;
  simpleStoryLabel: string;
  threeThingsLabel: string;
  trapLabel: string;
  seeInActionBadge: string;
  nextTryCodeBtn: string;
  jumpQuizBtn: string;
  backToStoryBtn: string;
  askTutorBtn: string;
  hideTutorBtn: string;
  closeTutorBtn: string;
  tutorHeader: string;
  tutorConnected: string;
  tutorOffline: string;
  tutorPlaceholder: string;
  interactiveLabBadge: string;
  whatIfPrompt: string;
  happeningInsideLabel: string;
  stepNextBtn: string;
  playAnimBtn: string;
  pauseAnimBtn: string;
  resetAnimBtn: string;
  sandboxBadge: string;
  runPythonBtn: string;
  showHintBtn: string;
  hideHintBtn: string;
  loadSolutionBtn: string;
  quizTitlePrefix: string;
  quizPassLabel: string;
  submitQuizBtn: string;
  retakeQuizBtn: string;
  reviewMistakesBtn: string;
  nextLessonBtn: string;
  revisionTitle: string;
  revisionSub: string;
  dueNowLabel: string;
  checkRevealBtn: string;
  gotItBtn: string;
  practiceAgainBtn: string;
}

export const UI_STRINGS: Record<LanguageMode, UiStrings> = {
  tenglish: {
    brandSub: 'Zero nunchi Step-by-Step · Telugu in English',
    navHome: 'Home',
    navRoadmap: 'Roadmap Map',
    navDayPrefix: 'Day',
    navRevision: 'Revision',
    navProjects: 'Projects',
    heroBadgeNew: 'Coding Raakapoyina Parledu · Zero Nunchi Start',
    heroBadgeReturn: 'Welcome Back · Mee Progress Save Ayyindi',
    heroTitleNew: 'AI Engineering Zero Nunchi Nerchukondi — Chinna Pillalaki Cheppinattu Easy Ga!',
    heroTitleReturnPrefix: 'Continue Cheyyandi — Day',
    heroLeadNew:
      'Hard words lekunda chinna stories tho Python start cheddam. Prathi button click cheste computer lopala em jaruguthundo live animations lo chudandi, safe ga code run cheyandi, inka 10 easy questions tho test chesukondi.',
    heroLeadReturn:
      'Mee lessons, code practice, inka mistakes anni automatic ga save ayyayi. Ikkada nunchi malli continue cheyandi.',
    btnStartZero: 'Zero Nunchi Start (Day 1 Python)',
    btnResumePrefix: 'Resume Day',
    btnViewMap: 'Visual Roadmap Map Chudandi',
    statLessons: 'Lessons Complete Ayyayi',
    statConcepts: 'Concepts Practice Chesaru',
    statMistakes: 'Review Cheyalsina Mistakes',
    pathHeading: 'Mee Simple Step-by-Step Learning Map',
    pathSub: 'Oka step tarvata oka step — Python basics nunchi real AI apps deploy chese varaku.',
    btnDay1Shortcut: 'Day 1 Python Open',
    autoSaveNote: 'Mee browser lo automatic ga save avuthundi. Kaavalante JSON backup teesukovachu.',
    tabUnderstand: '1. Story & Animation',
    tabTryCode: '2. Code Try Cheyandi',
    tabQuiz: '3. Quick Quiz',
    storySectionHeading: 'Chinna Story Tho Ardham Chesukundam',
    simpleStoryLabel: 'Simple Real-Life Story:',
    threeThingsLabel: 'Gurthu Pettukovalsina 3 Mukhyamaina Points:',
    trapLabel: 'Ee Tappu Cheyyakandi (Beginner Trap)',
    seeInActionBadge: 'Code Example Chudandi',
    nextTryCodeBtn: 'Next: Meeru Code Try Cheyandi',
    jumpQuizBtn: 'Direct Quiz ki Vellandi',
    backToStoryBtn: 'Back to Story',
    askTutorBtn: 'AI Tutor ni Adagandi',
    hideTutorBtn: 'Tutor Close',
    closeTutorBtn: 'Close',
    tutorHeader: 'Mee AI Study Helper',
    tutorConnected: 'Gemini Live Connected',
    tutorOffline: 'Built-in Offline Tutor',
    tutorPlaceholder: 'Tenglish lo kani English lo kani question adagandi...',
    interactiveLabBadge: 'Live Internal Animation Lab',
    whatIfPrompt: 'Ee option click cheste lopala em avuthundo chudandi:',
    happeningInsideLabel: 'Computer Lopala Em Jaruguthundi:',
    stepNextBtn: 'Next Step',
    playAnimBtn: 'Animation Play',
    pauseAnimBtn: 'Pause',
    resetAnimBtn: 'Reset',
    sandboxBadge: 'Safe Python Sandbox (Crash Avvadu)',
    runPythonBtn: 'Code Run & Check Cheyandi',
    showHintBtn: 'Hint Chupinchu',
    hideHintBtn: 'Hint Hide',
    loadSolutionBtn: 'Answer Load Cheyi',
    quizTitlePrefix: 'Day',
    quizPassLabel: '70% vaste ee lesson pass!',
    submitQuizBtn: 'Quiz Submit & Save Cheyandi',
    retakeQuizBtn: 'Malli Quiz Rayandi',
    reviewMistakesBtn: 'Mistakes Review Cheyandi',
    nextLessonBtn: 'Next Lesson ki Vellandi',
    revisionTitle: 'Mistakes ni Permanent Mastery ga Marchandi',
    revisionSub:
      'Quiz lo tappu chesina prathi question automatic ga ikkadiki vastundi. Rendu sarlu gurthu chesukunte master aipotharu!',
    dueNowLabel: 'Ippudu Review Cheyali:',
    checkRevealBtn: 'Answer & Explanation Chudandi',
    gotItBtn: 'Naku Ardham Ayyindi (+15 XP)',
    practiceAgainBtn: 'Malli Practice Cheyyali',
  },
  english: {
    brandSub: 'Learn from Zero, Step by Step',
    navHome: 'Home',
    navRoadmap: 'Roadmap Map',
    navDayPrefix: 'Day',
    navRevision: 'Revision',
    navProjects: 'Projects',
    heroBadgeNew: 'No Coding Experience Needed',
    heroBadgeReturn: 'Welcome Back · Progress Saved',
    heroTitleNew: 'Learn AI Engineering From Zero — Like a Friendly Guide Beside You.',
    heroTitleReturnPrefix: 'Ready for Day',
    heroLeadNew:
      'Start with tiny, simple stories anyone can understand. Click interactive options to watch what happens internally step by step, run safe Python code right here, and check yourself with 10 friendly questions.',
    heroLeadReturn:
      'Pick up right where you left off. Your lessons, code exercises, and mistake reviews are saved automatically.',
    btnStartZero: 'Start From Zero (Day 1 Python)',
    btnResumePrefix: 'Resume Day',
    btnViewMap: 'View Visual Roadmap',
    statLessons: 'Daily Lessons Done',
    statConcepts: 'Concepts Practiced',
    statMistakes: 'Mistakes to Review',
    pathHeading: 'Your Simple Step-by-Step Map',
    pathSub: 'Follow one stepping stone at a time from Python basics to shipping real AI apps.',
    btnDay1Shortcut: 'Day 1 Python',
    autoSaveNote: 'Auto-saved in your browser. Export anytime for backup.',
    tabUnderstand: '1. Story & Animation',
    tabTryCode: '2. Try Code',
    tabQuiz: '3. Quick Quiz',
    storySectionHeading: 'Explain It Like I’m Brand New',
    simpleStoryLabel: 'Simple Story:',
    threeThingsLabel: '3 Things to Remember:',
    trapLabel: 'Beginner Trap to Watch Out For',
    seeInActionBadge: 'See It In Action',
    nextTryCodeBtn: 'Next: Try Code Yourself',
    jumpQuizBtn: 'Jump to Quiz',
    backToStoryBtn: 'Back to Story',
    askTutorBtn: 'Ask AI Tutor',
    hideTutorBtn: 'Hide Tutor',
    closeTutorBtn: 'Close Tutor',
    tutorHeader: 'AI Study Helper',
    tutorConnected: 'Gemini Connected',
    tutorOffline: 'Built-in Offline Tutor',
    tutorPlaceholder: 'Ask a question about this lesson...',
    interactiveLabBadge: 'Live Internal Animation Lab',
    whatIfPrompt: 'Click an option to watch what happens inside:',
    happeningInsideLabel: 'What Is Happening Internally:',
    stepNextBtn: 'Step Next',
    playAnimBtn: 'Play Animation',
    pauseAnimBtn: 'Pause',
    resetAnimBtn: 'Reset',
    sandboxBadge: 'Isolated Python Sandbox',
    runPythonBtn: 'Run & Check Python',
    showHintBtn: 'Show Hint',
    hideHintBtn: 'Hide Hint',
    loadSolutionBtn: 'Load Solution',
    quizTitlePrefix: 'Day',
    quizPassLabel: 'Pass at 70%',
    submitQuizBtn: 'Submit Quiz & Save Progress',
    retakeQuizBtn: 'Retake Quiz',
    reviewMistakesBtn: 'Review Mistakes',
    nextLessonBtn: 'Next Lesson',
    revisionTitle: 'Turn Mistakes into Permanent Mastery',
    revisionSub:
      'Every missed quiz question lands here automatically. Recall a question twice across spaced intervals to graduate it.',
    dueNowLabel: 'Due Now:',
    checkRevealBtn: 'Check & Reveal Explanation',
    gotItBtn: 'I Got It (+15 XP)',
    practiceAgainBtn: 'Practice Again Soon',
  },
};
