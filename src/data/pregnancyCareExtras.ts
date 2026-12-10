import type { AppLanguage } from '../types/pregnancy';
import type { PrenatalTrackEngineId } from '../utils/prenatalAudio';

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
  {
    id: 'qa-cramps-edema',
    safety: 'caution',
    questionVi: 'Chuột rút bắp chân ban đêm và phù chân nhẹ xử lý thế nào?',
    questionEn: 'How to relieve nighttime leg cramps and mild ankle swelling?',
    answerVi:
      'Phù nhẹ bàn chân chiều tối và chuột rút khá phổ biến ở tam cá nguyệt 2–3. Hãy kê cao chân khi nghỉ, gập duỗi cổ chân, uống đủ nước và bổ sung Canxi – Magie đúng chỉ định. Nếu phù đột ngột ở mặt/tay kèm đau đầu, hoa mắt hãy đi khám ngay để loại trừ tiền sản giật.',
    answerEn:
      'Mild ankle swelling and calf cramps are common in T2–T3. Elevate your feet, flex ankles gently, stay hydrated, and maintain prescribed Calcium/Magnesium. Seek urgent care if face/hand swelling appears suddenly with headache or blurred vision.',
    source: 'Bệnh viện Từ Dũ / RCOG / NHS',
  },
  {
    id: 'qa-gestational-diabetes',
    safety: 'caution',
    questionVi: 'Khi nào cần làm nghiệm pháp dung nạp đường huyết thai kỳ?',
    questionEn: 'When should I screen for gestational diabetes (OGTT)?',
    answerVi:
      'Thường thực hiện ở tuần 24–28 thai kỳ (hoặc sớm hơn nếu mẹ có tiền sử gia đình, thừa cân, đa ối). Mẹ cần nhịn ăn 8–12 giờ trước khi lấy máu và uống nước đường 75g theo quy trình tại bệnh viện.',
    answerEn:
      'Routine screening runs at Weeks 24–28 (or earlier with risk factors) via a 75g oral glucose tolerance test after 8–12 hours of overnight fasting.',
    source: 'Bộ Y tế VN / WHO / ADA',
  },
  {
    id: 'qa-ultrasound-safety',
    safety: 'safe',
    questionVi: 'Siêu âm nhiều lần (2D, 4D, Doppler) có hại cho em bé không?',
    questionEn: 'Are multiple pregnancy ultrasounds (2D/4D/Doppler) safe for baby?',
    answerVi:
      'Siêu âm chẩn đoán dùng sóng âm tần số cao không chứa tia X nên an toàn cho cả mẹ và bé khi thực hiện theo chỉ định y khoa. Tuy nhiên không cần siêu âm lạm dụng mỗi tuần nếu thai kỳ bình thường; ưu tiên đúng các mốc vàng 12, 22, 32 tuần.',
    answerEn:
      'Diagnostic ultrasound uses sound waves rather than ionizing radiation and is safe when clinically indicated. Stick to key milestone scans unless your doctor advises closer follow-up.',
    source: 'WHO / Bệnh viện Phụ sản Hà Nội / ISUOG',
  },
  {
    id: 'qa-vaccines-pregnancy',
    safety: 'safe',
    questionVi: 'Mẹ bầu cần tiêm phòng những mũi nào trong thai kỳ?',
    questionEn: 'Which vaccinations are recommended during pregnancy?',
    answerVi:
      'Hai nhóm quan trọng hàng đầu gồm vắc-xin phòng uốn ván (VAT – theo lịch của Bộ Y tế từ quý 2) và cúm mùa / bạch hầu–ho gà–uốn ván (Tdap, thường tiêm tuần 27–36) giúp truyền kháng thể bảo vệ trẻ sơ sinh trong những tháng đầu đời.',
    answerEn:
      'Key vaccines include Tetanus (VAT), seasonal Influenza, and Tdap (often around Weeks 27–36) to pass protective antibodies to your newborn before their first shots.',
    source: 'Bộ Y tế VN / CDC / WHO',
  },
  {
    id: 'qa-caffeine-drinks',
    safety: 'caution',
    questionVi: 'Mẹ bầu uống cà phê, trà sữa hay trà thảo mộc được không?',
    questionEn: 'Can pregnant moms drink coffee, milk tea, or herbal teas?',
    answerVi:
      'Giới hạn Caffeine dưới 200 mg/ngày (khoảng 1 ly cà phê pha loãng nhỏ hoặc 1–2 ly trà nhạt). Hạn chế trà sữa nhiều đường để tránh tiểu đường thai kỳ và kiểm tra kỹ nhãn trà thảo mộc (tránh cam thảo liều cao, ngải cứu cô đặc).',
    answerEn:
      'Keep total caffeine under 200 mg/day (~1 small cup of coffee). Limit sugary milk teas and check herbal tea ingredients carefully with your OB/GYN.',
    source: 'ACOG / NHS / Viện Dinh dưỡng Quốc gia',
  },
  {
    id: 'qa-massage-sauna',
    safety: 'caution',
    questionVi: 'Đi massage bầu, ngâm bồn nước nóng hay xông hơi có an toàn?',
    questionEn: 'Are prenatal massage, hot tubs, and saunas safe?',
    answerVi:
      'Massage bầu chuyên biệt từ tam cá nguyệt 2 (nằm nghiêng, lực nhẹ, tránh bấm huyệt vùng thắt lưng dưới/cổ chân mạnh) giúp thư giãn tốt. Tuyệt đối TRÁNH xông hơi nóng hoặc ngâm bồn >38.5°C vì làm tăng thân nhiệt trung tâm ảnh hưởng thai nhi.',
    answerEn:
      'Gentle prenatal massage after Week 14 (side-lying, avoiding deep pressure points) helps ease aches. Strictly AVOID saunas and hot tubs (>38.5°C) due to overheating risks.',
    source: 'Mayo Clinic / NHS / Bệnh viện Từ Dũ',
  },
  {
    id: 'qa-severe-itching',
    safety: 'caution',
    questionVi: 'Ngứa bụng do rạn da khác gì ngứa nguy hiểm (ứ mật thai kỳ)?',
    questionEn: 'How to distinguish normal stretch-mark itching from cholestasis?',
    answerVi:
      'Ngứa nhẹ vùng bụng căng rạn thường dịu khi dưỡng ẩm lành tính. Nếu mẹ ngứa dữ dội ở LÒNG BÀN TAY và LÒNG BÀN CHÂN (đặc biệt tăng về đêm), không nổi mẩn đỏ, cần xét nghiệm men gan/acid mật sớm để loại trừ ứ mật trong gan thai kỳ.',
    answerEn:
      'Mild belly itching responds well to gentle moisturizers. Intense itching on palms and soles — especially at night without a rash — warrants prompt liver/bile acid testing for obstetric cholestasis.',
    source: 'RCOG / NHS / Bệnh viện Từ Dũ',
  },
  {
    id: 'qa-dental-care',
    safety: 'safe',
    questionVi: 'Đau răng khi mang bầu có được trám răng hay chụp X-quang không?',
    questionEn: 'Can I get dental fillings or dental X-rays while pregnant?',
    answerVi:
      'Khám và điều trị sâu răng, lấy cao răng rất cần thiết (tốt nhất ở tam cá nguyệt 2) vì viêm nha chu nặng liên quan nguy cơ sinh non. Nếu bắt buộc chụp X-quang nha khoa khẩn cấp, nha sĩ sẽ dùng tạp dề chì che chắn an toàn vùng bụng và tuyến giáp.',
    answerEn:
      'Routine dental cleanings and urgent fillings are safe (ideally in T2) and prevent gum infections. Emergency dental X-rays use a protective lead apron over abdomen and thyroid.',
    source: 'ADA / ACOG / Bệnh viện Phụ sản Trung Ương',
  },
  {
    id: 'qa-pets-cats',
    safety: 'caution',
    questionVi: 'Nhà nuôi mèo có cần tránh tiếp xúc khi mang thai không?',
    questionEn: 'Is it safe to live with pet cats during pregnancy?',
    answerVi:
      'Mẹ vẫn có thể ôm ấp mèo cưng sạch sẽ, nhưng NHỜ NGƯỜI KHÁC dọn khay cát vệ sinh của mèo hằng ngày để phòng ký sinh trùng Toxoplasma gondii. Nếu buộc phải làm, hãy đeo găng tay, khẩu trang và rửa tay kỹ bằng xà phòng.',
    answerEn:
      'Cuddling healthy indoor cats is fine, but ask someone else to clean the litter box daily to prevent Toxoplasmosis. Wash hands thoroughly after touching soil or cat areas.',
    source: 'CDC / NHS / What to Expect',
  },
  {
    id: 'qa-amniotic-leak',
    safety: 'avoid',
    questionVi: 'Làm sao phân biệt rỉ nước ối với són tiểu hoặc khí hư thai kỳ?',
    questionEn: 'How to tell amniotic fluid leakage apart from urine or discharge?',
    answerVi:
      'Nước ối thường trong hoặc hồng nhạt, không mùi khai (hoặc hơi tanh nhẹ), chảy rỉ rả liên tục khi đổi tư thế/ho mà mẹ không thể nín lại được. Khi nghi ngờ rỉ ối ở bất kỳ tuần thai nào, cần mặc băng vệ sinh sạch và ĐẾN BỆNH VIỆN NGAY.',
    answerEn:
      'Amniotic fluid is clear or pale-pink, odorless (unlike ammonia-scented urine), and keeps trickling continuously regardless of pelvic floor tightening. Go to the hospital promptly if suspected.',
    source: 'Bệnh viện Phụ sản Hà Nội / NHS / ACOG',
  },
  {
    id: 'qa-mucus-plug',
    safety: 'caution',
    questionVi: 'Ra dịch nhầy hồng (bong nút nhầy cổ tử cung) có phải sắp đẻ ngay?',
    questionEn: 'Does losing the mucus plug mean labor starts immediately?',
    answerVi:
      'Bong nút nhầy là dấu hiệu cổ tử cung bắt đầu chuẩn bị chín muồi, nhưng chuyển dạ có thể diễn ra sau vài giờ đến vài ngày. Hãy theo dõi thêm cơn gò đều đặn hoặc vỡ ối; nếu ra máu đỏ tươi ồ ạt hoặc chưa đủ 37 tuần phải đi viện ngay.',
    answerEn:
      'Losing the mucus plug signals cervical softening, though labor may still be hours or days away. Monitor contractions and water breaking; seek immediate care for bright heavy bleeding or before 37 weeks.',
    source: 'BabyCenter / RCOG / Bệnh viện Từ Dũ',
  },
  {
    id: 'qa-morning-sickness-severe',
    safety: 'caution',
    questionVi: 'Ốm nghén nôn nhiều đến mức nào thì cần đi khám truyền dịch?',
    questionEn: 'When does morning sickness (hyperemesis) require medical care?',
    answerVi:
      'Nếu mẹ nôn liên tục không giữ được nước/thức ăn quá 24 giờ, nước tiểu sẫm màu ít đi, sụt cân >5% hoặc chóng mặt choáng váng, hãy tới cơ sở sản khoa để bác sĩ đánh giá điện giải và kê thuốc chống nôn an toàn.',
    answerEn:
      'Seek medical evaluation if you cannot keep fluids down for 24+ hours, notice dark/scant urine, feel dizzy, or lose >5% pre-pregnancy weight (possible Hyperemesis Gravidarum).',
    source: 'ACOG / Bệnh viện Phụ sản Trung Ương / WHO',
  },
];

export type PrenatalSenseCategory =
  | 'auditory'
  | 'tactile'
  | 'emotional'
  | 'visual_taste';

export interface PrenatalEducationItem {
  id: string;
  category: PrenatalSenseCategory;
  minWeek: number;
  maxWeek: number;
  recommendedWeeksVi: string;
  recommendedWeeksEn: string;
  titleVi: string;
  titleEn: string;
  howToVi: string;
  howToEn: string;
  cautionVi: string;
  cautionEn: string;
  source: string;
}

