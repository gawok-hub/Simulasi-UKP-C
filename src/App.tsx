import { useCallback, useEffect, useRef, useState } from 'react';
import { EXAM_DURATION_SECONDS } from './data/questions';
import { Header } from './components/Header';
import { ExamView } from './components/ExamView';
import { ResultView } from './components/ResultView';
import {
  HistoryModal,
  NavigationModal,
  SettingsModal,
  SubmitConfirmModal,
} from './components/Modals';
import { ToastContainer } from './components/ToastContainer';
import {
  ExamResult,
  ExamSession,
  HistoryEntry,
  OptionKey,
  Question,
  ReviewFilter,
  ToastItem,
  ToastType,
} from './types/exam';
import {
  clearHistoryStorage,
  clearSavedSession,
  cloneQuestions,
  evaluateExamSession,
  getHistory,
  getSavedSession,
  loadBankQuestions,
  loadParticipant,
  saveActiveSession,
  saveParticipant,
  saveToHistory,
  shuffleArray,
} from './utils/examStorage';

type ActiveModal = 'none' | 'nav' | 'submit' | 'settings' | 'history';

function createInitialSession(
  bank: Question[],
  participantName: string,
  participantNumber: string,
  instantFeedback: boolean,
  shuffleQuestions: boolean,
): ExamSession {
  const cloned = cloneQuestions(bank);
  const ordered = shuffleQuestions ? shuffleArray(cloned) : cloned;
  return {
    startedAt: new Date().toISOString(),
    participantName,
    participantNumber,
    instantFeedback,
    totalSeconds: EXAM_DURATION_SECONDS,
    remainingSeconds: EXAM_DURATION_SECONDS,
    currentIndex: 0,
    questions: ordered,
    answers: {},
    flagged: {},
  };
}

