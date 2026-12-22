import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Download,
  Info,
  Printer,
  User,
} from 'lucide-react';
import { BlueScreenShell } from '../components/BlueScreenShell';
import { HomeIndicator, StatusBar } from '../components/StatusBar';
import { assetUrl } from '../utils/assetUrl';

const UPI_OPTIONS = [
  { id: 'gpay', label: 'Google Pay', sub: 'Instant (@okaxis)' },
  { id: 'phonepe', label: 'PhonePe', sub: 'UPI Verified' },
  { id: 'other', label: 'Other UPI ID', sub: 'Enter any UPI handle' },
];

export function FinePaymentScreen({ finePaid, onPayFine, onBack }) {
  // 'details' | 'checkout' | 'guardian' | 'success'
  const [step, setStep] = useState(finePaid ? 'success' : 'details');
  const [upi, setUpi] = useState('gpay');
  const [reminded, setReminded] = useState(false);

  /* Step 1: Fine Payment — Challan Details (27:2524) */
  if (step === 'details') {
    return (
      <div className="relative flex-1 flex flex-col overflow-hidden bg-[#fafbfd]">
        <div
          className="absolute left-[-42px] top-[-10px] w-[480px] h-[510px] pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <img
            src={assetUrl('figma/bae88ec7cba335cd.svg')}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <StatusBar />

        <div className="relative z-10 flex items-center justify-between pt-[14px] px-[25px]">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="bg-[#f2f5fd] border border-[#bdc6d8] flex h-[45.6px] w-[45.4px] items-center justify-center rounded-full cursor-pointer active:scale-95 transition"
          >
            <span className="font-['Inter'] text-[20px] text-[#475569] leading-none">←</span>
          </button>
          <button
            aria-label="More options"
            className="h-[45.6px] w-[45.4px] rounded-full cursor-pointer"
          >
            <img src={assetUrl('figma/7880186789b29657.svg')} alt="" className="w-full h-full" />
          </button>
        </div>

        <div className="relative z-10 flex justify-center pt-[26px]">
          <img
            src={assetUrl('figma/4d03c263a5bcaab8.png')}
            alt="Scanned Challan"
            className="w-[270px] h-[240px] object-cover rounded-[8px]"
          />
        </div>

        {/* Bottom Sheet Overlay */}
        <div className="relative z-20 mt-auto bg-white rounded-t-[30px] px-[18px] pt-[12px] pb-[12px] shadow-[0_-10px_30px_rgba(15,23,42,0.12)] flex flex-col gap-[14px]">
          <div className="w-[46px] h-[4.5px] rounded-full bg-[#cbd5e1] mx-auto" />

          <div className="bg-white border border-[#e2e8f0] rounded-[22px] p-[16px] space-y-[12px]">
            <div className="flex items-start justify-between gap-2">
              <div className="font-['Lato']">
                <p className="text-[10px] font-bold tracking-wider text-[#94a3b8]">
                  SEC 129, MV ACT 2019
                </p>
                <h2 className="text-[20px] font-bold text-[#0f172a] leading-tight mt-[2px]">
                  No Helmet
                </h2>
              </div>
              <span className="bg-[#ef4444] text-white font-['Lato'] font-bold text-[11.5px] px-[14px] py-[6px] rounded-full shrink-0">
                Fine: ₹1,000
              </span>
            </div>

            <p className="font-['Lato'] text-[11.5px] text-[#475569] leading-relaxed pb-[10px] border-b border-[#f1f5f9]">
              Statutory requirement: Wearing of protective headgear conforming to BIS standards with
              fastened chin strap.
            </p>

            <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[14px] p-[12px] flex items-start gap-[10px]">
              <div className="w-[18px] h-[18px] rounded-full bg-[#2563eb] text-white flex items-center justify-center shrink-0 mt-[1px]">
                <Info className="w-3 h-3" strokeWidth={2.5} />
              </div>
              <div className="font-['Lato']">
                <p className="font-bold text-[11px] text-[#1e3a8a]">Know Your Citizen Rights:</p>
                <p className="text-[10.5px] text-[#2563eb] leading-snug mt-[1px]">
                  Officer must issue digital e-Challan. Cash spot fines without SMS receipt are
                  illegal.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setStep('checkout')}
            className="w-full h-[50px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14px] cursor-pointer active:scale-[0.99] transition"
          >
            Claim 85% Waiver (Pay ₹150)
          </button>

          <button
            onClick={() => setStep('guardian')}
            className="w-full h-[50px] rounded-[14px] bg-[#f8fafc] border border-[#cbd5e1] text-[#334155] font-['Lato'] font-bold text-[13.5px] flex items-center justify-center gap-[10px] cursor-pointer hover:bg-slate-100 transition"
          >
            <span className="w-[26px] h-[26px] rounded-full bg-[#94a3b8]/40 text-[#475569] flex items-center justify-center">
              <User className="w-3.5 h-3.5" />
            </span>
            <span>Guardian Pay (Ask Parent to Settle)</span>
          </button>

          <HomeIndicator />
        </div>
      </div>
    );
  }

  /* Step 2: Waiver Checkout (35:1647) */
  if (step === 'checkout') {
    return (
      <BlueScreenShell title="Waiver Checkout" onBack={() => setStep('details')}>
        <div className="bg-white rounded-[22px] p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[14px]">
          <div className="flex items-center justify-between gap-2">
            <p className="font-['Lato'] font-bold text-[15px] text-[#0f172a]">
              No Helmet (SEC 129)
            </p>
            <span className="bg-[#ecfdf5] text-[#10b981] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[4px] rounded-full shrink-0">
              85% WAIVER
            </span>
          </div>

          <div className="space-y-[10px] font-['Lato'] text-[13px]">
            <div className="flex justify-between">
              <span className="text-[#64748b]">Original Challan</span>
              <span className="font-bold text-[#0f172a]">₹1,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748b]">Insurance Safety Waiver (85%)</span>
              <span className="font-bold text-[#10b981]">− ₹850</span>
            </div>
          </div>

          <div className="pt-[12px] border-t border-[#f1f5f9] flex items-center justify-between font-['Lato']">
            <span className="text-[13.5px] text-[#475569]">Total Payable Now</span>
            <span className="text-[22px] font-bold text-[#228cff]">₹150</span>
          </div>
        </div>

        <div className="bg-white rounded-[22px] p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
          <p className="font-['Lato'] font-bold text-[14.5px] text-[#0f172a]">Pay via UPI</p>
          <div className="space-y-[10px]">
            {UPI_OPTIONS.map((opt) => {
              const active = upi === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setUpi(opt.id)}
                  className={`w-full px-[14px] py-[13px] rounded-[16px] flex items-center justify-between text-left transition cursor-pointer ${
                    active
                      ? 'bg-[#eff6ff] border-2 border-[#228cff]'
                      : 'bg-[#f8fafc] border border-[#e2e8f0]'
                  }`}
                >
                  <div className="font-['Lato']">
                    <p className="font-bold text-[13.5px] text-[#0f172a]">{opt.label}</p>
                    <p className="text-[11px] text-[#64748b]">{opt.sub}</p>
                  </div>
                  <div
                    className={`w-[20px] h-[20px] rounded-full shrink-0 ${
                      active ? 'bg-[#228cff]' : 'border-2 border-[#cbd5e1] bg-white'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => {
            onPayFine();
            setStep('success');
          }}
          className="w-full h-[50px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14.5px] cursor-pointer active:scale-[0.99] transition shadow-[0_6px_16px_rgba(34,140,255,0.28)]"
        >
          Pay ₹150 Securely
        </button>
      </BlueScreenShell>
    );
  }

  /* Step 3: Guardian Pay Sent (35:1712) */
  if (step === 'guardian') {
    return (
      <BlueScreenShell title="Guardian Pay Sent" onBack={() => setStep('details')}>
        <div className="bg-white rounded-[24px] p-[22px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex flex-col items-center text-center gap-[14px]">
          <div className="w-[82px] h-[82px] rounded-full bg-[#eff6ff] flex items-center justify-center">
            <div className="w-[58px] h-[58px] rounded-full bg-[#228cff] text-white flex items-center justify-center">
              <ArrowUpRight className="w-7 h-7" strokeWidth={2.5} />
            </div>
          </div>

          <div className="font-['Lato'] space-y-[6px]">
            <h2 className="text-[22px] font-bold text-[#0f172a]">Request Sent to Parent</h2>
            <p className="text-[12.5px] text-[#64748b] leading-snug max-w-[260px] mx-auto">
              We notified Rajesh Rathi via SMS & WhatsApp to settle this challan safely.
            </p>
          </div>

          <span className="bg-[#fffbeb] text-[#d97706] font-['Lato'] font-bold text-[10.5px] tracking-wider px-[14px] py-[6px] rounded-full">
            AWAITING APPROVAL (14:58)
          </span>

          <div className="w-full pt-[14px] border-t border-[#f1f5f9] space-y-[12px] text-[12.5px] font-['Lato']">
            {[
              ['Challan ID', 'MH12TP24081648', 'text-[#0f172a]'],
              ['Violation', 'No Helmet (SEC 129)', 'text-[#0f172a]'],
              ['Original Fine', '₹1,000', 'text-[#0f172a]'],
              ['Acko Waiver Applied', '− ₹850', 'text-[#10b981]'],
              ['Parent Pays', '₹150', 'text-[#228cff] text-[15px]'],
            ].map(([k, v, cls]) => (
              <div key={k} className="flex justify-between items-center">
                <span className="text-[#64748b]">{k}</span>
                <span className={`font-bold ${cls}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#eff6ff] border border-[#dbeafe] rounded-[14px] px-[14px] py-[11px] text-center font-['Lato'] text-[11px] text-[#2563eb]">
          No cash changes hands. Digital e-Challan receipt updates automatically once paid.
        </div>

        <button
          onClick={() => setReminded(true)}
          className="w-full h-[50px] rounded-[14px] bg-[#228cff] text-white font-['Lato'] font-bold text-[14px] cursor-pointer"
        >
          {reminded ? 'Reminder Sent ✓' : 'Send Reminder'}
        </button>

        <button
          onClick={onBack}
          className="w-full h-[50px] rounded-[14px] bg-[#f8fafc] border border-[#cbd5e1] text-[#334155] font-['Lato'] font-bold text-[14px] cursor-pointer"
        >
          Back to Home
        </button>
      </BlueScreenShell>
    );
  }

  /* Step 4: Payment Success (27:2592) */
  return (
    <BlueScreenShell title="" onBack={onBack}>
      <div className="bg-white rounded-[24px] p-[22px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex flex-col items-center text-center gap-[14px]">
        <div className="w-[88px] h-[88px] rounded-full bg-[#dcfce7] flex items-center justify-center">
          <div className="w-[64px] h-[64px] rounded-full bg-[#10b981] text-white flex items-center justify-center">
            <Check className="w-8 h-8" strokeWidth={3} />
          </div>
        </div>

        <div className="font-['Lato'] space-y-[4px]">
          <h2 className="text-[24px] font-bold text-[#0f172a]">Payment Success!</h2>
          <p className="text-[12.5px] text-[#94a3b8]">
            Challan MH12TP24081648 legally cleared
          </p>
        </div>

        <div className="w-full pt-[14px] border-t border-[#f1f5f9] space-y-[12px] text-[12.5px] font-['Lato']">
          {[
            ['Transaction ID', 'TXN-98127391', 'text-[#0f172a]'],
            ['Vehicle Number', 'MH-12-XX-1234', 'text-[#0f172a]'],
            ['Challan Amount', '₹1,000', 'text-[#0f172a]'],
            ['Amount Paid (You)', '₹150', 'text-[#228cff]'],
            ['Waiver Applied (Acko)', '₹850', 'text-[#10b981]'],
          ].map(([k, v, cls]) => (
            <div key={k} className="flex justify-between items-center">
              <span className="text-[#64748b]">{k}</span>
              <span className={`font-bold ${cls}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[12px]">
        <button className="h-[46px] rounded-[999px] bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[13px] flex items-center justify-center gap-[8px] cursor-pointer">
          <Download className="w-4 h-4 text-[#0f172a]" />
          <span>Download</span>
        </button>
        <button className="h-[46px] rounded-[999px] bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[13px] flex items-center justify-center gap-[8px] cursor-pointer">
          <Printer className="w-4 h-4 text-[#0f172a]" />
          <span>Print</span>
        </button>
      </div>

      <button
        onClick={onBack}
        className="w-full h-[50px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14.5px] cursor-pointer"
      >
        Back to Home
      </button>
    </BlueScreenShell>
  );
}
