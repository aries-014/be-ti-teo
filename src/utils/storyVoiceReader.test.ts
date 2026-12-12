import { describe, expect, it } from 'vitest';
import {
  REGIONAL_VOICE_PROFILES,
  STORY_SPEED_PRESETS,
  STORY_VOICE_PROFILES,
  STYLE_VOICE_PROFILES,
  clampReadingRate,
  computeEffectiveSpeechParams,
  getVoiceProfileById,
  pickSystemVoiceForProfile,
} from './storyVoiceReader';

describe('storyVoiceReader', () => {
  it('separates regional Vietnamese voices (Bac/Trung/Nam, Male/Female) and style voices', () => {
    expect(STORY_VOICE_PROFILES.length).toBeGreaterThanOrEqual(12);
    expect(REGIONAL_VOICE_PROFILES.length).toBe(6);
    expect(STYLE_VOICE_PROFILES.length).toBe(6);
    expect(STORY_SPEED_PRESETS.length).toBeGreaterThanOrEqual(5);

    const ids = new Set(STORY_VOICE_PROFILES.map((v) => v.id));
    expect(ids.size).toBe(STORY_VOICE_PROFILES.length);

    const regions = new Set(REGIONAL_VOICE_PROFILES.map((v) => v.regionVi));
    expect(regions.has('Miền Bắc')).toBe(true);
    expect(regions.has('Miền Trung')).toBe(true);
    expect(regions.has('Miền Nam')).toBe(true);

    for (const r of ['Miền Bắc', 'Miền Trung', 'Miền Nam']) {
      const inRegion = REGIONAL_VOICE_PROFILES.filter((v) => v.regionVi === r);
      expect(inRegion.some((v) => v.gender === 'female')).toBe(true);
      expect(inRegion.some((v) => v.gender === 'male')).toBe(true);
    }

    for (const v of STORY_VOICE_PROFILES) {
      expect(v.styleTagVi.length).toBeGreaterThan(2);
      expect(v.bestForVi.length).toBeGreaterThan(5);
      expect(v.descVi.length).toBeGreaterThan(10);
      expect(v.pauseMs).toBeGreaterThanOrEqual(150);
    }
  });

  it('clamps reading rates safely and computes distinct persona-adjusted pitch & speed', () => {
    expect(clampReadingRate(0.2)).toBe(0.6);
    expect(clampReadingRate(2.8)).toBe(1.5);
    expect(clampReadingRate(1.15)).toBe(1.15);

    const podcast = getVoiceProfileById('style-tram-am-podcast');
    const livelyFemale = getVoiceProfileById('style-nu-soi-noi');
    const podcastParams = computeEffectiveSpeechParams(podcast, 1.0);
    const livelyParams = computeEffectiveSpeechParams(livelyFemale, 1.0);
    expect(podcastParams.pitch).toBeLessThan(livelyParams.pitch);
    expect(podcastParams.rate).toBeLessThan(livelyParams.rate);
    expect(podcast.pauseMs).toBeGreaterThan(livelyFemale.pauseMs);
  });

  it('picks language- and gender-appropriate system voices when available', () => {
    const fakeVoices = [
      { name: 'Microsoft HoaiMy Online', lang: 'vi-VN', voiceURI: 'vi-f' },
      { name: 'Microsoft NamMinh Online', lang: 'vi-VN', voiceURI: 'vi-m' },
      { name: 'Microsoft Jenny Online', lang: 'en-US', voiceURI: 'en-f' },
    ] as unknown as SpeechSynthesisVoice[];

    const bacNam = getVoiceProfileById('bac-nam-chuan');
    const bacNu = getVoiceProfileById('bac-nu-chuan');

    expect(pickSystemVoiceForProfile(bacNam, 'vi', fakeVoices)?.voiceURI).toBe('vi-m');
    expect(pickSystemVoiceForProfile(bacNu, 'vi', fakeVoices)?.voiceURI).toBe('vi-f');
    expect(pickSystemVoiceForProfile(bacNu, 'en', fakeVoices)?.voiceURI).toBe('en-f');
    expect(pickSystemVoiceForProfile(bacNu, 'vi', fakeVoices, 'vi-m')?.voiceURI).toBe('vi-m');
  });
});
