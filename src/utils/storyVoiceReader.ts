export type StoryLanguage = 'vi' | 'en';

export interface StoryVoiceProfile {
  id: string;
  nameVi: string;
  nameEn: string;
  descVi: string;
  descEn: string;
  gender: 'female' | 'male';
  pitch: number;
  rateMultiplier: number;
  preferredKeywords: string[];
}

export interface StorySpeedPreset {
  value: number;
  labelVi: string;
  labelEn: string;
}

export const STORY_SPEED_PRESETS: StorySpeedPreset[] = [
  { value: 0.65, labelVi: '0.65x Rất chậm', labelEn: '0.65x Very slow' },
  { value: 0.8, labelVi: '0.8x Êm ái', labelEn: '0.8x Soothing' },
  { value: 0.9, labelVi: '0.9x Thai giáo', labelEn: '0.9x Prenatal' },
  { value: 1.0, labelVi: '1.0x Chuẩn', labelEn: '1.0x Normal' },
  { value: 1.15, labelVi: '1.15x Nhanh nhẹ', labelEn: '1.15x Brisk' },
  { value: 1.35, labelVi: '1.35x Nhanh', labelEn: '1.35x Fast' },
];

export const STORY_VOICE_PROFILES: StoryVoiceProfile[] = [
  {
    id: 'co-tam-diu-dang',
    nameVi: '1. Cô Tấm · Nữ dịu dàng',
    nameEn: '1. Cô Tấm · Gentle Female',
    descVi: 'Giọng nữ sáng, ngọt ngào hợp cổ tích Việt Nam',
    descEn: 'Warm gentle female narrator for Vietnamese tales',
    gender: 'female',
    pitch: 1.06,
    rateMultiplier: 0.96,
    preferredKeywords: ['hoaimy', 'linh', 'mai', 'an', 'female', 'woman', 'aria'],
  },
  {
    id: 'me-ru-em-ai',
    nameVi: '2. Mẹ Ru Em · Nữ trầm ấm',
    nameEn: '2. Mother Lullaby · Warm Soft',
    descVi: 'Giọng nữ ấm áp, chậm rãi ru bé thư giãn buổi tối',
    descEn: 'Soft, comforting maternal bedtime voice',
    gender: 'female',
    pitch: 0.95,
    rateMultiplier: 0.9,
    preferredKeywords: ['linh', 'google tiếng việt', 'hoaimy', 'samantha', 'female'],
  },
  {
    id: 'co-giao-trong-treo',
    nameVi: '3. Cô Kể Chuyện · Rõ chữ',
    nameEn: '3. Storyteller · Clear Articulation',
    descVi: 'Giọng nữ trong trẻo, ngắt nhịp rõ ràng',
    descEn: 'Crisp, expressive storytelling cadence',
    gender: 'female',
    pitch: 1.12,
    rateMultiplier: 1.0,
    preferredKeywords: ['google tiếng việt', 'hoaimy', 'zira', 'jenny', 'karen'],
  },
  {
    id: 'ba-noi-ke-co-tich',
    nameVi: '4. Bà Nội · Khoan thai ân cần',
    nameEn: '4. Grandma · Slow & Tender',
    descVi: 'Nhịp kể chậm rãi, ân cần đậm chất dân gian',
    descEn: 'Patient, cozy traditional storytelling pace',
    gender: 'female',
    pitch: 0.87,
    rateMultiplier: 0.86,
    preferredKeywords: ['linh', 'hoaimy', 'victoria', 'female'],
  },
  {
    id: 'bo-ke-tram-am',
    nameVi: '5. Bố Kể Cho Bé · Nam trầm ấm',
    nameEn: '5. Dad · Deep Warm Male',
    descVi: 'Giọng nam trầm ổn giúp thai nhi dễ nhận biết tần số trầm của bố',
    descEn: 'Low, reassuring paternal register babies recognize clearly',
    gender: 'male',
    pitch: 0.78,
    rateMultiplier: 0.92,
    preferredKeywords: ['namminh', 'minh', 'nam', 'david', 'daniel', 'male', 'man'],
  },
  {
    id: 'chu-cuoi-than-thien',
    nameVi: '6. Chú Cuội · Nam vui tươi',
    nameEn: '6. Chú Cuội · Cheerful Male',
    descVi: 'Giọng nam sáng, gần gũi cho truyện ngụ ngôn & dân gian',
    descEn: 'Bright friendly male voice for fables and folk tales',
    gender: 'male',
    pitch: 0.92,
    rateMultiplier: 1.02,
    preferredKeywords: ['namminh', 'minh', 'google', 'mark', 'alex', 'male'],
  },
  {
    id: 'ong-but-sau-lang',
    nameVi: '7. Ông Bụt · Nam sâu lắng',
    nameEn: '7. Wise Elder · Deep Calm Male',
    descVi: 'Giọng nam trầm sâu, nhịp chậm giàu chiêm nghiệm',
    descEn: 'Deep unhurried resonant storytelling tone',
    gender: 'male',
    pitch: 0.7,
    rateMultiplier: 0.84,
    preferredKeywords: ['namminh', 'minh', 'daniel', 'george', 'guy', 'male'],
  },
  {
    id: 'nang-tien-xanh',
    nameVi: '8. Nàng Tiên Xanh · Thanh thoát',
    nameEn: '8. Blue Fairy · Light Melodic',
    descVi: 'Giọng nữ cao nhẹ, bay bổng hợp truyện Andersen & Grimm',
    descEn: 'Airy melodic register suited for classic fairy tales',
    gender: 'female',
    pitch: 1.18,
    rateMultiplier: 0.94,
    preferredKeywords: ['aria', 'jenny', 'hoaimy', 'samantha', 'female'],
  },
  {
    id: 'thi-tham-dem-khuya',
    nameVi: '9. Thì Thầm Đêm Khuya · Rất êm',
    nameEn: '9. Night Whisper · Ultra Gentle',
    descVi: 'Giọng nhỏ nhẹ, tốc độ chậm dành riêng cho giấc ngủ ngon',
    descEn: 'Ultra-gentle slow cadence crafted for quiet sleep',
    gender: 'female',
    pitch: 0.91,
    rateMultiplier: 0.8,
    preferredKeywords: ['hoaimy', 'linh', 'aria', 'samantha', 'female'],
  },
  {
    id: 'nguoi-ke-song-ngu',
    nameVi: '10. Kể Chuyện Trẻ Thơ · Trung tính',
    nameEn: '10. Balanced Narrator · Bilingual',
    descVi: 'Giọng đọc cân bằng tự nhiên cho cả tiếng Việt & tiếng Anh',
    descEn: 'Natural balanced narrator for bilingual story sessions',
    gender: 'male',
    pitch: 0.98,
    rateMultiplier: 0.98,
    preferredKeywords: ['namminh', 'hoaimy', 'jenny', 'david', 'google'],
  },
];

