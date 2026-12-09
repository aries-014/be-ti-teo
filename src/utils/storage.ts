import {
  DEFAULT_CHECKLIST,
  DEFAULT_MILESTONES,
  DEFAULT_SUPPLEMENTS,
} from '../data/handbookData';
import type {
  AppSettings,
  PregnancyAppState,
  PregnancyProfile,
  PrenatalMilestone,
} from '../types/pregnancy';
import { addDays, formatLocalDate } from './pregnancyCalc';

const STORAGE_KEY = 'mombaby_pregnancy_state_v1';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  language: 'vi',
  theme: 'pastel-pink',
  reminders: {
    enabled: true,
    medicine: {
      enabled: true,
      time: '08:30',
    },
    water: {
      enabled: true,
      intervalHours: 2,
      startTime: '08:00',
      endTime: '21:00',
    },
    checkup: {
      enabled: true,
      daysBefore: 2,
      time: '09:00',
    },
    health: {
      enabled: true,
      time: '20:00',
    },
  },
};

export function normalizeAppSettings(raw?: Partial<AppSettings> | null): AppSettings {
  if (!raw || typeof raw !== 'object') {
    return {
      ...DEFAULT_APP_SETTINGS,
      reminders: {
        ...DEFAULT_APP_SETTINGS.reminders,
        medicine: { ...DEFAULT_APP_SETTINGS.reminders.medicine },
        water: { ...DEFAULT_APP_SETTINGS.reminders.water },
        checkup: { ...DEFAULT_APP_SETTINGS.reminders.checkup },
        health: { ...DEFAULT_APP_SETTINGS.reminders.health },
      },
    };
  }
  const rem = raw.reminders;
  return {
    language: raw.language === 'en' ? 'en' : 'vi',
    theme:
      raw.theme === 'light' ||
      raw.theme === 'dark' ||
      raw.theme === 'navy-dark' ||
      raw.theme === 'mint-sage' ||
      raw.theme === 'lavender-calm'
        ? raw.theme
        : 'pastel-pink',
    reminders: {
      enabled: rem?.enabled ?? DEFAULT_APP_SETTINGS.reminders.enabled,
      medicine: {
        ...DEFAULT_APP_SETTINGS.reminders.medicine,
        ...(rem?.medicine ?? {}),
      },
      water: {
        ...DEFAULT_APP_SETTINGS.reminders.water,
        ...(rem?.water ?? {}),
      },
      checkup: {
        ...DEFAULT_APP_SETTINGS.reminders.checkup,
        ...(rem?.checkup ?? {}),
      },
      health: {
        ...DEFAULT_APP_SETTINGS.reminders.health,
        ...(rem?.health ?? {}),
      },
    },
  };
}

function mergeDefaultMilestones(
  saved: PrenatalMilestone[] | undefined,
  defaults: PrenatalMilestone[]
): PrenatalMilestone[] {
  if (!Array.isArray(saved) || saved.length === 0) return defaults;
  const byId = new Map(saved.map((m) => [m.id, m]));
  const merged = defaults.map((def) => {
    const existing = byId.get(def.id);
    return existing ? { ...def, ...existing, phase: existing.phase ?? def.phase, timingLabel: existing.timingLabel ?? def.timingLabel } : def;
  });
  const custom = saved.filter((m) => m.isCustom);
  return [...merged, ...custom];
}

export function createInitialState(profile: PregnancyProfile | null = null): PregnancyAppState {
  return {
    profile,
    healthLogs: [],
    kickSessions: [],
    contractions: [],
    milestones: DEFAULT_MILESTONES.map((m) => ({ ...m })),
    supplements: DEFAULT_SUPPLEMENTS.map((s) => ({ ...s })),
    supplementLogs: {},
    hospitalChecklist: DEFAULT_CHECKLIST.map((c) => ({ ...c })),
    ultrasoundPhotos: [],
    bellyRecords: [],
    exerciseLogs: {},
    familyMembers: [],
    familyPhotos: [],
      familyShareSettings: {
        shareBabyGrowth: true,
        shareHealthMetrics: true,
        shareKickAndContractions: true,
        shareScheduleAndBag: true,
        familyNote: '',
      },
      familyRoomCode: undefined,
      joinedFamilySession: null,
      appSettings: normalizeAppSettings(null),
      premiumPackage: { isPremium: false },
      birthPlanIds: ['bp-skin-to-skin', 'bp-delayed-cord'],
      favoriteBabyNames: [],
      doctorQuestions: [],
    };
}

