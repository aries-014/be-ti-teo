import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarHeart,
  Crown,
  Footprints,
  HeartPulse,
  Home,
  Settings,
  Users,
} from 'lucide-react';
import { BabyTrackerTab } from './components/BabyTrackerTab';
import { DashboardTab } from './components/DashboardTab';
import { FamilySharedView } from './components/FamilySharedView';
import { FamilyTab } from './components/FamilyTab';
import { HandbookTab } from './components/HandbookTab';
import { HealthTab } from './components/HealthTab';
import { OnboardingModal } from './components/OnboardingModal';
import { ScheduleTab } from './components/ScheduleTab';
import { SettingsTab } from './components/SettingsTab';
import type {
  AppSettings,
  BellyGrowthRecord,
  ChecklistItem,
  ContractionRecord,
  FamilyMember,
  FamilyPhoto,
  FamilySharedSnapshot,
  FamilyShareSettings,
  HealthLog,
  JoinedFamilySession,
  KickSession,
  PregnancyAppState,
  PregnancyProfile,
  PremiumPackageState,
  PrenatalMilestone,
  SupplementItem,
  UltrasoundPhoto,
} from './types/pregnancy';
import { THEME_OPTIONS, UI_COPY } from './utils/appPreferences';
import { LanguageProvider } from './utils/i18n';
import { buildFamilySnapshot, parseShareHash } from './utils/familyShare';
import {
  deleteRoomPhoto,
  parseRoomHash,
  removeRoomMember,
  syncMomSnapshotOnly,
  uploadRoomPhoto,
  upsertRoomMember,
} from './utils/firebaseSync';
import { formatLocalDate } from './utils/pregnancyCalc';
import {
  createDemoState,
  createInitialState,
  DEFAULT_APP_SETTINGS,
  loadAppState,
  saveAppState,
} from './utils/storage';

type NavTabId = 'overview' | 'health' | 'tracker' | 'schedule' | 'family' | 'handbook';
type TabId = NavTabId | 'settings';

const NAV_ITEMS: { id: NavTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Tổng quan', icon: Home },
  { id: 'health', label: 'Sức khỏe', icon: HeartPulse },
  { id: 'tracker', label: 'Bé yêu', icon: Footprints },
  { id: 'schedule', label: 'Lịch khám', icon: CalendarHeart },
  { id: 'family', label: 'Gia đình', icon: Users },
  { id: 'handbook', label: 'Cẩm nang', icon: BookOpen },
];

