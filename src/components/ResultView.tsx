import React from 'react';
import { History, Printer, RotateCcw } from 'lucide-react';
import { ExamResult, OptionKey, ReviewFilter } from '../types/exam';
import { formatTime } from '../utils/examStorage';

interface ResultViewProps {
  result: ExamResult;
  reviewFilter: ReviewFilter;
  reviewSubject: string;
  onSetReviewFilter: (filter: ReviewFilter) => void;
  onSetReviewSubject: (subject: string) => void;
  onStartNewSession: () => void;
  onOpenHistory: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  reviewFilter,
  reviewSubject,
  onSetReviewFilter,
  onSetReviewSubject,
  onStartNewSession,
  onOpenHistory,
}) => {
  const subjects = ['ALL', ...result.subjectBreakdown.map((s) => s.subject)];
  const flaggedCount = result.details.filter((d) => d.isFlagged).length;

  const filteredDetails = result.details.filter((d) => {
    if (reviewSubject !== 'ALL' && d.subject !== reviewSubject) return false;
    if (reviewFilter === 'correct') return d.isCorrect;
    if (reviewFilter === 'wrong') return d.userAnswer !== null && !d.isCorrect;
    if (reviewFilter === 'empty') return d.userAnswer === null;
    if (reviewFilter === 'flagged') return d.isFlagged;
    return true;
  });

  const weakSubjects = result.subjectBreakdown.filter((s) => s.accuracy < result.passingGrade);

  const filterButtons: { id: ReviewFilter; label: string }[] = [
    { id: 'all', label: `Semua (${result.totalQuestions})` },
    { id: 'correct', label: `Benar (${result.correct})` },
    { id: 'wrong', label: `Salah (${result.wrong})` },
    { id: 'empty', label: `Kosong (${result.empty})` },
    ...(flaggedCount > 0 ? [{ id: 'flagged' as ReviewFilter, label: `Ragu-Ragu (${flaggedCount})` }] : []),
  ];

  return (
    <main className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F2942]">
            Hasil &amp; Pembahasan Simulasi UKP Tingkat C
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Peserta: <strong className="text-slate-800">{result.participantName}</strong> · No.{' '}
            <span className="font-mono-tabular">{result.participantNumber}</span> · Selesai pada{' '}
            {new Date(result.submittedAt).toLocaleString('id-ID')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>
          <button
            type="button"
            onClick={onOpenHistory}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <History className="w-4 h-4" />
            <span>Riwayat Skor</span>
          </button>
          <button
            type="button"
            onClick={onStartNewSession}
            className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mulai Simulasi Baru</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-slate-500">Skor Akhir</div>
            <div className="text-3xl sm:text-4xl font-black text-[#0F2942] mt-1 font-mono-tabular">
              {result.score}
            </div>
            <div className="text-xs text-slate-500 mt-1 font-mono-tabular">
              Passing Grade: {result.passingGrade}
            </div>
          </div>
          <div
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-wide border ${
              result.passed
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {result.passed ? 'LULUS' : 'BELUM LULUS'}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold text-slate-500">Jawaban Benar</div>
          <div className="text-3xl font-black text-emerald-600 mt-1 font-mono-tabular">
            {result.correct}{' '}
            <span className="text-base font-semibold text-slate-400">/ {result.totalQuestions}</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Akurasi keseluruhan <span className="font-mono-tabular font-semibold">{result.score}%</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold text-slate-500">Salah &amp; Kosong</div>
          <div className="text-3xl font-black text-red-600 mt-1 font-mono-tabular">
            {result.wrong}{' '}
            <span className="text-sm font-semibold text-slate-500">
              Salah · {result.empty} Kosong
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-1">Tinjau pembahasan lengkap di bawah</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-bold text-slate-500">Waktu Pengerjaan</div>
          <div className="text-3xl font-black text-[#0F2942] mt-1 font-mono-tabular">
            {formatTime(result.durationSeconds)}
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono-tabular">Dari batas waktu 03:00:00</div>
        </div>
      </div>

      {/* Per-Subject Accuracy Breakdown */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 print-break-avoid">
        <h3 className="font-display text-base font-extrabold text-[#0F2942] mb-4">
          Analisis Akurasi per Mata Ujian ({result.subjectBreakdown.length} Mata Ujian Tingkat C)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result.subjectBreakdown.map((s) => {
            const barColor =
              s.accuracy >= 75 ? 'bg-emerald-500' : s.accuracy >= 50 ? 'bg-amber-500' : 'bg-red-500';
            return (
              <div key={s.subject} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                  <span className="font-bold text-slate-800">{s.subject}</span>
                  <span className="font-bold text-slate-700 font-mono-tabular">
                    {s.correct}/{s.total} ({s.accuracy}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} rounded-full transition-all duration-300`}
                    style={{ width: `${s.accuracy}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {weakSubjects.length > 0 ? (
          <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">
            <strong>Rekomendasi Pendalaman:</strong> Fokuskan belajar pada materi{' '}
            <strong>{weakSubjects.map((w) => w.subject).join(', ')}</strong> (akurasi di bawah {result.passingGrade}%).
          </div>
        ) : (
          <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900">
            <strong>Sangat Baik!</strong> Seluruh mata ujian telah mencapai akurasi minimal {result.passingGrade}%. Pertahankan ketelitian Anda!
          </div>
        )}
      </section>

      {/* Detailed Question Review */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-4 no-print">
          <h3 className="font-display text-base font-extrabold text-[#0F2942]">
            Review &amp; Pembahasan Lengkap ({filteredDetails.length} Soal)
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {filterButtons.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onSetReviewFilter(f.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition whitespace-nowrap shrink-0 ${
                    reviewFilter === f.id
                      ? 'bg-white text-[#0F2942] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter Mata Ujian"
              value={reviewSubject}
              onChange={(e) => onSetReviewSubject(e.target.value)}
              className="px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s === 'ALL' ? 'Semua Mata Ujian' : s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredDetails.length === 0 ? (
            <div className="text-center py-8 text-sm text-slate-500">
              Tidak ada soal pada filter ini.
            </div>
          ) : (
            filteredDetails.map((d) => {
              const statusText = d.isCorrect
                ? 'BENAR'
                : d.userAnswer === null
                  ? 'TIDAK DIJAWAB'
                  : 'SALAH';
              const statusColor = d.isCorrect
                ? 'text-emerald-700'
                : d.userAnswer === null
                  ? 'text-slate-600'
                  : 'text-red-700';

              return (
                <article
                  key={d.id}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3 print-break-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-extrabold text-[#0F2942] font-mono-tabular">
                        Soal #{d.number}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-600 font-semibold">{d.subject}</span>
                      {d.isFlagged && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <span className="text-amber-700 font-semibold">Ditandai Ragu-Ragu</span>
                        </>
                      )}
                    </div>
                    <span className={`font-extrabold tracking-wide ${statusColor}`}>
                      {statusText}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                    {d.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    {OPTION_KEYS.map((opt) => {
                      const isKey = opt === d.correct_option;
                      const isUser = opt === d.userAnswer;
                      let cls = 'bg-white border-slate-200 text-slate-700';
                      if (isKey) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                      else if (isUser && !isKey) cls = 'bg-red-50 border-red-400 text-red-900 font-semibold';

                      return (
                        <div key={opt} className={`px-3 py-2.5 rounded-lg border ${cls}`}>
                          <strong>{opt}.</strong> {d.options[opt]}
                          {isKey && <span className="text-emerald-700 font-bold"> (Kunci)</span>}
                          {isUser && !isKey && <span className="text-red-700 font-bold"> (Jawaban Anda)</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-lg bg-blue-50/70 border border-blue-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="text-[#0F2942]">Pembahasan:</strong> {d.explanation}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
};
