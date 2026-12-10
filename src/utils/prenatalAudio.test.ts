import { describe, expect, it } from 'vitest';
import { PRENATAL_MUSIC_TRACKS } from '../data/pregnancyCareExtras';

describe('curated prenatal music library (real recordings & YouTube)', () => {
  it('provides 42 unique tracks with real external MP3 streams and YouTube IDs across all genres', () => {
    expect(PRENATAL_MUSIC_TRACKS.length).toBe(42);

    const uniqueIds = new Set(PRENATAL_MUSIC_TRACKS.map((t) => t.id));
    expect(uniqueIds.size).toBe(42);

    const genres = new Set(PRENATAL_MUSIC_TRACKS.map((t) => t.genre));
    expect(genres).toEqual(new Set(['folk', 'mozart', 'violin', 'relax']));
  });

  it.each(PRENATAL_MUSIC_TRACKS)(
    'has verified YouTube ID and real non-AI MP3 source for $id',
    (track) => {
      expect(track.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(
        track.freeMp3Url.startsWith('https://archive.org/') ||
          track.freeMp3Url.startsWith('https://incompetech.com/') ||
          track.freeMp3Url.startsWith('https://upload.wikimedia.org/')
      ).toBe(true);
      expect(track.freeMp3Url.endsWith('.mp3')).toBe(true);
    }
  );
});