export const PRENATAL_EDUCATION_ITEMS: PrenatalEducationItem[] = [
  {
    id: 'tg-mom-dad-voice',
    category: 'auditory',
    minWeek: 18,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 18 – 40',
    recommendedWeeksEn: 'Weeks 18 – 40',
    titleVi: 'Trò chuyện mỗi ngày với giọng nói ấm áp của Bố & Mẹ',
    titleEn: 'Daily warm conversation from Mom & Dad',
    howToVi:
      'Thính giác thai nhi bắt đầu hoạt động từ tuần 16–18 và nghe rõ giọng bố mẹ qua thành bụng từ tuần 20–24. Mỗi ngày dành 10–15 phút gọi tên thân mật ở nhà, kể bé nghe về công việc, thời tiết hoặc tình yêu của cả nhà.',
    howToEn:
      'Fetal hearing develops around Weeks 16–18 and picks up parental voices clearly by Weeks 20–24. Spend 10–15 minutes daily calling baby’s nickname and sharing warm everyday moments.',
    cautionVi: 'Nói chuyện ở âm lượng tự nhiên êm ái, đặc biệt khuyến khích giọng trầm của Bố vì âm tần thấp xuyên qua nước ối rất rõ.',
    cautionEn: 'Speak in calm, affectionate tones — Dad’s lower vocal frequencies travel particularly well through amniotic fluid.',
    source: 'UNICEF Việt Nam / ACOG / Bệnh viện Từ Dũ',
  },
  {
    id: 'tg-music-lullaby',
    category: 'auditory',
    minWeek: 20,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 20 – 40',
    recommendedWeeksEn: 'Weeks 20 – 40',
    titleVi: 'Nghe nhạc dịu nhẹ & hát ru đúng chuẩn âm lượng an toàn',
    titleEn: 'Gentle music & lullabies at safe volume levels',
    howToVi:
      'Mở nhạc giao hưởng nhẹ nhàng (Mozart, Vivaldi), nhạc không lời thiên nhiên hoặc mẹ tự hát ru dân gian 15–20 phút mỗi lần khi bé thức. Nên phát bằng loa ngoài đặt cách bụng 20–30 cm ở mức 50–65 dB.',
    howToEn:
      'Play soft classical, nature sounds, or sing gentle lullabies for 15–20 minutes when baby is awake using an external speaker 20–30 cm away at 50–65 dB.',
    cautionVi: 'KHÔNG áp tai nghe trực tiếp lên thành bụng mẹ vì âm thanh khuếch đại qua nước ối có thể vượt ngưỡng an toàn cho ốc tai non nớt của bé.',
    cautionEn: 'DO NOT press headphones directly against the belly — amplified sound in fluid can exceed safe decibels for delicate fetal ears.',
    source: 'Bệnh viện Từ Dũ / AAP / Mayo Clinic',
  },
  {
    id: 'tg-storytelling',
    category: 'auditory',
    minWeek: 24,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 24 – 40',
    recommendedWeeksEn: 'Weeks 24 – 40',
    titleVi: 'Đọc thơ, kể chuyện vào khung giờ cố định mỗi tối',
    titleEn: 'Evening storytelling & poetry routine',
    howToVi:
      'Chọn 1–2 bài thơ ngắn, truyện thiếu nhi nhẹ nhàng và đọc đều vào cùng khung giờ mỗi tối. Nhịp điệu ngôn ngữ quen thuộc giúp bé nhận biết chu kỳ nghỉ ngơi và ghi nhớ ngữ điệu tiếng mẹ đẻ ngay trước khi chào đời.',
    howToEn:
      'Read short poems or gentle stories at a consistent bedtime hour. Familiar rhythm and cadence help baby recognize native speech patterns and daily calm cues.',
    cautionVi: 'Giữ nhịp đọc chậm rãi, ngắt nghỉ tự nhiên; tránh các câu chuyện có nội dung căng thẳng, buồn bã hoặc âm thanh giật mình.',
    cautionEn: 'Keep reading slow and soothing; skip tense plots or sudden loud sound effects.',
    source: 'UNICEF Việt Nam / Bệnh viện Phụ sản Trung Ương',
  },
  {
    id: 'tg-belly-massage',
    category: 'tactile',
    minWeek: 20,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 20 – 40',
    recommendedWeeksEn: 'Weeks 20 – 40',
    titleVi: 'Vuốt ve bụng nhẹ nhàng & tương tác đáp lại cú đạp',
    titleEn: 'Gentle belly strokes & responding to kicks',
    howToVi:
      'Đặt lòng bàn tay ấm lên bụng, xoa thật nhẹ theo chiều vòng tròn hoặc vỗ nhè nhẹ vị trí bé vừa đạp rồi nói "Mẹ/Bố thấy con rồi nhé!". Thực hiện 5–10 phút giúp bé cảm nhận ranh giới cơ thể và tình yêu thương.',
    howToEn:
      'Rest warm palms gently over your bump, stroke slowly, or lightly tap back where baby kicked while greeting them warmly for 5–10 minutes.',
    cautionVi: 'DỪNG NGAY nếu thấy tử cung gò cứng, đau bụng, ra máu hoặc mẹ thuộc nhóm dọa sinh non/nhau tiền đạo.',
    cautionEn: 'STOP immediately if you feel uterine tightening/contractions, cramping, or have preterm labor / placenta previa risk.',
    source: 'Bệnh viện Phụ sản Hà Nội / NHS / Bệnh viện Từ Dũ',
  },
  {
    id: 'tg-kick-bonding',
    category: 'tactile',
    minWeek: 26,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 26 – 40',
    recommendedWeeksEn: 'Weeks 26 – 40',
    titleVi: 'Kết nối qua nhịp cử động thai & đếm bé đạp mỗi tối',
    titleEn: 'Mindful kick counting & bonding time',
    howToVi:
      'Sau bữa tối khoảng 30–60 phút, mẹ nằm nghiêng trái thư giãn và dùng Bộ đếm bé đạp trong ứng dụng để vừa theo dõi sức khỏe thai (mục tiêu 10 cử động trong ≤ 2 giờ) vừa trò chuyện cùng con.',
    howToEn:
      'Rest on your left side 30–60 minutes after dinner and use the app’s Kick Counter to track wellness (10 movements in ≤ 2 hours) while bonding quietly.',
    cautionVi: 'Nếu cử động thai giảm rõ rệt (<10 lần/2 giờ hoặc bé im ắng bất thường so với mọi ngày), hãy liên hệ cơ sở sản khoa ngay.',
    cautionEn: 'Contact your maternity hospital promptly if fetal movements noticeably drop or fall below 10 kicks in 2 hours.',
    source: 'ACOG / RCOG / Bệnh viện Từ Dũ',
  },
  {
    id: 'tg-gentle-movement',
    category: 'tactile',
    minWeek: 12,
    maxWeek: 39,
    recommendedWeeksVi: 'Tuần 12 – 39',
    recommendedWeeksEn: 'Weeks 12 – 39',
    titleVi: 'Vận động nhịp nhàng (đi bộ, yoga bầu, Kegel) kích thích tiền đình',
    titleEn: 'Gentle walking, prenatal yoga & pelvic floor exercises',
    howToVi:
      'Duy trì 20–30 phút đi bộ thong thả, yoga bầu cơ bản hoặc bài tập Kegel mỗi ngày khi bác sĩ cho phép. Nhịp bước đi êm ái tạo chuyển động đong đưa như chiếc nôi tự nhiên, tốt cho hệ tiền đình và giấc ngủ của thai nhi.',
    howToEn:
      'With medical clearance, enjoy 20–30 minutes of brisk walking, gentle prenatal yoga, or Kegel exercises. Smooth rhythmic movement stimulates baby’s developing vestibular balance.',
    cautionVi: 'Tránh động tác bật nhảy, vặn xoắn bụng sâu hoặc nằm ngửa kéo dài từ tam cá nguyệt 2 trở đi.',
    cautionEn: 'Avoid jumping, deep abdominal twists, or prolonged flat-back postures from Trimester 2 onward.',
    source: 'WHO / ACOG / Bệnh viện Phụ sản Trung Ương',
  },
  {
    id: 'tg-mindful-breathing',
    category: 'emotional',
    minWeek: 1,
    maxWeek: 40,
    recommendedWeeksVi: 'Suốt thai kỳ (Tuần 1 – 40)',
    recommendedWeeksEn: 'All trimesters (Weeks 1 – 40)',
    titleVi: 'Thai giáo cảm xúc: Hít thở sâu 4–4–6 giảm căng thẳng cho mẹ',
    titleEn: 'Emotional bonding: 4-4-6 deep breathing for calm hormones',
    howToVi:
      'Tâm trạng của mẹ ảnh hưởng trực tiếp qua hormone (Cortisol khi lo âu hoặc Endorphin/Oxytocin khi hạnh phúc). Hít vào bằng mũi 4 giây, giữ 4 giây, thở ra chậm 6 giây mỗi khi căng thẳng để ổn định nhịp tim cả mẹ và bé.',
    howToEn:
      'Maternal stress hormones cross the placenta while calm endorphins soothe baby. Practice 4s inhale, 4s hold, 6s slow exhale daily to steady both heart rates.',
    cautionVi: 'Nếu mẹ thường xuyên buồn bã kéo dài, mất ngủ hoặc lo âu quá mức >2 tuần, đừng ngần ngại chia sẻ với chồng và bác sĩ để được hỗ trợ tâm lý thai kỳ.',
    cautionEn: 'Seek supportive care from your OB/GYN if persistent sadness, insomnia, or intense anxiety lasts over 2 weeks.',
    source: 'ACOG / Mayo Clinic / NHS',
  },
  {
    id: 'tg-family-support',
    category: 'emotional',
    minWeek: 1,
    maxWeek: 40,
    recommendedWeeksVi: 'Suốt thai kỳ (Tuần 1 – 40)',
    recommendedWeeksEn: 'All trimesters (Weeks 1 – 40)',
    titleVi: 'Gắn kết vợ chồng & nhật ký thai kỳ hạnh phúc',
    titleEn: 'Partner bonding & positive pregnancy journaling',
    howToVi:
      'Cùng bố xem ảnh siêu âm, viết vài dòng nhật ký gửi con hoặc chia sẻ cảm xúc qua mục Gia đình trong ứng dụng. Sự đồng hành ấm áp của gia đình giúp giảm hẳn nguy cơ trầm cảm trước và sau sinh.',
    howToEn:
      'Review ultrasound photos together, jot love notes for baby, and share milestones with family. Strong partner support lowers prenatal and postpartum distress.',
    cautionVi: 'Tránh tự tạo áp lực "phải thai giáo hoàn hảo" — sự bình an và thoải mái thực sự của mẹ chính là môi trường thai giáo tốt nhất.',
    cautionEn: 'Avoid pressuring yourself over strict schedules — genuine maternal comfort and peace are the finest stimulation.',
    source: 'WHO / UNICEF Việt Nam',
  },
  {
    id: 'tg-sleep-rhythm',
    category: 'emotional',
    minWeek: 14,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 14 – 40',
    recommendedWeeksEn: 'Weeks 14 – 40',
    titleVi: 'Nhịp sinh hoạt điều độ & tư thế ngủ nghiêng trái tối ưu tưới máu',
    titleEn: 'Consistent rest cycle & left-side sleep for placental flow',
    howToVi:
      'Ngủ đúng giờ trước 23h và nằm nghiêng trái kê gối chữ U/gối ôm giúp tối ưu lưu lượng máu, oxy qua nhau thai và hình thành đồng hồ sinh học ổn định cho bé.',
    howToEn:
      'Aim for regular bedtime hours and left-side sleeping with supportive pillows to maximize placental oxygen flow and steady circadian cues.',
    cautionVi: 'Hạn chế màn hình điện thoại ánh sáng xanh 30 phút trước khi ngủ để Melatonin tiết ra tự nhiên.',
    cautionEn: 'Dim screens 30 minutes before bed to support natural melatonin and restful sleep.',
    source: 'NHS / BabyCenter / Bệnh viện Từ Dũ',
  },
  {
    id: 'tg-natural-light',
    category: 'visual_taste',
    minWeek: 26,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 26 – 40',
    recommendedWeeksEn: 'Weeks 26 – 40',
    titleVi: 'Phản xạ ánh sáng tự nhiên & đón nắng sáng dịu nhẹ',
    titleEn: 'Gentle natural daylight & Vitamin D morning walks',
    howToVi:
      'Từ tuần 26–28 mí mắt bé bắt đầu mở và cảm nhận sự khác biệt sáng/tối xuyên qua thành bụng. Mẹ đi dạo nơi có nắng sáng dịu (trước 9h hoặc sau 16h) giúp tổng hợp Vitamin D và giúp bé phân biệt nhịp ngày – đêm.',
    howToEn:
      'By Weeks 26–28 baby’s eyelids open and sense filtered brightness through the belly. Morning outdoor light (before 9 AM) supports Vitamin D and day-night cues.',
    cautionVi: 'KHÔNG dùng đèn pin cường độ cao rọi trực tiếp sát bụng lâu vì dễ gây khó chịu hoặc giật mình cho thai nhi.',
    cautionEn: 'DO NOT shine bright flashlights closely at your abdomen for long stretches — gentle ambient daylight is safer.',
    source: 'Mayo Clinic / WHO / Bệnh viện Phụ sản Hà Nội',
  },
  {
    id: 'tg-amniotic-taste',
    category: 'visual_taste',
    minWeek: 16,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 16 – 40',
    recommendedWeeksEn: 'Weeks 16 – 40',
    titleVi: 'Thai giáo vị giác qua nước ối bằng bữa ăn đa dạng rau củ sạch',
    titleEn: 'Flavor exposure through amniotic fluid with varied whole foods',
    howToVi:
      'Chồi vị giác của bé hình thành từ tuần 13–16 và bé nuốt nước ối mỗi ngày. Các hương vị tự nhiên lành mạnh từ rau xanh, cà rốt, bí đỏ, trái cây tươi mẹ ăn sẽ truyền qua nước ối, giúp bé dễ làm quen vị ăn dặm về sau.',
    howToEn:
      'Fetal taste buds mature around Weeks 13–16. Healthy flavors from vegetables, fruits, and balanced meals infuse amniotic fluid, easing future infant solid-food acceptance.',
    cautionVi: 'Tránh ăn đồ quá cay nóng, quá mặn, nhiều đường tinh luyện hoặc thực phẩm tái sống không đảm bảo vệ sinh.',
    cautionEn: 'Avoid raw/undercooked items, excessive salt/sugar, and overly irritating spices.',
    source: 'AAP / Monell Chemical Senses Center / Viện Dinh dưỡng Quốc gia',
  },
  {
    id: 'tg-fresh-environment',
    category: 'visual_taste',
    minWeek: 1,
    maxWeek: 40,
    recommendedWeeksVi: 'Suốt thai kỳ (Tuần 1 – 40)',
    recommendedWeeksEn: 'All trimesters (Weeks 1 – 40)',
    titleVi: 'Khứu giác & không gian sống xanh sạch, tránh khói thuốc',
    titleEn: 'Clean air, gentle natural scents & smoke-free space',
    howToVi:
      'Giữ phòng ngủ thoáng khí, ưu tiên hương tự nhiên rất nhẹ từ vỏ cam, bưởi hoặc trà gừng ấm giúp mẹ dễ chịu giảm nghén và giữ tinh thần thư thái.',
    howToEn:
      'Keep living spaces airy and enjoy very mild natural aromas like fresh citrus peel or warm ginger tea to ease nausea and relax.',
    cautionVi: 'Tránh tuyệt đối khói thuốc lá (kể cả thuốc lá thụ động), tinh dầu nồng độ cao nguyên chất bôi trực tiếp lên da hoặc mùi hóa chất tẩy rửa.',
    cautionEn: 'Strictly avoid secondhand smoke, harsh chemical fumes, and concentrated undiluted essential oils on skin.',
    source: 'WHO / Bệnh viện Từ Dũ / NHS',
  },
  {
    id: 'tg-art-mindfulness',
    category: 'emotional',
    minWeek: 1,
    maxWeek: 40,
    recommendedWeeksVi: 'Suốt thai kỳ (Tuần 1 – 40)',
    recommendedWeeksEn: 'All trimesters (Weeks 1 – 40)',
    titleVi: 'Thai giáo mỹ thuật: Ngắm tranh thiên nhiên, cắm hoa & tô màu nhẹ',
    titleEn: 'Visual mindfulness: Nature art, flower arranging & gentle coloring',
    howToVi:
      'Dành 15–20 phút ngắm nhìn bức ảnh em bé đáng yêu, phong cảnh thiên nhiên dịu mắt, cắm bình hoa tươi hoặc tô màu mandala. Cảm xúc thẩm mỹ nhẹ nhàng kích thích hệ thần kinh phó giao cảm giúp mẹ bình an.',
    howToEn:
      'Spend 15–20 minutes admiring serene nature photography, arranging fresh flowers, or doing gentle coloring to activate calming parasympathetic relaxation.',
    cautionVi: 'Chọn nơi đủ ánh sáng, ngồi tựa lưng thoải mái và đứng dậy vươn vai nhẹ sau mỗi 20 phút.',
    cautionEn: 'Sit with gentle lower-back support in good lighting and stretch lightly every 20 minutes.',
    source: 'Harvard Health / Bệnh viện Từ Dũ / NHS',
  },
  {
    id: 'tg-sibling-grandparents',
    category: 'auditory',
    minWeek: 20,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 20 – 40',
    recommendedWeeksEn: 'Weeks 20 – 40',
    titleVi: 'Kết nối anh/chị lớn & ông bà cùng gửi lời yêu thương tới em bé',
    titleEn: 'Sibling & grandparent voice bonding routine',
    howToVi:
      'Khuyến khích anh/chị lớn đặt tay lên bụng mẹ chào em mỗi sáng hoặc hát cho em nghe 1 đoạn ngắn. Việc gắn kết sớm giúp thai nhi quen giọng nói gia đình và giúp trẻ lớn sẵn sàng chào đón em mới.',
    howToEn:
      'Invite older siblings and grandparents to say hello to the bump gently — familiarizing baby with family voices while preparing siblings happily.',
    cautionVi: 'Luôn hướng dẫn bé lớn chạm thật nhẹ nhàng lên bụng mẹ và không tì đè trọng lượng lên bụng bầu.',
    cautionEn: 'Guide older kids to use soft gentle touches only and never lean weight against your belly.',
    source: 'UNICEF Global / AAP / Bệnh viện Hùng Vương',
  },
  {
    id: 'tg-vietnamese-rhymes',
    category: 'auditory',
    minWeek: 22,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 22 – 40',
    recommendedWeeksEn: 'Weeks 22 – 40',
    titleVi: 'Hát đồng dao & ca dao truyền thống giàu thanh điệu',
    titleEn: 'Rhythmic folk rhymes & lyrical lullabies',
    howToVi:
      'Âm điệu trầm bổng của ca dao, đồng dao ("Chi chi chành chành", "Ru con") có nhịp phách đều đặn gần với nhịp tim mẹ, hỗ trợ khả năng phân biệt thanh điệu sớm sau khi chào đời.',
    howToEn:
      'Singing rhythmic traditional rhymes exposes baby to melodic tonal contours close to maternal heartbeat cadence.',
    cautionVi: 'Mẹ không cần hát chuẩn như ca sĩ — chính âm rung tự nhiên từ lồng ngực mẹ truyền xuống mới là thanh âm thân thuộc nhất với bé.',
    cautionEn: 'No musical training needed — your own voice resonating naturally through your body is most comforting.',
    source: 'UNICEF Việt Nam / Bệnh viện Phụ sản Trung Ương',
  },
  {
    id: 'tg-awake-window',
    category: 'tactile',
    minWeek: 24,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 24 – 40',
    recommendedWeeksEn: 'Weeks 24 – 40',
    titleVi: 'Thực hành đúng "khung giờ vàng" khi bé thức (20–40 phút)',
    titleEn: 'Time bonding sessions to baby’s natural awake windows',
    howToVi:
      'Thai nhi ngủ 90–95% thời gian theo chu kỳ ngắn 20–40 phút và thường tỉnh táo nhất sau bữa ăn của mẹ hoặc vào buổi tối 20h–22h. Chỉ nên mở nhạc/vuốt ve khi thấy bé có cử động thức, tránh đánh thức lúc bé ngủ sâu.',
    howToEn:
      'Fetuses sleep in short 20–40 min cycles and tend to wake after maternal meals or in the evening. Practice gentle bonding when baby is naturally active rather than waking deep sleep.',
    cautionVi: 'Mỗi buổi thai giáo chỉ nên kéo dài 10–20 phút để bé tiếp nhận tự nhiên, không bị quá tải kích thích.',
    cautionEn: 'Keep active bonding brief (10–20 minutes) so baby never gets overstimulated.',
    source: 'Stanford Medicine Children’s Health / ACOG / BV Từ Dũ',
  },
  {
    id: 'tg-warm-footbath',
    category: 'emotional',
    minWeek: 14,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 14 – 40',
    recommendedWeeksEn: 'Weeks 14 – 40',
    titleVi: 'Ngâm chân nước ấm 37–38°C & thả lỏng vai gáy trước ngủ',
    titleEn: 'Warm 37–38°C foot soak & neck-shoulder relaxation',
    howToVi:
      'Ngâm bàn chân trong chậu nước ấm khoảng 10–15 phút trước khi ngủ giúp giãn mạch ngoại vi, giảm chuột rút, bớt phù cổ chân và đưa cả mẹ lẫn bé vào giấc ngủ êm ái.',
    howToEn:
      'A 10–15 minute warm foot soak (37–38°C) before bed eases calf cramps, relieves mild swelling, and supports deeper sleep.',
    cautionVi: 'Kiểm tra nhiệt độ nước bằng khuỷu tay chỉ ấm dịu (≤ 38°C), không ngâm nước quá nóng và không ngâm toàn thân trong bồn nóng.',
    cautionEn: 'Keep water gently warm (≤ 38°C) and avoid hot full-body baths or saunas.',
    source: 'March of Dimes / Mayo Clinic / BV Phụ sản Hà Nội',
  },
  {
    id: 'tg-labor-breathing',
    category: 'emotional',
    minWeek: 28,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 28 – 40',
    recommendedWeeksEn: 'Weeks 28 – 40',
    titleVi: 'Luyện thở chuyển dạ & kết nối niềm tin "hai mẹ con cùng cố gắng"',
    titleEn: 'Labor breathing rehearsal & calm confidence connection',
    howToVi:
      'Từ tam cá nguyệt 3, mỗi ngày tập vài phút thở chậm sâu và thả lỏng hàm, vai, bàn tay khi có cơn gò sinh lý. Sự bình tĩnh của mẹ giúp giữ oxy ổn định cho bé chuẩn bị hành trình chào đời.',
    howToEn:
      'In Trimester 3, practice slow breathing and jaw/shoulder relaxation during gentle Braxton Hicks surges to keep oxygen steady for baby.',
    cautionVi: 'Không nín thở rặn khi chưa bước vào giai đoạn chuyển dạ thực sự có hướng dẫn của nữ hộ sinh/bác sĩ.',
    cautionEn: 'Do not hold your breath or push outside active supervised delivery.',
    source: 'WHO / RCOG / Bệnh viện Từ Dũ',
  },
  {
    id: 'tg-noise-safety',
    category: 'auditory',
    minWeek: 18,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 18 – 40',
    recommendedWeeksEn: 'Weeks 18 – 40',
    titleVi: 'Bảo vệ thính giác bé: Tránh môi trường tiếng ồn lớn > 85 dB',
    titleEn: 'Protect fetal hearing from loud noise > 85 dB',
    howToVi:
      'Tử cung chỉ giảm được phần nào âm thanh tần số cao, còn âm trầm công suất lớn (loa sân khấu, karaoke sát loa, máy khoan công nghiệp >85–115 dB) vẫn truyền trực tiếp qua thành bụng. Mẹ nên giữ không gian yên tĩnh êm dịu.',
    howToEn:
      'Low-frequency loud noises (>85–115 dB at concerts, loud karaoke, or industrial sites) pass readily into the womb. Favor calm acoustic spaces.',
    cautionVi: 'Nếu phải đi qua nơi ồn ào, mẹ hãy di chuyển ra xa nguồn loa càng sớm càng tốt và tránh đứng lâu cạnh thiết bị rung mạnh.',
    cautionEn: 'Step away promptly from heavy speakers or prolonged loud vibration sources.',
    source: 'CDC / NIOSH / AAP',
  },
  {
    id: 'tg-heartbeat-calm',
    category: 'tactile',
    minWeek: 12,
    maxWeek: 40,
    recommendedWeeksVi: 'Tuần 12 – 40',
    recommendedWeeksEn: 'Weeks 12 – 40',
    titleVi: 'Nhịp tim mẹ & hơi thở chậm — bản nhạc nguyên thủy nhất của thai nhi',
    titleEn: 'Maternal heartbeat & steady breath as baby’s first rhythm',
    howToVi:
      'Nhịp tim đều đặn và tiếng lưu thông máu qua động mạch tử cung là âm thanh bé nghe suốt 9 tháng 10 ngày. Sau sinh, việc đặt bé da kề da áp tai lên ngực trái mẹ giúp bé nín khóc ngay nhờ nhận ra "nhịp điệu quen thuộc".',
    howToEn:
      'Your steady heartbeat and uterine blood flow form baby’s earliest soundtrack. At birth, skin-to-skin on your left chest instantly soothes baby through familiar rhythm.',
    cautionVi: 'Ghi nhớ giữ nước và nghỉ ngơi hợp lý khi nhịp tim mẹ đập nhanh hơn bình thường trong quý 2–3.',
    cautionEn: 'Stay hydrated and rest quietly whenever normal pregnancy heart rate climbs.',
    source: 'Johns Hopkins Medicine / Cleveland Clinic / ACOG',
  },
];

