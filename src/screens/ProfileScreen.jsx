import React from 'react';
import {
  ShieldCheck,
  FileText,
  ShoppingBag,
  GraduationCap,
  ChevronRight,
  MapPin,
  Bike,
  RotateCcw,
} from 'lucide-react';
import { DEMO_USER } from '../data/niyamData';

export function ProfileScreen({ points, streakDays, onNavigate, onReplayOnboarding, onResetDemo }) {
  const initials = DEMO_USER.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('');

  return (
    <div className="flex-1 overflow-y-auto phone-scroll bg-[#F5F8FC] px-4 pt-2 pb-6 space-y-4">
      <div className="bg-white rounded-[26px] p-5 border border-slate-100 shadow-sm text-center space-y-3">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#1677FF] to-[#0B46B0] text-white flex items-center justify-center font-black text-[26px] shadow-md shadow-blue-500/20">
          {initials}
        </div>
        <div>
          <h1 className="text-[20px] font-black text-[#0F172A]">{DEMO_USER.name}</h1>
          <p className="text-[12px] text-[#475569] mt-0.5">{DEMO_USER.role}</p>
          <p className="inline-flex items-center gap-1 text-[11.5px] text-[#64748B] mt-1">
            <MapPin className="w-3.5 h-3.5 text-[#1677FF]" />
            <span>{DEMO_USER.city}</span>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
          <div>
            <p className="text-[18px] font-black text-[#1677FF]">{points}</p>
            <p className="text-[10.5px] text-[#64748B] font-semibold">Points</p>
          </div>
          <div>
            <p className="text-[18px] font-black text-[#0F172A]">{streakDays}d</p>
            <p className="text-[10.5px] text-[#64748B] font-semibold">Streak</p>
          </div>
          <div>
            <p className="text-[18px] font-black text-[#16A34A]">{DEMO_USER.safetyScore}%</p>
            <p className="text-[10.5px] text-[#64748B] font-semibold">Score</p>
          </div>
        </div>
      </div>

      {/* Vehicle & Insurance Card */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-100 shadow-sm space-y-3">
        <h2 className="text-[14px] font-black text-[#0F172A]">Registered Vehicle & Shield</h2>
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F8FC]">
          <div className="w-11 h-11 rounded-xl bg-[#EBF4FF] text-[#1677FF] flex items-center justify-center shrink-0">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[13.5px] font-black text-[#0F172A]">{DEMO_USER.vehicle}</p>
            <p className="text-[11.5px] font-mono text-[#475569]">{DEMO_USER.plate}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#ECFDF3]">
          <div className="w-11 h-11 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-black text-[#0F172A] truncate">
              {DEMO_USER.insurancePartner}
            </p>
            <p className="text-[11px] text-[#15803D] font-semibold truncate">
              {DEMO_USER.policyNo} • 85% Waiver Active
            </p>
          </div>
        </div>
      </div>

      {/* Menu Shortcuts */}
      <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {[
          { label: 'Documents Vault', sub: 'RC, DL, Insurance & PUC', icon: FileText, target: 'docs' },
          { label: 'Rewards Store', sub: 'Redeem points for safety gear', icon: ShoppingBag, target: 'store' },
          { label: 'Safety Academy', sub: 'Interactive road-safety modules', icon: GraduationCap, target: 'academy' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.target)}
              className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] text-[#0F172A] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-bold text-[#0F172A]">{item.label}</p>
                <p className="text-[11px] text-[#64748B]">{item.sub}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            </button>
          );
        })}

        <button
          onClick={onReplayOnboarding}
          className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#EBF4FF] text-[#1677FF] flex items-center justify-center shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13.5px] font-bold text-[#0F172A]">Replay Onboarding Tour</p>
            <p className="text-[11px] text-[#64748B]">View intro & setup slides again</p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
        </button>

        {onResetDemo && (
          <button
            onClick={onResetDemo}
            className="w-full flex items-center gap-3 p-4 text-left hover:bg-red-50/60 transition cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-bold text-[#DC2626]">Reset Demo Progress</p>
              <p className="text-[11px] text-[#64748B]">Restore starting points, fine & lessons</p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>
        )}
      </div>
    </div>
  );
}
