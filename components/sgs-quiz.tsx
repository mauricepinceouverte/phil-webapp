'use client';

import { QuizRunner } from '@/components/quiz-runner';
import { SGS_CHAPTERS } from '@/lib/sgs-data';

export function SgsQuiz({ onBack, onProgressChange }: { onBack: () => void; onProgressChange?: () => void }) {
  return (
    <QuizRunner
      title="SGS"
      quizId="sgs"
      description="This SGS quiz is integrated from the same shared React quiz repository and adapted to the current Next.js dashboard. It keeps the chapter-based learning flow with immediate correction and explanation text."
      chapters={SGS_CHAPTERS}
      onBack={onBack}
      onProgressChange={onProgressChange}
    />
  );
}
