import { describe, expect, it } from 'vitest';
import {
  MATERNITY_INSURANCES,
  MATERNITY_VACCINES,
} from '../data/benefitsData';
import {
  getProvincesForRegion,
  HOSPITAL_MATERNITY_PACKAGES,
  HOSPITAL_REGIONS,
  mergeHospitalPackagesWithLiveRates,
} from '../data/hospitalPackagesData';
import { PRENATAL_EXERCISES } from '../data/exercisesData';
import { DEFAULT_MILESTONES, FOOD_CATEGORIES, NUTRITION_GUIDE } from '../data/handbookData';
import { getStageForWeek, PREGNANCY_STAGE_GUIDELINES } from '../data/stageGuidelines';
import {
  computeGestationalInfo,
  evaluateContraction511,
  evaluateHealthLogAlerts,
  getWeightGainRecommendation,
} from './pregnancyCalc';
import type { ContractionRecord, HealthLog } from '../types/pregnancy';

describe('computeGestationalInfo', () => {
  it('calculates gestational age accurately from LMP', () => {
    const today = new Date(2026, 11, 7); // 2026-12-07
    // 140 days earlier = 2026-07-20 -> 20 weeks 0 days
    const info = computeGestationalInfo('lmp', '2026-07-20', today);
    expect(info.rawWeek).toBe(20);
    expect(info.dayOfWeek).toBe(0);
    expect(info.trimester).toBe(2);
    expect(info.daysRemaining).toBe(140);
    expect(info.progressPercent).toBe(50);
  });

  it('calculates gestational age accurately from EDD', () => {
    const today = new Date(2026, 11, 7);
    // EDD 70 days from today -> 210 days pregnant = 30 weeks
    const info = computeGestationalInfo('edd', '2027-02-15', today);
    expect(info.rawWeek).toBe(30);
    expect(info.trimester).toBe(3);
    expect(info.daysRemaining).toBe(70);
  });
});

describe('getWeightGainRecommendation', () => {
  it('returns normal BMI range (11.5-16 kg) for 52kg, 160cm', () => {
    const rec = getWeightGainRecommendation(
      { prePregnancyWeightKg: 52, heightCm: 160 },
      24
    );
    expect(rec.bmi).toBe(20.3);
    expect(rec.categoryLabel).toBe('Bình thường');
    expect(rec.minTotalKg).toBe(11.5);
    expect(rec.maxTotalKg).toBe(16);
  });

  it('returns underweight BMI range for low BMI', () => {
    const rec = getWeightGainRecommendation(
      { prePregnancyWeightKg: 43, heightCm: 160 },
      20
    );
    expect(rec.categoryLabel).toBe('Thiếu cân');
    expect(rec.minTotalKg).toBe(12.5);
    expect(rec.maxTotalKg).toBe(18);
  });
});

describe('evaluateHealthLogAlerts', () => {
  it('flags high blood pressure >= 140/90 and high fasting sugar >= 5.1', () => {
    const log: HealthLog = {
      id: '1',
      date: '2026-12-07',
      time: '08:00',
      systolicBp: 145,
      diastolicBp: 92,
      bloodSugarMmol: 5.5,
      bloodSugarTiming: 'fasting',
      symptoms: [],
    };
    const alerts = evaluateHealthLogAlerts(log);
    expect(alerts).toHaveLength(2);
    expect(alerts[0].level).toBe('warning');
  });

  it('returns no alerts for normal vitals', () => {
    const log: HealthLog = {
      id: '2',
      date: '2026-12-07',
      time: '08:00',
      systolicBp: 115,
      diastolicBp: 75,
      bloodSugarMmol: 4.6,
      bloodSugarTiming: 'fasting',
      symptoms: [],
    };
    expect(evaluateHealthLogAlerts(log)).toHaveLength(0);
  });
});

