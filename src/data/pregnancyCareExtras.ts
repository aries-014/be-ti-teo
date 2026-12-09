import type { AppLanguage } from '../types/pregnancy';

export interface DailyTipItem {
  id: string;
  trimester: 1 | 2 | 3;
  tagVi: string;
  tagEn: string;
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
}

export const DAILY_PREGNANCY_TIPS: DailyTipItem[] = [
  {
    id: 'tip-t1-1',
    trimester: 1,
    tagVi: 'Dinh dưỡng đầu thai kỳ',
    tagEn: 'Early Nutrition',
    titleVi: 'Ăn thành 5–6 bữa nhỏ giúp dịu cơn nghén',
    titleEn: 'Try 5–6 mini meals to soothe nausea',
    bodyVi: 'Tránh để bụng quá đói hoặc quá no. Vài chiếc bánh quy nhạt hoặc lát gừng ấm vào sáng sớm rất hữu ích (gợi ý What to Expect).',
    bodyEn: 'Avoid an empty stomach. Plain crackers or warm ginger water upon waking helps calm morning queasiness.',
  },
  {
    id: 'tip-t1-2',
    trimester: 1,
    tagVi: 'Vi chất vàng',
    tagEn: 'Key Vitamins',
    titleVi: 'Giờ uống Axit Folic đều đặn mỗi ngày',
    titleEn: 'Stay steady on Folic Acid',
    bodyVi: '400 mcg Axit Folic mỗi ngày giúp đóng ống thần kinh của bé hoàn thiện trong những tuần đầu tiên.',
    bodyEn: 'Daily 400 mcg Folic Acid supports healthy early neural tube closure.',
  },
  {
    id: 'tip-t1-3',
    trimester: 1,
    tagVi: 'Nghỉ ngơi',
    tagEn: 'Rest & Recovery',
    titleVi: 'Cho phép bản thân ngủ bù khi thấy rã rời',
    titleEn: 'Honor first-trimester fatigue',
    bodyVi: 'Hormone Progesterone tăng vọt khiến mẹ buồn ngủ liên tục — giấc ngủ trưa ngắn 20 phút giúp hồi phục rất nhanh.',
    bodyEn: 'Rising progesterone naturally triggers drowsiness — a 20-minute afternoon nap works wonders.',
  },
  {
    id: 'tip-t2-1',
    trimester: 2,
    tagVi: 'Tư thế ngủ chuẩn',
    tagEn: 'Sleep Posture',
    titleVi: 'Ưu tiên nằm nghiêng trái từ tuần 16 trở đi',
    titleEn: 'Favor left-side sleeping',
    bodyVi: 'Nằm nghiêng trái giúp tử cung không đè lên tĩnh mạch chủ dưới, tăng lượng máu và oxy nuôi thai nhi (khuyến nghị BabyCenter).',
    bodyEn: 'Left-side sleeping prevents uterine pressure on major blood vessels, maximizing placental blood flow.',
  },
  {
    id: 'tip-t2-2',
    trimester: 2,
    tagVi: 'Kết nối thai giáo',
    tagEn: 'Baby Bonding',
    titleVi: 'Trò chuyện & cho bé nghe giọng bố mẹ',
    titleEn: 'Talk & sing to your bump',
    bodyVi: 'Từ tuần 16–20 tai bé bắt đầu cảm nhận âm thanh; giọng nói trầm ấm của bố và mẹ giúp bé quen thuộc ngay từ trong bụng.',
    bodyEn: 'Baby starts hearing muffled voices around mid-pregnancy — daily gentle chatter builds early bonding.',
  },
  {
    id: 'tip-t2-3',
    trimester: 2,
    tagVi: 'Phòng chuột rút',
    tagEn: 'Cramp Prevention',
    titleVi: 'Uống tách biệt Canxi và Sắt ít nhất 2 giờ',
    titleEn: 'Space Calcium and Iron by 2+ hours',
    bodyVi: 'Canxi cản trở hấp thu Sắt nếu uống cùng lúc. Hãy uống Sắt kèm nước cam trưa và Canxi vào buổi sáng.',
    bodyEn: 'Calcium blocks iron absorption if taken together — keep them at least 2 hours apart.',
  },
  {
    id: 'tip-t3-1',
    trimester: 3,
    tagVi: 'An toàn quý 3',
    tagEn: 'Third Trimester Safety',
    titleVi: 'Tập thói quen đếm 10 cử động thai mỗi tối',
    titleEn: 'Track 10 baby kicks nightly',
    bodyVi: 'Sau bữa tối khi bé thức, nằm nghiêng trái và mở Bộ đếm bé đạp — đạt 10 lần trong ≤ 2 giờ là dấu hiệu bé khỏe mạnh.',
    bodyEn: 'Rest on your left side after dinner and log kicks; 10 movements in ≤ 2 hours signals baby wellness.',
  },
  {
    id: 'tip-t3-2',
    trimester: 3,
    tagVi: 'Chuẩn bị sinh',
    tagEn: 'Birth Readiness',
    titleVi: 'Hoàn thiện Kế hoạch sinh nở (Birth Plan)',
    titleEn: 'Review your Birth Plan early',
    bodyVi: 'Trao đổi trước với bác sĩ và bố về mong muốn da kề da, cắt rốn chậm và giảm đau đẻ để buổi đi sinh nhẹ nhàng nhất.',
    bodyEn: 'Discuss skin-to-skin, delayed cord clamping, and pain relief preferences ahead of labor day.',
  },
  {
    id: 'tip-t3-3',
    trimester: 3,
    tagVi: 'Giảm ợ nóng',
    tagEn: 'Heartburn Relief',
    titleVi: 'Ngồi thẳng ít nhất 45 phút sau bữa tối',
    titleEn: 'Stay upright 45 mins after dinner',
    bodyVi: 'Tử cung lớn chèn dạ dày dễ gây trào ngược về đêm; ăn tối nhẹ và kê cao đầu gối khi ngủ sẽ dễ chịu hơn hẳn.',
    bodyEn: 'Light evening meals and staying upright afterward ease late-pregnancy acid reflux.',
  },
];

