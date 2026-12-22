import React from 'react';
import { assetUrl } from '../utils/assetUrl';

export function StatusBar({ dark = false }) {
  return (
    <div
      className={`flex items-center justify-between pl-[25px] pr-[30px] pt-[19px] pb-[6px] shrink-0 select-none relative z-20 ${
        dark ? 'text-[#0F172A]' : 'text-white'
      }`}
      aria-hidden="true"
    >
      <span className="font-['Lato'] font-bold text-[15px] leading-none">11:22</span>
      <img
        alt=""
        src={assetUrl('figma/294055096f17c03b.svg')}
        className={`w-[56.694px] h-[11.392px] ${dark ? 'invert' : ''}`}
      />
    </div>
  );
}

export function HomeIndicator() {
  return (
    <div
      className="flex justify-center pt-[6px] pb-[8px] shrink-0 pointer-events-none relative z-20"
      aria-hidden="true"
    >
      <div className="w-[144.3px] h-[5.2px] rounded-[100px] bg-[#111827]" />
    </div>
  );
}
