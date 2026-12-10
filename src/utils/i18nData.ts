import type { MaternityInsuranceInfo, MaternityVaccineInfo } from '../data/benefitsData';
import type { PrenatalExercise } from '../data/exercisesData';
import type { FoodCategory, NutritionItem } from '../data/handbookData';
import type { HospitalMaternityPackageInfo, HospitalRegion, HospitalTier } from '../data/hospitalPackagesData';
import type { PregnancyStageGuide } from '../data/stageGuidelines';
import type { WeekGuide } from '../data/weeklyGuide';
import type {
  AppLanguage,
  ChecklistItem,
  PrenatalMilestone,
  SupplementItem,
} from '../types/pregnancy';
import type { HealthAlert } from './pregnancyCalc';

const WEEK_EN: Record<number, { fruitName: string; babyHighlight: string; momTip: string }> = {
  1: { fruitName: 'Tiny Seed', babyHighlight: 'Your body is preparing the uterine lining for a new journey.', momTip: 'Take 400 mcg Folic Acid daily and stay relaxed.' },
  2: { fruitName: 'Grain of Sand', babyHighlight: 'Ovulation and conception window begins.', momTip: 'Eat balanced meals and limit alcohol or excessive caffeine.' },
  3: { fruitName: 'Micro Sesame Seed', babyHighlight: 'The blastocyst travels to the uterus and starts implanting.', momTip: 'Rest gently; light implantation spotting can occur.' },
  4: { fruitName: 'Poppy Seed', babyHighlight: 'Amniotic sac and yolk sac start forming to nourish your baby.', momTip: 'You can take a home pregnancy test later this week and schedule your first visit.' },
  5: { fruitName: 'Sesame Seed', babyHighlight: 'Neural tube and primitive heart begin developing.', momTip: 'Eat smaller, frequent meals to ease nausea and fatigue.' },
  6: { fruitName: 'Lentil', babyHighlight: "Baby's tiny heart starts beating at roughly 100–110 bpm.", momTip: 'Stay hydrated and try ginger or plain crackers in the morning if nauseous.' },
  7: { fruitName: 'Blueberry', babyHighlight: 'Arm buds, leg buds, and facial contours become clearer.', momTip: 'Get plenty of sleep and stand up slowly to prevent dizziness.' },
  8: { fruitName: 'Raspberry', babyHighlight: 'Tiny fingers and toes begin forming with early movements.', momTip: 'Wear a soft supportive bra and choose easy-to-digest protein.' },
  9: { fruitName: 'Small Grape', babyHighlight: 'Major organs like liver, kidneys, and brain continue maturing rapidly.', momTip: 'Take your prenatal vitamin consistently and enjoy vitamin C-rich fruits.' },
  10: { fruitName: 'Kumquat', babyHighlight: 'Baby officially graduates from embryo to fetus with tiny nails growing.', momTip: 'Prepare for your Week 11–13 nuchal translucency scan.' },
  11: { fruitName: 'Fig', babyHighlight: 'Baby stretches, hiccups, and kicks gently inside the womb.', momTip: 'Boost leafy fiber and water intake to prevent constipation.' },
  12: { fruitName: 'Lime', babyHighlight: 'Thumb-sucking reflexes appear and basic organ systems are formed.', momTip: 'First-trimester morning sickness usually starts easing around now.' },
  13: { fruitName: 'Peach', babyHighlight: "Baby's unique fingerprints are forming on tiny fingertips.", momTip: 'Entering the end of Trimester 1 — switch to loose, comfy clothing.' },
  14: { fruitName: 'Lemon', babyHighlight: 'Baby makes facial expressions and soft lanugo hair covers skin.', momTip: 'Welcome to Trimester 2! Try gentle 20–30 minute daily walks.' },
  15: { fruitName: 'Apple', babyHighlight: 'Bones grow stronger and baby senses light through closed eyelids.', momTip: 'Maintain Calcium and Vitamin D intake as advised by your doctor.' },
  16: { fruitName: 'Avocado', babyHighlight: "Hearing develops — baby starts hearing mom's heartbeat and voice.", momTip: 'Sleeping on your left side boosts blood flow to the placenta.' },
  17: { fruitName: 'Pear', babyHighlight: 'Subcutaneous fat starts building to help regulate body warmth later.', momTip: 'Moisturize belly and thighs regularly to soothe stretching skin.' },
  18: { fruitName: 'Bell Pepper', babyHighlight: 'Baby yawns, stretches, and many moms feel first gentle flutters.', momTip: 'Book your 4D anomaly ultrasound for Weeks 20–24.' },
  19: { fruitName: 'Mango', babyHighlight: 'Protective white vernix coats baby skin in the amniotic fluid.', momTip: 'Do gentle lower-back and hip stretches if soreness appears.' },
  20: { fruitName: 'Banana', babyHighlight: 'Halfway milestone! Baby swallows amniotic fluid to practice digestion.', momTip: 'Keep Iron intake steady to prevent pregnancy anemia.' },
  21: { fruitName: 'Carrot', babyHighlight: 'Taste buds work — baby notices flavors from what mom eats.', momTip: 'Talk, read stories, or play calm music for baby every evening.' },
  22: { fruitName: 'Small Papaya', babyHighlight: 'Eyebrows, eyelashes, and eyes become clearly defined.', momTip: 'Elevate your legs when resting to reduce ankle swelling.' },
  23: { fruitName: 'Grapefruit', babyHighlight: 'Lung airways and blood vessels branch out to prepare for breathing.', momTip: 'Plan your glucose tolerance test (OGTT) for Weeks 24–28.' },
  24: { fruitName: 'Ear of Corn', babyHighlight: 'Brain development accelerates with clearer sleep-wake cycles.', momTip: 'Eat 5–6 small meals if experiencing heartburn and avoid lying down right after eating.' },
  25: { fruitName: 'Turnip / White Radish', babyHighlight: 'Baby can make fists and respond when you gently rub your belly.', momTip: 'Monitor blood pressure regularly and keep sodium moderate.' },
  26: { fruitName: 'Red Cabbage', babyHighlight: 'Eyelids start opening partially and blinking inside the womb.', momTip: 'Drink plenty during the day and taper right before bed for better sleep.' },
  27: { fruitName: 'Broccoli', babyHighlight: 'Baby may hiccup frequently — felt as rhythmic little belly taps.', momTip: 'Prepare for Trimester 3 and review tetanus/Tdap vaccination timing.' },
  28: { fruitName: 'Eggplant', babyHighlight: 'Vision sharpens and baby experiences REM dream sleep.', momTip: 'Start daily baby kick counting (10 movements within 2 hours).' },
  29: { fruitName: 'Small Pumpkin', babyHighlight: 'Bones absorb large amounts of calcium daily to grow sturdy.', momTip: 'Prioritize Omega-3 foods like cooked salmon, walnuts, and chia seeds.' },
  30: { fruitName: 'Large Cabbage', babyHighlight: 'Amniotic fluid nears peak volume as baby gains weight steadily.', momTip: 'Use good posture and a pregnancy pillow for side sleeping.' },
  31: { fruitName: 'Coconut', babyHighlight: 'All five senses are now actively working and responsive.', momTip: 'For mild Braxton Hicks tightening, rest and drink a glass of water.' },
  32: { fruitName: 'Large Squash', babyHighlight: 'Many babies turn head-down in preparation for delivery.', momTip: 'Start packing your hospital bag early for peace of mind.' },
  33: { fruitName: 'Pineapple', babyHighlight: "Maternal antibodies cross the placenta to boost baby's immunity.", momTip: 'Focus on iron, protein, and zinc to build stamina for delivery.' },
  34: { fruitName: 'Cantaloupe', babyHighlight: 'Lungs and central nervous system mature steadily every day.', momTip: 'Finalize your delivery support plan and organize prenatal records.' },
  35: { fruitName: 'Mini Watermelon', babyHighlight: 'Baby gains ~200–250 g weekly and builds warm baby fat.', momTip: 'Check in every 1–2 weeks and schedule your GBS swab test.' },
  36: { fruitName: 'Romaine Lettuce', babyHighlight: 'Baby drops lower into the pelvis, making breathing slightly easier.', momTip: 'Finish your hospital bag checklist and keep your phone charged.' },
  37: { fruitName: 'Bunch of Grapes', babyHighlight: 'Early term milestone! Organs are ready to adapt outside.', momTip: 'Watch for regular contractions, bloody show, or leaking fluid.' },
  38: { fruitName: 'Winter Melon', babyHighlight: 'Vernix gradually sheds while baby practices breathing and grasping.', momTip: 'Eat light nutritious meals, rest often, and practice slow breathing.' },
  39: { fruitName: 'Small Watermelon', babyHighlight: 'Baby is full-term and ready to meet you anytime!', momTip: 'Use the Contraction Timer tab whenever regular tightening starts.' },
  40: { fruitName: 'Large Watermelon', babyHighlight: 'Due date arrived! Waiting for that very first cry.', momTip: 'Stay calm, trust your body, and follow your OB/GYN visit plan.' },
  41: { fruitName: 'Young Jackfruit', babyHighlight: 'Placenta still nourishes baby; closer hospital monitoring is needed.', momTip: 'Check amniotic fluid and fetal monitoring (CTG) every 2 days as advised.' },
  42: { fruitName: 'Ripe Jackfruit', babyHighlight: 'Your doctor will guide the safest delivery option for mom and baby.', momTip: 'Contact your hospital promptly for close monitoring and safe delivery.' },
};

