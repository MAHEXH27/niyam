import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import { StatusBar } from '../components/StatusBar';

export function StatsScreen({ points, onBack, onNavigate }) {
  return (
    <div className="relative flex-1 overflow-y-auto phone-scroll bg-[#fafbfd] pb-[118px]">
      {/* Signature Figma Background Glow */}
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
          className="bg-[#f2f5fd] border border-[#bdc6d8] flex h-[45.6px] w-[45.4px] items-center justify-center rounded-full cursor-pointer active:scale-95 transition"
        >
          <span className="font-['Inter'] text-[20px] text-[#475569] leading-none">←</span>
        </button>
        <p className="font-['Lato'] font-bold text-[18px] text-white">Statistics</p>
        <button
          aria-label="More options"
          className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer active:scale-95 transition"
        >
          <img src={assetUrl('figma/7880186789b29657.svg')} alt="" className="w-full h-full" />
        </button>
      </div>

      {/* Main Cards */}
      <div className="relative z-10 flex flex-col gap-[16px] px-[17px] pt-[18px]">
        {/* Overall Rule Compliance Heatmap */}
        <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
          <div className="flex items-center justify-between">
            <p className="font-['Lato'] font-bold text-[14.5px] text-[#1e293b]">
              Overall Rule Compliance
            </p>
            <img src={assetUrl('figma/005d3fce978f283f.svg')} alt="" className="w-[24px] h-[24px]" />
          </div>
          <img
            src={assetUrl('figma/e313f066074647af.svg')}
            alt="Rule compliance heatmap"
            className="w-full h-auto"
          />
          <div className="flex items-center gap-[8px] text-[10px] text-[#64748b] font-['Lato']">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#228cff]" /> Safe Commutes
            </span>
            <span>|</span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]" /> Speed Alerts
            </span>
            <span>|</span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#ef4444]" /> Law Violations
            </span>
          </div>
        </div>

        {/* 10th - 16th AUGUST Habits Timeline */}
        <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
          <div className="flex items-center justify-between">
            <p className="font-['Lato'] font-bold text-[11px] tracking-wider text-[#64748b]">
              10th - 16th AUGUST
            </p>
            <div className="flex gap-[19px] font-['Lato'] font-bold text-[10.5px] text-[#94a3b8] pr-[4px]">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
          </div>

          {[
            { label: 'Helmet', badge: 'figma/bbaaedd24ce65272.svg', line: 'figma/7819d3d1f9778d7c.svg' },
            { label: 'Speed', badge: 'figma/d8677ae97991527a.svg', line: 'figma/f2d8bd63cbde114c.svg' },
            { label: 'Signals', badge: 'figma/e584b15dbd2c3575.svg', line: 'figma/2023ca284e85fa13.svg' },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-[10px]">
              <div className="flex items-center gap-[10px] w-[108px] shrink-0">
                <img src={assetUrl(row.badge)} alt="" className="w-[34px] h-[34px]" />
                <span className="font-['Lato'] font-bold text-[13px] text-[#1e293b]">
                  {row.label}
                </span>
              </div>
              <img src={assetUrl(row.line)} alt="" className="flex-1 h-[20px] object-contain" />
            </div>
          ))}
        </div>

        {/* August 2026 Week Calendar */}
        <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
          <p className="font-['Lato'] font-bold text-[15px] text-[#1e293b]">August 2026</p>
          <div className="grid grid-cols-7 gap-[6px] text-center">
            {[
              { n: '10', d: 'MON', style: 'bg-[#228cff] text-white' },
              { n: '11', d: 'TUE', style: 'bg-[#228cff] text-white' },
              { n: '12', d: 'WED', style: 'bg-[#228cff] text-white' },
              { n: '13', d: 'THU', style: 'bg-[#228cff] text-white' },
              { n: '14', d: 'FRI', style: 'bg-white border-2 border-[#ef4444] text-[#ef4444]' },
              { n: '15', d: 'SAT', style: 'bg-white border-2 border-[#228cff] text-[#228cff]' },
              { n: '16', d: 'SUN', style: 'bg-[#f8fafc] border border-[#e2e8f0] text-[#64748b]' },
            ].map((day) => (
              <div key={day.n} className="flex flex-col items-center gap-[5px]">
                <div
                  className={`size-[38px] rounded-full flex items-center justify-center font-['Lato'] font-bold text-[12px] ${day.style}`}
                >
                  {day.n}
                </div>
                <span className="font-['Lato'] font-bold text-[9.5px] text-[#64748b]">
                  {day.d}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Helmet Habit & Speed Limits Mini Heatmaps */}
        <div className="grid grid-cols-2 gap-[12px]">
          <div className="bg-white rounded-[20px] p-[13px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
            <div className="flex items-center justify-between">
              <p className="font-['Lato'] font-bold text-[12.5px] text-[#1e293b]">Helmet Habit</p>
              <img src={assetUrl('figma/1eae26c65d2ef3b9.svg')} alt="" className="w-[20px] h-[20px]" />
            </div>
            <img src={assetUrl('figma/af57f949dd71b0f9.svg')} alt="" className="w-full h-auto" />
          </div>
          <div className="bg-white rounded-[20px] p-[13px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
            <div className="flex items-center justify-between">
              <p className="font-['Lato'] font-bold text-[12.5px] text-[#1e293b]">Speed Limits</p>
              <img src={assetUrl('figma/33b121bede5753d3.svg')} alt="" className="w-[20px] h-[20px]" />
            </div>
            <img src={assetUrl('figma/87f4cd97c51300b6.svg')} alt="" className="w-full h-auto" />
          </div>
        </div>

        {/* Campus Percentile Pill */}
        <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[14px] px-[14px] py-[10px] flex items-center justify-between">
          <span className="font-['Lato'] font-bold text-[12px] text-[#065f46]">
            Safer than 92% of campus riders
          </span>
          <span className="font-['Lato'] font-bold text-[11px] text-[#059669]">↑ +4% wk</span>
        </div>

        {/* Riding Metrics 2x2 */}
        <div className="bg-white rounded-[22px] p-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
          <p className="font-['Lato'] font-bold text-[14px] text-[#1e293b]">Riding Metrics</p>
          <div className="grid grid-cols-2 gap-[10px]">
            {[
              { label: 'Avg Speed', val: '38 km/h', note: 'Optimal zone' },
              { label: 'Distance', val: '42.6 km', note: '14 rides logged' },
              { label: 'Hard Brakes', val: '2 events', note: 'Down from 5' },
              { label: 'Peak Safe Time', val: '8–10 AM', note: '100% score' },
            ].map((m) => (
              <div key={m.label} className="bg-[#f8fafc] rounded-[14px] p-[12px] border border-[#e2e8f0]">
                <p className="font-['Lato'] text-[10.5px] text-[#64748b]">{m.label}</p>
                <p className="font-['Lato'] font-bold text-[17px] text-[#1e293b] mt-[2px]">
                  {m.val}
                </p>
                <p className="font-['Lato'] font-bold text-[10px] text-[#10b981] mt-[2px]">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Escrow Waiver Card */}
        <button
          onClick={() => onNavigate('fine')}
          className="w-full text-left bg-[#eff6ff] border border-[#bfdbfe] rounded-[20px] p-[14px] space-y-[8px] cursor-pointer"
        >
          <div className="flex items-center gap-[8px]">
            <img src={assetUrl('figma/05189d23189c8bd8.svg')} alt="" className="w-[16px] h-[16px]" />
            <p className="font-['Lato'] font-bold text-[13px] text-[#1e3a8a]">
              ₹850 Insurance Waiver Escrow Active
            </p>
          </div>
          <p className="font-['Lato'] text-[11px] text-[#2563eb] leading-snug">
            95% score keeps 85% off No-Helmet challans. 80 pts more unlocks ₹1,000 Diamond Escrow.
          </p>
          <div className="h-[6px] rounded-full bg-[#dbeafe] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#228cff]"
              style={{ width: `${Math.min(100, Math.round((points / 700) * 100))}%` }}
            />
          </div>
          <div className="flex justify-between font-['Lato'] font-bold text-[10.5px] text-[#2563eb]">
            <span>Gold ({points} / 700 pts)</span>
            <span>₹1,000 Diamond →</span>
          </div>
        </button>

        {/* Recent Rides */}
        <div className="bg-white rounded-[22px] p-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
          <p className="font-['Lato'] font-bold text-[14px] text-[#1e293b]">Recent Rides</p>
          {[
            { title: 'Sun, 16 Aug | Hostel → MIT Gate', sub: '7.1 km | 18 min', badge: '100% Safe', cls: 'bg-[#ecfdf5] text-[#10b981]' },
            { title: 'Fri, 14 Aug | FC Road Commute', sub: '6.8 km | 21 min', badge: 'Speed Alert', cls: 'bg-[#fffbeb] text-[#d97706]' },
            { title: 'Thu, 13 Aug | Evening Return', sub: '5.4 km | 16 min', badge: 'Strap Alert', cls: 'bg-[#fef2f2] text-[#ef4444]' },
            { title: 'Mon, 10 Aug | Morning Lecture', sub: '8.2 km | 22 min', badge: '100% Safe', cls: 'bg-[#ecfdf5] text-[#10b981]' },
          ].map((ride, idx) => (
            <div
              key={ride.title}
              className={`flex items-center justify-between gap-2 ${
                idx > 0 ? 'pt-[10px] border-t border-[#f1f5f9]' : ''
              }`}
            >
              <div className="min-w-0">
                <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b] truncate">
                  {ride.title}
                </p>
                <p className="font-['Lato'] text-[10.5px] text-[#64748b]">{ride.sub}</p>
              </div>
              <span
                className={`px-[9px] py-[4px] rounded-full font-['Lato'] font-bold text-[9.5px] shrink-0 ${ride.cls}`}
              >
                {ride.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
