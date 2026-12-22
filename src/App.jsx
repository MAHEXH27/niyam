import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { DEMO_USER, QUIZ_MODULES } from './data/niyamData';
import { StatusBar } from './components/StatusBar';
import { BottomNav } from './components/BottomNav';
import { IPhoneFrame } from './components/IPhoneFrame';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ScanScreen } from './screens/ScanScreen';
import { StatsScreen } from './screens/StatsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { FinePaymentScreen } from './screens/FinePaymentScreen';
import { DocumentsScreen } from './screens/DocumentsScreen';
import { StoreScreen } from './screens/StoreScreen';
import { AcademyScreen } from './screens/AcademyScreen';
import {
  DrivingLicenseScreen,
  VehicleRegistrationScreen,
  InsuranceScreen,
  EmergencyContactsScreen,
  SpeedAlertsScreen,
  OfficerQuickPassScreen,
  ReportIssueScreen,
  HelpFaqsScreen,
  ProfileDocumentsScreen,
} from './screens/ProfileSubScreens';
import {
  PucCertificateScreen,
  SyncDocumentSheet,
  ShareOptionsSheet,
  DigiLockerWalletSheet,
} from './screens/DocumentSubScreens';
import { StreakScreen } from './screens/StreakScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { InviteFriendsSheet } from './components/ActionSheets';

const STORAGE_KEY = 'niyam_app_state_v1';