export function localizeWeeklyGuide(guide: WeekGuide, lang: AppLanguage): WeekGuide {
  if (lang !== 'en') return guide;
  const en = WEEK_EN[guide.week];
  return en ? { ...guide, ...en } : guide;
}

const SYMPTOM_EN: Record<string, string> = {
  'Buồn nôn / nghén': 'Nausea / Morning sickness',
  'Mệt mỏi': 'Fatigue',
  'Đau lưng': 'Backache',
  'Phù chân': 'Swollen ankles/feet',
  'Ợ nóng': 'Heartburn',
  'Chuột rút': 'Leg cramps',
  'Mất ngủ': 'Insomnia',
  'Chóng mặt': 'Dizziness',
  'Đau đầu': 'Headache',
  'Táo bón': 'Constipation',
  'Gò nhẹ Braxton Hicks': 'Mild Braxton Hicks',
};

export function localizeSymptom(symptom: string, lang: AppLanguage): string {
  if (lang !== 'en') return symptom;
  return SYMPTOM_EN[symptom] ?? symptom;
}

const WARNING_EN: Record<string, string> = {
  'Ra máu âm đạo hoặc dịch hồng bất thường': 'Vaginal bleeding or unusual pink discharge',
  'Rỉ ối hoặc vỡ ối (dịch loãng chảy ra liên tục không tự chủ)': 'Leaking or broken amniotic fluid (continuous watery flow)',
  'Đau bụng dữ dội hoặc cơn gò đều đặn tăng dần trước 37 tuần': 'Severe abdominal pain or regular contractions before Week 37',
  'Thai máy giảm hẳn (dưới 10 cử động trong 2 giờ khi đã đếm tập trung)': 'Noticeably reduced fetal movements (< 10 kicks in 2 focused hours)',
  'Đau đầu dữ dội, hoa mắt nhìn mờ, đau vùng thượng vị hoặc phù mặt/tay đột ngột': 'Severe headache, blurred vision, upper-abdominal pain, or sudden face/hand swelling',
  'Sốt cao ≥ 38°C hoặc tiểu buốt, tiểu ra máu': 'High fever ≥ 38°C or painful/bloody urination',
};

export function localizeWarningSign(sign: string, lang: AppLanguage): string {
  if (lang !== 'en') return sign;
  return WARNING_EN[sign] ?? sign;
}

export function localizeBmiCategory(label: string, lang: AppLanguage): string {
  if (lang !== 'en') return label;
  const map: Record<string, string> = {
    'Thiếu cân': 'Underweight',
    'Bình thường': 'Normal',
    'Thừa cân': 'Overweight',
    'Béo phì': 'Obese',
  };
  return map[label] ?? label;
}

export function localizeHealthAlert(alert: HealthAlert, lang: AppLanguage): HealthAlert {
  if (lang !== 'en') return alert;
  if (alert.title.includes('Huyết áp cao')) {
    return {
      ...alert,
      title: 'High Blood Pressure Alert',
      message: alert.message.includes('140/90')
        ? 'Reading exceeds 140/90 mmHg. Rest, re-check after 15 mins, and contact your doctor if headache or blurred vision occurs.'
        : alert.message,
    };
  }
  if (alert.title.includes('Huyết áp hơi thấp')) {
    return {
      ...alert,
      title: 'Slightly Low Blood Pressure',
      message: 'Reading is slightly low (< 90/60 mmHg). Stand up slowly, stay hydrated, and eat light snacks.',
    };
  }
  if (alert.title.includes('Đường huyết lúc đói')) {
    return {
      ...alert,
      title: 'Elevated Fasting Blood Sugar',
      message: 'Fasting target is < 5.1 mmol/L. Monitor closely and consult your obstetrician.',
    };
  }
  if (alert.title.includes('Đường huyết sau ăn')) {
    return {
      ...alert,
      title: 'Elevated Post-Meal Blood Sugar',
      message: '1-hour post-meal target is < 7.8 mmol/L. Split meals into smaller portions and limit fast carbs.',
    };
  }
  return alert;
}

const MILESTONE_EN: Record<string, { title: string; description: string; timingLabel?: string }> = {
  pre1: {
    timingLabel: '1–3 months before conception',
    title: 'Preconception reproductive health check & gynecologic ultrasound',
    description: 'Assess uterus, ovaries, screen infections, and get preconception counseling for both partners.',
  },
  pre2: {
    timingLabel: '1–3 months before conception',
    title: 'Complete blood count, blood type, Rh & Thalassemia screening',
    description: 'Check anemia, Thalassemia carrier status, Hepatitis B, HIV, Syphilis, and Rubella IgG immunity.',
  },
  pre3: {
    timingLabel: 'Complete ≥ 1–3 months before conception',
    title: 'Preconception vaccines (MMR, Varicella, Hepatitis B, Flu)',
    description: 'Live vaccines (MMR, Chickenpox) must be completed at least 1–3 months before getting pregnant.',
  },
  pre4: {
    timingLabel: '1–3 months before conception',
    title: 'Daily Folic Acid 400 mcg (WHO & MoH)',
    description: 'Helps prevent neural tube defects right from the earliest embryonic weeks.',
  },
  m1: {
    title: 'First prenatal visit & gestational sac confirmation',
    description: 'Ultrasound to confirm intrauterine pregnancy, heartbeat, and accurate due date.',
  },
  m2: {
    title: 'Nuchal Translucency & Trimester 1 screening (Double Test / NIPT)',
    description: 'Crucial window to measure NT thickness and screen common chromosomal conditions.',
  },
  m3: {
    title: 'Routine antenatal checkup & urinalysis',
    description: 'Monitor mom weight, blood pressure, protein/glucose in urine, and fetal growth.',
  },
  m4: {
    title: '4D Anatomy & Morphology Ultrasound',
    description: 'Detailed scan of fetal brain, heart, spine, limbs, placenta, and amniotic fluid.',
  },
  m5: {
    title: 'Tetanus vaccination (Dose 1)',
    description: 'Routine tetanus immunization protecting mom and newborn (or Tdap 3-in-1 option).',
  },
  m6: {
    title: 'Oral Glucose Tolerance Test (OGTT)',
    description: 'Three-point fasting blood sugar screening for gestational diabetes.',
  },
  m7: {
    title: 'Tetanus booster (Dose 2) & Flu / Tdap',
    description: 'Scheduled at least 30 days after Dose 1 and before delivery to build antibodies.',
  },
  m8: {
    title: 'Trimester 3 fetal presentation & growth ultrasound',
    description: 'Assess head/breech position, estimated baby weight, and Doppler umbilical blood flow.',
  },
  m9: {
    title: 'Group B Streptococcus (GBS) screening',
    description: 'Routine swab test guiding safe antibiotic prophylaxis during labor if positive.',
  },
  m10: {
    title: 'Weekly antenatal visits & CTG fetal monitoring',
    description: 'Check cervical readiness, amniotic fluid index (AFI), fetal heartbeat, and contractions.',
  },
  post1: {
    timingLabel: '48–72 hours postpartum (hospital)',
    title: 'Newborn heel-prick screening & Hep B + BCG vaccines',
    description: 'Screen G6PD, congenital hypothyroidism, CAH, hearing, and administer initial birth vaccines.',
  },
  post2: {
    timingLabel: 'Week 1 & first month postpartum',
    title: 'Monitor lochia, incision recovery & continue Iron',
    description: 'Keep taking Iron + Folic Acid postpartum, monitor fever or heavy bleeding, and care for breastfeeding.',
  },
  post3: {
    timingLabel: '6 weeks postpartum',
    title: 'Comprehensive 6-week postpartum maternal checkup',
    description: 'Evaluate uterine recovery, incision/perineal healing, blood pressure, and contraception options.',
  },
  post4: {
    timingLabel: '6–12 weeks postpartum',
    title: 'Postpartum blood glucose & CBC follow-up',
    description: 'Recommended follow-up for moms with gestational diabetes or postpartum anemia.',
  },
};

export function localizeMilestone(m: PrenatalMilestone, lang: AppLanguage): PrenatalMilestone {
  if (lang !== 'en') return m;
  const en = MILESTONE_EN[m.id];
  if (!en) return m;
  return {
    ...m,
    title: en.title,
    description: en.description,
    timingLabel: en.timingLabel ?? m.timingLabel,
  };
}

