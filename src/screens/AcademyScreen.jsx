import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ChevronRight,
  Sparkles,
  Clock,
  Award,
  ArrowRight,
} from 'lucide-react';
import { QUIZ_MODULES } from '../data/niyamData';
import { PhoneHeader } from '../components/PhoneHeader';
import { assetUrl } from '../utils/assetUrl';

export function AcademyScreen({
  initialModuleId,
  completedQuizzes,
  onCompleteModule,
  onBack,
}) {
  const [activeModule, setActiveModule] = useState(
    initialModuleId ? QUIZ_MODULES.find((m) => m.id === initialModuleId) || null : null
  );
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const openModule = (mod) => {
    setActiveModule(mod);
    setQuestionIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  // Module Summary / Results Screen
  if (activeModule && finished) {
    const total = activeModule.questions.length;
    const pct = Math.round((score / total) * 100);
    return (
      <div className="flex flex-col h-full bg-[#F5F8FC]">
        <PhoneHeader
          title="Module Complete"
          subtitle={activeModule.title}
          onBack={() => setActiveModule(null)}
        />
        <div className="flex-1 overflow-y-auto phone-scroll p-4 flex flex-col justify-between gap-4">
          <div className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm text-center space-y-4">
            <div className="w-40 h-40 mx-auto rounded-3xl overflow-hidden bg-[#EBF4FF]">
              <img
                src={assetUrl('images/quiz-waiver-shield.jpg')}
                alt="Module shield unlocked"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#ECFDF3] text-[#15803D] text-[11px] font-black uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" /> {pct}% Score
              </span>
              <h2 className="text-[22px] font-black text-[#0F172A] mt-2">
                Great job! You mastered this lesson.
              </h2>
              <p className="text-[13px] text-[#475569] mt-1">
                Answered {score} of {total} correctly. Earned{' '}
                <strong className="text-[#1677FF]">+{activeModule.points} pts</strong> toward your
                Rewards Store balance.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModule(null)}
            className="w-full py-3.5 rounded-2xl bg-[#1677FF] hover:bg-[#0B57D0] text-white font-bold text-[15px] cursor-pointer"
          >
            Back to Safety Academy
          </button>
        </div>
      </div>
    );
  }

  // Active Interactive Question Runner
  if (activeModule) {
    const q = activeModule.questions[questionIdx];
    const total = activeModule.questions.length;
    const answered = selectedOpt !== null;
    const isCorrect = selectedOpt === q.correctIndex;
    const progressPct = Math.round(((questionIdx + (answered ? 1 : 0)) / total) * 100);

    return (
      <div className="flex flex-col h-full bg-[#F5F8FC]">
        <PhoneHeader
          title={`Question ${questionIdx + 1} of ${total}`}
          subtitle={activeModule.title}
          onBack={() => setActiveModule(null)}
        />

        <div className="px-4 pt-2">
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1677FF] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-4">
          <div className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm">
            <div className="h-44 w-full bg-[#EBF4FF]">
              <img src={q.image} alt={q.prompt} className="w-full h-full object-cover object-top" />
            </div>
            <div className="p-4">
              <span className="text-[10.5px] font-black uppercase tracking-wider text-[#1677FF]">
                {activeModule.category}
              </span>
              <h2 className="text-[17px] font-black text-[#0F172A] leading-snug mt-1">
                {q.prompt}
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isPicked = selectedOpt === idx;
              const isRight = idx === q.correctIndex;
              let classes = 'bg-white border-slate-200 text-[#0F172A] hover:border-[#1677FF]';
              if (answered) {
                if (isRight) {
                  classes = 'bg-[#ECFDF3] border-[#16A34A] text-[#14532D]';
                } else if (isPicked && !isRight) {
                  classes = 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]';
                } else {
                  classes = 'bg-slate-50 border-slate-200 text-[#94A3B8]';
                }
              }

              return (
                <button
                  key={opt}
                  disabled={answered}
                  onClick={() => {
                    setSelectedOpt(idx);
                    if (idx === q.correctIndex) {
                      setScore((s) => s + 1);
                    }
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 transition flex items-center justify-between gap-2.5 text-[13.5px] font-semibold cursor-pointer ${classes}`}
                >
                  <span>{opt}</span>
                  {answered && isRight && (
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                  )}
                  {answered && isPicked && !isRight && (
                    <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-2xl p-3.5 border text-[12.5px] leading-relaxed ${
                isCorrect
                  ? 'bg-[#ECFDF3] border-green-200 text-[#14532D]'
                  : 'bg-[#FFFBEB] border-amber-200 text-[#78350F]'
              }`}
            >
              <p className="font-black mb-1">
                {isCorrect ? 'Correct!' : 'Good to know:'}
              </p>
              <p>{q.explanation}</p>
            </div>
          )}
        </div>

        {answered && (
          <div className="p-4 bg-white border-t border-slate-100 shrink-0">
            <button
              onClick={() => {
                if (questionIdx + 1 < total) {
                  setQuestionIdx((i) => i + 1);
                  setSelectedOpt(null);
                } else {
                  onCompleteModule(activeModule.id, activeModule.points);
                  setFinished(true);
                }
              }}
              className="w-full py-3.5 rounded-2xl bg-[#1677FF] hover:bg-[#0B57D0] text-white font-bold text-[15px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{questionIdx + 1 < total ? 'Next Question' : 'View Results'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // Academy Overview List
  const completedCount = Object.values(completedQuizzes).filter(Boolean).length;

  return (
    <div className="flex flex-col h-full bg-[#F5F8FC]">
      <PhoneHeader
        title="Safety Academy"
        subtitle={`${completedCount} of ${QUIZ_MODULES.length} modules completed`}
        onBack={onBack}
      />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-4">
        <div className="bg-gradient-to-br from-[#1677FF] to-[#0B46B0] rounded-[24px] p-4 text-white space-y-2 shadow-sm">
          <p className="text-[10.5px] font-black uppercase tracking-wider text-blue-100">
            Interactive Learning
          </p>
          <h2 className="text-[18px] font-black leading-snug">
            Short visual lessons that build safer riding habits.
          </h2>
          <div className="pt-1 flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FDE047] transition-all"
                style={{ width: `${Math.round((completedCount / QUIZ_MODULES.length) * 100)}%` }}
              />
            </div>
            <span className="text-[11px] font-black">
              {Math.round((completedCount / QUIZ_MODULES.length) * 100)}%
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {QUIZ_MODULES.map((mod) => {
            const done = Boolean(completedQuizzes[mod.id]);
            return (
              <button
                key={mod.id}
                onClick={() => openModule(mod)}
                className="w-full text-left bg-white rounded-[22px] p-3 border border-slate-100 hover:border-[#1677FF] transition shadow-sm flex items-center gap-3 cursor-pointer"
              >
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#EBF4FF] shrink-0">
                  <img src={mod.image} alt={mod.title} className="w-full h-full object-cover" />
                  {done && (
                    <div className="absolute inset-0 bg-[#16A34A]/35 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-white drop-shadow" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#1677FF]">
                      {mod.category}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-[#D97706]">
                      <Sparkles className="w-2.5 h-2.5" /> +{mod.points} pts
                    </span>
                  </div>
                  <p className="text-[14px] font-black text-[#0F172A] leading-snug mt-0.5 truncate">
                    {mod.title}
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] text-[#64748B] mt-1">
                    <Clock className="w-3 h-3" /> {mod.duration}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