const INITIAL_COMPLETED = QUIZ_MODULES.reduce((acc, m) => {
  if (m.completedByDefault) acc[m.id] = true;
  return acc;
}, {});

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function App() {
  const saved = loadSavedState();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStartStage, setOnboardingStartStage] = useState('intro');
  const [view, setView] = useState('home'); // home | scan | stats | profile | fine | docs | store | academy | streak
  const [points, setPoints] = useState(
    typeof saved?.points === 'number' ? saved.points : DEMO_USER.points
  );
  const [finePaid, setFinePaid] = useState(Boolean(saved?.finePaid));
  const [completedQuizzes, setCompletedQuizzes] = useState(
    saved?.completedQuizzes && typeof saved.completedQuizzes === 'object'
      ? saved.completedQuizzes
      : INITIAL_COMPLETED
  );
  const [academyModuleId, setAcademyModuleId] = useState(null);
  const [showSyncSheet, setShowSyncSheet] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [showWalletSheet, setShowWalletSheet] = useState(false);
  const [showInvite, setShowInvite] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ points, finePaid, completedQuizzes })
      );
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [points, finePaid, completedQuizzes]);

  const handleResetDemo = () => {
    setPoints(DEMO_USER.points);
    setFinePaid(false);
    setCompletedQuizzes(INITIAL_COMPLETED);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleSignOut = () => {
    handleResetDemo();
    setOnboardingStartStage('signin');
    setShowOnboarding(true);
    setView('home');
  };

  const handleCompleteModule = (moduleId, earnedPts) => {
    setCompletedQuizzes((prev) => {
      if (prev[moduleId]) return prev;
      setPoints((p) => p + earnedPts);
      return { ...prev, [moduleId]: true };
    });
  };

  const handleRedeemPoints = (cost) => {
    setPoints((p) => Math.max(0, p - cost));
  };

  const handleNavigate = (target) => {
    if (target === 'academy') setAcademyModuleId(null);
    if (target === 'docs' && view === 'home') {
      setShowWalletSheet(true);
      return;
    }
    if (target === 'streak') {
      setView('streak');
      return;
    }
    setView(target);
  };

  const isMainTab = ['home', 'scan', 'stats', 'profile'].includes(view);
  const isBlueShellView =
    view.startsWith('profile-') ||
    view === 'docs' ||
    view === 'streak' ||
    view === 'fine' ||
    view === 'store' ||
    view === 'academy' ||
    view === 'notifications';
  const statusDark = view === 'scan' && !showOnboarding;

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row items-center justify-center sm:py-8 sm:px-6 gap-10">
      {/* Desktop Showcase Sidebar */}
      <aside className="hidden lg:flex flex-col max-w-sm space-y-4 text-left">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm text-[#1677FF] text-[12px] font-black">
          <ShieldCheck className="w-4 h-4" />
          <span>Open-Source Interactive Prototype</span>
        </div>
        <h1 className="font-display text-[54px] leading-none text-[#0F172A]">NIYAM</h1>
        <p className="text-[15px] text-[#475569] leading-relaxed">
          A civic road-safety app built for Indian two-wheeler riders. Keep DigiLocker docs ready,
          unlock up to <strong>85% insurance co-pay waivers</strong> on minor challans, build daily
          safe-riding streaks, and redeem rewards gear.
        </p>
        <div className="grid grid-cols-2 gap-2.5 pt-2 text-[12.5px]">
          {[
            ['Home Dashboard', () => { setShowOnboarding(false); setView('home'); }],
            ['Safety Academy', () => { setShowOnboarding(false); setAcademyModuleId(null); setView('academy'); }],
            ['Rewards Store', () => { setShowOnboarding(false); setView('store'); }],
            ['Fine Waiver Flow', () => { setShowOnboarding(false); setView('fine'); }],
            ['Documents Vault', () => { setShowOnboarding(false); setView('docs'); }],
            ['Onboarding Tour', () => { setOnboardingStartStage('intro'); setShowOnboarding(true); }],
          ].map(([label, action]) => (
            <button
              key={label}
              onClick={action}
              className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#1677FF] hover:text-white border border-slate-200 hover:border-[#1677FF] text-[#0F172A] font-bold text-left transition shadow-sm cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-[12px] text-[#64748B] pt-1">
          Designed & built by Mahesh Peetharam Chhariya • Demo data only (no real payments or API
          calls).
        </p>
      </aside>

      {/* Mobile App Frame (Realistic Titanium iPhone on desktop, full screen on phones) */}
      <IPhoneFrame>
        {!isMainTab && !isBlueShellView && !showOnboarding && <StatusBar dark />}

        {showOnboarding ? (
          <OnboardingScreen
            key={onboardingStartStage}
            initialStage={onboardingStartStage}
            onFinish={() => {
              setShowOnboarding(false);
              setView('home');
            }}
          />
        ) : (
          <>
            {view === 'home' && (
              <HomeScreen
                points={points}
                streakDays={DEMO_USER.streakDays}
                finePaid={finePaid}
                completedQuizzes={completedQuizzes}
                onNavigate={handleNavigate}
                onOpenQuizModule={(id) => {
                  setAcademyModuleId(id);
                  setView('academy');
                }}
                onOpenNotifications={() => setView('notifications')}
              />
            )}

            {view === 'scan' && (
              <ScanScreen
                onOpenDocs={() => setView('docs')}
                onOpenFine={() => setView('fine')}
                onBack={() => setView('home')}
              />
            )}

            {view === 'streak' && (
              <StreakScreen
                points={points}
                streakDays={DEMO_USER.streakDays}
                onBack={() => setView('home')}
                onOpenQuizModule={(id) => {
                  setAcademyModuleId(id);
                  setView('academy');
                }}
              />
            )}

            {view === 'stats' && (
              <StatsScreen
                streakDays={DEMO_USER.streakDays}
                points={points}
                onBack={() => setView('home')}
                onNavigate={handleNavigate}
              />
            )}

            {view === 'profile' && (
              <ProfileScreen
                points={points}
                streakDays={DEMO_USER.streakDays}
                onNavigate={handleNavigate}
                onOpenInvite={() => setShowInvite(true)}
                onSignOut={handleSignOut}
                onBack={() => setView('home')}
              />
            )}

            {view === 'fine' && (
              <FinePaymentScreen
                finePaid={finePaid}
                onPayFine={() => setFinePaid(true)}
                onBack={() => setView('home')}
                onOpenAcademy={() => {
                  setAcademyModuleId(null);
                  setView('academy');
                }}
              />
            )}

            {view === 'docs' && (
              <ProfileDocumentsScreen
                onBack={() => setView('home')}
                onOpenDL={() => setView('profile-dl')}
                onOpenRC={() => setView('profile-rc')}
                onOpenPUC={() => setView('profile-puc')}
                onOpenQuickPass={() => setView('profile-pass')}
                onOpenSync={() => setShowSyncSheet(true)}
              />
            )}

            {view === 'profile-docs' && (
              <ProfileDocumentsScreen
                onBack={() => setView('profile')}
                onOpenDL={() => setView('profile-dl')}
                onOpenRC={() => setView('profile-rc')}
                onOpenPUC={() => setView('profile-puc')}
                onOpenQuickPass={() => setView('profile-pass')}
                onOpenSync={() => setShowSyncSheet(true)}
              />
            )}

            {view === 'profile-dl' && (
              <DrivingLicenseScreen
                onBack={() => setView('profile-docs')}
                onOpenQuickPass={() => setView('profile-pass')}
                onOpenShare={() => setShowShareSheet(true)}
              />
            )}

            {view === 'profile-puc' && (
              <PucCertificateScreen
                onBack={() => setView('profile-docs')}
                onOpenShare={() => setShowShareSheet(true)}
              />
            )}

            {view === 'profile-rc' && (
              <VehicleRegistrationScreen
                onBack={() => setView('profile-docs')}
                onOpenQuickPass={() => setView('profile-pass')}
              />
            )}

            {view === 'profile-insurance' && (
              <InsuranceScreen onBack={() => setView('profile')} />
            )}

            {view === 'profile-emergency' && (
              <EmergencyContactsScreen onBack={() => setView('profile')} />
            )}

            {view === 'profile-alerts' && (
              <SpeedAlertsScreen onBack={() => setView('profile')} />
            )}

            {view === 'profile-pass' && (
              <OfficerQuickPassScreen onBack={() => setView('profile-docs')} />
            )}

            {view === 'profile-report' && (
              <ReportIssueScreen onBack={() => setView('profile')} />
            )}

            {view === 'profile-help' && (
              <HelpFaqsScreen onBack={() => setView('profile')} />
            )}

            {view === 'store' && (
              <StoreScreen
                points={points}
                onRedeemPoints={handleRedeemPoints}
                onBack={() => setView('home')}
                onOpenQuiz={() => {
                  setAcademyModuleId(null);
                  setView('academy');
                }}
              />
            )}

            {view === 'notifications' && (
              <NotificationsScreen
                onBack={() => setView('home')}
                onNavigate={handleNavigate}
              />
            )}

            {view === 'academy' && (
              <AcademyScreen
                points={points}
                initialModuleId={academyModuleId}
                completedQuizzes={completedQuizzes}
                onCompleteModule={handleCompleteModule}
                onBack={() => setView('home')}
              />
            )}

            {isMainTab && <BottomNav activeTab={view} onSelectTab={handleNavigate} />}

            {showWalletSheet && (
              <DigiLockerWalletSheet
                onClose={() => setShowWalletSheet(false)}
                onOpenDL={() => {
                  setShowWalletSheet(false);
                  setView('profile-dl');
                }}
                onOpenRC={() => {
                  setShowWalletSheet(false);
                  setView('profile-rc');
                }}
                onOpenInsurance={() => {
                  setShowWalletSheet(false);
                  setView('profile-insurance');
                }}
                onOpenPUC={() => {
                  setShowWalletSheet(false);
                  setView('profile-puc');
                }}
                onOpenAllDocs={() => {
                  setShowWalletSheet(false);
                  setView('docs');
                }}
                onOpenQuickPass={() => {
                  setShowWalletSheet(false);
                  setView('profile-pass');
                }}
                onOpenSync={() => {
                  setShowWalletSheet(false);
                  setShowSyncSheet(true);
                }}
              />
            )}

            {showSyncSheet && <SyncDocumentSheet onClose={() => setShowSyncSheet(false)} />}
            {showInvite && <InviteFriendsSheet onClose={() => setShowInvite(false)} />}
            {showShareSheet && (
              <ShareOptionsSheet
                docLabel={
                  view === 'profile-puc'
                    ? 'PUC Certificate - PUCC-MH12-90412'
                    : 'Driving License (DL) - MH12 2024091876'
                }
                onClose={() => setShowShareSheet(false)}
              />
            )}
          </>
        )}
      </IPhoneFrame>
    </div>
  );
}

export default App;