const SUPPLEMENT_EN: Record<string, { name: string; dosage: string; timeOfDay: SupplementItem['timeOfDay'] }> = {
  s1: { name: 'Prenatal Multivitamin (Folic Acid)', dosage: '1 tablet after breakfast', timeOfDay: 'Sáng' },
  s2: { name: 'Organic Iron Supplement', dosage: '1 tablet before lunch or with orange juice', timeOfDay: 'Trưa' },
  s3: { name: 'Calcium + Vitamin D3', dosage: '1 tablet after meal (≥ 2h apart from iron)', timeOfDay: 'Sáng' },
  s4: { name: 'DHA / Omega-3', dosage: '1 softgel after dinner', timeOfDay: 'Tối' },
};

export function localizeSupplement(s: SupplementItem, lang: AppLanguage): SupplementItem {
  if (lang !== 'en') return s;
  const en = SUPPLEMENT_EN[s.id];
  if (!en) return s;
  return { ...s, name: en.name, dosage: en.dosage };
}

const CHECKLIST_EN: Record<string, string> = {
  c1: 'Original & photocopied National ID',
  c2: 'Health Insurance Card / Private Insurance Guarantee',
  c3: 'Complete prenatal booklet, ultrasound & lab results',
  c4: 'Marriage certificate (for birth certificate paperwork)',
  c5: '2–3 loose button-front nursing outfits',
  c6: 'Adult postpartum pads / maternity diapers (1–2 packs)',
  c7: 'Disposable maternity underwear (5–10 pcs)',
  c8: 'Nursing bras & breast pads',
  c9: 'Light socks, slip-on slippers, face towel & toothbrush',
  c10: 'Insulated water bottle & quick energy snacks',
  c11: '4–5 soft cotton newborn side-tie outfits',
  c12: 'Newborn mittens, booties & soft caps (4–5 sets)',
  c13: 'Newborn size NB1 diapers (1 small pack)',
  c14: 'Muslin burp cloths (10 pcs), bath towels (2), swaddle blanket',
  c15: 'Saline eye/nose drops & diaper rash cream',
  c16: 'Phone charger, power bank & small cash',
  c17: 'Light jacket & toiletries for accompanying family member',
};

export function localizeChecklistItem(c: ChecklistItem, lang: AppLanguage): ChecklistItem {
  if (lang !== 'en') return c;
  const en = CHECKLIST_EN[c.id];
  return en ? { ...c, label: en } : c;
}

const FOOD_CAT_EN: Record<FoodCategory, string> = {
  'Món ăn & Thực đơn': 'Meals & Recipes',
  'Hoa quả': 'Fruits',
  'Rau củ': 'Veggies & Tubers',
  'Nấm': 'Mushrooms',
  'Thịt & Cá': 'Meat & Fish',
  'Sữa, Hạt & Đồ uống': 'Dairy, Nuts & Drinks',
};

export function localizeFoodCategory(cat: FoodCategory, lang: AppLanguage): string {
  if (lang !== 'en') return cat;
  return FOOD_CAT_EN[cat] ?? cat;
}

