export type StoryLanguage = 'vi' | 'en';
export type VoiceCategory = 'regional' | 'style';

export interface StoryVoiceProfile {
  id: string;
  category: VoiceCategory;
  nameVi: string;
  nameEn: string;
  regionVi: string;
  regionEn: string;
  genderLabelVi: string;
  genderLabelEn: string;
  gender: 'female' | 'male';
  styleTagVi: string;
  styleTagEn: string;
  bestForVi: string;
  bestForEn: string;
  descVi: string;
  descEn: string;
  pitch: number;
  rateMultiplier: number;
  pauseMs: number;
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
  // -------------------------------------------------------------------------
  // 1. GIỌNG VÙNG MIỀN TIẾNG VIỆT (NAM & NỮ: BẮC · TRUNG · NAM - CHUẨN, PHỔ THÔNG)
  // -------------------------------------------------------------------------
  {
    id: 'bac-nu-chuan',
    category: 'regional',
    nameVi: 'Nữ Miền Bắc · Chuẩn phổ thông',
    nameEn: 'Northern Female · Standard',
    regionVi: 'Miền Bắc',
    regionEn: 'Northern',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Chuẩn mực · Rõ thanh điệu',
    styleTagEn: 'Standard · Crisp tones',
    bestForVi: 'Kể chuyện cổ tích · Bản tin · Giải thích',
    bestForEn: 'Fairy tales · News · Explanations',
    descVi: 'Phát âm tròn vành rõ chữ theo chuẩn phổ thông Hà Nội; sáng, tự nhiên cho cả truyện và hướng dẫn.',
    descEn: 'Clear standard Hanoi pronunciation with crisp tone clarity for stories and guidance.',
    pitch: 1.06,
    rateMultiplier: 0.98,
    pauseMs: 280,
    preferredKeywords: ['hoaimy', 'linh', 'mai', 'an', 'google tiếng việt', 'female'],
  },
  {
    id: 'bac-nam-chuan',
    category: 'regional',
    nameVi: 'Nam Miền Bắc · Chuẩn phổ thông',
    nameEn: 'Northern Male · Standard',
    regionVi: 'Miền Bắc',
    regionEn: 'Northern',
    genderLabelVi: 'Giọng Nam',
    genderLabelEn: 'Male',
    gender: 'male',
    styleTagVi: 'Điềm đạm · Gãy gọn',
    styleTagEn: 'Composed · Articulated',
    bestForVi: 'Truyền thuyết · Tin tức · Sách nói',
    bestForEn: 'Legends · News · Audiobooks',
    descVi: 'Giọng nam chuẩn Bắc đĩnh đạc, ngắt câu rõ ràng; tạo cảm giác tin cậy khi kể truyền thuyết hoặc review.',
    descEn: 'Steady standard Northern male voice suited for legends, news, and calm reviews.',
    pitch: 0.8,
    rateMultiplier: 0.96,
    pauseMs: 300,
    preferredKeywords: ['namminh', 'minh', 'nam', 'david', 'daniel', 'male'],
  },
  {
    id: 'trung-nu-diu',
    category: 'regional',
    nameVi: 'Nữ Miền Trung · Ngọt dịu truyền cảm',
    nameEn: 'Central Female · Sweet Hue Tone',
    regionVi: 'Miền Trung',
    regionEn: 'Central',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Ngọt dịu · Khoan thai',
    styleTagEn: 'Gentle · Expressive',
    bestForVi: 'Sự tích · Kể chuyện · Review sâu lắng',
    bestForEn: 'Folklore · Storytelling · Reviews',
    descVi: 'Âm sắc ngọt ngào, khoan thai nhẹ nhàng mang nét dịu dàng miền Trung; rất hợp đọc sự tích gia đình.',
    descEn: 'Soft, melodic Central cadence bringing comforting warmth to family folklore.',
    pitch: 1.01,
    rateMultiplier: 0.91,
    pauseMs: 360,
    preferredKeywords: ['linh', 'hoaimy', 'samantha', 'female'],
  },
  {
    id: 'trung-nam-tram',
    category: 'regional',
    nameVi: 'Nam Miền Trung · Chân thành trầm ổn',
    nameEn: 'Central Male · Sincere Steady',
    regionVi: 'Miền Trung',
    regionEn: 'Central',
    genderLabelVi: 'Giọng Nam',
    genderLabelEn: 'Male',
    gender: 'male',
    styleTagVi: 'Mộc mạc · Vững chãi',
    styleTagEn: 'Earthy · Steady',
    bestForVi: 'Dân gian · Giải thích · Chia sẻ chân thành',
    bestForEn: 'Folk tales · Explanations · Heartfelt notes',
    descVi: 'Giọng nam miền Trung mộc mạc, điềm tĩnh và ấm áp; tạo cảm giác gần gũi chân thành.',
    descEn: 'Grounded, warm Central male delivery offering steady reassurance.',
    pitch: 0.76,
    rateMultiplier: 0.92,
    pauseMs: 340,
    preferredKeywords: ['namminh', 'minh', 'daniel', 'male'],
  },
  {
    id: 'nam-nu-ngot',
    category: 'regional',
    nameVi: 'Nữ Miền Nam · Ngọt ngào thân thiện',
    nameEn: 'Southern Female · Warm Friendly',
    regionVi: 'Miền Nam',
    regionEn: 'Southern',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Mềm mại · Thân mật',
    styleTagEn: 'Sweet · Intimate',
    bestForVi: 'Kể chuyện cho bé · Review · Tâm sự',
    bestForEn: 'Bedtime tales · Reviews · Bonding',
    descVi: 'Giọng nữ miền Nam êm ngọt, luyến nhẹ thân thiện như lời mẹ kể chuyện bên nôi.',
    descEn: 'Warm Southern female tone with soft natural friendliness for bedtime storytelling.',
    pitch: 1.1,
    rateMultiplier: 0.95,
    pauseMs: 320,
    preferredKeywords: ['hoaimy', 'linh', 'jenny', 'aria', 'female'],
  },
  {
    id: 'nam-nam-am',
    category: 'regional',
    nameVi: 'Nam Miền Nam · Ấm áp phóng khoáng',
    nameEn: 'Southern Male · Warm Easygoing',
    regionVi: 'Miền Nam',
    regionEn: 'Southern',
    genderLabelVi: 'Giọng Nam',
    genderLabelEn: 'Male',
    gender: 'male',
    styleTagVi: 'Hiền hòa · Tự nhiên',
    styleTagEn: 'Warm · Easygoing',
    bestForVi: 'Cổ tích · Ngụ ngôn · Trò chuyện',
    bestForEn: 'Fairy tales · Fables · Casual sharing',
    descVi: 'Âm điệu nam miền Nam cởi mở, hiền hậu và dễ nghe suốt những truyện dài nhiều đoạn.',
    descEn: 'Relaxed, approachable Southern male narration comfortable for long stories.',
    pitch: 0.85,
    rateMultiplier: 0.97,
    pauseMs: 290,
    preferredKeywords: ['namminh', 'minh', 'mark', 'alex', 'male'],
  },

