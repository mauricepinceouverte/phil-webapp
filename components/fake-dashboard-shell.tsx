'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';

import { ManexAQuiz } from '@/components/manex-a-quiz';
import { SgsQuiz } from '@/components/sgs-quiz';
import {
  applyTheme,
  getQuizProgress,
  getThemePreference,
  resetQuizProgress,
  saveThemePreference,
  type QuizProgress,
  type ThemePreference,
} from '@/lib/dashboard-storage';
import { clearSession, hasActiveSession, isValidCredential, persistSession } from '@/lib/fake-auth';
import { MANEX_A_CHAPTERS } from '@/lib/manex-a-data';
import { SGS_CHAPTERS } from '@/lib/sgs-data';
import type { QuizModule } from '@/lib/quiz-types';

type DashboardSection = 'home' | 'quiz' | 'settings';
type QuizView = 'catalog' | 'manex-a' | 'sgs';

const quizModules: QuizModule[] = [
  {
    id: 'manex-a',
    title: 'Manex A',
    badge: 'Operations manual',
    description: 'Chapter-based practice with immediate correction and source-referenced explanations.',
    chapters: MANEX_A_CHAPTERS,
  },
  {
    id: 'sgs',
    title: 'SGS',
    badge: 'Safety management',
    description: 'Safety management system training with focused chapters and detailed feedback.',
    chapters: SGS_CHAPTERS,
  },
];

function ThemeControl({ theme, onChange }: { theme: ThemePreference; onChange: (theme: ThemePreference) => void }) {
  return (
    <div className="theme-control" aria-label="Color theme">
      {(['light', 'dark', 'system'] as const).map((item) => (
        <button key={item} className={theme === item ? 'active' : ''} aria-pressed={theme === item} onClick={() => onChange(item)} type="button">
          {item === 'light' ? '☀' : item === 'dark' ? '☾' : '◐'}
          <span className="theme-label">{item[0].toUpperCase() + item.slice(1)}</span>
        </button>
      ))}
    </div>
  );
}

