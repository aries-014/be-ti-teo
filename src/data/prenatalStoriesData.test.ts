import { describe, expect, it } from 'vitest';
import { PRENATAL_STORIES, STORY_SOURCES_SUMMARY } from './prenatalStoriesData';

describe('prenatalStoriesData', () => {
  it('provides a rich collection of stories and attributed sources', () => {
    expect(STORY_SOURCES_SUMMARY.length).toBeGreaterThanOrEqual(5);
    expect(STORY_SOURCES_SUMMARY.some((s) => s.includes('truyencotich.top'))).toBe(true);
    expect(PRENATAL_STORIES.length).toBeGreaterThanOrEqual(55);

    const ids = new Set(PRENATAL_STORIES.map((s) => s.id));
    expect(ids.size).toBe(PRENATAL_STORIES.length);
  });

  it('includes both short and long stories across Vietnam, World, and Bonding origins', () => {
    const shortStories = PRENATAL_STORIES.filter((s) => s.lengthType === 'short');
    const longStories = PRENATAL_STORIES.filter((s) => s.lengthType === 'long');
    expect(shortStories.length).toBeGreaterThanOrEqual(10);
    expect(longStories.length).toBeGreaterThanOrEqual(10);

    const origins = new Set(PRENATAL_STORIES.map((s) => s.originGroup));
    expect(origins.has('vietnam')).toBe(true);
    expect(origins.has('world')).toBe(true);
    expect(origins.has('bonding')).toBe(true);
  });

  it('has complete bilingual titles, sources, morals, and multi-paragraph text', () => {
    const invalidLongEn = PRENATAL_STORIES.filter(
      (s) => s.lengthType === 'long' && s.paragraphsEn.length < 4
    ).map((s) => s.id);
    expect(invalidLongEn).toEqual([]);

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
      expect(story.paragraphsVi.length).toBeGreaterThanOrEqual(2);
      expect(story.paragraphsEn.length).toBeGreaterThanOrEqual(2);
      for (const p of story.paragraphsVi) {
        expect(p.trim().length).toBeGreaterThan(10);
      }
      for (const p of story.paragraphsEn) {
        expect(p.trim().length).toBeGreaterThan(10);
      }
      if (story.lengthType === 'long') {
        expect(story.paragraphsVi.length, `${story.id} paragraphsVi`).toBeGreaterThanOrEqual(4);
        expect(story.paragraphsEn.length, `${story.id} paragraphsEn`).toBeGreaterThanOrEqual(4);
      }
    }
  });
});
