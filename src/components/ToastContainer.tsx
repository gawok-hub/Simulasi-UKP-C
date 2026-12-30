import React from 'react';
import { ToastItem } from '../types/exam';

interface ToastContainerProps {
  toasts: ToastItem[];
}

const TOAST_STYLES: Record<ToastItem['type'], string> = {
  success: 'bg-emerald-700 text-white border-emerald-800',
  error: 'bg-red-700 text-white border-red-800',
  warning: 'bg-amber-600 text-white border-amber-700',
  info: 'bg-[#0F2942] text-white border-slate-800',
};

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none no-print">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`pointer-events-auto px-4 py-2.5 rounded-xl border shadow-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${TOAST_STYLES[toast.type]}`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};