const FOOD_EN: Record<string, { name: string; nutrients: string[]; summary: string; detail: string }> = {
  'f-avocado': { name: 'Avocado', nutrients: ['Folate', 'Omega-9', 'Potassium'], summary: 'Rich in healthy fats and Folate for fetal brain', detail: 'Supports neural development and helps ease night leg cramps.' },
  'f-citrus': { name: 'Orange, Tangerine & Pomelo', nutrients: ['Vitamin C', 'Water', 'Fiber'], summary: 'Boosts iron absorption and immunity', detail: 'Enjoy after meals for vitamin C; limit very sour citrus on an empty stomach.' },
  'f-banana': { name: 'Ripe Banana', nutrients: ['Potassium', 'Vitamin B6', 'Energy'], summary: 'Reduces morning nausea and leg cramps', detail: 'Great gentle snack for morning sickness and quick energy.' },
  'f-apple': { name: 'Apple, Pear & Kiwi', nutrients: ['Pectin Fiber', 'Vitamin C', 'Vitamin K'], summary: 'Gentle on stomach and prevents constipation', detail: 'Kiwi provides both fiber and folate; wash skins thoroughly.' },
  'f-berries': { name: 'Blueberries, Strawberries & Pomegranate', nutrients: ['Antioxidants', 'Vitamin C', 'Folate'], summary: 'Protects cells and supports blood flow', detail: 'Low glycemic fruits rich in antioxidants.' },
  'f-papaya-ripe': { name: 'Ripe Papaya', nutrients: ['Beta-carotene', 'Vitamin C', 'Fiber'], summary: 'Safe when fully ripe and sweet — aids digestion', detail: 'Strictly avoid green unripe papaya (latex); ripe orange papaya is safe in moderation.' },
  'f-dragonfruit': { name: 'Dragon Fruit (White & Red)', nutrients: ['Prebiotic Fiber', 'Vitamin C', 'Magnesium'], summary: 'Cooling, hydrating, and relieves pregnancy constipation', detail: 'Lightly sweet and high in soluble fiber with gentle iron support.' },
  'f-guava': { name: 'Ripe Guava (deseeded)', nutrients: ['Vitamin C', 'Fiber', 'Folate'], summary: 'Very rich in Vitamin C; moderate natural sugar', detail: 'Remove hard seeds to avoid constipation and chew well.' },
  'f-watermelon': { name: 'Watermelon & Cantaloupe', nutrients: ['Lycopene', 'Hydration', 'Potassium'], summary: 'Hydrates well and eases summer swelling', detail: 'Eat moderate portions if managing gestational diabetes.' },
  'f-custard-apple': { name: 'Sugar Apple & Soursop', nutrients: ['Vitamin B6', 'Vitamin C', 'Magnesium'], summary: 'Helps calm nausea and replenish energy', detail: 'Enjoy 1 fruit/day when fresh and ripe; spit out seeds.' },
  'f-sapodilla-starapple': { name: 'Star Apple & Sapodilla', nutrients: ['Calcium', 'Iron', 'Vitamin C'], summary: 'Nourishing and soothing on the digestive tract', detail: 'Naturally sweet — limit portions if watching blood sugar.' },
  'f-mangosteen-rambutan': { name: 'Mangosteen & Rambutan', nutrients: ['Folate', 'Vitamin C', 'Manganese'], summary: 'Great antioxidants in moderate portions (3–5 fruits)', detail: 'Choose fresh fruits and avoid overeating overly sweet varieties.' },
  'f-java-apple': { name: 'Rose Apple, Plum & Sweet Starfruit', nutrients: ['Hydration', 'Vitamin C', 'Fiber'], summary: 'Crisp, hydrating low-calorie snacks', detail: 'Rinse thoroughly or peel skin; avoid sour unripe fruit on empty stomach.' },
  'f-coconut-water': { name: 'Fresh Coconut Water (Trimester 2+)', nutrients: ['Electrolytes', 'Potassium', 'Hydration'], summary: 'Replenishes natural electrolytes safely from mid-pregnancy', detail: 'Drink ~200–300 ml during daytime; avoid if gestational diabetes is present.' },
  'f-sour-snacks': { name: 'Green Mango, Ambarella & Tamarind', nutrients: ['Vitamin C', 'Acid'], summary: 'Avoid excessive salt/chili dip or eating on an empty stomach', detail: 'Excess sour snacks and chili salt can worsen heartburn and water retention.' },
  'f-jackfruit-dried': { name: 'Ripe Jackfruit & Candied Dried Fruits', nutrients: ['High Sugar', 'Fiber'], summary: 'Consume sparingly to avoid blood sugar spikes', detail: 'Candied fruits carry concentrated sugars that risk rapid glucose rise.' },
  'f-sweet-fruits': { name: 'Longan, Lychee, Durian & Overripe Mango', nutrients: ['High GI Sugar', 'Calories'], summary: 'Eat only small portions to prevent GDM & overheating', detail: 'Limit to 4–5 lychees/longans or 1 small durian segment per serving.' },
  'f-pineapple': { name: 'Pineapple & Green Unripe Papaya', nutrients: ['Bromelain', 'Papain'], summary: 'Avoid green papaya; skip heavy pineapple in Trimester 1', detail: 'Unripe green papaya contains latex/papain that may stimulate uterine contractions.' },
  'm-shiitake': { name: 'Shiitake & White Button Mushrooms', nutrients: ['B Vitamins', 'Vitamin D', 'Selenium'], summary: 'Nutritious low-calorie protein & immunity boost', detail: 'Always buy clean packaged mushrooms and cook thoroughly.' },
  'm-king-oyster': { name: 'King Oyster & Oyster Mushrooms', nutrients: ['Plant Protein', 'Potassium', 'Fiber'], summary: 'Ideal for soups, hotpots, and balanced veggie dishes', detail: 'Wash well and simmer until cooked through.' },
  'm-straw': { name: 'Straw Mushrooms & Enoki Mushrooms', nutrients: ['Zinc', 'Iron', 'B Vitamins'], summary: 'Ensure enoki & straw mushrooms are thoroughly boiled', detail: 'Only eat fresh, well-cooked mushrooms; avoid raw/undercooked hotpot dipping.' },
  'm-woodear': { name: 'Wood Ear (Black Fungus)', nutrients: ['Iron', 'Calcium', 'Soluble Fiber'], summary: 'Eat cooked wood ear in small moderate amounts', detail: 'Rinse well after short warm soak and cook completely.' },
  'm-wild': { name: 'Wild Foraged or Raw Mushrooms', nutrients: ['Mycotoxin Risk'], summary: 'Strictly avoid unknown wild mushrooms or raw mushrooms', detail: 'Wild fungi carry life-threatening toxin risks.' },
  'v-spinach': { name: 'Spinach & Broccoli', nutrients: ['Natural Folate', 'Iron', 'Calcium', 'Vitamin K'], summary: 'Top pregnancy greens supporting neural tube development', detail: 'Lightly steam or stir-fry to preserve Folate and improve digestion.' },
  'v-asparagus': { name: 'Asparagus, Bok Choy & Sweet Choy', nutrients: ['Folate', 'Vitamin C', 'Vitamin E'], summary: 'Rich in natural Folate and gentle fiber', detail: 'Cook properly for easy nutrient absorption.' },
  'v-amaranth': { name: 'Amaranth, Malabar Spinach & Jute Mallow', nutrients: ['Iron', 'Calcium', 'Soluble Mucilage'], summary: 'Classic Vietnamese greens preventing pregnancy constipation', detail: 'Cook into warm soups; pair with Vitamin C for better iron uptake.' },
  'v-morning-glory-sweetpotato-leaf': { name: 'Water Spinach & Sweet Potato Leaves', nutrients: ['Fiber', 'Iron', 'Vitamin A', 'Vitamin C'], summary: 'Everyday soothing greens — always wash well & cook through', detail: 'Soak cleanly and cook thoroughly to eliminate waterborne parasites.' },
  'v-chrysanthemum-mustard': { name: 'Garland Chrysanthemum, Mustard Greens & Napa', nutrients: ['Chlorophyll', 'Calcium', 'Folate'], summary: 'Warm soups nourish digestion and add potassium', detail: 'Great in ginger or lean minced pork soup.' },
  'v-gourd-chayote': { name: 'Bottle Gourd, Winter Melon, Luffa & Chayote', nutrients: ['Water', 'Potassium', 'Soluble Fiber'], summary: 'Cooling, easy to digest, helps reduce edema', detail: 'Safe daily options for soothing family soups.' },
  'v-okra-beans': { name: 'Okra, Green Beans & Yardlong Beans', nutrients: ['Folate', 'Mucilage Fiber', 'Vitamin K'], summary: 'Supports glucose control and bowel regularity', detail: 'Okra helps stabilize blood sugar and provides plant folate.' },
  'v-pumpkin-carrot': { name: 'Pumpkin, Carrot & Sweet Potato', nutrients: ['Beta-carotene', 'Vitamin B6', 'Fiber'], summary: 'Supports fetal eye growth and steady energy', detail: 'Plant beta-carotene is completely safe with no Vitamin A toxicity risk.' },
  'v-radish-kohlrabi': { name: 'White Radish, Kohlrabi & Cabbage', nutrients: ['Vitamin C', 'Potassium', 'Fiber'], summary: 'Naturally sweet soup base supporting immunity', detail: 'Cook thoroughly; avoid raw slaws or quick-pickled cabbage.' },
  'v-taro-corn': { name: 'Taro, Yam, Sweet Corn & Well-Cooked Potato', nutrients: ['Slow Carbs', 'Vitamin B6', 'Magnesium'], summary: 'Sustained energy that helps ease cramps', detail: 'Peel away any green potato parts thoroughly before boiling.' },
  'v-tomato-beetroot': { name: 'Tomato, Beetroot & Bell Pepper', nutrients: ['Lycopene', 'Vitamin C', 'Folate', 'Iron'], summary: 'Enhances iron uptake and healthy blood circulation', detail: 'Cook tomatoes or bell peppers with lean beef to boost iron absorption.' },
  'v-lotus-seed-root': { name: 'Fresh Lotus Seeds & Cooked Lotus Root', nutrients: ['Magnesium', 'B Vitamins', 'Plant Protein'], summary: 'Gentle calming foods helping moms sleep better', detail: 'Cook thoroughly; avoid raw street lotus stem salads.' },
  'v-banana-blossom-herbs': { name: 'Cooked Banana Blossom, Telosma & Water Mimosa', nutrients: ['Fiber', 'Iron', 'Calcium', 'Zinc'], summary: 'Nutritious traditional veggies when thoroughly cooked', detail: 'Clean carefully and boil thoroughly — never eat raw.' },
  'v-ginger-garlic': { name: 'Fresh Ginger, Onion, Garlic & Culinary Turmeric', nutrients: ['Gingerol', 'Allicin', 'Antioxidants'], summary: 'Ginger eases morning sickness; garlic boosts immunity', detail: 'Safe at normal cooking levels or mild ginger tea; skip high-dose herbal pills.' },
  'v-bamboo-pickles': { name: 'Bamboo Shoots & Pickled Vegetables', nutrients: ['High Sodium'], summary: 'Boil bamboo shoots repeatedly; limit salty pickles', detail: 'Excess salt in pickles worsens swelling and blood pressure.' },
  'v-raungot-bitter': { name: 'Raw Sauropus, Vietnamese Coriander, Bitter Melon & Mugwort', nutrients: ['Alkaloids'], summary: 'Avoid large amounts especially during Trimester 1', detail: 'Concentrated raw Sauropus juice or heavy mugwort may trigger mild cramping early on.' },
  'v-sprouted-potato': { name: 'Green/Sprouted Potatoes & Undercooked Cassava', nutrients: ['Solanine Toxin'], summary: 'Discard any green or sprouted potatoes completely', detail: 'Solanine toxins are not destroyed by cooking.' },
  'v-raw-sprouts': { name: 'Raw Restaurant Herbs & Raw Bean Sprouts', nutrients: ['E.coli / Toxoplasma Risk'], summary: 'Pathogens easily cling to raw herbs and moist sprouts', detail: 'Choose cooked vegetables or thoroughly washed home greens.' },
  'mp-salmon': { name: 'Cooked Salmon, Carp, Herring & Small Mackerel', nutrients: ['DHA / EPA', 'Protein', 'Vitamin D'], summary: 'Gold-standard DHA source for baby brain & eye development', detail: 'Eat 2–3 low-mercury fish servings/week (~200–300 g), always fully cooked.' },
  'mp-shrimp': { name: 'Cooked Shrimp, Crab, Clams & Squid', nutrients: ['Calcium', 'Zinc', 'Iodine', 'Protein'], summary: 'Low-mercury marine calcium & trace minerals', detail: 'Ensure seafood is fresh and cooked until completely opaque.' },
  'mp-beef-pork': { name: 'Lean Beef, Pork & Skinless Chicken Breast', nutrients: ['Heme Iron', 'Protein', 'Zinc', 'Vitamin B12'], summary: 'Highly bioavailable heme iron preventing anemia', detail: 'Cook all meat thoroughly (no pink centers) and pair with greens.' },
  'mp-egg': { name: 'Fully Cooked Chicken & Duck Eggs', nutrients: ['Choline', 'Protein', 'Vitamin D'], summary: 'Choline supports fetal memory and neural tube', detail: 'Cook both whites and yolks until firm; avoid runny yolks or raw-egg mayo.' },
  'mp-liver': { name: 'Animal Liver & Pâté', nutrients: ['High Retinol (Vit A)', 'Iron'], summary: 'Limit to rare small servings, especially in Trimester 1', detail: 'Excess animal retinol can affect early embryonic development.' },
  'mp-mercury-fish': { name: 'Bigeye Tuna, Swordfish, Shark & King Mackerel', nutrients: ['High Mercury'], summary: 'Strictly avoid large predatory high-mercury fish', detail: 'Methylmercury crosses the placenta and can affect fetal neurodevelopment.' },
  'mp-raw-meat': { name: 'Sashimi, Sushi, Raw Oysters, Rare Meat & Blood Pudding', nutrients: ['Listeria / Salmonella'], summary: 'High infection risk potentially causing miscarriage/preterm birth', detail: 'Cook all meat, poultry, eggs, and seafood to steaming hot.' },
  'sd-dairy-nuts': { name: 'Pasteurized Milk, Yogurt, Walnuts, Almonds & Chia', nutrients: ['Calcium', 'Probiotics', 'Plant Omega-3'], summary: 'Daily calcium, gut probiotics, and healthy fats', detail: 'Choose unsweetened/low-sugar milk if watching glucose.' },
  'sd-caffeine': { name: 'Coffee, Strong Tea, Milk Tea & Energy Drinks', nutrients: ['Caffeine / Sugar'], summary: 'Keep total caffeine < 200 mg/day (~1 small mild coffee)', detail: 'Avoid drinking near iron supplements as tannins reduce iron absorption.' },
  'sd-unpasteurized': { name: 'Unpasteurized Raw Milk & Mold-Ripened Soft Cheeses', nutrients: ['Listeria Risk'], summary: 'Only choose clearly labeled "Pasteurized" dairy', detail: 'Listeria grows even at refrigerator temperatures in unpasteurized dairy.' },
  'sd-alcohol': { name: 'Alcohol, Beer, Wine & Tobacco', nutrients: ['Alcohol / Nicotine'], summary: 'Zero safe amount during pregnancy', detail: 'WHO and Vietnam MoH advise complete abstinence throughout pregnancy.' },
  'sd-soy-nut-milk': { name: 'Cooked Walnut, Almond & Soy Milk', nutrients: ['Plant Protein', 'Omega-3 ALA', 'Vitamin E', 'Folate'], summary: 'Gentle plant protein and healthy fats without lactose discomfort', detail: 'Choose unsweetened/low-sugar home-cooked or pasteurized plant milks.' },
  'f-passionfruit-acerola': { name: 'Passionfruit, Acerola & Ripe Mulberries', nutrients: ['Vitamin C', 'Beta-carotene', 'Antioxidants'], summary: 'Boosts immunity, eases food aversion, and aids iron uptake', detail: 'Enjoy diluted low-sugar passionfruit juice 1 hour after meals, not on an empty stomach.' },
  'v-seaweed': { name: 'Cooked Seaweed & Kelp Soup (in moderation)', nutrients: ['Natural Iodine', 'Calcium', 'Iron', 'Fiber'], summary: 'Supports maternal thyroid and fetal brain growth', detail: 'Enjoy 1–2 bowls/week; avoid excessive daily kelp to prevent excess iodine.' },
  'm-cordyceps-herbal': { name: 'Concentrated Cordyceps & Reishi Supplements', nutrients: ['High Bioactive Compounds'], summary: 'Avoid concentrated herbal extracts without OB/GYN approval', detail: 'Safety data is limited for concentrated doses during pregnancy — prefer culinary mushrooms.' },
  'mp-pigeon-stew': { name: 'Slow-Simmered Pigeon & Lotus Seed Soup', nutrients: ['Digestible Protein', 'Iron', 'Zinc', 'Vitamin B12'], summary: 'Gentle nourishing meal for poor appetite or recovery', detail: 'Simmer thoroughly with lotus seeds and carrots; skip heavy mugwort in Trimester 1.' },
  'dish-salmon-soup': { name: 'Mild Salmon, Tomato & Dill Soup', nutrients: ['DHA / EPA', 'Vitamin D', 'Lycopene', 'Vitamin C'], summary: 'Refreshing DHA-rich dish for fetal brain and vision', detail: 'Cook salmon completely through in tomato dill broth; enjoy 1–2 servings weekly.' },
  'dish-carp-porridge': { name: 'Common Carp, Mung Bean & Perilla Congee', nutrients: ['Protein', 'Omega-3', 'B Vitamins', 'Fiber'], summary: 'Soothing traditional Vietnamese porridge easing nausea', detail: 'Debone carp carefully and simmer rice + mung beans until creamy; serve warm.' },
  'dish-beef-broccoli': { name: 'Stir-Fried Lean Beef with Broccoli or Spinach', nutrients: ['Heme Iron', 'Folate', 'Vitamin C', 'Zinc'], summary: 'Iron + Vitamin C pairing maximizes absorption to prevent anemia', detail: 'Cook beef strips thoroughly (no pink center) alongside crisp steamed greens.' },
  'dish-crab-jute-soup': { name: 'Field Crab Soup with Jute Mallow, Malabar & Luffa', nutrients: ['Natural Calcium', 'Soluble Fiber', 'Potassium'], summary: 'Natural calcium to prevent cramps and soothe constipation', detail: 'Use fresh well-boiled crab broth with tender leafy greens for cooling hydration.' },
  'dish-pork-lotus-soup': { name: 'Pork Rib, Fresh Lotus Seed & Carrot Soup', nutrients: ['Magnesium', 'Beta-carotene', 'Protein', 'Vitamin B6'], summary: 'Calming warm broth promoting better pregnancy sleep', detail: 'Blanch ribs cleanly, simmer with lotus seeds and carrots using light sodium.' },
  'dish-chicken-mushroom-soup': { name: 'Shredded Chicken, Shiitake, Sweet Corn & Egg Soup', nutrients: ['Choline', 'Zinc', 'B Vitamins', 'Lean Protein'], summary: 'Easy to digest when nauseous; rich in Choline & Zinc', detail: 'Use lean chicken breast, thoroughly cooked shiitake, and fully set egg ribbons.' },
  'dish-shrimp-pumpkin-soup': { name: 'Sweet Pumpkin & Minced Shrimp Soup', nutrients: ['Beta-carotene', 'Calcium', 'Zinc', 'Fiber'], summary: 'Naturally sweet soup nourishing fetal eyes and bones', detail: 'Sauté deveined minced shrimp thoroughly before simmering with tender pumpkin.' },
  'dish-oatmeal-chia-berries': { name: 'Pasteurized Milk Oats with Chia, Walnuts & Berries', nutrients: ['Beta-glucan', 'Omega-3 ALA', 'Calcium', 'Folate'], summary: 'Balanced breakfast supporting steady glucose and digestion', detail: 'Cook oats in unsweetened pasteurized milk; top with 1 tbsp chia and walnuts.' },
  'dish-avocado-egg-toast': { name: 'Whole-Grain Toast with Mashed Avocado & Well-Done Egg', nutrients: ['Folate', 'Choline', 'Slow Carbs', 'Healthy Fats'], summary: 'Great slow-carb meal keeping post-meal glucose steady', detail: 'Cook egg yolk and white completely firm on whole-wheat toast.' },
  'dish-blackbean-lotus': { name: 'Low-Sugar Black Bean & Lotus Seed Dessert / Roasted Tea', nutrients: ['Folate', 'Plant Iron', 'Antioxidants', 'Potassium'], summary: 'Cooling snack supporting Folate intake and mild swelling relief', detail: 'Simmer until soft with minimal sugar (omit sugar if monitoring blood glucose).' },
  'dish-black-chicken-stew': { name: 'Simmered Black Silkie Chicken with Lotus & Red Dates (T2+)', nutrients: ['Iron', 'Amino Acids', 'Zinc'], summary: 'Restorative meal for moms needing gentle strength support', detail: 'Enjoy once weekly from Trimester 2 onward without unfamiliar strong herbs.' },
  'dish-steamed-bass-ginger': { name: 'Steamed Sea Bass or Red Tilapia with Ginger & Scallion', nutrients: ['DHA', 'Lean Protein', 'Iodine', 'Selenium'], summary: 'Light oil-free dish easing evening heartburn and reflux', detail: 'Steam completely through to the bone; serve with steamed veggies or brown rice.' },
  'dish-tofu-tomato-pork': { name: 'Silken Tofu with Minced Lean Pork & Tomato Sauce', nutrients: ['Plant Calcium', 'Lycopene', 'Protein', 'Iron'], summary: 'Soft, comforting dish combining animal and plant protein', detail: 'Use clean fresh tofu simmered thoroughly in cooked fresh tomato sauce.' },
  'dish-sweet-potato-yogurt': { name: 'Steamed Sweet Potato with Plain Yogurt & Almonds', nutrients: ['Fiber', 'Probiotics', 'Calcium', 'Beta-carotene'], summary: 'Ideal afternoon snack preventing constipation and heartburn', detail: 'Pair 1 medium steamed sweet potato with plain pasteurized yogurt.' },
  'dish-ginger-cracker-snack': { name: 'Plain Crackers / Light Toast & Warm Mild Ginger Honey Tea', nutrients: ['Gingerol', 'Vitamin B6', 'Gentle Carbs'], summary: 'First-trimester bedside remedy calming morning nausea', detail: 'Eat 2–3 plain crackers before standing up, followed by warm mild ginger water.' },
  'dish-eel-turmeric-porridge': { name: 'Thoroughly Cooked Freshwater Eel & Turmeric Congee', nutrients: ['Iron', 'Protein', 'Provitamin A', 'Zinc'], summary: 'Rich in protein and iron to ease pregnancy fatigue', detail: 'Clean fresh eel carefully and pressure-cook/simmer until completely done.' },
  'dish-clams-pineapple-soup': { name: 'Cooked Clam, Tomato, Ripe Pineapple & Dill Soup', nutrients: ['Vitamin B12', 'Zinc', 'Iron', 'Iodine'], summary: 'Savory zinc- and B12-rich broth ideal in T2–T3', detail: 'Soak clams clean, boil until all shells open fully, and cook with ripe sweet pineapple.' },
  'dish-fried-fastfood': { name: 'Deep-Fried Fast Food, Instant Noodles, Sausages & Sugary Milk Tea', nutrients: ['Saturated Fat', 'High Sodium', 'Refined Sugar'], summary: 'Increases heartburn, water retention, excess weight, and GDM risk', detail: 'Limit strongly; opt for air-fried homemade fresh meats instead.' },
  'dish-raw-fermented-dishes': { name: 'Raw Shrimp Paste Vermicelli, Rare Lime-Cured Salad, Blood Pudding & Raw Nem', nutrients: ['Listeria / Salmonella / Parasites'], summary: 'Strictly avoid raw fermented or unheated cold dishes', detail: 'High risk of foodborne infection and parasites harmful to pregnancy.' },
};

