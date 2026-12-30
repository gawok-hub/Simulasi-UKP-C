import {
  DEFAULT_QUESTIONS,
  EXAM_DURATION_SECONDS,
  PASSING_GRADE,
  SUBJECT_ORDER,
} from '../data/questions';
import {
  ExamResult,
  ExamSession,
  HistoryEntry,
  OptionKey,
  Question,
  QuestionReviewDetail,
  SubjectBreakdown,
} from '../types/exam';

export const STORAGE_KEYS = {
  SESSION: 'ukp_c_active_session_v1',
  HISTORY: 'ukp_c_exam_history_v1',
  PARTICIPANT: 'ukp_c_participant_v1',
  BANK: 'ukp_c_custom_bank_v1',
  LOGO: 'ukp_c_custom_logo_v1',
} as const;

export function safeGetStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSetStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore quota or private-mode restrictions
  }
}

export function safeRemoveStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export function cloneQuestions(questions: Question[]): Question[] {
  return questions.map((q) => ({ ...q, options: { ...q.options } }));
}

export function loadBankQuestions(): { questions: Question[]; isCustom: boolean } {
  try {
    const raw = safeGetStorage(STORAGE_KEYS.BANK);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { questions: cloneQuestions(parsed), isCustom: true };
      }
    }
  } catch {
    // Fallback to default bank
  }
  return { questions: cloneQuestions(DEFAULT_QUESTIONS), isCustom: false };
}

export function loadParticipant(): { name: string; number: string } {
  try {
    const raw = safeGetStorage(STORAGE_KEYS.PARTICIPANT);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: parsed.name || 'Ahmad Fauzi',
        number: parsed.number || 'UKP-C-2026-0412',
      };
    }
  } catch {
    // Fallback
  }
  return { name: 'Ahmad Fauzi', number: 'UKP-C-2026-0412' };
}

export function saveParticipant(name: string, number: string): void {
  safeSetStorage(STORAGE_KEYS.PARTICIPANT, JSON.stringify({ name, number }));
}

export function getSavedSession(): ExamSession | null {
  try {
    const raw = safeGetStorage(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.questions) &&
      parsed.questions.length > 0 &&
      typeof parsed.remainingSeconds === 'number' &&
      parsed.remainingSeconds > 0
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: ExamSession): void {
  safeSetStorage(STORAGE_KEYS.SESSION, JSON.stringify(session));
}

export function clearSavedSession(): void {
  safeRemoveStorage(STORAGE_KEYS.SESSION);
}

export function getHistory(): HistoryEntry[] {
  try {
    const raw = safeGetStorage(STORAGE_KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToHistory(result: ExamResult): HistoryEntry[] {
  const history = getHistory();
  const next: HistoryEntry[] = [
    {
      submittedAt: result.submittedAt,
      participantName: result.participantName,
      participantNumber: result.participantNumber,
      totalQuestions: result.totalQuestions,
      correct: result.correct,
      wrong: result.wrong,
      empty: result.empty,
      score: result.score,
      passed: result.passed,
      durationSeconds: result.durationSeconds,
    },
    ...history,
  ].slice(0, 30);
  safeSetStorage(STORAGE_KEYS.HISTORY, JSON.stringify(next));
  return next;
}

export function clearHistoryStorage(): void {
  safeRemoveStorage(STORAGE_KEYS.HISTORY);
}

export function formatTime(totalSeconds: number): string {
  const sec = Math.max(0, Math.floor(totalSeconds || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function evaluateExamSession(session: ExamSession): ExamResult {
  const total = session.questions.length;
  let correct = 0;
  let wrong = 0;
  let empty = 0;

  const subjectStats: Record<string, { subject: string; total: number; correct: number }> = {};

  const details: QuestionReviewDetail[] = session.questions.map((q, idx) => {
    const userAns: OptionKey | null = session.answers[q.id] || null;
    const isCorrect = userAns === q.correct_option;
    const isFlagged = !!session.flagged[q.id];

    if (!userAns) empty += 1;
    else if (isCorrect) correct += 1;
    else wrong += 1;

    if (!subjectStats[q.subject]) {
      subjectStats[q.subject] = { subject: q.subject, total: 0, correct: 0 };
    }
    subjectStats[q.subject].total += 1;
    if (isCorrect) subjectStats[q.subject].correct += 1;

    return {
      number: idx + 1,
      id: q.id,
      subject: q.subject,
      question: q.question,
      options: q.options,
      correct_option: q.correct_option,
      explanation: q.explanation,
      userAnswer: userAns,
      isCorrect,
      isFlagged,
    };
  });

  const score = total > 0 ? Math.round((correct / total) * 100) : 0;
  const durationSeconds = Math.max(
    1,
    (session.totalSeconds || EXAM_DURATION_SECONDS) - (session.remainingSeconds || 0),
  );

  const subjectOrderList: readonly string[] = SUBJECT_ORDER;

  const subjectBreakdown: SubjectBreakdown[] = Object.values(subjectStats)
    .sort((a, b) => {
      const ia = subjectOrderList.indexOf(a.subject);
      const ib = subjectOrderList.indexOf(b.subject);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    })
    .map((s) => ({
      ...s,
      accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
    }));

  return {
    submittedAt: new Date().toISOString(),
    participantName: session.participantName,
    participantNumber: session.participantNumber,
    totalQuestions: total,
    correct,
    wrong,
    empty,
    score,
    passingGrade: PASSING_GRADE,
    passed: score >= PASSING_GRADE,
    durationSeconds,
    subjectBreakdown,
    details,
  };
}
