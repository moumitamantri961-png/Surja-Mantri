
export type Subject = 'Math' | 'Physics' | 'Chemistry' | 'Biology' | 'English';
export type Difficulty = 'Easy' | 'Board Exam' | 'Olympiad';
export type Language = 'English' | 'Bengali' | 'Hindi';

export interface PracticeQuestion {
  question: string;
  answer: string;
}

export interface SolutionResponse {
  explanation: string;
  finalAnswer: string;
  practice: PracticeQuestion[];
}

export interface NotebookItem {
  id: string;
  timestamp: number;
  question: string;
  subject: Subject;
  solution: SolutionResponse;
}

export interface UserState {
  isPro: boolean;
  dailyQueriesRemaining: number;
  notebook: NotebookItem[];
}