export function localizeNutritionItem(item: NutritionItem, lang: AppLanguage): NutritionItem {
  if (lang !== 'en') return item;
  const en = FOOD_EN[item.id];
  return en
    ? {
        ...item,
        category: localizeFoodCategory(item.category, lang) as FoodCategory,
        name: en.name,
        nutrients: en.nutrients,
        summary: en.summary,
        detail: en.detail,
      }
    : {
        ...item,
        category: localizeFoodCategory(item.category, lang) as FoodCategory,
      };
}

const STAGE_EN: Record<string, Omit<PregnancyStageGuide, 'id' | 'weekFrom' | 'weekTo' | 'trimester'>> = {
  'stage-1': {
    title: 'Trimester 1: Embryonic Formation',
    energyExtra: 'Minimal extra needed (~maintain baseline intake)',
    calciumDaily: '~800 mg/day (primarily from food)',
    ironFolic: '400 mcg Folic Acid + 30–60 mg Elemental Iron/day',
    whoContacts: 'WHO Contact 1 (< 12 weeks): Confirm intrauterine pregnancy, dating scan, and full baseline labs.',
    mohFocus: [
      'Schedule first scan after missed period to confirm fetal heartbeat and due date.',
      'Complete NT Ultrasound & Double Test / NIPT screening at 11w0d – 13w6d.',
      'Take 400 mcg Folic Acid daily to reduce neural tube defects.',
    ],
    healthChecks: [
      'CBC (anemia screen), blood group, Rh factor, fasting glucose, urinalysis.',
      'Routine HIV, Hepatitis B (HBsAg), and Syphilis screening.',
      'Baseline weight and blood pressure monitoring.',
    ],
    warningSigns: [
      'Any vaginal bleeding or persistent dark brown spotting.',
      'Sharp one-sided or severe lower abdominal cramping.',
      'Persistent severe vomiting, rapid weight loss, or fever ≥ 38°C.',
    ],
    sourceNote: 'WHO ANC Guidelines (2016) & Vietnam National Reproductive Care Guidelines',
  },
  'stage-2': {
    title: 'Early Trimester 2: Organ Growth & Structure',
    energyExtra: '+250 kcal/day (~2,200 kcal total/day)',
    calciumDaily: '1,000 – 1,200 mg/day (1.5–2.0 g if pre-eclampsia risk from 20w)',
    ironFolic: '30–60 mg Elemental Iron + 400 mcg Folic Acid/day',
    whoContacts: 'WHO Contact 2 (Week 20): Anomaly ultrasound before Week 24 to examine fetal anatomy.',
    mohFocus: [
      'Measure weight, blood pressure, and urine protein at every checkup.',
      'Take Calcium + Vitamin D3 at least 2 hours apart from Iron supplements.',
      'Begin Tetanus vaccination (VAT Dose 1) from Week 20 if first pregnancy.',
    ],
    healthChecks: [
      'Fundal height measurement and fetal heart rate check.',
      'Prepare for 4D Morphology Ultrasound (starting Week 20).',
      'Healthy average weight gain ~0.35–0.5 kg/week for normal BMI.',
    ],
    warningSigns: [
      'Blood pressure ≥ 140/90 mmHg or persistent headaches.',
      'Abnormal vaginal fluid leakage or persistent lower pelvic pain.',
      'Painful urination or fever (UTI warning).',
    ],
    sourceNote: 'WHO ANC Model (8 Contacts) & Vietnam Ministry of Health',
  },
  'stage-3': {
    title: 'Late Trimester 2: Glucose & Fetal Screening',
    energyExtra: '+250 kcal/day',
    calciumDaily: '1,000 – 1,200 mg/day (split ≤ 500 mg per dose)',
    ironFolic: '30–60 mg Elemental Iron/day (pair with Vitamin C)',
    whoContacts: 'WHO Contact 3 (Week 26): Track fetal growth, BP, and gestational diabetes screening.',
    mohFocus: [
      'Finish detailed 4D Morphology Ultrasound (20–24 weeks).',
      'Complete 75 g OGTT glucose tolerance test at 24–28 weeks.',
      'Receive Tetanus Dose 2 (≥ 30 days after Dose 1) or Tdap booster.',
    ],
    healthChecks: [
      'OGTT thresholds: Fasting < 5.1, 1h < 10.0, 2h < 8.5 mmol/L.',
      'Recheck Hemoglobin (Hb) for physiologic second-trimester anemia.',
      'Notice distinct daily baby movements (quickening).',
    ],
    warningSigns: [
      'Sudden facial/hand swelling with rapid weight gain (> 1 kg/week).',
      'Blurred vision, flashing spots, or upper abdominal pain.',
      'Regular uterine contractions occurring before Week 28.',
    ],
    sourceNote: 'WHO Hyperglycaemia in Pregnancy Guidelines & Vietnam MoH',
  },
  'stage-4': {
    title: 'Early Trimester 3: Rapid Fetal Weight Gain',
    energyExtra: '+450 kcal/day (~2,400 kcal total/day)',
    calciumDaily: '1,200 – 1,500 mg/day (~80% of fetal bone calcium accrues in T3)',
    ironFolic: 'Maintain 30–60 mg Iron/day to prevent pre-birth anemia',
    whoContacts: 'WHO Contacts 4 (30w) & 5 (34w): Visits every 2–4 weeks checking fetal position & Doppler.',
    mohFocus: [
      'Daily Kick Counting: aim for ≥ 10 movements within up to 2 hours.',
      'Growth & position scan (32–34w) checking AFI and placenta location.',
      'Group B Strep (GBS) swab scheduled at 35–37 weeks.',
    ],
    healthChecks: [
      'Close blood pressure checks at each visit for late pre-eclampsia.',
      'Check Hb and ferritin if feeling dizzy or short of breath.',
      'Rest on your left side and elevate feet to ease mild swelling.',
    ],
    warningSigns: [
      'Marked drop in fetal kicks (< 10 movements in 2 focused hours).',
      'Watery amniotic leak or abnormal vaginal bleeding.',
      'Rhythmic cramping or lower-back pain radiating forward (preterm labor risk).',
    ],
    sourceNote: 'WHO ANC Contacts (30w, 34w) & Vietnam Ministry of Health',
  },
  'stage-5': {
    title: 'Near Term: Safe Labor Preparation',
    energyExtra: '+450 kcal/day (light, frequent digestible meals)',
    calciumDaily: '1,200 – 1,500 mg/day (continue through breastfeeding)',
    ironFolic: 'Continue Iron + Folic Acid at least 1–3 months postpartum',
    whoContacts: 'WHO Contacts 6 (36w), 7 (38w), 8 (40w) & hospital assessment if past 41w.',
    mohFocus: [
      'Weekly checkups from 36 weeks with CTG fetal heartbeat monitoring & AFI checks.',
      'Evaluate fetal presentation and delivery plan with your OB/GYN.',
      'Finalize hospital bag, medical folder, and watch the 5-1-1 contraction rule.',
    ],
    healthChecks: [
      'CTG non-stress test, amniotic fluid index (AFI), and estimated weight.',
      'Weekly blood pressure and urine protein screening.',
      'If past Week 40–41 without labor: monitor every 2 days closely at hospital.',
    ],
    warningSigns: [
      'Water breaking or leaking fluid (especially greenish/yellowish tint).',
      'Regular contractions following the 5-1-1 rule (≤ 5m apart, ≥ 1m long, for 1h).',
      'Bright red bleeding or noticeably weak baby movements — seek care right away.',
    ],
    sourceNote: 'WHO ANC Contacts (36w–41w) & Vietnam Ministry of Health',
  },
};

