import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Calendar,
  CreditCard,
  Smartphone,
  Building2,
} from 'lucide-react';
import { ACTIVE_FINE, DEMO_USER } from '../data/niyamData';
import { PhoneHeader } from '../components/PhoneHeader';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI (GPay / PhonePe)', subtitle: 'Instant • Zero fee', icon: Smartphone },
  { id: 'card', label: 'Debit / Credit Card', subtitle: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', subtitle: 'All major Indian banks', icon: Building2 },
];

export function FinePaymentScreen({ finePaid, onPayFine, onBack, onOpenAcademy }) {
  const [method, setMethod] = useState('upi');

  if (finePaid) {
    return (
      <div className="flex flex-col h-full bg-[#F5F8FC]">
        <PhoneHeader title="Challan Receipt" subtitle={ACTIVE_FINE.challanId} onBack={onBack} />
        <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-4">
          <div className="bg-white rounded-[26px] p-6 border border-green-200 text-center space-y-3 shadow-sm">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#ECFDF3] text-[#16A34A] flex items-center justify-center">
              <CheckCircle2 className="w-11 h-11" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-[#15803D] text-[10.5px] font-black uppercase tracking-wider">
                Payment Successful
              </span>
              <h2 className="text-[22px] font-black text-[#0F172A] mt-2">
                ₹{ACTIVE_FINE.coPayAmount} Paid • Fine Cleared
              </h2>
              <p className="text-[13px] text-[#475569] mt-1">
                {ACTIVE_FINE.partner} covered ₹{ACTIVE_FINE.waiverAmount} (
                {ACTIVE_FINE.waiverPercent}%) of your ₹{ACTIVE_FINE.originalAmount} challan.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-left text-[12.5px] space-y-2">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Vehicle</span>
                <span className="font-bold text-[#0F172A]">{DEMO_USER.plate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Challan ID</span>
                <span className="font-bold text-[#0F172A]">{ACTIVE_FINE.challanId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Waiver Applied</span>
                <span className="font-bold text-[#16A34A]">-₹{ACTIVE_FINE.waiverAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Co-Pay Settled</span>
                <span className="font-bold text-[#0F172A]">₹{ACTIVE_FINE.coPayAmount}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenAcademy}
            className="w-full py-3.5 rounded-2xl bg-[#1677FF] text-white font-bold text-[14.5px] hover:bg-[#0B57D0] transition cursor-pointer"
          >
            Continue Safety Academy Lessons
          </button>
          <button
            onClick={onBack}
            className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-[#0F172A] font-bold text-[14px] hover:bg-slate-50 transition cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#F5F8FC]">
      <PhoneHeader title="Fine Waiver Checkout" subtitle={ACTIVE_FINE.challanId} onBack={onBack} />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-4">
        {/* Challan Card */}
        <div className="bg-white rounded-[24px] p-4 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[#B45309] text-[10px] font-black uppercase tracking-wider">
                Minor Violation • Eligible
              </span>
              <h2 className="text-[17px] font-black text-[#0F172A] mt-1.5">
                {ACTIVE_FINE.violation}
              </h2>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[11px] text-[#64748B] line-through">₹{ACTIVE_FINE.originalAmount}</p>
              <p className="text-[22px] font-black text-[#1677FF] leading-none">
                ₹{ACTIVE_FINE.coPayAmount}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 text-[12px] text-[#475569]">
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#1677FF] shrink-0" />
              <span>{ACTIVE_FINE.location}</span>
            </p>
            <p className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#1677FF] shrink-0" />
              <span>{ACTIVE_FINE.date}</span>
            </p>
          </div>
        </div>

        {/* Waiver Breakdown */}
        <div className="bg-white rounded-[24px] p-4 border border-blue-100 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2 text-[#1677FF] font-black text-[13.5px]">
            <ShieldCheck className="w-4 h-4" />
            <span>{ACTIVE_FINE.partner} Breakdown</span>
          </div>
          <div className="space-y-2 text-[13px] pt-1">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Original e-Challan</span>
              <span className="font-bold text-[#0F172A]">₹{ACTIVE_FINE.originalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">
                Insurance Waiver ({ACTIVE_FINE.waiverPercent}%)
              </span>
              <span className="font-bold text-[#16A34A]">-₹{ACTIVE_FINE.waiverAmount}</span>
            </div>
            <div className="pt-2 border-t border-dashed border-slate-200 flex justify-between text-[15px]">
              <span className="font-black text-[#0F172A]">Your Co-Pay</span>
              <span className="font-black text-[#1677FF]">₹{ACTIVE_FINE.coPayAmount}</span>
            </div>
          </div>
          <div className="mt-2 px-3 py-2 rounded-xl bg-[#ECFDF3] text-[#15803D] text-[11.5px] font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>You save ₹{ACTIVE_FINE.waiverAmount} with your active Niyam shield.</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-2">
          <h3 className="text-[13.5px] font-black text-[#0F172A] px-1">Select Payment Method</h3>
          <div className="space-y-2">
            {PAYMENT_METHODS.map((pm) => {
              const Icon = pm.icon;
              const active = method === pm.id;
              return (
                <button
                  key={pm.id}
                  onClick={() => setMethod(pm.id)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                    active
                      ? 'bg-[#EBF4FF] border-[#1677FF]'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#1677FF] text-white' : 'bg-slate-100 text-[#475569]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-bold text-[#0F172A]">{pm.label}</p>
                    <p className="text-[11px] text-[#64748B]">{pm.subtitle}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      active ? 'border-[#1677FF]' : 'border-slate-300'
                    }`}
                  >
                    {active && <div className="w-2.5 h-2.5 rounded-full bg-[#1677FF]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-slate-100 shrink-0">
        <button
          onClick={onPayFine}
          className="w-full py-3.5 rounded-2xl bg-[#1677FF] hover:bg-[#0B57D0] active:scale-[0.99] transition text-white font-bold text-[15px] shadow-md shadow-blue-500/20 cursor-pointer"
        >
          Pay Co-Pay ₹{ACTIVE_FINE.coPayAmount} (Demo)
        </button>
        <p className="text-[10.5px] text-center text-[#94A3B8] mt-1.5">
          Interactive demo — no real payment is processed.
        </p>
      </div>
    </div>
  );
}
