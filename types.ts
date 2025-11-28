export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  reference: string;
}

export enum Difficulty {
  Easy = "Easy",
  Medium = "Medium",
  Hard = "Hard"
}

export enum Topic {
  General = "General Knowledge",
  OldTestament = "Old Testament",
  NewTestament = "New Testament",
  JesusLife = "Life of Jesus",
  Prophets = "Prophets and Kings",
  Miracles = "Miracles",
  Proverbs = "Wisdom and Proverbs"
}

export type Theme = 'Antico' | 'Moderno' | 'Luminoso';

export type Language = 'it' | 'en' | 'es' | 'fr' | 'pt';

export interface QuizConfig {
  topic: Topic;
  difficulty: Difficulty;
  numberOfQuestions: number;
  language: Language;
}

export interface UserStats {
  totalQuizzes: number;
  totalQuestions: number;
  totalCorrect: number;
}

export interface GameState {
  status: 'setup' | 'loading' | 'playing' | 'finished' | 'stats' | 'error';
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  answers: number[]; // Index of selected answer for each question
  error?: string;
}