export function localizeStageGuideline(stage: PregnancyStageGuide, lang: AppLanguage): PregnancyStageGuide {
  if (lang !== 'en') return stage;
  const en = STAGE_EN[stage.id];
  return en ? { ...stage, ...en } : stage;
}

const EXERCISE_EN: Record<
  string,
  Omit<PrenatalExercise, 'id' | 'poseId' | 'emoji' | 'trimesters' | 'intensity'> & {
    intensity: string;
  }
> = {
  'ex-walk': {
    title: 'Gentle Daily Walk',
    durationLabel: '20–30 mins',
    frequency: 'Daily / 5x weekly',
    intensity: 'Light',
    benefitsForMomAndBaby: 'Improves circulation, eases ankle swelling, stabilizes blood sugar, and boosts stamina.',
    equipment: 'Cushioned flat walking shoes & water bottle',
    breathingCue: 'Breathe evenly through nose (3 steps inhale, 3 steps exhale)',
    detailedSteps: [
      { title: 'Warm up joints', durationSeconds: 120, instruction: 'Rotate ankles, wrists, and roll shoulders gently.', tip: 'Avoid sudden twisting.' },
      { title: 'Steady comfortable pace', durationSeconds: 600, instruction: 'Walk on even flat paths swinging arms naturally.', tip: 'Keep a pace where you can still chat comfortably.' },
      { title: 'Steady breathing & hydrate', durationSeconds: 300, instruction: 'Relax jaw and take a sip of water halfway.', tip: 'Stay in cool shaded areas.' },
      { title: 'Slow cool-down', durationSeconds: 120, instruction: 'Slow your stride and gently stretch calves.', tip: 'Rest sitting if slightly out of breath.' },
    ],
    caution: 'Do not walk until exhausted or outdoors in intense midday heat.',
    stopSigns: ['Dizziness or lightheadedness', 'Pelvic cramping or contractions', 'Vaginal bleeding or fluid leak'],
  },
  'ex-kegel': {
    title: 'Pelvic Floor Strengthening (Kegel)',
    durationLabel: '5–8 mins',
    frequency: '2–3 sets daily',
    intensity: 'Gentle',
    benefitsForMomAndBaby: 'Reduces urinary leakage, supports uterus weight, and aids smoother labor & recovery.',
    equipment: 'Mat, sofa, or seated chair',
    breathingCue: 'Exhale while lifting pelvic floor — never hold your breath',
    detailedSteps: [
      { title: 'Empty bladder & align posture', durationSeconds: 30, instruction: 'Empty your bladder first, sit tall or lie slightly propped.' },
      { title: 'Engage & lift pelvic floor', durationSeconds: 60, instruction: 'Gently squeeze internal pelvic muscles for 5 seconds as if stopping urine flow.', tip: 'Keep thighs and glutes relaxed.' },
      { title: 'Full release & rest', durationSeconds: 60, instruction: 'Completely release for 5–10 seconds between lifts.' },
      { title: 'Complete 10-rep set', durationSeconds: 120, instruction: 'Repeat 10 slow controlled lifts with steady breathing.' },
    ],
    caution: 'Do not practice Kegel regularly while actively urinating.',
    stopSigns: ['Sharp pelvic or vaginal pain', 'Uterine tightening after squeezing'],
  },
  'ex-cat-cow': {
    title: 'Prenatal Cat–Cow Stretch',
    durationLabel: '5–7 mins',
    frequency: 'Morning or evening',
    intensity: 'Gentle',
    benefitsForMomAndBaby: 'Relieves lower-back pressure and encourages optimal baby positioning.',
    equipment: 'Yoga mat + folded towel under knees',
    breathingCue: 'Inhale gently lift chest (Cow) · Exhale softly round upper back (Cat)',
    detailedSteps: [
      { title: 'Set sturdy tabletop pose', durationSeconds: 30, instruction: 'Hands under shoulders, knees hip-width apart.' },
      { title: 'Gentle Cow tilt (Inhale)', durationSeconds: 45, instruction: 'Lift chest slightly without over-arching lower back.', tip: 'Keep core softly hugging baby.' },
      { title: 'Cat round (Exhale)', durationSeconds: 45, instruction: 'Tuck chin slightly and round mid-upper spine.' },
      { title: 'Flow 8–10 slow breaths', durationSeconds: 120, instruction: 'Move smoothly with breath and rest in child-like wide-knee pose.' },
    ],
    caution: 'Keep belly supported; avoid extreme lower-back sagging.',
    stopSigns: ['Wrist pain or numbness', 'Dizziness', 'Lower pelvic cramping'],
  },
  'ex-butterfly': {
    title: 'Butterfly Hip Opener (Baddha Konasana)',
    durationLabel: '5–8 mins',
    frequency: 'Daily evening',
    intensity: 'Gentle',
    benefitsForMomAndBaby: 'Opens hips, reduces groin tension, and relieves tired thighs.',
    equipment: 'Yoga mat + cushion under sit bones',
    breathingCue: 'Slow deep belly breaths letting knees soften toward the floor',
    detailedSteps: [
      { title: 'Sit tall with cushion support', durationSeconds: 30, instruction: 'Sit on a folded blanket or lean lightly against a wall.' },
      { title: 'Bring soles of feet together', durationSeconds: 40, instruction: 'Hold ankles comfortably without rounding shoulders.' },
      { title: 'Gentle butterfly flutter', durationSeconds: 90, instruction: 'Bounce knees very softly to warm inner hips.' },
      { title: 'Hold & breathe deeply', durationSeconds: 90, instruction: 'Pause smoothly for 5–8 deep breaths.' },
    ],
    caution: 'Skip intense wide stretching if experiencing SPD / pubic bone pain.',
    stopSigns: ['Pubic symphysis sharp pain', 'Inner groin strain'],
  },
  'ex-pelvic-ball': {
    title: 'Birthing Ball Hip Circles',
    durationLabel: '8–10 mins',
    frequency: 'Daily in T2–T3',
    intensity: 'Light',
    benefitsForMomAndBaby: 'Eases sciatica/back pain and helps baby settle gently into the pelvis.',
    equipment: 'Anti-burst exercise ball + sturdy support nearby',
    breathingCue: 'Smooth exhale with each slow hip circle',
    detailedSteps: [
      { title: 'Check ball height & grip', durationSeconds: 30, instruction: 'Hips slightly higher than knees; feet flat on non-slip floor.' },
      { title: 'Front-back pelvic tilts', durationSeconds: 90, instruction: 'Gently rock pelvis forward and back 10 times.' },
      { title: 'Circles & figure-8s', durationSeconds: 150, instruction: 'Draw slow hip circles clockwise and counter-clockwise.' },
      { title: 'Rest & breathe', durationSeconds: 60, instruction: 'Sit tall, relax shoulders, and hydrate.' },
    ],
    caution: 'Place ball near a wall/chair for balance and avoid slick tiles.',
    stopSigns: ['Loss of balance', 'Increasing pelvic pain or regular contractions'],
  },
  'ex-wall-squat': {
    title: 'Supported Wall Squats',
    durationLabel: '5–8 mins',
    frequency: '3–4x weekly',
    intensity: 'Moderate',
    benefitsForMomAndBaby: 'Builds leg endurance for labor and widens pelvic outlet diameter.',
    equipment: 'Clear flat wall + non-slip bare feet or sneakers',
    breathingCue: 'Inhale lowering slowly · Exhale rising cleanly',
    detailedSteps: [
      { title: 'Stand supported against wall', durationSeconds: 30, instruction: 'Feet shoulder-width apart ~40 cm ahead of the wall.' },
      { title: 'Slide down to shallow squat', durationSeconds: 60, instruction: 'Bend knees slightly — never drop hips lower than knees.' },
      { title: 'Hold & breathe smoothly', durationSeconds: 45, instruction: 'Hold 10–15 seconds without holding breath.' },
      { title: 'Stand up & repeat 8–10x', durationSeconds: 120, instruction: 'Press through heels to return upright gently.' },
    ],
    caution: 'Avoid deep squats in late T3 if baby is breech or placenta previa is present.',
    stopSigns: ['Knee pain', 'Dizziness', 'Uterine tightening or bleeding'],
  },
  'ex-calf-stretch': {
    title: 'Calf Stretch & Ankle Circles',
    durationLabel: '5 mins',
    frequency: 'Before bedtime',
    intensity: 'Gentle',
    benefitsForMomAndBaby: 'Prevents midnight leg cramps and improves venous return from feet.',
    equipment: 'Wall support & bed pillow',
    breathingCue: 'Exhale gently while lengthening the calf',
    detailedSteps: [
      { title: 'Ankle circles & flex/point', durationSeconds: 60, instruction: 'Rotate ankles 10x each direction while seated.' },
      { title: 'Left calf wall stretch', durationSeconds: 60, instruction: 'Step left foot back keeping heel flat on floor for 20–30s.' },
      { title: 'Switch to right calf', durationSeconds: 60, instruction: 'Step right foot back smoothly keeping knee straight.' },
      { title: 'Elevate legs to rest', durationSeconds: 90, instruction: 'Prop feet on a pillow for 2 minutes before sleeping.' },
    ],
    caution: 'Move smoothly; do not lock knees aggressively.',
    stopSigns: ['Sudden one-leg calf swelling, heat, or sharp pain (check DVT)'],
  },
  'ex-breathing': {
    title: 'Diaphragmatic Breathing & Neck/Shoulder Release',
    durationLabel: '6–10 mins',
    frequency: 'Anytime / bedtime',
    intensity: 'Gentle',
    benefitsForMomAndBaby: 'Lowers stress hormones, releases neck stiffness, and prepares calming labor breathing.',
    equipment: 'Quiet space & supportive pillow',
    breathingCue: '4-second slow nasal inhale · 6-second soft exhale',
    detailedSteps: [
      { title: 'Settle posture & relax shoulders', durationSeconds: 30, instruction: 'Sit comfortably with upright supported spine.' },
      { title: 'Gentle neck side tilts', durationSeconds: 90, instruction: 'Tilt ear gently toward each shoulder for 15–20 seconds.' },
      { title: 'Practice 4–6 belly breathing', durationSeconds: 180, instruction: 'Rest hands on belly, inhale 4s letting belly expand, exhale 6s softly.' },
      { title: 'Full body release', durationSeconds: 60, instruction: 'Notice baby calm movements and relax completely.' },
    ],
    caution: 'Never force breath holds; keep air flowing smoothly.',
    stopSigns: ['Shortness of breath or chest pain'],
  },
};

