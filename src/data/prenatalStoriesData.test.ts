import { describe, expect, it } from 'vitest';
import { PRENATAL_STORIES, STORY_SOURCES_SUMMARY } from './prenatalStoriesData';
import { PRENATAL_STORIES_TOTAL_COUNT } from './prenatalStoriesTypes';

describe('prenatalStoriesData', () => {
  it('provides 300 curated stories and attributed sources including truyencotich.top', () => {
    expect(STORY_SOURCES_SUMMARY.length).toBeGreaterThanOrEqual(5);
    expect(STORY_SOURCES_SUMMARY.some((s) => s.includes('truyencotich.top'))).toBe(true);
    expect(PRENATAL_STORIES.length).toBe(300);
    expect(PRENATAL_STORIES_TOTAL_COUNT).toBe(PRENATAL_STORIES.length);

    const ids = new Set(PRENATAL_STORIES.map((s) => s.id));
    expect(ids.size).toBe(PRENATAL_STORIES.length);

    const viTitles = new Set(PRENATAL_STORIES.map((s) => s.titleVi.trim().toLowerCase()));
    expect(viTitles.size).toBe(PRENATAL_STORIES.length);
  });

  it('includes balanced short and long stories across Vietnam, World, and Bonding origins', () => {
    const shortStories = PRENATAL_STORIES.filter((s) => s.lengthType === 'short');
    const longStories = PRENATAL_STORIES.filter((s) => s.lengthType === 'long');
    expect(shortStories.length).toBeGreaterThanOrEqual(130);
    expect(longStories.length).toBeGreaterThanOrEqual(130);

    const origins = new Set(PRENATAL_STORIES.map((s) => s.originGroup));
    expect(origins.has('vietnam')).toBe(true);
    expect(origins.has('world')).toBe(true);
    expect(origins.has('bonding')).toBe(true);
  });

  it('keeps full non-abridged multi-paragraph stories across both Vietnamese and English', () => {
    const underDeveloped = PRENATAL_STORIES.filter(
      (s) => s.paragraphsVi.length < 4 || s.paragraphsEn.length < 4
    ).map((s) => `${s.id} (vi=${s.paragraphsVi.length}, en=${s.paragraphsEn.length})`);
    expect(underDeveloped).toEqual([]);

    const shortLongStories = PRENATAL_STORIES.filter(
      (s) => s.lengthType === 'long' && (s.paragraphsVi.length < 6 || s.paragraphsEn.length < 6)
    ).map((s) => `${s.id} (vi=${s.paragraphsVi.length}, en=${s.paragraphsEn.length})`);
    expect(shortLongStories).toEqual([]);

    for (const story of PRENATAL_STORIES) {
      expect(story.readMinutes).toBeGreaterThan(0);
      expect(story.titleVi.trim().length).toBeGreaterThan(2);
      expect(story.titleEn.trim().length).toBeGreaterThan(2);
      expect(story.sourceLabelVi.trim().length).toBeGreaterThan(2);
      expect(story.sourceLabelEn.trim().length).toBeGreaterThan(2);
      expect(story.summaryVi.trim().length).toBeGreaterThan(10);
      expect(story.summaryEn.trim().length).toBeGreaterThan(10);
      expect(story.moralVi.trim().length).toBeGreaterThan(5);
      expect(story.moralEn.trim().length).toBeGreaterThan(5);
      for (const p of story.paragraphsVi) {
        expect(p.trim().length).toBeGreaterThan(15);
      }
      for (const p of story.paragraphsEn) {
        expect(p.trim().length).toBeGreaterThan(15);
      }
    }
  });
});
