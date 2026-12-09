import type { LiveHospitalRatesFeed } from '../data/hospitalPackagesData';
import type {
  FamilyMember,
  FamilyMessage,
  FamilyPhoto,
  FamilyRole,
  FamilyRoomState,
  FamilySharedSnapshot,
} from '../types/pregnancy';
import { resolvePublicShareBaseUrl } from './familyShare';

export const FIREBASE_DB_URL =
  'https://be-ti-teo-a556b-default-rtdb.asia-southeast1.firebasedatabase.app';

const DEVICE_ID_STORAGE_KEY = 'mombaby_device_id_v1';

export function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing) return existing;
    const created = `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return `dev-${Date.now().toString(36)}`;
  }
}

export function normalizeRoomCode(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '-')
    .replace(/[^A-Z0-9-]/g, '');
}

export function generateRoomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `BTT-${suffix}`;
}

export function buildRoomInviteUrl(roomCode: string, originHref?: string): string {
  const code = normalizeRoomCode(roomCode);
  const base = resolvePublicShareBaseUrl(originHref);
  return `${base}#room=${encodeURIComponent(code)}`;
}

export function parseRoomHash(hash: string): string | null {
  if (!hash.startsWith('#room=')) return null;
  const code = normalizeRoomCode(decodeURIComponent(hash.slice('#room='.length)));
  return code.length >= 4 ? code : null;
}

