import { getGuideForWeek } from '../data/weeklyGuide';
import type {
  FamilySharedSnapshot,
  PregnancyAppState,
} from '../types/pregnancy';
import {
  computeGestationalInfo,
  formatDisplayDateVi,
  formatDuration,
  formatLocalDate,
} from './pregnancyCalc';

/** Build a privacy-filtered snapshot from the mother's state */
export function buildFamilySnapshot(state: PregnancyAppState): FamilySharedSnapshot | null {
  if (!state.profile) return null;
  const { profile, familyShareSettings } = state;
  const gestInfo = computeGestationalInfo(profile.inputMode, profile.referenceDate);

  const snapshot: FamilySharedSnapshot = {
    version: 1,
    sharedAt: new Date().toISOString(),
    momName: profile.momName,
    babyNickname: profile.babyNickname,
    inputMode: profile.inputMode,
    referenceDate: profile.referenceDate,
    familyNote: familyShareSettings.familyNote.trim() || undefined,
    familyMembers: state.familyMembers.length > 0 ? state.familyMembers : undefined,
    permissions: {
      babyGrowth: familyShareSettings.shareBabyGrowth,
      healthMetrics: familyShareSettings.shareHealthMetrics,
      kickAndContractions: familyShareSettings.shareKickAndContractions,
      scheduleAndBag: familyShareSettings.shareScheduleAndBag,
    },
  };

  if (familyShareSettings.shareHealthMetrics) {
    const latest = [...state.healthLogs]
      .filter(
        (l) =>
          l.weightKg !== undefined ||
          l.systolicBp !== undefined ||
          l.mood !== undefined
      )
      .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))[0];

    if (latest) {
      snapshot.latestHealth = {
        date: latest.date,
        weightKg: latest.weightKg,
        systolicBp: latest.systolicBp,
        diastolicBp: latest.diastolicBp,
        mood: latest.mood,
      };
    }
  }

  if (familyShareSettings.shareKickAndContractions) {
    snapshot.recentKicks = [...state.kickSessions]
      .sort((a, b) => b.startedAt.localeCompare(a.startedAt))
      .slice(0, 3)
      .map((k) => ({
        startedAt: k.startedAt,
        kickCount: k.kickCount,
        durationSeconds: k.durationSeconds,
      }));
    snapshot.contractionCount = state.contractions.length;
  }

  if (familyShareSettings.shareScheduleAndBag) {
    snapshot.upcomingMilestones = state.milestones
      .filter((m) => !m.completed && m.weekTo >= gestInfo.rawWeek)
      .sort((a, b) => a.weekFrom - b.weekFrom)
      .slice(0, 3)
      .map((m) => ({
        title: m.title,
        weekFrom: m.weekFrom,
        weekTo: m.weekTo,
        scheduledDate: m.scheduledDate,
      }));

    const checked = state.hospitalChecklist.filter((c) => c.checked).length;
    const total = state.hospitalChecklist.length;
    const pendingItems = state.hospitalChecklist
      .filter((c) => !c.checked)
      .slice(0, 5)
      .map((c) => c.label);

    snapshot.bagSummary = {
      checked,
      total,
      pendingItems,
    };
  }

  return snapshot;
}

/** UTF-8 safe base64url encode */
export function encodeShareSnapshot(snapshot: FamilySharedSnapshot): string {
  const json = JSON.stringify(snapshot);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** UTF-8 safe base64url decode */
export function decodeShareSnapshot(token: string): FamilySharedSnapshot | null {
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const b64 = padded + '='.repeat(padLen);
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<FamilySharedSnapshot>;
    if (
      !parsed ||
      parsed.version !== 1 ||
      !parsed.momName ||
      !parsed.babyNickname ||
      !parsed.referenceDate
    ) {
      return null;
    }
    return parsed as FamilySharedSnapshot;
  } catch {
    return null;
  }
}

export const PUBLIC_WEB_APP_URL = 'https://aries-014.github.io/be-ti-teo/';

export function isLocalOrPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host.endsWith('.local')) {
    return true;
  }
  if (host.startsWith('192.168.') || host.startsWith('10.')) {
    return true;
  }
  const match172 = /^172\.(\d+)\./.exec(host);
  if (match172) {
    const secondOctet = Number(match172[1]);
    return secondOctet >= 16 && secondOctet <= 31;
  }
  return false;
}