export type MusicGenreFilter = 'folk' | 'mozart' | 'violin' | 'relax';

export interface PrenatalMusicTrack {
  id: string;
  genre: MusicGenreFilter;
  engineId: PrenatalTrackEngineId;
  youtubeId: string;
  freeMp3Url?: string;
  categoryVi: string;
  categoryEn: string;
  instrumentVi: string;
  instrumentEn: string;
  bpmLabel: string;
  titleVi: string;
  titleEn: string;
  benefitVi: string;
  benefitEn: string;
  recommendedTimeVi: string;
  recommendedTimeEn: string;
  source: string;
}

export const PRENATAL_MUSIC_TRACKS: PrenatalMusicTrack[] = [
  // === 1. DÂN CA RU CON VIỆT NAM ===
  {
    id: 'track-ru-nam-bo',
    genre: 'folk',
    engineId: 'ru-con-nam-bo',
    youtubeId: 'MQUlD1gMM74',
    categoryVi: 'Dân ca Ru con',
    categoryEn: 'Vietnamese Lullaby',
    instrumentVi: 'Đàn bầu & Sáo',
    instrumentEn: 'Monochord & Flute',
    bpmLabel: '62 BPM',
    titleVi: 'Ru con Nam Bộ (Đàn bầu Phạm Đức Thành)',
    titleEn: 'Southern Vietnam Lullaby (Đàn bầu)',
    benefitVi: 'Âm điệu sông nước ngọt ngào, giúp bé cảm nhận tiếng ru thân thuộc của mẹ',
    benefitEn: 'Warm Southern Vietnamese pentatonic lullaby soothing mom and baby',
    recommendedTimeVi: 'Buổi tối 20h – 22h',
    recommendedTimeEn: 'Evening 8–10 PM',
    source: 'YouTube / UNICEF VN / BV Từ Dũ',
  },
  {
    id: 'track-ru-bac-bo',
    genre: 'folk',
    engineId: 'ru-con-bac-bo',
    youtubeId: 'dV7GNPUOSfs',
    categoryVi: 'Dân ca Ru con',
    categoryEn: 'Vietnamese Lullaby',
    instrumentVi: 'Hát ru & Đàn tranh',
    instrumentEn: 'Folk Lullaby',
    bpmLabel: '64 BPM',
    titleVi: 'Ru con Bắc Bộ (Con cò bay lả)',
    titleEn: 'Northern Folk Lullaby (Cò lả)',
    benefitVi: 'Nhịp phách đồng bằng Bắc Bộ êm ả giúp bé làm quen thanh điệu tiếng Việt',
    benefitEn: 'Gentle Northern lullaby cadence nurturing early tonal recognition',
    recommendedTimeVi: 'Giờ nghỉ trưa / Tối',
    recommendedTimeEn: 'Nap time / Evening',
    source: 'YouTube / BV Phụ sản Trung Ương',
  },
  {
    id: 'track-beo-dat',
    genre: 'folk',
    engineId: 'beo-dat-may-troi',
    youtubeId: 'SCdpxd2bXAQ',
    categoryVi: 'Dân ca Ru con',
    categoryEn: 'Vietnamese Lullaby',
    instrumentVi: 'Hòa tấu Không lời',
    instrumentEn: 'Instrumental Folk',
    bpmLabel: '58 BPM',
    titleVi: 'Bèo dạt mây trôi (Hòa tấu không lời)',
    titleEn: 'Drifting Clouds (Quan Họ Instrumental)',
    benefitVi: 'Làn điệu trữ tình sâu lắng xoa dịu căng thẳng thai kỳ và tạo giấc ngủ ngon',
    benefitEn: 'Lyrical Quan Ho melody calming maternal stress and encouraging rest',
    recommendedTimeVi: 'Trước khi đi ngủ',
    recommendedTimeEn: 'Before bedtime',
    source: 'YouTube / BV Phụ sản Hà Nội',
  },
  {
    id: 'track-ly-cay-bong',
    genre: 'folk',
    engineId: 'ly-cay-bong',
    youtubeId: 'ddfUgauNdSc',
    categoryVi: 'Dân ca Ru con',
    categoryEn: 'Vietnamese Lullaby',
    instrumentVi: 'Nhạc cụ Dân tộc',
    instrumentEn: 'Folk Ensemble',
    bpmLabel: '68 BPM',
    titleVi: 'Lý cây bông (Hòa tấu Dân ca không lời)',
    titleEn: 'Lý Cây Bông Folk Instrumental',
    benefitVi: 'Giai điệu trong trẻo vui tươi cho giờ thai giáo buổi sáng cùng anh chị em',
    benefitEn: 'Bright traditional rhyme uplifting morning bonding sessions',
    recommendedTimeVi: 'Buổi sáng 8h – 10h',
    recommendedTimeEn: 'Morning 8–10 AM',
    source: 'YouTube / BV Hùng Vương',
  },
  {
    id: 'track-hue-dan-bau',
    genre: 'folk',
    engineId: 'hue-dan-bau',
    youtubeId: 'Z-N0o4owzGI',
    categoryVi: 'Dân ca Ru con',
    categoryEn: 'Vietnamese Lullaby',
    instrumentVi: 'Hát ru Miền Trung',
    instrumentEn: 'Central Folk Lullaby',
    bpmLabel: '56 BPM',
    titleVi: 'Ru em xứ Huế (Dân ca Miền Trung)',
    titleEn: 'Hue Royal Folk Lullaby',
    benefitVi: 'Âm sắc trầm ấm sâu lắng trên dòng sông Hương giúp giảm nhịp tim và lo âu',
    benefitEn: 'Deep soothing Central pentatonic resonance easing anxiety',
    recommendedTimeVi: 'Buổi tối yên tĩnh',
    recommendedTimeEn: 'Quiet evening',
    source: 'YouTube / Bệnh viện Từ Dũ',
  },

  // === 2. TUYỂN TẬP MOZART CHO THAI GIÁO (WIKIMEDIA COMMONS MP3 + YOUTUBE) ===
  {
    id: 'track-mozart-k448',
    genre: 'mozart',
    engineId: 'mozart-k448',
    youtubeId: 'tT9gT5bqi6Y',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ec/Mozart_K448.ogg/Mozart_K448.ogg.mp3',
    categoryVi: 'Mozart',
    categoryEn: 'Mozart',
    instrumentVi: 'Song tấu Piano (MP3)',
    instrumentEn: 'Two Pianos (MP3)',
    bpmLabel: '70 BPM',
    titleVi: 'Mozart — Sonata for Two Pianos K.448',
    titleEn: 'Mozart — Two Pianos Sonata K.448',
    benefitVi: 'Tác phẩm nổi tiếng trong nghiên cứu "hiệu ứng Mozart", cân bằng chú ý và thư giãn',
    benefitEn: 'Famous K.448 performance supporting balanced auditory focus and calm',
    recommendedTimeVi: 'Buổi sáng / Chiều bé thức',
    recommendedTimeEn: 'Awake window morning/PM',
    source: 'Wikimedia Commons / YouTube / Stanford',
  },
  {
    id: 'track-mozart-twinkle',
    genre: 'mozart',
    engineId: 'mozart-twinkle',
    youtubeId: 'O2k7m0Dp2V0',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/a/af/Mozart_-_12_Variations_K._265_-_Stefano_Ligoratti.mp3',
    categoryVi: 'Mozart',
    categoryEn: 'Mozart',
    instrumentVi: 'Piano Solo (MP3)',
    instrumentEn: 'Piano Solo (MP3)',
    bpmLabel: '66 BPM',
    titleVi: 'Mozart — 12 Biến tấu Ngôi sao nhỏ K.265',
    titleEn: 'Mozart — Twinkle Variations K.265',
    benefitVi: 'Cấu trúc đối xứng trong sáng giúp bé dễ ghi nhớ tiết tấu trước và sau sinh',
    benefitEn: 'Clear symmetrical phrasing ideal for early rhythm memory',
    recommendedTimeVi: 'Sau bữa ăn khi bé đạp',
    recommendedTimeEn: 'Post-meal baby awake time',
    source: 'Wikimedia Commons (Ligoratti) / YouTube',
  },
  {
    id: 'track-mozart-nachtmusik',
    genre: 'mozart',
    engineId: 'mozart-nachtmusik',
    youtubeId: 'xp6zA499gls',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg/Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg.mp3',
    categoryVi: 'Mozart',
    categoryEn: 'Mozart',
    instrumentVi: 'Dàn dây (MP3)',
    instrumentEn: 'Strings (MP3)',
    bpmLabel: '64 BPM',
    titleVi: 'Mozart — Eine kleine Nachtmusik K.525',
    titleEn: 'Mozart — Eine kleine Nachtmusik K.525',
    benefitVi: 'Bản serenade dàn dây tươi sáng, giúp mẹ bầu thư giãn và vui tươi suốt ngày',
    benefitEn: 'Beloved string serenade lifting maternal mood and focus',
    recommendedTimeVi: 'Chiều tối 17h – 19h',
    recommendedTimeEn: 'Early evening 5–7 PM',
    source: 'Wikimedia Commons / YouTube / Mayo Clinic',
  },
  {
    id: 'track-mozart-clarinet',
    genre: 'mozart',
    engineId: 'mozart-clarinet-adagio',
    youtubeId: 'YT_63UntRJE',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Mozart_Clarinet_Concert_-_2._Adagio.ogg/Mozart_Clarinet_Concert_-_2._Adagio.ogg.mp3',
    categoryVi: 'Mozart',
    categoryEn: 'Mozart',
    instrumentVi: 'Clarinet & Dây (MP3)',
    instrumentEn: 'Clarinet Adagio (MP3)',
    bpmLabel: '56 BPM',
    titleVi: 'Mozart — Clarinet Concerto K.622 (Adagio)',
    titleEn: 'Mozart — Clarinet Concerto Adagio K.622',
    benefitVi: 'Một trong những chương nhạc êm ái nhất của Mozart, xoa dịu lo âu tam cá nguyệt 3',
    benefitEn: 'Rich singing clarinet adagio soothing late-pregnancy nervousness',
    recommendedTimeVi: 'Trước giờ nghỉ ngơi',
    recommendedTimeEn: 'Rest & wind-down time',
    source: 'Wikimedia Commons / YouTube / NHS',
  },
  {
    id: 'track-mozart-k467',
    genre: 'mozart',
    engineId: 'mozart-k467',
    youtubeId: 'fNU-XAZjhzA',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3a/Mozart_Piano_Concerto_N_21_in_C_major%2C_K._467_%283rd_movement%29.oga/Mozart_Piano_Concerto_N_21_in_C_major%2C_K._467_%283rd_movement%29.oga.mp3',
    categoryVi: 'Mozart',
    categoryEn: 'Mozart',
    instrumentVi: 'Piano Hòa tấu (MP3)',
    instrumentEn: 'Piano Concerto (MP3)',
    bpmLabel: '60 BPM',
    titleVi: 'Mozart — Piano Concerto No.21 K.467',
    titleEn: 'Mozart — Piano Concerto No.21 K.467',
    benefitVi: 'Giai điệu bay bổng ấm áp giúp mẹ sản sinh Endorphin tích cực truyền cho bé',
    benefitEn: 'Luminous serene theme encouraging calm maternal endorphins',
    recommendedTimeVi: 'Buổi trưa hoặc chiều',
    recommendedTimeEn: 'Afternoon relaxation',
    source: 'Wikimedia Commons / YouTube / ACOG',
  },
  {
    id: 'track-mozart-lullaby',
    genre: 'mozart',
    engineId: 'mozart-lullaby',
    youtubeId: 'vXRzq_8bJ3c',
    categoryVi: 'Mozart',
    categoryEn: 'Mozart',
    instrumentVi: 'Hát ru Cổ điển',
    instrumentEn: 'Lullaby',
    bpmLabel: '60 BPM',
    titleVi: 'Mozart / Flies — Wiegenlied K.350 (Hát ru)',
    titleEn: 'Mozart — Sleep My Little Prince K.350',
    benefitVi: 'Khúc hát ru cổ điển kinh điển giúp tạo tín hiệu "đến giờ ngủ ngon" cho hai mẹ con',
    benefitEn: 'Timeless classical bedtime lullaby cue for mom and baby',
    recommendedTimeVi: 'Buổi tối trước ngủ',
    recommendedTimeEn: 'Bedtime cue',
    source: 'YouTube / AAP / BV Phụ sản TW',
  },

  // === 3. TUYỂN TẬP VIOLIN & NHẠC DÂY (WIKIMEDIA COMMONS MP3 + YOUTUBE) ===
  {
    id: 'track-violin-vivaldi',
    genre: 'violin',
    engineId: 'violin-vivaldi-spring',
    youtubeId: 'nK0ltYwNoLw',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Vivaldi_-_Four_Seasons_1_Spring_mvt_2_Largo_-_John_Harrison_violin.oga/Vivaldi_-_Four_Seasons_1_Spring_mvt_2_Largo_-_John_Harrison_violin.oga.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Violin Solo (MP3)',
    instrumentEn: 'Violin Solo (MP3)',
    bpmLabel: '62 BPM',
    titleVi: 'Vivaldi — The Four Seasons: Spring (Largo)',
    titleEn: 'Vivaldi — Spring (Largo Violin)',
    benefitVi: 'Tiếng violin thật (John Harrison) ngân dịu giúp bé cảm nhận tiết tấu thanh thoát',
    benefitEn: 'Authentic violin recording nurturing calm daytime attention',
    recommendedTimeVi: 'Buổi sáng 7h – 9h',
    recommendedTimeEn: 'Morning 7–9 AM',
    source: 'Wikimedia (John Harrison) / YouTube',
  },
  {
    id: 'track-violin-winter',
    genre: 'violin',
    engineId: 'violin-vivaldi-spring',
    youtubeId: 'puXiK4xoE68',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b1/11_-_Vivaldi_Winter_mvt_2_Largo_-_John_Harrison_violin.ogg/11_-_Vivaldi_Winter_mvt_2_Largo_-_John_Harrison_violin.ogg.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Violin & Dây (MP3)',
    instrumentEn: 'Violin & Strings (MP3)',
    bpmLabel: '58 BPM',
    titleVi: 'Vivaldi — The Four Seasons: Winter (Largo)',
    titleEn: 'Vivaldi — Winter (Largo Violin)',
    benefitVi: 'Chương chậm Mùa Đông êm như mưa rơi nhẹ ngoài hiên, xoa dịu giấc ngủ trưa',
    benefitEn: 'Tender winter Largo soothing afternoon rest and bonding',
    recommendedTimeVi: 'Nghỉ trưa / Chiều muộn',
    recommendedTimeEn: 'Afternoon nap',
    source: 'Wikimedia (John Harrison) / YouTube',
  },
  {
    id: 'track-violin-ave-maria',
    genre: 'violin',
    engineId: 'violin-ave-maria',
    youtubeId: '-t7qxzo8YNU',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d7/Free_Tim_-_Schuberts_Ave_Maria.ogg/Free_Tim_-_Schuberts_Ave_Maria.ogg.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Violin & Piano (MP3)',
    instrumentEn: 'Violin & Piano (MP3)',
    bpmLabel: '54 BPM',
    titleVi: 'Schubert — Ave Maria (Hòa tấu Violin)',
    titleEn: 'Schubert — Ave Maria (Violin)',
    benefitVi: 'Âm thanh dây kéo dài ngân nga giúp nhịp thở mẹ chậm lại, giảm căng thẳng hiệu quả',
    benefitEn: 'Sustained singing lines calming maternal breathing',
    recommendedTimeVi: 'Tối hoặc lúc mệt mỏi',
    recommendedTimeEn: 'Evening / Stress relief',
    source: 'Wikimedia Commons / YouTube / NHS',
  },
  {
    id: 'track-violin-canon',
    genre: 'violin',
    engineId: 'violin-canon-d',
    youtubeId: 'es_3F3TLJS0',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8a/Canon_and_Gigue_in_D.ogg/Canon_and_Gigue_in_D.ogg.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Hòa tấu Dây (MP3)',
    instrumentEn: 'String Ensemble (MP3)',
    bpmLabel: '60 BPM',
    titleVi: 'Pachelbel — Canon in D (Hòa tấu Nhạc dây)',
    titleEn: 'Pachelbel — Canon in D (Strings)',
    benefitVi: 'Vòng hòa âm lặp lại cân bằng hoàn hảo ở 60 BPM trùng với nhịp tim nghỉ ngơi',
    benefitEn: 'Balanced 60 BPM harmonic cycle matching calm resting heart rate',
    recommendedTimeVi: 'Mọi khung giờ trong ngày',
    recommendedTimeEn: 'Anytime relaxation',
    source: 'Wikimedia Commons / YouTube / ACOG',
  },
  {
    id: 'track-violin-bach',
    genre: 'violin',
    engineId: 'violin-bach-air',
    youtubeId: 'WNsjYW8Zbc8',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/5/55/Air.ogg/Air.ogg.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Dàn dây US Air Force (MP3)',
    instrumentEn: 'Orchestral Strings (MP3)',
    bpmLabel: '52 BPM',
    titleVi: 'Bach — Air on the G String (Dàn dây trầm ấm)',
    titleEn: 'J.S. Bach — Air on the G String',
    benefitVi: 'Tần số trầm ấm đi qua thành bụng rất êm dịu, giúp bé bình tâm',
    benefitEn: 'Warm low-register string tones traveling gently into the womb',
    recommendedTimeVi: 'Sau bữa tối / Ngủ trưa',
    recommendedTimeEn: 'After dinner / Nap',
    source: 'Wikimedia Commons / YouTube',
  },
  {
    id: 'track-violin-thais',
    genre: 'violin',
    engineId: 'violin-thais',
    youtubeId: '7QtGOWemQhY',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Jules_Massenet_-_Meditation_from_Thais_-_David_Hernando_Vitores_-_Kayoko_Morimoto_%28Wasei_Duo%29.ogg/Jules_Massenet_-_Meditation_from_Thais_-_David_Hernando_Vitores_-_Kayoko_Morimoto_%28Wasei_Duo%29.ogg.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Song tấu MP3',
    instrumentEn: 'Duo Recording (MP3)',
    bpmLabel: '56 BPM',
    titleVi: 'Massenet — Méditation de Thaïs',
    titleEn: 'Massenet — Méditation from Thaïs',
    benefitVi: 'Một trong những giai điệu trữ tình ngọt ngào nhất thế giới giúp mẹ yêu đời, thư thái',
    benefitEn: 'Sweet expressive classical meditation uplifting mood and bonding',
    recommendedTimeVi: 'Buổi chiều thư giãn',
    recommendedTimeEn: 'Afternoon quiet break',
    source: 'Wikimedia (Wasei Duo) / YouTube',
  },
  {
    id: 'track-violin-traumerei',
    genre: 'violin',
    engineId: 'violin-traumerei',
    youtubeId: 'jJW_KP2kUgE',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/0/06/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_vii._dreaming.ogg/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_vii._dreaming.ogg.mp3',
    categoryVi: 'Violin',
    categoryEn: 'Violin',
    instrumentVi: 'Violin & Piano (MP3)',
    instrumentEn: 'Violin & Piano (MP3)',
    bpmLabel: '58 BPM',
    titleVi: 'Schumann — Träumerei Op.15 (Mơ mộng)',
    titleEn: 'Schumann — Träumerei Op.15',
    benefitVi: 'Tựa giấc mơ êm ái của trẻ thơ, hoàn hảo cho những phút vuốt ve bụng trò chuyện',
    benefitEn: 'Gentle dreamlike melody pairing wonderfully with belly strokes',
    recommendedTimeVi: 'Trước giờ ngủ tối',
    recommendedTimeEn: 'Before sleep',
    source: 'Wikimedia Commons / YouTube / AAP',
  },

  // === 4. THIÊN NHIÊN, HÁT RU QUỐC TẾ & CỔ ĐIỂN ===
  {
    id: 'track-brahms',
    genre: 'relax',
    engineId: 'brahms-lullaby',
    youtubeId: 'IXcGORjWte8',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/d/df/Johannes_Brahms_ninna_nanna_op_49_n_4.ogg/Johannes_Brahms_ninna_nanna_op_49_n_4.ogg.mp3',
    categoryVi: 'Hát ru Quốc tế',
    categoryEn: 'Lullaby',
    instrumentVi: 'Hát ru (MP3)',
    instrumentEn: 'Lullaby (MP3)',
    bpmLabel: '60 BPM',
    titleVi: 'Brahms — Wiegenlied Op.49 No.4 (Hát ru)',
    titleEn: 'Brahms — Lullaby Op.49 No.4',
    benefitVi: 'Bản hát ru kinh điển thế giới, dễ tiếp tục mở lại để dỗ bé ngủ sau chào đời',
    benefitEn: 'Iconic lullaby you can play during pregnancy and newborn nights',
    recommendedTimeVi: 'Giờ đi ngủ mỗi tối',
    recommendedTimeEn: 'Nightly sleep cue',
    source: 'Wikimedia Commons / YouTube / AAP',
  },
  {
    id: 'track-debussy',
    genre: 'relax',
    engineId: 'debussy-clair',
    youtubeId: 'WNcsUNKlAKw',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/be/Clair_de_lune_%28Claude_Debussy%29_Suite_bergamasque.ogg/Clair_de_lune_%28Claude_Debussy%29_Suite_bergamasque.ogg.mp3',
    categoryVi: 'Piano êm',
    categoryEn: 'Soft Piano',
    instrumentVi: 'Piano Goedhart (MP3)',
    instrumentEn: 'Piano Solo (MP3)',
    bpmLabel: '56 BPM',
    titleVi: 'Debussy — Clair de Lune (Ánh trăng)',
    titleEn: 'Debussy — Clair de Lune',
    benefitVi: 'Nhịp piano lấp lánh dịu dàng giúp hạ cortisol và xua tan mệt mỏi cuối ngày',
    benefitEn: 'Moonlit piano harmonies easing late-day pregnancy fatigue',
    recommendedTimeVi: 'Buổi tối 21h – 22h',
    recommendedTimeEn: 'Late evening',
    source: 'Wikimedia (Goedhart) / YouTube',
  },
  {
    id: 'track-chopin-nocturne',
    genre: 'relax',
    engineId: 'debussy-clair',
    youtubeId: 'sjsfE06otx0',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/8/82/Nocturne_in_E_flat_major%2C_Op._9_no._2.mp3',
    categoryVi: 'Dạ khúc Piano',
    categoryEn: 'Nocturne Piano',
    instrumentVi: 'Musopen Piano (MP3)',
    instrumentEn: 'Musopen Piano (MP3)',
    bpmLabel: '58 BPM',
    titleVi: 'Chopin — Nocturne Op.9 No.2 (Frank Levy)',
    titleEn: 'Chopin — Nocturne Op.9 No.2',
    benefitVi: 'Bản thu piano Musopen ngọt ngào cho buổi tối mẹ nằm nghiêng trái nghỉ ngơi',
    benefitEn: 'Beloved Musopen piano nocturne for peaceful left-side sleep',
    recommendedTimeVi: 'Buổi tối trước ngủ',
    recommendedTimeEn: 'Bedtime rest',
    source: 'Musopen / Wikimedia MP3 / YouTube',
  },
  {
    id: 'track-saint-saens-swan',
    genre: 'relax',
    engineId: 'brahms-lullaby',
    youtubeId: 'tT9gT5bqi6Y',
    freeMp3Url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/JOHN_MICHEL_CELLO-SAINT_SAENS_CARNIVAL_OF_ANIMALS_THE_SWAN.ogg/JOHN_MICHEL_CELLO-SAINT_SAENS_CARNIVAL_OF_ANIMALS_THE_SWAN.ogg.mp3',
    categoryVi: 'Cello & Piano',
    categoryEn: 'Cello & Piano',
    instrumentVi: 'Cello John Michel (MP3)',
    instrumentEn: 'Cello Solo (MP3)',
    bpmLabel: '56 BPM',
    titleVi: 'Saint-Saëns — The Swan (Cello Thiên nga)',
    titleEn: 'Saint-Saëns — The Swan (Cello)',
    benefitVi: 'Tiếng đàn Cello trầm ấm lướt nhẹ êm ả giúp mẹ và bé thư giãn sâu',
    benefitEn: 'Warm gliding cello solo calming mom and baby deeply',
    recommendedTimeVi: 'Chiều hoặc tối',
    recommendedTimeEn: 'Afternoon / Evening',
    source: 'Wikimedia (John Michel) / YouTube',
  },
  {
    id: 'track-rain',
    genre: 'relax',
    engineId: 'rain-stream',
    youtubeId: 'HWgOhngBGZo',
    categoryVi: 'Thiên nhiên',
    categoryEn: 'Nature',
    instrumentVi: 'YouTube & Offline',
    instrumentEn: 'Nature Ambient',
    bpmLabel: 'Ambient',
    titleVi: 'Tiếng mưa dịu & Suối nguồn rừng xanh',
    titleEn: 'Soft Rain & Forest Cabin',
    benefitVi: 'Âm thanh tự nhiên không quảng cáo, giảm căng thẳng và hỗ trợ mẹ ngủ sâu',
    benefitEn: 'Ad-free soothing rain ambience easing maternal insomnia',
    recommendedTimeVi: 'Giờ nghỉ trưa / Đêm',
    recommendedTimeEn: 'Nap / Night sleep',
    source: 'YouTube / NHS / Mayo Clinic',
  },
  {
    id: 'track-ocean',
    genre: 'relax',
    engineId: 'ocean-breath',
    youtubeId: 'bn9F19Hi1Lk',
    categoryVi: 'Thiền thở',
    categoryEn: 'Breath Wave',
    instrumentVi: 'Sóng biển thư giãn',
    instrumentEn: 'Stereo Ocean Waves',
    bpmLabel: '4-4-6',
    titleVi: 'Sóng biển rì rào & Nhịp thở 4–4–6',
    titleEn: 'Ocean Waves & Deep Breathing',
    benefitVi: 'Tiếng sóng lên xuống nhịp nhàng đồng bộ bài tập thở sâu giảm lo âu & gò nhẹ',
    benefitEn: 'Rolling ocean waves paced for calm deep breathing',
    recommendedTimeVi: 'Khi mẹ thấy mệt / căng',
    recommendedTimeEn: 'Whenever feeling tense',
    source: 'YouTube / ACOG / Cleveland Clinic',
  },
  {
    id: 'track-womb',
    genre: 'relax',
    engineId: 'womb-harmony',
    youtubeId: 'wk4qT4J_NUM',
    categoryVi: 'Nhịp tim ấm',
    categoryEn: 'Womb Rhythm',
    instrumentVi: 'Âm thanh tử cung',
    instrumentEn: 'Womb & Heartbeat',
    bpmLabel: '62 BPM',
    titleVi: 'Nhịp tim Mẹ & Âm thanh ấm tử cung',
    titleEn: 'Maternal Heartbeat & Womb Sounds',
    benefitVi: 'Mô phỏng nhịp tim bình an 62 BPM tạo cảm giác quen thuộc an toàn',
    benefitEn: 'Comforting heartbeat rhythm mimicking the womb',
    recommendedTimeVi: 'Khi tập thư giãn / đếm đạp',
    recommendedTimeEn: 'Quiet kick-count bonding',
    source: 'YouTube / Johns Hopkins / AAP',
  },
];

