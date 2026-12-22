import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, ChevronRight, Clock, ShieldCheck, X } from 'lucide-react';
import { BlueScreenShell } from '../components/BlueScreenShell';
import { assetUrl } from '../utils/assetUrl';

const ACADEMY_MODULES = [
  {
    id: 'helmet-safety',
    title: 'Helmet Safety & BIS Gear',
    introTitle: 'Helmet Safety & BIS Quiz',
    shortLabel: 'Helmet Safety',
    secTag: 'MV ACT SEC 129',
    durationLabel: '1 MIN',
    meta: '3 Qs | 1 min | +10 pts',
    points: 10,
    image: assetUrl('images/quiz-hero-helmet.jpg'),
    description:
      'Master MV Act Sec 129 helmet fit, pillion rules & night visor clarity.',
    covers: [
      'BIS IS:4151 & Chin-Strap Lock',
      'Pillion Rider Mandate (>4 yrs)',
      'Visor Clarity & Night Riding',
    ],
    questions: [
      {
        image: assetUrl('images/quiz-q1-chinstrap.jpg'),
        secTag: 'MV ACT SEC 129',
        prompt: 'Under MV Act Sec 129, when is a two-wheeler helmet legally compliant?',
        options: [
          'Resting on head with unfastened strap',
          'BIS IS:4151 shell with securely fastened chin strap',
          'Any novelty cap or construction hard-hat',
        ],
        correct: 1,
        explanation:
          'BIS IS:4151 headgear protects against 69% of fatal head impacts. Unfastened straps still incur a ₹1,000 fine.',
      },
      {
        image: assetUrl('images/quiz-q2-pillion.jpg'),
        secTag: 'MV ACT SEC 129',
        prompt: 'Who must wear a BIS-certified helmet on a two-wheeler in Pune?',
        options: [
          'Only the rider',
          'Rider and pillion passenger (above age 4)',
          'Only on highways above 60 km/h',
        ],
        correct: 1,
        explanation:
          'Both the rider and pillion passenger above 4 years must wear BIS-certified helmets on every public road.',
      },
      {
        image: assetUrl('images/quiz-q3-visor.jpg'),
        secTag: 'NIGHT SAFETY',
        prompt: 'Which visor choice is safest for night and monsoon riding?',
        options: [
          'Dark tinted visor to block glare',
          'Optical-grade clear anti-fog visor',
          'No visor while wearing sunglasses',
        ],
        correct: 1,
        explanation:
          'Clear anti-fog visors preserve contrast and protect your eyes from rain and dust in low-light riding.',
      },
    ],
  },
  {
    id: 'lane-signal',
    title: 'Lane & Signal Discipline',
    introTitle: 'Lane & Signal Quiz',
    shortLabel: 'Lane & Signal',
    secTag: 'ROAD RULES',
    durationLabel: '1 MIN',
    meta: '2 Qs, Roundabout & Amber (+10 pts)',
    points: 10,
    image: assetUrl('images/quiz-mod-roundabout.jpg'),
    description:
      'Stay confident at busy Pune circles and late-night flashing amber intersections.',
    covers: [
      'Roundabout Right-of-Way',
      'Flashing Amber Signal Protocol',
    ],
    questions: [
      {
        image: assetUrl('images/quiz-mod-roundabout.jpg'),
        secTag: 'ROUNDABOUT',
        prompt: 'In India, who gets priority when entering a roundabout?',
        options: [
          'Traffic already circulating from your right',
          'Vehicles entering fast from the left',
          'Whichever vehicle honks first',
        ],
        correct: 0,
        explanation:
          'Always slow down and yield to traffic already moving inside the roundabout approaching from your right.',
      },
      {
        image: assetUrl('images/quiz-mod-amber.jpg'),
        secTag: 'SIGNAL RULE',
        prompt: 'What does a flashing amber traffic light instruct riders to do?',
        options: [
          'Speed up before it turns red',
          'Slow down, check both ways, proceed carefully',
          'Stop permanently until green appears',
        ],
        correct: 1,
        explanation:
          'Flashing amber signals caution — reduce speed, yield to pedestrians, and clear the junction safely.',
      },
    ],
  },
  {
    id: 'school-zones',
    title: 'School & Silent Zones',
    introTitle: 'School & Silent Zones Quiz',
    shortLabel: 'School Zones',
    secTag: 'MV ACT SEC 112',
    durationLabel: '1 MIN',
    meta: '1 Q, 25 km/h & No Honking (+10 pts)',
    points: 10,
    image: assetUrl('images/quiz-mod-school.jpg'),
    description:
      'Understand urban speed limits, zebra crossings, and silent-zone etiquette near campuses.',
    covers: ['School Zone 25 km/h Cap'],
    questions: [
      {
        image: assetUrl('images/quiz-mod-school.jpg'),
        secTag: 'MV ACT SEC 112',
        prompt: 'What is the safest approach when riding past a school during dispersal?',
        options: [
          'Keep speed ≤25 km/h, stay alert & avoid honking',
          'Weave past stopped school buses from the left',
          'Maintain 50 km/h using high beam',
        ],
        correct: 0,
        explanation:
          'Children can step onto the road unpredictably — cap speed under 25 km/h and cover your brakes.',
      },
    ],
  },
  {
    id: 'rule-book',
    title: 'MV Act & Rule Book Mastery',
    introTitle: 'MV Act Mastery Quiz',
    shortLabel: 'Rule Book',
    secTag: 'SEC 112, 129 & 139',
    durationLabel: '1 MIN',
    meta: 'Sec 112, 129 & 139 (Completed)',
    points: 10,
    image: assetUrl('images/quiz-mod-braking.jpg'),
    description:
      'Know your legal rights at checkpoints including DigiLocker Rule 139 digital document validity.',
    covers: ['DigiLocker MV Act Rule 139'],
    questions: [
      {
        image: assetUrl('images/quiz-mod-braking.jpg'),
        secTag: 'MV ACT SEC 139',
        prompt: 'Are RC and DL shown inside DigiLocker legally valid nationwide?',
        options: [
          'No, only physical plastic cards are valid',
          'Yes, legally equivalent to originals nationwide',
          'Only valid inside Maharashtra',
        ],
        correct: 1,
        explanation:
          'Under Rule 139 of the Motor Vehicles Rules, DigiLocker & mParivahan documents are legally valid across India.',
      },
    ],
  },
];

