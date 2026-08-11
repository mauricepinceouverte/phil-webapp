export type QuizQuestion = {
  ref: string;
  q: string;
  options: string[];
  correct: number;
  exp: string;
};

export type QuizChapter = {
  id: string;
  num: string;
  title: string;
  range: string;
  accent: string;
  questions: QuizQuestion[];
};

export type QuizModule = {
  id: string;
  title: string;
  description: string;
  badge: string;
  chapters: QuizChapter[];
};