export function FakeDashboardShell() {
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState<DashboardSection>('home');
  const [activeQuiz, setActiveQuiz] = useState<QuizView>('catalog');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [theme, setTheme] = useState<ThemePreference>('system');
  const [progress, setProgress] = useState<QuizProgress>(() => getQuizProgress());
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let isMounted = true;
    const savedTheme = getThemePreference();
    setTheme(savedTheme);
    applyTheme(savedTheme);

    void hasActiveSession().then((sessionIsActive) => {
      if (!isMounted) return;
      setIsAuthenticated(sessionIsActive);
      setIsLoadingSession(false);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (theme !== 'system' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => applyTheme('system');
    media.addEventListener?.('change', handleSystemChange);
    return () => media.removeEventListener?.('change', handleSystemChange);
  }, [theme]);

  const refreshProgress = () => setProgress(getQuizProgress());

  const stats = useMemo(() => {
    const allChapters = quizModules.flatMap((module) =>
      module.chapters.map((chapter) => ({ quizId: module.id, chapter })),
    );
    const records = allChapters.map(({ quizId, chapter }) => progress.quizzes[quizId]?.chapters[chapter.id]).filter(Boolean);
    return {
      completed: records.filter((item) => item?.completed).length,
      total: allChapters.length,
      best: records.reduce((best, item) => Math.max(best, item?.bestPercentage ?? 0), 0),
    };
  }, [progress]);

  const activeSessionDetails = useMemo(() => {
    const session = progress.activeSession;
    if (!session) return null;
    const module = quizModules.find((item) => item.id === session.quizId);
    const chapter = module?.chapters.find((item) => item.id === session.chapterId);
    if (!module || !chapter) return null;
    return { session, module, chapter };
  }, [progress]);

  function handleThemeChange(nextTheme: ThemePreference) {
    setTheme(nextTheme);
    saveThemePreference(nextTheme);
    applyTheme(nextTheme);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    if (!(await isValidCredential(username, password))) {
      setErrorMessage('Those credentials do not match. Please try again.');
      setIsSubmitting(false);
      return;
    }
    await persistSession();
    setPassword('');
    setIsAuthenticated(true);
    setActiveSection('home');
    setIsSubmitting(false);
  }

  function navigate(section: DashboardSection) {
    setActiveSection(section);
    if (section !== 'quiz') setActiveQuiz('catalog');
    setIsNavOpen(false);
  }

  function openQuiz(quizId?: string) {
    setActiveSection('quiz');
    setActiveQuiz((quizId ?? 'catalog') as QuizView);
    setIsNavOpen(false);
  }

  function handleLogout() {
    clearSession();
    setIsAuthenticated(false);
    setActiveSection('home');
    setActiveQuiz('catalog');
    setUsername('');
    setPassword('');
    setErrorMessage('');
  }

  function confirmReset() {
    resetQuizProgress();
    refreshProgress();
    setShowResetConfirm(false);
  }

  function renderHome() {
    const completion = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    return (
      <div className="page-stack">
        <header className="page-heading">
          <div><p className="eyebrow">Your space</p><h1>{greeting}, Phil</h1><p>Pick up where you left off or open one of your apps.</p></div>
        </header>
        <div className="launcher-grid">
          <article className="app-card quiz-app-card">
            <div className="app-icon" aria-hidden="true">?</div>
            <div><span className="status-badge">Learning</span><h2>Quiz</h2><p>Practice Manex A, SGS, and every quiz you add next.</p></div>
            <div className="app-card-stats"><span><strong>{quizModules.length}</strong> quizzes</span><span><strong>{stats.completed}</strong> chapters complete</span></div>
            <button className="primary-button" type="button" onClick={() => openQuiz()}>Open Quiz <span aria-hidden="true">→</span></button>
          </article>
          <article className="continue-card">
            <div><p className="eyebrow">{activeSessionDetails ? 'Continue' : 'Ready when you are'}</p>
              <h2>{activeSessionDetails ? `${activeSessionDetails.module.title} · Chapter ${activeSessionDetails.chapter.num}` : 'Start your first session'}</h2>
              <p>{activeSessionDetails ? activeSessionDetails.chapter.title : 'Your latest activity and resume shortcut will appear here.'}</p>
            </div>
            {activeSessionDetails ? <>
              <div className="progress-label"><span>Question {activeSessionDetails.session.questionIndex + 1} of {activeSessionDetails.chapter.questions.length}</span><strong>{Math.round(((activeSessionDetails.session.questionIndex + 1) / activeSessionDetails.chapter.questions.length) * 100)}%</strong></div>
              <progress value={activeSessionDetails.session.questionIndex + 1} max={activeSessionDetails.chapter.questions.length} />
              <button className="secondary-button" type="button" onClick={() => openQuiz(activeSessionDetails.module.id)}>Resume quiz →</button>
            </> : <button className="secondary-button" type="button" onClick={() => openQuiz()}>Explore quizzes →</button>}
          </article>
        </div>
        <section className="progress-summary" aria-labelledby="progress-title">
          <div><p className="eyebrow">Recent progress</p><h2 id="progress-title">Your learning at a glance</h2></div>
          <div className="summary-stat"><strong>{stats.completed}</strong><span>Completed chapters</span></div>
          <div className="summary-stat"><strong>{stats.best ? `${stats.best}%` : '—'}</strong><span>Best score</span></div>
          <div className="summary-stat"><strong>{completion}%</strong><span>Overall progress</span></div>
        </section>
      </div>
    );
  }

  function renderQuizCatalog() {
    return <div className="page-stack">
      <header className="page-heading"><div><p className="eyebrow">Quiz app</p><h1>Quiz library</h1><p>Choose a collection and keep building your knowledge.</p></div><span className="page-count">{quizModules.length} quizzes</span></header>
      <div className="quiz-library-grid">
        {quizModules.map((module, index) => {
          const moduleProgress = progress.quizzes[module.id]?.chapters ?? {};
          const completed = Object.values(moduleProgress).filter((item) => item.completed).length;
          const hasSession = progress.activeSession?.quizId === module.id;
          const percent = Math.round((completed / module.chapters.length) * 100);
          const best = Object.values(moduleProgress).reduce((value, item) => Math.max(value, item.bestPercentage), 0);
          const questions = module.chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);
          return <article className={`library-card accent-${index + 1}`} key={module.id}>
            <div className="library-card-top"><span className="status-badge">{module.badge}</span><strong>{percent}%</strong></div>
            <div><h2>{module.title}</h2><p>{module.description}</p></div>
            <progress value={completed} max={module.chapters.length} aria-label={`${completed} of ${module.chapters.length} chapters completed`} />
            <div className="library-meta"><span>{completed}/{module.chapters.length} chapters</span><span>{best ? `Best ${best}%` : `${questions} questions`}</span></div>
            <button className="primary-button" type="button" aria-label={`Open ${module.title} quiz`} onClick={() => setActiveQuiz(module.id as QuizView)}>{hasSession ? 'Continue' : completed ? 'Review' : 'Start'} <span aria-hidden="true">→</span></button>
          </article>;
        })}
      </div>
    </div>;
  }

  function renderSettings() {
    return <div className="page-stack settings-page">
      <header className="page-heading"><div><p className="eyebrow">Preferences</p><h1>Settings</h1><p>Make Phil's Dashboard feel right for you.</p></div></header>
      <section className="settings-card"><div><h2>Appearance</h2><p>Choose a theme or follow your device.</p></div><ThemeControl theme={theme} onChange={handleThemeChange} /></section>
      <section className="settings-card danger-setting"><div><h2>Local quiz data</h2><p>Progress is stored only in this browser. Authentication will not be affected.</p></div><button className="danger-button" type="button" onClick={() => setShowResetConfirm(true)}>Reset quiz progress</button></section>
      {showResetConfirm ? <div className="dialog-backdrop" role="presentation" onMouseDown={() => setShowResetConfirm(false)}><div className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="reset-title" aria-describedby="reset-copy" onMouseDown={(event) => event.stopPropagation()}><div className="dialog-icon" aria-hidden="true">!</div><h2 id="reset-title">Reset all quiz progress?</h2><p id="reset-copy">This removes active answers, completed chapters, and best scores from this browser. It cannot be undone.</p><div className="button-row"><button className="secondary-button" type="button" onClick={() => setShowResetConfirm(false)}>Cancel</button><button className="danger-button solid" type="button" onClick={confirmReset}>Reset progress</button></div></div></div> : null}
    </div>;
  }

  if (isLoadingSession) return <main className="app-shell loading-shell"><div className="loading-mark" aria-live="polite"><span>◈</span><p>Opening your dashboard…</p></div></main>;

  if (!isAuthenticated) return <main className="login-shell">
    <button className="login-theme-button" type="button" onClick={() => handleThemeChange(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? '☀' : '☾'}</button>
    <section className="login-layout" aria-labelledby="login-title">
      <div className="login-brand"><div className="brand-mark large">P</div><div><p className="eyebrow">Your personal workspace</p><h2>Build. Learn.<br />Explore.</h2><p>A polished home for every app you create.</p></div><div className="brand-orbit orbit-one" /><div className="brand-orbit orbit-two" /></div>
      <div className="login-card"><p className="eyebrow">Welcome back</p><h1 id="login-title">Phil's Dashboard</h1><p className="supporting-copy">Sign in to open your personal app space.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field"><span>Username</span><input autoComplete="username" name="username" type="text" value={username} onChange={(event) => setUsername(event.target.value)} required /></label>
          <label className="field"><span>Password</span><div className="password-field"><input autoComplete="current-password" name="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} required /><button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
          {errorMessage ? <p className="form-error" role="alert">{errorMessage}</p> : null}
          <button className="primary-button login-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">→</span></button>
        </form>
      </div>
    </section>
  </main>;

  const title = activeSection === 'home' ? 'Home' : activeSection === 'quiz' ? 'Quiz' : 'Settings';
  const nav = <>
    <button className={activeSection === 'home' ? 'nav-button active' : 'nav-button'} onClick={() => navigate('home')} type="button"><span aria-hidden="true">⌂</span>Home</button>
    <button className={activeSection === 'quiz' ? 'nav-button active' : 'nav-button'} onClick={() => openQuiz()} type="button"><span aria-hidden="true">?</span>Quiz</button>
  </>;

  return <main className="dashboard-shell">
    <aside className={`sidebar ${isNavOpen ? 'open' : ''}`} aria-label="Dashboard navigation">
      <div className="sidebar-brand"><div className="brand-mark">P</div><div><strong>Phil's</strong><span>Dashboard</span></div><button className="drawer-close" type="button" onClick={() => { setIsNavOpen(false); menuButtonRef.current?.focus(); }} aria-label="Close navigation">×</button></div>
      <nav className="sidebar-nav">{nav}</nav>
      <div className="sidebar-footer"><button className={activeSection === 'settings' ? 'nav-button active' : 'nav-button'} onClick={() => navigate('settings')} type="button"><span aria-hidden="true">⚙</span>Settings</button><button className="nav-button" onClick={handleLogout} type="button"><span aria-hidden="true">↪</span>Log out</button></div>
    </aside>
    {isNavOpen ? <button className="nav-backdrop" type="button" aria-label="Close navigation" onClick={() => setIsNavOpen(false)} /> : null}
    <section className="dashboard-main">
      <header className="mobile-header"><button ref={menuButtonRef} className="icon-button" type="button" aria-label="Open navigation" aria-expanded={isNavOpen} onClick={() => setIsNavOpen(true)}>☰</button><strong>{title}</strong><button className="icon-button" type="button" onClick={() => handleThemeChange(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">{theme === 'dark' ? '☀' : '☾'}</button></header>
      <div className="desktop-topbar"><span>{title}</span><ThemeControl theme={theme} onChange={handleThemeChange} /></div>
      <div className="dashboard-content">
        {activeSection === 'home' ? renderHome() : activeSection === 'settings' ? renderSettings() : activeQuiz === 'manex-a' ? <ManexAQuiz onBack={() => setActiveQuiz('catalog')} onProgressChange={refreshProgress} /> : activeQuiz === 'sgs' ? <SgsQuiz onBack={() => setActiveQuiz('catalog')} onProgressChange={refreshProgress} /> : renderQuizCatalog()}
      </div>
    </section>
  </main>;
}
