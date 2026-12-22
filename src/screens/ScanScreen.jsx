import React, { useState } from 'react';
import { QrCode, ShieldCheck, CheckCircle2, FileText } from 'lucide-react';
import { DEMO_USER } from '../data/niyamData';

export function ScanScreen({ onOpenDocs, onOpenFine }) {
  const [scanned, setScanned] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto phone-scroll bg-[#0F172A] text-white px-5 py-4 flex flex-col justify-between">
      <div className="space-y-1 text-center">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#60A5FA]">
          Quick Roadside Check
        </p>
        <h1 className="text-[22px] font-black">Scan Challan or Parking QR</h1>
        <p className="text-[12.5px] text-slate-300">
          Align a PMC parking QR, traffic notice, or BIS helmet tag inside the frame.
        </p>
      </div>

      {/* Simulated Scanner Frame */}
      <div className="my-6 flex flex-col items-center">
        <div className="relative w-60 h-60 rounded-[32px] bg-slate-800/80 border-2 border-dashed border-[#60A5FA]/70 flex items-center justify-center overflow-hidden">
          <div className="absolute top-3 left-3 w-7 h-7 border-t-4 border-l-4 border-[#60A5FA] rounded-tl-xl" />
          <div className="absolute top-3 right-3 w-7 h-7 border-t-4 border-r-4 border-[#60A5FA] rounded-tr-xl" />
          <div className="absolute bottom-3 left-3 w-7 h-7 border-b-4 border-l-4 border-[#60A5FA] rounded-bl-xl" />
          <div className="absolute bottom-3 right-3 w-7 h-7 border-b-4 border-r-4 border-[#60A5FA] rounded-br-xl" />

          {scanned ? (
            <div className="text-center px-4 space-y-2">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#4ADE80]" />
              <p className="text-[14px] font-black text-white">Verified Helmet Tag</p>
              <p className="text-[11px] text-slate-300">BIS IS 4151:2015 • Authentic</p>
            </div>
          ) : (
            <div className="text-center space-y-2 text-slate-300">
              <QrCode className="w-16 h-16 mx-auto text-[#93C5FD]" strokeWidth={1.5} />
              <p className="text-[11.5px] font-semibold">Camera preview simulated in web demo</p>
            </div>
          )}
        </div>

        <button
          onClick={() => setScanned((v) => !v)}
          className="mt-5 px-6 py-2.5 rounded-full bg-[#1677FF] hover:bg-[#0B57D0] text-white font-bold text-[13.5px] transition cursor-pointer"
        >
          {scanned ? 'Scan Another Tag' : 'Simulate Helmet QR Scan'}
        </button>
      </div>

      <div className="space-y-2.5">
        <button
          onClick={onOpenDocs}
          className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center gap-3 text-left transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#1677FF] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[13.5px] font-bold">Show Officer Digital Pack</p>
            <p className="text-[11px] text-slate-300">RC, DL, Insurance & PUC for {DEMO_USER.plate}</p>
          </div>
        </button>

        <button
          onClick={onOpenFine}
          className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center gap-3 text-left transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#16A34A] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[13.5px] font-bold">Check e-Challan Waiver Eligibility</p>
            <p className="text-[11px] text-slate-300">Acko Safe-Rider Shield active</p>
          </div>
        </button>
      </div>
    </div>
  );
}
