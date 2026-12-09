import { describe, expect, it } from 'vitest';
import { HOSPITAL_MATERNITY_PACKAGES } from '../data/hospitalPackagesData';
import { NUTRITION_GUIDE } from '../data/handbookData';
import { getGuideForWeek } from '../data/weeklyGuide';
import {
  buildFamilySnapshot,
  buildShareUrl,
  decodeShareSnapshot,
  encodeShareSnapshot,
  formatFamilySummaryText,
  parseShareHash,
  PUBLIC_WEB_APP_URL,
} from './familyShare';
import { localizeNutritionItem, localizeWeeklyGuide } from './i18nData';
import { createDemoState } from './storage';

describe('familyShare utilities', () => {
  it('encodes and decodes Vietnamese family snapshot roundtrip cleanly', () => {
    const state = createDemoState(new Date(2026, 11, 7));
    const snapshot = buildFamilySnapshot(state);
    expect(snapshot).not.toBeNull();

    const token = encodeShareSnapshot(snapshot!);
    const decoded = decodeShareSnapshot(token);

    expect(decoded).not.toBeNull();
    expect(decoded?.momName).toBe('Minh Thư');
    expect(decoded?.babyNickname).toBe('Bé Mây');
    expect(decoded?.familyNote).toContain('xét nghiệm đường huyết');
    expect(decoded?.bagSummary?.checked).toBe(4);
  });

  it('respects privacy settings when healthMetrics is disabled', () => {
    const state = createDemoState(new Date(2026, 11, 7));
    state.familyShareSettings.shareHealthMetrics = false;
    state.familyShareSettings.shareKickAndContractions = false;

    const snapshot = buildFamilySnapshot(state);
    expect(snapshot?.latestHealth).toBeUndefined();
    expect(snapshot?.recentKicks).toBeUndefined();
    expect(snapshot?.upcomingMilestones?.length).toBeGreaterThan(0);
  });

  it('parses #share= hash and formats Zalo summary text', () => {
    const state = createDemoState(new Date(2026, 11, 7));
    const snapshot = buildFamilySnapshot(state)!;
    const url = buildShareUrl(snapshot, 'http://127.0.0.1:5173/');
    const hash = url.slice(url.indexOf('#'));

    const parsed = parseShareHash(hash);
    expect(parsed?.momName).toBe('Minh Thư');

    const msg = formatFamilySummaryText(snapshot, url);
    expect(msg).toContain('Mẹ Minh Thư & Bé Mây');
    expect(msg).toContain('Giỏ đồ đi sinh');
    expect(msg).not.toContain('#share=');
    expect(msg).toContain(PUBLIC_WEB_APP_URL);

    const roomMsg = formatFamilySummaryText(
      snapshot,
      `${PUBLIC_WEB_APP_URL}#room=BTT-9988`,
      'en'
    );
    expect(roomMsg).toContain('PREGNANCY UPDATE');
    expect(roomMsg).toContain('#room=BTT-9988');
  });

  it('provides nationwide hospital list and complete English localization helpers', () => {
    expect(HOSPITAL_MATERNITY_PACKAGES.length).toBeGreaterThanOrEqual(65);
    const guideEn = localizeWeeklyGuide(getGuideForWeek(24), 'en');
    expect(guideEn.fruitName).toBe('Ear of Corn');

    const foodEn = localizeNutritionItem(NUTRITION_GUIDE[0], 'en');
    expect(foodEn.name).toBe('Avocado');
  });
});