export function localizeExercise(ex: PrenatalExercise, lang: AppLanguage): PrenatalExercise {
  if (lang !== 'en') return ex;
  const en = EXERCISE_EN[ex.id];
  return en
    ? { ...ex, ...en, intensity: en.intensity as PrenatalExercise['intensity'] }
    : ex;
}

const INS_EN: Record<string, Omit<MaternityInsuranceInfo, 'id' | 'badgeTone'>> = {
  'ins-bhyt': {
    title: 'Vietnam Social Health Insurance (BHYT)',
    badge: 'Essential',
    whoNeeds: 'All expectant mothers (employer-sponsored or household BHYT).',
    contributionRule: 'Maintain continuous coverage; first-time or lapsed > 3-month cards activate after 30 days.',
    benefits: [
      'Covers 80%–100% of listed antenatal and delivery costs at public & contracted hospitals.',
      'Provincial inpatient direct coverage applies even for contracted regional hospitals.',
      'Newborns receive free Children Under-6 BHYT cards right after birth.',
    ],
    importantNote: 'Always bring National ID / VNeID linked to BHYT when visiting or admitting for delivery.',
  },
  'ins-bhxh-mom': {
    title: 'Social Insurance (BHXH) — Maternal Maternity Benefit',
    badge: 'Major Cash Benefit',
    whoNeeds: 'Employed mothers contributing compulsory Social Insurance (BHXH).',
    contributionRule: 'At least 6 months of BHXH contributions within the 12 months before childbirth.',
    benefits: [
      '6 months paid maternity leave (+1 month per extra baby for twins/multiples).',
      'Monthly allowance equals 100% average BHXH salary over the 6 months prior to leave.',
      'One-time birth grant equal to 2x statutory reference wage per newborn.',
      '5–10 days paid postpartum recovery leave (30% reference wage/day) if needed.',
    ],
    importantNote: 'If prescribed medical rest during pregnancy with >= 12 total months BHXH, requirement lowers to 3 months in the prior 12.',
  },
  'ins-bhxh-dad': {
    title: 'Social Insurance (BHXH) — Paternity Leave for Dad',
    badge: "Dad's Benefit",
    whoNeeds: 'Employed husbands actively contributing compulsory BHXH at birth date.',
    contributionRule: 'Submit certified birth certificate extract to HR within 60 days after birth.',
    benefits: [
      '5 working days paid leave for single vaginal birth.',
      '7 working days paid leave for C-section or birth before 32 weeks.',
      '10 days for twins (14 days if C-section twins).',
    ],
    importantNote: 'Leave can be split into intervals within the first 60 days after delivery.',
  },
  'ins-commercial': {
    title: 'Private Maternity / Commercial Health Insurance',
    badge: 'Buy Pre-Conception',
    whoNeeds: 'Moms planning private/international hospitals (Vinmec, Tam Anh, AIH, FV, Hong Ngoc...).',
    contributionRule: 'Standard maternity waiting period is 270–365 days from policy effective date to birth date.',
    benefits: [
      'Direct cashless billing or reimbursement for prenatal checks, delivery, private rooms & complications.',
      'Top tiers include initial newborn inpatient care coverage.',
    ],
    importantNote: 'Must enroll at least 1–2 months BEFORE conceiving; existing pregnancies are normally excluded.',
  },
};

