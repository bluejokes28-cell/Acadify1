export enum ViewMode {
  HOME = 'HOME',
  TUTOR = 'TUTOR',
  QUIZ = 'QUIZ',
  FLASHCARDS = 'FLASHCARDS',
  COURSES = 'COURSES',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
  FEEDBACK = 'FEEDBACK',
  AI_RESOURCE = 'AI_RESOURCE',
  CLOUD_RESOURCE = 'CLOUD_RESOURCE'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface QuizState {
  questions: QuizQuestion[];
  userAnswers: Record<number, string>; // index -> answer
  isSubmitted: boolean;
  score: number;
}

export interface CourseModule {
  week: number;
  title: string;
  description: string;
  topics: string[];
}