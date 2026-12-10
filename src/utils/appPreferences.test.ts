import { describe, expect, it } from 'vitest';
import {
  buildActiveReminderBanners,
  GENDER_LABELS,
  THEME_OPTIONS,
  UI_COPY,
} from './appPreferences';
import { createDemoState, createInitialState, DEFAULT_APP_SETTINGS, normalizeAppSettings } from './storage';
import { addDays, formatLocalDate } from './pregnancyCalc';

describe('appPreferences & reminders', () => {
  it('provides 6 distinct themes and all 3 baby gender options', () => {
    const themeIds = THEME_OPTIONS.map((t) => t.id);
    expect(themeIds).toEqual([
      'pastel-pink',
      'light',
      'dark',
      'navy-dark',
      'mint-sage',
      'lavender-calm',
    ]);
    expect(Object.keys(GENDER_LABELS)).toEqual(['unknown', 'girl', 'boy']);
    expect(Object.keys(UI_COPY.vi.handbookTabs)).toEqual([
      'nutrition',
      'qa',
      'prenatal',
      'benefits',
      'hospitals',
      'bag',
    ]);
    expect(Object.keys(UI_COPY.en.handbookTabs)).toEqual([
      'nutrition',
      'qa',
      'prenatal',
      'benefits',
      'hospitals',
      'bag',
    ]);
    expect(createInitialState(null).premiumPackage?.isPremium).toBe(false);
  });

  it('normalizes partial app settings safely', () => {
    const normalized = normalizeAppSettings({
      language: 'en',
      theme: 'navy-dark',
    });
    expect(normalized.language).toBe('en');
    expect(normalized.theme).toBe('navy-dark');
    expect(normalized.reminders.medicine.time).toBe(
      DEFAULT_APP_SETTINGS.reminders.medicine.time
    );

    const fallback = normalizeAppSettings(null);
    expect(fallback.theme).toBe('pastel-pink');
    expect(fallback.language).toBe('vi');
  });

  it('generates active reminder banners for medicine, water, checkups, and health', () => {
    const now = new Date(2026, 11, 9, 20, 30); // 20:30
    const state = createDemoState(now);
    const tomorrow = formatLocalDate(addDays(now, 1));
    state.milestones[0] = {
      ...state.milestones[0],
      completed: false,
      scheduledDate: tomorrow,
    };
    state.appSettings = {
      ...DEFAULT_APP_SETTINGS,
      reminders: {
        enabled: true,
        medicine: { enabled: true, time: '08:00' },
        water: { enabled: true, intervalHours: 2, startTime: '08:00', endTime: '22:00' },
        checkup: { enabled: true, daysBefore: 2, time: '09:00' },
        health: { enabled: true, time: '20:00' },
      },
    };
    // Clear today's health log & kicks so water & health reminders trigger
    const todayStr = formatLocalDate(now);
    state.healthLogs = state.healthLogs.filter((l) => l.date !== todayStr);
    state.kickSessions = [];

    const banners = buildActiveReminderBanners(state, now);
    const ids = banners.map((b) => b.id);
    expect(ids).toContain('medicine');
    expect(ids).toContain('water');
    expect(ids).toContain('checkup');
    expect(ids).toContain('health');
  });
});
