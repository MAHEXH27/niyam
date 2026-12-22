import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import { HomeIndicator } from './StatusBar';

const TABS = [
  {
    id: 'home',
    label: 'Home',
    activeIcon: 'figma/25fb5c23372e60a2.svg',
    idleIcon: 'figma/a336a3d9d662bf0b.svg',
    iconClass: 'w-[18px] h-[20px]',
  },
  {
    id: 'scan',
    label: 'Scan',
    activeIcon: 'figma/eaa411c3c842c452.svg',
    idleIcon: 'figma/bb39da69cf3da579.svg',
    iconClass: 'w-[22px] h-[20px]',
  },
  {
    id: 'stats',
    label: 'Statistics',
    activeIcon: 'figma/12264dd63a3f4c45.svg',
    idleIcon: 'figma/bb74bda4a7b4e811.svg',
    iconClass: 'w-[14px] h-[20px]',
  },
  {
    id: 'profile',
    label: 'Profile',
    activeIcon: 'figma/1229d3bcd9784a4e.svg',
    idleIcon: 'figma/4c1649c14df15083.svg',
    iconClass: 'w-[16px] h-[18px]',
  },
];

export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <div className="absolute bottom-0 inset-x-0 flex flex-col items-center pointer-events-none z-30">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center justify-between gap-[4px] bg-[#cdd2d8]/90 backdrop-blur-md h-[72px] w-[319px] px-[10px] rounded-[94px] shadow-[0_8px_24px_rgba(15,23,42,0.12)]"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              aria-label={tab.label}
              className={`transition-all duration-200 flex items-center justify-center cursor-pointer ${
                active
                  ? 'bg-[#007aff] h-[54px] px-[18px] gap-[9px] rounded-[39px] text-white shrink-0'
                  : 'bg-white size-[51px] rounded-full hover:bg-slate-50 shrink-0'
              }`}
            >
              <img
                src={assetUrl(active ? tab.activeIcon : tab.idleIcon)}
                alt=""
                className={`${tab.iconClass} object-contain shrink-0`}
              />
              {active && (
                <span className="font-['Lato'] font-bold text-[15px] leading-none text-white whitespace-nowrap">
                  {tab.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
      <HomeIndicator />
    </div>
  );
}
