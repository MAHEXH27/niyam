import React from 'react';
import {
  Bell,
  ShieldCheck,
  Flame,
  FileText,
  ShoppingBag,
  GraduationCap,
  ReceiptIndianRupee,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { ACTIVE_FINE, DEMO_USER, QUIZ_MODULES } from '../data/niyamData';

export function HomeScreen({
  points,
  streakDays,
  finePaid,
  completedQuizzes,
  onNavigate,
  onOpenQuizModule,
  onReplayOnboarding,
}) {
  const tierProgress = Math.min(100, Math.round((points / DEMO_USER.tierGoal) * 100));
  const completedCount = Object.values(completedQuizzes).filter(Boolean).length;

  return (
    <div className="flex-1 overflow-y-auto phone-scroll bg-[#F5F8FC] px-4 pt-2 pb-6 space-y-4">
      {/* Top Greeting Bar */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-semibold text-[#64748B]">Good morning, Pune</p>
          <h1 className="text-[22px] font-black text-[#0F172A] leading-tight">
            {DEMO_USER.shortName} 👋
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onReplayOnboarding}
            className="px-2.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-[#475569] hover:border-[#1677FF] hover:text-[#1677FF] transition cursor-pointer"
          >
            Tour
          </button>
          <button
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0F172A] hover:bg-slate-50 cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" />
            {!finePaid && (
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#DC2626]" />
            )}
          </button>
        </div>
      </div>

      {/* Hero Safety & Points Card */}
      <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#1677FF] via-[#0E63E5] to-[#0B46B0] text-white p-5 shadow-lg shadow-blue-500/20">
        <div className="absolute -right-8 -top-10 w-36 h-36 rounded-full bg-white/10" />
        <div className="absolute -right-4 bottom-0 w-24 h-24 rounded-full bg-white/5" />

        <div className="relative flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[10.5px] font-bold tracking-wide mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{DEMO_USER.tier} • Active Shield</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[42px] leading-none">{points}</span>
              <span className="text-[13px] font-bold text-blue-100">pts</span>
            </div>
            <p className="text-[12px] text-blue-100 mt-1">
              {DEMO_USER.vehicle} • {DEMO_USER.plate}
            </p>
          </div>
          <button
            onClick={() => onNavigate('streak')}
            className="flex flex-col items-center justify-center px-3 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 transition cursor-pointer shrink-0"
          >
            <Flame className="w-5 h-5 text-[#FDE047]" />
            <span className="text-[15px] font-black leading-tight mt-0.5">{streakDays}d</span>
            <span className="text-[9.5px] text-blue-100 font-semibold">Streak</span>
          </button>
        </div>

        <div className="relative mt-4 space-y-1.5">
          <div className="flex justify-between text-[11px] font-semibold text-blue-100">
            <span>Progress to Platinum ({DEMO_USER.tierGoal} pts)</span>
            <span>{tierProgress}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#FDE047] transition-all duration-500"
              style={{ width: `${tierProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Active Fine Waiver Banner */}
      <button
        onClick={() => onNavigate('fine')}
        className={`w-full text-left rounded-[22px] p-4 border transition active:scale-[0.99] cursor-pointer flex items-center gap-3.5 shadow-sm ${
          finePaid
            ? 'bg-[#ECFDF3] border-green-200'
            : 'bg-white border-blue-100 hover:border-[#1677FF]'
        }`}
      >
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            finePaid ? 'bg-[#16A34A] text-white' : 'bg-[#FFFBEB] text-[#D97706]'
          }`}
        >
          {finePaid ? (
            <CheckCircle2 className="w-6 h-6" />
          ) : (
            <ReceiptIndianRupee className="w-6 h-6" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                finePaid ? 'bg-green-200/70 text-[#15803D]' : 'bg-amber-100 text-[#B45309]'
              }`}
            >
              {finePaid ? 'Cleared' : '85% Waiver Ready'}
            </span>
          </div>
          <p className="text-[14.5px] font-black text-[#0F172A] truncate mt-1">
            {finePaid
              ? `Challan ${ACTIVE_FINE.challanId} Paid`
              : `₹${ACTIVE_FINE.originalAmount} Fine → Pay ₹${ACTIVE_FINE.coPayAmount}`}
          </p>
          <p className="text-[11.5px] text-[#64748B] truncate">
            {finePaid
              ? 'Receipt saved to your Documents Vault'
              : `${ACTIVE_FINE.violation} • ${ACTIVE_FINE.partner}`}
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
      </button>

      {/* Quick Actions 2x2 Grid */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[15px] font-black text-[#0F172A]">Quick Actions</h2>
          <span className="text-[11px] font-semibold text-[#64748B]">All verified</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onNavigate('docs')}
            className="bg-white rounded-[20px] p-3.5 border border-slate-100 hover:border-[#1677FF] transition text-left shadow-sm cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EBF4FF] text-[#1677FF] flex items-center justify-center mb-2.5">
              <FileText className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-black text-[#0F172A]">Documents</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">RC, DL, INS & PUC</p>
          </button>

          <button
            onClick={() => onNavigate('store')}
            className="bg-white rounded-[20px] p-3.5 border border-slate-100 hover:border-[#1677FF] transition text-left shadow-sm cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center mb-2.5">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-black text-[#0F172A]">Rewards Store</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">8 gear & perks</p>
          </button>

          <button
            onClick={() => onNavigate('academy')}
            className="bg-white rounded-[20px] p-3.5 border border-slate-100 hover:border-[#1677FF] transition text-left shadow-sm cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF3] text-[#16A34A] flex items-center justify-center mb-2.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-black text-[#0F172A]">Safety Academy</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              {completedCount}/{QUIZ_MODULES.length} completed
            </p>
          </button>

          <button
            onClick={() => onNavigate('streak')}
            className="bg-white rounded-[20px] p-3.5 border border-slate-100 hover:border-[#1677FF] transition text-left shadow-sm cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FEFCE8] text-[#CA8A04] flex items-center justify-center mb-2.5">
              <Flame className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-black text-[#0F172A]">Streaks & Score</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">{DEMO_USER.safetyScore}% Safety Score</p>
          </button>
        </div>
      </section>

      {/* Featured Academy Module */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[15px] font-black text-[#0F172A]">Recommended Lesson</h2>
          <button
            onClick={() => onNavigate('academy')}
            className="text-[12px] font-bold text-[#1677FF] cursor-pointer"
          >
            View all
          </button>
        </div>
        <button
          onClick={() => onOpenQuizModule(QUIZ_MODULES[0].id)}
          className="w-full text-left bg-white rounded-[22px] overflow-hidden border border-slate-100 hover:border-[#1677FF] transition shadow-sm cursor-pointer"
        >
          <div className="relative h-32 w-full bg-[#EBF4FF]">
            <img
              src={QUIZ_MODULES[0].image}
              alt={QUIZ_MODULES[0].title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#1677FF] text-[10px] font-black shadow-sm">
              <Sparkles className="w-3 h-3" /> +{QUIZ_MODULES[0].points} pts
            </span>
          </div>
          <div className="p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[14px] font-black text-[#0F172A] truncate">
                {QUIZ_MODULES[0].title}
              </p>
              <p className="text-[11.5px] text-[#64748B] mt-0.5">{QUIZ_MODULES[0].duration}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#1677FF] text-white flex items-center justify-center shrink-0">
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </button>
      </section>
    </div>
  );
}