const LETTERS = ['A', 'B', 'C', 'D'];

export function AcademyScreen({
  points = 620,
  initialModuleId,
  completedQuizzes,
  onCompleteModule,
  onBack,
}) {
  const initialMod =
    initialModuleId && initialModuleId !== 'roundabout'
      ? ACADEMY_MODULES.find((m) => m.id === initialModuleId) || null
      : initialModuleId === 'roundabout'
      ? ACADEMY_MODULES[1]
      : null;

  // 'hub' | 'intro' | 'question' | 'results'
  const [stage, setStage] = useState(initialMod ? 'intro' : 'hub');
  const [activeMod, setActiveMod] = useState(initialMod || ACADEMY_MODULES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(Date.now());
  const [elapsedSec, setElapsedSec] = useState(48);

  useEffect(() => {
    if (stage === 'question') {
      setStartedAt(Date.now());
    }
  }, [stage === 'question']);

  const openModule = (mod) => {
    setActiveMod(mod);
    setQIdx(0);
    setPicked(null);
    setChecked(false);
    setScore(0);
    setStage('intro');
  };

  /* 4. Quiz Results (86:2437) */
  if (stage === 'results') {
    const total = activeMod.questions.length;
    const pct = Math.round((score / total) * 100);
    const passed = score >= Math.ceil(total * 0.66);
    const nextIdx = ACADEMY_MODULES.findIndex((m) => m.id === activeMod.id) + 1;
    const nextMod = ACADEMY_MODULES[nextIdx % ACADEMY_MODULES.length];
    const earned = passed ? activeMod.points : 0;

    return (
      <BlueScreenShell
        title="Quiz Results"
        onBack={() => setStage('hub')}
        rightSlot={
          <div className="bg-[#f59e0b] text-white font-['Lato'] font-bold text-[10.5px] px-[10px] py-[6px] rounded-full whitespace-nowrap shrink-0">
            ★ {points} pts
          </div>
        }
      >
        <div
          className="rounded-[24px] p-[18px] text-white space-y-[14px] shadow-[0_10px_24px_-4px_rgba(23,112,229,0.42)]"
          style={{ background: 'linear-gradient(145deg, #2589ff 0%, #1668e3 82%)' }}
        >
          <div className="flex items-center gap-[16px]">
            <div className="relative w-[84px] h-[84px] shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 90 90" className="w-full h-full -rotate-90">
                <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="6" />
                <circle
                  cx="45"
                  cy="45"
                  r="38"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${Math.round((pct / 100) * 238.7)} 240`}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <div className="w-[22px] h-[22px] rounded-full bg-[#10b981] border-2 border-white flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                <span className="font-['Lato'] font-bold text-[12px] text-white mt-[3px]">
                  {pct}%
                </span>
              </div>
            </div>

            <div className="font-['Lato'] space-y-[5px]">
              <span className="inline-flex items-center gap-[4px] bg-white/20 px-[9px] py-[3px] rounded-full text-[9px] font-bold tracking-wider">
                <Clock className="w-2.5 h-2.5" /> PASSED IN {elapsedSec} SEC
              </span>
              <p className="text-[20px] font-bold leading-tight">
                {pct === 100 ? 'You nailed it, Ananya!' : passed ? 'Great riding sense!' : 'Good try, review & retry!'}
              </p>
              <p className="text-[11px] text-blue-100 leading-snug">
                {activeMod.shortLabel} Quiz completed. Ready for your next rule.
              </p>
            </div>
          </div>

          <div className="bg-white/15 rounded-[14px] py-[9px] px-[12px] grid grid-cols-3 text-center font-['Lato'] font-bold text-[10.5px] divide-x divide-white/25">
            <span>+{earned} Karma</span>
            <span>13d Streak</span>
            <span>{passed ? 'Badge Earned' : 'Retry Ready'}</span>
          </div>
        </div>

        <div className="bg-white rounded-[22px] p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px] font-['Lato']">
          <div className="flex items-center justify-between">
            <p className="font-bold text-[14.5px] text-[#0f172a]">
              {activeMod.shortLabel} ({activeMod.secTag.replace('MV ACT ', '')})
            </p>
            <span className="bg-[#ecfdf5] text-[#10b981] font-bold text-[9px] px-[9px] py-[3px] rounded-full">
              {score}/{total} CORRECT
            </span>
          </div>
          <div className="flex justify-between text-[12.5px]">
            <span className="text-[#64748b]">Quiz Score</span>
            <span className="font-bold text-[#0f172a]">
              {score} / {total} ({pct}%)
            </span>
          </div>
          <div className="flex justify-between text-[12.5px]">
            <span className="text-[#64748b]">Karma Points Earned</span>
            <span className="font-bold text-[#10b981]">+{earned} pts</span>
          </div>
          <div className="pt-[10px] border-t border-[#f1f5f9] flex justify-between items-center">
            <span className="text-[12.5px] text-[#64748b]">New Balance (Gold Tier)</span>
            <span className="text-[20px] font-bold text-[#228cff]">{points} pts</span>
          </div>
        </div>

        <div className="bg-white rounded-[16px] px-[14px] py-[12px] border border-[#e2e8f0] flex justify-between items-center font-['Lato'] text-[12px]">
          <span className="font-bold text-[#0f172a]">13 Days Streak</span>
          <span className="font-bold text-[#228cff]">{points} / 700 pts (Gold)</span>
        </div>

        <button
          onClick={() => setStage('hub')}
          className="w-full h-[50px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14px] cursor-pointer"
        >
          Save to Rule Book & Finish
        </button>

        <button
          onClick={() => openModule(nextMod)}
          className="w-full h-[50px] rounded-[14px] bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] font-['Lato'] font-bold text-[13.5px] cursor-pointer"
        >
          Next Module: {nextMod.shortLabel} →
        </button>
      </BlueScreenShell>
    );
  }

  /* 3. Interactive Question Screen (86:2178 / 86:2225 / 86:2330) */
  if (stage === 'question') {
    const q = activeMod.questions[qIdx];
    const total = activeMod.questions.length;
    const isCorrect = picked === q.correct;
    const progressPct = Math.round(((qIdx + (checked ? 1 : 0.35)) / total) * 100);

    return (
      <BlueScreenShell
        title={activeMod.introTitle}
        onBack={() => setStage('intro')}
        rightSlot={
          <div className="bg-white rounded-full px-[12px] py-[6px] font-['Lato'] font-bold text-[11px] text-[#228cff] shadow-sm shrink-0">
            {qIdx + 1} / {total}
          </div>
        }
      >
        {/* Progress Bar Card */}
        <div className="bg-white rounded-[18px] p-[12px] shadow-sm border border-[#e2e8f0] space-y-[7px]">
          <div className="flex justify-between items-center font-['Lato'] text-[10px] font-bold tracking-wider">
            <span className="text-[#228cff]">
              QUESTION {qIdx + 1} OF {total}
            </span>
            <span className="text-[#64748b]">{q.secTag}</span>
          </div>
          <div className="h-[6px] rounded-full bg-[#e2e8f0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#10b981] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Prompt + Illustration Card */}
        <div className="bg-white rounded-[22px] p-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] flex items-center gap-[12px]">
          <p className="flex-1 font-['Lato'] font-bold text-[13.5px] text-[#0f172a] leading-snug">
            {q.prompt}
          </p>
          <img
            src={q.image}
            alt="Question scenario"
            className="w-[126px] h-[94px] rounded-[14px] object-cover object-top bg-[#eff6ff] shrink-0"
          />
        </div>

        {/* Answer Options A / B / C */}
        <div className="space-y-[10px]">
          {q.options.map((opt, idx) => {
            const isSelected = picked === idx;
            const isRight = idx === q.correct;

            let cardCls = 'bg-white border border-[#e2e8f0] text-[#334155] hover:border-[#228cff]';
            let circleCls = 'border border-[#cbd5e1] bg-[#f8fafc] text-[#475569]';

            if (!checked && isSelected) {
              cardCls = 'bg-[#eff6ff] border-2 border-[#228cff] text-[#1e3a8a]';
              circleCls = 'bg-[#228cff] text-white';
            } else if (checked) {
              if (isRight) {
                cardCls = 'bg-[#ecfdf5] border-2 border-[#10b981] text-[#065f46]';
                circleCls = 'bg-[#10b981] text-white';
              } else if (isSelected && !isRight) {
                cardCls = 'bg-[#fef2f2] border-2 border-[#ef4444] text-[#7f1d1d]';
                circleCls = 'bg-[#ef4444] text-white';
              } else {
                cardCls = 'bg-[#f8fafc] border border-[#e2e8f0] text-[#94a3b8]';
              }
            }

            return (
              <button
                key={opt}
                disabled={checked}
                onClick={() => setPicked(idx)}
                className={`w-full px-[14px] py-[13px] rounded-[16px] flex items-center gap-[12px] text-left transition cursor-pointer ${cardCls}`}
              >
                <span className={`w-[28px] h-[28px] rounded-full flex items-center justify-center font-['Lato'] font-bold text-[12px] shrink-0 ${circleCls}`}>
                  {LETTERS[idx]}
                </span>
                <span className="flex-1 font-['Lato'] font-bold text-[12.5px] leading-snug">
                  {opt}
                </span>
                {checked && isRight && (
                  <span className="w-[22px] h-[22px] rounded-full bg-[#10b981] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                )}
                {checked && isSelected && !isRight && (
                  <span className="w-[22px] h-[22px] rounded-full bg-[#ef4444] text-white flex items-center justify-center shrink-0">
                    <X className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation Card */}
        {checked && (
          <div
            className={`rounded-[18px] p-[14px] border-2 font-['Lato'] space-y-[6px] ${
              isCorrect
                ? 'bg-[#ecfdf5] border-[#6ee7b7]'
                : 'bg-[#fef2f2] border-[#fca5a5]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-[6px] font-bold text-[12.5px] ${
                  isCorrect ? 'text-[#047857]' : 'text-[#b91c1c]'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Correct! +{activeMod.points} Karma Pts
                  </>
                ) : (
                  <>
                    <X className="w-4 h-4" /> Not quite — here&apos;s why
                  </>
                )}
              </span>
              <span className="bg-white/80 px-[8px] py-[2px] rounded-full font-bold text-[9px] text-[#047857]">
                {q.secTag}
              </span>
            </div>
            <p className="text-[11.5px] text-[#1e293b] leading-relaxed">{q.explanation}</p>
          </div>
        )}

        {/* Primary Action Button */}
        {!checked ? (
          <button
            disabled={picked === null}
            onClick={() => {
              setChecked(true);
              if (picked === q.correct) setScore((s) => s + 1);
            }}
            className={`w-full h-[50px] rounded-[14px] font-['Lato'] font-bold text-[14.5px] transition ${
              picked === null
                ? 'bg-[#cbd5e1] text-white cursor-not-allowed'
                : 'bg-[#228cff] hover:bg-[#1770e5] text-white cursor-pointer shadow-[0_6px_16px_rgba(34,140,255,0.28)]'
            }`}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={() => {
              if (qIdx + 1 < total) {
                setQIdx((i) => i + 1);
                setPicked(null);
                setChecked(false);
              } else {
                const secs = Math.max(12, Math.round((Date.now() - startedAt) / 1000));
                setElapsedSec(secs);
                if (score >= Math.ceil(total * 0.66)) {
                  onCompleteModule(activeMod.id, activeMod.points);
                }
                setStage('results');
              }
            }}
            className="w-full h-[50px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14.5px] cursor-pointer shadow-[0_6px_16px_rgba(34,140,255,0.28)]"
          >
            {qIdx + 1 < total ? `Next Question (${qIdx + 2}/${total}) →` : 'See Quiz Results →'}
          </button>
        )}
      </BlueScreenShell>
    );
  }

  /* 2. Module Intro (86:2122) */
  if (stage === 'intro') {
    const total = activeMod.questions.length;
    return (
      <BlueScreenShell title={activeMod.introTitle} onBack={() => setStage('hub')}>
        <div className="bg-white rounded-[24px] p-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
          <img
            src={activeMod.image}
            alt={activeMod.title}
            className="w-full h-[180px] rounded-[16px] object-cover bg-[#eff6ff]"
          />
          <div className="flex flex-wrap gap-[6px]">
            <span className="bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[4px] rounded-full">
              {activeMod.durationLabel}
            </span>
            <span className="bg-[#f1f5f9] text-[#334155] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[4px] rounded-full">
              {total} {total === 1 ? 'QUESTION' : 'QUESTIONS'}
            </span>
            <span className="bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[4px] rounded-full">
              +{activeMod.points} KARMA
            </span>
          </div>
          <div className="font-['Lato'] space-y-[4px]">
            <h2 className="text-[20px] font-bold text-[#0f172a]">{activeMod.introTitle}</h2>
            <p className="text-[12px] text-[#475569] leading-snug">{activeMod.description}</p>
          </div>
        </div>

        <div className="bg-white rounded-[22px] p-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#e2e8f0] space-y-[12px]">
          <p className="font-['Lato'] font-bold text-[13.5px] text-[#0f172a]">
            What You&apos;ll Cover
          </p>
          {activeMod.covers.map((item, idx) => (
            <div key={item} className="flex items-center gap-[12px]">
              <span className="w-[26px] h-[26px] rounded-[8px] bg-[#eff6ff] text-[#2563eb] font-['Lato'] font-bold text-[10.5px] flex items-center justify-center shrink-0">
                0{idx + 1}
              </span>
              <span className="font-['Lato'] font-bold text-[12.5px] text-[#1e293b]">{item}</span>
            </div>
          ))}
        </div>

        <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-[16px] p-[12px] flex items-center gap-[10px]">
          <ShieldCheck className="w-4 h-4 text-[#2563eb] shrink-0" />
          <p className="font-['Lato'] text-[11px] text-[#1e3a8a] leading-snug">
            Score {Math.ceil(total * 0.66)}/{total} or higher to earn +{activeMod.points} Karma Pts
            and advance your 12-day streak.
          </p>
        </div>

        <button
          onClick={() => {
            setQIdx(0);
            setPicked(null);
            setChecked(false);
            setScore(0);
            setStage('question');
          }}
          className="w-full h-[50px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14.5px] cursor-pointer shadow-[0_6px_16px_rgba(34,140,255,0.28)]"
        >
          Begin Quiz: Question 1 of {total}
        </button>
      </BlueScreenShell>
    );
  }

  /* 1. Safety Academy Hub (86:2038) */
  return (
    <BlueScreenShell
      title="Niyam Safety Academy"
      onBack={onBack}
      rightSlot={
        <div className="bg-[#f59e0b] text-white font-['Lato'] font-bold text-[10.5px] px-[10px] py-[6px] rounded-full whitespace-nowrap shrink-0">
          ★ {points} pts
        </div>
      }
    >
      {/* Streak / Safety / Tier Strip */}
      <div className="bg-white rounded-[999px] px-[14px] py-[10px] shadow-sm border border-[#e2e8f0] flex items-center justify-between text-[10.5px] font-['Lato'] font-bold">
        <span className="text-[#1e293b]">🔥 12 Days Streak</span>
        <span className="text-[#10b981]">🛡 95% Safety</span>
        <span className="text-[#2563eb]">Gold ({points}/700)</span>
      </div>

      {/* Featured Module Card */}
      <div className="bg-white rounded-[24px] p-[16px] shadow-[0_4px_16px_rgba(15,23,42,0.08)] border border-[#e2e8f0] space-y-[14px]">
        <span className="inline-flex items-center gap-[5px] bg-[#fff7ed] text-[#1e3a8a] font-['Lato'] font-bold text-[9.5px] px-[10px] py-[4px] rounded-full tracking-wider">
          ▲ FEATURED MODULE · TODAY&apos;S LESSON
        </span>

        <div className="flex items-center gap-[12px]">
          <img
            src={ACADEMY_MODULES[0].image}
            alt={ACADEMY_MODULES[0].title}
            className="w-[122px] h-[82px] rounded-[14px] object-cover bg-[#eff6ff] shrink-0"
          />
          <div className="font-['Lato'] space-y-[4px]">
            <h2 className="text-[15.5px] font-bold text-[#0f172a] leading-tight">
              {ACADEMY_MODULES[0].title}
            </h2>
            <p className="text-[10.5px] text-[#64748b] leading-snug">
              Complete 3 quick Qs for +10 Karma Pts & keep your 12-day streak alive
            </p>
          </div>
        </div>

        <button
          onClick={() => openModule(ACADEMY_MODULES[0])}
          className="w-full h-[48px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14px] cursor-pointer active:scale-[0.99] transition"
        >
          Start Safety Quiz →
        </button>
      </div>

      {/* Module List */}
      <div className="flex items-center justify-between px-[2px]">
        <p className="font-['Lato'] font-bold text-[14px] text-[#0f172a]">
          Traffic Safety Modules
        </p>
        <span className="font-['Lato'] font-bold text-[11px] text-[#228cff]">
          {ACADEMY_MODULES.length} Modules
        </span>
      </div>

      <div className="space-y-[10px]">
        {ACADEMY_MODULES.map((mod) => {
          const isDone = Boolean(completedQuizzes?.[mod.id]) || mod.id === 'rule-book';
          return (
            <button
              key={mod.id}
              onClick={() => openModule(mod)}
              className="w-full bg-white rounded-[18px] p-[10px] border border-[#e2e8f0] shadow-sm hover:border-[#228cff] transition flex items-center gap-[12px] text-left cursor-pointer"
            >
              <img
                src={mod.image}
                alt={mod.title}
                className="w-[64px] h-[44px] rounded-[10px] object-cover bg-[#eff6ff] shrink-0"
              />
              <div className="flex-1 min-w-0 font-['Lato']">
                <p className="font-bold text-[12.5px] text-[#0f172a] truncate">{mod.title}</p>
                <p className="text-[10px] text-[#64748b] truncate">{mod.meta}</p>
              </div>
              <span
                className={`font-['Lato'] font-bold text-[9px] px-[9px] py-[4px] rounded-full shrink-0 ${
                  isDone
                    ? 'bg-[#eff6ff] text-[#2563eb]'
                    : 'bg-[#eff6ff] text-[#228cff]'
                }`}
              >
                {isDone ? 'DONE' : 'START'}
              </span>
              <ChevronRight className="w-4 h-4 text-[#94a3b8] shrink-0" />
            </button>
          );
        })}
      </div>
    </BlueScreenShell>
  );
}