export function localizeInsurance(ins: MaternityInsuranceInfo, lang: AppLanguage): MaternityInsuranceInfo {
  if (lang !== 'en') return ins;
  const en = INS_EN[ins.id];
  return en ? { ...ins, ...en } : ins;
}

const VAC_EN: Record<string, Omit<MaternityVaccineInfo, 'id' | 'status'>> = {
  'vac-tetanus': {
    name: 'Tetanus Toxoid (VAT / TT)',
    timingLabel: 'Week 20+ (Dose 2 ≥ 30 days later)',
    doses: 'First pregnancy: 2 doses · Subsequent: 1 booster if schedule complete',
    protection: 'Protects mom and prevents life-threatening neonatal tetanus.',
    notes: 'Complete Dose 2 at least 30 days before due date for strong antibody transfer.',
  },
  'vac-tdap': {
    name: 'Tdap 3-in-1 (Tetanus, Diphtheria & Pertussis)',
    timingLabel: 'Weeks 27 – 36 (ideal window)',
    doses: '1 dose during EVERY pregnancy',
    protection: 'Passes whooping cough antibodies across placenta to protect newborn before infant shots.',
    notes: 'Recommended by CDC, WHO, and major vaccination centers every pregnancy.',
  },
  'vac-flu': {
    name: 'Seasonal Influenza (Inactivated Quadrivalent)',
    timingLabel: 'Any trimester (1, 2, or 3)',
    doses: '1 annual dose per flu season',
    protection: 'Lowers severe flu/pneumonia risk in mom and shields newborn for first 6 months.',
    notes: 'Inactivated flu shot is completely safe during pregnancy and lactation.',
  },
  'vac-rsv': {
    name: 'RSV Maternal Vaccine (Abrysvo)',
    timingLabel: 'Weeks 24 – 36 (Trimester 3)',
    doses: '1 single dose as advised by OB/vaccination physician',
    protection: 'Transfers antibodies guarding newborns against severe RSV bronchiolitis & pneumonia through age 6 months.',
    notes: 'Consult your OB or major clinic (e.g. VNVC) for eligibility screening.',
  },
  'vac-hepb': {
    name: 'Hepatitis B Vaccine (if non-immune)',
    timingLabel: 'After negative HBsAg / Anti-HBs screening',
    doses: 'Per physician schedule if in high-risk group',
    protection: 'Prevents maternal HBV infection and mother-to-child transmission.',
    notes: 'If mom is HBsAg+, newborn receives HBIG + Hep B birth dose within 24 hours.',
  },
  'vac-avoid-live': {
    name: 'Live Attenuated Vaccines (MMR, Varicella, HPV)',
    timingLabel: 'ONLY ≥ 1–3 months BEFORE conception',
    doses: 'Contraindicated during pregnancy',
    protection: 'Must be completed preconception to prevent congenital rubella or varicella.',
    notes: 'If missed before pregnancy, avoid exposure and vaccinate right after birth.',
  },
};

export function localizeVaccine(vac: MaternityVaccineInfo, lang: AppLanguage): MaternityVaccineInfo {
  if (lang !== 'en') return vac;
  const en = VAC_EN[vac.id];
  return en ? { ...vac, ...en } : vac;
}

export function localizeHospitalRegion(region: string, lang: AppLanguage): string {
  if (lang !== 'en') return region;
  const map: Record<string, string> = {
    'Miền Bắc': 'Northern Vietnam',
    'Miền Trung': 'Central & Highlands',
    'Miền Nam': 'Southern Vietnam',
    'Toàn quốc': 'Nationwide Chains',
  };
  return map[region] ?? region;
}

export function localizeHospitalTier(tier: HospitalTier, lang: AppLanguage): string {
  if (lang !== 'en') return tier;
  const map: Record<HospitalTier, string> = {
    'Công lập tuyến đầu': 'Public Tertiary / Provincial',
    'Tư nhân & Quốc tế': 'Private & International',
    'Bán công / Chuyên khoa': 'Semi-Public / Specialized',
  };
  return map[tier] ?? tier;
}

export function localizeHospitalProvince(province: string, lang: AppLanguage): string {
  if (lang !== 'en') return province;
  if (province === 'Đa tỉnh thành') return 'Multiple Provinces';
  return province;
}

export function getHospitalRegionBadge(region: HospitalRegion, lang: AppLanguage): string {
  return localizeHospitalRegion(region, lang);
}

export function getHospitalTypeLabel(
  hosp: HospitalMaternityPackageInfo,
  lang: AppLanguage
): string {
  return localizeHospitalTier(hosp.type, lang);
}
