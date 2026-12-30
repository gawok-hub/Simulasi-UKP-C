export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface Question {
  id: number;
  subject: string;
  question: string;
  options: Record<OptionKey, string>;
  correct_option: OptionKey;
  explanation: string;
}

export interface ExamSession {
  startedAt: string;
  participantName: string;
  participantNumber: string;
  instantFeedback: boolean;
  totalSeconds: number;
  remainingSeconds: number;
  currentIndex: number;
  questions: Question[];
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
}

export interface SubjectBreakdown {
  subject: string;
  total: number;
  correct: number;
  accuracy: number;
}

export interface QuestionReviewDetail {
  number: number;
  id: number;
  subject: string;
  question: string;
  options: Record<OptionKey, string>;
  correct_option: OptionKey;
  explanation: string;
  userAnswer: OptionKey | null;
  isCorrect: boolean;
  isFlagged: boolean;
}

export interface ExamResult {
  submittedAt: string;
  participantName: string;
  participantNumber: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  empty: number;
  score: number;
  passingGrade: number;
  passed: boolean;
  durationSeconds: number;
  subjectBreakdown: SubjectBreakdown[];
  details: QuestionReviewDetail[];
}

export interface HistoryEntry {
  submittedAt: string;
  participantName: string;
  participantNumber: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  empty: number;
  score: number;
  passed: boolean;
  durationSeconds: number;
}

export type ReviewFilter = 'all' | 'correct' | 'wrong' | 'empty' | 'flagged';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}
