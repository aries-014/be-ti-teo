import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarHeart,
  Footprints,
  HeartPulse,
  Home,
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
import type {
  BellyGrowthRecord,
  ChecklistItem,
  ContractionRecord,
  FamilyMember,
  FamilySharedSnapshot,
  FamilyShareSettings,
  HealthLog,
  KickSession,
  PregnancyAppState,
  PregnancyProfile,
  PrenatalMilestone,
  SupplementItem,
  UltrasoundPhoto,
} from './types/pregnancy';
import { parseShareHash } from './utils/familyShare';
import { formatLocalDate } from './utils/pregnancyCalc';
import {
  createDemoState,
  createInitialState,
  loadAppState,
  saveAppState,
} from './utils/storage';

type TabId = 'overview' | 'health' | 'tracker' | 'schedule' | 'family' | 'handbook';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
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
  const [editingProfile, setEditingProfile] = useState(false);
  const [sharedFromUrl, setSharedFromUrl] = useState<FamilySharedSnapshot | null>(() =>
    typeof window !== 'undefined' ? parseShareHash(window.location.hash) : null
  );
  const [previewSnapshot, setPreviewSnapshot] = useState<FamilySharedSnapshot | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setSharedFromUrl(parseShareHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (sharedFromUrl) {
    return (
      <FamilySharedView
        snapshot={sharedFromUrl}
        onExit={() => {
          window.history.replaceState(
            null,
            '',
            window.location.pathname + window.location.search
          );
          setSharedFromUrl(null);
        }}
      />
    );
  }

  if (previewSnapshot) {
    return (
      <FamilySharedView
        snapshot={previewSnapshot}
        isPreview
        onExit={() => setPreviewSnapshot(null)}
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
    return (
      <OnboardingModal
        initialProfile={editingProfile ? state.profile : null}
        onSave={handleSaveProfile}
        onLoadDemo={handleLoadDemo}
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
  };

  const handleDeleteFamilyMember = (id: string) => {
    setState((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.filter((m) => m.id !== id),
    }));
  };

  const handleUpdateShareSettings = (settings: FamilyShareSettings) => {
    setState((prev) => ({
      ...prev,
      familyShareSettings: settings,
    }));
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

  return (
    <div className="min-h-screen bg-[#F7ECE6] flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#FFFBF7] flex flex-col shadow-xl shadow-[#E87A90]/10 relative">
        {/* Top App Header */}
        <header className="sticky top-0 z-20 bg-[#FFFBF7]/90 backdrop-blur-md border-b border-[#F3E4E0] px-4 py-3 safe-pt flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/icon.svg" alt="Bé Tí Tẹo" className="w-8 h-8 rounded-xl shadow-xs" />
            <div>
              <h1 className="text-base font-bold text-[#3D3136] leading-tight">Bé Tí Tẹo</h1>
              <p className="text-[11px] text-[#8A777D] leading-tight">
                Chăm sóc thai kỳ cùng {profile.babyNickname}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditingProfile(true)}
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FDF0F3] text-[#D65D76] hover:bg-[#FCE2E8] transition cursor-pointer"
          >
            Hồ sơ
          </button>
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
              onAddLog={handleAddHealthLog}
              onDeleteLog={handleDeleteHealthLog}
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
              onAddMember={handleAddFamilyMember}
              onDeleteMember={handleDeleteFamilyMember}
              onUpdateShareSettings={handleUpdateShareSettings}
              onPreviewSharedView={(snap) => setPreviewSnapshot(snap)}
            />
          )}

          {activeTab === 'handbook' && (
            <HandbookTab
              state={state}
              profile={profile}
              onToggleChecklist={handleToggleChecklist}
              onAddChecklistItem={handleAddChecklistItem}
              onDeleteChecklistItem={handleDeleteChecklistItem}
              onEditProfile={() => setEditingProfile(true)}
              onImportState={(next) => setState(next)}
              onLoadDemo={handleLoadDemo}
              onResetAll={handleResetAll}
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
                className={`flex flex-col items-center justify-center py-1.5 px-1.5 rounded-2xl transition cursor-pointer ${
                  active
                    ? 'text-[#D65D76] bg-[#FDF0F3]'
                    : 'text-[#8A777D] hover:text-[#5D4B52]'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                <span className="text-[10px] font-bold mt-0.5 whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default App;
