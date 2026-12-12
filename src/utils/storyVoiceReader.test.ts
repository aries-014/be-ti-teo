import { describe, expect, it } from 'vitest';
import {
  STORY_SPEED_PRESETS,
  STORY_VOICE_PROFILES,
  clampReadingRate,
  computeEffectiveSpeechParams,
  getVoiceProfileById,
  pickSystemVoiceForProfile,
} from './storyVoiceReader';

describe('storyVoiceReader', () => {
  it('exposes at least 8 distinct reading voice profiles and speed presets', () => {
    expect(STORY_VOICE_PROFILES.length).toBeGreaterThanOrEqual(8);
    expect(STORY_SPEED_PRESETS.length).toBeGreaterThanOrEqual(5);

    const ids = new Set(STORY_VOICE_PROFILES.map((v) => v.id));
    expect(ids.size).toBe(STORY_VOICE_PROFILES.length);

    const femaleVoices = STORY_VOICE_PROFILES.filter((v) => v.gender === 'female');
    const maleVoices = STORY_VOICE_PROFILES.filter((v) => v.gender === 'male');
    expect(femaleVoices.length).toBeGreaterThanOrEqual(4);
    expect(maleVoices.length).toBeGreaterThanOrEqual(3);
  });

  it('clamps reading rates safely and computes persona-adjusted pitch & speed', () => {
    expect(clampReadingRate(0.2)).toBe(0.6);
    expect(clampReadingRate(2.8)).toBe(1.5);
    expect(clampReadingRate(1.15)).toBe(1.15);

    const dad = getVoiceProfileById('bo-ke-tram-am');
    const fairy = getVoiceProfileById('nang-tien-xanh');
    const dadParams = computeEffectiveSpeechParams(dad, 1.0);
    const fairyParams = computeEffectiveSpeechParams(fairy, 1.0);
    expect(dadParams.pitch).toBeLessThan(fairyParams.pitch);
    expect(computeEffectiveSpeechParams(dad, 1.4).rate).toBeGreaterThan(
      computeEffectiveSpeechParams(dad, 0.7).rate
    );
  });

  it('picks language- and gender-appropriate system voices when available', () => {
    const fakeVoices = [
      { name: 'Microsoft HoaiMy Online', lang: 'vi-VN', voiceURI: 'vi-f' },
      { name: 'Microsoft NamMinh Online', lang: 'vi-VN', voiceURI: 'vi-m' },
      { name: 'Microsoft Jenny Online', lang: 'en-US', voiceURI: 'en-f' },
    ] as unknown as SpeechSynthesisVoice[];

    const dad = getVoiceProfileById('bo-ke-tram-am');
    const tam = getVoiceProfileById('co-tam-diu-dang');

    expect(pickSystemVoiceForProfile(dad, 'vi', fakeVoices)?.voiceURI).toBe('vi-m');
    expect(pickSystemVoiceForProfile(tam, 'vi', fakeVoices)?.voiceURI).toBe('vi-f');
    expect(pickSystemVoiceForProfile(tam, 'en', fakeVoices)?.voiceURI).toBe('en-f');
    expect(pickSystemVoiceForProfile(tam, 'vi', fakeVoices, 'vi-m')?.voiceURI).toBe('vi-m');
  });
});
