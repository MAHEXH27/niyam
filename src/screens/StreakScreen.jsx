import React, { useState } from 'react';
import { Flame, Check, ChevronDown, Play, X } from 'lucide-react';
import { BlueScreenShell } from '../components/BlueScreenShell';
import { assetUrl } from '../utils/assetUrl';

const PERIODS = [
  { id: 'this-week', label: 'This Week', short: '10–16 Aug', sub: '10–16 Aug 2026 (14 rides)', compliance: '95%', trend: '↑ +4% vs last wk' },
  { id: 'last-week', label: 'Last Week', short: '3–9 Aug', sub: '3–9 Aug 2026 (12 rides)', compliance: '91%', trend: '↑ +2% vs prior' },
  { id: 'this-month', label: 'This Month', short: 'Aug 2026', sub: 'August 2026 (42 rides)', compliance: '94%', trend: '↑ +5% vs July' },
  { id: 'last-30', label: 'Last 30 Days', short: 'Last 30d', sub: 'Rolling safety window', compliance: '93%', trend: '↑ +3% rolling' },
  { id: 'all-time', label: 'All Time', short: 'All Time', sub: 'Since June 2026', compliance: '92%', trend: 'Top 8% Riders' },
];

function SafeRingGauge() {
  return (
    <div className="relative w-[112px] h-[112px] shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="6" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeDasharray="245 330" transform="rotate(-110 60 60)" />
        <circle cx="60" cy="60" r="41" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="6" />
        <circle cx="60" cy="60" r="41" fill="none" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" strokeDasharray="170 260" transform="rotate(-65 60 60)" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="5" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeDasharray="135 200" transform="rotate(-140 60 60)" />
      </svg>
      <div className="absolute w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center shadow-sm">
        <span className="font-['Lato'] font-bold text-[10px] text-[#1d6ae5] tracking-wider">
          SAFE
        </span>
      </div>
    </div>
  );
}

