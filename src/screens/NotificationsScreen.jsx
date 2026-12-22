import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  Flame,
  GraduationCap,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { BlueScreenShell } from '../components/BlueScreenShell';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'puc-due',
    group: 'Today',
    category: 'Alerts',
    title: 'PUC Certificate due in 12 days',
    message:
      'Renew PUCC-MH12-90412 before 31 Dec 2026 to avoid a ₹10,000 fine and keep your escrow active.',
    time: '2h ago',
    badge: 'ACTION NEEDED',
    badgeCls: 'bg-[#fffbeb] text-[#d97706]',
    icon: AlertTriangle,
    iconCls: 'bg-[#fffbeb] text-[#d97706]',
    target: 'profile-puc',
    unread: true,
  },
  {
    id: 'waiver-ready',
    group: 'Today',
    category: 'Challan',
    title: '₹850 Acko Waiver Escrow Active',
    message:
      'Your 95% safety score covers 85% of eligible minor challans. Only ₹150 co-pay applies.',
    time: '11:02 AM',
    badge: '85% COVERED',
    badgeCls: 'bg-[#eff6ff] text-[#2563eb]',
    icon: ShieldCheck,
    iconCls: 'bg-[#eff6ff] text-[#2563eb]',
    target: 'fine',
    unread: true,
  },
  {
    id: 'streak-12',
    group: 'Today',
    category: 'Rewards',
    title: '12-Day Safe Riding Streak!',
    message:
      'Complete today’s Helmet Safety lesson to lock in Day 13 and earn +10 Karma points.',
    time: '09:15 AM',
    badge: '+10 PTS',
    badgeCls: 'bg-[#ecfdf5] text-[#059669]',
    icon: Flame,
    iconCls: 'bg-[#fff7ed] text-[#f59e0b]',
    target: 'streak',
    unread: true,
  },
  {
    id: 'quiz-reminder',
    group: 'Earlier',
    category: 'Rewards',
    title: 'New Lesson: Lane & Signal Discipline',
    message:
      'Master roundabout right-of-way and flashing amber lights in under 1 minute.',
    time: 'Yesterday',
    badge: 'ACADEMY',
    badgeCls: 'bg-[#eff6ff] text-[#2563eb]',
    icon: GraduationCap,
    iconCls: 'bg-[#eff6ff] text-[#228cff]',
    target: 'academy',
    unread: false,
  },
  {
    id: 'store-drop',
    group: 'Earlier',
    category: 'Rewards',
    title: 'Gold Tier Reward Unlocked Soon',
    message:
      'You are just 80 pts away from the MIT Pune Campus Parking Pass (700 pts).',
    time: '2 days ago',
    badge: '620 / 700',
    badgeCls: 'bg-[#f1f5f9] text-[#475569]',
    icon: ShoppingBag,
    iconCls: 'bg-[#ecfdf5] text-[#10b981]',
    target: 'store',
    unread: false,
  },
  {
    id: 'digilocker-sync',
    group: 'Earlier',
    category: 'Alerts',
    title: 'DigiLocker Auto-Sync Completed',
    message:
      'Driving License, RC (MH 12 XX 1234), and Acko policy are verified for offline checkpoints.',
    time: '3 days ago',
    badge: 'SYNCED',
    badgeCls: 'bg-[#ecfdf5] text-[#10b981]',
    icon: Sparkles,
    iconCls: 'bg-[#eff6ff] text-[#2563eb]',
    target: 'profile-docs',
    unread: false,
  },
];

const FILTERS = ['All', 'Alerts', 'Challan', 'Rewards'];

