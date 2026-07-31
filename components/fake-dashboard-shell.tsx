'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';

import { clearSession, hasActiveSession, isValidCredential, persistSession } from '@/lib/fake-auth';

type DashboardSection = 'welcome' | 'quiz';

const dashboardCopy: Record<DashboardSection, { eyebrow: string; title: string; body: string }> = {
  welcome: {
    eyebrow: 'Dashboard',
    title: 'Welcome to Phil’s Web App',
    body: 'This private prototype gives you a clean starting point for future admin sections. Use the left navigation to move between areas as they are added.',
  },
  quiz: {
    eyebrow: 'Section',
    title: 'Quiz',
    body: 'Quiz tools will appear here later. For now, this placeholder reserves the section in the dashboard navigation.',
  },
};

export function FakeDashboardShell() {
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState<DashboardSection>('welcome');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    void hasActiveSession().then((sessionIsActive) => {
      if (!isMounted) {
        return;
      }

      setIsAuthenticated(sessionIsActive);
      setIsLoadingSession(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const currentSection = useMemo(() => dashboardCopy[activeSection], [activeSection]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const isValid = await isValidCredential(username, password);

    if (!isValid) {
      setErrorMessage('Incorrect username or password.');
      setIsSubmitting(false);
      return;
    }

    await persistSession();
    setPassword('');
    setIsAuthenticated(true);
    setActiveSection('welcome');
    setIsSubmitting(false);
  }

  function handleLogout() {
    clearSession();
    setIsAuthenticated(false);
    setActiveSection('welcome');
    setUsername('');
    setPassword('');
    setErrorMessage('');
  }

  if (isLoadingSession) {
    return (
      <main className="app-shell loading-shell">
        <div className="loading-card" aria-live="polite">
          Loading dashboard…
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="app-shell login-shell">
        <section className="login-card" aria-labelledby="login-title">
          <p className="eyebrow">Admin access</p>
          <h1 id="login-title">Phil’s Web App</h1>
          <p className="supporting-copy">
            Enter your credentials to continue to the internal dashboard.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Username</span>
              <input
                autoComplete="username"
                name="username"
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                autoComplete="current-password"
                name="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {errorMessage ? (
              <p className="form-error" role="alert">
                {errorMessage}
              </p>
            ) : null}

            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Checking…' : 'Sign in'}
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-shell">
      <aside className="sidebar" aria-label="Dashboard navigation">
        <div>
          <p className="eyebrow">Phil’s Web App</p>
          <h2 className="sidebar-title">Dashboard</h2>
        </div>

        <nav className="sidebar-nav">
          <button
            className={activeSection === 'welcome' ? 'nav-button active' : 'nav-button'}
            onClick={() => setActiveSection('welcome')}
            type="button"
          >
            Welcome
          </button>
          <button
            className={activeSection === 'quiz' ? 'nav-button active' : 'nav-button'}
            onClick={() => setActiveSection('quiz')}
            type="button"
          >
            Quiz
          </button>
        </nav>

        <button className="secondary-button" onClick={handleLogout} type="button">
          Logout
        </button>
      </aside>

      <section className="dashboard-panel">
        <div className="panel-card">
          <p className="eyebrow">{currentSection.eyebrow}</p>
          <h1>{currentSection.title}</h1>
          <p className="supporting-copy">{currentSection.body}</p>
        </div>
      </section>
    </main>
  );
}