export default function App() {
  const initialBank = loadBankQuestions();
  const initialParticipant = loadParticipant();
  const restoredSession = getSavedSession();

  const [bankQuestions] = useState<Question[]>(initialBank.questions);
  const [participantName, setParticipantName] = useState<string>(initialParticipant.name);
  const [participantNumber, setParticipantNumber] = useState<string>(initialParticipant.number);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(
    restoredSession ? restoredSession.instantFeedback : false,
  );
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(false);

  const [view, setView] = useState<'exam' | 'result'>('exam');
  const [session, setSession] = useState<ExamSession>(() => {
    if (restoredSession) return restoredSession;
    const fresh = createInitialSession(
      initialBank.questions,
      initialParticipant.name,
      initialParticipant.number,
      false,
      false,
    );
    saveActiveSession(fresh);
    return fresh;
  });

  const [lastResult, setLastResult] = useState<ExamResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>(() => getHistory());
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [reviewSubject, setReviewSubject] = useState<string>('ALL');
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toastCounterRef = useRef(0);
  const sessionRef = useRef<ExamSession>(session);
  sessionRef.current = session;

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    toastCounterRef.current += 1;
    const id = toastCounterRef.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const finalizeExam = useCallback(
    (isAuto = false) => {
      const currentSession = sessionRef.current;
      if (!currentSession) return;

      setActiveModal('none');
      const result = evaluateExamSession(currentSession);
      const updatedHistory = saveToHistory(result);
      clearSavedSession();

      setLastResult(result);
      setHistory(updatedHistory);
      setView('result');
      setReviewFilter('all');
      setReviewSubject('ALL');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (isAuto) {
        showToast('Waktu ujian 180 menit habis! Jawaban otomatis dinilai.', 'warning');
      } else {
        showToast('Ujian selesai! Berikut hasil skor dan pembahasan lengkap Anda.', 'success');
      }
    },
    [showToast],
  );

  // Countdown timer effect while in active exam view
  useEffect(() => {
    if (view !== 'exam') return;

    const timer = window.setInterval(() => {
      setSession((prev) => {
        if (prev.remainingSeconds <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => finalizeExam(true), 0);
          return { ...prev, remainingSeconds: 0 };
        }
        const nextSeconds = prev.remainingSeconds - 1;
        const nextSession = { ...prev, remainingSeconds: nextSeconds };
        if (nextSeconds % 5 === 0) {
          saveActiveSession(nextSession);
        }
        return nextSession;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [view, finalizeExam]);

  const startNewSession = useCallback(
    (
      overrideBank?: Question[],
      overrideInstant?: boolean,
      overrideShuffle?: boolean,
      silent = false,
    ) => {
      const bank = overrideBank ?? bankQuestions;
      const instant = overrideInstant ?? instantFeedback;
      const shuffle = overrideShuffle ?? shuffleQuestions;

      const fresh = createInitialSession(
        bank,
        participantName,
        participantNumber,
        instant,
        shuffle,
      );
      setSession(fresh);
      saveActiveSession(fresh);
      setView('exam');
      setReviewFilter('all');
      setReviewSubject('ALL');
      setActiveModal('none');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (!silent) {
        showToast('Sesi simulasi CBT baru dimulai (180 menit).', 'info');
      }
    },
    [bankQuestions, instantFeedback, participantName, participantNumber, shuffleQuestions, showToast],
  );

  const handleSelectAnswer = useCallback((opt: OptionKey) => {
    setSession((prev) => {
      const q = prev.questions[prev.currentIndex];
      const next: ExamSession = {
        ...prev,
        answers: {
          ...prev.answers,
          [q.id]: opt,
        },
      };
      saveActiveSession(next);
      return next;
    });
  }, []);

  const handleGoToQuestion = useCallback((idx: number) => {
    setSession((prev) => {
      const maxIdx = prev.questions.length - 1;
      if (idx < 0 || idx > maxIdx) return prev;
      const next: ExamSession = { ...prev, currentIndex: idx };
      saveActiveSession(next);
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleFlag = useCallback(() => {
    setSession((prev) => {
      const q = prev.questions[prev.currentIndex];
      const nextFlagged = { ...prev.flagged };
      if (nextFlagged[q.id]) {
        delete nextFlagged[q.id];
      } else {
        nextFlagged[q.id] = true;
      }
      const next: ExamSession = { ...prev, flagged: nextFlagged };
      saveActiveSession(next);
      return next;
    });
  }, []);

  // Keyboard shortcuts during exam
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (view !== 'exam' || activeModal !== 'none') return;
      const target = e.target as HTMLElement | null;
      const tag = (target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight') {
        handleGoToQuestion(sessionRef.current.currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        handleGoToQuestion(sessionRef.current.currentIndex - 1);
      } else if (['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
        handleSelectAnswer(e.key.toUpperCase() as OptionKey);
      } else if (e.key.toLowerCase() === 'r') {
        handleToggleFlag();
      } else if (e.key.toLowerCase() === 'n') {
        setActiveModal('nav');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, activeModal, handleGoToQuestion, handleSelectAnswer, handleToggleFlag]);

  const handleSaveSettings = (params: {
    name: string;
    number: string;
    instantFeedback: boolean;
    shuffleQuestions: boolean;
  }) => {
    setParticipantName(params.name);
    setParticipantNumber(params.number);
    setInstantFeedback(params.instantFeedback);
    setShuffleQuestions(params.shuffleQuestions);
    saveParticipant(params.name, params.number);

    setSession((prev) => {
      const next: ExamSession = {
        ...prev,
        participantName: params.name,
        participantNumber: params.number,
        instantFeedback: params.instantFeedback,
      };
      saveActiveSession(next);
      return next;
    });

    setActiveModal('none');
    showToast('Pengaturan peserta berhasil diperbarui.', 'success');
  };

  const handleClearHistory = () => {
    clearHistoryStorage();
    setHistory([]);
    showToast('Riwayat simulasi berhasil dibersihkan.', 'info');
  };

  const totalQuestions = view === 'exam' ? session.questions.length : bankQuestions.length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header totalQuestions={totalQuestions} customLogo={null} />

      {view === 'exam' ? (
        <ExamView
          session={session}
          onSelectAnswer={handleSelectAnswer}
          onGoToQuestion={handleGoToQuestion}
          onToggleFlag={handleToggleFlag}
          onOpenNavModal={() => setActiveModal('nav')}
          onOpenSubmitModal={() => setActiveModal('submit')}
          onOpenSettingsModal={() => setActiveModal('settings')}
        />
      ) : (
        lastResult && (
          <ResultView
            result={lastResult}
            reviewFilter={reviewFilter}
            reviewSubject={reviewSubject}
            onSetReviewFilter={setReviewFilter}
            onSetReviewSubject={setReviewSubject}
            onStartNewSession={() => startNewSession()}
            onOpenHistory={() => setActiveModal('history')}
          />
        )
      )}

      {activeModal === 'nav' && (
        <NavigationModal
          session={session}
          onClose={() => setActiveModal('none')}
          onGoToQuestion={handleGoToQuestion}
          onOpenSubmitModal={() => setActiveModal('submit')}
        />
      )}

      {activeModal === 'submit' && (
        <SubmitConfirmModal
          session={session}
          onClose={() => setActiveModal('none')}
          onConfirmSubmit={() => finalizeExam(false)}
        />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          participantName={participantName}
          participantNumber={participantNumber}
          instantFeedback={instantFeedback}
          shuffleQuestions={shuffleQuestions}
          onClose={() => setActiveModal('none')}
          onSaveSettings={handleSaveSettings}
          onOpenHistory={() => setActiveModal('history')}
          onRestartSession={() => startNewSession()}
        />
      )}

      {activeModal === 'history' && (
        <HistoryModal
          history={history}
          onClose={() => setActiveModal('none')}
          onClearHistory={handleClearHistory}
        />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}
