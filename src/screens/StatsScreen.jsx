import React, { useState } from 'react';
import { Flame, ShieldCheck, Route, Clock, Award } from 'lucide-react';
import { DEMO_USER, WEEKLY_STATS } from '../data/niyamData';

export function StatsScreen({ streakDays, points }) {
  const [selectedDay, setSelectedDay] = useState(WEEKLY_STATS[WEEKLY_STATS.length - 1]);
  const totalKm = WEEKLY_STATS.reduce((s, d) => s + d.distance, 0).toFixed(1);
  const totalTrips = WEEKLY_STATS.reduce((s, d) => s + d.trips, 0);

  return (
    <div className="flex-1 overflow-y-auto phone-scroll bg-[#F5F8FC] px-4 pt-2 pb-6 space-y-4">
      <div>
        <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#1677FF]">
          Weekly Safety Overview
        </p>
        <h1 className="text-[22px] font-black text-[#0F172A]">Streaks & Statistics</h1>
      </div>

      {/* Hero Streak Card */}
      <div className="bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-[#C2410C] rounded-[26px] p-5 text-white shadow-md shadow-orange-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-amber-100">
              Active Safe Streak
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-display text-[44px] leading-none">{streakDays}</span>
              <span className="text-[16px] font-bold">Days</span>
            </div>
            <p className="text-[12px] text-amber-50 mt-1">
              Zero harsh braking or helmet alerts this week.
            </p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
            <Flame className="w-9 h-9 text-[#FEF08A]" />
          </div>
        </div>
      </div>

      {/* Metric Summary Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white rounded-[20px] p-3 border border-slate-100 text-center shadow-sm">
          <ShieldCheck className="w-5 h-5 mx-auto text-[#16A34A] mb-1" />
          <p className="text-[18px] font-black text-[#0F172A]">{DEMO_USER.safetyScore}%</p>
          <p className="text-[10.5px] font-semibold text-[#64748B]">Safety Score</p>
        </div>
        <div className="bg-white rounded-[20px] p-3 border border-slate-100 text-center shadow-sm">
          <Route className="w-5 h-5 mx-auto text-[#1677FF] mb-1" />
          <p className="text-[18px] font-black text-[#0F172A]">{totalKm}</p>
          <p className="text-[10.5px] font-semibold text-[#64748B]">Safe km</p>
        </div>
        <div className="bg-white rounded-[20px] p-3 border border-slate-100 text-center shadow-sm">
          <Clock className="w-5 h-5 mx-auto text-[#7C3AED] mb-1" />
          <p className="text-[18px] font-black text-[#0F172A]">{totalTrips}</p>
          <p className="text-[10.5px] font-semibold text-[#64748B]">Trips</p>
        </div>
      </div>

      {/* Interactive Weekly Bar Chart */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-black text-[#0F172A]">This Week&apos;s Ride Score</h2>
            <p className="text-[11.5px] text-[#64748B]">Tap any day to inspect trip details</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#ECFDF3] text-[#15803D] text-[10.5px] font-black">
            Avg 95%
          </span>
        </div>

        <div className="flex items-end justify-between gap-2 h-36 px-1">
          {WEEKLY_STATS.map((item) => {
            const active = selectedDay.day === item.day;
            const heightPct = Math.max(24, item.score);
            return (
              <button
                key={item.day}
                onClick={() => setSelectedDay(item)}
                className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer group"
              >
                <span
                  className={`text-[10px] font-bold transition ${
                    active ? 'text-[#1677FF]' : 'text-[#94A3B8]'
                  }`}
                >
                  {item.score}
                </span>
                <div className="w-full h-24 rounded-xl bg-slate-100 flex items-end overflow-hidden p-0.5">
                  <div
                    className={`w-full rounded-[10px] transition-all duration-300 ${
                      active
                        ? 'bg-[#1677FF]'
                        : 'bg-[#93C5FD] group-hover:bg-[#60A5FA]'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span
                  className={`text-[11px] ${
                    active ? 'font-black text-[#0F172A]' : 'font-medium text-[#64748B]'
                  }`}
                >
                  {item.day}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#F5F8FC] p-3.5 flex items-center justify-between text-[12.5px]">
          <div>
            <p className="font-black text-[#0F172A]">{selectedDay.day} Summary</p>
            <p className="text-[#64748B] text-[11.5px]">
              {selectedDay.trips} safe trips • {selectedDay.distance} km
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-white border border-blue-100 font-black text-[#1677FF]">
            {selectedDay.score}/100
          </span>
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-100 shadow-sm space-y-3">
        <h2 className="text-[15px] font-black text-[#0F172A]">Milestones</h2>
        <div className="space-y-2.5">
          {[
            { label: '7-Day Helmet Streak', desc: 'Earned +40 bonus pts', done: true },
            { label: 'Zero Night Overspeeding', desc: 'Earned +30 bonus pts', done: true },
            {
              label: `Gold → Platinum (${points}/${DEMO_USER.tierGoal} pts)`,
              desc: `${Math.max(0, DEMO_USER.tierGoal - points)} pts left for free visor`,
              done: points >= DEMO_USER.tierGoal,
            },
          ].map((m) => (
            <div
              key={m.label}
              className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F8FC]"
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  m.done ? 'bg-[#ECFDF3] text-[#16A34A]' : 'bg-[#FEFCE8] text-[#CA8A04]'
                }`}
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#0F172A] truncate">{m.label}</p>
                <p className="text-[11px] text-[#64748B]">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
