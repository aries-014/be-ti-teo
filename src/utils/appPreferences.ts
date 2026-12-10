import type {
  AppLanguage,
  AppTheme,
  BabyGender,
  PregnancyAppState,
} from '../types/pregnancy';
import { formatLocalDate } from './pregnancyCalc';

export interface ThemeOptionMeta {
  id: AppTheme;
  nameVi: string;
  nameEn: string;
  descriptionVi: string;
  descriptionEn: string;
  swatchBg: string;
  swatchSurface: string;
  swatchPrimary: string;
  swatchSecondary: string;
  metaThemeColor: string;
}

export const THEME_OPTIONS: ThemeOptionMeta[] = [
  {
    id: 'pastel-pink',
    nameVi: 'Hồng phấn ấm áp (Mặc định)',
    nameEn: 'Warm Pastel Pink (Default)',
    descriptionVi: 'Màu kem đào dịu nhẹ hiện tại của Bé Tí Tẹo',
    descriptionEn: 'Soft cream & warm blush pink default look',
    swatchBg: '#FDF6F0',
    swatchSurface: '#FFFBF7',
    swatchPrimary: '#E87A90',
    swatchSecondary: '#7BAE9B',
    metaThemeColor: '#E87A90',
  },
  {
    id: 'light',
    nameVi: 'Giao diện Sáng tinh khôi',
    nameEn: 'Crisp Light Mode',
    descriptionVi: 'Nền trắng sáng rõ nét, dễ đọc dưới ánh nắng',
    descriptionEn: 'Bright clean white surface with crisp contrast',
    swatchBg: '#F1F5F9',
    swatchSurface: '#FFFFFF',
    swatchPrimary: '#E11D48',
    swatchSecondary: '#0D9488',
    metaThemeColor: '#FFFFFF',
  },
  {
    id: 'dark',
    nameVi: 'Giao diện Tối dịu mắt',
    nameEn: 'Cozy Dark Mode',
    descriptionVi: 'Nền tối ấm giảm chói mắt khi mẹ dùng ban đêm',
    descriptionEn: 'Warm dark surface for comfortable night reading',
    swatchBg: '#121015',
    swatchSurface: '#1D1922',
    swatchPrimary: '#F08CA0',
    swatchSecondary: '#7EC4AA',
    metaThemeColor: '#121015',
  },
  {
    id: 'navy-dark',
    nameVi: 'Màu Xanh đen đêm khuya',
    nameEn: 'Midnight Navy Blue',
    descriptionVi: 'Tông xanh đen sâu sang trọng kết hợp xanh ngọc',
    descriptionEn: 'Deep midnight navy blue with calming teal accents',
    swatchBg: '#091122',
    swatchSurface: '#121D36',
    swatchPrimary: '#38BDF8',
    swatchSecondary: '#F472B6',
    metaThemeColor: '#091122',
  },
  {
    id: 'mint-sage',
    nameVi: 'Xanh bạc hà thiên nhiên',
    nameEn: 'Fresh Mint Sage',
    descriptionVi: 'Tông xanh lá non thư thái, thanh mát dịu nhẹ',
    descriptionEn: 'Calming botanical mint & eucalyptus tones',
    swatchBg: '#EDF7F2',
    swatchSurface: '#F9FEFB',
    swatchPrimary: '#2F8F6B',
    swatchSecondary: '#E87A90',
    metaThemeColor: '#2F8F6B',
  },
  {
    id: 'lavender-calm',
    nameVi: 'Tím oải hương thư giãn',
    nameEn: 'Soft Lavender Calm',
    descriptionVi: 'Sắc tím oải hương nhẹ nhàng giúp mẹ dễ ngủ',
    descriptionEn: 'Gentle pastel lavender & violet tones',
    swatchBg: '#F4F0FA',
    swatchSurface: '#FCF9FF',
    swatchPrimary: '#8B5CF6',
    swatchSecondary: '#EC4899',
    metaThemeColor: '#8B5CF6',
  },
];

export const GENDER_LABELS: Record<
  BabyGender,
  { vi: string; en: string; emoji: string; badgeClass: string }
> = {
  unknown: {
    vi: 'Chưa biết',
    en: 'Surprise / Unknown',
    emoji: '✨',
    badgeClass: 'bg-[#FAF4F1] text-[#6E5C63]',
  },
  girl: {
    vi: 'Bé gái',
    en: 'Baby Girl',
    emoji: '🎀',
    badgeClass: 'bg-[#FDF0F3] text-[#C84E68]',
  },
  boy: {
    vi: 'Bé trai',
    en: 'Baby Boy',
    emoji: '💙',
    badgeClass: 'bg-[#EEF5FA] text-[#2E6F9E]',
  },
};

export interface ActiveReminderBanner {
  id: 'medicine' | 'water' | 'checkup' | 'health';
  title: string;
  message: string;
  timeLabel: string;
}

