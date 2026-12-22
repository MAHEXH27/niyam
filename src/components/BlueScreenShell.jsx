import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import { HomeIndicator, StatusBar } from './StatusBar';

export function BlueScreenShell({ title, onBack, rightSlot, children }) {
  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#fafbfd]">
      <div className="relative flex-1 overflow-y-auto phone-scroll pb-[20px]">
        {/* Signature Figma Blue Header Glow */}
        <div
          className="absolute left-[-178px] top-[-12px] w-[645px] h-[440px] pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <img
            src={assetUrl('figma/9c16146d713e1bb6.svg')}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <StatusBar />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between pt-[14px] px-[25px]">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="bg-[#f2f5fd] border border-[#bdc6d8] flex h-[45.6px] w-[45.4px] items-center justify-center rounded-full cursor-pointer active:scale-95 transition shrink-0"
          >
            <span className="font-['Inter'] text-[20px] text-[#475569] leading-none">←</span>
          </button>
          <p className="font-['Lato'] font-bold text-[18px] text-white text-center truncate px-2">
            {title}
          </p>
          {rightSlot ? (
            rightSlot
          ) : (
            <button
              aria-label="More options"
              className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer active:scale-95 transition shrink-0"
            >
              <img
                src={assetUrl('figma/7880186789b29657.svg')}
                alt=""
                className="w-full h-full"
              />
            </button>
          )}
        </div>

        <div className="relative z-10 px-[17px] pt-[16px] flex flex-col gap-[14px]">
          {children}
        </div>
      </div>

      <div className="bg-[#fafbfd] shrink-0">
        <HomeIndicator />
      </div>
    </div>
  );
}

export function IndiaFlag({ className = 'w-[34px] h-[22px]' }) {
  return (
    <div
      className={`${className} rounded-[3px] overflow-hidden border border-slate-200 flex flex-col shrink-0`}
      aria-hidden="true"
    >
      <div className="flex-1 bg-[#FF9933]" />
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="w-[4.5px] h-[4.5px] rounded-full border border-[#000080]" />
      </div>
      <div className="flex-1 bg-[#138808]" />
    </div>
  );
}
