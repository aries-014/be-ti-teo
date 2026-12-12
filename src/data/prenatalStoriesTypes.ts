export type StoryLengthType = 'short' | 'long';
export type StoryOriginGroup = 'vietnam' | 'world' | 'bonding';

export interface PrenatalStoryItem {
  id: string;
  lengthType: StoryLengthType;
  originGroup: StoryOriginGroup;
  readMinutes: number;
  titleVi: string;
  titleEn: string;
  sourceLabelVi: string;
  sourceLabelEn: string;
  summaryVi: string;
  summaryEn: string;
  moralVi: string;
  moralEn: string;
  paragraphsVi: string[];
  paragraphsEn: string[];
}

export const PRENATAL_STORIES_TOTAL_COUNT = 300;

export const STORY_SOURCES_SUMMARY: string[] = [
  'truyencotich.top (Kho truyện Cổ tích Việt Nam & Thế giới)',
  'Kho tàng Cổ tích Việt Nam (Nguyễn Đổng Chi) & Cổ tích Dân tộc',
  'Truyện cổ Hans Christian Andersen',
  'Truyện cổ Anh em nhà Grimm & Charles Perrault',
  'Ngụ ngôn Aesop · Nghìn Lẻ Một Đêm · Thần thoại',
  'Truyện Ngủ ngon & Thai giáo Bé Tí Tẹo',
];