  // -------------------------------------------------------------------------
  // 2. GIỌNG THEO PHONG CÁCH & CẢM XÚC (SÔI NỔI · TRẦM ẤM · CHỪNG MỰC · RU ÊM)
  // -------------------------------------------------------------------------
  {
    id: 'style-nu-soi-noi',
    category: 'style',
    nameVi: 'Nữ Sôi Nổi · Video ngắn & Kể vui',
    nameEn: 'Lively Female · Energetic Short-form',
    regionVi: 'Phong cách',
    regionEn: 'Style',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Sôi nổi · Tươi sáng',
    styleTagEn: 'Upbeat · Energetic',
    bestForVi: 'Video ngắn · Truyện vui · Ngụ ngôn sinh động',
    bestForEn: 'Short videos · Playful fables · Reviews',
    descVi: 'Nhịp đọc nhanh nhẹn, giàu năng lượng tích cực giúp truyện ngụ ngôn và truyện vui thêm sinh động.',
    descEn: 'Bright, lively pacing tuned for energetic short-form stories and fables.',
    pitch: 1.16,
    rateMultiplier: 1.1,
    pauseMs: 180,
    preferredKeywords: ['aria', 'jenny', 'hoaimy', 'zira', 'female'],
  },
  {
    id: 'style-nam-soi-noi',
    category: 'style',
    nameVi: 'Nam Sôi Nổi · Hoạt bát lôi cuốn',
    nameEn: 'Lively Male · Engaging Dynamic',
    regionVi: 'Phong cách',
    regionEn: 'Style',
    genderLabelVi: 'Giọng Nam',
    genderLabelEn: 'Male',
    gender: 'male',
    styleTagVi: 'Sôi nổi · Hào hứng',
    styleTagEn: 'Lively · Engaging',
    bestForVi: 'Phiêu lưu · Thử thách · Review năng động',
    bestForEn: 'Adventures · Reviews · Upbeat tales',
    descVi: 'Tiết tấu hào hứng, nhấn nhá cuốn hút người nghe ngay từ câu mở đầu cho truyện phiêu lưu.',
    descEn: 'Dynamic male narration adding spark to adventure and travel tales.',
    pitch: 0.94,
    rateMultiplier: 1.09,
    pauseMs: 190,
    preferredKeywords: ['namminh', 'guy', 'mark', 'male'],
  },
  {
    id: 'style-tram-am-podcast',
    category: 'style',
    nameVi: 'Trầm Ấm Sách Nói · Podcast Sâu Lắng',
    nameEn: 'Deep Warm Audiobook · Podcast',
    regionVi: 'Phong cách',
    regionEn: 'Style',
    genderLabelVi: 'Nam Trầm',
    genderLabelEn: 'Deep Male',
    gender: 'male',
    styleTagVi: 'Trầm ấm · Sâu lắng',
    styleTagEn: 'Deep Warm · Podcast',
    bestForVi: 'Sách nói · Podcast · Thai giáo tần số trầm của bố',
    bestForEn: 'Audiobooks · Podcasts · Deep paternal voice',
    descVi: 'Quãng trầm sâu ổn định, ngắt nghỉ sâu kiểu podcast/sách nói giúp thai nhi nghe rõ âm trầm.',
    descEn: 'Low, resonant audiobook tone with generous pauses suited for fetal low-frequency hearing.',
    pitch: 0.7,
    rateMultiplier: 0.85,
    pauseMs: 460,
    preferredKeywords: ['namminh', 'daniel', 'george', 'david', 'male'],
  },
  {
    id: 'style-chung-muc-giai-thich',
    category: 'style',
    nameVi: 'Chừng Mực Rõ Ràng · Bản tin & Hướng dẫn',
    nameEn: 'Measured Clear · News & Guide',
    regionVi: 'Phong cách',
    regionEn: 'Style',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Chừng mực · Chuẩn xác',
    styleTagEn: 'Measured · Balanced',
    bestForVi: 'Bản tin · Giải thích · Hướng dẫn thai giáo',
    bestForEn: 'News · Explanations · Guides',
    descVi: 'Giọng đọc trung tính, nhịp độ đều đặn không phô trương, tối ưu cho giải thích và bản tin.',
    descEn: 'Calm, neutral, well-paced narration tailored for clear explanations and guides.',
    pitch: 1.0,
    rateMultiplier: 0.99,
    pauseMs: 250,
    preferredKeywords: ['google tiếng việt', 'hoaimy', 'zira', 'jenny', 'female'],
  },
  {
    id: 'style-me-ru-em',
    category: 'style',
    nameVi: 'Mẹ Ru Êm Ái · Thì thầm đêm khuya',
    nameEn: 'Mother Bedtime Whisper · Ultra Soft',
    regionVi: 'Phong cách',
    regionEn: 'Style',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Êm ái · Chậm nhẹ',
    styleTagEn: 'Soothing · Lullaby',
    bestForVi: 'Truyện thai giáo · Thư giãn trước khi ngủ',
    bestForEn: 'Prenatal stories · Sleep relaxation',
    descVi: 'Hơi đọc nhẹ nhàng, chậm rãi và rất dịu để mẹ bầu thư giãn sâu cùng bé mỗi tối.',
    descEn: 'Ultra-gentle slow cadence crafted to help Mom and baby unwind at bedtime.',
    pitch: 0.91,
    rateMultiplier: 0.81,
    pauseMs: 520,
    preferredKeywords: ['linh', 'hoaimy', 'samantha', 'female'],
  },
  {
    id: 'style-ba-ke-an-can',
    category: 'style',
    nameVi: 'Bà Kể Cổ Tích · Ân cần chậm rãi',
    nameEn: 'Grandma Folk Narrator · Tender',
    regionVi: 'Phong cách',
    regionEn: 'Style',
    genderLabelVi: 'Giọng Nữ',
    genderLabelEn: 'Female',
    gender: 'female',
    styleTagVi: 'Ân cần · Truyền cảm',
    styleTagEn: 'Tender · Traditional',
    bestForVi: 'Cổ tích dài · Sự tích gia đình',
    bestForEn: 'Long fairy tales · Family heritage',
    descVi: 'Nhịp kể khoan thai ân cần, nhấn nhẹ ở lời nhắn đạo đức như bà kể chuyện bên hiên nhà.',
    descEn: 'Patient, tender elder cadence that highlights moral lessons lovingly.',
    pitch: 0.87,
    rateMultiplier: 0.86,
    pauseMs: 420,
    preferredKeywords: ['linh', 'hoaimy', 'victoria', 'female'],
  },
];

export const REGIONAL_VOICE_PROFILES = STORY_VOICE_PROFILES.filter(
  (v) => v.category === 'regional'
);

export const STYLE_VOICE_PROFILES = STORY_VOICE_PROFILES.filter(
  (v) => v.category === 'style'
);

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