export interface PrenatalClassicWork {
  id: string;
  genre: MusicGenreFilter;
  title: string;
  composer: string;
  tempoMoodVi: string;
  tempoMoodEn: string;
  noteVi: string;
  noteEn: string;
}

export const PRENATAL_CLASSIC_WORKS: PrenatalClassicWork[] = [
  // === DÂN CA RU CON VIỆT NAM (MỞ RỘNG) ===
  {
    id: 'cw-vn-ru-nambo',
    genre: 'folk',
    title: 'Ru con Nam Bộ (À ơi ví dầu cầu ván đóng đinh)',
    composer: 'Dân ca Nam Bộ',
    tempoMoodVi: '60 BPM · Ngũ cung',
    tempoMoodEn: '60 BPM · Southern Folk',
    noteVi: 'Làn điệu êm ả đưa võng đặc trưng miền Tây, rất hợp mẹ tự ngâm nga mỗi tối.',
    noteEn: 'Gentle Mekong delta hammock lullaby perfect for mom to hum nightly.',
  },
  {
    id: 'cw-vn-co-la',
    genre: 'folk',
    title: 'Cò lả · Ru con Bắc Bộ (Con cò bay lả bay la)',
    composer: 'Dân ca Đồng bằng Bắc Bộ',
    tempoMoodVi: '64 BPM · Trong trẻo',
    tempoMoodEn: '64 BPM · Northern Folk',
    noteVi: 'Nhịp phách nhịp nhàng giúp bé sớm cảm nhận thanh điệu giàu nhạc tính của tiếng Việt.',
    noteEn: 'Rhythmic Northern folk lullaby rich in Vietnamese tonal melody.',
  },
  {
    id: 'cw-vn-beo-dat',
    genre: 'folk',
    title: 'Bèo dạt mây trôi · Người ơi người ở đừng về (Sáo trúc / Đàn bầu)',
    composer: 'Dân ca Quan họ Bắc Ninh',
    tempoMoodVi: '56 BPM · Trữ tình',
    tempoMoodEn: '56 BPM · Quan Họ',
    noteVi: 'Nên chọn bản hòa tấu sáo trúc, đàn tranh hoặc đàn bầu không lời nhẹ nhàng.',
    noteEn: 'Choose soft bamboo flute or monochord instrumental renditions.',
  },
  {
    id: 'cw-vn-ly-cay-bong',
    genre: 'folk',
    title: 'Lý cây bông · Lý con sáo · Bắc Kim Thang (Không lời)',
    composer: 'Dân ca & Đồng dao Việt Nam',
    tempoMoodVi: '68 BPM · Tươi vui',
    tempoMoodEn: '68 BPM · Joyful Rhyme',
    noteVi: 'Tạo không khí vui vẻ ấm áp khi cả gia đình và anh chị em cùng trò chuyện với bé.',
    noteEn: 'Uplifting folk melodies ideal for family and sibling bonding.',
  },
  {
    id: 'cw-vn-ru-hue',
    genre: 'folk',
    title: 'Hò mái nhì · Lý mười thương · Ru em xứ Huế',
    composer: 'Dân ca Huế & Trung Bộ',
    tempoMoodVi: '56 BPM · Sâu lắng',
    tempoMoodEn: '56 BPM · Central Folk',
    noteVi: 'Âm hưởng dịu ngọt, khoan thai giúp làm dịu tâm trạng mệt mỏi ở quý 2–3.',
    noteEn: 'Deep soothing Central melodies easing T2–T3 fatigue.',
  },
  {
    id: 'cw-vn-me-yeu-con',
    genre: 'folk',
    title: 'Mẹ yêu con · Nhật ký của mẹ · Ba kể con nghe (Piano / Không lời)',
    composer: 'Nhạc gia đình Việt Nam',
    tempoMoodVi: '62 BPM · Tình cảm',
    tempoMoodEn: '62 BPM · Family Ballad',
    noteVi: 'Phiên bản piano hoặc guitar không lời giúp gắn kết cảm xúc thiêng liêng của bố mẹ.',
    noteEn: 'Instrumental piano/guitar versions celebrating parental love.',
  },

  // === TUYỂN TẬP MOZART (MỞ RỘNG) ===
  {
    id: 'cw-mozart-k448',
    genre: 'mozart',
    title: 'Sonata for Two Pianos in D major, K.448 (All movements)',
    composer: 'W.A. Mozart',
    tempoMoodVi: '68 BPM · Kinh điển',
    tempoMoodEn: '68 BPM · Classic Study',
    noteVi: 'Tác phẩm kinh điển trong nghiên cứu kích thích thính giác và cân bằng không gian – thời gian.',
    noteEn: 'Signature work cited in auditory spatial relaxation research.',
  },
  {
    id: 'cw-mozart-k525',
    genre: 'mozart',
    title: 'Eine kleine Nachtmusik K.525 — II. Romanze (Andante)',
    composer: 'W.A. Mozart',
    tempoMoodVi: '64 BPM · Đàn dây',
    tempoMoodEn: '64 BPM · String Serenade',
    noteVi: 'Chương II êm dịu sang trọng, rất phù hợp nghe vào chiều tối hoặc sau ăn tối.',
    noteEn: 'Gentle second movement suited for quiet early-evening listening.',
  },
  {
    id: 'cw-mozart-k622',
    genre: 'mozart',
    title: 'Clarinet Concerto in A major, K.622 — II. Adagio',
    composer: 'W.A. Mozart',
    tempoMoodVi: '56 BPM · Thư thái',
    tempoMoodEn: '56 BPM · Calm Adagio',
    noteVi: 'Âm sắc clarinet ngọt ngào và mượt mà giúp xoa dịu hồi hộp và hỗ trợ giấc ngủ.',
    noteEn: 'Velvety clarinet adagio lowering maternal anxiety before rest.',
  },
  {
    id: 'cw-mozart-k467',
    genre: 'mozart',
    title: 'Piano Concerto No.21 in C major, K.467 — II. Andante',
    composer: 'W.A. Mozart',
    tempoMoodVi: '60 BPM · Mơ màng',
    tempoMoodEn: '60 BPM · Radiant Andante',
    noteVi: 'Bản phối piano & dàn dây trong sáng nổi tiếng, nâng đỡ tâm trạng tích cực suốt thai kỳ.',
    noteEn: 'Radiant piano & string slow movement lifting maternal mood.',
  },
  {
    id: 'cw-mozart-k545',
    genre: 'mozart',
    title: 'Piano Sonata No.16 in C major, K.545 (Sonata Facile) & K.265',
    composer: 'W.A. Mozart',
    tempoMoodVi: '66 BPM · Trong trẻo',
    tempoMoodEn: '66 BPM · Bright Piano',
    noteVi: 'Giai điệu ngây thơ, mạch lạc từng nốt — dễ nghe và không gây quá tải thính giác.',
    noteEn: 'Crisp, clean piano lines without jarring dynamic spikes.',
  },
  {
    id: 'cw-mozart-k299',
    genre: 'mozart',
    title: 'Concerto for Flute and Harp in C major, K.299 — II. Andantino',
    composer: 'W.A. Mozart',
    tempoMoodVi: '60 BPM · Sáo & Hạc cầm',
    tempoMoodEn: '60 BPM · Flute & Harp',
    noteVi: 'Sự kết hợp giữa sáo và đàn hạc cực kỳ nhẹ nhàng, khuyên nghe từ tuần 18 trở đi.',
    noteEn: 'Delicate flute & harp blend ideal from Week 18 onward.',
  },

  // === TUYỂN TẬP VIOLIN & NHẠC DÂY (MỞ RỘNG) ===
  {
    id: 'cw-vivaldi-spring',
    genre: 'violin',
    title: 'The Four Seasons — Spring (Largo) & Winter (Largo)',
    composer: 'Antonio Vivaldi',
    tempoMoodVi: '60 BPM · Violin Solo',
    tempoMoodEn: '60 BPM · Violin Solo',
    noteVi: 'Chương chậm (Largo) của Mùa Xuân và Mùa Đông có tiếng violin kéo nhẹ êm như ru.',
    noteEn: 'Slow Largo movements with soothing, cradle-like violin phrasing.',
  },
  {
    id: 'cw-pachelbel-canon',
    genre: 'violin',
    title: 'Canon in D major (Violin & String Ensemble)',
    composer: 'Johann Pachelbel',
    tempoMoodVi: '60 BPM · Nhạc dây',
    tempoMoodEn: '60 BPM · String Canon',
    noteVi: 'Vòng hòa âm lặp lại khoan thai giúp nhịp thở và nhịp tim mẹ ổn định nhanh chóng.',
    noteEn: 'Steady 60 BPM repeating bass line aligning breath and calm.',
  },
  {
    id: 'cw-bach-air',
    genre: 'violin',
    title: 'Air on the G String (Orchestral Suite No.3, BWV 1068)',
    composer: 'Johann Sebastian Bach',
    tempoMoodVi: '52 BPM · Trầm ấm',
    tempoMoodEn: '52 BPM · Deep Strings',
    noteVi: 'Dải âm trung – trầm của violin xuyên qua nước ối tốt nhất mà không chói gắt.',
    noteEn: 'Rich mid-low violin frequencies traveling softly through womb.',
  },
  {
    id: 'cw-massenet-thais',
    genre: 'violin',
    title: 'Méditation from Thaïs (Violin & Harp / Orchestra)',
    composer: 'Jules Massenet',
    tempoMoodVi: '56 BPM · Lãng mạn',
    tempoMoodEn: '56 BPM · Lyrical Violin',
    noteVi: 'Bản violin bất hủ truyền tải cảm giác bình yên, sâu lắng và tràn đầy yêu thương.',
    noteEn: 'Beloved violin solo evoking warmth, tenderness, and serenity.',
  },
  {
    id: 'cw-schubert-ave',
    genre: 'violin',
    title: 'Ave Maria & Ständchen (Serenade) — Violin Solo',
    composer: 'Franz Schubert',
    tempoMoodVi: '54 BPM · Du dương',
    tempoMoodEn: '54 BPM · Singing Strings',
    noteVi: 'Giúp mẹ bầu giảm căng thẳng, thư giãn vào những tuần cuối trước sinh.',
    noteEn: 'Soft lyrical violin easing late-pregnancy tension.',
  },
  {
    id: 'cw-elgar-salut',
    genre: 'violin',
    title: 'Salut d’Amour Op.12 & Schumann Träumerei (Violin & Piano)',
    composer: 'Edward Elgar / Robert Schumann',
    tempoMoodVi: '58 BPM · Ngọt ngào',
    tempoMoodEn: '58 BPM · Sweet Romance',
    noteVi: 'Tên tác phẩm mang nghĩa "Lời chào yêu thương" — tuyệt vời cho giờ kết nối bố mẹ & bé.',
    noteEn: '"Love’s Greeting" — gentle violin duet ideal for daily bonding.',
  },

  // === CỔ ĐIỂN THƯ GIÃN & HÁT RU QUỐC TẾ ===
  {
    id: 'cw-debussy-claire',
    genre: 'relax',
    title: 'Clair de Lune & Arabesque No.1 (Piano Solo)',
    composer: 'Claude Debussy',
    tempoMoodVi: '56 BPM · Ánh trăng',
    tempoMoodEn: '56 BPM · Dreamy Piano',
    noteVi: 'Giai điệu piano êm ái như ánh trăng giúp mẹ thả lỏng vai cổ và dễ chìm vào giấc ngủ.',
    noteEn: 'Gentle piano ripples promoting deep evening relaxation.',
  },
  {
    id: 'cw-brahms-lullaby',
    genre: 'relax',
    title: 'Wiegenlied (Brahms’ Lullaby), Op.49 No.4',
    composer: 'Johannes Brahms',
    tempoMoodVi: '60 BPM · Hát ru',
    tempoMoodEn: '60 BPM · Lullaby',
    noteVi: 'Bản hát ru quốc tế nổi tiếng giúp tạo thói quen ghi nhớ âm nhạc trước – sau sinh.',
    noteEn: 'Iconic soothing lullaby easily continued after baby arrives.',
  },
  {
    id: 'cw-chopin-nocturne',
    genre: 'relax',
    title: 'Nocturne Op.9 No.2 & Berceuse Op.57 (Piano)',
    composer: 'Frédéric Chopin',
    tempoMoodVi: '58 BPM · Dạ khúc',
    tempoMoodEn: '58 BPM · Nocturne',
    noteVi: 'Khúc nhạc đêm êm ả dành riêng cho những buổi tối nằm nghiêng trái nghỉ ngơi.',
    noteEn: 'Peaceful nocturnal piano suited for left-side rest.',
  },
  {
    id: 'cw-beethoven-fur',
    genre: 'relax',
    title: 'Moonlight Sonata (Mvt. 1) & Für Elise (Soft Piano)',
    composer: 'Ludwig van Beethoven',
    tempoMoodVi: '54 BPM · Tĩnh lặng',
    tempoMoodEn: '54 BPM · Quiet Piano',
    noteVi: 'Chương 1 Sonata Ánh Trăng chậm rãi đều đặn giúp giảm nhịp tim và lo âu.',
    noteEn: 'Slow meditative first movement helping steady maternal pulse.',
  },
  {
    id: 'cw-saint-saens-swan',
    genre: 'relax',
    title: 'The Swan (Le Cygne) — Cello & Piano / Harp',
    composer: 'Camille Saint-Saëns',
    tempoMoodVi: '56 BPM · Cello ấm',
    tempoMoodEn: '56 BPM · Warm Cello',
    noteVi: 'Tiếng Cello trầm ấm lướt nhẹ như thiên nga trên mặt hồ tĩnh lặng.',
    noteEn: 'Warm cello melody gliding peacefully over soft piano.',
  },
  {
    id: 'cw-yiruma-ghibli',
    genre: 'relax',
    title: 'River Flows in You · Joe Hisaishi Lullaby Covers (Piano)',
    composer: 'Nhạc Piano Hiện đại Dịu nhẹ',
    tempoMoodVi: '64 BPM · Hiện đại',
    tempoMoodEn: '64 BPM · Modern Soft',
    noteVi: 'Giai điệu piano hiện đại trong trẻo, dễ nghe cho mẹ bầu trẻ yêu nhạc nhẹ nhàng.',
    noteEn: 'Clean contemporary piano ballads enjoyed by modern moms.',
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

export type NameElement = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' | 'Chung';

export interface BabyNameItem {
  name: string;
  gender: 'girl' | 'boy' | 'nickname';
  element: NameElement;
  styleVi: string;
  styleEn: string;
  meaningVi: string;
  meaningEn: string;
}

export const BABY_NAME_ELEMENTS: { id: NameElement; vi: string; en: string }[] = [
  { id: 'Kim', vi: 'Kim', en: 'Metal' },
  { id: 'Mộc', vi: 'Mộc', en: 'Wood' },
  { id: 'Thủy', vi: 'Thủy', en: 'Water' },
  { id: 'Hỏa', vi: 'Hỏa', en: 'Fire' },
  { id: 'Thổ', vi: 'Thổ', en: 'Earth' },
];

export const BABY_NAME_SUGGESTIONS: BabyNameItem[] = [
  // === BÉ GÁI (THEO NGŨ HÀNH & Ý NGHĨA - DATTENCON.NET / AVAKIDS / MARRYBABY) ===
  { name: 'Minh Châu', gender: 'girl', element: 'Kim', styleVi: 'Quý phái', styleEn: 'Precious', meaningVi: 'Viên ngọc sáng trong veo, thuần khiết', meaningEn: 'Bright, pure, and precious pearl' },
  { name: 'Ngọc Trâm', gender: 'girl', element: 'Kim', styleVi: 'Thanh tao', styleEn: 'Graceful', meaningVi: 'Cây trâm ngọc đài các, nết na đoan trang', meaningEn: 'Elegant jade hairpin — refined & graceful' },
  { name: 'Kim Ngân', gender: 'girl', element: 'Kim', styleVi: 'Phú quý', styleEn: 'Prosperous', meaningVi: 'Châu báu rạng rỡ, cuộc sống sung túc đủ đầy', meaningEn: 'Golden treasure bringing abundance' },
  { name: 'Bảo Ngọc', gender: 'girl', element: 'Kim', styleVi: 'Quý giá', styleEn: 'Treasured', meaningVi: 'Viên ngọc quý được cả gia đình nâng niu', meaningEn: 'Most treasured gem of the family' },
  { name: 'Thanh Tâm', gender: 'girl', element: 'Kim', styleVi: 'An nhiên', styleEn: 'Serene', meaningVi: 'Tâm hồn trong sáng, bình lặng và nhân hậu', meaningEn: 'Pure, peaceful, and kind-hearted' },
  { name: 'Thùy Anh', gender: 'girl', element: 'Kim', styleVi: 'Thông minh', styleEn: 'Smart & Gentle', meaningVi: 'Thùy mị dịu dàng mà vẫn tinh anh, lanh lợi', meaningEn: 'Gentle grace paired with sharp intellect' },
  { name: 'Thiên Kim', gender: 'girl', element: 'Kim', styleVi: 'Quý giá', styleEn: 'Precious', meaningVi: 'Cô công chúa cành vàng lá ngọc, ngàn vàng khó đổi', meaningEn: 'Priceless golden daughter cherished by all' },
  { name: 'Ngọc Hân', gender: 'girl', element: 'Kim', styleVi: 'Rạng rỡ', styleEn: 'Joyful', meaningVi: 'Viên ngọc mang đến niềm vui hân hoan mỗi ngày', meaningEn: 'Radiant jewel bringing gladness to the home' },
  { name: 'Cát Tường', gender: 'girl', element: 'Kim', styleVi: 'May mắn', styleEn: 'Auspicious', meaningVi: 'Tốt lành, thuận lợi và viên mãn suốt đời', meaningEn: 'Good fortune, harmony, and lasting blessing' },
  { name: 'Khánh Ngọc', gender: 'girl', element: 'Kim', styleVi: 'Cao quý', styleEn: 'Noble', meaningVi: 'Ngọc quý vang tiếng vui, thông tuệ và đoan trang', meaningEn: 'Joyful precious jade of noble grace' },
  { name: 'Tâm Đan', gender: 'girl', element: 'Kim', styleVi: 'Chân thành', styleEn: 'Sincere', meaningVi: 'Tấm lòng son sắt, trong trẻo và giàu tình cảm', meaningEn: 'Pure-hearted, sincere, and warm' },
  { name: 'Tú Anh', gender: 'girl', element: 'Kim', styleVi: 'Thanh tú', styleEn: 'Elegant', meaningVi: 'Xinh đẹp thanh tú, tài năng và khí chất', meaningEn: 'Refined beauty with bright talent' },

  { name: 'Quỳnh Nga', gender: 'girl', element: 'Mộc', styleVi: 'Dịu dàng', styleEn: 'Gentle', meaningVi: 'Đóa hoa quỳnh thơm ngát, thanh cao và mềm mại', meaningEn: 'Fragrant night-blooming flower — pure & soft' },
  { name: 'Khánh Linh', gender: 'girl', element: 'Mộc', styleVi: 'Linh hoạt', styleEn: 'Lively', meaningVi: 'Tiếng chuông khánh vui tươi, thông minh lanh lẹ', meaningEn: 'Joyful chime — bright and quick-witted' },
  { name: 'Phương Thảo', gender: 'girl', element: 'Mộc', styleVi: 'Hiếu thảo', styleEn: 'Filial', meaningVi: 'Cỏ thơm hiền hòa, sức sống bền bỉ và hiếu kính', meaningEn: 'Fragrant grass — gentle, resilient & caring' },
  { name: 'Trúc Quỳnh', gender: 'girl', element: 'Mộc', styleVi: 'Thanh nhã', styleEn: 'Refined', meaningVi: 'Ngay thẳng như trúc, thanh khiết như hoa quỳnh', meaningEn: 'Upright like bamboo and pure as epiphyllum' },
  { name: 'Ngọc Mai', gender: 'girl', element: 'Mộc', styleVi: 'Tươi vui', styleEn: 'Radiant', meaningVi: 'Cành mai vàng rạng rỡ mang xuân ấm áp về nhà', meaningEn: 'Radiant apricot blossom bringing spring warmth' },
  { name: 'Diễm Thảo', gender: 'girl', element: 'Mộc', styleVi: 'Mạnh mẽ', styleEn: 'Resilient', meaningVi: 'Xinh đẹp thanh tao nhưng nội tâm kiên cường', meaningEn: 'Delicate beauty with quiet inner strength' },
  { name: 'Tuệ Lâm', gender: 'girl', element: 'Mộc', styleVi: 'Trí tuệ', styleEn: 'Wise', meaningVi: 'Khu rừng trí tuệ xanh tươi, sâu sắc và bản lĩnh', meaningEn: 'Lush forest of wisdom and poise' },
  { name: 'Lan Chi', gender: 'girl', element: 'Mộc', styleVi: 'Cao quý', styleEn: 'Delicate', meaningVi: 'Cành cỏ lan thanh khiết, mềm mại mà kiên trì', meaningEn: 'Pure orchid branch — gentle and enduring' },
  { name: 'Gia Linh', gender: 'girl', element: 'Mộc', styleVi: 'Lanh lợi', styleEn: 'Spirited', meaningVi: 'Tinh anh, nhanh nhẹn và mang phúc lộc cho gia đình', meaningEn: 'Lively blessing bringing warmth to family' },
  { name: 'Tường Vy', gender: 'girl', element: 'Mộc', styleVi: 'Ngọt ngào', styleEn: 'Charming', meaningVi: 'Đóa hoa tường vy dịu dàng, đáng yêu và giàu lòng nhân ái', meaningEn: 'Sweet crape-myrtle blossom full of kindness' },
  { name: 'Bích Diệp', gender: 'girl', element: 'Mộc', styleVi: 'Tươi mới', styleEn: 'Fresh', meaningVi: 'Chiếc lá ngọc xanh mướt, tràn đầy nhựa sống', meaningEn: 'Jade green leaf brimming with vitality' },
  { name: 'Xuân Nghi', gender: 'girl', element: 'Mộc', styleVi: 'Đoan trang', styleEn: 'Poised', meaningVi: 'Dáng vẻ thanh lịch dịu dàng như tiết xuân ấm áp', meaningEn: 'Graceful bearing like gentle spring' },

  { name: 'Hoài An', gender: 'girl', element: 'Thủy', styleVi: 'An nhiên', styleEn: 'Peaceful', meaningVi: 'Mãi giữ được bình an, thư thái suốt cuộc đời', meaningEn: 'Everlasting peace and calm spirit' },
  { name: 'Thanh Hà', gender: 'girl', element: 'Thủy', styleVi: 'Mềm mại', styleEn: 'Graceful', meaningVi: 'Dòng sông xanh trong êm đềm trôi về biển lớn', meaningEn: 'Clear gentle river flowing calmly' },
  { name: 'Hải An', gender: 'girl', element: 'Thủy', styleVi: 'Khoáng đạt', styleEn: 'Serene', meaningVi: 'Biển lớn bình yên, tâm hồn rộng mở tự do', meaningEn: 'Calm ocean — open and peaceful heart' },
  { name: 'Bích Ngọc', gender: 'girl', element: 'Thủy', styleVi: 'Trong sáng', styleEn: 'Pure', meaningVi: 'Viên ngọc bích xanh mát, dịu mắt quý giá', meaningEn: 'Clear jade stone — cool and precious' },
  { name: 'Lệ Thu', gender: 'girl', element: 'Thủy', styleVi: 'Đằm thắm', styleEn: 'Poetic', meaningVi: 'Nét đẹp mùa thu dịu dàng, sâu lắng', meaningEn: 'Soft, poetic charm of autumn' },
  { name: 'An Nhiên', gender: 'girl', element: 'Thủy', styleVi: 'An nhiên', styleEn: 'Serene', meaningVi: 'Ung dung tự tại, bình yên trước mọi đổi thay', meaningEn: 'Calm, untroubled, and serene through life' },
  { name: 'Hương Giang', gender: 'girl', element: 'Thủy', styleVi: 'Dịu êm', styleEn: 'Poetic', meaningVi: 'Dòng sông thơm êm ả, tâm hồn sâu sắc nữ tính', meaningEn: 'Fragrant river — gentle, deep, and poetic' },
  { name: 'Minh Thư', gender: 'girl', element: 'Thủy', styleVi: 'Tri thức', styleEn: 'Literate', meaningVi: 'Hiểu biết rộng, dịu dàng và tinh tế như trang sách hay', meaningEn: 'Well-read, refined, and bright-minded' },
  { name: 'Phương Linh', gender: 'girl', element: 'Thủy', styleVi: 'Thanh nhã', styleEn: 'Graceful', meaningVi: 'Tỏa hương dịu nhẹ và linh hoạt trong cuộc sống', meaningEn: 'Fragrant, adaptable, and gentle spirit' },
  { name: 'Hạ Băng', gender: 'girl', element: 'Thủy', styleVi: 'Trong trẻo', styleEn: 'Crisp & Pure', meaningVi: 'Sự mát lành thuần khiết giữa ngày hè rực nắng', meaningEn: 'Refreshing crystal clarity in warm summer' },
  { name: 'Uyên Nhi', gender: 'girl', element: 'Thủy', styleVi: 'Nhỏ nhắn', styleEn: 'Sweet', meaningVi: 'Cô bé dịu dàng, uyên bác và dễ mến', meaningEn: 'Sweet, gentle, and thoughtful daughter' },
  { name: 'Vân Khánh', gender: 'girl', element: 'Thủy', styleVi: 'Nhẹ nhàng', styleEn: 'Airy & Joyful', meaningVi: 'Áng mây vui vẻ mang lại điềm lành êm dịu', meaningEn: 'Auspicious gentle cloud bringing cheer' },

  { name: 'Minh Anh', gender: 'girl', element: 'Hỏa', styleVi: 'Thông minh', styleEn: 'Bright', meaningVi: 'Sáng suốt, tinh anh và tràn đầy năng lượng', meaningEn: 'Intelligent, perceptive, and radiant' },
  { name: 'Ngọc Ánh', gender: 'girl', element: 'Hỏa', styleVi: 'Rạng rỡ', styleEn: 'Shining', meaningVi: 'Ánh sáng ngọc ngà ấm áp soi rọi gia đình', meaningEn: 'Warm jewel light brightening every room' },
  { name: 'Quỳnh Anh', gender: 'girl', element: 'Hỏa', styleVi: 'Thông minh', styleEn: 'Clever', meaningVi: 'Vẻ đẹp thanh tao cùng trí tuệ nhạy bén', meaningEn: 'Graceful poise with sharp intellect' },
  { name: 'Diệp Anh', gender: 'girl', element: 'Hỏa', styleVi: 'Năng động', styleEn: 'Vibrant', meaningVi: 'Lá xanh tràn đầy nhựa sống, thông tuệ tài hoa', meaningEn: 'Vibrant green leaf — lively and talented' },
  { name: 'Khả Hân', gender: 'girl', element: 'Hỏa', styleVi: 'Vui vẻ', styleEn: 'Joyful', meaningVi: 'Dễ thương, luôn mang lại niềm vui tiếng cười', meaningEn: 'Charming and full of warm laughter' },
  { name: 'Ánh Dương', gender: 'girl', element: 'Hỏa', styleVi: 'Tỏa sáng', styleEn: 'Sunshine', meaningVi: 'Vầng mặt trời rực rỡ, lạc quan và ấm áp', meaningEn: 'Bright sunshine — optimistic and warm' },
  { name: 'Hồng Nhung', gender: 'girl', element: 'Hỏa', styleVi: 'Kiều diễm', styleEn: 'Velvet Rose', meaningVi: 'Bông hoa hồng nhung kiêu sa mà giàu tình cảm', meaningEn: 'Velvet rose — graceful and affectionate' },
  { name: 'Nhật Lệ', gender: 'girl', element: 'Hỏa', styleVi: 'Rực rỡ', styleEn: 'Luminous', meaningVi: 'Vẻ đẹp rạng ngời ấm áp như ánh ban mai', meaningEn: 'Luminous beauty like morning sunlight' },
  { name: 'Mai Phương', gender: 'girl', element: 'Hỏa', styleVi: 'Nổi bật', styleEn: 'Radiant', meaningVi: 'Đóa mai tỏa hương sắc rạng rỡ bốn phương', meaningEn: 'Blossom spreading warmth and fragrance' },
  { name: 'Yến Nhi', gender: 'girl', element: 'Hỏa', styleVi: 'Nhanh nhẹn', styleEn: 'Lively', meaningVi: 'Chim én nhỏ lanh lợi mang mùa xuân tươi vui', meaningEn: 'Little swallow bringing springtime cheer' },

  { name: 'Minh Khuê', gender: 'girl', element: 'Thổ', styleVi: 'Trí tuệ', styleEn: 'Scholarly', meaningVi: 'Ngôi sao Khuê sáng tượng trưng cho học thức thanh cao', meaningEn: 'Shining star of wisdom and elegance' },
  { name: 'Gia Hân', gender: 'girl', element: 'Thổ', styleVi: 'Hạnh phúc', styleEn: 'Blessed', meaningVi: 'Niềm hân hoan may mắn ngập tràn tổ ấm', meaningEn: 'Joy and blessing filling the family home' },
  { name: 'Diệu Ân', gender: 'girl', element: 'Thổ', styleVi: 'Nhân hậu', styleEn: 'Gracious', meaningVi: 'Ân đức dịu dàng, biết yêu thương sẻ chia', meaningEn: 'Gentle grace and compassionate heart' },
  { name: 'Thảo Vy', gender: 'girl', element: 'Thổ', styleVi: 'Dịu dàng', styleEn: 'Sweet', meaningVi: 'Ngoan hiền, thanh tú và được mọi người yêu quý', meaningEn: 'Sweet, filial, and beloved by everyone' },
  { name: 'Bảo Vy', gender: 'girl', element: 'Thổ', styleVi: 'Quý báu', styleEn: 'Cherished', meaningVi: 'Cuộc sống bình an, vinh hoa và ấm êm', meaningEn: 'Cherished life of warmth and grace' },
  { name: 'Tuệ Nhi', gender: 'girl', element: 'Thổ', styleVi: 'Thông tuệ', styleEn: 'Clever', meaningVi: 'Cô bé lanh lợi, giàu trí tuệ và hiếu thảo', meaningEn: 'Wise, perceptive, and affectionate child' },
  { name: 'Bảo Hân', gender: 'girl', element: 'Thổ', styleVi: 'Niềm vui', styleEn: 'Delight', meaningVi: 'Bảo vật mang nụ cười hạnh phúc đến cho gia đình', meaningEn: 'Precious source of joy for parents' },
  { name: 'Hiền Thục', gender: 'girl', element: 'Thổ', styleVi: 'Hiền hậu', styleEn: 'Virtuous', meaningVi: 'Nết na, nhân hậu và bình dị đáng mến', meaningEn: 'Gentle, virtuous, and heartwarming' },
  { name: 'Châu Anh', gender: 'girl', element: 'Thổ', styleVi: 'Sáng suốt', styleEn: 'Bright Gem', meaningVi: 'Viên ngọc thông minh, kiên định và vững vàng', meaningEn: 'Bright pearl with steady spirit' },
  { name: 'Đan Lê', gender: 'girl', element: 'Thổ', styleVi: 'Dịu êm', styleEn: 'Graceful', meaningVi: 'Vẻ đẹp cổ điển dịu dàng, trầm ổn và sâu sắc', meaningEn: 'Classic calm beauty with quiet depth' },

  // === BÉ TRAI (THEO NGŨ HÀNH & Ý NGHĨA - DATTENCON.NET / AVAKIDS) ===
  { name: 'Nguyên Bảo', gender: 'boy', element: 'Kim', styleVi: 'Phú quý', styleEn: 'Treasured', meaningVi: 'Báu vật nguyên vẹn, vững vàng và phú quý', meaningEn: 'Complete precious treasure of the family' },
  { name: 'Nhật Khôi', gender: 'boy', element: 'Kim', styleVi: 'Tuấn tú', styleEn: 'Distinguished', meaningVi: 'Khôi ngô, thông minh và luôn dẫn đầu rực rỡ', meaningEn: 'Handsome, brilliant, and leading' },
  { name: 'Minh Huy', gender: 'boy', element: 'Kim', styleVi: 'Thông minh', styleEn: 'Brilliant', meaningVi: 'Ánh sáng rực rỡ, chí hướng cao xa', meaningEn: 'Radiant brilliance and high ambition' },
  { name: 'Đức Anh', gender: 'boy', element: 'Kim', styleVi: 'Tài đức', styleEn: 'Noble', meaningVi: 'Có đạo đức vững vàng và tài năng xuất chúng', meaningEn: 'Virtuous character and bright talent' },
  { name: 'Mạnh Khôi', gender: 'boy', element: 'Kim', styleVi: 'Mạnh mẽ', styleEn: 'Strong', meaningVi: 'Khỏe mạnh kiên cường và tuấn tú sáng sủa', meaningEn: 'Strong, resilient, and sharp-minded' },
  { name: 'Khôi Nguyên', gender: 'boy', element: 'Kim', styleVi: 'Đứng đầu', styleEn: 'Distinguished', meaningVi: 'Điềm đạm, vững vàng và đỗ đạt xuất sắc', meaningEn: 'Composed, bright, and top-achieving' },
  { name: 'Bảo Long', gender: 'boy', element: 'Kim', styleVi: 'Uy nghi', styleEn: 'Majestic', meaningVi: 'Rồng quý mạnh mẽ mang khí phách bảo vệ gia đình', meaningEn: 'Precious dragon — noble and protective' },
  { name: 'Quốc Bảo', gender: 'boy', element: 'Kim', styleVi: 'Trân quý', styleEn: 'Rare Gem', meaningVi: 'Báu vật vô giá, chính trực và bản lĩnh', meaningEn: 'Priceless treasure of upright character' },
  { name: 'Minh Quân', gender: 'boy', element: 'Kim', styleVi: 'Lãnh đạo', styleEn: 'Wise Leader', meaningVi: 'Người dẫn dắt sáng suốt, công minh và bản lĩnh', meaningEn: 'Bright, fair, and visionary leader' },
  { name: 'Tuấn Kiệt', gender: 'boy', element: 'Kim', styleVi: 'Tài giỏi', styleEn: 'Talented', meaningVi: 'Tuấn tú xuất chúng, có tài và có chí lớn', meaningEn: 'Handsome, capable, and ambitious' },

  { name: 'Gia Bách', gender: 'boy', element: 'Mộc', styleVi: 'Vững chãi', styleEn: 'Steadfast', meaningVi: 'Hiên ngang vững vàng như cây bách của gia đình', meaningEn: 'Standing tall and resilient like a cypress' },
  { name: 'Nam Phong', gender: 'boy', element: 'Mộc', styleVi: 'Phóng khoáng', styleEn: 'Free-spirited', meaningVi: 'Cơn gió phương Nam mạnh mẽ, tự do và bản lĩnh', meaningEn: 'Strong southern breeze — free and bold' },
  { name: 'Đình Tùng', gender: 'boy', element: 'Mộc', styleVi: 'Kiên cường', styleEn: 'Resilient', meaningVi: 'Cây tùng vững chãi làm chỗ dựa tin cậy cho mọi người', meaningEn: 'Sturdy pine tree — dependable and strong' },
  { name: 'Hải Đăng', gender: 'boy', element: 'Mộc', styleVi: 'Dẫn lối', styleEn: 'Guiding Light', meaningVi: 'Ngọn hải đăng sáng soi đường vượt sóng gió', meaningEn: 'Steadfast lighthouse guiding safely ahead' },
  { name: 'Tùng Lâm', gender: 'boy', element: 'Mộc', styleVi: 'Vững vàng', styleEn: 'Enduring', meaningVi: 'Rừng tùng xanh tốt, bền bỉ và che chở gia đình', meaningEn: 'Evergreen pine grove — strong and protective' },
  { name: 'Bảo Lâm', gender: 'boy', element: 'Mộc', styleVi: 'Khoáng đạt', styleEn: 'Generous', meaningVi: 'Cánh rừng quý giàu sức sống và lòng bao dung', meaningEn: 'Precious forest of strength and warmth' },
  { name: 'Xuân Bách', gender: 'boy', element: 'Mộc', styleVi: 'Tươi trẻ', styleEn: 'Vigorous', meaningVi: 'Tràn đầy sinh lực mùa xuân và kiên định như cây bách', meaningEn: 'Spring vitality paired with cypress strength' },
  { name: 'Phúc Lâm', gender: 'boy', element: 'Mộc', styleVi: 'Phúc đức', styleEn: 'Abundant', meaningVi: 'Rừng phúc lộc sum suê, sống thiện lương và bình an', meaningEn: 'Forest of blessings, kindness, and peace' },
  { name: 'Kiến Văn', gender: 'boy', element: 'Mộc', styleVi: 'Hiểu biết', styleEn: 'Knowledgeable', meaningVi: 'Ham học hỏi, tầm nhìn rộng và lịch lãm', meaningEn: 'Cultured, perceptive, and eager to learn' },
  { name: 'Hoàng Bách', gender: 'boy', element: 'Mộc', styleVi: 'Chính trực', styleEn: 'Noble', meaningVi: 'Uy nghi, ngay thẳng và luôn tiến bước vững chãi', meaningEn: 'Majestic, upright, and steadily progressing' },

  { name: 'Minh Triết', gender: 'boy', element: 'Thủy', styleVi: 'Trí tuệ', styleEn: 'Wise', meaningVi: 'Thông minh sâu sắc, nhìn xa trông rộng', meaningEn: 'Deep wisdom and insightful mind' },
  { name: 'Trường An', gender: 'boy', element: 'Thủy', styleVi: 'An nhiên', styleEn: 'Lasting Peace', meaningVi: 'Cuộc đời dài lâu bình an, không sóng gió', meaningEn: 'Long life of harmony and peace' },
  { name: 'Hạo Nhiên', gender: 'boy', element: 'Thủy', styleVi: 'Ngay thẳng', styleEn: 'Noble & Free', meaningVi: 'Chính trực, khoáng đạt và sống an nhiên tự tại', meaningEn: 'Upright, expansive, and serene spirit' },
  { name: 'Huy Hoàng', gender: 'boy', element: 'Thủy', styleVi: 'Thành đạt', styleEn: 'Glorious', meaningVi: 'Sáng ngời rực rỡ, làm nên sự nghiệp lớn', meaningEn: 'Shining brightly with great achievement' },
  { name: 'Nhật Hải', gender: 'boy', element: 'Thủy', styleVi: 'Rộng mở', styleEn: 'Expansive', meaningVi: 'Bao dung rộng lớn như biển cả, ấm áp như mặt trời', meaningEn: 'Vast as the ocean and warm as the sun' },
  { name: 'Gia Huy', gender: 'boy', element: 'Thủy', styleVi: 'Rạng danh', styleEn: 'Illustrious', meaningVi: 'Làm rạng rỡ gia phong, thông minh và hiếu nghĩa', meaningEn: 'Brightening the family name with wisdom' },
  { name: 'Khải Minh', gender: 'boy', element: 'Thủy', styleVi: 'Sáng suốt', styleEn: 'Enlightened', meaningVi: 'Mở ra trí tuệ tươi sáng, khéo léo và thấu hiểu', meaningEn: 'Clear-minded, perceptive, and kind' },
  { name: 'Minh Trí', gender: 'boy', element: 'Thủy', styleVi: 'Uyên bác', styleEn: 'Intellect', meaningVi: 'Trí tuệ minh mẫn, xử lý mọi việc điềm tĩnh', meaningEn: 'Sharp intellect and calm judgment' },
  { name: 'Hoàng Quân', gender: 'boy', element: 'Thủy', styleVi: 'Chững chạc', styleEn: 'Composed', meaningVi: 'Chính trực, điềm đạm và đáng tin cậy', meaningEn: 'Principled, steady, and dependable' },
  { name: 'Thanh Hải', gender: 'boy', element: 'Thủy', styleVi: 'Bình yên', styleEn: 'Calm Sea', meaningVi: 'Biển xanh phẳng lặng, tâm tính hiền hòa rộng lượng', meaningEn: 'Peaceful blue ocean — calm and generous' },

  { name: 'Nhật Minh', gender: 'boy', element: 'Hỏa', styleVi: 'Tỏa sáng', styleEn: 'Sunlit', meaningVi: 'Ánh mặt trời ấm áp, thông thái và tràn đầy nhiệt huyết', meaningEn: 'Warm sunlit wisdom and bright energy' },
  { name: 'Nhật Quang', gender: 'boy', element: 'Hỏa', styleVi: 'Rạng rỡ', styleEn: 'Radiant', meaningVi: 'Hào quang tươi sáng, mang lại hy vọng và may mắn', meaningEn: 'Bright sunlight bringing hope and joy' },
  { name: 'Thái Sơn', gender: 'boy', element: 'Hỏa', styleVi: 'Vững vàng', styleEn: 'Steadfast', meaningVi: 'Vững chãi như ngọn núi lớn, bản lĩnh trụ cột', meaningEn: 'Steady and majestic like a great mountain' },
  { name: 'Anh Dũng', gender: 'boy', element: 'Hỏa', styleVi: 'Dũng cảm', styleEn: 'Courageous', meaningVi: 'Can đảm, quyết đoán và đầy khí phách nam nhi', meaningEn: 'Brave, decisive, and spirited' },
  { name: 'Đăng Khoa', gender: 'boy', element: 'Hỏa', styleVi: 'Học giỏi', styleEn: 'Scholarly', meaningVi: 'Thi cử đỗ đạt cao, sáng dạ và cầu tiến', meaningEn: 'Academic excellence and bright curiosity' },
  { name: 'Quang Vinh', gender: 'boy', element: 'Hỏa', styleVi: 'Vẻ vang', styleEn: 'Honorable', meaningVi: 'Thành công rực rỡ, mang lại tự hào cho gia đình', meaningEn: 'Glorious achievement and honor' },
  { name: 'Nhật Nam', gender: 'boy', element: 'Hỏa', styleVi: 'Ấm áp', styleEn: 'Warmhearted', meaningVi: 'Ánh nắng phương Nam rạng rỡ, hoạt bát và nhân ái', meaningEn: 'Warm southern sun — lively and kind' },
  { name: 'Đức Minh', gender: 'boy', element: 'Hỏa', styleVi: 'Tài đức', styleEn: 'Virtuous', meaningVi: 'Đức độ sáng ngời kết hợp cùng sự thông tuệ', meaningEn: 'Shining moral character and bright mind' },
  { name: 'Anh Kiệt', gender: 'boy', element: 'Hỏa', styleVi: 'Xuất chúng', styleEn: 'Heroic', meaningVi: 'Tài năng nổi bật, nhiệt huyết và quả cảm', meaningEn: 'Outstanding talent and courageous heart' },
  { name: 'Minh Nhật', gender: 'boy', element: 'Hỏa', styleVi: 'Tươi sáng', styleEn: 'Bright Sun', meaningVi: 'Ánh dương rực sáng xua tan mọi u tối', meaningEn: 'Brilliant daylight bringing warmth and hope' },

  { name: 'Minh Khang', gender: 'boy', element: 'Thổ', styleVi: 'An khang', styleEn: 'Prosperous', meaningVi: 'Sáng suốt, khỏe mạnh, bình an và thịnh vượng', meaningEn: 'Wise, healthy, peaceful, and thriving' },
  { name: 'Gia Bảo', gender: 'boy', element: 'Thổ', styleVi: 'Quý giá', styleEn: 'Treasured', meaningVi: 'Kho báu quý giá nhất của gia đình hai bên', meaningEn: 'Most cherished treasure of the family' },
  { name: 'Thành Trung', gender: 'boy', element: 'Thổ', styleVi: 'Tin cậy', styleEn: 'Trustworthy', meaningVi: 'Trung thực, chín chắn và thành đạt bền vững', meaningEn: 'Honest, mature, and steadily successful' },
  { name: 'Thiên Ân', gender: 'boy', element: 'Thổ', styleVi: 'Phúc đức', styleEn: 'Blessed', meaningVi: 'Món quà ân đức trời ban cho cha mẹ', meaningEn: 'Heavenly grace gifted to parents' },
  { name: 'Gia Hưng', gender: 'boy', element: 'Thổ', styleVi: 'Hưng thịnh', styleEn: 'Prosperous', meaningVi: 'Giúp gia đình ngày càng ấm êm, phát đạt', meaningEn: 'Bringing lasting prosperity to the home' },
  { name: 'Gia Khánh', gender: 'boy', element: 'Thổ', styleVi: 'Hạnh phúc', styleEn: 'Celebrated', meaningVi: 'Niềm vui lớn và điềm lành của cả dòng họ', meaningEn: 'Great joy and blessing of the family' },
  { name: 'Bảo An', gender: 'boy', element: 'Thổ', styleVi: 'Bình an', styleEn: 'Safe & Sound', meaningVi: 'Báu vật bình an, khỏe mạnh suốt một đời', meaningEn: 'Precious child blessed with lifelong safety' },
  { name: 'Trọng Nghĩa', gender: 'boy', element: 'Thổ', styleVi: 'Nghĩa khí', styleEn: 'Loyal', meaningVi: 'Sống có tình có nghĩa, được bạn bè kính trọng', meaningEn: 'Loyal, principled, and deeply respected' },
  { name: 'Trung Kiên', gender: 'boy', element: 'Thổ', styleVi: 'Kiên định', styleEn: 'Steadfast', meaningVi: 'Thẳng thắn, bền chí trước mọi thử thách', meaningEn: 'Steady, resolute, and faithful' },
  { name: 'Phúc An', gender: 'boy', element: 'Thổ', styleVi: 'Viên mãn', styleEn: 'Blessed Peace', meaningVi: 'Cuộc sống đủ đầy phúc đức và an lành', meaningEn: 'Life full of blessings and serenity' },

  // === TÊN Ở NHÀ DỄ THƯƠNG (XU HƯỚNG AVAKIDS / MARRYBABY / CONCUNG) ===
  { name: 'Ken / Bon / Bin', gender: 'nickname', element: 'Chung', styleVi: 'Năng động', styleEn: 'Lively', meaningVi: 'Ngắn gọn hiện đại, gợi sự nhanh nhẹn hoạt bát (Bé trai)', meaningEn: 'Modern, energetic & quick-witted boy nicknames' },
  { name: 'Bắp / Khoai / Gạo', gender: 'nickname', element: 'Chung', styleVi: 'Dễ nuôi', styleEn: 'Hearty', meaningVi: 'Mộc mạc gần gũi, cầu mong con mau ăn chóng lớn', meaningEn: 'Corn / Potato / Rice — hearty & easy-to-raise' },
  { name: 'Tiger / Leo / Chip', gender: 'nickname', element: 'Chung', styleVi: 'Mạnh mẽ', styleEn: 'Bold', meaningVi: 'Lém lỉnh, khỏe khoắn và đầy bản lĩnh', meaningEn: 'Playful, spirited, and energetic' },
  { name: 'Miu / Min / Su / Misa', gender: 'nickname', element: 'Chung', styleVi: 'Đáng yêu', styleEn: 'Cute', meaningVi: 'Tinh tế, ngọt ngào, lanh lợi (Bé gái quốc dân)', meaningEn: 'Sweet, observant, and charming girl nicknames' },
  { name: 'Dâu / Bơ / Cherry', gender: 'nickname', element: 'Chung', styleVi: 'Ngọt ngào', styleEn: 'Sweet', meaningVi: 'Trái cây xinh xắn, đáng yêu như công chúa nhỏ', meaningEn: 'Strawberry / Avocado / Cherry — sweet & adorable' },
  { name: 'Bé Mây / Sữa / Mochi', gender: 'nickname', element: 'Chung', styleVi: 'Êm ái', styleEn: 'Soft', meaningVi: 'Trắng trẻo, nhẹ nhàng, êm ái như đám mây nhỏ', meaningEn: 'Cloud / Milk / Mochi — soft, fair & gentle' },
  { name: 'Sóc / Thỏ / Nhím', gender: 'nickname', element: 'Chung', styleVi: 'Linh hoạt', styleEn: 'Playful', meaningVi: 'Nhanh nhẹn, đáng yêu, tràn đầy năng lượng tuổi thơ', meaningEn: 'Squirrel / Bunny / Hedgehog — agile and cute' },
  { name: 'Cốm / Bánh Mì / Kem', gender: 'nickname', element: 'Chung', styleVi: 'Thân thương', styleEn: 'Cozy', meaningVi: 'Thơm thảo, ngọt lành và gắn với hương vị Việt Nam', meaningEn: 'Young sticky rice / Baguette / Ice cream — cozy & sweet' },
  { name: 'Tôm / Tép / Cá Heo', gender: 'nickname', element: 'Chung', styleVi: 'Khỏe khoắn', styleEn: 'Active', meaningVi: 'Bơi lội tung tăng khỏe mạnh, thông minh lanh lợi', meaningEn: 'Shrimp / Dolphin — energetic and smart' },
  { name: 'Sunny / Moon / Rosie', gender: 'nickname', element: 'Chung', styleVi: 'Hiện đại', styleEn: 'Modern', meaningVi: 'Tươi sáng ấm áp như nắng mai, nhẹ nhàng như trăng', meaningEn: 'Cheerful modern English-inspired pet names' },
  { name: 'Bim / Bông / Bún', gender: 'nickname', element: 'Chung', styleVi: 'Mềm mại', styleEn: 'Fluffy', meaningVi: 'Trắng mịn, dễ gọi, nghe là thấy muốn ôm ấp', meaningEn: 'Soft, cuddly, and easy to pronounce' },
  { name: 'Milo / Coco / Latte', gender: 'nickname', element: 'Chung', styleVi: 'Cá tính', styleEn: 'Trendy', meaningVi: 'Ngọt ngào hiện đại, được nhiều ba mẹ trẻ yêu thích', meaningEn: 'Warm café-inspired trendy baby nicknames' },
  { name: 'Gấu / Voi / Hổ Con', gender: 'nickname', element: 'Chung', styleVi: 'Vững vàng', styleEn: 'Sturdy', meaningVi: 'Mũm mĩm, khỏe mạnh và hay ăn chóng lớn', meaningEn: 'Bear / Elephant / Cub — chubby and healthy' },
  { name: 'Xoài / Na / Mít / Táo', gender: 'nickname', element: 'Chung', styleVi: 'Dân gian', styleEn: 'Fruity', meaningVi: 'Trái cây quen thuộc, mong con khỏe mạnh ít ốm vặt', meaningEn: 'Mango / Custard apple / Apple — wholesome & cheerful' },
];