/** Resolve public internet base URL so invite links work over 4G/5G from anywhere */
export function resolvePublicShareBaseUrl(originHref?: string): string {
  if (originHref) return originHref;
  if (typeof window === 'undefined') return PUBLIC_WEB_APP_URL;

  const isCapacitorNative = Boolean(
    (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
  );
  if (isCapacitorNative || isLocalOrPrivateHost(window.location.hostname)) {
    return PUBLIC_WEB_APP_URL;
  }
  return `${window.location.origin}${window.location.pathname}`;
}

export function buildShareUrl(snapshot: FamilySharedSnapshot, originHref?: string): string {
  const encoded = encodeShareSnapshot(snapshot);
  const base = resolvePublicShareBaseUrl(originHref);
  return `${base}#share=${encoded}`;
}

export function parseShareHash(hash: string): FamilySharedSnapshot | null {
  if (!hash.startsWith('#share=')) return null;
  const token = hash.slice('#share='.length).trim();
  if (!token) return null;
  return decodeShareSnapshot(token);
}

/** Format a warm Zalo/Messenger text update for family members */
export function formatFamilySummaryText(
  snapshot: FamilySharedSnapshot,
  shareUrl?: string,
  lang: 'vi' | 'en' = 'vi'
): string {
  const info = computeGestationalInfo(snapshot.inputMode, snapshot.referenceDate);
  const guide = getGuideForWeek(info.week);
  const eddDisplay = formatDisplayDateVi(formatLocalDate(info.eddDate));
  const isEn = lang === 'en';
  const compactUrl =
    shareUrl && shareUrl.includes('#share=') ? PUBLIC_WEB_APP_URL : shareUrl;

  const lines: string[] = [
    isEn
      ? `🌸 PREGNANCY UPDATE — ${snapshot.momName} & ${snapshot.babyNickname}`
      : `🌸 CẬP NHẬT THAI KỲ — Mẹ ${snapshot.momName} & ${snapshot.babyNickname}`,
    isEn
      ? `• Week: Week ${info.rawWeek} (${info.dayOfWeek}d) · Trimester ${info.trimester}`
      : `• Tuần thai: Tuần ${info.rawWeek} (${info.dayOfWeek} ngày) · Tam cá nguyệt ${info.trimester}`,
    isEn
      ? `• Due date: ${eddDisplay} (${info.daysRemaining} days left)`
      : `• Dự sinh: ${eddDisplay} (còn ${info.daysRemaining} ngày)`,
  ];

  if (snapshot.permissions.babyGrowth) {
    const weightStr =
      guide.weightGrams >= 1000
        ? `${(guide.weightGrams / 1000).toFixed(2)} kg`
        : `${guide.weightGrams} g`;
    lines.push(
      isEn
        ? `• Baby size: ${guide.emoji} (~${guide.lengthCm} cm, ${weightStr})`
        : `• Bé tuần này: Cỡ ${guide.fruitName} ${guide.emoji} (~${guide.lengthCm} cm, ${weightStr})`
    );
  }

  if (snapshot.permissions.healthMetrics && snapshot.latestHealth) {
    const h = snapshot.latestHealth;
    const parts: string[] = [];
    if (h.weightKg !== undefined) parts.push(`${h.weightKg} kg`);
    if (h.systolicBp !== undefined && h.diastolicBp !== undefined) {
      parts.push(`${isEn ? 'BP' : 'Huyết áp'} ${h.systolicBp}/${h.diastolicBp} mmHg`);
    }
    if (parts.length > 0) {
      lines.push(
        `• ${isEn ? "Mom's health" : 'Sức khỏe mẹ'} (${formatDisplayDateVi(h.date)}): ${parts.join(' · ')}`
      );
    }
  }

  if (snapshot.permissions.kickAndContractions && snapshot.recentKicks && snapshot.recentKicks.length > 0) {
    const latestKick = snapshot.recentKicks[0];
    lines.push(
      isEn
        ? `• Latest kicks: ${latestKick.kickCount} kicks in ${formatDuration(latestKick.durationSeconds)}`
        : `• Bé đạp gần nhất: ${latestKick.kickCount} lần trong ${formatDuration(latestKick.durationSeconds)}`
    );
  }

  if (snapshot.permissions.scheduleAndBag) {
    if (snapshot.upcomingMilestones && snapshot.upcomingMilestones.length > 0) {
      const m = snapshot.upcomingMilestones[0];
      lines.push(
        isEn
          ? `• Next checkup: Weeks ${m.weekFrom}–${m.weekTo}`
          : `• Mốc khám sắp tới: ${m.title} (Tuần ${m.weekFrom}–${m.weekTo})`
      );
    }
    if (snapshot.bagSummary) {
      lines.push(
        isEn
          ? `• Hospital bag: ${snapshot.bagSummary.checked}/${snapshot.bagSummary.total} items packed`
          : `• Giỏ đồ đi sinh: Đã chuẩn bị ${snapshot.bagSummary.checked}/${snapshot.bagSummary.total} món`
      );
    }
  }

  if (snapshot.familyNote) {
    lines.push(
      isEn
        ? `💌 Mom's note: "${snapshot.familyNote}"`
        : `💌 Lời nhắn của mẹ: "${snapshot.familyNote}"`
    );
  }

  if (compactUrl) {
    lines.push(
      isEn
        ? `🔗 Open Bé Tí Tẹo app: ${compactUrl}`
        : `🔗 Mở app Bé Tí Tẹo: ${compactUrl}`
    );
  }

  return lines.join('\n');
}