export function buildActiveReminderBanners(
  state: PregnancyAppState,
  now: Date = new Date()
): ActiveReminderBanner[] {
  const settings = state.appSettings;
  const reminders = settings?.reminders;
  const lang: AppLanguage = settings?.language ?? 'vi';
  if (!reminders?.enabled || !state.profile) return [];

  const todayStr = formatLocalDate(now);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const banners: ActiveReminderBanner[] = [];

  const parseMinutes = (hhmm: string): number => {
    const [h, m] = hhmm.split(':').map(Number);
    return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
  };

  // 1. Medicine reminder
  if (reminders.medicine.enabled) {
    const activeSupplements = state.supplements.filter((s) => s.active);
    const takenIds = state.supplementLogs[todayStr] ?? [];
    const remaining = activeSupplements.filter((s) => !takenIds.includes(s.id));
    if (remaining.length > 0 && currentMinutes >= parseMinutes(reminders.medicine.time)) {
      banners.push({
        id: 'medicine',
        timeLabel: reminders.medicine.time,
        title:
          lang === 'en'
            ? `Supplements reminder (${remaining.length} left)`
            : `Nhắc uống thuốc & vitamin (${remaining.length} loại chưa tích)`,
        message:
          lang === 'en'
            ? `Remaining today: ${remaining.map((r) => r.name).join(', ')}.`
            : `Hôm nay mẹ còn: ${remaining.map((r) => r.name).join(', ')}.`,
      });
    }
  }

  // 2. Water reminder
  if (reminders.water.enabled) {
    const goal = state.profile.dailyWaterGoalCups || 8;
    const todayLog = state.healthLogs.find((l) => l.date === todayStr);
    const drunk = todayLog?.waterCups ?? 0;
    const startMin = parseMinutes(reminders.water.startTime);
    const endMin = parseMinutes(reminders.water.endTime);
    if (drunk < goal && currentMinutes >= startMin && currentMinutes <= endMin) {
      banners.push({
        id: 'water',
        timeLabel: `${reminders.water.intervalHours}h/${lang === 'en' ? 'interval' : 'lần'}`,
        title:
          lang === 'en'
            ? `Stay hydrated (${drunk}/${goal} cups)`
            : `Nhắc uống nước ấm (${drunk}/${goal} ly)`,
        message:
          lang === 'en'
            ? `You need ${goal - drunk} more cups to reach today's hydration goal.`
            : `Mẹ uống thêm ${goal - drunk} ly nữa để đạt mục tiêu hôm nay nhé.`,
      });
    }
  }

  // 3. Checkup reminder
  if (reminders.checkup.enabled) {
    const daysWindow = Math.max(0, reminders.checkup.daysBefore || 2);
    const upcomingScheduled = state.milestones.filter((m) => {
      if (m.completed || !m.scheduledDate) return false;
      const target = new Date(`${m.scheduledDate}T00:00:00`);
      const todayMid = new Date(`${todayStr}T00:00:00`);
      const diffDays = Math.round((target.getTime() - todayMid.getTime()) / (24 * 60 * 60 * 1000));
      return diffDays >= 0 && diffDays <= daysWindow;
    });
    if (upcomingScheduled.length > 0) {
      const next = upcomingScheduled[0];
      banners.push({
        id: 'checkup',
        timeLabel: reminders.checkup.time,
        title:
          lang === 'en'
            ? `Upcoming checkup: ${next.title}`
            : `Nhắc lịch khám sắp tới: ${next.title}`,
        message:
          lang === 'en'
            ? `Scheduled on ${next.scheduledDate}. Prepare your maternity folder.`
            : `Lịch hẹn ngày ${next.scheduledDate}. Mẹ nhớ mang theo sổ khám thai & thẻ BHYT.`,
      });
    }
  }

  // 4. Health & Kick counting reminder
  if (reminders.health.enabled && currentMinutes >= parseMinutes(reminders.health.time)) {
    const hasHealthOrKickToday =
      state.healthLogs.some(
        (l) => l.date === todayStr && (l.weightKg !== undefined || l.systolicBp !== undefined)
      ) || state.kickSessions.some((k) => k.startedAt.startsWith(todayStr));
    if (!hasHealthOrKickToday) {
      banners.push({
        id: 'health',
        timeLabel: reminders.health.time,
        title:
          lang === 'en'
            ? 'Daily health & baby kicks check-in'
            : 'Kiểm tra sức khỏe & đếm thai máy hôm nay',
        message:
          lang === 'en'
            ? 'Log your weight/blood pressure or count baby kicks for 10 movements.'
            : 'Dành ít phút ghi nhận cân nặng/huyết áp hoặc đếm cử động của bé nhé.',
      });
    }
  }

  return banners;
}

export async function sendBrowserNotification(title: string, body: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  let permission = Notification.permission;
  if (permission === 'default') {
    try {
      permission = await Notification.requestPermission();
    } catch {
      return false;
    }
  }
  if (permission !== 'granted') return false;
  try {
    new Notification(title, {
      body,
      icon: './icon-192.png',
      badge: './icon-192.png',
    });
    return true;
  } catch {
    return false;
  }
}

export const UI_COPY = {
  vi: {
    appTagline: 'Đồng hành cùng mẹ & bé',
    nav: {
      overview: 'Tổng quan',
      health: 'Sức khỏe',
      tracker: 'Bé yêu',
      schedule: 'Lịch khám',
      family: 'Gia đình',
      handbook: 'Cẩm nang',
    },
    handbookTabs: {
      nutrition: 'Dinh dưỡng',
      qa: 'Hỏi đáp & Tên',
      prenatal: 'Thai giáo',
      benefits: 'Quyền lợi',
      hospitals: 'Gói viện',
      bag: 'Đi sinh',
    },
  },
  en: {
    appTagline: 'Gentle pregnancy companion',
    nav: {
      overview: 'Overview',
      health: 'Health',
      tracker: 'Baby',
      schedule: 'Schedule',
      family: 'Family',
      handbook: 'Handbook',
    },
    handbookTabs: {
      nutrition: 'Nutrition',
      qa: 'Q&A & Names',
      prenatal: 'Prenatal Ed',
      benefits: 'Benefits',
      hospitals: 'Hospitals',
      bag: 'Delivery',
    },
  },
} as const;
