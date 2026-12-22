import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ONBOARDING_INTRO, ONBOARDING_SETUP } from '../data/niyamData';
import { HomeIndicator } from '../components/StatusBar';

export function OnboardingScreen({ onFinish }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'setup'
  const [introIdx, setIntroIdx] = useState(0);
  const [setupIdx, setSetupIdx] = useState(0);
  const [doneSteps, setDoneSteps] = useState({});

  if (phase === 'intro') {
    const slide = ONBOARDING_INTRO[introIdx];
    const isLast = introIdx === ONBOARDING_INTRO.length - 1;
    return (
      <div className="flex flex-col h-full bg-white">
        <div className="flex items-center justify-between px-5 pt-2 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#1677FF] text-white flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="font-display text-[20px] tracking-wide text-[#0F172A]">NIYAM</span>
          </div>
          <button
            onClick={onFinish}
            className="text-[13px] font-bold text-[#64748B] hover:text-[#1677FF] cursor-pointer"
          >
            Skip
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-between px-5 pt-3 pb-4 overflow-y-auto phone-scroll">
          <div className="space-y-5">
            <div className="relative w-full aspect-[4/4] rounded-[28px] overflow-hidden bg-[#EBF4FF] border border-blue-100 shadow-sm">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#1677FF] text-[10px] font-black tracking-wider shadow-sm">
                {slide.badge}
              </span>
            </div>

            <div className="space-y-2 text-center px-1">
              <h2 className="text-[26px] font-black text-[#0F172A] leading-tight">
                {slide.title}
              </h2>
              <p className="text-[14px] text-[#475569] leading-relaxed">{slide.subtitle}</p>
            </div>
          </div>

          <div className="space-y-5 pt-6">
            <div className="flex items-center justify-center gap-2">
              {ONBOARDING_INTRO.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIntroIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === introIdx ? 'w-7 bg-[#1677FF]' : 'w-2 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                if (isLast) {
                  setPhase('setup');
                } else {
                  setIntroIdx(introIdx + 1);
                }
              }}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#1677FF] hover:bg-[#0B57D0] active:scale-[0.99] transition text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 cursor-pointer"
            >
              <span>{isLast ? 'Set Up Safety Profile' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <HomeIndicator />
      </div>
    );
  }

  const step = ONBOARDING_SETUP[setupIdx];
  const isDone = Boolean(doneSteps[step.id]);
  const isLastSetup = setupIdx === ONBOARDING_SETUP.length - 1;

  return (
    <div className="flex flex-col h-full bg-[#F5F8FC]">
      <div className="flex items-center justify-between px-5 pt-2 pb-3 bg-white border-b border-slate-100">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#1677FF]">
            Quick Setup {setupIdx + 1} / {ONBOARDING_SETUP.length}
          </p>
          <h2 className="text-[18px] font-black text-[#0F172A]">Activate Your Shield</h2>
        </div>
        <button
          onClick={onFinish}
          className="text-[12px] font-bold text-[#64748B] hover:text-[#1677FF] cursor-pointer"
        >
          Finish later
        </button>
      </div>

      <div className="px-5 pt-3">
        <div className="flex gap-1.5">
          {ONBOARDING_SETUP.map((s, idx) => (
            <div
              key={s.id}
              className={`h-1.5 flex-1 rounded-full transition ${
                idx <= setupIdx ? 'bg-[#1677FF]' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between px-5 py-5 overflow-y-auto phone-scroll">
        <div className="bg-white rounded-[26px] p-4 border border-slate-100 shadow-sm space-y-4">
          <div className="w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-[#EBF4FF]">
            <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-1.5 px-1">
            <h3 className="text-[20px] font-black text-[#0F172A]">{step.title}</h3>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">{step.description}</p>
          </div>
          <button
            onClick={() => setDoneSteps((prev) => ({ ...prev, [step.id]: true }))}
            className={`w-full py-3 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 transition cursor-pointer ${
              isDone
                ? 'bg-[#ECFDF3] text-[#16A34A] border border-green-200'
                : 'bg-[#EBF4FF] text-[#1677FF] hover:bg-blue-100'
            }`}
          >
            {isDone ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified & Ready</span>
              </>
            ) : (
              <span>{step.action}</span>
            )}
          </button>
        </div>

        <div className="pt-5 space-y-2.5">
          <button
            onClick={() => {
              if (isLastSetup) {
                onFinish();
              } else {
                setSetupIdx(setupIdx + 1);
              }
            }}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#1677FF] hover:bg-[#0B57D0] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <span>{isLastSetup ? 'Open Niyam Home' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}
