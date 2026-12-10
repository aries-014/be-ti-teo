import { describe, expect, it } from 'vitest';
import { PRENATAL_MUSIC_TRACKS } from '../data/pregnancyCareExtras';
import { encodeSamplesToWav, synthesizePrenatalSamples } from './prenatalAudio';

describe('prenatalAudio WAV synthesizer', () => {
  it('exposes all 22 unique built-in tracks', () => {
    expect(PRENATAL_MUSIC_TRACKS.length).toBe(22);
    const ids = new Set(PRENATAL_MUSIC_TRACKS.map((t) => t.engineId));
    expect(ids.size).toBe(22);
  });

  it.each(PRENATAL_MUSIC_TRACKS)(
    'synthesizes audible, non-clipping 16-bit PCM WAV for $id',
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
      const header = String.fromCharCode(wav[0], wav[1], wav[2], wav[3]);
      const format = String.fromCharCode(wav[8], wav[9], wav[10], wav[11]);
      expect(header).toBe('RIFF');
      expect(format).toBe('WAVE');
      expect(wav.byteLength).toBe(44 + samples.length * 2);
    }
  );
});
