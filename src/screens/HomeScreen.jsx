import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import { StatusBar } from '../components/StatusBar';

export function HomeScreen({
  points,
  finePaid,
  onNavigate,
  onOpenQuizModule,
  onOpenNotifications,
}) {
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

      {/* Top Status Bar */}
      <StatusBar />

      {/* Header (Greeting Pill + Actions) */}
      <div className="relative z-10 flex items-center justify-between pl-[23px] pr-[22.6px] pt-[16px]">
        <button
          onClick={() => onNavigate('profile')}
          className="bg-white flex items-center gap-[11px] pl-[7px] pr-[16px] py-[6.5px] rounded-[999px] shadow-[0_2px_10px_rgba(15,23,42,0.06)] cursor-pointer hover:bg-slate-50 transition"
        >
          <div className="bg-[#c7c7c7a8] overflow-hidden relative rounded-full size-[40px] shrink-0">
            <img
              src={assetUrl('figma/f44644abbc4590ac.png')}
              alt="Ananya"
              className="absolute inset-x-[6px] top-[3px] w-[28px] h-[42px] object-cover"
            />
          </div>
          <span className="font-['Lato'] text-[14px] text-[#040507] whitespace-nowrap">
            Hello, Ananya<strong className="font-bold text-[#04060a]">!</strong>
          </span>
          <img
            src={assetUrl('figma/cca34ee144bc7622.svg')}
            alt=""
            className="w-[12px] h-[12px]"
          />
        </button>

        <div className="flex items-center gap-[10.6px]">
          <button
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="w-[45.4px] h-[45.6px] rounded-full cursor-pointer active:scale-95 transition"
          >
            <img
              src={assetUrl('figma/be14911c23e14563.svg')}
              alt=""
              className="w-full h-full"
            />
          </button>
          <button
            onClick={() => onNavigate('profile')}
            aria-label="More options"
            className="w-[45.4px] h-[45.6px] rounded-full cursor-pointer active:scale-95 transition"
          >
            <img
              src={assetUrl('figma/7880186789b29657.svg')}
              alt=""
              className="w-full h-full"
            />
          </button>
        </div>
      </div>

      {/* Hero Headline */}
      <div className="relative z-10 flex flex-col items-start pl-[33px] pr-[16px] pt-[24px]">
        <p className="font-['Lato'] font-semibold text-[36px] leading-[1.15] text-white tracking-[-0.02em]">
          Need help
        </p>
        <p className="font-['Lato'] text-[40px] leading-[1.1] text-white">
          <span className="font-light">on the</span>{' '}
          <span className="font-semibold">road today</span>
          <span className="font-bold">?</span>
        </p>
      </div>

      {/* Quick Toolbar */}
      <div className="relative z-10 flex items-center justify-between pl-[33px] pr-[31.5px] pt-[26px]">
        <button
          onClick={() => onNavigate('scan')}
          className="bg-white flex items-center gap-[9px] pl-[9px] pr-[16px] py-[5.5px] rounded-[30px] shadow-[0px_0px_4px_0px_#00000040] w-[109px] cursor-pointer active:scale-95 transition"
        >
          <span className="bg-[#228cff] rounded-full size-[35px] flex items-center justify-center shrink-0">
            <img
              src={assetUrl('figma/a7427bd93bd0dc94.svg')}
              alt=""
              className="w-[18px] h-[17px] -rotate-180 -scale-x-100"
            />
          </span>
          <span className="font-['Lato'] font-medium text-[14px] text-[#475569]">Scan</span>
        </button>

        <div className="flex items-center gap-[8px]">
          <button
            onClick={() => onNavigate('fine')}
            aria-label="Safety alert"
            className="bg-white h-[38.3px] w-[39.2px] rounded-full shadow-[0px_0px_6px_0px_#00000040] flex items-center justify-center cursor-pointer active:scale-95 transition"
          >
            <img
              src={assetUrl('figma/94f25a0d6ac3657b.svg')}
              alt=""
              className="w-[17.5px] h-[22px]"
            />
          </button>
          <button
            onClick={() => onNavigate('streak')}
            aria-label="Streak and analytics"
            className="h-[38.3px] w-[39.2px] rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition"
          >
            <img
              src={assetUrl('figma/e98d779e457f34d4.svg')}
              alt=""
              className="w-[51px] h-[51px] max-w-none"
            />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col gap-[22px] pt-[15px] px-[17px]">
        {/* Safety Score Card */}
        <div
          onClick={() => onNavigate('stats')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('stats')}
          className="relative w-full text-left border border-[#ffffff29] flex items-center justify-between pl-[20px] pr-[12px] py-[14px] h-[151px] rounded-[26px] shadow-[0px_8px_18px_-2px_#1770e54d] cursor-pointer active:scale-[0.99] transition"
          style={{
            backgroundImage:
              'linear-gradient(145.1deg, rgb(56, 156, 255) 0%, rgb(23, 112, 229) 74.07%)',
          }}
        >
          <div className="flex flex-col gap-[6px] w-[198px]">
            <p className="font-['Lato'] font-bold text-[10px] tracking-[0.05em] text-[#dfecfff2]">
              MONTHLY SAFETY SCORE
            </p>
            <div className="flex items-center gap-[10px]">
              <div className="flex items-end gap-px font-['Lato'] font-bold">
                <span className="text-[48px] leading-[46px] text-white">95</span>
                <span className="text-[22px] leading-[30px] text-[#dfecff]">%</span>
              </div>
              <span className="bg-[#ffffff2e] px-[8px] py-[4px] rounded-full font-['Lato'] font-bold text-[10.5px] text-white">
                ↑ +4%
              </span>
            </div>
            <div className="bg-[#ffffff3d] h-[6px] rounded-full w-[194px] relative overflow-hidden">
              <div className="bg-white h-[5px] rounded-full absolute left-0 top-[0.5px] w-[186px]" />
            </div>
            <div className="flex items-center justify-between w-[194px] pt-[2px]">
              <span className="font-['Lato'] font-semibold text-[11px] text-[#fffffff0]">
                {finePaid ? 'Challan Cleared ✓' : '₹850 Waiver Active'}
              </span>
              <span className="font-['Lato'] font-bold text-[10.5px] text-[#dfecff]">
                Stats →
              </span>
            </div>
          </div>

          {/* Exact Figma Streak Badge / 12 Days (65:1984) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('streak');
            }}
            aria-label="Open 12 Days Streak"
            className="relative w-[119px] h-[121px] shrink-0 cursor-pointer active:scale-95 transition"
          >
            <img
              src={assetUrl('figma/634a19ee6d6f176a.svg')}
              alt=""
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-[6px]">
              <img
                src={assetUrl('figma/a1867ab31da92dbb.svg')}
                alt="Streak flame"
                className="w-[66px] h-[74px] object-contain"
              />
              <span className="font-['Lato'] font-bold text-[16px] leading-tight text-white mt-[2px]">
                12 Days
              </span>
            </div>
          </button>
        </div>

        {/* Quick Actions Row */}
        <div className="flex gap-[12px] items-start w-full">
          <button
            onClick={() => onNavigate('store')}
            className="bg-white flex gap-[10px] h-[57px] items-center justify-center px-[14px] rounded-[29px] shadow-[0px_0px_4px_0px_#00000040] w-[178px] cursor-pointer active:scale-[0.98] transition shrink-0"
          >
            <img
              src={assetUrl('figma/2103db85cbaf85e0.svg')}
              alt=""
              className="w-[22px] h-[23px]"
            />
            <span className="font-['Lato'] font-medium text-[16px] text-[#475569] whitespace-nowrap">
              Rewards Store
            </span>
          </button>

          <button
            onClick={() => onNavigate('docs')}
            className="bg-white flex flex-1 gap-[10px] h-[58px] items-center justify-center px-[14px] rounded-[29px] shadow-[0px_0px_4px_0px_#00000040] cursor-pointer active:scale-[0.98] transition"
          >
            <img
              src={assetUrl('figma/0c3c74cb9bc69428.svg')}
              alt=""
              className="w-[19px] h-[24px]"
            />
            <span className="font-['Lato'] font-medium text-[16px] text-[#475569] whitespace-nowrap">
              Documents
            </span>
          </button>
        </div>

        {/* Daily Quizlet Lessons Card */}
        <div className="bg-white flex flex-col gap-[12px] px-[13px] py-[14px] rounded-[22px] shadow-[0px_0px_4.3px_0px_#00000040] w-full">
          <div className="flex items-center justify-between pl-[8px] pr-[2px]">
            <p className="font-['Lato'] font-semibold text-[14px] text-[#4a4f57]">
              Daily Quizlet Lessons
            </p>
            <span className="bg-[#eff6ff] px-[12px] py-[4px] rounded-[10px] font-['Lato'] font-bold text-[9px] text-[#2563eb]">
              DAILY BITE
            </span>
          </div>

          {[
            { id: 'roundabout', title: 'Lane Etiquette', sub: 'Roundabout Rules (1m)' },
            { id: 'helmet-safety', title: 'Helmet Safety', sub: 'BIS Strap Check (1m)' },
          ].map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => onOpenQuizModule(lesson.id)}
              className="flex gap-[12px] items-center w-full text-left cursor-pointer group"
            >
              <div className="bg-[#e2e8f0] flex h-[44.5px] w-[68px] items-center justify-center rounded-[9.5px] shrink-0">
                <img
                  src={assetUrl('figma/2a99c775d3d9c53e.svg')}
                  alt=""
                  className="w-[19.4px] h-[17.8px]"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-['Lato'] font-bold text-[16px] text-[#1e293b] leading-tight truncate">
                  {lesson.title}
                </p>
                <p className="font-['Lato'] text-[10px] text-[#64748b] truncate mt-[2px]">
                  {lesson.sub}
                </p>
              </div>
              <span className="bg-[#228cff] group-hover:bg-[#1770e5] transition h-[32.5px] px-[12px] rounded-[12px] flex items-center justify-center font-['Lato'] font-bold text-[11px] text-white shrink-0 w-[105.8px]">
                Play (+10 pts)
              </span>
            </button>
          ))}
        </div>

        {/* Redeem With Your Points Card */}
        <div
          onClick={() => onNavigate('store')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('store')}
          className="bg-white border border-[#e2e8f0] flex flex-col gap-[11px] p-[14px] rounded-[22px] shadow-[0px_2px_10px_0px_#0000000d] w-full cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['Lato'] font-bold text-[14px] text-[#1e293b]">
                Redeem With Your Points
              </p>
              <p className="font-['Lato'] font-medium text-[10.5px] text-[#64748b]">
                {points} pts available (Gold Tier)
              </p>
            </div>
            <span className="font-['Lato'] font-bold text-[11.5px] text-[#228cff]">Store →</span>
          </div>

          <div className="flex gap-[10px] w-full">
            <div className="bg-[#f8fafc] border border-[#e2e8f0] flex-1 flex flex-col gap-[6px] p-[7px] pb-[8px] rounded-[14px]">
              <img
                src={assetUrl('figma/14b22bd24facf650.png')}
                alt="IoT Smart Helmet"
                className="h-[82px] w-full object-cover rounded-[10px]"
              />
              <p className="font-['Lato'] font-bold text-[11.5px] text-[#1e293b] truncate">
                IoT Smart Helmet
              </p>
              <div className="flex items-center justify-between">
                <span className="font-['Lato'] font-bold text-[11px] text-[#2563eb]">450 pts</span>
                <span className="bg-[#eff6ff] px-[6px] py-[2px] rounded-[6px] font-['Lato'] font-bold text-[8.5px] text-[#228cff]">
                  40% OFF
                </span>
              </div>
            </div>

            <div className="bg-[#f8fafc] border border-[#e2e8f0] flex-1 flex flex-col gap-[6px] p-[7px] pb-[8px] rounded-[14px]">
              <img
                src={assetUrl('figma/ccdf7b9d7123bd78.png')}
                alt="Riding Gloves"
                className="h-[82px] w-full object-cover rounded-[10px]"
              />
              <p className="font-['Lato'] font-bold text-[11.5px] text-[#1e293b] truncate">
                Riding Gloves
              </p>
              <div className="flex items-center justify-between">
                <span className="font-['Lato'] font-bold text-[11px] text-[#2563eb]">300 pts</span>
                <span className="bg-[#eff6ff] px-[6px] py-[2px] rounded-[6px] font-['Lato'] font-bold text-[8.5px] text-[#228cff]">
                  ₹400 OFF
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Safety Activity */}
        <div className="bg-white border border-[#e2e8f0] flex flex-col gap-[11px] p-[15px] rounded-[22px] shadow-[0px_2px_10px_0px_#0000000d] w-full">
          <div className="flex items-center justify-between">
            <p className="font-['Lato'] font-bold text-[14px] text-[#1e293b]">
              Recent Safety Activity
            </p>
            <button
              onClick={() => onNavigate('stats')}
              className="font-['Lato'] font-bold text-[11px] text-[#228cff] cursor-pointer"
            >
              All →
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
                Morning Ride&nbsp;&nbsp;&nbsp;7.1 km
              </p>
              <p className="font-['Lato'] text-[10.5px] text-[#64748b]">Sun, 16 Aug MIT Gate</p>
            </div>
            <span className="bg-[#ecfdf5] px-[9px] py-[4px] rounded-full font-['Lato'] font-bold text-[9.5px] text-[#10b981]">
              100% Safe
            </span>
          </div>

          <div className="bg-[#f1f5f9] h-px w-full" />

          <button
            onClick={() => onOpenQuizModule('helmet-safety')}
            className="flex items-center justify-between w-full text-left cursor-pointer"
          >
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
                Helmet Safety Quiz
              </p>
              <p className="font-['Lato'] text-[10.5px] text-[#64748b]">Passed in 1 min</p>
            </div>
            <span className="bg-[#eff6ff] px-[9px] py-[4px] rounded-full font-['Lato'] font-bold text-[9.5px] text-[#228cff]">
              +10 pts
            </span>
          </button>

          <div className="bg-[#f1f5f9] h-px w-full" />

          <button
            onClick={() => onNavigate('fine')}
            className="flex items-center justify-between w-full text-left cursor-pointer"
          >
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
                Acko Waiver Escrow
              </p>
              <p className="font-['Lato'] text-[10.5px] text-[#64748b]">95% safety score active</p>
            </div>
            <span className="bg-[#eef2ff] px-[9px] py-[4px] rounded-full font-['Lato'] font-bold text-[9.5px] text-[#2563eb]">
              ₹850 Ready
            </span>
          </button>
        </div>

        {/* Daily Rights Tip Callout */}
        <div className="bg-[#eff6ff] border border-[#bfdbfe] flex gap-[11px] items-center px-[14px] py-[12px] rounded-[16px] w-full">
          <div className="bg-white flex items-center justify-center rounded-[10px] size-[32px] shrink-0">
            <img
              src={assetUrl('figma/d6743646cb8cfe31.svg')}
              alt=""
              className="w-[16px] h-[16px]"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-['Lato'] font-bold text-[11.5px] text-[#1e3a8a]">
              Know Your Rights: MV Act Rule 139
            </p>
            <p className="font-['Lato'] text-[10.5px] text-[#2563eb] leading-snug">
              DigiLocker RC & DL are legally valid nationwide — no physical paper copies required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
