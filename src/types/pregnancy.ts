export type DateInputMode = 'edd' | 'lmp';
export type BabyGender = 'unknown' | 'girl' | 'boy';

export type MoodType = 'happy' | 'calm' | 'tired' | 'anxious' | 'emotional';

export interface PregnancyProfile {
  momName: string;
  babyNickname: string;
  babyGender?: BabyGender;
  inputMode: DateInputMode;
  /** YYYY-MM-DD */
  referenceDate: string;
  prePregnancyWeightKg: number;
  heightCm: number;
  dailyWaterGoalCups: number;
  createdAt: string;
}

export interface HealthLog {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  weightKg?: number;
  systolicBp?: number;
  diastolicBp?: number;
  bloodSugarMmol?: number;
  bloodSugarTiming?: 'fasting' | 'postmeal';
  waterCups?: number;
  mood?: MoodType;
  symptoms: string[];
  notes?: string;
}

export interface KickSession {
  id: string;
  startedAt: string; // ISO
  endedAt: string; // ISO
  durationSeconds: number;
  kickCount: number;
  notes?: string;
}

export interface ContractionRecord {
  id: string;
  startedAt: string; // ISO
  endedAt: string; // ISO
  durationSeconds: number;
  intervalSeconds?: number; // time from start of previous contraction to start of this one
  intensity: 'mild' | 'moderate' | 'strong';
}

export type MilestonePhase = 'pre_pregnancy' | 'pregnancy' | 'postpartum';

export interface PrenatalMilestone {
  id: string;
  title: string;
  phase?: MilestonePhase;
  timingLabel?: string;
  weekFrom: number;
  weekTo: number;
  category: 'checkup' | 'test' | 'vaccine';
  description: string;
  completed: boolean;
  scheduledDate?: string; // YYYY-MM-DD
  notes?: string;
  isCustom?: boolean;
}

export interface SupplementItem {
  id: string;
  name: string;
  dosage: string;
  timeOfDay: 'Sáng' | 'Trưa' | 'Tối' | 'Bất kỳ';
  active: boolean;
}

export interface ChecklistItem {
  id: string;
  label: string;
  category: 'mom' | 'baby' | 'documents' | 'support';
  checked: boolean;
  isCustom?: boolean;
}

export interface UltrasoundPhoto {
  id: string;
  week: number;
  takenDate: string; // YYYY-MM-DD
  notes?: string;
  dataUrl: string;
  createdAt: string;
}

export interface BellyGrowthRecord {
  id: string;
  date: string; // YYYY-MM-DD
  week: number;
  bellyCircumferenceCm: number;
  fundalHeightCm?: number;
  photoDataUrl?: string;
  photoDataUrls?: string[];
  notes?: string;
}

export type FamilyRole = 'Bố của bé' | 'Ông / Bà' | 'Người thân chăm sóc';

export interface FamilyMember {
  id: string;
  name: string;
  role: FamilyRole;
  phoneOrContact?: string;
  addedAt: string;
}

export interface FamilyShareSettings {
  shareBabyGrowth: boolean;
  shareHealthMetrics: boolean;
  shareKickAndContractions: boolean;
  shareScheduleAndBag: boolean;
  familyNote: string;
}

export interface FamilySharedSnapshot {
  version: 1;
  sharedAt: string;
  momName: string;
  babyNickname: string;
  inputMode: DateInputMode;
  referenceDate: string;
  familyNote?: string;
  familyMembers?: FamilyMember[];
  permissions: {
    babyGrowth: boolean;
    healthMetrics: boolean;
    kickAndContractions: boolean;
    scheduleAndBag: boolean;
  };
  latestHealth?: {
    date: string;
    weightKg?: number;
    systolicBp?: number;
    diastolicBp?: number;
    mood?: MoodType;
  };
  recentKicks?: {
    startedAt: string;
    kickCount: number;
    durationSeconds: number;
  }[];
  contractionCount?: number;
  upcomingMilestones?: {
    title: string;
    weekFrom: number;
    weekTo: number;
    scheduledDate?: string;
  }[];
  bagSummary?: {
    checked: number;
    total: number;
    pendingItems: string[];
  };
}

export interface FamilyMessage {
  id: string;
  senderName: string;
  senderRole: string;
  senderDeviceId: string;
  text: string;
  createdAt: string;
}

export interface FamilyPhoto {
  id: string;
  title: string;
  takenDate: string; // YYYY-MM-DD
  week?: number;
  uploaderName: string;
  uploaderRole: string;
  uploaderDeviceId: string;
  category: 'mom_baby' | 'ultrasound' | 'family_moment';
  dataUrl: string;
  createdAt: string;
}

export interface FamilyRoomState {
  roomCode: string;
  createdAt: string;
  updatedAt: string;
  hostDeviceId: string;
  snapshot: FamilySharedSnapshot;
  members?: Record<string, FamilyMember>;
  messages?: Record<string, FamilyMessage>;
  photos?: Record<string, FamilyPhoto>;
}

export interface JoinedFamilySession {
  roomCode: string;
  memberId: string;
  memberName: string;
  memberRole: FamilyRole;
  joinedAt: string;
}

export type AppLanguage = 'vi' | 'en';

export type AppTheme =
  | 'pastel-pink'
  | 'light'
  | 'dark'
  | 'navy-dark'
  | 'mint-sage'
  | 'lavender-calm';

export interface AppRemindersSettings {
  enabled: boolean;
  medicine: {
    enabled: boolean;
    time: string; // HH:mm
  };
  water: {
    enabled: boolean;
    intervalHours: number;
    startTime: string;
    endTime: string;
  };
  checkup: {
    enabled: boolean;
    daysBefore: number;
    time: string;
  };
  health: {
    enabled: boolean;
    time: string;
  };
}

export interface AppSettings {
  language: AppLanguage;
  theme: AppTheme;
  reminders: AppRemindersSettings;
}

export interface PremiumPackageState {
  isPremium: boolean;
  planType?: 'monthly' | 'lifetime' | 'activation_code';
  activatedAt?: string;
  activationCode?: string;
}

export interface PregnancyAppState {
  profile: PregnancyProfile | null;
  healthLogs: HealthLog[];
  kickSessions: KickSession[];
  contractions: ContractionRecord[];
  milestones: PrenatalMilestone[];
  supplements: SupplementItem[];
  /** Map of YYYY-MM-DD -> array of completed supplement IDs */
  supplementLogs: Record<string, string[]>;
  hospitalChecklist: ChecklistItem[];
  ultrasoundPhotos: UltrasoundPhoto[];
  bellyRecords: BellyGrowthRecord[];
  /** Map of YYYY-MM-DD -> array of completed exercise IDs */
  exerciseLogs: Record<string, string[]>;
  familyMembers: FamilyMember[];
  familyPhotos?: FamilyPhoto[];
  familyShareSettings: FamilyShareSettings;
  familyRoomCode?: string;
  joinedFamilySession?: JoinedFamilySession | null;
  appSettings?: AppSettings;
  premiumPackage?: PremiumPackageState;
  birthPlanIds?: string[];
  favoriteBabyNames?: string[];
  doctorQuestions?: string[];
}
