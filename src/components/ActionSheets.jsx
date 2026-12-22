import React, { useState } from 'react';
import { Bell, Check, Copy, Gift, Share2, ShieldCheck, AlertTriangle, Flame, X } from 'lucide-react';

const NOTIFICATIONS = [
  {
    id: 'puc',
    title: 'PUC Certificate due in 12 days',
    sub: 'Renew before 31 Dec 2026 to avoid a ₹10,000 fine & keep your waiver active.',
    time: '2h ago',
    icon: AlertTriangle,
    cls: 'bg-[#fffbeb] text-[#d97706]',
    target: 'profile-puc',
  },
  {
    id: 'waiver',
    title: '₹850 Acko Waiver Ready',
    sub: 'Your 95% monthly safety score keeps your Safe-Rider Escrow unlocked.',
    time: 'Today, 11:02 AM',
    icon: ShieldCheck,
    cls: 'bg-[#eff6ff] text-[#2563eb]',
    target: 'fine',
  },
  {
    id: 'streak',
    title: '12-Day Safe Riding Streak!',
    sub: 'Complete today’s Helmet Safety quiz to lock in Day 13 (+10 pts).',
    time: 'Yesterday',
    icon: Flame,
    cls: 'bg-[#fff7ed] text-[#f59e0b]',
    target: 'streak',
  },
];

export function NotificationsSheet({ onClose, onNavigate }) {
  return (
    <div
      className="absolute inset-0 bg-[#0f172a]/45 backdrop-blur-[2px] z-40 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-[28px] px-[18px] pt-[10px] pb-[20px] space-y-[12px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[42px] h-[4px] rounded-full bg-[#cbd5e1] mx-auto" />
        <div className="flex items-start justify-between gap-2 pt-[2px]">
          <div className="flex items-center gap-[10px]">
            <div className="w-[34px] h-[34px] rounded-full bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-['Lato'] font-bold text-[19px] text-[#0f172a] leading-tight">
                Notifications
              </h2>
              <p className="font-['Lato'] text-[11px] text-[#64748b]">
                {NOTIFICATIONS.length} updates for MH 12 XX 1234
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close notifications"
            className="w-[34px] h-[34px] rounded-full bg-[#f1f5f9] flex items-center justify-center text-[#475569] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-[8px]">
          {NOTIFICATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onClose();
                  onNavigate(item.target);
                }}
                className="w-full p-[12px] rounded-[18px] bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#228cff] flex items-start gap-[12px] text-left transition cursor-pointer"
              >
                <div className={`w-[36px] h-[36px] rounded-[12px] flex items-center justify-center shrink-0 ${item.cls}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0 font-['Lato']">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-[12.5px] text-[#0f172a] leading-snug">
                      {item.title}
                    </p>
                    <span className="text-[9.5px] text-[#94a3b8] shrink-0">{item.time}</span>
                  </div>
                  <p className="text-[11px] text-[#64748b] leading-snug mt-[2px]">{item.sub}</p>
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full h-[44px] rounded-[999px] bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb] font-['Lato'] font-bold text-[13px] cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export function InviteFriendsSheet({ onClose }) {
  const code = 'NIYAM-ANANYA50';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback silently in restricted browser contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="absolute inset-0 bg-[#0f172a]/45 backdrop-blur-[2px] z-40 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-[28px] px-[18px] pt-[10px] pb-[20px] space-y-[14px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[42px] h-[4px] rounded-full bg-[#cbd5e1] mx-auto" />
        <div className="flex items-start justify-between gap-2 pt-[2px]">
          <div className="flex items-center gap-[10px]">
            <div className="w-[38px] h-[38px] rounded-[12px] bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-['Lato'] font-bold text-[19px] text-[#0f172a] leading-tight">
                Invite Friends
              </h2>
              <p className="font-['Lato'] text-[11px] text-[#64748b]">
                Ride safer together at MIT Pune
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close invite"
            className="w-[34px] h-[34px] rounded-full bg-[#f1f5f9] flex items-center justify-center text-[#475569] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className="rounded-[20px] p-[16px] text-white font-['Lato'] space-y-[4px]"
          style={{ background: 'linear-gradient(140deg, #389cff 0%, #1770e5 80%)' }}
        >
          <p className="text-[10px] font-bold tracking-wider text-blue-100">REFERRAL BONUS</p>
          <p className="text-[20px] font-bold leading-tight">Both earn +50 Karma Pts</p>
          <p className="text-[11px] text-blue-100 leading-snug">
            When your friend joins Niyam and finishes their first safety quiz.
          </p>
        </div>

        <div className="bg-[#f8fafc] border border-dashed border-[#93c5fd] rounded-[16px] p-[12px] flex items-center justify-between gap-2">
          <div className="font-['Lato']">
            <p className="text-[9.5px] font-bold text-[#64748b] tracking-wider">YOUR CODE</p>
            <p className="font-mono font-bold text-[15px] text-[#0f172a]">{code}</p>
          </div>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-[6px] bg-[#228cff] text-white font-['Lato'] font-bold text-[11.5px] px-[14px] py-[8px] rounded-full cursor-pointer shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="w-full h-[48px] rounded-[999px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[13.5px] flex items-center justify-center gap-[8px] cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span>{copied ? 'Invite Link Copied ✓' : 'Share Invite Link'}</span>
        </button>
      </div>
    </div>
  );
}