export function getDailyPregnancyTip(
  trimester: 1 | 2 | 3,
  dayOfMonth: number,
  lang: AppLanguage
): { tag: string; title: string; body: string } {
  const pool = DAILY_PREGNANCY_TIPS.filter((t) => t.trimester === trimester);
  const chosen = pool[dayOfMonth % pool.length] ?? DAILY_PREGNANCY_TIPS[0];
  return {
    tag: lang === 'en' ? chosen.tagEn : chosen.tagVi,
    title: lang === 'en' ? chosen.titleEn : chosen.titleVi,
    body: lang === 'en' ? chosen.bodyEn : chosen.bodyVi,
  };
}

export interface PregnancyQAItem {
  id: string;
  safety: 'safe' | 'caution' | 'avoid';
  questionVi: string;
  questionEn: string;
  answerVi: string;
  answerEn: string;
  source: string;
}

export const PREGNANCY_QA_ITEMS: PregnancyQAItem[] = [
  {
    id: 'qa-round-ligament',
    safety: 'safe',
    questionVi: 'Nhói đau hai bên bẹn / bụng dưới khi trở mình là bị gì?',
    questionEn: 'Why do I feel sharp twinges on my lower sides when rolling over?',
    answerVi:
      'Thường là đau dây chằng tròn (Round Ligament Pain) rất phổ biến ở tam cá nguyệt 2 khi tử cung lớn nhanh. Nếu đau thoáng qua vài giây rồi hết, không kèm ra máu/sốt thì bình thường; mẹ nên đổi tư thế chậm lại.',
    answerEn:
      'Most often this is normal Round Ligament Pain in Trimester 2 as the uterus expands. Brief twinges without bleeding or fever are benign — move slowly when changing posture.',
    source: 'ACOG / What to Expect',
  },
  {
    id: 'qa-travel-flight',
    safety: 'caution',
    questionVi: 'Mẹ bầu có được đi máy bay hay đi xe đường dài không?',
    questionEn: 'Is flying or long car travel safe during pregnancy?',
    answerVi:
      'Thai kỳ khỏe mạnh thường an toàn nhất để bay từ tuần 14–28. Từ tuần 28–36 cần giấy khám thai xác nhận đủ sức khỏe bay của hãng hàng không; hầu hết hãng từ chối bay từ tuần 36 trở đi. Luôn thắt dây an toàn dưới bụng và đứng dậy đi lại mỗi 1–2 giờ.',
    answerEn:
      'Uncomplicated pregnancies travel safest during Weeks 14–28. After 28–36w airlines usually require medical clearance, and travel past 36w is generally restricted. Wear the seatbelt low under your bump and stretch legs every 1–2 hours.',
    source: 'BabyCenter / ACOG',
  },
  {
    id: 'qa-sleep-back',
    safety: 'caution',
    questionVi: 'Lỡ ngủ quên nằm ngửa trong quý 2–3 có sao không?',
    questionEn: 'What if I wake up sleeping on my back in T2 or T3?',
    answerVi:
      'Đừng hoảng sợ nếu lỡ xoay sang nằm ngửa lúc ngủ say — cơ thể sẽ tự đánh thức mẹ thấy khó chịu trước khi ảnh hưởng đến bé. Chỉ cần nhẹ nhàng xoay lại nghiêng trái hoặc phải và chêm gối sau lưng.',
    answerEn:
      'Do not panic if you wake up on your back — your body naturally alerts you before affecting baby. Simply roll gently back onto your side with a pillow behind your back.',
    source: 'What to Expect / NHS',
  },
  {
    id: 'qa-sex',
    safety: 'safe',
    questionVi: 'Quan hệ vợ chồng trong thai kỳ có ảnh hưởng đến bé không?',
    questionEn: 'Is intimacy safe during a normal pregnancy?',
    answerVi:
      'Hoàn toàn an toàn trong thai kỳ bình thường (bé được bảo vệ kỹ bởi nút nhầy cổ tử cung và túi ối). Chỉ cần tránh khi bác sĩ dặn kiêng do: nhau tiền đạo, dọa sảy/sinh non, ra máu hoặc rỉ ối.',
    answerEn:
      'Yes, safe throughout uncomplicated pregnancies — the cervix mucus plug and amniotic sac protect baby. Avoid only if advised for placenta previa, bleeding, preterm risk, or broken water.',
    source: 'BabyCenter / ACOG',
  },
  {
    id: 'qa-hair-beauty',
    safety: 'caution',
    questionVi: 'Mẹ bầu có được nhuộm tóc, sơn móng hay dùng mỹ phẩm trị mụn không?',
    questionEn: 'Can I dye my hair, paint nails, or use skincare actives?',
    answerVi:
      'Tránh mỹ phẩm chứa Retinoids (Retinol/Tretinoin), Hydroquinone liều cao. Nhuộm tóc/sơn móng nên đợi qua tam cá nguyệt 1, chọn nơi thoáng khí và sản phẩm ít hóa chất.',
    answerEn:
      'Avoid Retinoids (Retinol/Tretinoin). For hair dye or nails, wait until Trimester 2, choose well-ventilated salons, and prefer ammonia-free formulas.',
    source: 'Ovia / AAD',
  },
  {
    id: 'qa-braxton-vs-real',
    safety: 'caution',
    questionVi: 'Phân biệt gò sinh lý (Braxton Hicks) và cơn gò chuyển dạ thật?',
    questionEn: 'How to tell Braxton Hicks from true labor contractions?',
    answerVi:
      'Gò sinh lý thưa, không đều, không tăng cường độ và thường dịu đi khi uống nước hoặc nghỉ ngơi. Gò thật đều đặn, ngắn dần khoảng cách, đau tăng từ lưng lan bụng dưới và không hết dù đổi tư thế (quy tắc 5-1-1).',
    answerEn:
      'Braxton Hicks tightenings are irregular, painless, and fade when resting or hydrating. True labor contractions grow stronger, closer, and follow the 5-1-1 pattern despite resting.',
    source: 'What to Expect / Bộ Y tế',
  },
  {
    id: 'qa-bleeding-gums-nose',
    safety: 'safe',
    questionVi: 'Chảy máu chân răng hoặc nghẹt mũi khi mang bầu có bình thường?',
    questionEn: 'Are bleeding gums or pregnancy stuffiness normal?',
    answerVi:
      'Rất thường gặp do lưu lượng máu và hormone tăng làm niêm mạc nhạy cảm hơn. Nên dùng bàn chải lông mềm, súc nước muối sinh lý và khám nha khoa định kỳ an toàn từ tam cá nguyệt 2.',
    answerEn:
      'Yes — increased blood volume and hormones swell gum and nasal tissues. Use a soft toothbrush, saline nasal spray, and keep routine dental hygiene.',
    source: 'BabyCenter / ADA',
  },
  {
    id: 'qa-flu-medication',
    safety: 'avoid',
    questionVi: 'Bị cảm sốt, ho khi mang thai có được tự mua thuốc uống không?',
    questionEn: 'Can I take over-the-counter cold or pain medicine while pregnant?',
    answerVi:
      'KHÔNG tự ý uống thuốc cảm tổng hợp, Ibuprofen, Aspirin hay kháng sinh. Hãy súc họng nước muối, chườm ấm và hỏi bác sĩ sản trước khi dùng bất kỳ thuốc nào (ngay cả Paracetamol).',
    answerEn:
      'NEVER self-medicate with multi-symptom cold pills, Ibuprofen, or antibiotics. Use warm saline gargles and check with your OB/GYN before taking any medication.',
    source: 'Bộ Y tế VN / FDA',
  },
];

