import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, X, QrCode, FileText } from 'lucide-react';
import { DEMO_USER, DOCUMENTS } from '../data/niyamData';
import { PhoneHeader } from '../components/PhoneHeader';

export function DocumentsScreen({ onBack }) {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <div className="flex flex-col h-full bg-[#F5F8FC]">
      <PhoneHeader
        title="Documents Vault"
        subtitle="DigiLocker & Parivahan Synced"
        onBack={onBack}
      />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-4">
        <div className="bg-gradient-to-r from-[#0F172A] to-[#1E3A8A] rounded-[24px] p-4 text-white flex items-center gap-3.5 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#93C5FD]" />
          </div>
          <div className="min-w-0">
            <p className="text-[13.5px] font-black">Roadside Inspection Ready</p>
            <p className="text-[11.5px] text-blue-100 mt-0.5">
              4 verified records for {DEMO_USER.plate}. Legally accepted under MV Rules.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {DOCUMENTS.map((doc) => {
            const warning = doc.status === 'Expiring Soon';
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className="w-full text-left bg-white rounded-[22px] p-4 border border-slate-100 hover:border-[#1677FF] transition shadow-sm cursor-pointer flex items-center gap-3.5"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-[13px] shrink-0 ${
                    warning ? 'bg-amber-100 text-[#B45309]' : 'bg-[#EBF4FF] text-[#1677FF]'
                  }`}
                >
                  {doc.code}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[14.5px] font-black text-[#0F172A] truncate">{doc.title}</p>
                  </div>
                  <p className="text-[12px] font-mono text-[#475569] mt-0.5">{doc.number}</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">Valid till {doc.validTill}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black shrink-0 ${
                    warning ? 'bg-amber-100 text-[#B45309]' : 'bg-[#ECFDF3] text-[#15803D]'
                  }`}
                >
                  {warning ? (
                    <AlertTriangle className="w-3 h-3" />
                  ) : (
                    <CheckCircle2 className="w-3 h-3" />
                  )}
                  {doc.status}
                </span>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-[22px] p-4 border border-dashed border-slate-300 text-center space-y-1">
          <FileText className="w-6 h-6 mx-auto text-[#64748B]" />
          <p className="text-[13px] font-bold text-[#0F172A]">Need to add another vehicle?</p>
          <p className="text-[11.5px] text-[#64748B]">
            Enter your registration number to sync additional RC and PUC records.
          </p>
        </div>
      </div>

      {/* Document Quick Preview Sheet */}
      {selectedDoc && (
        <div
          className="absolute inset-0 bg-[#0F172A]/50 backdrop-blur-[2px] flex items-end z-30"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="w-full bg-white rounded-t-[30px] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-[#1677FF]">
                  {selectedDoc.issuer}
                </p>
                <h3 className="text-[19px] font-black text-[#0F172A]">{selectedDoc.title}</h3>
              </div>
              <button
                onClick={() => setSelectedDoc(null)}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F5F8FC] rounded-2xl p-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Document No.</span>
                <span className="font-mono font-bold text-[#0F172A]">{selectedDoc.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Holder</span>
                <span className="font-bold text-[#0F172A]">{DEMO_USER.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Details</span>
                <span className="font-bold text-[#0F172A]">{selectedDoc.vehicle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Valid Till</span>
                <span className="font-bold text-[#0F172A]">{selectedDoc.validTill}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 bg-white">
              <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                <QrCode className="w-7 h-7" />
              </div>
              <div className="text-[12px]">
                <p className="font-black text-[#0F172A]">Officer Verification QR</p>
                <p className="text-[#64748B]">Show during traffic checks for instant validation.</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedDoc(null)}
              className="w-full py-3 rounded-2xl bg-[#1677FF] text-white font-bold text-[14px] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