export function StreakScreen({ points, streakDays, onBack, onOpenQuizModule }) {
  const [tab, setTab] = useState('quiz'); // 'analytics' | 'quiz'
  const [periodId, setPeriodId] = useState('this-week');
  const [pendingPeriodId, setPendingPeriodId] = useState('this-week');
  const [filterOpen, setFilterOpen] = useState(false);

  const activePeriod = PERIODS.find((p) => p.id === periodId) || PERIODS[0];

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#fafbfd]">
      <BlueScreenShell
        title="Streak & Analytics"
        onBack={onBack}
        rightSlot={
          <div className="bg-[#f59e0b] text-white font-['Lato'] font-bold text-[11px] px-[11px] py-[6px] rounded-full shrink-0 shadow-sm whitespace-nowrap">
            ★ {points} pts
          </div>
        }
      >
        {/* Hero Safety Score Ring Card */}
        <div
          className="rounded-[24px] p-[18px] text-white flex items-center justify-between gap-2 shadow-[0_10px_24px_-4px_rgba(23,112,229,0.45)]"
          style={{
            background: 'linear-gradient(140deg, #389cff 0%, #1770e5 78%)',
          }}
        >
          <div className="font-['Lato'] space-y-[4px]">
            <p className="text-[10px] font-bold tracking-[0.06em] text-blue-100">
              MONTHLY SAFETY SCORE
            </p>
            <p className="font-display text-[52px] leading-none tracking-wide">
              {tab === 'analytics' ? activePeriod.compliance : '95%'}
            </p>
            <p className="text-[11px] text-blue-100">
              {tab === 'analytics'
                ? '17th August 2026 (Top 8% Riders)'
                : '17th August 2026'}
            </p>
          </div>
          <SafeRingGauge />
        </div>

        {/* Segmented Control */}
        <div className="bg-white rounded-[999px] p-[4px] border border-[#e2e8f0] shadow-[0_2px_8px_rgba(0,0,0,0.04)] grid grid-cols-2">
          <button
            onClick={() => setTab('analytics')}
            className={`h-[40px] rounded-[999px] font-['Lato'] font-bold text-[13px] transition cursor-pointer ${
              tab === 'analytics'
                ? 'bg-[#1770e5] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setTab('quiz')}
            className={`h-[40px] rounded-[999px] font-['Lato'] font-bold text-[13px] transition cursor-pointer ${
              tab === 'quiz'
                ? 'bg-[#1770e5] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0f172a]'
            }`}
          >
            Quiz Streak
          </button>
        </div>

        {tab === 'quiz' ? (
          <>
            {/* 12 Days Streak Hero Card (43:4853) */}
            <div className="bg-white rounded-[24px] p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[20px]">
              <div className="flex items-center gap-[16px]">
                <div className="relative w-[96px] h-[96px] shrink-0">
                  <img
                    src={assetUrl('figma/9803221af6b3961f.svg')}
                    alt=""
                    className="w-full h-full"
                  />
                  <img
                    src={assetUrl('figma/9ba98cd0b9a37871.svg')}
                    alt="Streak flame"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58px] h-[64px] object-contain"
                  />
                </div>
                <div className="font-['Lato'] space-y-[4px]">
                  <p className="text-[28px] font-semibold text-[#ffa002] leading-tight">
                    {streakDays} days streak
                  </p>
                  <p className="text-[12.5px] text-[#64748b]">You&apos;re doing great, Ananya!</p>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center font-['Lato']">
                {[
                  { d: 'M', done: true },
                  { d: 'T', done: true },
                  { d: 'W', done: true },
                  { d: 'T', done: true },
                  { d: 'F', num: '18' },
                  { d: 'S', num: '19' },
                  { d: 'S', num: '20' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-[6px]">
                    <div
                      className={`w-[34px] h-[34px] rounded-full flex items-center justify-center font-bold text-[12px] ${
                        item.done
                          ? 'bg-[#f59e0b] text-white'
                          : 'bg-transparent text-[#64748b]'
                      }`}
                    >
                      {item.done ? <Check className="w-4 h-4" strokeWidth={3} /> : item.num}
                    </div>
                    <span className="text-[11px] font-bold text-[#64748b]">{item.d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Up Statistics Card */}
            <div className="bg-white rounded-[24px] p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
              <p className="font-['Lato'] font-bold text-[14px] text-[#64748b]">Statistics</p>
              <div className="grid grid-cols-4 text-center font-['Lato'] gap-1">
                {[
                  [String(streakDays), 'Streak Days'],
                  ['42', 'Safe Rides'],
                  ['18', 'Quizzes'],
                  ['231', 'Minutes'],
                ].map(([val, label]) => (
                  <div key={label}>
                    <p className="text-[30px] font-bold text-[#1d6ae5] leading-none">{val}</p>
                    <p className="text-[10px] text-[#64748b] mt-[6px]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Lessons */}
            <div className="space-y-[10px]">
              <p className="font-['Lato'] font-bold text-[14px] text-[#64748b] px-[4px]">
                Recent Lessons
              </p>
              <button
                onClick={() => onOpenQuizModule('helmet-safety')}
                className="w-full bg-white rounded-[20px] p-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex items-center gap-[12px] text-left cursor-pointer hover:border-[#228cff] transition"
              >
                <div className="bg-[#e2e8f0] w-[72px] h-[48px] rounded-[10px] flex items-center justify-center shrink-0">
                  <img
                    src={assetUrl('figma/2a99c775d3d9c53e.svg')}
                    alt=""
                    className="w-[18px] h-[16px]"
                  />
                </div>
                <div className="flex-1 min-w-0 font-['Lato']">
                  <p className="font-bold text-[14px] text-[#0f172a] truncate">
                    Proper Chin Strap Lock
                  </p>
                  <p className="text-[10.5px] text-[#64748b]">Completed on Tuesday (+10 pts)</p>
                </div>
                <Play className="w-5 h-5 text-[#cbd5e1] fill-[#cbd5e1] shrink-0" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Analytics Tab with Period Filter trigger */}
            <div className="flex items-center justify-between px-[2px]">
              <p className="font-['Lato'] font-bold text-[15px] text-[#0f172a]">Weekly Overview</p>
              <button
                onClick={() => {
                  setPendingPeriodId(periodId);
                  setFilterOpen(true);
                }}
                className="inline-flex items-center gap-[5px] bg-[#dbeafe] text-[#1d6ae5] font-['Lato'] font-bold text-[11.5px] px-[12px] py-[6px] rounded-full cursor-pointer"
              >
                <span>{activePeriod.short}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
              <div className="flex items-center justify-between">
                <p className="font-['Lato'] font-bold text-[14px] text-[#0f172a]">
                  Weekly Rule Compliance
                </p>
                <span className="bg-[#ecfdf5] text-[#059669] font-['Lato'] font-bold text-[10px] px-[10px] py-[3px] rounded-full">
                  {activePeriod.trend}
                </span>
              </div>
              <img
                src={assetUrl('figma/e313f066074647af.svg')}
                alt="Weekly compliance heatmap"
                className="w-full h-auto"
              />
              <div className="flex justify-between text-[11px] font-['Lato'] text-[#64748b] pt-[4px]">
                <span>{activePeriod.sub}</span>
                <span className="font-bold text-[#1d6ae5]">{activePeriod.compliance} Safe</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-[12px]">
              <div className="bg-white rounded-[20px] p-[14px] border border-[#e2e8f0] shadow-sm font-['Lato']">
                <p className="text-[10.5px] text-[#64748b]">Avg Speed</p>
                <p className="text-[20px] font-bold text-[#0f172a]">38 km/h</p>
                <p className="text-[10px] font-bold text-[#10b981]">Optimal zone</p>
              </div>
              <div className="bg-white rounded-[20px] p-[14px] border border-[#e2e8f0] shadow-sm font-['Lato']">
                <p className="text-[10.5px] text-[#64748b]">Hard Brakes</p>
                <p className="text-[20px] font-bold text-[#0f172a]">2 events</p>
                <p className="text-[10px] font-bold text-[#10b981]">Down from 5</p>
              </div>
            </div>
          </>
        )}
      </BlueScreenShell>

      {/* Select Time Period Bottom Sheet (55:2203) */}
      {filterOpen && (
        <div
          className="absolute inset-0 bg-[#0f172a]/50 backdrop-blur-[2px] z-40 flex items-end"
          onClick={() => setFilterOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-[28px] px-[18px] pt-[10px] pb-[20px] space-y-[12px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-[42px] h-[4px] rounded-full bg-[#cbd5e1] mx-auto" />
            <div className="flex items-center justify-between pt-[2px]">
              <h2 className="font-['Lato'] font-bold text-[19px] text-[#0f172a]">
                Select Time Period
              </h2>
              <button
                onClick={() => setPendingPeriodId('this-week')}
                className="font-['Lato'] font-bold text-[12.5px] text-[#228cff] cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="space-y-[8px]">
              {PERIODS.map((p) => {
                const active = pendingPeriodId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setPendingPeriodId(p.id)}
                    className={`w-full px-[14px] py-[12px] rounded-[16px] flex items-center justify-between text-left transition cursor-pointer ${
                      active
                        ? 'bg-[#eff6ff] border-2 border-[#228cff]'
                        : 'bg-[#f8fafc] border border-[#e2e8f0]'
                    }`}
                  >
                    <div className="font-['Lato']">
                      <p className={`font-bold text-[13.5px] ${active ? 'text-[#1e3a8a]' : 'text-[#0f172a]'}`}>
                        {p.label}
                      </p>
                      <p className="text-[11px] text-[#64748b]">{p.sub}</p>
                    </div>
                    <div
                      className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[#228cff] text-white'
                          : 'border-2 border-[#cbd5e1] bg-white'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setPeriodId(pendingPeriodId);
                setFilterOpen(false);
              }}
              className="w-full h-[48px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14px] cursor-pointer transition"
            >
              Apply Filter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
