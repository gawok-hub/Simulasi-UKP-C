import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flag,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import { ExamSession, OptionKey } from '../types/exam';
import { formatTime } from '../utils/examStorage';

interface ExamViewProps {
  session: ExamSession;
  onSelectAnswer: (option: OptionKey) => void;
  onGoToQuestion: (index: number) => void;
  onToggleFlag: () => void;
  onOpenNavModal: () => void;
  onOpenSubmitModal: () => void;
  onOpenSettingsModal: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const ExamView: React.FC<ExamViewProps> = ({
  session,
  onSelectAnswer,
  onGoToQuestion,
  onToggleFlag,
  onOpenNavModal,
  onOpenSubmitModal,
  onOpenSettingsModal,
}) => {
  const q = session.questions[session.currentIndex];
  const total = session.questions.length;
  const answeredCount = Object.keys(session.answers).length;
  const flaggedCount = Object.keys(session.flagged).length;
  const userAns = session.answers[q.id];
  const isFlagged = !!session.flagged[q.id];
  const showInstant = session.instantFeedback && !!userAns;
  const progressPercent = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  const isCriticalTime = session.remainingSeconds <= 300;
  const isWarningTime = session.remainingSeconds > 300 && session.remainingSeconds <= 900;

  const timerToneClass = isCriticalTime
    ? 'bg-red-50 text-red-800 border-red-300'
    : isWarningTime
      ? 'bg-amber-50 text-amber-900 border-amber-300'
      : 'bg-[#F8FAFC] text-[#0F2942] border-slate-200';

  const timerStatusText = isCriticalTime
    ? 'Waktu hampir habis (< 5 menit)'
    : isWarningTime
      ? 'Sisa waktu < 15 menit'
      : 'Sisa Waktu (180 Menit)';

  return (
    <>
      {/* Sub-Header Toolbar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <span>
              Peserta: <strong className="text-slate-900 font-bold">{session.participantName}</strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>
              No. Peserta: <strong className="text-slate-900 font-bold font-mono-tabular">{session.participantNumber}</strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>
              Mata Ujian: <strong className="text-slate-900 font-bold">{q.subject}</strong>
            </span>
            {session.instantFeedback && (
              <>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="font-semibold text-emerald-700">Mode Latihan Aktif</span>
              </>
            )}
            <button
              type="button"
              onClick={onOpenSettingsModal}
              className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 no-print"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Pengaturan</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenNavModal}
              className="px-3.5 py-2.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#1D4ED8] font-bold text-xs sm:text-sm transition inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 no-print"
              title="Buka Navigasi Soal (Pintasan: N)"
            >
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <span>Navigasi Soal</span>
              <span className="font-mono-tabular text-xs font-extrabold text-[#0F2942]">
                {answeredCount}/{total}
              </span>
              {flaggedCount > 0 && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700" title={`${flaggedCount} soal ragu-ragu`}>
                  <Flag className="w-3 h-3 fill-amber-500 text-amber-600" />
                  <span className="font-mono-tabular">{flaggedCount}</span>
                </span>
              )}
            </button>

            <div className={`flex items-center gap-3 px-4 py-2 rounded-xl border ${timerToneClass}`}>
              <Clock className="w-5 h-5 shrink-0 opacity-75" />
              <div className="leading-tight">
                <div className="text-xs sm:text-sm font-extrabold tracking-tight font-mono-tabular">
                  SISA WAKTU: {formatTime(session.remainingSeconds)}
                </div>
                <div className="text-[11px] font-medium opacity-80">
                  {timerStatusText}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1">
        <section className="bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_2px_12px_rgba(15,23,42,0.05)] flex flex-col justify-between min-h-[520px] overflow-hidden">
          <div>
            {/* Question Header */}
            <div className="px-5 sm:px-8 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="font-display font-extrabold uppercase tracking-wide text-[#0F2942]">
                  Soal No. {session.currentIndex + 1} dari {total}
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-600 font-semibold">
                  Mata Ujian: {q.subject}
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenSubmitModal}
                className="px-3.5 py-2 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white font-bold text-xs transition whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 no-print"
              >
                Selesai Ujian / Submit
              </button>
            </div>

            {/* Answer Progress Bar */}
            <div className="w-full h-1.5 bg-slate-100" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="h-full bg-[#2563EB] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question Body & Options */}
            <div className="p-5 sm:p-8 space-y-6">
              <div className="text-slate-800 text-[15px] sm:text-[17px] leading-[1.68] font-medium">
                {q.question}
              </div>

              <div className="space-y-3" role="radiogroup" aria-label={`Pilihan jawaban soal nomor ${session.currentIndex + 1}`}>
                {OPTION_KEYS.map((opt) => {
                  const isSelected = userAns === opt;
                  const isCorrectOpt = q.correct_option === opt;

                  let cardClass = 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/80';
                  let radioOuter = 'border-slate-400 bg-white';
                  let radioInner: React.ReactNode = null;

                  if (showInstant) {
                    if (isCorrectOpt) {
                      cardClass = 'border-emerald-500 bg-emerald-50/75';
                      radioOuter = 'border-emerald-600 bg-white';
                      radioInner = <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />;
                    } else if (isSelected && !isCorrectOpt) {
                      cardClass = 'border-red-500 bg-red-50/75';
                      radioOuter = 'border-red-600 bg-white';
                      radioInner = <span className="w-2.5 h-2.5 rounded-full bg-red-600" />;
                    }
                  } else if (isSelected) {
                    cardClass = 'border-[#3B82F6] bg-[#EFF6FF] shadow-[inset_0_0_0_1px_rgba(59,130,246,0.15)]';
                    radioOuter = 'border-[#2563EB] bg-white';
                    radioInner = <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />;
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectAnswer(opt)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border transition duration-150 flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${cardClass}`}
                    >
                      <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${radioOuter}`}>
                        {radioInner}
                      </span>
                      <span className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                        <strong className="font-bold mr-1.5">{opt}.</strong>
                        {q.options[opt]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {showInstant && (
                <div
                  className={`p-4 rounded-xl border ${
                    userAns === q.correct_option
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div
                    className={`font-bold text-sm mb-1 ${
                      userAns === q.correct_option ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {userAns === q.correct_option
                      ? 'Jawaban Anda Benar'
                      : `Jawaban Kurang Tepat · Kunci Jawaban: ${q.correct_option}`}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          </div>

          {/* Question Footer Controls */}
          <div className="px-5 sm:px-8 py-4 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onGoToQuestion(session.currentIndex - 1)}
              disabled={session.currentIndex === 0}
              className="px-4 py-2.5 rounded-lg bg-[#64748B] hover:bg-slate-600 text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenNavModal}
                className="px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <List className="w-4 h-4" />
                <span>Daftar Soal</span>
              </button>

              <button
                type="button"
                onClick={onToggleFlag}
                aria-pressed={isFlagged}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold border transition inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isFlagged
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-[#FEFCE8] border-amber-300 text-amber-800 hover:bg-amber-100'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center ${
                    isFlagged ? 'bg-amber-500 border-amber-600 text-white' : 'bg-white border-amber-400'
                  }`}
                >
                  {isFlagged && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span>Ragu-Ragu</span>
              </button>

              {session.currentIndex < total - 1 ? (
                <button
                  type="button"
                  onClick={() => onGoToQuestion(session.currentIndex + 1)}
                  className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-sm transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Selanjutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSubmitModal}
                  className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  <Check className="w-4 h-4" />
                  <span>Selesai &amp; Submit</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Subtle Keyboard Shortcuts Hint */}
        <p className="mt-4 text-center text-xs text-slate-400 no-print">
          Pintasan keyboard: A–D pilih jawaban · Panah Kiri/Kanan pindah soal · R tandai ragu-ragu · N buka navigasi soal
        </p>
      </main>
    </>
  );
};