export interface BirthPlanOption {
  id: string;
  category: 'pain' | 'delivery' | 'baby' | 'postpartum';
  labelVi: string;
  labelEn: string;
}

export const BIRTH_PLAN_OPTIONS: BirthPlanOption[] = [
  { id: 'bp-companion', category: 'delivery', labelVi: 'Có chồng / người thân vào phòng sinh đồng hành', labelEn: 'Have partner / family companion in delivery room' },
  { id: 'bp-epidural', category: 'pain', labelVi: 'Mong muốn gây tê ngoài màng cứng (Đẻ không đau)', labelEn: 'Prefer epidural anesthesia for pain relief' },
  { id: 'bp-natural-breath', category: 'pain', labelVi: 'Ưu tiên hít thở tự nhiên, đi lại & bóng tập khi chuyển dạ', labelEn: 'Use natural breathing, movement & birthing ball first' },
  { id: 'bp-delayed-cord', category: 'baby', labelVi: 'Cắt dây rốn chậm (1–3 phút sau khi bé chào đời)', labelEn: 'Delayed umbilical cord clamping (1–3 minutes)' },
  { id: 'bp-dad-cord', category: 'baby', labelVi: 'Bố được tự tay cắt dây rốn cho bé (nếu sinh thuận lợi)', labelEn: 'Let Dad cut the umbilical cord if safe' },
  { id: 'bp-skin-to-skin', category: 'baby', labelVi: 'Da kề da mẹ & bé liên tục ít nhất 60–90 phút đầu', labelEn: 'Immediate uninterrupted skin-to-skin for 60–90 mins' },
  { id: 'bp-breastfeed-only', category: 'postpartum', labelVi: 'Cho bé bú mẹ hoàn toàn từ giờ vàng, không bình/ti giả', labelEn: 'Exclusive breastfeeding in golden hour (no pacifiers)' },
  { id: 'bp-cord-blood', category: 'postpartum', labelVi: 'Có dự định thu thập lưu trữ máu / mô cuống rốn', labelEn: 'Plan to bank umbilical cord blood / tissue' },
];

