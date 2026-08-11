'use client';

import { useEffect, useMemo, useState } from 'react';

import {
  completeQuizChapter,
  getQuizProgress,
  saveActiveQuizSession,
  type StoredAnswer,
} from '@/lib/dashboard-storage';
import type { QuizChapter } from '@/lib/quiz-types';

type QuizRunnerProps = {
  quizId: string;
  title: string;
  eyebrow?: string;
  description: string;
  chapters: QuizChapter[];
  onBack: () => void;
  onProgressChange?: () => void;
};

export function QuizRunner({
  quizId,
  title,
  eyebrow = 'Quiz collection',
  description,
  chapters,
  onBack,
  onProgressChange,
}: QuizRunnerProps) {
  const savedProgress = getQuizProgress();
  const savedSession = savedProgress.activeSession?.quizId === quizId ? savedProgress.activeSession : null;
  const initialChapterIndex = savedSession
    ? Math.max(0, chapters.findIndex((item) => item.id === savedSession.chapterId))
    : 0;
  const [view, setView] = useState<'chapters' | 'quiz' | 'result'>('chapters');
  const [chapterIndex, setChapterIndex] = useState(initialChapterIndex);
  const [questionIndex, setQuestionIndex] = useState(savedSession?.questionIndex ?? 0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<Record<number, StoredAnswer>>(savedSession?.answers ?? {});
  const [resultScore, setResultScore] = useState(0);

  const chapter = chapters[chapterIndex];
  const question = chapter.questions[questionIndex];
  const chapterQuestionCount = chapter.questions.length;
  const progress = getQuizProgress();
  const moduleProgress = progress.quizzes[quizId]?.chapters ?? {};
  const completedCount = Object.values(moduleProgress).filter((item) => item.completed).length;
  const totalQuestionCount = useMemo(
    () => chapters.reduce((sum, item) => sum + item.questions.length, 0),
    [chapters],
  );

  function persistSession(nextQuestionIndex: number, nextAnswers: Record<number, StoredAnswer>) {
    saveActiveQuizSession({
      quizId,
      chapterId: chapter.id,
      questionIndex: nextQuestionIndex,
      answers: nextAnswers,
      updatedAt: new Date().toISOString(),
    });
    onProgressChange?.();
  }

  function startChapter(nextChapterIndex: number, resume = false) {
    const nextChapter = chapters[nextChapterIndex];
    const currentSaved = getQuizProgress().activeSession;
    const canResume = resume && currentSaved?.quizId === quizId && currentSaved.chapterId === nextChapter.id;
    const nextQuestion = canResume ? Math.min(currentSaved.questionIndex, nextChapter.questions.length - 1) : 0;
    const nextAnswers = canResume ? currentSaved.answers : {};
    const priorAnswer = nextAnswers[nextQuestion];

    setChapterIndex(nextChapterIndex);
    setQuestionIndex(nextQuestion);
    setAnswers(nextAnswers);
    setSelectedIndex(priorAnswer?.selected ?? null);
    setRevealed(Boolean(priorAnswer));
    setView('quiz');
    saveActiveQuizSession({
      quizId,
      chapterId: nextChapter.id,
      questionIndex: nextQuestion,
      answers: nextAnswers,
      updatedAt: new Date().toISOString(),
    });
    onProgressChange?.();
  }

  function handleSelect(optionIndex: number) {
    if (revealed) return;
    const nextAnswers = {
      ...answers,
      [questionIndex]: {
        selected: optionIndex,
        correct: optionIndex === question.correct,
      },
    };
    setSelectedIndex(optionIndex);
    setRevealed(true);
    setAnswers(nextAnswers);
    persistSession(questionIndex, nextAnswers);
  }

  function handleNext() {
    if (questionIndex + 1 >= chapterQuestionCount) {
      const score = Object.values(answers).filter((entry) => entry.correct).length;
      setResultScore(score);
      completeQuizChapter(quizId, chapter.id, score, chapterQuestionCount);
      onProgressChange?.();
      setView('result');
      return;
    }

    const nextIndex = questionIndex + 1;
    const nextAnswer = answers[nextIndex];
    setQuestionIndex(nextIndex);
    setSelectedIndex(nextAnswer?.selected ?? null);
    setRevealed(Boolean(nextAnswer));
    persistSession(nextIndex, answers);
  }

  useEffect(() => {
    if (view !== 'quiz') return;
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (!revealed) {
        const key = event.key.toLowerCase();
        const optionIndex = ['1', '2', '3', '4'].indexOf(key) >= 0
          ? ['1', '2', '3', '4'].indexOf(key)
          : ['a', 'b', 'c', 'd'].indexOf(key);
        if (optionIndex >= 0 && optionIndex < question.options.length) handleSelect(optionIndex);
      } else if (event.key === 'Enter') {
        handleNext();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (view === 'chapters') {
    const activeSession = getQuizProgress().activeSession;
    return (
      <div className="quiz-shell">
        <button className="text-button back-button" type="button" onClick={onBack}>← Quiz library</button>
        <section className="hero-card quiz-hero">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="supporting-copy">{description}</p>
          </div>
          <div className="hero-progress" aria-label={`${completedCount} of ${chapters.length} chapters completed`}>
            <strong>{completedCount}/{chapters.length}</strong>
            <span>chapters completed</span>
            <progress value={completedCount} max={chapters.length} />
          </div>
        </section>

        <div className="section-heading">
          <div><p className="eyebrow">Your route</p><h2>Choose a chapter</h2></div>
          <span>{totalQuestionCount} questions</span>
        </div>
        <div className="chapter-grid">
          {chapters.map((item, index) => {
            const stored = moduleProgress[item.id];
            const inProgress = activeSession?.quizId === quizId && activeSession.chapterId === item.id;
            const completed = Boolean(stored?.completed);
            return (
              <article className="chapter-card" key={item.id} style={{ '--chapter-accent': item.accent } as React.CSSProperties}>
                <div className="chapter-card-top">
                  <span className="chapter-number">{completed ? '✓' : item.num}</span>
                  <span className={`status-badge ${completed ? 'complete' : inProgress ? 'progress' : ''}`}>
                    {completed ? 'Completed' : inProgress ? 'In progress' : 'Not started'}
                  </span>
                </div>
                <div><span className="metadata">Chapter {item.num} · {item.range}</span><h3>{item.title}</h3></div>
                <div className="chapter-card-footer">
                  <span>{completed ? `Best ${stored.bestPercentage}%` : inProgress ? `Question ${(activeSession?.questionIndex ?? 0) + 1} of ${item.questions.length}` : `${item.questions.length} questions`}</span>
                  <button className="small-button" type="button" onClick={() => startChapter(index, inProgress)}>
                    {inProgress ? 'Resume' : completed ? 'Retry' : 'Start'} <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  if (view === 'result') {
    const percentage = Math.round((resultScore / chapterQuestionCount) * 100);
    const best = getQuizProgress().quizzes[quizId]?.chapters[chapter.id]?.bestPercentage ?? percentage;
    return (
      <div className="result-wrap">
        <section className="result-card" aria-labelledby="result-title">
          <div className="celebration" aria-hidden="true">✦</div>
          <p className="eyebrow">Chapter complete</p>
          <h1 id="result-title">{chapter.title}</h1>
          <div className="score-ring" style={{ '--score': `${percentage * 3.6}deg` } as React.CSSProperties}>
            <span><strong>{percentage}%</strong><small>{resultScore} of {chapterQuestionCount}</small></span>
          </div>
          <p className="result-message">Nice work. Your progress is saved on this device.</p>
          <p className="best-score">Best score · {best}%</p>
          <div className="button-row centered">
            <button className="primary-button" type="button" onClick={() => startChapter(chapterIndex)}>Retry chapter</button>
            <button className="secondary-button" type="button" onClick={() => setView('chapters')}>Choose another chapter</button>
          </div>
        </section>
      </div>
    );
  }

  const progressPercent = Math.round(((questionIndex + 1) / chapterQuestionCount) * 100);
  return (
    <div className="quiz-session">
      <header className="session-header">
        <button className="text-button" type="button" onClick={() => setView('chapters')}>← Chapters</button>
        <div className="session-progress">
          <div><span>{title} · {chapter.title}</span><strong>Question {questionIndex + 1} of {chapterQuestionCount}</strong></div>
          <progress value={questionIndex + 1} max={chapterQuestionCount} aria-label={`${progressPercent}% complete`} />
        </div>
      </header>
      <section className="question-card">
        <div className="quiz-question-meta"><span className="status-badge">{chapter.range}</span><span className="metadata">{question.ref}</span></div>
        <h1 className="question-title">{question.q}</h1>
        <div className="quiz-options" role="list" aria-label="Quiz answers">
          {question.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === question.correct;
            const isSelected = optionIndex === selectedIndex;
            const state = revealed ? isCorrect ? 'correct' : isSelected ? 'incorrect' : 'muted' : '';
            return (
              <button key={`${question.ref}-${optionIndex}`} className={`quiz-option ${state}`} onClick={() => handleSelect(optionIndex)} type="button" disabled={revealed}>
                <span className="quiz-option-index">{String.fromCharCode(65 + optionIndex)}</span>
                <span>{option}</span>
                {revealed && isCorrect ? <span className="answer-icon" aria-label="Correct answer">✓</span> : null}
                {revealed && isSelected && !isCorrect ? <span className="answer-icon" aria-label="Incorrect answer">×</span> : null}
              </button>
            );
          })}
        </div>
        {revealed ? (
          <div className={`feedback-panel ${selectedIndex === question.correct ? 'success' : 'error'}`} aria-live="polite">
            <strong>{selectedIndex === question.correct ? 'Correct answer' : 'Not quite — here is the correct answer'}</strong>
            <p>{question.exp}</p>
          </div>
        ) : <p className="keyboard-hint">Select an answer or use keys A–D.</p>}
        <footer className="question-footer">
          <span>{Object.keys(answers).length} of {chapterQuestionCount} answered</span>
          <button className="primary-button" type="button" onClick={handleNext} disabled={!revealed}>
            {questionIndex + 1 >= chapterQuestionCount ? 'See results' : 'Next question'} <span aria-hidden="true">→</span>
          </button>
        </footer>
      </section>
    </div>
  );
}
