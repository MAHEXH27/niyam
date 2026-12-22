import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import { StatusBar } from '../components/StatusBar';

export function ProfileScreen({
  points,
  streakDays,
  onNavigate,
  onReplayOnboarding,
  onResetDemo,
  onBack,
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
        <p className="font-['Lato'] font-bold text-[18px] text-white">Profile</p>
        <button
          aria-label="Edit profile"
          className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer active:scale-95 transition"
        >
          <img src={assetUrl('figma/236b43e561c546ba.svg')} alt="" className="w-full h-full" />
        </button>
      </div>

      {/* Hero Profile Block */}
      <div className="relative z-10 flex items-center gap-[16px] px-[23px] pt-[24px] pb-[18px]">
        <div className="bg-white rounded-full size-[86px] flex items-center justify-center overflow-hidden shadow-[0_6px_16px_rgba(15,23,42,0.12)] shrink-0">
          <img
            src={assetUrl('figma/f44644abbc4590ac.png')}
            alt="Ananya Rathi"
            className="w-[64px] h-[84px] object-cover mt-[6px]"
          />
        </div>
        <div>
          <h1 className="font-['Lato'] font-bold text-[28px] leading-tight text-white">
            Ananya Rathi
          </h1>
          <p className="font-['Lato'] font-semibold text-[11px] tracking-[0.06em] text-blue-100 mt-[2px]">
            MIT INSTITUTE OF DESIGN
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-[16px] px-[17px]">
        {/* Invite Friends Card */}
        <button
          onClick={onReplayOnboarding}
          className="bg-white rounded-[22px] px-[18px] py-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex items-center justify-between cursor-pointer hover:bg-slate-50 transition"
        >
          <div className="flex items-center gap-[14px]">
            <img src={assetUrl('figma/62cbb8831e6db1a7.svg')} alt="" className="w-[34px] h-[28px]" />
            <span className="font-['Lato'] font-bold text-[15px] text-[#1e293b]">
              Invite friends
            </span>
          </div>
          <img src={assetUrl('figma/433a815601ff2ffc.svg')} alt="" className="w-[6px] h-[14px]" />
        </button>

        {/* Documents & Insurance Group */}
        <div className="bg-white rounded-[22px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] divide-y divide-[#f1f5f9] overflow-hidden">
          {[
            { label: 'DigiLocker Documents', icon: 'figma/10cfe6dc36d9d275.svg', target: 'profile-docs' },
            { label: 'Acko Insurance Policy', icon: 'figma/d15262291a2e990a.svg', target: 'profile-insurance' },
            { label: 'PUC Emission Certificate', icon: 'figma/d15262291a2e990a.svg', target: 'profile-docs' },
            { label: 'Aadhaar Card', icon: 'figma/10cfe6dc36d9d275.svg', target: 'profile-docs' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.target)}
              className="w-full px-[18px] py-[14px] flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-[14px]">
                <img src={assetUrl(item.icon)} alt="" className="w-[20px] h-[20px]" />
                <span className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
                  {item.label}
                </span>
              </div>
              <img src={assetUrl('figma/433a815601ff2ffc.svg')} alt="" className="w-[6px] h-[14px]" />
            </button>
          ))}
        </div>

        {/* Safety & Support Group */}
        <div className="bg-white rounded-[22px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] divide-y divide-[#f1f5f9] overflow-hidden">
          {[
            { label: 'Emergency Contacts', icon: 'figma/777f06989be388ed.svg', target: 'profile-emergency' },
            { label: 'Speed & Signal Alerts', icon: 'figma/8570d8f6c3d33996.svg', target: 'profile-alerts' },
            { label: 'Help & FAQs', icon: 'figma/f98d9d868960fe63.svg', target: 'profile-help' },
            { label: 'Report a Bug / Violation', icon: 'figma/41a486e860f30169.svg', target: 'profile-report' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.target)}
              className="w-full px-[18px] py-[14px] flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-[14px]">
                <img src={assetUrl(item.icon)} alt="" className="w-[20px] h-[20px]" />
                <span className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
                  {item.label}
                </span>
              </div>
              <img src={assetUrl('figma/433a815601ff2ffc.svg')} alt="" className="w-[6px] h-[14px]" />
            </button>
          ))}
        </div>

        {/* Metrics Strip */}
        <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] grid grid-cols-3 text-center">
          <div>
            <p className="font-['Lato'] font-bold text-[18px] text-[#f59e0b]">{points} pts</p>
            <p className="font-['Lato'] text-[10.5px] text-[#64748b] mt-[2px]">Gold Tier</p>
          </div>
          <div>
            <p className="font-['Lato'] font-bold text-[18px] text-[#228cff]">{streakDays} Days</p>
            <p className="font-['Lato'] text-[10.5px] text-[#64748b] mt-[2px]">Active Streak</p>
          </div>
          <div>
            <p className="font-['Lato'] font-bold text-[18px] text-[#10b981]">95%</p>
            <p className="font-['Lato'] text-[10.5px] text-[#64748b] mt-[2px]">Safety Score</p>
          </div>
        </div>

        {/* My Vehicle & Devices */}
        <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
          <p className="font-['Lato'] font-bold text-[14.5px] text-[#1e293b]">
            My Vehicle & Devices
          </p>
          <button
            onClick={() => onNavigate('profile-rc')}
            className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
          >
            <div className="flex items-center gap-[12px]">
              <img src={assetUrl('figma/3c2c70fa6282633e.svg')} alt="" className="w-[34px] h-[34px]" />
              <div>
                <p className="font-['Lato'] font-bold text-[13px] text-[#1e293b]">Honda Activa 6G</p>
                <p className="font-['Lato'] text-[10.5px] text-[#64748b]">MH 12 XX 1234 (BS-VI)</p>
              </div>
            </div>
            <span className="bg-[#ecfdf5] px-[10px] py-[4px] rounded-full font-['Lato'] font-bold text-[9.5px] text-[#10b981]">
              RC Verified
            </span>
          </button>
          <div className="flex items-center justify-between gap-2 pt-[6px] border-t border-[#f1f5f9]">
            <div className="flex items-center gap-[12px]">
              <img src={assetUrl('figma/9d25b25af931c27c.svg')} alt="" className="w-[34px] h-[34px]" />
              <div>
                <p className="font-['Lato'] font-bold text-[13px] text-[#1e293b]">
                  Smart Helmet (BLE 5.2)
                </p>
                <p className="font-['Lato'] text-[10.5px] text-[#64748b]">
                  Battery 88%, Strap Ready
                </p>
              </div>
            </div>
            <span className="bg-[#ecfdf5] px-[10px] py-[4px] rounded-full font-['Lato'] font-bold text-[9.5px] text-[#10b981]">
              Connected
            </span>
          </div>
        </div>

        {/* Footer Settings */}
        <div className="bg-white rounded-[22px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] divide-y divide-[#f1f5f9] overflow-hidden">
          <div className="px-[18px] py-[13px] flex items-center justify-between">
            <span className="font-['Lato'] font-bold text-[13px] text-[#1e293b]">
              Notifications & Audio
            </span>
            <img src={assetUrl('figma/671944423b941ce5.svg')} alt="" className="w-[6px] h-[12px]" />
          </div>
          <div className="px-[18px] py-[13px] flex items-center justify-between">
            <span className="font-['Lato'] font-bold text-[13px] text-[#1e293b]">
              Privacy & IT Act Compliance
            </span>
            <img src={assetUrl('figma/671944423b941ce5.svg')} alt="" className="w-[6px] h-[12px]" />
          </div>
          <button
            onClick={onResetDemo || onReplayOnboarding}
            className="w-full text-left px-[18px] py-[13px] font-['Lato'] font-bold text-[13px] text-[#ef4444] hover:bg-red-50/60 transition cursor-pointer"
          >
            Reset Demo / Sign Out
          </button>
        </div>

        <p className="text-center font-['Lato'] text-[10.5px] text-[#94a3b8] pb-[6px]">
          Niyam v2.4 &nbsp;MIT Institute of Design, Pune
        </p>
      </div>
    </div>
  );
}