export function NotificationsScreen({ onBack, onNavigate }) {
  const [filter, setFilter] = useState('All');
  const [readIds, setReadIds] = useState({});

  const items = useMemo(
    () =>
      INITIAL_NOTIFICATIONS.map((n) => ({
        ...n,
        isUnread: n.unread && !readIds[n.id],
      })),
    [readIds]
  );

  const unreadCount = items.filter((n) => n.isUnread).length;
  const visible = items.filter((n) => filter === 'All' || n.category === filter);
  const today = visible.filter((n) => n.group === 'Today');
  const earlier = visible.filter((n) => n.group === 'Earlier');

  const markAllRead = () => {
    const next = {};
    INITIAL_NOTIFICATIONS.forEach((n) => {
      next[n.id] = true;
    });
    setReadIds(next);
  };

  const handleOpen = (item) => {
    setReadIds((prev) => ({ ...prev, [item.id]: true }));
    onNavigate(item.target);
  };

  const renderCard = (item) => {
    const Icon = item.icon;
    return (
      <button
        key={item.id}
        onClick={() => handleOpen(item)}
        className={`w-full text-left rounded-[20px] p-[14px] border transition cursor-pointer flex items-start gap-[12px] shadow-[0_2px_10px_rgba(15,23,42,0.04)] ${
          item.isUnread
            ? 'bg-white border-[#93c5fd] hover:border-[#228cff]'
            : 'bg-white border-[#e2e8f0] hover:border-[#cbd5e1]'
        }`}
      >
        <div
          className={`w-[40px] h-[40px] rounded-[13px] flex items-center justify-center shrink-0 ${item.iconCls}`}
        >
          <Icon className="w-[18px] h-[18px]" />
        </div>
        <div className="flex-1 min-w-0 font-['Lato']">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-[6px] min-w-0">
              {item.isUnread && (
                <span className="w-[7px] h-[7px] rounded-full bg-[#228cff] shrink-0" />
              )}
              <p className="font-bold text-[13px] text-[#0f172a] leading-snug truncate">
                {item.title}
              </p>
            </div>
            <span className="text-[10px] text-[#94a3b8] shrink-0 whitespace-nowrap">
              {item.time}
            </span>
          </div>
          <p className="text-[11px] text-[#64748b] leading-relaxed mt-[3px]">
            {item.message}
          </p>
          <div className="mt-[8px] flex items-center justify-between">
            <span
              className={`font-bold text-[9px] tracking-[0.04em] px-[9px] py-[3px] rounded-full ${item.badgeCls}`}
            >
              {item.badge}
            </span>
            <span className="font-bold text-[10.5px] text-[#228cff]">View →</span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <BlueScreenShell
      title="Notifications"
      onBack={onBack}
      rightSlot={
        <button
          onClick={markAllRead}
          aria-label="Mark all read"
          className="inline-flex items-center gap-[4px] bg-white text-[#2563eb] font-['Lato'] font-bold text-[10.5px] px-[10px] py-[7px] rounded-full shadow-sm cursor-pointer shrink-0 active:scale-95 transition whitespace-nowrap"
        >
          <CheckCheck className="w-3.5 h-3.5" />
          <span>{unreadCount > 0 ? 'Read all' : 'All read'}</span>
        </button>
      }
    >
      {/* Summary Strip */}
      <div className="bg-white rounded-[18px] px-[14px] py-[11px] border border-[#e2e8f0] shadow-sm flex items-center justify-between font-['Lato']">
        <div className="flex items-center gap-[10px]">
          <div className="w-[34px] h-[34px] rounded-full bg-[#eff6ff] text-[#228cff] flex items-center justify-center shrink-0">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-[12.5px] text-[#0f172a]">
              {unreadCount > 0
                ? `${unreadCount} unread updates`
                : 'You’re all caught up!'}
            </p>
            <p className="text-[10px] text-[#64748b]">
              Live alerts for MH 12 XX 1234
            </p>
          </div>
        </div>
        <span className="bg-[#eff6ff] text-[#2563eb] font-bold text-[9.5px] px-[10px] py-[4px] rounded-full">
          {items.length} total
        </span>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-[7px] overflow-x-auto phone-scroll pb-[2px]">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-[14px] py-[7px] rounded-full font-['Lato'] font-bold text-[11.5px] whitespace-nowrap cursor-pointer transition ${
              filter === f
                ? 'bg-[#228cff] text-white shadow-sm'
                : 'bg-white border border-[#e2e8f0] text-[#475569]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Today Section */}
      {today.length > 0 && (
        <div className="space-y-[10px]">
          <p className="font-['Lato'] font-bold text-[11px] tracking-[0.06em] uppercase text-[#64748b] px-[4px]">
            Today
          </p>
          <div className="space-y-[10px]">{today.map(renderCard)}</div>
        </div>
      )}

      {/* Earlier Section */}
      {earlier.length > 0 && (
        <div className="space-y-[10px] pt-[2px]">
          <p className="font-['Lato'] font-bold text-[11px] tracking-[0.06em] uppercase text-[#64748b] px-[4px]">
            Earlier
          </p>
          <div className="space-y-[10px]">{earlier.map(renderCard)}</div>
        </div>
      )}

      {visible.length === 0 && (
        <div className="bg-white rounded-[22px] p-[28px] border border-[#e2e8f0] text-center font-['Lato'] space-y-[6px]">
          <Bell className="w-7 h-7 mx-auto text-[#94a3b8]" />
          <p className="font-bold text-[14px] text-[#0f172a]">No updates in {filter}</p>
          <p className="text-[11.5px] text-[#64748b]">
            New safety, challan, and rewards updates will appear here.
          </p>
        </div>
      )}
    </BlueScreenShell>
  );
}
