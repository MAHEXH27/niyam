import React from 'react';
import { Home, QrCode, BarChart3, User } from 'lucide-react';
import { HomeIndicator } from './StatusBar';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'scan', label: 'Scan', icon: QrCode },
  { id: 'stats', label: 'Statistics', icon: BarChart3 },
  { id: 'profile', label: 'Profile', icon: User },
];

export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <div className="shrink-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80">
      <nav className="grid grid-cols-4 px-2 pt-2 pb-1" aria-label="Primary navigation">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition cursor-pointer ${
                active ? 'text-[#1677FF]' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <div
                className={`flex items-center justify-center w-10 h-7 rounded-full transition ${
                  active ? 'bg-[#EBF4FF]' : 'bg-transparent'
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.4 : 2} />
              </div>
              <span className={`text-[10.5px] leading-none ${active ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
      <HomeIndicator />
    </div>
  );
}