export function loadAppState(): PregnancyAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState(null);
    const parsed = JSON.parse(raw) as Partial<PregnancyAppState>;
    const base = createInitialState(parsed.profile ?? null);
    return {
      profile: parsed.profile ?? null,
      healthLogs: Array.isArray(parsed.healthLogs) ? parsed.healthLogs : base.healthLogs,
      kickSessions: Array.isArray(parsed.kickSessions) ? parsed.kickSessions : base.kickSessions,
      contractions: Array.isArray(parsed.contractions) ? parsed.contractions : base.contractions,
      milestones: mergeDefaultMilestones(parsed.milestones, base.milestones),
      supplements:
        Array.isArray(parsed.supplements) && parsed.supplements.length > 0
          ? parsed.supplements
          : base.supplements,
      supplementLogs:
        parsed.supplementLogs && typeof parsed.supplementLogs === 'object'
          ? parsed.supplementLogs
          : {},
      hospitalChecklist:
        Array.isArray(parsed.hospitalChecklist) && parsed.hospitalChecklist.length > 0
          ? parsed.hospitalChecklist
          : base.hospitalChecklist,
      ultrasoundPhotos: Array.isArray(parsed.ultrasoundPhotos)
        ? parsed.ultrasoundPhotos
        : [],
      bellyRecords: Array.isArray(parsed.bellyRecords) ? parsed.bellyRecords : [],
      exerciseLogs:
        parsed.exerciseLogs && typeof parsed.exerciseLogs === 'object'
          ? parsed.exerciseLogs
          : {},
      familyMembers: Array.isArray(parsed.familyMembers) ? parsed.familyMembers : [],
      familyPhotos: Array.isArray(parsed.familyPhotos) ? parsed.familyPhotos : [],
      familyShareSettings:
        parsed.familyShareSettings && typeof parsed.familyShareSettings === 'object'
          ? { ...base.familyShareSettings, ...parsed.familyShareSettings }
          : base.familyShareSettings,
      familyRoomCode:
        typeof parsed.familyRoomCode === 'string' && parsed.familyRoomCode.trim()
          ? parsed.familyRoomCode
          : undefined,
      joinedFamilySession:
        parsed.joinedFamilySession && typeof parsed.joinedFamilySession === 'object'
          ? parsed.joinedFamilySession
          : null,
      appSettings: normalizeAppSettings(parsed.appSettings),
      premiumPackage:
        parsed.premiumPackage && typeof parsed.premiumPackage === 'object'
          ? {
              isPremium: Boolean(parsed.premiumPackage.isPremium),
              planType: parsed.premiumPackage.planType,
              activatedAt: parsed.premiumPackage.activatedAt,
              activationCode: parsed.premiumPackage.activationCode,
            }
          : { isPremium: false },
      birthPlanIds: Array.isArray(parsed.birthPlanIds) ? parsed.birthPlanIds : base.birthPlanIds,
      favoriteBabyNames: Array.isArray(parsed.favoriteBabyNames) ? parsed.favoriteBabyNames : [],
      doctorQuestions: Array.isArray(parsed.doctorQuestions) ? parsed.doctorQuestions : [],
    };
  } catch {
    return createInitialState(null);
  }
}

