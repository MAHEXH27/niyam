import React, { useState } from 'react';
import { assetUrl } from '../utils/assetUrl';
import { StatusBar } from '../components/StatusBar';

export function ScanScreen({ onOpenFine, onBack }) {
  const [challanNo, setChallanNo] = useState('');
  const [flashOn, setFlashOn] = useState(false);

  return (
    <div className="relative flex-1 flex flex-col items-center overflow-hidden bg-white">
      {/* Background Blue Glow */}
      <div
        className="absolute left-[-42px] top-[-10px] w-[480px] h-[510px] pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <img
          src={assetUrl('figma/bae88ec7cba335cd.svg')}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Top Status Bar */}
      <div className="w-full">
        <StatusBar />
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pt-[14px] px-[25px] w-full">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="bg-[#f2f5fd] border border-[#bdc6d8] flex h-[45.6px] w-[45.4px] items-center justify-center rounded-full cursor-pointer active:scale-95 transition"
        >
          <span className="font-['Inter'] text-[20px] text-[#475569] leading-none">←</span>
        </button>
        <p className="font-['Lato'] font-bold text-[18px] text-white">Scan Challan</p>
        <button
          aria-label="More options"
          className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer active:scale-95 transition"
        >
          <img src={assetUrl('figma/7880186789b29657.svg')} alt="" className="w-full h-full" />
        </button>
      </div>

      {/* Scanner Content */}
      <div className="relative z-10 flex flex-col gap-[14px] items-center pt-[42px] px-[34px] w-full">
        <p className="font-['Lato'] font-bold text-[20px] text-white text-center">
          Scanning..
        </p>

        {/* QR Viewfinder matching Figma exactly */}
        <button
          onClick={onOpenFine}
          aria-label="Open scanned challan"
          className="relative h-[335px] w-[334px] cursor-pointer active:scale-[0.99] transition"
        >
          <img
            src={assetUrl('figma/4d03c263a5bcaab8.png')}
            alt="QR Challan Preview"
            className="absolute left-[33px] top-[24px] w-[275px] h-[290px] object-cover"
          />
          {/* Blue scan glow overlay */}
          <div className="absolute bg-gradient-to-b from-[#228cff82] to-white/95 h-[165px] left-[17px] top-[162px] w-[305px]" />
          {/* Scan line */}
          <img
            src={assetUrl('figma/0ca84bfe0f18605c.svg')}
            alt=""
            className="absolute inset-x-0 top-[158px] w-full"
          />
          {/* Blue Corner Brackets */}
          <img
            src={assetUrl('figma/dbd28f95c2093559.svg')}
            alt=""
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />
        </button>

        {/* Manual Challan Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onOpenFine();
          }}
          className="bg-[#f8fafc] border border-[#e2e8f0] flex gap-[14px] h-[50px] items-center pl-[22px] pr-[18px] rounded-[999px] w-[321px]"
        >
          <img
            src={assetUrl('figma/ff8cd28a01955337.svg')}
            alt=""
            className="w-[16px] h-[12px] shrink-0"
          />
          <input
            value={challanNo}
            onChange={(e) => setChallanNo(e.target.value)}
            placeholder="Type Challan Number manually"
            className="flex-1 bg-transparent outline-none font-['Lato'] font-bold text-[13px] text-[#0f172a] placeholder:text-[#64748b]"
          />
        </form>
      </div>

      {/* Flashlight Button */}
      <button
        onClick={() => setFlashOn((v) => !v)}
        aria-label="Toggle flashlight"
        className={`relative z-10 mt-[24px] h-[45.6px] w-[45.4px] rounded-full transition cursor-pointer ${
          flashOn ? 'ring-4 ring-[#228cff]/40' : ''
        }`}
      >
        <img src={assetUrl('figma/37d68819a3187d7a.svg')} alt="" className="w-full h-full" />
      </button>
    </div>
  );
}
