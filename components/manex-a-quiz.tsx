'use client';

import { QuizRunner } from '@/components/quiz-runner';
import { MANEX_A_CHAPTERS } from '@/lib/manex-a-data';

export function ManexAQuiz({ onBack, onProgressChange }: { onBack: () => void; onProgressChange?: () => void }) {
  return (
    <QuizRunner
      title="Manex A"
      quizId="manex-a"
      description="This quiz is integrated from the external React source you shared and adapted to fit the current Next.js dashboard. It includes chapter-based practice with immediate correction and source-referenced explanations."
      chapters={MANEX_A_CHAPTERS}
      onBack={onBack}
      onProgressChange={onProgressChange}
    />
  );
}
