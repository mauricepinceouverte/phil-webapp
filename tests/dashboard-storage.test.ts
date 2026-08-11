import {
  applyTheme,
  completeQuizChapter,
  dashboardStorageKeys,
  getQuizProgress,
  getThemePreference,
  resetQuizProgress,
  saveActiveQuizSession,
  saveThemePreference,
} from '@/lib/dashboard-storage';

describe('dashboard storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('saves theme preference and applies an explicit theme', () => {
    saveThemePreference('dark');
    applyTheme('dark');

    expect(getThemePreference()).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('persists an active session and converts it into chapter progress', () => {
    saveActiveQuizSession({
      quizId: 'manex-a',
      chapterId: 'ch0',
      questionIndex: 1,
      answers: { 0: { selected: 1, correct: true } },
      updatedAt: '2026-08-11T10:00:00.000Z',
    });

    expect(getQuizProgress().activeSession?.questionIndex).toBe(1);

    completeQuizChapter('manex-a', 'ch0', 8, 10);
    const progress = getQuizProgress();
    expect(progress.activeSession).toBeNull();
    expect(progress.quizzes['manex-a'].chapters.ch0.bestPercentage).toBe(80);

    resetQuizProgress();
    expect(window.localStorage.getItem(dashboardStorageKeys.quizProgress)).toBeNull();
  });
});
