import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Search, Phone, ShieldCheck, Check, User } from 'lucide-react';
import { BlueScreenShell, IndiaFlag } from '../components/BlueScreenShell';
import { assetUrl } from '../utils/assetUrl';

function VerifiedPill({ label = 'DIGILOCKER VERIFIED' }) {
  return (
    <div className="self-start inline-flex items-center gap-[6px] bg-[#ecfdf5] border border-[#bbf7d0] px-[12px] py-[5px] rounded-full">
      <span className="w-[7px] h-[7px] rounded-full bg-[#10b981]" />
      <span className="font-['Lato'] font-bold text-[10px] tracking-[0.04em] text-[#047857]">
        {label}
      </span>
    </div>
  );
}

function QrRow({ title, desc, note }) {
  return (
    <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex items-center gap-[16px]">
      <img
        src={assetUrl('figma/f6e1fcdc99b79827.png')}
        alt="Verification QR"
        className="w-[106px] h-[106px] object-contain shrink-0 rounded-[8px] border border-slate-100"
      />
      <div className="space-y-[6px] min-w-0">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">{title}</p>
        <p className="font-['Lato'] text-[11px] text-[#64748b] leading-snug">{desc}</p>
        {note && (
          <p className="font-['Lato'] font-bold text-[10px] text-[#2563eb] tracking-[0.02em]">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}

function InfoRowsCard({ title, rows }) {
  return (
    <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
      <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">{title}</p>
      <div className="space-y-[8px]">
        {rows.map(([k, v, cls]) => (
          <div key={k} className="flex items-center justify-between gap-2 text-[12px] font-['Lato']">
            <span className="text-[#64748b]">{k}</span>
            <span className={`font-bold text-right ${cls || 'text-[#1e293b]'}`}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-[44px] h-[26px] rounded-full p-[3px] transition-colors cursor-pointer shrink-0 flex items-center ${
        checked ? 'bg-[#10b981] justify-end' : 'bg-[#cbd5e1] justify-start'
      }`}
    >
      <span className="w-[20px] h-[20px] rounded-full bg-white shadow-sm block" />
    </button>
  );
}

/* 1. Driving License (36:2996) */
export function DrivingLicenseScreen({ onBack, onOpenQuickPass, onOpenShare }) {
  return (
    <BlueScreenShell
      title="Driving License"
      onBack={onBack}
      rightSlot={
        <button
          onClick={onOpenShare}
          aria-label="Share options"
          className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer active:scale-95 transition shrink-0"
        >
          <img src={assetUrl('figma/7880186789b29657.svg')} alt="" className="w-full h-full" />
        </button>
      }
    >
      <VerifiedPill />

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        <div className="flex items-center gap-[10px]">
          <IndiaFlag />
          <div className="min-w-0">
            <p className="font-['Lato'] font-bold text-[11.5px] text-[#1e293b] leading-tight">
              UNION OF INDIA &nbsp;DRIVING LICENSE
            </p>
            <p className="font-['Lato'] text-[9.5px] text-[#64748b]">
              MAHARASHTRA MOTOR VEHICLES DEPT.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-[14px]">
          <div className="flex flex-col items-center gap-[6px] shrink-0">
            <div className="w-[68px] h-[78px] rounded-[12px] bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center text-[#94a3b8]">
              <User className="w-10 h-10" strokeWidth={1.5} />
            </div>
            <span className="bg-[#2563eb] text-white font-['Lato'] font-bold text-[8px] px-[10px] py-[2px] rounded-full tracking-wider">
              VERIFIED
            </span>
          </div>

          <div className="space-y-[6px] min-w-0 font-['Lato']">
            <div>
              <p className="text-[8.5px] font-bold text-[#94a3b8] tracking-wider">LICENSE NUMBER</p>
              <p className="text-[13px] font-bold text-[#0f172a]">MH12 2024091876</p>
            </div>
            <div>
              <p className="text-[8.5px] font-bold text-[#94a3b8] tracking-wider">HOLDER NAME</p>
              <p className="text-[12.5px] font-bold text-[#0f172a]">ANANYA RAJESH RATHI</p>
            </div>
            <div>
              <p className="text-[8.5px] font-bold text-[#94a3b8] tracking-wider">
                AUTHORIZED CLASS
              </p>
              <p className="text-[11px] font-bold text-[#2563eb]">MCWG (Two-Wheeler with Gear)</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-[8px] border-t border-[#f1f5f9] font-['Lato']">
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">DATE OF ISSUE</p>
            <p className="text-[11px] font-bold text-[#1e293b]">14 Aug 2024</p>
          </div>
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">VALID TILL</p>
            <p className="text-[11px] font-bold text-[#10b981]">13 Aug 2044</p>
          </div>
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">BLOOD GROUP</p>
            <p className="text-[11px] font-bold text-[#1e293b]">B+ Positive</p>
          </div>
        </div>
      </div>

      <QrRow
        title="Show to Traffic Officer"
        desc="Encrypted Parivahan QR. Scans directly on police handheld e-Challan POS."
        note="REFRESHES IN 45s"
      />

      <p className="text-center font-['Lato'] text-[10.5px] text-[#64748b]">
        Legal under IT Act 2000 & MV Act 2019 Rule 139
      </p>

      <InfoRowsCard
        title="Licensing Information"
        rows={[
          ['Issuing Authority', 'RTO Pune (MH-12)'],
          ['Date of Birth', '12 Mar 2005'],
          ['Son / Daughter of', 'Rajesh Rathi'],
          ['Active Demerit Points', '0 (Clean Record)', 'text-[#10b981]'],
        ]}
      />

      <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[20px] p-[15px] space-y-[8px]">
        <p className="font-['Lato'] font-bold text-[13px] text-[#1e3a8a]">Medical & SOS Profile</p>
        <div className="space-y-[6px] text-[12px] font-['Lato']">
          <div className="flex justify-between">
            <span className="text-[#475569]">Blood Group</span>
            <span className="font-bold text-[#ef4444]">B+ Positive</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#475569]">Organ Donor</span>
            <span className="font-bold text-[#1e293b]">Registered</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#475569]">Emergency Contact</span>
            <span className="font-bold text-[#1e293b]">+91 98231 ••••</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[10px] pt-[2px]">
        <button className="h-[46px] rounded-[14px] bg-[#228cff] text-white font-['Lato'] font-bold text-[13px] cursor-pointer active:scale-[0.98] transition">
          Download e-DL PDF
        </button>
        <button
          onClick={onOpenQuickPass}
          className="h-[46px] rounded-[14px] bg-[#f1f5f9] border border-[#cbd5e1] text-[#1e3a8a] font-['Lato'] font-bold text-[13px] cursor-pointer active:scale-[0.98] transition"
        >
          Share with Police
        </button>
      </div>
    </BlueScreenShell>
  );
}

/* 2. Vehicle Registration (36:3089) */
export function VehicleRegistrationScreen({ onBack, onOpenQuickPass }) {
  return (
    <BlueScreenShell title="Vehicle Registration" onBack={onBack}>
      <VerifiedPill />

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        <div className="flex items-center gap-[10px]">
          <IndiaFlag />
          <div className="min-w-0">
            <p className="font-['Lato'] font-bold text-[10.5px] text-[#1e293b] leading-tight">
              UNION OF INDIA CERTIFICATE OF REGISTRATION
            </p>
            <p className="font-['Lato'] text-[9.5px] text-[#64748b]">RTO PUNE (MH-12) FORM 23</p>
          </div>
        </div>

        <div className="flex items-start gap-[14px]">
          <div className="flex flex-col items-center gap-[6px] shrink-0">
            <div className="w-[68px] h-[78px] rounded-[12px] bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center text-[#94a3b8]">
              <User className="w-10 h-10" strokeWidth={1.5} />
            </div>
            <span className="bg-[#2563eb] text-white font-['Lato'] font-bold text-[8px] px-[10px] py-[2px] rounded-full tracking-wider">
              VERIFIED
            </span>
          </div>

          <div className="space-y-[6px] min-w-0 font-['Lato']">
            <div>
              <p className="text-[8.5px] font-bold text-[#94a3b8] tracking-wider">
                REGISTRATION NUMBER
              </p>
              <p className="text-[14px] font-bold text-[#0f172a]">MH 12 XX 1234</p>
            </div>
            <div>
              <p className="text-[8.5px] font-bold text-[#94a3b8] tracking-wider">MODEL & MAKER</p>
              <p className="text-[12px] font-bold text-[#0f172a]">Honda Activa 6G (BS-VI)</p>
            </div>
            <div>
              <p className="text-[8.5px] font-bold text-[#94a3b8] tracking-wider">
                REGISTERED OWNER
              </p>
              <p className="text-[11px] font-bold text-[#2563eb]">ANANYA RAJESH RATHI</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-[8px] border-t border-[#f1f5f9] font-['Lato']">
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">DATE OF ISSUE</p>
            <p className="text-[11px] font-bold text-[#1e293b]">14 Aug 2024</p>
          </div>
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">VALID TILL</p>
            <p className="text-[11px] font-bold text-[#10b981]">13 Aug 2039</p>
          </div>
          <div>
            <p className="text-[8.5px] font-bold text-[#94a3b8]">FUEL / EMISSION</p>
            <p className="text-[11px] font-bold text-[#1e293b]">Petrol BS-VI</p>
          </div>
        </div>
      </div>

      <QrRow
        title="Show to Traffic Officer"
        desc="Encrypted Parivahan QR. Scans directly on police handheld e-Challan POS."
        note="REFRESHES IN 45s"
      />

      <p className="text-center font-['Lato'] text-[10.5px] text-[#64748b]">
        Legal under IT Act 2000 & MV Act 2019 Rule 139
      </p>

      <InfoRowsCard
        title="Vehicle Specifications"
        rows={[
          ['Chassis Number', 'MD36A1928371239'],
          ['Engine Number', 'JF91E2049182'],
          ['Maker & Class', 'Honda | MCWG'],
          ['Color / Seating', 'Pearl Black | 2'],
          ['Hypothecation', 'None (Owned)', 'text-[#10b981]'],
        ]}
      />

      <InfoRowsCard
        title="Linked Compliance"
        rows={[
          ['Fitness Validity', '13 Aug 2039', 'text-[#10b981]'],
          ['Acko Insurance', 'Active | 24 Dec 2026', 'text-[#10b981]'],
          ['PUC Emission', 'Valid | Dec 2026', 'text-[#10b981]'],
        ]}
      />

      <div className="grid grid-cols-2 gap-[10px]">
        <button className="h-[46px] rounded-[14px] bg-[#228cff] text-white font-['Lato'] font-bold text-[13px] cursor-pointer">
          Download RC PDF
        </button>
        <button
          onClick={onOpenQuickPass}
          className="h-[46px] rounded-[14px] bg-[#f1f5f9] border border-[#cbd5e1] text-[#1e3a8a] font-['Lato'] font-bold text-[13px] cursor-pointer"
        >
          Share with Police
        </button>
      </div>
    </BlueScreenShell>
  );
}

/* 3. Insurance (36:3183) */
export function InsuranceScreen({ onBack }) {
  return (
    <BlueScreenShell title="Insurance" onBack={onBack}>
      <VerifiedPill label="ACTIVE & INSURED" />

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        <div className="flex items-center gap-[12px]">
          <div className="w-[42px] h-[42px] rounded-full bg-[#228cff] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="font-['Lato'] font-bold text-[13px] text-[#0f172a]">
              ACKO GENERAL INSURANCE
            </p>
            <p className="font-['Lato'] text-[11px] text-[#64748b]">
              Comprehensive Two-Wheeler Cover
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-[10px] gap-x-3 font-['Lato']">
          <div>
            <p className="text-[9px] font-bold text-[#94a3b8]">POLICY NUMBER</p>
            <p className="text-[12.5px] font-bold text-[#0f172a]">ACK-9821-3921</p>
          </div>
          <div>
            <p className="text-[9px] font-bold text-[#94a3b8]">COVERED VEHICLE</p>
            <p className="text-[12.5px] font-bold text-[#0f172a]">MH 12 XX 1234</p>
          </div>
          <div>
            <p className="text-[9px] font-bold text-[#94a3b8]">INSURED DECLARED VALUE (IDV)</p>
            <p className="text-[12.5px] font-bold text-[#0f172a]">₹72,500</p>
          </div>
          <div>
            <p className="text-[9px] font-bold text-[#94a3b8]">EXPIRY DATE</p>
            <p className="text-[12.5px] font-bold text-[#10b981]">24 Dec 2026</p>
          </div>
        </div>

        <div
          className="rounded-[16px] p-[14px] text-white space-y-[4px]"
          style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' }}
        >
          <span className="inline-block px-[9px] py-[2px] rounded-full bg-white/20 text-[8.5px] font-bold tracking-wider">
            SAFE RIDER PRIVILEGES
          </span>
          <p className="font-['Lato'] font-bold text-[16px]">30% Renewal Discount Active</p>
          <p className="font-['Lato'] text-[10.5px] text-blue-100">
            Earned via 12-day streak & 95% safety score
          </p>
        </div>
      </div>

      <QrRow
        title="Official IRDAI Digital Pass"
        desc="Instant verification for police & cashless network garages."
      />

      <InfoRowsCard
        title="What's Covered"
        rows={[
          ['Own Damage & Theft', '₹72,500 IDV', 'text-[#10b981]'],
          ['Third-Party Liability', 'Included', 'text-[#10b981]'],
          ['Personal Accident', '₹15 Lakh Cover', 'text-[#10b981]'],
          ['Niyam Fine Escrow', '₹850 Active', 'text-[#2563eb]'],
        ]}
      />

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
          Nearby Cashless Garages
        </p>
        {[
          ['Sai Honda Service', 'Kothrud | 2.1 km away'],
          ['Prime Moto Care', 'FC Road | 3.4 km away'],
        ].map(([name, sub], idx) => (
          <div
            key={name}
            className={`flex items-center justify-between ${
              idx > 0 ? 'pt-[8px] border-t border-[#f1f5f9]' : ''
            }`}
          >
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">{name}</p>
              <p className="font-['Lato'] text-[10.5px] text-[#64748b]">{sub}</p>
            </div>
            <span className="bg-[#ecfdf5] text-[#10b981] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[3px] rounded-full">
              OPEN
            </span>
          </div>
        ))}
      </div>

      <InfoRowsCard
        title="Policy Summary"
        rows={[
          ['Claims Filed (2025-26)', '0 (No-Claim Bonus 30%)', 'text-[#10b981]'],
          ['Roadside Assistance', '24x7 | 1800 266 2256'],
        ]}
      />

      <button className="w-full h-[48px] rounded-[999px] bg-[#228cff] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer">
        Claim Cashless Insurance / Help
      </button>
      <button className="w-full h-[46px] rounded-[999px] bg-[#f1f5f9] border border-[#cbd5e1] text-[#334155] font-['Lato'] font-bold text-[12.5px] cursor-pointer">
        Download Policy PDF (IRDAI Form)
      </button>
    </BlueScreenShell>
  );
}

/* 4. Emergency Contacts (36:3279) */
export function EmergencyContactsScreen({ onBack }) {
  const [crash, setCrash] = useState(true);
  const [gps, setGps] = useState(true);
  const [sms, setSms] = useState(true);
  const [sosSent, setSosSent] = useState(false);

  return (
    <BlueScreenShell
      title="Emergency Contacts"
      onBack={onBack}
      rightSlot={
        <button
          aria-label="Add contact"
          className="bg-white h-[42px] w-[42px] rounded-full flex items-center justify-center text-[#1e293b] shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-5 h-5" />
        </button>
      }
    >
      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        <div className="flex items-center justify-between">
          <p className="font-['Lato'] font-bold text-[10px] tracking-wider text-[#94a3b8]">
            PRIMARY GUARDIANS
          </p>
          <span className="bg-[#ecfdf5] text-[#10b981] font-['Lato'] font-bold text-[9px] px-[9px] py-[3px] rounded-full">
            GUARDIAN PAY
          </span>
        </div>

        {[
          { ini: 'RR', name: 'Rajesh Rathi (Father)', sub: '+91 98231 •••• • Live GPS Synced' },
          { ini: 'SR', name: 'Sunita Rathi (Mother)', sub: '+91 94220 •••• • SMS Alert Active' },
        ].map((p) => (
          <div key={p.ini} className="flex items-center gap-[12px]">
            <div className="w-[38px] h-[38px] rounded-full bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[12px] flex items-center justify-center shrink-0">
              {p.ini}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-['Lato'] font-bold text-[12.5px] text-[#0f172a]">{p.name}</p>
              <p className="font-['Lato'] text-[10px] text-[#64748b] truncate">{p.sub}</p>
            </div>
            <div className="w-[30px] h-[30px] rounded-full bg-[#eff6ff] text-[#2563eb] flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}

        <div className="pt-[10px] border-t border-[#f1f5f9] space-y-[10px]">
          <p className="font-['Lato'] font-bold text-[10px] tracking-wider text-[#94a3b8]">
            STATE HELPLINE SERVICES
          </p>
          {[
            { code: '112', name: 'National Emergency (112)', sub: 'Police, Ambulance & Fire Dispatch', badge: 'bg-[#fef2f2] text-[#ef4444]', btn: 'bg-[#ef4444]' },
            { code: '1033', name: 'NHAI Highway Roadside (1033)', sub: 'Expressway Towing & Trauma Support', badge: 'bg-[#f1f5f9] text-[#0f172a]', btn: 'bg-[#0f172a]' },
            { code: '🛡', name: 'Acko 24x7 Claims & Towing', sub: 'Toll-Free: 1800 266 2256', badge: 'bg-[#eff6ff] text-[#2563eb]', btn: 'bg-[#2563eb]' },
          ].map((h) => (
            <div key={h.name} className="flex items-center gap-[10px]">
              <div className={`w-[36px] h-[36px] rounded-full font-['Lato'] font-bold text-[10px] flex items-center justify-center shrink-0 ${h.badge}`}>
                {h.code}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-['Lato'] font-bold text-[12px] text-[#0f172a] truncate">
                  {h.name}
                </p>
                <p className="font-['Lato'] text-[10px] text-[#64748b] truncate">{h.sub}</p>
              </div>
              <span className={`${h.btn} text-white font-['Lato'] font-bold text-[10px] px-[14px] py-[6px] rounded-full shrink-0`}>
                CALL
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
          Automatic SOS Protection
        </p>
        {[
          ['Crash & Impact Detection', 'Uses accelerometer + helmet BLE', crash, setCrash],
          ['Live GPS Link to Guardians', 'Shares route only during SOS', gps, setGps],
          ['Silent SMS Alert Backup', 'Sends last location if offline', sms, setSms],
        ].map(([t, s, val, fn]) => (
          <div key={t} className="flex items-center justify-between gap-2">
            <div>
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">{t}</p>
              <p className="font-['Lato'] text-[10px] text-[#64748b]">{s}</p>
            </div>
            <Toggle checked={val} onChange={fn} />
          </div>
        ))}
      </div>

      <InfoRowsCard
        title="Nearest Safe Zones"
        rows={[
          ['MIT Campus Security Gate', '350 m | 24x7'],
          ['Kothrud Police Station', '1.8 km | 6 min'],
          ['Sahyadri Hospital ER', '2.4 km | 8 min'],
        ]}
      />

      <button
        onClick={() => setSosSent((v) => !v)}
        className="w-full h-[48px] rounded-[999px] bg-[#ef4444] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer active:scale-[0.98] transition"
      >
        {sosSent ? 'SOS Demo Alert Ready (Tap to Reset)' : 'Trigger 1-Tap Emergency SOS'}
      </button>
      <button className="w-full h-[46px] rounded-[999px] bg-white border border-[#e2e8f0] text-[#334155] font-['Lato'] font-bold text-[12.5px] cursor-pointer">
        + Add Trusted Friend / Roommate
      </button>
    </BlueScreenShell>
  );
}

/* 5. Speed & Signal Alerts (36:3370) */
export function SpeedAlertsScreen({ onBack }) {
  const [toggles, setToggles] = useState({
    city: true,
    school: true,
    redlight: true,
    strap: true,
    brake: false,
  });
  const [style, setStyle] = useState('Gentle Chime');
  const [saved, setSaved] = useState(false);

  return (
    <BlueScreenShell
      title="Speed & Signal Alerts"
      onBack={onBack}
      rightSlot={<div className="w-[45.4px]" />}
    >
      <div
        className="rounded-[20px] p-[16px] text-white flex items-center gap-[14px]"
        style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' }}
      >
        <div className="w-[42px] h-[42px] rounded-full bg-white/20 flex items-center justify-center shrink-0 font-bold">
          ⊘
        </div>
        <div>
          <p className="font-['Lato'] font-bold text-[13.5px]">Real-Time Road Safety Audio</p>
          <p className="font-['Lato'] text-[11px] text-blue-100">
            Audio chimes protect your 95% safety score
          </p>
        </div>
      </div>

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        {[
          ['city', '50', 'City Speed Warning (50 km/h)', 'Chime sounds if exceeding local road limits'],
          ['school', '25', 'School Zone Alert (25 km/h)', 'Auto-triggers within 100m of schools'],
          ['redlight', '●', 'Red Light & Speed Camera Alert', 'Alerts 200m before automated RTO radar'],
          ['strap', '⌒', 'Helmet Chin Strap Warning', 'Vibrates phone if buckle opens while moving'],
          ['brake', '—', 'Harsh Braking Feedback', 'Logs abrupt stops for telemetry coaching'],
        ].map(([key, badge, title, sub]) => (
          <div key={key} className="flex items-center gap-[12px]">
            <div
              className={`w-[32px] h-[32px] rounded-full flex items-center justify-center font-['Lato'] font-bold text-[10px] shrink-0 ${
                key === 'redlight'
                  ? 'bg-[#fef2f2] text-[#ef4444]'
                  : key === 'brake'
                  ? 'bg-[#f1f5f9] text-[#64748b]'
                  : 'bg-[#eff6ff] text-[#2563eb]'
              }`}
            >
              {badge}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">{title}</p>
              <p className="font-['Lato'] text-[10px] text-[#64748b] leading-snug">{sub}</p>
            </div>
            <Toggle
              checked={toggles[key]}
              onChange={(v) => setToggles((p) => ({ ...p, [key]: v }))}
            />
          </div>
        ))}

        <div className="pt-[10px] border-t border-[#f1f5f9] space-y-[8px]">
          <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">Alert Sound Style</p>
          <div className="grid grid-cols-3 gap-[8px]">
            {['Gentle Chime', 'Voice Alert', 'Vibrate Only'].map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`h-[36px] rounded-[12px] font-['Lato'] font-bold text-[11px] transition cursor-pointer ${
                  style === s
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-[#f8fafc] border border-[#e2e8f0] text-[#475569]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <InfoRowsCard
        title="Sensitivity & Schedule"
        rows={[
          ['Vibration Strength', 'Strong (Pocket Mode)'],
          ['Audio Volume', '80% | Helmet Speaker'],
          ['Campus Quiet Hours', '11:00 PM - 6:00 AM', 'text-[#2563eb]'],
          ['Voice Language', 'English / Marathi'],
        ]}
      />

      <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[20px] p-[15px] space-y-[8px]">
        <p className="font-['Lato'] font-bold text-[13px] text-[#065f46]">
          This Week&apos;s Alert Summary
        </p>
        <div className="space-y-[5px] text-[12px] font-['Lato']">
          <div className="flex justify-between">
            <span className="text-[#475569]">Speed Warning Chimes</span>
            <span className="font-bold text-[#1e293b]">3 times</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#475569]">Chin-Strap Reminders</span>
            <span className="font-bold text-[#1e293b]">1 time</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#475569]">Traffic Violations Avoided</span>
            <span className="font-bold text-[#10b981]">0 Violations (Clean)</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }}
        className="w-full h-[48px] rounded-[999px] bg-[#2563eb] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer"
      >
        {saved ? 'Settings Saved ✓' : 'Save Alert Settings'}
      </button>
    </BlueScreenShell>
  );
}

/* 6. Officer Quick Pass (36:3466) */
export function OfficerQuickPassScreen({ onBack }) {
  return (
    <BlueScreenShell
      title="Officer Quick Pass"
      onBack={onBack}
      rightSlot={<div className="w-[45.4px]" />}
    >
      <VerifiedPill label="DYNAMIC PASS 45s LEFT" />

      <div className="bg-white rounded-[24px] p-[18px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[16px]">
        <div className="flex items-center gap-[12px] pb-[12px] border-b border-[#f1f5f9]">
          <IndiaFlag />
          <div>
            <p className="font-['Lato'] font-bold text-[12px] text-[#0f172a]">
              PARIVAHAN UNIFIED PASS
            </p>
            <p className="font-['Lato'] text-[10px] text-[#64748b]">
              Digital Compliance Token | IT Act 2000
            </p>
          </div>
        </div>

        <div className="flex justify-center py-[6px]">
          <img
            src={assetUrl('figma/f6e1fcdc99b79827.png')}
            alt="Parivahan Unified QR"
            className="w-[220px] h-[220px] object-contain"
          />
        </div>
      </div>

      <div className="px-[4px]">
        <p className="font-['Lato'] font-bold text-[9.5px] text-[#94a3b8] tracking-wider">
          REGISTERED RIDER
        </p>
        <p className="font-['Lato'] font-bold text-[15px] text-[#0f172a]">ANANYA RAJESH RATHI</p>
        <p className="font-['Lato'] text-[11px] text-[#64748b]">
          MIT Institute of Design, Pune (B.Des Student)
        </p>
      </div>

      <div className="grid grid-cols-3 gap-[8px]">
        {[
          ['DRIVER DL', 'MCWG Valid'],
          ['VEHICLE RC', 'MH 12 XX 1234'],
          ['INSURANCE', 'Acko Active'],
        ].map(([k, v]) => (
          <div
            key={k}
            className="bg-white rounded-[14px] p-[10px] border border-[#e2e8f0] font-['Lato']"
          >
            <p className="text-[8.5px] font-bold text-[#10b981]">✓ {k}</p>
            <p className="text-[10.5px] font-bold text-[#1e293b] mt-[2px] truncate">{v}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[18px] p-[14px] space-y-[6px]">
        <p className="font-['Lato'] font-bold text-[12.5px] text-[#1e3a8a]">
          Know Your Rights at Checkpoints
        </p>
        <p className="font-['Lato'] text-[11px] text-[#334155]">
          1. Show QR on screen — no need to hand over your phone.
        </p>
        <p className="font-['Lato'] text-[11px] text-[#334155]">
          2. Digital RC, DL & Insurance are valid under MV Act Rule 139.
        </p>
        <p className="font-['Lato'] text-[11px] text-[#334155]">
          3. Cash spot fines without SMS e-Challan are illegal.
        </p>
      </div>

      <InfoRowsCard
        title="Security"
        rows={[
          ['Token Encryption', 'SHA-256 | Rotating 45s', 'text-[#10b981]'],
          ['Offline Availability', 'Cached & Ready', 'text-[#10b981]'],
        ]}
      />

      <div className="grid grid-cols-2 gap-[10px]">
        <button className="h-[46px] rounded-[14px] bg-[#228cff] text-white font-['Lato'] font-bold text-[13px] cursor-pointer">
          Share Pass Link
        </button>
        <button className="h-[46px] rounded-[14px] bg-[#f1f5f9] border border-[#cbd5e1] text-[#1e3a8a] font-['Lato'] font-bold text-[13px] cursor-pointer">
          Save Offline Copy
        </button>
      </div>
    </BlueScreenShell>
  );
}

/* 7. Report Issue (36:3528) */
export function ReportIssueScreen({ onBack }) {
  const [cat, setCat] = useState('bug');
  const [desc, setDesc] = useState('');
  const [diag, setDiag] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  return (
    <BlueScreenShell
      title="Report Issue"
      onBack={onBack}
      rightSlot={<div className="w-[45.4px]" />}
    >
      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
        <div>
          <p className="font-['Lato'] font-bold text-[10px] tracking-wider text-[#94a3b8] mb-[8px]">
            SELECT ISSUE CATEGORY
          </p>
          <div className="grid grid-cols-2 gap-[8px]">
            <button
              onClick={() => setCat('bug')}
              className={`h-[40px] rounded-[12px] font-['Lato'] font-bold text-[12px] cursor-pointer transition ${
                cat === 'bug'
                  ? 'bg-[#2563eb] text-white'
                  : 'bg-[#f8fafc] border border-[#e2e8f0] text-[#475569]'
              }`}
            >
              App Glitch / Bug
            </button>
            <button
              onClick={() => setCat('extortion')}
              className={`h-[40px] rounded-[12px] font-['Lato'] font-bold text-[12px] cursor-pointer transition ${
                cat === 'extortion'
                  ? 'bg-[#ef4444] text-white'
                  : 'bg-[#f8fafc] border border-[#e2e8f0] text-[#475569]'
              }`}
            >
              Police Extortion
            </button>
          </div>
        </div>

        <div className="space-y-[6px]">
          <p className="font-['Lato'] font-bold text-[11.5px] text-[#1e293b]">
            Affected Screen / Feature
          </p>
          <div className="h-[42px] px-[14px] rounded-[12px] bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-between font-['Lato'] font-bold text-[12px] text-[#1e293b]">
            <span>Smart Helmet Bluetooth Sync</span>
            <ChevronDown className="w-4 h-4 text-[#64748b]" />
          </div>
        </div>

        <div className="space-y-[6px]">
          <p className="font-['Lato'] font-bold text-[11.5px] text-[#1e293b]">
            Describe What Happened
          </p>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value.slice(0, 500))}
            rows={4}
            placeholder="e.g. My helmet was buckled securely, but the app showed unstrapped alert at 09:30 AM..."
            className="w-full rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0] p-[12px] font-['Lato'] text-[12px] text-[#1e293b] outline-none resize-none"
          />
          <p className="text-right font-['Lato'] text-[10px] text-[#94a3b8]">{desc.length}/500</p>
        </div>

        <div className="rounded-[16px] border border-dashed border-[#93c5fd] bg-[#eff6ff]/60 p-[12px] flex items-center gap-[12px]">
          <div className="w-[34px] h-[34px] rounded-full bg-[#2563eb] text-white flex items-center justify-center shrink-0">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <p className="font-['Lato'] font-bold text-[12px] text-[#1e3a8a]">
              Attach Screenshot or Audio Log
            </p>
            <p className="font-['Lato'] text-[10px] text-[#64748b]">
              PNG, JPG, or Stop Logger Hash (Max 15MB)
            </p>
          </div>
        </div>

        <label className="flex items-center gap-[10px] cursor-pointer">
          <button
            type="button"
            onClick={() => setDiag((v) => !v)}
            className={`w-[20px] h-[20px] rounded-[6px] flex items-center justify-center ${
              diag ? 'bg-[#2563eb] text-white' : 'border border-slate-300 bg-white'
            }`}
          >
            {diag && <Check className="w-3.5 h-3.5" />}
          </button>
          <span className="font-['Lato'] font-bold text-[11.5px] text-[#1e293b]">
            Include anonymous device diagnostic logs
          </span>
        </label>
      </div>

      <button
        onClick={() => setSubmitted(true)}
        className="w-full h-[48px] rounded-[999px] bg-[#2563eb] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer"
      >
        {submitted ? 'Submitted! Ticket #8912 Created ✓' : 'Submit Report (Ticket #8912)'}
      </button>
      <p className="text-center font-['Lato'] text-[10.5px] text-[#64748b]">
        Reviewed by Niyam Engineering & Legal within 24h
      </p>

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
          Your Recent Support Tickets
        </p>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
              Ticket #8841 | Helmet strap false alert
            </p>
            <p className="font-['Lato'] text-[10px] text-[#64748b]">Updated 2 days ago</p>
          </div>
          <span className="bg-[#ecfdf5] text-[#10b981] font-['Lato'] font-bold text-[9px] px-[9px] py-[3px] rounded-full shrink-0">
            RESOLVED
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 pt-[8px] border-t border-[#f1f5f9]">
          <div>
            <p className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
              Ticket #8792 | Campus QR timeout
            </p>
            <p className="font-['Lato'] text-[10px] text-[#64748b]">Assigned to Tech Team</p>
          </div>
          <span className="bg-[#fffbeb] text-[#d97706] font-['Lato'] font-bold text-[9px] px-[9px] py-[3px] rounded-full shrink-0">
            IN REVIEW
          </span>
        </div>
      </div>

      <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[18px] p-[14px] space-y-[6px] text-[11.5px] font-['Lato']">
        <div className="flex justify-between">
          <span className="text-[#475569]">Bug / App Glitch</span>
          <span className="font-bold text-[#1e293b]">Reply within 24 hours</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#475569]">Police Extortion Reports</span>
          <span className="font-bold text-[#ef4444]">Priority | Under 2 hrs</span>
        </div>
      </div>
    </BlueScreenShell>
  );
}

/* 8. Help & FAQs (36:3593) */
const FAQS = [
  {
    q: 'How does the ₹850 waiver work?',
    a: "When pulled over for no helmet, pass our 1-min road safety quiz. Acko's safety escrow pool pays ₹850 of the ₹1,000 fine directly to RTO. You only pay a ₹150 nominal co-pay!",
  },
  {
    q: 'Is DigiLocker valid for traffic police?',
    a: 'Yes. Under Motor Vehicles Act Rule 139 & IT Act 2000, digital RC, DL, Insurance, and PUC stored in DigiLocker or mParivahan are legally equivalent to physical originals.',
  },
  {
    q: 'How to link Bluetooth Smart Helmet?',
    a: 'Open Profile → My Vehicle & Devices, turn on your helmet sensor, and hold the pairing button until the blue LED blinks.',
  },
  {
    q: 'When can parents see my live GPS?',
    a: 'Your live route is never continuously broadcast. Guardians only receive your GPS link if you trigger Emergency SOS or a crash is detected.',
  },
  {
    q: 'What if I fail the 1-min safety quiz?',
    a: 'You can review the visual explanation cards and retry the safety lesson immediately with no penalty.',
  },
];

export function HelpFaqsScreen({ onBack }) {
  const [openIdx, setOpenIdx] = useState(0);
  const [query, setQuery] = useState('');
  const filtered = FAQS.filter((f) =>
    f.q.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <BlueScreenShell
      title="Help & FAQs"
      onBack={onBack}
      rightSlot={
        <span className="bg-white text-[#2563eb] font-['Lato'] font-bold text-[12px] px-[16px] py-[8px] rounded-full shadow-sm shrink-0">
          Chat
        </span>
      }
    >
      <div className="bg-white rounded-[999px] px-[16px] h-[46px] flex items-center gap-[10px] shadow-sm border border-[#e2e8f0]">
        <Search className="w-4 h-4 text-[#94a3b8] shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g. Acko waiver, QR pass)..."
          className="flex-1 bg-transparent outline-none font-['Lato'] text-[12px] text-[#1e293b] placeholder:text-[#94a3b8]"
        />
      </div>

      <div className="bg-white rounded-[22px] p-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`rounded-[16px] border transition ${
                isOpen
                  ? 'bg-[#eff6ff] border-[#bfdbfe]'
                  : 'bg-[#f8fafc] border-[#e2e8f0]'
              }`}
            >
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-[14px] py-[13px] flex items-center justify-between gap-2 text-left cursor-pointer"
              >
                <span className="font-['Lato'] font-bold text-[12.5px] text-[#1e293b]">
                  {item.q}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#2563eb] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#64748b] shrink-0" />
                )}
              </button>
              {isOpen && (
                <p className="px-[14px] pb-[14px] font-['Lato'] text-[11.5px] text-[#2563eb] leading-relaxed">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[10px]">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">Browse by Topic</p>
        <div className="grid grid-cols-2 gap-[8px]">
          {['Waivers & Fines', 'DigiLocker Setup', 'Smart Helmet BLE', 'Guardian Pay'].map((t) => (
            <div
              key={t}
              className="h-[38px] rounded-[12px] bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center font-['Lato'] font-bold text-[11.5px] text-[#334155]"
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <InfoRowsCard
        title="More Ways to Reach Us"
        rows={[
          ['Student Email Desk', 'support@niyam.app'],
          ['Legal Helpline', 'Mon-Sat | 9 AM - 6 PM'],
          ['Campus Ambassador', 'MIT Pune | Room 204'],
        ]}
      />

      <p className="text-center font-['Lato'] text-[10px] text-[#94a3b8]">
        Live student support, avg. reply &lt; 5 mins
      </p>
      <button className="w-full h-[48px] rounded-[999px] bg-[#2563eb] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer">
        Talk to Student Support Agent (24x7)
      </button>
    </BlueScreenShell>
  );
}

/* 9. Profile Documents Wallet (36:3660) */
export function ProfileDocumentsScreen({
  onBack,
  onOpenDL,
  onOpenRC,
  onOpenPUC,
  onOpenQuickPass,
  onOpenSync,
}) {
  return (
    <BlueScreenShell
      title="Documents"
      onBack={onBack}
      rightSlot={<div className="w-[45.4px]" />}
    >
      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex items-center gap-[14px]">
        <div className="w-[40px] h-[40px] rounded-full bg-[#2563eb] text-white flex items-center justify-center shrink-0">
          <Check className="w-5 h-5" strokeWidth={2.8} />
        </div>
        <div>
          <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e3a8a]">
            DigiLocker Linked & Verified
          </p>
          <p className="font-['Lato'] text-[11px] text-[#64748b]">Aadhaar: •••• •••• 8912</p>
        </div>
      </div>

      <div className="bg-white rounded-[22px] p-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] divide-y divide-[#f1f5f9]">
        <button
          onClick={onOpenDL}
          className="w-full py-[10px] flex items-center gap-[12px] text-left cursor-pointer"
        >
          <IndiaFlag className="w-[34px] h-[22px]" />
          <div className="flex-1 min-w-0 font-['Lato']">
            <p className="font-bold text-[13.5px] text-[#1e293b]">Driving License (DL)</p>
            <p className="text-[11px] text-[#64748b]">MH12 2024091876 &nbsp;MCWG</p>
            <p className="text-[10.5px] italic text-[#64748b] mt-[3px]">Valid till 13 Aug 2044</p>
          </div>
          <span className="bg-[#ecfdf5] text-[#10b981] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[3px] rounded-full shrink-0">
            ACTIVE
          </span>
          <img src={assetUrl('figma/433a815601ff2ffc.svg')} alt="" className="w-[6px] h-[12px]" />
        </button>

        <button
          onClick={onOpenRC}
          className="w-full py-[10px] flex items-center gap-[12px] text-left cursor-pointer"
        >
          <div className="w-[34px] h-[34px] rounded-full bg-[#eff6ff] text-[#2563eb] flex items-center justify-center font-bold text-[12px] shrink-0">
            RC
          </div>
          <div className="flex-1 min-w-0 font-['Lato']">
            <p className="font-bold text-[13.5px] text-[#1e293b]">Vehicle RC</p>
            <p className="text-[11px] text-[#64748b]">MH 12 XX 1234 &nbsp;Activa 6G</p>
            <p className="text-[10.5px] italic text-[#64748b] mt-[3px]">Valid till 13 Aug 2039</p>
          </div>
          <span className="bg-[#ecfdf5] text-[#10b981] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[3px] rounded-full shrink-0">
            ACTIVE
          </span>
          <img src={assetUrl('figma/433a815601ff2ffc.svg')} alt="" className="w-[6px] h-[12px]" />
        </button>
      </div>

      <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
        <p className="font-['Lato'] font-bold text-[13.5px] text-[#1e293b]">
          More Verified Documents
        </p>
        {[
          ['PUC Emission Certificate', 'PUCC-MH12-90412 | Valid Dec 2026', 'VALID', 'bg-[#ecfdf5] text-[#10b981]', onOpenPUC],
          ['Aadhaar Card (e-KYC)', '•••• •••• 8912 • UIDAI Verified', 'VERIFIED', 'bg-[#eff6ff] text-[#2563eb]', null],
          ['MIT College Student ID', 'B.Des | Roll #2025-192', 'ACTIVE', 'bg-[#eff6ff] text-[#2563eb]', null],
        ].map(([title, sub, status, cls, action], idx) => (
          <button
            key={title}
            type="button"
            onClick={() => action && action()}
            className={`w-full flex items-center justify-between gap-2 text-left ${
              action ? 'cursor-pointer' : 'cursor-default'
            } ${idx > 0 ? 'pt-[10px] border-t border-[#f1f5f9]' : ''}`}
          >
            <div>
              <p className="font-['Lato'] font-bold text-[12.5px] text-[#1e293b]">{title}</p>
              <p className="font-['Lato'] text-[10.5px] text-[#64748b]">{sub}</p>
            </div>
            <span className={`font-['Lato'] font-bold text-[9px] px-[10px] py-[3px] rounded-full shrink-0 ${cls}`}>
              {status}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={onOpenSync}
        className="w-full text-left bg-[#eff6ff] border border-[#bfdbfe] rounded-[18px] p-[14px] flex items-center justify-between cursor-pointer"
      >
        <div>
          <p className="font-['Lato'] font-bold text-[12.5px] text-[#1e3a8a]">Auto-Sync Active</p>
          <p className="font-['Lato'] text-[10.5px] text-[#64748b]">Last checked: Today, 11:02 AM</p>
        </div>
        <span className="bg-[#2563eb] text-white font-['Lato'] font-bold text-[9.5px] px-[12px] py-[6px] rounded-full">
          SYNC NOW
        </span>
      </button>

      <div className="bg-white rounded-[20px] p-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[4px]">
        <p className="font-['Lato'] font-bold text-[13px] text-[#1e293b]">Encrypted Offline Vault</p>
        <p className="font-['Lato'] text-[11px] text-[#64748b] leading-snug">
          Works with zero signal at highway checkpoints. Protected by device biometrics & AES-256.
        </p>
      </div>

      <p className="text-center font-['Lato'] text-[10px] text-[#94a3b8]">
        Valid across all states under IT Act 2000 & MV Act 2019
      </p>

      <button
        onClick={onOpenQuickPass}
        className="w-full h-[48px] rounded-[999px] bg-[#2563eb] text-white font-['Lato'] font-bold text-[13.5px] cursor-pointer"
      >
        Show Quick QR Pass to Police
      </button>
    </BlueScreenShell>
  );
}
