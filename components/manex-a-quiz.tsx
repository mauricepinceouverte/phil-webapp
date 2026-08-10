'use client';

import { useMemo, useState } from 'react';

import { MANEX_A_CHAPTERS } from '@/lib/manex-a-data';

export function ManexAQuiz({ onBack }: { onBack: () => void }) {
  const [view, setView] = useState<'chapters' | 'quiz' | 'result'>('chapters');
  const [chapterIndex, setChapterIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<Record<number, { selected: number; correct: boolean }>>({});

  const chapter = MANEX_A_CHAPTERS[chapterIndex];
  const question = chapter.questions[questionIndex];
  const chapterQuestionCount = chapter.questions.length;
  const answerEntries = Object.values(answers);
  const score = answerEntries.filter((entry) => entry.correct).length;
  const totalAnswered = answerEntries.length;
  const progressLabel = `${questionIndex + 1} / ${chapterQuestionCount}`;

  const totalQuestionCount = useMemo(
    () => MANEX_A_CHAPTERS.reduce((sum, item) => sum + item.questions.length, 0),
    [],
  );

  function startChapter(nextChapterIndex: number) {
    setChapterIndex(nextChapterIndex);
    setQuestionIndex(0);
    setSelectedIndex(null);
    setRevealed(false);
    setAnswers({});
    setView('quiz');
  }

  function handleSelect(optionIndex: number) {
    if (revealed) {
      return;
    }

    setSelectedIndex(optionIndex);
    setRevealed(true);
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionIndex]: {
        selected: optionIndex,
        correct: optionIndex === question.correct,
      },
    }));
  }

  function handleNext() {
    if (questionIndex + 1 >= chapterQuestionCount) {
      setView('result');
      return;
    }

    setQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedIndex(null);
    setRevealed(false);
  }

  function handleRetry() {
    startChapter(chapterIndex);
  }

  if (view === 'chapters') {
    return (
      <div className="quiz-shell">
        <div className="quiz-topbar">
          <button className="secondary-button" type="button" onClick={onBack}>
            ← Back to quiz list
          </button>
        </div>

        <div className="panel-card quiz-card-stack">
          <p className="eyebrow">Integrated quiz</p>
          <h1>Manex A</h1>
          <p className="supporting-copy">
            This quiz is integrated from the external React source you shared and adapted to fit the
            current Next.js dashboard. It includes chapter-based practice with immediate correction
            and source-referenced explanations.
          </p>

          <div className="quiz-summary-grid">
            <article className="quiz-summary-item">
              <span className="quiz-summary-label">Chapters</span>
              <strong>{MANEX_A_CHAPTERS.length}</strong>
            </article>
            <article className="quiz-summary-item">
              <span className="quiz-summary-label">Questions</span>
              <strong>{totalQuestionCount}</strong>
            </article>
            <article className="quiz-summary-item">
              <span className="quiz-summary-label">Format</span>
              <strong>Immediate feedback</strong>
            </article>
          </div>
        </div>

        <div className="quiz-chapter-grid">
          {MANEX_A_CHAPTERS.map((chapterItem, index) => (
            <button
              key={chapterItem.id}
              className="quiz-chapter-card"
              onClick={() => startChapter(index)}
              type="button"
            >
              <span className="quiz-accent-bar" style={{ backgroundColor: chapterItem.accent }} />
              <div className="quiz-chapter-header">
                <span className="quiz-chip">Chapter {chapterItem.num}</span>
                <span className="quiz-range">{chapterItem.range}</span>
              </div>
              <h2>{chapterItem.title}</h2>
              <p>{chapterItem.questions.length} questions</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (view === 'result') {
    const percentage = Math.round((score / chapterQuestionCount) * 100);

    return (
      <div className="quiz-shell">
        <div className="quiz-topbar">
          <button className="secondary-button" type="button" onClick={() => setView('chapters')}>
            ← Chapter list
          </button>
        </div>

        <div className="panel-card quiz-card-stack">
          <p className="eyebrow">Results</p>
          <h1>{chapter.title}</h1>
          <p className="supporting-copy">
            You answered {score} out of {chapterQuestionCount} correctly.
          </p>

          <div className="quiz-summary-grid">
            <article className="quiz-summary-item">
              <span className="quiz-summary-label">Score</span>
              <strong>{score} / {chapterQuestionCount}</strong>
            </article>
            <article className="quiz-summary-item">
              <span className="quiz-summary-label">Percent</span>
              <strong>{percentage}%</strong>
            </article>
            <article className="quiz-summary-item">
              <span className="quiz-summary-label">Range</span>
              <strong>{chapter.range}</strong>
            </article>
          </div>

          <div className="quiz-action-row">
            <button className="primary-button" type="button" onClick={handleRetry}>
              Retry chapter
            </button>
            <button className="secondary-button" type="button" onClick={() => setView('chapters')}>
              Choose another chapter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-shell">
      <div className="quiz-topbar">
        <button className="secondary-button" type="button" onClick={() => setView('chapters')}>
          ← Chapter list
        </button>
        <div className="quiz-progress-meta" aria-live="polite">
          <span>{chapter.title}</span>
          <span>{progressLabel}</span>
        </div>
      </div>

      <div className="panel-card quiz-card-stack">
        <div className="quiz-question-meta">
          <span className="quiz-chip">{chapter.range}</span>
          <span className="quiz-reference">{question.ref}</span>
        </div>

        <h1 className="quiz-question-title">{question.q}</h1>

        <div className="quiz-options" role="list" aria-label="Quiz answers">
          {question.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === question.correct;
            const isSelected = optionIndex === selectedIndex;
            const stateClassName = revealed
              ? isCorrect
                ? 'quiz-option correct'
                : isSelected
                  ? 'quiz-option incorrect'
                  : 'quiz-option muted'
              : 'quiz-option';

            return (
              <button
                key={`${question.ref}-${optionIndex}`}
                className={stateClassName}
                onClick={() => handleSelect(optionIndex)}
                type="button"
                disabled={revealed}
              >
                <span className="quiz-option-index">{String.fromCharCode(65 + optionIndex)}</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {revealed ? (
          <div className="quiz-feedback" aria-live="polite">
            <p className={selectedIndex === question.correct ? 'quiz-feedback-title success' : 'quiz-feedback-title error'}>
              {selectedIndex === question.correct ? 'Correct answer.' : 'Incorrect answer.'}
            </p>
            <p className="supporting-copy quiz-feedback-copy">{question.exp}</p>
          </div>
        ) : null}

        <div className="quiz-footer-row">
          <div className="quiz-footer-note">
            {revealed ? `Answered ${totalAnswered} of ${chapterQuestionCount}` : 'Select one answer to reveal the explanation.'}
          </div>
          <button className="primary-button" type="button" onClick={handleNext} disabled={!revealed}>
            {questionIndex + 1 >= chapterQuestionCount ? 'See results' : 'Next question'}
          </button>
        </div>
      </div>
    </div>
  );
}