export function App() {
  const [state, setState] = useState<PregnancyAppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [previousTab, setPreviousTab] = useState<NavTabId>('overview');
  const [editingProfile, setEditingProfile] = useState(false);
  const [sharedFromUrl, setSharedFromUrl] = useState<FamilySharedSnapshot | null>(() =>
    typeof window !== 'undefined' ? parseShareHash(window.location.hash) : null
  );
  const [pendingRoomCode, setPendingRoomCode] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseRoomHash(window.location.hash) : null
  );
  const [previewSnapshot, setPreviewSnapshot] = useState<FamilySharedSnapshot | null>(null);
  const lastSyncedSnapshotJsonRef = useRef<string>('');

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const activeAppSettings = state.appSettings ?? DEFAULT_APP_SETTINGS;
  const uiCopy = UI_COPY[activeAppSettings.language];
  const isPremium = Boolean(state.premiumPackage?.isPremium);
  const wrapLang = (node: React.ReactNode) => (
    <LanguageProvider language={activeAppSettings.language}>{node}</LanguageProvider>
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', activeAppSettings.theme);
    const metaTheme = THEME_OPTIONS.find((t) => t.id === activeAppSettings.theme);
    const metaEl = document.querySelector('meta[name="theme-color"]');
    if (metaEl && metaTheme) {
      metaEl.setAttribute('content', metaTheme.metaThemeColor);
    }
  }, [activeAppSettings.theme]);

  useEffect(() => {
    const onHashChange = () => {
      setSharedFromUrl(parseShareHash(window.location.hash));
      const nextRoom = parseRoomHash(window.location.hash);
      if (nextRoom) {
        setPendingRoomCode(nextRoom);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Automatically push Mom's latest snapshot to her live Firebase Family Room when data changes
  const momLiveSnapshot = useMemo(
    () => (state.profile && state.familyRoomCode ? buildFamilySnapshot(state) : null),
    [state]
  );

  useEffect(() => {
    const code = state.familyRoomCode;
    if (!code || !momLiveSnapshot) return;
    const comparable = JSON.stringify({
      ...momLiveSnapshot,
      sharedAt: '',
    });
    if (comparable === lastSyncedSnapshotJsonRef.current) return;

    const timer = window.setTimeout(() => {
      syncMomSnapshotOnly(code, momLiveSnapshot)
        .then(() => {
          lastSyncedSnapshotJsonRef.current = comparable;
        })
        .catch(() => {
          // Ignore offline errors; FamilyTab allows manual retry
        });
    }, 900);

    return () => window.clearTimeout(timer);
  }, [state.familyRoomCode, momLiveSnapshot]);

  const clearUrlHash = () => {
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  if (sharedFromUrl) {
    return wrapLang(
      <FamilySharedView
        snapshot={sharedFromUrl}
        onExit={() => {
          clearUrlHash();
          setSharedFromUrl(null);
        }}
      />
    );
  }

  if (previewSnapshot) {
    return wrapLang(
      <FamilySharedView
        snapshot={previewSnapshot}
        isPreview
        onExit={() => setPreviewSnapshot(null)}
      />
    );
  }

  const handleJoinRoomSuccess = (session: JoinedFamilySession) => {
    clearUrlHash();
    setPendingRoomCode(null);
    setState((prev) => ({
      ...prev,
      joinedFamilySession: session,
    }));
  };

  const handleLeaveFamilyRoom = () => {
    clearUrlHash();
    setPendingRoomCode(null);
    setState((prev) => ({
      ...prev,
      joinedFamilySession: null,
    }));
  };

  // Joined as a relative opening their live Family Room (works even after Add to Home Screen)
  if (
    state.joinedFamilySession &&
    (!pendingRoomCode || pendingRoomCode === state.joinedFamilySession.roomCode)
  ) {
    return wrapLang(
      <FamilySharedView
        roomCode={state.joinedFamilySession.roomCode}
        joinedSession={state.joinedFamilySession}
        onExit={handleLeaveFamilyRoom}
      />
    );
  }

  // User clicked #room= invite link and hasn't joined that room as Mom or relative yet
  if (pendingRoomCode && pendingRoomCode !== state.familyRoomCode) {
    return wrapLang(
      <OnboardingModal
        initialProfile={null}
        initialMode="family"
        initialRoomCode={pendingRoomCode}
        onSave={(profile) => {
          clearUrlHash();
          setPendingRoomCode(null);
          setState((prev) => ({ ...prev, profile }));
        }}
        onLoadDemo={() => {
          clearUrlHash();
          setPendingRoomCode(null);
          setState(createDemoState());
        }}
        onJoinFamilyRoom={handleJoinRoomSuccess}
        onCancel={
          state.profile
            ? () => {
                clearUrlHash();
                setPendingRoomCode(null);
              }
            : undefined
        }
      />
    );
  }

  const handleSaveProfile = (profile: PregnancyProfile) => {
    setState((prev) => ({ ...prev, profile }));
    setEditingProfile(false);
  };

  const handleLoadDemo = () => {
    setState(createDemoState());
    setEditingProfile(false);
    setActiveTab('overview');
  };

  const handleResetAll = () => {
    setState(createInitialState(null));
    setEditingProfile(false);
    setActiveTab('overview');
  };

  if (!state.profile || editingProfile) {
    return wrapLang(
      <OnboardingModal
        initialProfile={editingProfile ? state.profile : null}
        onSave={handleSaveProfile}
        onLoadDemo={handleLoadDemo}
        onJoinFamilyRoom={handleJoinRoomSuccess}
        onCancel={editingProfile ? () => setEditingProfile(false) : undefined}
      />
    );
  }

  const profile = state.profile;
  const todayStr = formatLocalDate(new Date());
  const todayLog = state.healthLogs.find((l) => l.date === todayStr);
  const todayWaterCups = todayLog?.waterCups ?? 0;

  const handleUpdateWater = (cups: number) => {
    setState((prev) => {
      const existing = prev.healthLogs.find((l) => l.date === todayStr);
      if (existing) {
        return {
          ...prev,
          healthLogs: prev.healthLogs.map((l) =>
            l.id === existing.id ? { ...l, waterCups: cups } : l
          ),
        };
      }
      const now = new Date();
      const newLog: HealthLog = {
        id: `hl-water-${now.getTime()}`,
        date: todayStr,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        waterCups: cups,
        symptoms: [],
      };
      return {
        ...prev,
        healthLogs: [newLog, ...prev.healthLogs],
      };
    });
  };

  const handleToggleSupplementToday = (supId: string) => {
    setState((prev) => {
      const current = prev.supplementLogs[todayStr] ?? [];
      const next = current.includes(supId)
        ? current.filter((id) => id !== supId)
        : [...current, supId];
      return {
        ...prev,
        supplementLogs: {
          ...prev.supplementLogs,
          [todayStr]: next,
        },
      };
    });
  };

  const handleAddHealthLog = (log: HealthLog) => {
    setState((prev) => ({ ...prev, healthLogs: [log, ...prev.healthLogs] }));
  };

  const handleDeleteHealthLog = (id: string) => {
    setState((prev) => ({
      ...prev,
      healthLogs: prev.healthLogs.filter((l) => l.id !== id),
    }));
  };

  const handleSaveKickSession = (session: KickSession) => {
    setState((prev) => ({ ...prev, kickSessions: [session, ...prev.kickSessions] }));
  };

  const handleDeleteKickSession = (id: string) => {
    setState((prev) => ({
      ...prev,
      kickSessions: prev.kickSessions.filter((s) => s.id !== id),
    }));
  };

  const handleAddContraction = (record: ContractionRecord) => {
    setState((prev) => ({ ...prev, contractions: [record, ...prev.contractions] }));
  };

  const handleDeleteContraction = (id: string) => {
    setState((prev) => ({
      ...prev,
      contractions: prev.contractions.filter((c) => c.id !== id),
    }));
  };

  const handleClearContractions = () => {
    setState((prev) => ({ ...prev, contractions: [] }));
  };

  const handleToggleMilestone = (id: string) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id ? { ...m, completed: !m.completed } : m
      ),
    }));
  };

  const handleUpdateMilestoneDetails = (
    id: string,
    scheduledDate?: string,
    notes?: string
  ) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id ? { ...m, scheduledDate, notes } : m
      ),
    }));
  };

  const handleAddMilestone = (milestone: PrenatalMilestone) => {
    setState((prev) => ({ ...prev, milestones: [...prev.milestones, milestone] }));
  };

  const handleDeleteMilestone = (id: string) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.filter((m) => m.id !== id),
    }));
  };

  const handleAddSupplement = (sup: SupplementItem) => {
    setState((prev) => ({ ...prev, supplements: [...prev.supplements, sup] }));
  };

  const handleDeleteSupplement = (id: string) => {
    setState((prev) => ({
      ...prev,
      supplements: prev.supplements.filter((s) => s.id !== id),
    }));
  };

  const handleToggleChecklist = (id: string) => {
    setState((prev) => ({
      ...prev,
      hospitalChecklist: prev.hospitalChecklist.map((c) =>
        c.id === id ? { ...c, checked: !c.checked } : c
      ),
    }));
  };

  const handleAddChecklistItem = (item: ChecklistItem) => {
    setState((prev) => ({
      ...prev,
      hospitalChecklist: [...prev.hospitalChecklist, item],
    }));
  };

  const handleDeleteChecklistItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      hospitalChecklist: prev.hospitalChecklist.filter((c) => c.id !== id),
    }));
  };

  const handleAddFamilyMember = (member: FamilyMember) => {
    setState((prev) => ({
      ...prev,
      familyMembers: [...prev.familyMembers, member],
    }));
    if (state.familyRoomCode) {
      upsertRoomMember(state.familyRoomCode, member).catch(() => {});
    }
  };

  const handleDeleteFamilyMember = (id: string) => {
    setState((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.filter((m) => m.id !== id),
    }));
    if (state.familyRoomCode) {
      removeRoomMember(state.familyRoomCode, id).catch(() => {});
    }
  };

  const handleSetFamilyRoomCode = (roomCode: string | undefined) => {
    setState((prev) => ({ ...prev, familyRoomCode: roomCode }));
  };

  const handleSyncMembersFromRoom = (roomMembers: FamilyMember[]) => {
    setState((prev) => {
      const sameLength = prev.familyMembers.length === roomMembers.length;
      const sameIds =
        sameLength &&
        prev.familyMembers.every(
          (m, idx) =>
            m.id === roomMembers[idx]?.id &&
            m.name === roomMembers[idx]?.name &&
            m.role === roomMembers[idx]?.role
        );
      if (sameIds) return prev;
      return { ...prev, familyMembers: roomMembers };
    });
  };

  const handleUpdateShareSettings = (settings: FamilyShareSettings) => {
    setState((prev) => ({
      ...prev,
      familyShareSettings: settings,
    }));
  };

  const handleAddFamilyPhoto = (photo: FamilyPhoto) => {
    setState((prev) => ({
      ...prev,
      familyPhotos: [photo, ...(prev.familyPhotos ?? [])],
    }));
    if (state.familyRoomCode) {
      uploadRoomPhoto(state.familyRoomCode, photo).catch(() => {});
    }
  };

  const handleDeleteFamilyPhoto = (id: string) => {
    setState((prev) => ({
      ...prev,
      familyPhotos: (prev.familyPhotos ?? []).filter((p) => p.id !== id),
    }));
    if (state.familyRoomCode) {
      deleteRoomPhoto(state.familyRoomCode, id).catch(() => {});
    }
  };

  const handleSyncPhotosFromRoom = (roomPhotos: FamilyPhoto[]) => {
    setState((prev) => {
      const existing = prev.familyPhotos ?? [];
      const mergedMap = new Map<string, FamilyPhoto>();
      for (const p of existing) mergedMap.set(p.id, p);
      for (const p of roomPhotos) mergedMap.set(p.id, p);
      const merged = Array.from(mergedMap.values()).sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
      if (
        merged.length === existing.length &&
        merged.every((item, idx) => item.id === existing[idx]?.id)
      ) {
        return prev;
      }
      return { ...prev, familyPhotos: merged };
    });
  };

  const handleAddUltrasoundPhoto = (photo: UltrasoundPhoto) => {
    setState((prev) => ({
      ...prev,
      ultrasoundPhotos: [photo, ...prev.ultrasoundPhotos],
    }));
  };

  const handleDeleteUltrasoundPhoto = (id: string) => {
    setState((prev) => ({
      ...prev,
      ultrasoundPhotos: prev.ultrasoundPhotos.filter((p) => p.id !== id),
    }));
  };

  const handleAddBellyRecord = (record: BellyGrowthRecord) => {
    setState((prev) => ({
      ...prev,
      bellyRecords: [record, ...prev.bellyRecords],
    }));
  };

  const handleDeleteBellyRecord = (id: string) => {
    setState((prev) => ({
      ...prev,
      bellyRecords: prev.bellyRecords.filter((b) => b.id !== id),
    }));
  };

  const handleToggleExerciseToday = (exerciseId: string) => {
    setState((prev) => {
      const current = prev.exerciseLogs[todayStr] ?? [];
      const next = current.includes(exerciseId)
        ? current.filter((id) => id !== exerciseId)
        : [...current, exerciseId];
      return {
        ...prev,
        exerciseLogs: {
          ...prev.exerciseLogs,
          [todayStr]: next,
        },
      };
    });
  };

  const handleUpdateAppSettings = (appSettings: AppSettings) => {
    setState((prev) => ({ ...prev, appSettings }));
  };

  const handleActivatePremium = (premiumPackage: PremiumPackageState) => {
    setState((prev) => ({ ...prev, premiumPackage }));
  };

  const handleToggleBirthPlan = (id: string) => {
    setState((prev) => {
      const current = prev.birthPlanIds ?? [];
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      return { ...prev, birthPlanIds: next };
    });
  };

  const handleToggleFavoriteName = (name: string) => {
    setState((prev) => {
      const current = prev.favoriteBabyNames ?? [];
      const next = current.includes(name)
        ? current.filter((n) => n !== name)
        : [...current, name];
      return { ...prev, favoriteBabyNames: next };
    });
  };

  const handleUpdateDoctorQuestions = (doctorQuestions: string[]) => {
    setState((prev) => ({ ...prev, doctorQuestions }));
  };

  return wrapLang(
    <div className="min-h-screen bg-[#F7ECE6] flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#FFFBF7] flex flex-col shadow-xl shadow-[#E87A90]/10 relative">
        {/* Top App Header */}
        <header className="sticky top-0 z-20 bg-[#FFFBF7]/90 backdrop-blur-md border-b border-[#F3E4E0] px-4 py-3 safe-pt flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img src="./icon.svg" alt="Bé Tí Tẹo" className="w-8 h-8 rounded-xl shadow-xs shrink-0" />
            <div className="min-w-0">
              <h1 className="text-base font-bold text-[#3D3136] leading-tight truncate">Bé Tí Tẹo</h1>
              <p className="text-[11px] text-[#8A777D] leading-tight truncate">
                {activeAppSettings.language === 'en'
                  ? `Pregnancy care with ${profile.babyNickname}`
                  : `Chăm sóc thai kỳ cùng ${profile.babyNickname}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-full bg-[#FDF0F3] text-[#D65D76] hover:bg-[#FCE2E8] transition cursor-pointer"
            >
              {activeAppSettings.language === 'en' ? 'Profile' : 'Hồ sơ'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeTab !== 'settings') {
                  setPreviousTab(activeTab);
                  setActiveTab('settings');
                } else {
                  setActiveTab(previousTab);
                }
              }}
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full transition cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#3F7A61] text-white shadow-xs'
                  : 'bg-[#EFF7F3] text-[#3F7A61] hover:bg-[#E1EFE8]'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{activeAppSettings.language === 'en' ? 'Settings' : 'Cài đặt'}</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 px-4 pt-4 pb-24 overflow-y-auto">
          {activeTab === 'overview' && (
            <DashboardTab
              state={state}
              profile={profile}
              todayWaterCups={todayWaterCups}
              onUpdateWater={handleUpdateWater}
              onToggleSupplementToday={handleToggleSupplementToday}
              onAddUltrasoundPhoto={handleAddUltrasoundPhoto}
              onDeleteUltrasoundPhoto={handleDeleteUltrasoundPhoto}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'health' && (
            <HealthTab
              profile={profile}
              logs={state.healthLogs}
              doctorQuestions={state.doctorQuestions ?? []}
              onAddLog={handleAddHealthLog}
              onDeleteLog={handleDeleteHealthLog}
              onUpdateDoctorQuestions={handleUpdateDoctorQuestions}
            />
          )}

          {activeTab === 'tracker' && (
            <BabyTrackerTab
              profile={profile}
              babyNickname={profile.babyNickname}
              kickSessions={state.kickSessions}
              contractions={state.contractions}
              bellyRecords={state.bellyRecords}
              exerciseLogs={state.exerciseLogs}
              onSaveKickSession={handleSaveKickSession}
              onDeleteKickSession={handleDeleteKickSession}
              onAddContraction={handleAddContraction}
              onDeleteContraction={handleDeleteContraction}
              onClearContractions={handleClearContractions}
              onAddBellyRecord={handleAddBellyRecord}
              onDeleteBellyRecord={handleDeleteBellyRecord}
              onToggleExerciseToday={handleToggleExerciseToday}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleTab
              profile={profile}
              milestones={state.milestones}
              supplements={state.supplements}
              supplementLogs={state.supplementLogs}
              onToggleMilestone={handleToggleMilestone}
              onUpdateMilestoneDetails={handleUpdateMilestoneDetails}
              onAddMilestone={handleAddMilestone}
              onDeleteMilestone={handleDeleteMilestone}
              onToggleSupplementToday={handleToggleSupplementToday}
              onAddSupplement={handleAddSupplement}
              onDeleteSupplement={handleDeleteSupplement}
            />
          )}

          {activeTab === 'family' && (
            <FamilyTab
              state={state}
              isPremium={isPremium}
              onActivatePremium={handleActivatePremium}
              onAddMember={handleAddFamilyMember}
              onDeleteMember={handleDeleteFamilyMember}
              onAddFamilyPhoto={handleAddFamilyPhoto}
              onDeleteFamilyPhoto={handleDeleteFamilyPhoto}
              onSyncPhotosFromRoom={handleSyncPhotosFromRoom}
              onUpdateShareSettings={handleUpdateShareSettings}
              onSetFamilyRoomCode={handleSetFamilyRoomCode}
              onSyncMembersFromRoom={handleSyncMembersFromRoom}
              onPreviewSharedView={(snap) => setPreviewSnapshot(snap)}
            />
          )}

          {activeTab === 'handbook' && (
            <HandbookTab
              state={state}
              onToggleChecklist={handleToggleChecklist}
              onAddChecklistItem={handleAddChecklistItem}
              onDeleteChecklistItem={handleDeleteChecklistItem}
              onToggleBirthPlan={handleToggleBirthPlan}
              onToggleFavoriteName={handleToggleFavoriteName}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              state={state}
              profile={profile}
              appSettings={activeAppSettings}
              onUpdateProfile={handleSaveProfile}
              onUpdateAppSettings={handleUpdateAppSettings}
              onActivatePremium={handleActivatePremium}
              onEditProfile={() => setEditingProfile(true)}
              onImportState={(next) => setState(next)}
              onLoadDemo={handleLoadDemo}
              onResetAll={handleResetAll}
              onBack={() => setActiveTab(previousTab)}
            />
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 w-full max-w-md z-30 bg-white/95 backdrop-blur-md border-t border-[#F3E4E0] px-1 py-1.5 safe-pb flex items-center justify-around">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-1.5 rounded-2xl transition cursor-pointer ${
                  active
                    ? 'text-[#D65D76] bg-[#FDF0F3]'
                    : 'text-[#8A777D] hover:text-[#5D4B52]'
                }`}
              >
                {item.id === 'family' && !isPremium && (
                  <span className="absolute -top-0.5 right-0 inline-flex items-center gap-0.5 px-1 py-px rounded-full bg-[#F59E0B] text-white text-[8px] font-extrabold leading-none">
                    <Crown className="w-2 h-2" />
                    PRE
                  </span>
                )}
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                <span className="text-[10px] font-bold mt-0.5 whitespace-nowrap">
                  {uiCopy.nav[item.id]}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default App;
