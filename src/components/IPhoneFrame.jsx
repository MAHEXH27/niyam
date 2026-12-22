import React from 'react';

export function IPhoneFrame({ children }) {
  return (
    <div className="iphone-shell relative shrink-0 sm:p-[11px] sm:rounded-[56px]">
      {/* Side hardware buttons — Black Titanium (desktop only) */}
      <div
        className="hidden sm:block absolute left-[-3px] top-[148px] w-[3px] h-[30px] rounded-l-[2px] bg-gradient-to-b from-[#4a4f59] via-[#1c1f26] to-[#343841] shadow-sm"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute left-[-3px] top-[202px] w-[3px] h-[54px] rounded-l-[2px] bg-gradient-to-b from-[#4a4f59] via-[#1c1f26] to-[#343841] shadow-sm"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute left-[-3px] top-[268px] w-[3px] h-[54px] rounded-l-[2px] bg-gradient-to-b from-[#4a4f59] via-[#1c1f26] to-[#343841] shadow-sm"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute right-[-3px] top-[224px] w-[3px] h-[82px] rounded-r-[2px] bg-gradient-to-b from-[#4a4f59] via-[#1c1f26] to-[#343841] shadow-sm"
        aria-hidden="true"
      />

      {/* Inner ultra-thin glass bezel */}
      <div className="sm:p-[3px] sm:rounded-[48px] sm:bg-[#050608] sm:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
        <main className="phone-frame relative overflow-hidden flex flex-col bg-[#fafbfd]">
          {/* Dynamic Island (desktop only) */}
          <div
            className="hidden sm:flex items-center justify-end pr-[10px] absolute top-[11px] left-1/2 -translate-x-1/2 w-[112px] h-[31px] rounded-full bg-[#090b0f] z-50 pointer-events-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
            aria-hidden="true"
          >
            <div className="w-[11px] h-[11px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#2b3a67_0%,#0f1422_55%,#05070b_100%)] ring-1 ring-white/10" />
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