describe('evaluateContraction511', () => {
  it('triggers 5-1-1 alert when contractions are <= 5 min apart and >= 60s over ~1h', () => {
    const base = new Date('2026-12-07T10:00:00Z').getTime();
    const realistic: ContractionRecord[] = Array.from({ length: 11 }, (_, i) => {
      const start = base + i * 5 * 60 * 1000;
      return {
        id: `r-${i}`,
        startedAt: new Date(start).toISOString(),
        endedAt: new Date(start + 62 * 1000).toISOString(),
        durationSeconds: 62,
        intervalSeconds: i === 0 ? undefined : 300,
        intensity: 'strong',
      };
    });
    const res = evaluateContraction511(realistic);
    expect(res.shouldAlert).toBe(true);
    expect(res.avgDurationSec).toBe(62);
    expect(res.avgIntervalSec).toBe(300);
  });
});

describe('stageGuidelines & food library', () => {
  it('maps every pregnancy week 1-42 to a valid WHO & MoH stage guide', () => {
    for (let w = 1; w <= 42; w++) {
      const stage = getStageForWeek(w);
      expect(w).toBeGreaterThanOrEqual(stage.weekFrom);
      expect(w).toBeLessThanOrEqual(stage.weekTo);
    }
    expect(PREGNANCY_STAGE_GUIDELINES).toHaveLength(5);
  });

  it('includes Hoa quả, Rau củ, Nấm, and Thịt & Cá in NUTRITION_GUIDE with rich Vietnamese produce', () => {
    for (const cat of FOOD_CATEGORIES) {
      const items = NUTRITION_GUIDE.filter((item) => item.category === cat);
      expect(items.length).toBeGreaterThan(0);
    }
    expect(NUTRITION_GUIDE.filter((item) => item.category === 'Hoa quả').length).toBeGreaterThanOrEqual(15);
    expect(NUTRITION_GUIDE.filter((item) => item.category === 'Rau củ').length).toBeGreaterThanOrEqual(15);
  });

  it('includes pre_pregnancy, pregnancy, and postpartum milestones and prenatal exercises', () => {
    expect(DEFAULT_MILESTONES.some((m) => m.phase === 'pre_pregnancy')).toBe(true);
    expect(DEFAULT_MILESTONES.some((m) => m.phase === 'pregnancy')).toBe(true);
    expect(DEFAULT_MILESTONES.some((m) => m.phase === 'postpartum')).toBe(true);
    expect(PRENATAL_EXERCISES).toHaveLength(8);
    expect(PRENATAL_EXERCISES.some((e) => e.trimesters.includes(1))).toBe(true);
    expect(PRENATAL_EXERCISES.some((e) => e.trimesters.includes(2))).toBe(true);
    expect(PRENATAL_EXERCISES.some((e) => e.trimesters.includes(3))).toBe(true);
    for (const ex of PRENATAL_EXERCISES) {
      expect(ex.detailedSteps.length).toBeGreaterThanOrEqual(4);
      expect(ex.stopSigns.length).toBeGreaterThan(0);
    }
  });

  it('provides maternity insurances, pregnancy vaccines, and nationwide hospital maternity packages with province sub-tabs & live merge', () => {
    expect(MATERNITY_INSURANCES.length).toBeGreaterThanOrEqual(4);
    expect(MATERNITY_VACCINES.some((v) => v.status === 'essential')).toBe(true);
    expect(MATERNITY_VACCINES.some((v) => v.status === 'avoid_pregnant')).toBe(true);
    expect(HOSPITAL_MATERNITY_PACKAGES.length).toBeGreaterThanOrEqual(24);
    for (const reg of HOSPITAL_REGIONS) {
      expect(HOSPITAL_MATERNITY_PACKAGES.some((h) => h.region === reg)).toBe(true);
    }
    const northProvinces = getProvincesForRegion('Miền Bắc').map((p) => p.province);
    expect(northProvinces).toContain('Hà Nội');
    expect(northProvinces).toContain('Bắc Ninh');

    const merged = mergeHospitalPackagesWithLiveRates(HOSPITAL_MATERNITY_PACKAGES, {
      syncedAt: '2026-12-09T09:00:00Z',
      rates: {
        'hosp-snbacninh': {
          promoNote: 'Cập nhật trực tuyến: Hỗ trợ BHYT thông tuyến tỉnh',
          updatedAt: '09/12/2026',
        },
      },
    });
    const bn = merged.find((h) => h.id === 'hosp-snbacninh');
    expect(bn?.priceBreakdown.promoNote).toContain('Cập nhật trực tuyến');
    expect(bn?.priceBreakdown.updatedAt).toBe('09/12/2026');
  });
});
