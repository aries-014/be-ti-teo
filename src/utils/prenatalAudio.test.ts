import { describe, expect, it } from 'vitest';
import { PRENATAL_MUSIC_TRACKS } from '../data/pregnancyCareExtras';
import { encodeSamplesToWav, synthesizePrenatalSamples } from './prenatalAudio';

describe('prenatalAudio & curated music sources', () => {
  it('provides curated YouTube IDs for all 25 tracks and Wikimedia MP3 links for classical works', () => {
    expect(PRENATAL_MUSIC_TRACKS.length).toBe(25);
    for (const track of PRENATAL_MUSIC_TRACKS) {
      expect(track.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      if (track.freeMp3Url) {
        expect(track.freeMp3Url.startsWith('https://upload.wikimedia.org/')).toBe(true);
        expect(track.freeMp3Url.endsWith('.mp3')).toBe(true);
      }
    }
  });

  it.each(PRENATAL_MUSIC_TRACKS)(
    'synthesizes audible offline fallback WAV for $id',
    (track) => {
      const samples = synthesizePrenatalSamples(track.engineId);
      expect(samples.length).toBeGreaterThan(22050 * 5);

      let sumSq = 0;
      let maxAbs = 0;
      for (let i = 0; i < samples.length; i++) {
        const v = samples[i];
        sumSq += v * v;
        const a = Math.abs(v);
        if (a > maxAbs) maxAbs = a;
      }
      const rms = Math.sqrt(sumSq / samples.length);
      expect(rms).toBeGreaterThan(0.05);
      expect(maxAbs).toBeLessThanOrEqual(0.85);

      const wav = encodeSamplesToWav(samples);
      expect(String.fromCharCode(wav[0], wav[1], wav[2], wav[3])).toBe('RIFF');
      expect(String.fromCharCode(wav[8], wav[9], wav[10], wav[11])).toBe('WAVE');
      expect(wav.byteLength).toBe(44 + samples.length * 2);
    }
  );
});
