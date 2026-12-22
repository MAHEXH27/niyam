import React from 'react';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';

export function PhoneHeader({ title, subtitle, onBack, rightSlot }) {
  return (
    <header className="flex items-center justify-between gap-2 px-4 pt-1 pb-3 shrink-0 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="flex items-center gap-2.5 min-w-0">
        {onBack ? (
          <button
            onClick={onBack}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 transition flex items-center justify-center text-[#0F172A] shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-2" />
        )}
        <div className="min-w-0">
          <h1 className="text-[17px] font-black text-[#0F172A] leading-tight truncate">{title}</h1>
          {subtitle && (
            <p className="text-[11px] font-medium text-[#64748B] truncate">{subtitle}</p>
          )}
        </div>
      </div>
      {rightSlot ? (
        rightSlot
      ) : (
        <button
          aria-label="More options"
          className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 transition flex items-center justify-center text-[#475569] shrink-0 cursor-pointer"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      )}
    </header>
  );
}