async function rtdbRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`${FIREBASE_DB_URL}${path}`, {
      ...init,
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) {
      throw new Error(`Firebase RTDB HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function fetchFamilyRoom(roomCode: string): Promise<FamilyRoomState | null> {
  const code = normalizeRoomCode(roomCode);
  if (!code) return null;
  const data = await rtdbRequest<FamilyRoomState | null>(`/rooms/${code}.json`);
  if (!data || !data.snapshot) return null;
  return data;
}

export async function publishMomRoom(
  roomCode: string,
  snapshot: FamilySharedSnapshot,
  localMembers: FamilyMember[]
): Promise<FamilyRoomState> {
  const code = normalizeRoomCode(roomCode);
  const now = new Date().toISOString();
  const deviceId = getOrCreateDeviceId();

  const existing = await fetchFamilyRoom(code);
  const mergedMembers: Record<string, FamilyMember> = {
    ...(existing?.members ?? {}),
  };
  for (const m of localMembers) {
    mergedMembers[m.id] = m;
  }

  const patchBody: Partial<FamilyRoomState> = {
    roomCode: code,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    hostDeviceId: existing?.hostDeviceId ?? deviceId,
    snapshot,
    members: mergedMembers,
  };

  await rtdbRequest(`/rooms/${code}.json`, {
    method: 'PATCH',
    body: JSON.stringify(patchBody),
  });

  const updated = await fetchFamilyRoom(code);
  if (!updated) {
    throw new Error('Không thể đọc lại phòng gia đình sau khi lưu.');
  }
  return updated;
}

export async function syncMomSnapshotOnly(
  roomCode: string,
  snapshot: FamilySharedSnapshot
): Promise<void> {
  const code = normalizeRoomCode(roomCode);
  if (!code) return;
  await rtdbRequest(`/rooms/${code}.json`, {
    method: 'PATCH',
    body: JSON.stringify({
      updatedAt: new Date().toISOString(),
      snapshot,
    }),
  });
}

export async function upsertRoomMember(roomCode: string, member: FamilyMember): Promise<void> {
  const code = normalizeRoomCode(roomCode);
  if (!code) return;
  await rtdbRequest(`/rooms/${code}/members/${encodeURIComponent(member.id)}.json`, {
    method: 'PUT',
    body: JSON.stringify(member),
  });
}

export async function removeRoomMember(roomCode: string, memberId: string): Promise<void> {
  const code = normalizeRoomCode(roomCode);
  if (!code) return;
  await rtdbRequest(`/rooms/${code}/members/${encodeURIComponent(memberId)}.json`, {
    method: 'DELETE',
  });
}

export async function joinFamilyRoom(
  roomCode: string,
  name: string,
  role: FamilyRole,
  existingMemberId?: string
): Promise<{ room: FamilyRoomState; member: FamilyMember }> {
  const code = normalizeRoomCode(roomCode);
  if (!code) {
    throw new Error('Vui lòng nhập mã phòng gia đình hợp lệ.');
  }
  const room = await fetchFamilyRoom(code);
  if (!room) {
    throw new Error('Không tìm thấy phòng gia đình với mã này. Nhờ Mẹ kiểm tra lại mã phòng nhé.');
  }

  const deviceId = getOrCreateDeviceId();
  const memberId = existingMemberId ?? `fam-${deviceId}`;
  const member: FamilyMember = {
    id: memberId,
    name: name.trim(),
    role,
    addedAt: new Date().toISOString(),
  };

  await upsertRoomMember(code, member);
  const refreshed = (await fetchFamilyRoom(code)) ?? {
    ...room,
    members: { ...(room.members ?? {}), [member.id]: member },
  };
  return { room: refreshed, member };
}

export async function sendFamilyMessage(
  roomCode: string,
  senderName: string,
  senderRole: string,
  text: string
): Promise<FamilyMessage> {
  const code = normalizeRoomCode(roomCode);
  const trimmed = text.trim();
  if (!code || !trimmed) {
    throw new Error('Nội dung tin nhắn không được để trống.');
  }
  const now = new Date().toISOString();
  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const message: FamilyMessage = {
    id,
    senderName,
    senderRole,
    senderDeviceId: getOrCreateDeviceId(),
    text: trimmed,
    createdAt: now,
  };

  await rtdbRequest(`/rooms/${code}/messages/${id}.json`, {
    method: 'PUT',
    body: JSON.stringify(message),
  });
  await rtdbRequest(`/rooms/${code}.json`, {
    method: 'PATCH',
    body: JSON.stringify({ updatedAt: now }),
  });

  return message;
}

export function extractRoomMembers(room: FamilyRoomState | null): FamilyMember[] {
  if (!room?.members) return [];
  return Object.values(room.members).sort((a, b) => a.addedAt.localeCompare(b.addedAt));
}

export function extractRoomMessages(room: FamilyRoomState | null): FamilyMessage[] {
  if (!room?.messages) return [];
  return Object.values(room.messages).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function uploadRoomPhoto(roomCode: string, photo: FamilyPhoto): Promise<FamilyPhoto> {
  const code = normalizeRoomCode(roomCode);
  if (!code) {
    throw new Error('Mã phòng gia đình không hợp lệ.');
  }
  await rtdbRequest(`/rooms/${code}/photos/${encodeURIComponent(photo.id)}.json`, {
    method: 'PUT',
    body: JSON.stringify(photo),
  });
  await rtdbRequest(`/rooms/${code}.json`, {
    method: 'PATCH',
    body: JSON.stringify({ updatedAt: new Date().toISOString() }),
  });
  return photo;
}

export async function deleteRoomPhoto(roomCode: string, photoId: string): Promise<void> {
  const code = normalizeRoomCode(roomCode);
  if (!code) return;
  await rtdbRequest(`/rooms/${code}/photos/${encodeURIComponent(photoId)}.json`, {
    method: 'DELETE',
  });
}

export function extractRoomPhotos(room: FamilyRoomState | null): FamilyPhoto[] {
  if (!room?.photos) return [];
  return Object.values(room.photos).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function fetchLiveHospitalRates(): Promise<LiveHospitalRatesFeed | null> {
  const data = await rtdbRequest<LiveHospitalRatesFeed | null>('/rooms/_HOSPITAL_RATES_V1.json');
  if (!data || typeof data !== 'object' || !data.rates) return null;
  return data;
}

export interface PreActivationRecord {
  active: boolean;
  planType?: 'monthly' | 'lifetime' | 'activation_code';
  note?: string;
}

export async function verifyPreActivationCode(
  rawCode: string
): Promise<{ code: string; planType: 'monthly' | 'lifetime' | 'activation_code' }> {
  const code = normalizeRoomCode(rawCode);
  if (!code || code.length < 4) {
    throw new Error('Mã kích hoạt không hợp lệ.');
  }
  const record = await rtdbRequest<PreActivationRecord | null>(
    `/rooms/_PRE_CODES/${encodeURIComponent(code)}.json`
  );
  if (!record || record.active !== true) {
    throw new Error('Mã kích hoạt không đúng hoặc đã hết hiệu lực.');
  }
  return {
    code,
    planType: record.planType ?? 'activation_code',
  };
}