export interface BabyNameItem {
  name: string;
  gender: 'girl' | 'boy' | 'nickname';
  meaningVi: string;
  meaningEn: string;
}

export const BABY_NAME_SUGGESTIONS: BabyNameItem[] = [
  { name: 'Minh Anh', gender: 'girl', meaningVi: 'Thông minh, tinh anh và rạng rỡ', meaningEn: 'Bright, intelligent, and radiant' },
  { name: 'Thảo Vy', gender: 'girl', meaningVi: 'Hiếu thảo, dịu dàng và thanh tú', meaningEn: 'Filial, gentle, and graceful' },
  { name: 'Bảo Ngọc', gender: 'girl', meaningVi: 'Viên ngọc quý giá nhất của gia đình', meaningEn: 'Precious gem treasured by the family' },
  { name: 'An Nhiên', gender: 'girl', meaningVi: 'Bình an, thảnh thơi suốt một đời', meaningEn: 'Peaceful and serene throughout life' },
  { name: 'Khả Hân', gender: 'girl', meaningVi: 'Luôn mang niềm vui và tiếng cười', meaningEn: 'Always bringing joy and happiness' },
  { name: 'Gia Hân', gender: 'girl', meaningVi: 'Niềm hân hoan hạnh phúc của cả nhà', meaningEn: 'Happiness and blessing of the home' },
  { name: 'Gia Bảo', gender: 'boy', meaningVi: 'Báu vật quý giá nhất của gia đình', meaningEn: 'Most precious treasure of the family' },
  { name: 'Minh Khang', gender: 'boy', meaningVi: 'Sáng suốt, khỏe mạnh và bình an', meaningEn: 'Wise, healthy, and prosperous' },
  { name: 'Đức Anh', gender: 'boy', meaningVi: 'Đức độ, tài năng và bản lĩnh', meaningEn: 'Virtuous, talented, and capable' },
  { name: 'Nhật Minh', gender: 'boy', meaningVi: 'Ánh mặt trời ấm áp và tỏa sáng', meaningEn: 'Warm, bright like the morning sun' },
  { name: 'Thiên Ân', gender: 'boy', meaningVi: 'Ân đức trời ban cho gia đình', meaningEn: 'Heavenly grace and blessing' },
  { name: 'Hải Đăng', gender: 'boy', meaningVi: 'Ngọn hải đăng vững vàng dẫn lối', meaningEn: 'Steadfast lighthouse guiding the way' },
  { name: 'Bé Mây', gender: 'nickname', meaningVi: 'Nhẹ nhàng, bồng bềnh đáng yêu', meaningEn: 'Little Cloud — soft and sweet' },
  { name: 'Bắp / Bơ', gender: 'nickname', meaningVi: 'Tên ở nhà mũm mĩm dễ thương', meaningEn: 'Corn / Avocado — cute playful nickname' },
  { name: 'Sữa / Mochi', gender: 'nickname', meaningVi: 'Trắng trẻo, ngọt ngào và êm ái', meaningEn: 'Milk / Mochi — sweet and soft' },
  { name: 'Cà Rốt / Khoai Tây', gender: 'nickname', meaningVi: 'Hóm hỉnh, mau ăn chóng lớn', meaningEn: 'Carrot / Potato — lively and cheerful' },
];
