import React, { useState } from 'react';
import { Check, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { HomeIndicator, StatusBar } from '../components/StatusBar';
import { IconButtonBack } from '../components/IconButtonBack';
import { assetUrl } from '../utils/assetUrl';

const INTRO_SLIDES = [
  {
    step: 'STEP 1 OF 3',
    title: 'No More Roadside Panic',
    desc: 'Keep your Driving License, RC, Insurance, and PUC verified in DigiLocker. Show a live 45-second QR pass accepted under MV Act Sec 139.',
    pills: ['DigiLocker Sync', 'Offline Ready', 'MV Act Sec 139'],
    image: assetUrl('images/onb-intro-digilocker.jpg'),
    cta: 'Next →',
  },
  {
    step: 'STEP 2 OF 3',
    title: 'Learn Daily, Ride Smarter',
    desc: 'Take quick 1-minute road safety quizzes every day. Master Indian traffic rules, keep your Safety Score high, and protect your 30% Acko renewal discount.',
    pills: ['Daily 1-Min Quizzes', 'Rule Book', '30% Discount Safe'],
    image: assetUrl('images/onb-intro-academy.jpg'),
    cta: 'Next →',
  },
  {
    step: 'STEP 3 OF 3',
    title: 'Earn Rewards, Ride Protected',
    desc: 'Pair your smart helmet or phone sensor to build daily streaks. Redeem Karma points in the Niyam Store for ISI helmets, gloves, and fuel vouchers.',
    pills: ['12-Day Streaks', 'Store Rewards', 'Guardian SOS'],
    image: assetUrl('images/onb-intro-rewards.jpg'),
    cta: 'Get Started →',
  },
];

export function OnboardingScreen({ onFinish, initialStage = 'intro' }) {
  // 'intro' | 'signin' | 'register' | 'setup1' | 'setup2' | 'setup3' | 'setup4'
  const [stage, setStage] = useState(initialStage);
  const [introIdx, setIntroIdx] = useState(0);
  const [showPwd, setShowPwd] = useState(false);
  const [keepSigned, setKeepSigned] = useState(true);
  const [phone, setPhone] = useState('98231 44810');
  const [digiLinked, setDigiLinked] = useState(false);
  const [insLinked, setInsLinked] = useState(false);

  /* 1. Intro Slides 1–3 (90:4493, 90:4539, 90:4579) */
  if (stage === 'intro') {
    const slide = INTRO_SLIDES[introIdx];
    const isLast = introIdx === INTRO_SLIDES.length - 1;

    return (
      <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-[#fafbfd]">
        <div
          className="absolute inset-x-0 top-0 h-[360px] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(214,235,255,0.9) 0%, rgba(240,247,255,0.4) 65%, rgba(250,251,253,0) 100%)',
          }}
        />

        <div className="relative z-10 flex flex-col flex-1">
          <StatusBar dark />

          {/* Header */}
          <div className="flex items-center justify-between px-[20px] pt-[10px]">
            <div className="flex items-center gap-[6px]">
              <img
                src={assetUrl('figma/fc9e080bbc4f16ab.svg')}
                alt="Niyam logo"
                className="w-[25px] h-[24px] object-contain"
              />
              <span className="font-['Lato'] font-bold text-[15px] tracking-[0.06em] text-[#2563eb]">
                NIYAM
              </span>
            </div>
            {!isLast && (
              <button
                onClick={onFinish}
                className="bg-white border border-[#e2e8f0] text-[#475569] font-['Lato'] font-bold text-[12px] px-[14px] py-[5px] rounded-full shadow-sm cursor-pointer"
              >
                Skip
              </button>
            )}
          </div>

          {/* Artwork Card */}
          <div className="px-[20px] pt-[20px]">
            <div className="bg-white rounded-[28px] p-[12px] border border-[#e2e8f0] shadow-[0_6px_22px_rgba(37,99,235,0.08)]">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-[268px] object-contain rounded-[18px] bg-[#f8fbff]"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="px-[22px] pt-[24px] text-center flex flex-col items-center gap-[12px]">
            <span className="bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[10px] tracking-[0.06em] px-[12px] py-[5px] rounded-full">
              {slide.step}
            </span>
            <h1 className="font-['Lato'] font-bold text-[26px] text-[#0f172a] leading-tight">
              {slide.title}
            </h1>
            <p className="font-['Lato'] text-[13px] text-[#475569] leading-relaxed">
              {slide.desc}
            </p>
            <div className="flex flex-wrap justify-center gap-[8px] pt-[4px]">
              {slide.pills.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-[4px] bg-white border border-[#e2e8f0] px-[10px] py-[5px] rounded-full font-['Lato'] font-bold text-[10.5px] text-[#334155] shadow-sm"
                >
                  <Check className="w-3 h-3 text-[#10b981]" strokeWidth={3} />
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Dots + Primary CTA */}
          <div className="mt-auto px-[20px] pt-[16px] pb-[8px] space-y-[16px]">
            <div className="flex items-center justify-center gap-[6px]">
              {INTRO_SLIDES.map((s, i) => (
                <button
                  key={s.step}
                  onClick={() => setIntroIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-[6px] rounded-full transition-all cursor-pointer ${
                    i === introIdx ? 'w-[22px] bg-[#1668e3]' : 'w-[6px] bg-[#cbd5e1]'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                if (isLast) {
                  setStage('setup1');
                } else {
                  setIntroIdx(introIdx + 1);
                }
              }}
              className="w-full h-[52px] rounded-[999px] bg-[#1668e3] hover:bg-[#0b57d0] text-white font-['Lato'] font-bold text-[15px] cursor-pointer shadow-[0_8px_20px_rgba(22,104,227,0.28)] transition"
            >
              {slide.cta}
            </button>

            {isLast ? (
              <button
                onClick={() => setStage('signin')}
                className="w-full text-center font-['Lato'] font-bold text-[12.5px] text-[#2563eb] cursor-pointer"
              >
                Already have an account? Sign In
              </button>
            ) : (
              <p className="text-center font-['Lato'] text-[11px] text-[#94a3b8]">
                Trusted by MIT Pune student riders
              </p>
            )}
          </div>
        </div>

        <HomeIndicator />
      </div>
    );
  }

  /* 2. Auth — Sign In (90:4091) */
  if (stage === 'signin' || stage === 'register') {
    const isRegister = stage === 'register';
    return (
      <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-[#fafbfd]">
        <div
          className="absolute inset-x-0 top-0 h-[360px] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #2589ff 0%, #7ec0ff 55%, rgba(250,251,253,0) 100%)',
          }}
        />

        <div className="relative z-10 flex-1 overflow-y-auto phone-scroll pb-[16px]">
          <StatusBar />

          <div className="px-[20px] pt-[12px]">
            <IconButtonBack onClick={() => setStage('intro')} />
          </div>

          <div className="flex flex-col items-center pt-[14px] pb-[20px] text-center">
            <img
              src={assetUrl('figma/a67cec92bc17f06c.svg')}
              alt="Niyam"
              className="w-[120px] h-[116px] object-contain drop-shadow-sm"
            />
            <h1 className="font-['Lato'] font-bold text-[24px] text-[#475569] mt-[8px]">
              {isRegister ? 'Create Your Account' : 'Welcome back, Rider'}
            </h1>
          </div>

          <div className="px-[20px] space-y-[16px]">
            <div className="bg-white rounded-[24px] p-[18px] shadow-[0_6px_24px_rgba(15,23,42,0.06)] border border-[#e2e8f0] space-y-[14px]">
              {isRegister && (
                <div className="space-y-[6px]">
                  <label className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
                    Full Name
                  </label>
                  <input
                    defaultValue="Ananya Rajesh Rathi"
                    className="w-full h-[46px] px-[14px] rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0] font-['Lato'] text-[13px] text-[#0f172a] outline-none focus:border-[#228cff]"
                  />
                </div>
              )}

              <div className="space-y-[6px]">
                <label className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
                  Email or Mobile
                </label>
                <input
                  defaultValue="ananya.rathi@mitid.edu.in"
                  className="w-full h-[46px] px-[14px] rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0] font-['Lato'] text-[13px] text-[#0f172a] outline-none focus:border-[#228cff]"
                />
              </div>

              <div className="space-y-[6px]">
                <label className="font-['Lato'] font-bold text-[12px] text-[#1e293b]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="w-full h-[46px] pl-[14px] pr-[42px] rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0] font-['Lato'] text-[13px] text-[#0f172a] outline-none focus:border-[#228cff]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label="Toggle password"
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#94a3b8] cursor-pointer"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isRegister && (
                <div className="flex items-center justify-between pt-[2px]">
                  <button
                    type="button"
                    onClick={() => setKeepSigned((v) => !v)}
                    className="flex items-center gap-[8px] cursor-pointer"
                  >
                    <span
                      className={`w-[18px] h-[18px] rounded-[5px] flex items-center justify-center ${
                        keepSigned ? 'bg-[#2563eb] text-white' : 'border border-[#cbd5e1] bg-white'
                      }`}
                    >
                      {keepSigned && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className="font-['Lato'] text-[12px] text-[#334155]">
                      Keep me signed in
                    </span>
                  </button>
                  <span className="font-['Lato'] font-bold text-[12px] text-[#2563eb]">
                    Forgot Password?
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => (isRegister ? setStage('setup1') : onFinish())}
              className="w-full h-[52px] rounded-[999px] bg-[#1668e3] hover:bg-[#0b57d0] text-white font-['Lato'] font-bold text-[15px] cursor-pointer shadow-[0_8px_20px_rgba(22,104,227,0.28)]"
            >
              {isRegister ? 'Create Account & Setup' : 'Sign In'}
            </button>

            <div className="flex items-center gap-[12px] text-[10px] font-['Lato'] font-bold text-[#94a3b8]">
              <div className="flex-1 h-px bg-[#e2e8f0]" />
              <span>OR</span>
              <div className="flex-1 h-px bg-[#e2e8f0]" />
            </div>

            <button
              onClick={() => setStage('setup1')}
              className="w-full h-[48px] rounded-[999px] bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb] font-['Lato'] font-bold text-[13.5px] cursor-pointer"
            >
              Continue with Mobile OTP
            </button>

            <p className="text-center font-['Lato'] text-[12.5px] text-[#64748b]">
              {isRegister ? 'Already have an account? ' : 'New to Niyam? '}
              <button
                onClick={() => setStage(isRegister ? 'signin' : 'register')}
                className="font-bold text-[#2563eb] cursor-pointer"
              >
                {isRegister ? 'Sign In' : 'Create Account'}
              </button>
            </p>

            <p className="text-center font-['Lato'] text-[10.5px] text-[#94a3b8]">
              Secured with UIDAI DigiLocker standards
            </p>
          </div>
        </div>

        <HomeIndicator />
      </div>
    );
  }

  /* 3. Setup Steps 1/4 → 4/4 (including 90:3380 Pair Helmet & Scooter) */
  const setupStepMap = { setup1: 1, setup2: 2, setup3: 3, setup4: 4 };
  const stepNum = setupStepMap[stage] || 4;
  const progressPct = `${stepNum * 25}%`;

  const goBackSetup = () => {
    if (stage === 'setup1') setStage('intro');
    if (stage === 'setup2') setStage('setup1');
    if (stage === 'setup3') setStage('setup2');
    if (stage === 'setup4') setStage('setup3');
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-[#fafbfd]">
      <div
        className="absolute inset-x-0 top-0 h-[320px] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(214,235,255,0.85) 0%, rgba(250,251,253,0) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col flex-1 overflow-y-auto phone-scroll pb-[16px]">
        <StatusBar dark />

        {/* Setup Progress Header */}
        <div className="flex items-center gap-[16px] px-[20px] pt-[12px]">
          <IconButtonBack onClick={goBackSetup} />
          <div className="flex-1 flex flex-col items-center pr-[45px]">
            <span className="font-['Lato'] font-bold text-[10.5px] tracking-[0.06em] text-[#2563eb]">
              STEP {stepNum} OF 4
            </span>
            <div className="w-[136px] h-[5px] rounded-full bg-[#dbeafe] overflow-hidden mt-[6px]">
              <div
                className="h-full rounded-full bg-[#2563eb] transition-all duration-300"
                style={{ width: progressPct }}
              />
            </div>
          </div>
        </div>

        {/* Step Content */}
        {stage === 'setup1' && (
          <div className="px-[20px] pt-[28px] space-y-[20px]">
            <div className="font-['Lato'] space-y-[6px]">
              <h1 className="text-[26px] font-bold text-[#0f172a]">Verify your mobile</h1>
              <p className="text-[13px] text-[#475569] leading-relaxed">
                We&apos;ll send a quick OTP to link your Niyam rider profile and e-Challan alerts.
              </p>
            </div>
            <div className="bg-white rounded-[22px] p-[18px] border border-[#e2e8f0] shadow-sm space-y-[12px]">
              <label className="font-['Lato'] font-bold text-[11.5px] text-[#64748b]">
                MOBILE NUMBER (INDIA)
              </label>
              <div className="flex items-center gap-[10px] h-[48px] px-[14px] rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0]">
                <span className="font-['Lato'] font-bold text-[14px] text-[#0f172a]">+91</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 bg-transparent outline-none font-['Lato'] font-bold text-[15px] text-[#0f172a]"
                />
              </div>
              <p className="font-['Lato'] text-[11px] text-[#10b981] font-bold">
                ✓ Ready for SMS & WhatsApp Guardian alerts
              </p>
            </div>
            <button
              onClick={() => setStage('setup2')}
              className="w-full h-[52px] rounded-[999px] bg-[#1668e3] text-white font-['Lato'] font-bold text-[15px] cursor-pointer shadow-[0_8px_20px_rgba(22,104,227,0.28)]"
            >
              Verify & Continue →
            </button>
          </div>
        )}

        {stage === 'setup2' && (
          <div className="px-[20px] pt-[20px] space-y-[18px]">
            <div className="bg-white rounded-[24px] p-[12px] border border-[#e2e8f0] shadow-sm">
              <img
                src={assetUrl('images/onb-setup-digilocker.jpg')}
                alt="Connect DigiLocker"
                className="w-full h-[180px] object-contain rounded-[16px] bg-[#f8fbff]"
              />
            </div>
            <div className="font-['Lato'] space-y-[6px]">
              <h1 className="text-[24px] font-bold text-[#0f172a]">Connect DigiLocker</h1>
              <p className="text-[12.5px] text-[#475569] leading-relaxed">
                Auto-fetch your Driving License, Vehicle RC, and PUC under MV Act Rule 139.
              </p>
            </div>
            <button
              onClick={() => setDigiLinked(true)}
              className={`w-full h-[46px] rounded-[14px] font-['Lato'] font-bold text-[13.5px] cursor-pointer flex items-center justify-center gap-2 transition ${
                digiLinked
                  ? 'bg-[#ecfdf5] border border-[#6ee7b7] text-[#059669]'
                  : 'bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{digiLinked ? 'DigiLocker Connected ✓' : 'Link Aadhaar e-KYC'}</span>
            </button>
            <button
              onClick={() => setStage('setup3')}
              className="w-full h-[52px] rounded-[999px] bg-[#1668e3] text-white font-['Lato'] font-bold text-[15px] cursor-pointer shadow-[0_8px_20px_rgba(22,104,227,0.28)]"
            >
              Continue to Insurance →
            </button>
          </div>
        )}

        {stage === 'setup3' && (
          <div className="px-[20px] pt-[20px] space-y-[18px]">
            <div className="bg-white rounded-[24px] p-[12px] border border-[#e2e8f0] shadow-sm">
              <img
                src={assetUrl('images/onb-setup-insurance.jpg')}
                alt="Insurance Shield"
                className="w-full h-[180px] object-contain rounded-[16px] bg-[#f8fbff]"
              />
            </div>
            <div className="font-['Lato'] space-y-[6px]">
              <h1 className="text-[24px] font-bold text-[#0f172a]">Activate Acko Shield</h1>
              <p className="text-[12.5px] text-[#475569] leading-relaxed">
                Link policy ACK-9821-3921 to unlock up to 85% (₹850) fine waiver escrow.
              </p>
            </div>
            <button
              onClick={() => setInsLinked(true)}
              className={`w-full h-[46px] rounded-[14px] font-['Lato'] font-bold text-[13.5px] cursor-pointer flex items-center justify-center gap-2 transition ${
                insLinked
                  ? 'bg-[#ecfdf5] border border-[#6ee7b7] text-[#059669]'
                  : 'bg-[#eff6ff] border border-[#bfdbfe] text-[#2563eb]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{insLinked ? 'Acko Shield Connected ✓' : 'Sync Acko Insurance'}</span>
            </button>
            <button
              onClick={() => setStage('setup4')}
              className="w-full h-[52px] rounded-[999px] bg-[#1668e3] text-white font-['Lato'] font-bold text-[15px] cursor-pointer shadow-[0_8px_20px_rgba(22,104,227,0.28)]"
            >
              Pair Helmet & Scooter →
            </button>
          </div>
        )}

        {stage === 'setup4' && (
          <div className="px-[20px] pt-[20px] flex-1 flex flex-col">
            <div className="bg-white rounded-[24px] p-[12px] border border-[#e2e8f0] shadow-sm">
              <img
                src={assetUrl('images/onb-setup-helmet.jpg')}
                alt="Pair helmet and scooter"
                className="w-full h-[186px] object-contain rounded-[16px] bg-[#f8fbff]"
              />
            </div>

            <div className="font-['Lato'] space-y-[6px] pt-[20px]">
              <h1 className="text-[26px] font-bold text-[#0f172a]">Pair helmet & scooter</h1>
              <p className="text-[12.5px] text-[#475569] leading-relaxed">
                Auto-detects when your helmet strap is buckled to start safe-ride streak tracking.
              </p>
            </div>

            <div className="bg-white rounded-[22px] p-[16px] border border-[#e2e8f0] shadow-sm space-y-[12px] mt-[20px]">
              <p className="inline-flex items-center gap-[6px] font-['Lato'] font-bold text-[10px] tracking-[0.05em] text-[#10b981]">
                <span className="w-[7px] h-[7px] rounded-full bg-[#10b981]" />
                2 DEVICES DETECTED NEARBY
              </p>

              <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[16px] p-[12px] flex items-center justify-between gap-2">
                <div className="font-['Lato']">
                  <p className="font-bold text-[12.5px] text-[#0f172a]">
                    Steelbird Smart IoT Helmet
                  </p>
                  <p className="text-[10.5px] text-[#64748b]">
                    BLE 5.2, Battery 88%, Strap Ready
                  </p>
                </div>
                <span className="bg-white text-[#10b981] font-['Lato'] font-bold text-[9px] px-[10px] py-[4px] rounded-full shrink-0">
                  CONNECTED
                </span>
              </div>

              <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[16px] p-[12px] flex items-center justify-between gap-2">
                <div className="font-['Lato']">
                  <p className="font-bold text-[12.5px] text-[#0f172a]">
                    Honda Activa 6G (MH 12 XX 1234)
                  </p>
                  <p className="text-[10.5px] text-[#64748b]">
                    Paired for automatic trip logging
                  </p>
                </div>
                <span className="bg-white text-[#10b981] font-['Lato'] font-bold text-[9px] px-[10px] py-[4px] rounded-full shrink-0">
                  PAIRED
                </span>
              </div>
            </div>

            <div className="mt-auto pt-[28px] space-y-[12px]">
              <button
                onClick={onFinish}
                className="w-full h-[52px] rounded-[999px] bg-[#1668e3] hover:bg-[#0b57d0] text-white font-['Lato'] font-bold text-[15px] cursor-pointer shadow-[0_8px_20px_rgba(22,104,227,0.28)]"
              >
                Finish Setup & Go Home →
              </button>
              <button
                onClick={onFinish}
                className="w-full text-center font-['Lato'] font-bold text-[12px] text-[#2563eb] cursor-pointer"
              >
                No smart helmet? Use Phone Motion Sensor
              </button>
            </div>
          </div>
        )}
      </div>

      <HomeIndicator />
    </div>
  );
}
