import type { ContractionRecord, DateInputMode, HealthLog, PregnancyProfile } from '../types/pregnancy';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
export const FULL_TERM_DAYS = 280; // 40 weeks

/** Parse YYYY-MM-DD in local midnight to avoid timezone drift */
export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

export function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDateVi(dateStr: string): string {
  const date = parseLocalDate(dateStr);
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export interface GestationalInfo {
  lmpDate: Date;
  eddDate: Date;
  totalDaysPregnant: number;
  week: number; // clamped 1..42 for display guide
  rawWeek: number;
  dayOfWeek: number; // 0..6
  daysRemaining: number;
  trimester: 1 | 2 | 3;
  progressPercent: number;
}

export function computeGestationalInfo(
  inputMode: DateInputMode,
  referenceDateStr: string,
  today: Date = new Date()
): GestationalInfo {
  const refDate = parseLocalDate(referenceDateStr);
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const lmpDate = inputMode === 'lmp' ? refDate : addDays(refDate, -FULL_TERM_DAYS);
  const eddDate = inputMode === 'edd' ? refDate : addDays(refDate, FULL_TERM_DAYS);

  const diffDays = Math.floor((todayMidnight.getTime() - lmpDate.getTime()) / MS_PER_DAY);
  const clampedDays = Math.max(0, diffDays);

  const rawWeek = Math.floor(clampedDays / 7);
  const dayOfWeek = clampedDays % 7;
  // Standard medical convention: 0w3d -> week 1 of pregnancy guide, or display rawWeek + remainder
  const guideWeek = Math.min(42, Math.max(1, rawWeek === 0 ? 1 : rawWeek));

  const daysRemaining = Math.max(
    0,
    Math.ceil((eddDate.getTime() - todayMidnight.getTime()) / MS_PER_DAY)
  );

  const trimester: 1 | 2 | 3 = rawWeek < 14 ? 1 : rawWeek < 28 ? 2 : 3;
  const progressPercent = Math.min(100, Math.max(0, Math.round((clampedDays / FULL_TERM_DAYS) * 100)));

  return {
    lmpDate,
    eddDate,
    totalDaysPregnant: clampedDays,
    week: guideWeek,
    rawWeek,
    dayOfWeek,
    daysRemaining,
    trimester,
    progressPercent,
  };
}

export interface WeightGainRecommendation {
  bmi: number;
  categoryLabel: string;
  minTotalKg: number;
  maxTotalKg: number;
  /** Expected cumulative gain range at given gestational week */
  expectedMinAtWeek: number;
  expectedMaxAtWeek: number;
}

export function getWeightGainRecommendation(
  profile: Pick<PregnancyProfile, 'prePregnancyWeightKg' | 'heightCm'>,
  week: number
): WeightGainRecommendation {
  const heightM = Math.max(1.2, profile.heightCm / 100);
  const bmi = Number((profile.prePregnancyWeightKg / (heightM * heightM)).toFixed(1));

  // IOM 2009 guidelines for singleton pregnancy
  let categoryLabel = 'Bình thường';
  let minTotalKg = 11.5;
  let maxTotalKg = 16;

  if (bmi < 18.5) {
    categoryLabel = 'Thiếu cân';
    minTotalKg = 12.5;
    maxTotalKg = 18;
  } else if (bmi >= 25 && bmi < 30) {
    categoryLabel = 'Thừa cân';
    minTotalKg = 7;
    maxTotalKg = 11.5;
  } else if (bmi >= 30) {
    categoryLabel = 'Béo phì';
    minTotalKg = 5;
    maxTotalKg = 9;
  }

  let expectedMinAtWeek = 0;
  let expectedMaxAtWeek = 0;
  if (week <= 13) {
    const ratio = week / 13;
    expectedMinAtWeek = Number((0.5 * ratio).toFixed(1));
    expectedMaxAtWeek = Number((2.0 * ratio).toFixed(1));
  } else {
    const progressRest = Math.min(1, (week - 13) / 27);
    expectedMinAtWeek = Number((0.5 + (minTotalKg - 0.5) * progressRest).toFixed(1));
    expectedMaxAtWeek = Number((2.0 + (maxTotalKg - 2.0) * progressRest).toFixed(1));
  }

  return {
    bmi,
    categoryLabel,
    minTotalKg,
    maxTotalKg,
    expectedMinAtWeek,
    expectedMaxAtWeek,
  };
}

export interface HealthAlert {
  level: 'warning' | 'info';
  title: string;
  message: string;
}

export function evaluateHealthLogAlerts(log: HealthLog): HealthAlert[] {
  const alerts: HealthAlert[] = [];

  if (log.systolicBp !== undefined && log.diastolicBp !== undefined) {
    if (log.systolicBp >= 140 || log.diastolicBp >= 90) {
      alerts.push({
        level: 'warning',
        title: 'Huyết áp cao cần lưu ý',
        message: `Chỉ số ${log.systolicBp}/${log.diastolicBp} mmHg vượt ngưỡng 140/90. Mẹ nên nghỉ ngơi, đo lại sau 15 phút và liên hệ bác sĩ nếu kèm đau đầu hoặc nhìn mờ.`,
      });
    } else if (log.systolicBp < 90 || log.diastolicBp < 60) {
      alerts.push({
        level: 'info',
        title: 'Huyết áp hơi thấp',
        message: `Chỉ số ${log.systolicBp}/${log.diastolicBp} mmHg hơi thấp. Mẹ chú ý đứng lên chậm rãi, uống đủ nước và ăn nhẹ đầy đủ.`,
      });
    }
  }

  if (log.bloodSugarMmol !== undefined) {
    const isFasting = log.bloodSugarTiming !== 'postmeal';
    if (isFasting && log.bloodSugarMmol >= 5.1) {
      alerts.push({
        level: 'warning',
        title: 'Đường huyết lúc đói hơi cao',
        message: `Chỉ số ${log.bloodSugarMmol} mmol/L (ngưỡng khuyến nghị lúc đói < 5.1 mmol/L). Mẹ nên theo dõi thêm và trao đổi với bác sĩ sản khoa.`,
      });
    } else if (!isFasting && log.bloodSugarMmol >= 7.8) {
      alerts.push({
        level: 'warning',
        title: 'Đường huyết sau ăn hơi cao',
        message: `Chỉ số ${log.bloodSugarMmol} mmol/L (khuyến nghị sau ăn 1h < 7.8 mmol/L). Mẹ chú ý chia nhỏ bữa ăn và hạn chế tinh bột nhanh.`,
      });
    }
  }

  return alerts;
}

/**
 * Checks 5-1-1 labor rule on recent contractions:
 * Contractions <= 5 minutes apart, lasting >= 60 seconds, sustained ~1 hour.
 */
export function evaluateContraction511(contractions: ContractionRecord[]): {
  shouldAlert: boolean;
  avgDurationSec: number;
  avgIntervalSec: number | null;
} {
  if (contractions.length === 0) {
    return { shouldAlert: false, avgDurationSec: 0, avgIntervalSec: null };
  }

  const sorted = [...contractions].sort(
    (a, b) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime()
  );
  const latestMs = new Date(sorted[sorted.length - 1].startedAt).getTime();
  const windowRecords = sorted.filter(
    (c) => latestMs - new Date(c.startedAt).getTime() <= 70 * 60 * 1000
  );

  const avgDurationSec = Math.round(
    windowRecords.reduce((sum, c) => sum + c.durationSeconds, 0) / windowRecords.length
  );

  const intervals = windowRecords
    .map((c) => c.intervalSeconds)
    .filter((v): v is number => typeof v === 'number' && v > 0);

  const avgIntervalSec =
    intervals.length > 0
      ? Math.round(intervals.reduce((sum, v) => sum + v, 0) / intervals.length)
      : null;

  const spanMs =
    new Date(windowRecords[windowRecords.length - 1].startedAt).getTime() -
    new Date(windowRecords[0].startedAt).getTime();

  const shouldAlert =
    windowRecords.length >= 8 &&
    avgDurationSec >= 55 &&
    avgIntervalSec !== null &&
    avgIntervalSec <= 330 &&
    spanMs >= 45 * 60 * 1000;

  return { shouldAlert, avgDurationSec, avgIntervalSec };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
