import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  MapPin,
  Shield,
  CreditCard,
  GraduationCap,
  Share2,
  Download,
  Users,
  RefreshCw,
  Trash2,
  AlertTriangle,
  ChevronRight,
  Bike,
} from 'lucide-react';
import { BlueScreenShell, IndiaFlag } from '../components/BlueScreenShell';
import { assetUrl } from '../utils/assetUrl';

function Toggle({ checked, onChange, color = 'bg-[#10b981]' }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-[44px] h-[26px] rounded-full p-[3px] transition-colors cursor-pointer shrink-0 flex items-center ${
        checked ? `${color} justify-end` : 'bg-[#cbd5e1] justify-start'
      }`}
    >
      <span className="w-[20px] h-[20px] rounded-full bg-white shadow-sm block" />
    </button>
  );
}

/* 1. PUC Emission Certificate (72:1981) */
export function PucCertificateScreen({ onBack, onOpenShare }) {
  const [remind, setRemind] = useState(true);

  return (
    <BlueScreenShell
      title="PUC Certificate"
      onBack={onBack}
      rightSlot={
        <button
          onClick={onOpenShare}
          aria-label="Share options"
          className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer active:scale-95 transition shrink-0"
        >
          <img
            src={assetUrl('figma/7880186789b29657.svg')}
            alt=""
            className="w-full h-full"
          />
        </button>
      }
    >
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-[6px] bg-[#fffbeb] border border-[#fde68a] px-[11px] py-[5px] rounded-full">
          <span className="w-[6px] h-[6px] rounded-full bg-[#d97706]" />
          <span className="font-['Lato'] font-bold text-[9.5px] tracking-[0.04em] text-[#b45309]">
            VALID, DUE IN 12 DAYS
          </span>
        </div>
        <div className="inline-flex items-center bg-[#ecfdf5] border border-[#bbf7d0] px-[11px] py-[5px] rounded-full">
          <span className="font-['Lato'] font-bold text-[9.5px] tracking-[0.04em] text-[#047857]">
            OFFLINE READY ✓
          </span>
        </div>
      </div>

      {/* Main Certificate Card */}
      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        <div className="flex items-center gap-[10px]">
          <IndiaFlag />
          <div className="min-w-0 font-['Lato']">
            <p className="font-bold text-[10.5px] text-[#1e293b] leading-tight">
              MAHARASHTRA TRANSPORT DEPT. (FORM 59)
            </p>
            <p className="text-[10px] text-[#64748b]">Pollution Under Control Certificate</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 font-['Lato']">
          <div>
            <p className="text-[9px] font-bold text-[#94a3b8] tracking-wider">CERTIFICATE NUMBER</p>
            <p className="text-[13.5px] font-bold text-[#0f172a]">PUCC-MH12-90412</p>
          </div>
          <div>
            <p className="text-[9px] font-bold text-[#94a3b8] tracking-wider">VEHICLE NO.</p>
            <p className="text-[13.5px] font-bold text-[#2563eb]">MH 12 XX 1234</p>
          </div>
        </div>

        <div className="bg-[#f8fafc] rounded-[14px] p-[12px] grid grid-cols-3 gap-2 font-['Lato']">
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">TEST DATE</p>
            <p className="text-[11px] font-bold text-[#1e293b]">01 Jan 2026</p>
          </div>
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">VALID TILL</p>
            <p className="text-[11px] font-bold text-[#d97706]">31 Dec 2026</p>
          </div>
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">STATUS</p>
            <p className="text-[11px] font-bold text-[#d97706]">12 Days Left</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[10px]">
          <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[14px] p-[12px] font-['Lato']">
            <p className="text-[9px] font-bold text-[#059669]">CO MEASURED</p>
            <p className="text-[19px] font-bold text-[#0f172a] leading-tight mt-[2px]">0.08%</p>
            <p className="text-[9.5px] font-bold text-[#10b981] mt-[2px]">Limit ≤ 0.5% (PASS)</p>
          </div>
          <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[14px] p-[12px] font-['Lato']">
            <p className="text-[9px] font-bold text-[#059669]">HC MEASURED</p>
            <p className="text-[19px] font-bold text-[#0f172a] leading-tight mt-[2px]">42 ppm</p>
            <p className="text-[9.5px] font-bold text-[#10b981] mt-[2px]">Limit ≤ 500 (PASS)</p>
          </div>
        </div>

        <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-[16px] p-[12px] flex items-center gap-[14px]">
          <div className="bg-white p-[6px] rounded-[10px] border border-slate-200 shrink-0">
            <img
              src={assetUrl('figma/f6e1fcdc99b79827.png')}
              alt="Parivahan PUCC QR"
              className="w-[74px] h-[74px] object-contain"
            />
          </div>
          <div className="font-['Lato'] space-y-[4px]">
            <p className="font-bold text-[12.5px] text-[#0f172a]">Show to Traffic Officer</p>
            <p className="text-[10px] text-[#64748b] leading-snug">
              Verified Parivahan PUCC token. Accepted nationwide under MV Act 2019 Rule 139.
            </p>
            <p className="text-[9px] font-bold text-[#2563eb] tracking-wider">
              LAST SYNCED: TODAY, 11:02 AM
            </p>
          </div>
        </div>
      </div>

      {/* Testing Center & Compliance */}
      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
          Testing Center & Compliance
        </p>
        {[
          ['Center Name', 'Shree Sai Emission, Kothrud'],
          ['Center Code', 'MH-12-PUCC-0418'],
          ['Fuel / Emission Norm', 'Petrol BS-VI'],
          ['Fee Paid', '₹60 (UPI)'],
          ['Vehicle', 'Honda Activa 6G'],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2 text-[12px] font-['Lato']">
            <span className="text-[#64748b]">{k}</span>
            <span className="font-bold text-[#1e293b] text-right">{v}</span>
          </div>
        ))}
        <div className="pt-[10px] border-t border-[#f1f5f9] flex items-center justify-between gap-2">
          <div>
            <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
              Auto-Remind 7 Days Before
            </p>
            <p className="font-['Lato'] text-[10px] text-[#64748b]">
              Alert on 24 Dec 2026 to avoid ₹10,000 fine
            </p>
          </div>
          <Toggle checked={remind} onChange={setRemind} />
        </div>
      </div>

      {/* Amber Renewal Banner */}
      <div className="bg-[#fffbeb] border border-[#f59e0b] rounded-[16px] p-[13px] flex items-start gap-[10px]">
        <AlertTriangle className="w-4 h-4 text-[#d97706] shrink-0 mt-[2px]" />
        <div className="font-['Lato']">
          <p className="font-bold text-[12px] text-[#b45309]">Renewal Window Open</p>
          <p className="text-[10.5px] text-[#78350f] leading-snug mt-[2px]">
            Renew before 31 Dec 2026 to keep your 95% Safety Score & ₹850 escrow eligible.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[10px]">
        <button className="h-[46px] rounded-[999px] bg-[#2563eb] text-white font-['Lato'] font-bold text-[12.5px] cursor-pointer">
          Download PUC PDF
        </button>
        <button className="h-[46px] rounded-[999px] bg-[#f8fafc] border border-[#cbd5e1] text-[#2563eb] font-['Lato'] font-bold text-[12.5px] cursor-pointer">
          Find Nearest Center
        </button>
      </div>

      <p className="text-center font-['Lato'] text-[10px] text-[#94a3b8]">
        Legal under IT Act 2000 & MV Act 2019 Rule 139
      </p>
    </BlueScreenShell>
  );
}

/* 2. Add or Sync Document Bottom Sheet (72:2089) */
export function SyncDocumentSheet({ onClose }) {
  const [selected, setSelected] = useState('puc');
  const [synced, setSynced] = useState(false);

  const items = [
    {
      id: 'puc',
      title: 'PUC Emission Certificate',
      sub: 'Auto-fetch via Parivahan (MH 12 XX 1234)',
      badge: 'DUE SOON',
      badgeCls: 'bg-[#fffbeb] text-[#d97706]',
      icon: MapPin,
      iconBg: 'bg-[#fffbeb] text-[#d97706]',
    },
    {
      id: 'ins',
      title: 'Vehicle Insurance Policy',
      sub: 'Acko, HDFC Ergo, Bajaj & more',
      badge: 'LINKED ✓',
      badgeCls: 'bg-[#ecfdf5] text-[#10b981]',
      icon: Shield,
      iconBg: 'bg-[#eff6ff] text-[#2563eb]',
    },
    {
      id: 'dl',
      title: 'Driving License (DL)',
      sub: 'MoRTH / RTO Pune (MH-12)',
      badge: 'LINKED ✓',
      badgeCls: 'bg-[#ecfdf5] text-[#10b981]',
      icon: CreditCard,
      iconBg: 'bg-[#eff6ff] text-[#2563eb]',
    },
    {
      id: 'id',
      title: 'MIT College Student ID',
      sub: 'Campus Verified e-ID | B.Des',
      badge: 'LINKED ✓',
      badgeCls: 'bg-[#ecfdf5] text-[#10b981]',
      icon: GraduationCap,
      iconBg: 'bg-[#f8fafc] text-[#475569]',
    },
  ];

  return (
    <div
      className="absolute inset-0 bg-[#0f172a]/50 backdrop-blur-[2px] z-40 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-[28px] px-[18px] pt-[10px] pb-[20px] space-y-[12px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[40px] h-[4px] rounded-full bg-[#cbd5e1] mx-auto" />

        <div className="flex items-start justify-between gap-2 pt-[2px]">
          <div>
            <h2 className="font-['Lato'] font-bold text-[19px] text-[#0f172a]">
              Add or Sync Document
            </h2>
            <p className="font-['Lato'] text-[11px] text-[#64748b]">
              Pull official records via DigiLocker API
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-[34px] h-[34px] rounded-full bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center text-[#475569] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Connected Banner */}
        <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[16px] p-[12px] flex items-center justify-between gap-2">
          <div className="flex items-center gap-[10px]">
            <div className="w-[36px] h-[36px] rounded-[12px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="font-['Lato']">
              <p className="font-bold text-[12px] text-[#1e3a8a]">DigiLocker Connected</p>
              <p className="text-[10px] text-[#64748b]">Aadhaar •••• 8912 • Synced 11:02 AM</p>
            </div>
          </div>
          <button
            onClick={() => setSynced(true)}
            className="bg-[#2563eb] text-white font-['Lato'] font-bold text-[10.5px] px-[12px] py-[6px] rounded-full cursor-pointer shrink-0"
          >
            {synced ? 'Synced ✓' : 'Sync Now'}
          </button>
        </div>

        <div className="space-y-[8px]">
          {items.map((item) => {
            const Icon = item.icon;
            const active = selected === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelected(item.id)}
                className={`w-full p-[12px] rounded-[16px] border flex items-center gap-[12px] text-left transition cursor-pointer ${
                  active
                    ? 'bg-[#eff6ff]/70 border-[#2563eb] border-2'
                    : 'bg-white border-[#e2e8f0]'
                }`}
              >
                <div className={`w-[36px] h-[36px] rounded-[12px] flex items-center justify-center shrink-0 ${item.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0 font-['Lato']">
                  <p className="font-bold text-[12.5px] text-[#0f172a] truncate">{item.title}</p>
                  <p className="text-[10px] text-[#64748b] truncate">{item.sub}</p>
                </div>
                <span className={`font-['Lato'] font-bold text-[9px] px-[9px] py-[3px] rounded-full shrink-0 ${item.badgeCls}`}>
                  {item.badge}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-center font-['Lato'] font-bold text-[9.5px] tracking-wider text-[#94a3b8]">
          OR ADD MANUALLY
        </p>

        <button className="w-full h-[44px] rounded-[999px] bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb] font-['Lato'] font-bold text-[12.5px] cursor-pointer">
          Scan Physical Card (Camera OCR)
        </button>
        <button
          onClick={onClose}
          className="w-full h-[46px] rounded-[999px] bg-[#2563eb] text-white font-['Lato'] font-bold text-[13px] cursor-pointer"
        >
          Fetch Selected from DigiLocker
        </button>
      </div>
    </div>
  );
}

/* 3. Share & Options Bottom Sheet (72:2257) */
export function ShareOptionsSheet({ docLabel = 'Driving License (DL) - MH12 2024091876', onClose }) {
  const [masked, setMasked] = useState(true);
  const [autoLock, setAutoLock] = useState(true);

  const actions = [
    { label: 'Share Live Pass Link', sub: 'Expires in 45s, IT Act 2000 verified', icon: Share2, cls: 'bg-[#eff6ff] text-[#2563eb]' },
    { label: 'Download Verified PDF', sub: 'Watermarked DigiLocker e-copy', icon: Download, cls: 'bg-[#eff6ff] text-[#2563eb]' },
    { label: 'Send Copy to Guardian', sub: 'Rajesh Rathi | WhatsApp / SMS', icon: Users, cls: 'bg-[#eff6ff] text-[#2563eb]' },
    { label: 'Refresh from DigiLocker', sub: 'Pull latest RTO & validity status', icon: RefreshCw, cls: 'bg-[#eff6ff] text-[#2563eb]' },
    { label: 'Remove Offline Copy', sub: 'Deletes encrypted copy from this device', icon: Trash2, cls: 'bg-[#fef2f2] text-[#ef4444]', danger: true },
  ];

  return (
    <div
      className="absolute inset-0 bg-[#0f172a]/50 backdrop-blur-[2px] z-40 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-[28px] px-[18px] pt-[10px] pb-[20px] space-y-[12px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[40px] h-[4px] rounded-full bg-[#cbd5e1] mx-auto" />

        <div className="flex items-start justify-between gap-2 pt-[2px]">
          <div>
            <h2 className="font-['Lato'] font-bold text-[19px] text-[#0f172a]">
              Share & Options
            </h2>
            <p className="font-['Lato'] text-[11px] text-[#64748b]">{docLabel}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-[34px] h-[34px] rounded-full bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center text-[#475569] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[16px] p-[12px] space-y-[10px]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e3a8a]">
                Privacy-Safe Masked View
              </p>
              <p className="font-['Lato'] text-[10px] text-[#64748b]">
                Hide home address & phone at checkpoints
              </p>
            </div>
            <Toggle checked={masked} onChange={setMasked} color="bg-[#2563eb]" />
          </div>
          <div className="pt-[10px] border-t border-[#bfdbfe] flex items-center justify-between gap-2">
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e3a8a]">
                Auto-Lock QR After 45s
              </p>
              <p className="font-['Lato'] text-[10px] text-[#64748b]">
                Prevents screenshots or reuse of pass
              </p>
            </div>
            <Toggle checked={autoLock} onChange={setAutoLock} color="bg-[#10b981]" />
          </div>
        </div>

        <div className="bg-white border border-[#e2e8f0] rounded-[18px] divide-y divide-[#f1f5f9] overflow-hidden">
          {actions.map((a) => {
            const Icon = a.icon;
            return (
              <button
                key={a.label}
                onClick={onClose}
                className="w-full px-[12px] py-[11px] flex items-center gap-[12px] text-left hover:bg-slate-50 transition cursor-pointer"
              >
                <div className={`w-[34px] h-[34px] rounded-[10px] flex items-center justify-center shrink-0 ${a.cls}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0 font-['Lato']">
                  <p className={`font-bold text-[12.5px] ${a.danger ? 'text-[#ef4444]' : 'text-[#0f172a]'}`}>
                    {a.label}
                  </p>
                  <p className="text-[10px] text-[#64748b] truncate">{a.sub}</p>
                </div>
                {!a.danger && <ChevronRight className="w-4 h-4 text-[#94a3b8] shrink-0" />}
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full h-[44px] rounded-[999px] bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb] font-['Lato'] font-bold text-[13px] cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* 4. DigiLocker Wallet Bottom Sheet (36:4438) — slides over Home */
export function DigiLockerWalletSheet({
  onClose,
  onOpenDL,
  onOpenRC,
  onOpenInsurance,
  onOpenPUC,
  onOpenAllDocs,
  onOpenQuickPass,
  onOpenSync,
}) {
  return (
    <div
      className="absolute inset-0 bg-[#0f172a]/25 backdrop-blur-[1px] z-40 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-[30px] px-[18px] pt-[10px] pb-[20px] flex flex-col gap-[12px] shadow-[0_-12px_40px_rgba(15,23,42,0.18)] max-h-[84%] overflow-y-auto phone-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[42px] h-[4px] rounded-full bg-[#cbd5e1] mx-auto shrink-0" />

        <div className="flex items-start justify-between gap-2 pt-[2px]">
          <div>
            <h2 className="font-['Lato'] font-bold text-[22px] text-[#0f172a] leading-tight">
              DigiLocker Wallet
            </h2>
            <p className="font-['Lato'] text-[11.5px] text-[#64748b] mt-[1px]">
              Official Government Verified Documents
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close wallet"
            className="w-[36px] h-[36px] rounded-full bg-[#f1f5f9] hover:bg-slate-200 flex items-center justify-center text-[#475569] cursor-pointer shrink-0 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Driving License Card */}
        <button
          onClick={onOpenDL}
          className="w-full text-left bg-white border border-[#e2e8f0] hover:border-[#228cff] rounded-[20px] p-[14px] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition cursor-pointer space-y-[8px]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-[12px] min-w-0">
              <IndiaFlag className="w-[34px] h-[22px]" />
              <div className="min-w-0 font-['Lato']">
                <p className="font-bold text-[14px] text-[#0f172a] leading-tight">
                  Driving License (DL)
                </p>
                <p className="text-[11px] text-[#475569] mt-[1px]">
                  MH12 2024091876 &nbsp;|&nbsp; Class: MCWG
                </p>
              </div>
            </div>
            <span className="font-['Lato'] font-bold text-[9.5px] text-[#10b981] shrink-0 self-start">
              ACTIVE & VALID
            </span>
          </div>
          <div className="font-['Lato'] pt-[2px]">
            <p className="text-[10.5px] font-semibold text-[#334155]">
              Name: ANANYA RAJESH RATHI
            </p>
            <p className="text-[10px] text-[#94a3b8] mt-[1px]">
              Valid Till: 13 Aug 2044 &nbsp;|&nbsp; Issued by RTO Pune
            </p>
          </div>
        </button>

        {/* Vehicle RC Card */}
        <button
          onClick={onOpenRC}
          className="w-full text-left bg-white border border-[#e2e8f0] hover:border-[#228cff] rounded-[20px] p-[14px] shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition cursor-pointer space-y-[8px]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-[12px] min-w-0">
              <div className="w-[34px] h-[34px] rounded-full bg-[#228cff] text-white flex items-center justify-center shrink-0">
                <Bike className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-[10px] min-w-0 font-['Lato']">
                <p className="font-bold text-[12px] text-[#334155] whitespace-nowrap">
                  MH 12 XX 1234
                </p>
                <p className="font-bold text-[12px] text-[#64748b] truncate">Honda Activa 6G</p>
              </div>
            </div>
            <span className="font-['Lato'] font-bold text-[9.5px] text-[#10b981] shrink-0 self-start">
              VERIFIED RC
            </span>
          </div>
          <div className="font-['Lato'] pt-[2px]">
            <p className="text-[10.5px] font-semibold text-[#334155]">
              Chassis No: MD36A1928371239
            </p>
            <p className="text-[10px] text-[#94a3b8] mt-[1px]">
              Fitness Valid Till: 13 Aug 2039 &nbsp;|&nbsp; Fuel: Petrol BS-VI
            </p>
          </div>
        </button>

        {/* Acko Insurance Card */}
        <button
          onClick={onOpenInsurance}
          className="w-full text-left bg-[#eff6ff] border border-[#bfdbfe] hover:border-[#228cff] rounded-[20px] p-[14px] transition cursor-pointer space-y-[8px]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-[12px] min-w-0">
              <div className="w-[34px] h-[34px] rounded-full bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div className="min-w-0 font-['Lato']">
                <p className="font-bold text-[13.5px] text-[#1e3a8a] leading-tight">
                  Acko Comprehensive Insurance
                </p>
                <p className="font-bold text-[10.5px] text-[#2563eb] mt-[1px]">
                  Policy: ACK-9821-3921
                </p>
              </div>
            </div>
            <span className="font-['Lato'] font-bold text-[9.5px] text-[#10b981] shrink-0 self-start">
              ACTIVE & VALID
            </span>
          </div>
          <div className="flex items-end justify-between gap-2 pt-[2px]">
            <div className="font-['Lato']">
              <p className="text-[10.5px] font-bold text-[#1e3a8a]">
                Roadside ₹850 Challan Waiver Escrow Active
              </p>
              <p className="text-[10px] text-[#2563eb] mt-[1px]">Valid Till: 24 Dec 2026</p>
            </div>
            <span className="bg-white border border-[#93c5fd] text-[#2563eb] font-['Lato'] font-bold text-[9px] px-[10px] py-[4px] rounded-full shrink-0">
              30% DISCOUNT
            </span>
          </div>
        </button>

        {/* Utility Chips Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={onOpenPUC}
            className="inline-flex items-center gap-[6px] bg-[#fffbeb] border border-[#f59e0b] text-[#b45309] font-['Lato'] font-bold text-[10.5px] px-[12px] py-[5px] rounded-full cursor-pointer"
          >
            <span className="w-[6px] h-[6px] rounded-full bg-[#d97706]" />
            <span>PUC Due in 12d →</span>
          </button>
          <button
            onClick={onOpenAllDocs}
            className="inline-flex items-center bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb] font-['Lato'] font-bold text-[10.5px] px-[12px] py-[5px] rounded-full cursor-pointer"
          >
            +2 Docs →
          </button>
        </div>

        {/* Action Buttons */}
        <button
          onClick={onOpenQuickPass}
          className="w-full h-[48px] rounded-[999px] bg-[#1668e3] hover:bg-[#0b57d0] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer transition shrink-0"
        >
          Show Quick QR Pass to Officer
        </button>
        <button
          onClick={onOpenSync}
          className="w-full h-[46px] rounded-[999px] bg-[#f1f5f9] border border-[#cbd5e1] text-[#334155] font-['Lato'] font-bold text-[12.5px] cursor-pointer shrink-0"
        >
          + Add PUC Certificate / Sync DigiLocker
        </button>
      </div>
    </div>
  );
}
