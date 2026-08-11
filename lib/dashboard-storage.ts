export type ThemePreference = 'light' | 'dark' | 'system';

export type StoredAnswer = {
  selected: number;
  correct: boolean;
};

export type ActiveQuizSession = {
  quizId: string;
  chapterId: string;
  questionIndex: number;
  answers: Record<number, StoredAnswer>;
  updatedAt: string;
};

export type ChapterProgress = {
  completed: boolean;
  bestScore: number;
  bestPercentage: number;
  lastCompletedAt: string | null;
};

export type QuizProgress = {
  version: 1;
  activeSession: ActiveQuizSession | null;
  quizzes: Record<string, { chapters: Record<string, ChapterProgress> }>;
};

const PREFERENCES_KEY = 'phils-dashboard.preferences.v1';
const QUIZ_PROGRESS_KEY = 'phils-dashboard.quiz-progress.v1';

const EMPTY_PROGRESS: QuizProgress = {
  version: 1,
  activeSession: null,
  quizzes: {},
};

function isTheme(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function getThemePreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';

  try {
    const parsed = JSON.parse(window.localStorage.getItem(PREFERENCES_KEY) ?? '{}') as {
      theme?: unknown;
    };
    return isTheme(parsed.theme) ? parsed.theme : 'system';
  } catch {
    return 'system';
  }
}

export function saveThemePreference(theme: ThemePreference): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ version: 1, theme }));
}

export function applyTheme(theme: ThemePreference): void {
  if (typeof document === 'undefined') return;
  const resolved =
    theme === 'system'
      ? typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
}

export function getQuizProgress(): QuizProgress {
  if (typeof window === 'undefined') return EMPTY_PROGRESS;

  try {
    const parsed = JSON.parse(window.localStorage.getItem(QUIZ_PROGRESS_KEY) ?? 'null') as Partial<QuizProgress> | null;
    if (!parsed || parsed.version !== 1 || typeof parsed.quizzes !== 'object' || parsed.quizzes === null) {
      return EMPTY_PROGRESS;
    }
    return {
      version: 1,
      activeSession: parsed.activeSession ?? null,
      quizzes: parsed.quizzes as QuizProgress['quizzes'],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveQuizProgress(progress: QuizProgress): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(progress));
}

export function saveActiveQuizSession(session: ActiveQuizSession): QuizProgress {
  const progress = getQuizProgress();
  const next = { ...progress, activeSession: session };
  saveQuizProgress(next);
  return next;
}

export function completeQuizChapter(
  quizId: string,
  chapterId: string,
  score: number,
  total: number,
): QuizProgress {
  const progress = getQuizProgress();
  const previous = progress.quizzes[quizId]?.chapters[chapterId];
  const percentage = total ? Math.round((score / total) * 100) : 0;
  const next: QuizProgress = {
    ...progress,
    activeSession: null,
    quizzes: {
      ...progress.quizzes,
      [quizId]: {
        chapters: {
          ...progress.quizzes[quizId]?.chapters,
          [chapterId]: {
            completed: true,
            bestScore: Math.max(previous?.bestScore ?? 0, score),
            bestPercentage: Math.max(previous?.bestPercentage ?? 0, percentage),
            lastCompletedAt: new Date().toISOString(),
          },
        },
      },
    },
  };
  saveQuizProgress(next);
  return next;
}

export function resetQuizProgress(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(QUIZ_PROGRESS_KEY);
}

export const dashboardStorageKeys = {
  preferences: PREFERENCES_KEY,
  quizProgress: QUIZ_PROGRESS_KEY,
} as const;