export function getVoiceProfileById(id: string): StoryVoiceProfile {
  return STORY_VOICE_PROFILES.find((v) => v.id === id) ?? STORY_VOICE_PROFILES[0];
}

export function clampReadingRate(rate: number): number {
  if (!Number.isFinite(rate)) return 0.9;
  return Number(Math.max(0.6, Math.min(1.5, rate)).toFixed(2));
}

export function pickSystemVoiceForProfile(
  profile: StoryVoiceProfile,
  lang: StoryLanguage,
  availableVoices: SpeechSynthesisVoice[],
  manualSystemVoiceUri?: string
): SpeechSynthesisVoice | null {
  if (!availableVoices.length) return null;

  if (manualSystemVoiceUri && manualSystemVoiceUri !== 'auto') {
    const manual = availableVoices.find((v) => v.voiceURI === manualSystemVoiceUri);
    if (manual) return manual;
  }

  const targetLangPrefix = lang === 'en' ? 'en' : 'vi';
  const langVoices = availableVoices.filter((v) =>
    v.lang.toLowerCase().startsWith(targetLangPrefix)
  );
  const pool = langVoices.length > 0 ? langVoices : availableVoices;

  for (const kw of profile.preferredKeywords) {
    const found = pool.find((v) => v.name.toLowerCase().includes(kw.toLowerCase()));
    if (found) return found;
  }

  const genderHint = profile.gender;
  const fallbackByGender = pool.find((v) => {
    const n = v.name.toLowerCase();
    if (genderHint === 'male') {
      return n.includes('nam') || n.includes('male') || n.includes('david') || n.includes('daniel') || n.includes('minh');
    }
    return n.includes('nu') || n.includes('female') || n.includes('hoaimy') || n.includes('linh') || n.includes('zira') || n.includes('samantha');
  });

  return fallbackByGender ?? pool[0] ?? null;
}

export function computeEffectiveSpeechParams(
  profile: StoryVoiceProfile,
  userBaseRate: number
): { pitch: number; rate: number } {
  const safeBase = clampReadingRate(userBaseRate);
  const effectiveRate = Number(
    Math.max(0.55, Math.min(1.65, safeBase * profile.rateMultiplier)).toFixed(2)
  );
  return {
    pitch: profile.pitch,
    rate: effectiveRate,
  };
}
