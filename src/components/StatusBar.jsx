import React from 'react';
import { Signal, Wifi, Battery } from 'lucide-react';

export function StatusBar({ dark = false }) {
  const color = dark ? 'text-white' : 'text-[#0F172A]';
  return (
    <div
      className={`flex items-center justify-between px-6 pt-3 pb-2 shrink-0 select-none ${color}`}
      aria-hidden="true"
    >
      <span className="font-inter text-[13px] font-semibold tracking-tight">9:41</span>
      <div className="hidden sm:block w-[92px] h-[26px] rounded-full bg-[#0F172A]" />
      <div className="flex items-center gap-1.5">
        <Signal className="w-3.5 h-3.5" strokeWidth={2.2} />
        <Wifi className="w-3.5 h-3.5" strokeWidth={2.2} />
        <Battery className="w-4 h-4" strokeWidth={2.2} />
      </div>
    </div>
  );
}

export function HomeIndicator({ light = false }) {
  return (
    <div className="flex justify-center py-2 shrink-0 pointer-events-none" aria-hidden="true">
      <div
        className={`w-[128px] h-[5px] rounded-full ${
          light ? 'bg-white/60' : 'bg-[#0F172A]/20'
        }`}
      />
    </div>
  );
}
