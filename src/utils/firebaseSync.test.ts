import { describe, expect, it } from 'vitest';
import {
  isLocalOrPrivateHost,
  PUBLIC_WEB_APP_URL,
  resolvePublicShareBaseUrl,
} from './familyShare';
import { HOSPITAL_MATERNITY_PACKAGES } from '../data/hospitalPackagesData';
import {
  buildRoomInviteUrl,
  extractRoomMembers,
  extractRoomMessages,
  extractRoomPhotos,
  generateRoomCode,
  normalizeRoomCode,
  parseRoomHash,
} from './firebaseSync';
import type { FamilyRoomState } from '../types/pregnancy';

describe('firebaseSync helpers', () => {
  it('detects private/local hosts and defaults to public GitHub Pages URL for 4G/5G sharing', () => {
    expect(isLocalOrPrivateHost('localhost')).toBe(true);
    expect(isLocalOrPrivateHost('127.0.0.1')).toBe(true);
    expect(isLocalOrPrivateHost('192.168.1.15')).toBe(true);
    expect(isLocalOrPrivateHost('10.0.0.8')).toBe(true);
    expect(isLocalOrPrivateHost('172.20.10.2')).toBe(true);
    expect(isLocalOrPrivateHost('aries-014.github.io')).toBe(false);
    expect(resolvePublicShareBaseUrl()).toBe(PUBLIC_WEB_APP_URL);
  });

  it('normalizes room codes and parses #room= hashes', () => {
    expect(normalizeRoomCode(' btt 4829 ')).toBe('BTT-4829');
    expect(normalizeRoomCode('btt_12/ab')).toBe('BTT12AB');

    const url = buildRoomInviteUrl('btt 4829', 'https://aries-014.github.io/be-ti-teo/');
    expect(url).toBe('https://aries-014.github.io/be-ti-teo/#room=BTT-4829');

    const parsed = parseRoomHash('#room=btt-4829');
    expect(parsed).toBe('BTT-4829');
    expect(parseRoomHash('#share=abc')).toBeNull();
  });

  it('generates valid formatted room codes', () => {
    const code = generateRoomCode();
    expect(code).toMatch(/^BTT-[A-Z2-9]{4}$/);
  });

  it('extracts and sorts room members and messages chronologically', () => {
    const mockRoom: FamilyRoomState = {
      roomCode: 'BTT-TEST',
      createdAt: '2026-12-07T08:00:00Z',
      updatedAt: '2026-12-07T09:00:00Z',
      hostDeviceId: 'dev-mom',
      snapshot: {
        version: 1,
        sharedAt: '2026-12-07T08:00:00Z',
        momName: 'Minh Thư',
        babyNickname: 'Bé Mây',
        inputMode: 'edd',
        referenceDate: '2027-04-01',
        permissions: {
          babyGrowth: true,
          healthMetrics: true,
          kickAndContractions: true,
          scheduleAndBag: true,
        },
      },
      members: {
        m2: {
          id: 'm2',
          name: 'Bà Nội',
          role: 'Ông / Bà',
          addedAt: '2026-12-07T08:05:00Z',
        },
        m1: {
          id: 'm1',
          name: 'Bố Hoàng',
          role: 'Bố của bé',
          addedAt: '2026-12-07T08:01:00Z',
        },
      },
      messages: {
        msg2: {
          id: 'msg2',
          senderName: 'Bố Hoàng',
          senderRole: 'Bố của bé',
          senderDeviceId: 'dev-dad',
          text: 'Chiều bố mua sữa về nhé',
          createdAt: '2026-12-07T09:02:00Z',
        },
        msg1: {
          id: 'msg1',
          senderName: 'Minh Thư',
          senderRole: 'Mẹ bầu',
          senderDeviceId: 'dev-mom',
          text: 'Hôm nay con đạp khỏe lắm',
          createdAt: '2026-12-07T09:00:00Z',
        },
      },
    };

    const members = extractRoomMembers(mockRoom);
    expect(members.map((m) => m.name)).toEqual(['Bố Hoàng', 'Bà Nội']);

    const msgs = extractRoomMessages(mockRoom);
    expect(msgs.map((m) => m.id)).toEqual(['msg1', 'msg2']);

    mockRoom.photos = {
      p1: {
        id: 'p1',
        title: 'Ảnh siêu âm cũ',
        takenDate: '2026-12-01',
        uploaderName: 'Minh Thư',
        uploaderRole: 'Mẹ bầu',
        uploaderDeviceId: 'dev-mom',
        category: 'ultrasound',
        dataUrl: 'data:image/jpeg;base64,AAA',
        createdAt: '2026-12-01T08:00:00Z',
      },
      p2: {
        id: 'p2',
        title: 'Hai mẹ con chụp hôm nay',
        takenDate: '2026-12-09',
        uploaderName: 'Minh Thư',
        uploaderRole: 'Mẹ bầu',
        uploaderDeviceId: 'dev-mom',
        category: 'mom_baby',
        dataUrl: 'data:image/jpeg;base64,BBB',
        createdAt: '2026-12-09T09:00:00Z',
      },
    };
    const photos = extractRoomPhotos(mockRoom);
    expect(photos.map((p) => p.id)).toEqual(['p2', 'p1']);
  });

  it('includes expanded provincial hospitals sourced from Vietnam Health Departments', () => {
    expect(HOSPITAL_MATERNITY_PACKAGES.length).toBeGreaterThanOrEqual(45);
    const withAuthority = HOSPITAL_MATERNITY_PACKAGES.filter((h) => h.healthAuthority);
    expect(withAuthority.length).toBeGreaterThanOrEqual(20);
  });
});
