import React, { useEffect, useState } from 'react';
import { X, RotateCcw, History, Trash2 } from 'lucide-react';
import { ExamSession, HistoryEntry } from '../types/exam';
import { formatTime } from '../utils/examStorage';

interface ModalBackdropProps {
  onClose: () => void;
  children: React.ReactNode;
}

const ModalBackdrop: React.FC<ModalBackdropProps> = ({ onClose, children }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 no-print"
      role="dialog"
      aria-modal="true"
    >
      {children}
    </div>
  );
};

interface NavigationModalProps {
  session: ExamSession;
  onClose: () => void;
  onGoToQuestion: (index: number) => void;
  onOpenSubmitModal: () => void;
}

export const NavigationModal: React.FC<NavigationModalProps> = ({
  session,
  onClose,
  onGoToQuestion,
  onOpenSubmitModal,
}) => {
  const total = session.questions.length;
  const answered = Object.keys(session.answers).length;
  const flagged = Object.keys(session.flagged).length;
  const empty = total - answered;

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        <div className="bg-[#0F2942] px-5 sm:px-6 py-4 text-white flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold tracking-wide">
              Navigasi Soal ({total} Soal)
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Klik nomor soal untuk langsung berpindah ke soal yang dituju.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition shrink-0"
            aria-label="Tutup navigasi soal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#16A34A]" />
              Terjawab: <strong className="font-mono-tabular">{answered}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
              Belum Dijawab: <strong className="font-mono-tabular">{empty}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-700">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B]" />
              Ragu-Ragu: <strong className="font-mono-tabular">{flagged}</strong>
            </span>
          </div>
          <span className="text-slate-500">
            Aktif: <strong className="text-[#2563EB] font-mono-tabular">No. {session.currentIndex + 1}</strong>
          </span>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto custom-scroll">
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {session.questions.map((q, idx) => {
              const isCurrent = idx === session.currentIndex;
              const isAnswered = !!session.answers[q.id];
              const isFlagged = !!session.flagged[q.id];

              let cls = '';
              if (isFlagged) {
                cls = 'bg-[#F59E0B] text-slate-900 border-[#F59E0B] font-bold hover:bg-amber-500';
              } else if (isAnswered) {
                cls = 'bg-[#16A34A] text-white border-[#16A34A] font-bold hover:bg-emerald-700';
              } else {
                cls = 'bg-white text-slate-700 border-slate-200 font-medium hover:bg-slate-50 hover:border-slate-300';
              }

              if (isCurrent) {
                if (!isAnswered && !isFlagged) {
                  cls = 'bg-white text-[#2563EB] border-2 border-[#2563EB] font-extrabold';
                } else {
                  cls += ' ring-2 ring-[#2563EB] ring-offset-1';
                }
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToQuestion(idx);
                  }}
                  title={`Soal No. ${idx + 1} (${q.subject})`}
                  className={`h-10 w-full rounded-lg border text-xs sm:text-sm flex items-center justify-center transition font-mono-tabular ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm transition"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={onOpenSubmitModal}
            className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white font-bold text-sm transition"
          >
            Selesai Ujian / Submit
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

interface SubmitConfirmModalProps {
  session: ExamSession;
  onClose: () => void;
  onConfirmSubmit: () => void;
}

export const SubmitConfirmModal: React.FC<SubmitConfirmModalProps> = ({
  session,
  onClose,
  onConfirmSubmit,
}) => {
  const total = session.questions.length;
  const answered = Object.keys(session.answers).length;
  const flagged = Object.keys(session.flagged).length;
  const empty = total - answered;

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
        <div className="bg-[#0F2942] px-6 py-4 text-white">
          <h3 className="font-display text-lg font-bold">Konfirmasi Selesai Ujian</h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Pastikan seluruh jawaban Anda telah diperiksa sebelum submit.
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-xl font-extrabold text-emerald-700 font-mono-tabular">{answered}</div>
              <div className="text-[11px] font-semibold text-emerald-700">Terjawab</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xl font-extrabold text-slate-700 font-mono-tabular">{empty}</div>
              <div className="text-[11px] font-semibold text-slate-600">Belum Dijawab</div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-xl font-extrabold text-amber-700 font-mono-tabular">{flagged}</div>
              <div className="text-[11px] font-semibold text-amber-700">Ragu-Ragu</div>
            </div>
          </div>

          {empty > 0 || flagged > 0 ? (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
              Masih terdapat <strong>{empty} soal belum dijawab</strong> dan{' '}
              <strong>{flagged} soal ditandai ragu-ragu</strong>. Yakin ingin mengakhiri ujian sekarang?
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 leading-relaxed">
              Seluruh <strong>{total} soal</strong> telah dijawab. Klik tombol di bawah untuk melihat skor dan pembahasan lengkap.
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition"
            >
              Kembali ke Ujian
            </button>
            <button
              type="button"
              onClick={onConfirmSubmit}
              className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white font-bold text-sm transition"
            >
              Ya, Selesai &amp; Nilai
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};

interface SettingsModalProps {
  participantName: string;
  participantNumber: string;
  instantFeedback: boolean;
  shuffleQuestions: boolean;
  onClose: () => void;
  onSaveSettings: (params: {
    name: string;
    number: string;
    instantFeedback: boolean;
    shuffleQuestions: boolean;
  }) => void;
  onOpenHistory: () => void;
  onRestartSession: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  participantName,
  participantNumber,
  instantFeedback,
  shuffleQuestions,
  onClose,
  onSaveSettings,
  onOpenHistory,
  onRestartSession,
}) => {
  const [name, setName] = useState(participantName);
  const [number, setNumber] = useState(participantNumber);
  const [instant, setInstant] = useState(instantFeedback);
  const [shuffle, setShuffle] = useState(shuffleQuestions);

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
        <div className="bg-[#0F2942] px-6 py-4 text-white flex items-center justify-between">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold">Pengaturan Peserta &amp; Simulasi</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Ubah identitas peserta, mode latihan, atau acak urutan soal.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-white/10 text-slate-200 flex items-center justify-center transition"
            aria-label="Tutup pengaturan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto custom-scroll">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="settings-name" className="block text-xs font-bold text-slate-600 mb-1">
                Nama Peserta
              </label>
              <input
                id="settings-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="settings-number" className="block text-xs font-bold text-slate-600 mb-1">
                Nomor Peserta
              </label>
              <input
                id="settings-number"
                type="text"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={instant}
                onChange={(e) => setInstant(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm font-semibold text-slate-700 leading-snug">
                Mode Latihan{' '}
                <span className="font-normal text-slate-500">
                  (tampilkan kunci jawaban dan pembahasan langsung saat menjawab)
                </span>
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={shuffle}
                onChange={(e) => setShuffle(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-semibold text-slate-700 leading-snug">
                Acak Urutan Soal{' '}
                <span className="font-normal text-slate-500">(berlaku saat mulai ulang ujian)</span>
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenHistory}
                className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition inline-flex items-center gap-1.5"
              >
                <History className="w-3.5 h-3.5" />
                <span>Riwayat Skor</span>
              </button>
              <button
                type="button"
                onClick={onRestartSession}
                className="px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Ujian Baru</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                onSaveSettings({
                  name: name.trim() || 'Ahmad Fauzi',
                  number: number.trim() || 'UKP-C-2026-0412',
                  instantFeedback: instant,
                  shuffleQuestions: shuffle,
                })
              }
              className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition"
            >
              Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};

interface HistoryModalProps {
  history: HistoryEntry[];
  onClose: () => void;
  onClearHistory: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  history,
  onClose,
  onClearHistory,
}) => {
  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200">
        <div className="bg-[#0F2942] px-6 py-4 text-white flex items-center justify-between">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold">Riwayat Simulasi UKP Tingkat C</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Rekam jejak hasil tryout tersimpan otomatis di browser Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-white/10 text-slate-200 flex items-center justify-center transition"
            aria-label="Tutup riwayat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto custom-scroll">
          {history.length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-sm">
              Belum ada riwayat ujian tersimpan. Selesaikan simulasi untuk melihat riwayat skor Anda.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-xs">
                    <th className="py-2.5 pr-3 font-semibold">Tanggal</th>
                    <th className="py-2.5 pr-3 font-semibold">Peserta</th>
                    <th className="py-2.5 pr-3 text-center font-semibold">Benar</th>
                    <th className="py-2.5 pr-3 text-center font-semibold">Skor</th>
                    <th className="py-2.5 pr-3 text-center font-semibold">Durasi</th>
                    <th className="py-2.5 text-right font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((h, i) => (
                    <tr key={`${h.submittedAt}-${i}`}>
                      <td className="py-2.5 pr-3 text-slate-600 whitespace-nowrap font-mono-tabular text-xs">
                        {new Date(h.submittedAt).toLocaleString('id-ID', {
                          dateStyle: 'short',
                          timeStyle: 'short',
                        })}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold text-slate-800">{h.participantName}</td>
                      <td className="py-2.5 pr-3 text-center text-slate-700 font-mono-tabular">
                        {h.correct}/{h.totalQuestions}
                      </td>
                      <td className="py-2.5 pr-3 text-center font-extrabold text-[#0F2942] font-mono-tabular">
                        {h.score}
                      </td>
                      <td className="py-2.5 pr-3 text-center text-slate-600 font-mono-tabular">
                        {formatTime(h.durationSeconds)}
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`text-xs font-extrabold ${
                            h.passed ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {h.passed ? 'LULUS' : 'BELUM LULUS'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-2">
            {history.length > 0 ? (
              <button
                type="button"
                onClick={onClearHistory}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 transition inline-flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Riwayat</span>
              </button>
            ) : (
              <div />
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};