export function saveAppState(state: PregnancyAppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createDemoState(today: Date = new Date()): PregnancyAppState {
  // Demo mom at ~24 weeks 3 days pregnant -> LMP was 171 days ago
  const lmp = addDays(today, -171);
  const edd = addDays(lmp, 280);
  const todayStr = formatLocalDate(today);

  const profile: PregnancyProfile = {
    momName: 'Minh Thư',
    babyNickname: 'Bé Mây',
    inputMode: 'edd',
    referenceDate: formatLocalDate(edd),
    prePregnancyWeightKg: 52,
    heightCm: 160,
    dailyWaterGoalCups: 8,
    createdAt: new Date().toISOString(),
  };

  const base = createInitialState(profile);

  base.milestones = base.milestones.map((m) =>
    (m.phase === 'pre_pregnancy' || ((m.phase ?? 'pregnancy') === 'pregnancy' && m.weekTo <= 22))
      ? { ...m, completed: true }
      : m
  );

  base.healthLogs = [
    {
      id: 'hl-demo-1',
      date: formatLocalDate(addDays(today, -42)),
      time: '08:00',
      weightKg: 55.4,
      systolicBp: 112,
      diastolicBp: 72,
      waterCups: 7,
      mood: 'calm',
      symptoms: ['Đau lưng'],
      notes: 'Siêu âm hình thái học các chỉ số đều tốt.',
    },
    {
      id: 'hl-demo-2',
      date: formatLocalDate(addDays(today, -21)),
      time: '08:15',
      weightKg: 56.8,
      systolicBp: 115,
      diastolicBp: 74,
      waterCups: 8,
      mood: 'happy',
      symptoms: [],
      notes: 'Bé máy đều vào buổi tối sau ăn.',
    },
    {
      id: 'hl-demo-3',
      date: formatLocalDate(addDays(today, -7)),
      time: '08:10',
      weightKg: 57.6,
      systolicBp: 118,
      diastolicBp: 75,
      bloodSugarMmol: 4.6,
      bloodSugarTiming: 'fasting',
      waterCups: 8,
      mood: 'happy',
      symptoms: ['Ợ nóng'],
    },
    {
      id: 'hl-demo-4',
      date: todayStr,
      time: '08:30',
      weightKg: 58.1,
      systolicBp: 114,
      diastolicBp: 72,
      bloodSugarMmol: 4.7,
      bloodSugarTiming: 'fasting',
      waterCups: 5,
      mood: 'happy',
      symptoms: ['Đau lưng'],
      notes: 'Sáng nay ngủ ngon, bé đạp nhẹ sau bữa sáng.',
    },
  ];

  base.kickSessions = [
    {
      id: 'kick-demo-1',
      startedAt: new Date(today.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      endedAt: new Date(today.getTime() - 24 * 60 * 60 * 1000 + 18 * 60 * 1000).toISOString(),
      durationSeconds: 18 * 60,
      kickCount: 10,
      notes: 'Bé đạp khỏe sau bữa tối',
    },
  ];

  base.supplementLogs = {
    [todayStr]: ['s1', 's3'],
  };

  base.bellyRecords = [
    {
      id: 'belly-demo-1',
      date: formatLocalDate(addDays(today, -56)),
      week: 16,
      bellyCircumferenceCm: 84,
      fundalHeightCm: 16,
      notes: 'Bụng bắt đầu nhô nhẹ.',
    },
    {
      id: 'belly-demo-2',
      date: formatLocalDate(addDays(today, -28)),
      week: 20,
      bellyCircumferenceCm: 89,
      fundalHeightCm: 20,
      notes: 'Bụng tròn rõ hơn, mặc đầm bầu thoải mái.',
    },
    {
      id: 'belly-demo-3',
      date: todayStr,
      week: 24,
      bellyCircumferenceCm: 94,
      fundalHeightCm: 24,
      notes: 'Số đo tăng đều theo tuần thai.',
    },
  ];

  base.exerciseLogs = {
    [todayStr]: ['ex-kegel'],
  };

  base.hospitalChecklist = base.hospitalChecklist.map((item, idx) =>
    idx < 4 ? { ...item, checked: true } : item
  );

  base.familyMembers = [
    {
      id: 'fam-demo-1',
      name: 'Anh Hoàng (Bố Bé Mây)',
      role: 'Bố của bé',
      phoneOrContact: '0909 123 456',
      addedAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'fam-demo-2',
      name: 'Bà Ngoại',
      role: 'Ông / Bà',
      addedAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  base.familyShareSettings = {
    shareBabyGrowth: true,
    shareHealthMetrics: true,
    shareKickAndContractions: true,
    shareScheduleAndBag: true,
    familyNote: 'Cuối tuần này bố nhớ đi cùng mẹ làm xét nghiệm đường huyết tuần 24–28 nhé!',
  };

  return base;
}
