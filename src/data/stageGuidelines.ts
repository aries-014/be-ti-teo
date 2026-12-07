export interface PregnancyStageGuide {
  id: string;
  title: string;
  weekFrom: number;
  weekTo: number;
  trimester: 1 | 2 | 3;
  energyExtra: string;
  calciumDaily: string;
  ironFolic: string;
  whoContacts: string;
  mohFocus: string[];
  healthChecks: string[];
  warningSigns: string[];
  sourceNote: string;
}

export const PREGNANCY_STAGE_GUIDELINES: PregnancyStageGuide[] = [
  {
    id: 'stage-1',
    title: 'Tam cá nguyệt 1: Hình thành phôi thai',
    weekFrom: 1,
    weekTo: 13,
    trimester: 1,
    energyExtra: 'Chưa cần tăng nhiều (~duy trì mức cơ bản)',
    calciumDaily: '~800 mg/ngày (ưu tiên qua thực phẩm)',
    ironFolic: '400 mcg Axit Folic + 30–60 mg Sắt nguyên tố/ngày',
    whoContacts: 'WHO Khuyến nghị Contact 1 (trước tuần 12): Xác định tuổi thai, khám tổng quát và siêu âm sớm.',
    mohFocus: [
      'Khám thai lần đầu ngay khi chậm kinh để xác định vị trí thai trong tử cung và tim thai.',
      'Siêu âm đo độ mờ da gáy và xét nghiệm Double Test/NIPT ở mốc 11 tuần – 13 tuần 6 ngày (Bộ Y tế VN).',
      'Uống đều Axit Folic 400 mcg/ngày giúp phòng ngừa dị tật ống thần kinh.',
    ],
    healthChecks: [
      'Công thức máu (Hb tầm soát thiếu máu), nhóm máu, Rh, đường huyết đói, nước tiểu.',
      'Tầm soát HIV, Viêm gan B (HBsAg), Giang mai (theo gói khuyến nghị của WHO & Bộ Y tế).',
      'Theo dõi cân nặng nền và huyết áp cơ bản.',
    ],
    warningSigns: [
      'Ra máu âm đạo dù ít hoặc nâu sẫm kéo dài.',
      'Đau quặn bụng dưới một bên hoặc dữ dội (loại trừ thai ngoài tử cung).',
      'Nôn ói liên tục không ăn uống được, sụt cân nhanh hoặc sốt ≥ 38°C.',
    ],
    sourceNote: 'WHO ANC Guidelines (2016) & Hướng dẫn quốc gia CSSKSS - Bộ Y tế VN / Viện Dinh dưỡng',
  },
  {
    id: 'stage-2',
    title: 'Đầu Tam cá nguyệt 2: Phát triển cấu trúc',
    weekFrom: 14,
    weekTo: 20,
    trimester: 2,
    energyExtra: '+250 kcal/ngày (tổng ~2.200 kcal/ngày)',
    calciumDaily: '1.000 – 1.200 mg/ngày (WHO: 1,5–2,0g nếu nguy cơ tiền sản giật từ tuần 20)',
    ironFolic: '30–60 mg Sắt nguyên tố + 400 mcg Axit Folic/ngày',
    whoContacts: 'WHO Khuyến nghị Contact 2 (tuần 20): Siêu âm trước tuần 24 để đánh giá hình thái thai nhi.',
    mohFocus: [
      'Đo huyết áp, cân nặng và xét nghiệm nước tiểu (protein niệu) mỗi lần khám để tầm soát sớm tăng huyết áp thai kỳ.',
      'Bổ sung Canxi kết hợp Vitamin D3, uống cách viên Sắt ít nhất 2 giờ để không cản trở hấp thu.',
      'Bắt đầu tiêm phòng uốn ván (VAT mũi 1) từ tuần 20 theo lịch y tế cơ sở (nếu mang thai lần đầu).',
    ],
    healthChecks: [
      'Khám định kỳ đánh giá bề cao tử cung và nghe tim thai.',
      'Chuẩn bị siêu âm hình thái học 4D (bắt đầu từ tuần 20).',
      'Theo dõi mức tăng cân trung bình ~0,35–0,5 kg/tuần ở mẹ có BMI bình thường.',
    ],
    warningSigns: [
      'Huyết áp ≥ 140/90 mmHg hoặc đau đầu kéo dài.',
      'Ra dịch âm đạo bất thường, đau tức bụng dưới liên tục.',
      'Tiểu buốt, tiểu rắt hoặc sốt (nguy cơ nhiễm trùng tiết niệu).',
    ],
    sourceNote: 'WHO ANC Model (8 Contacts) & Bộ Y tế Việt Nam / Viện Dinh dưỡng Quốc gia',
  },
  {
    id: 'stage-3',
    title: 'Cuối Tam cá nguyệt 2: Tầm soát đường huyết',
    weekFrom: 21,
    weekTo: 27,
    trimester: 2,
    energyExtra: '+250 kcal/ngày',
    calciumDaily: '1.000 – 1.200 mg/ngày (chia ≤ 500 mg/lần uống)',
    ironFolic: '30–60 mg Sắt nguyên tố/ngày (uống cùng Vitamin C)',
    whoContacts: 'WHO Khuyến nghị Contact 3 (tuần 26): Theo dõi tăng trưởng thai, huyết áp và sàng lọc đái tháo đường thai kỳ.',
    mohFocus: [
      'Hoàn tất siêu âm hình thái học chi tiết (20–24 tuần) để khảo sát tim, não, cột sống và bánh nhau.',
      'Làm nghiệm pháp dung nạp đường huyết (OGTT) vào tuần 24–28 theo khuyến nghị Bộ Y tế VN.',
      'Tiêm phòng uốn ván VAT mũi 2 (cách mũi 1 tối thiểu 30 ngày) hoặc nhắc lại theo tiền sử tiêm.',
    ],
    healthChecks: [
      'Xét nghiệm đường huyết đói (< 5,1 mmol/L), sau 1h (< 10,0 mmol/L), sau 2h (< 8,5 mmol/L).',
      'Kiểm tra lại Hemoglobin (Hb) đánh giá tình trạng thiếu máu sinh lý quý 2.',
      'Theo dõi cử động thai (máy thai) rõ rệt mỗi ngày.',
    ],
    warningSigns: [
      'Phù mặt, phù tay đột ngột kèm tăng cân nhanh (> 1 kg/tuần).',
      'Nhìn mờ, hoa mắt, đau vùng thượng vị (dấu hiệu cảnh báo tiền sản giật).',
      'Cơn gò tử cung xuất hiện đều đặn trước tuần 28.',
    ],
    sourceNote: 'WHO Guidelines on Hyperglycaemia in Pregnancy & Bộ Y tế Việt Nam',
  },
  {
    id: 'stage-4',
    title: 'Đầu Tam cá nguyệt 3: Tăng tốc cân nặng bé',
    weekFrom: 28,
    weekTo: 35,
    trimester: 3,
    energyExtra: '+450 kcal/ngày (tổng ~2.400 kcal/ngày)',
    calciumDaily: '1.200 – 1.500 mg/ngày (~80% canxi thai nhi tích lũy trong quý 3)',
    ironFolic: 'Duy trì 30–60 mg Sắt/ngày phòng thiếu máu trước sinh',
    whoContacts: 'WHO Khuyến nghị Contact 4 (tuần 30) & Contact 5 (tuần 34): Khám mỗi 2–4 tuần, kiểm tra ngôi thai và Doppler.',
    mohFocus: [
      'Đếm cử động thai (Kick Counter) hằng ngày: chuẩn an toàn ≥ 10 cử động trong tối đa 2 giờ.',
      'Siêu âm đánh giá tăng trưởng thai, chỉ số nước ối, vị trí bánh nhau và ngôi thai (tuần 32–34).',
      'Xét nghiệm liên cầu khuẩn nhóm B (GBS) ở tuần 35–37 theo hướng dẫn sản khoa.',
    ],
    healthChecks: [
      'Theo dõi huyết áp sát sao mỗi lần khám (phòng tiền sản giật muộn).',
      'Kiểm tra chỉ số Hb, ferritin nếu mẹ hay chóng mặt, mệt mỏi.',
      'Nghỉ ngơi tư thế nằm nghiêng trái, kê cao chân giảm phù sinh lý.',
    ],
    warningSigns: [
      'Thai máy giảm rõ rệt (< 10 lần/2 giờ sau khi đã đếm tập trung).',
      'Rỉ nước ối hoặc ra máu âm đạo bất thường.',
      'Đau bụng từng cơn đều đặn, đau lưng lan xuống bụng dưới (nguy cơ sinh non).',
    ],
    sourceNote: 'WHO ANC Contacts (30w, 34w) & Hướng dẫn quốc gia CSSKSS - Bộ Y tế VN',
  },
  {
    id: 'stage-5',
    title: 'Cận sinh: Chuẩn bị chuyển dạ an toàn',
    weekFrom: 36,
    weekTo: 42,
    trimester: 3,
    energyExtra: '+450 kcal/ngày (chia bữa nhỏ dễ tiêu)',
    calciumDaily: '1.200 – 1.500 mg/ngày (tiếp tục duy trì đến sau sinh)',
    ironFolic: 'Tiếp tục uống Sắt + Axit Folic và kéo dài ít nhất 1 tháng sau sinh (Bộ Y tế VN)',
    whoContacts: 'WHO Khuyến nghị Contact 6 (36w), Contact 7 (38w), Contact 8 (40w) và tái khám tại viện nếu quá 41 tuần.',
    mohFocus: [
      'Khám thai hàng tuần từ tuần 36, đo biểu đồ tim thai (CTG / Monitoring) và kiểm tra nước ối.',
      'Đánh giá khung chậu, ngôi thai và tiên lượng sinh thường hay sinh mổ.',
      'Hoàn tất giỏ đồ đi sinh, hồ sơ khám thai và nắm rõ quy tắc 5-1-1 khi theo dõi cơn gò.',
    ],
    healthChecks: [
      'Đo tim thai (CTG), siêu âm đánh giá chỉ số ối (AFI) và trọng lượng ước tính của bé.',
      'Kiểm tra huyết áp và protein niệu mỗi tuần.',
      'Nếu quá tuần 40–41 chưa chuyển dạ: nhập viện theo dõi sát mỗi 2 ngày theo chỉ định bác sĩ.',
    ],
    warningSigns: [
      'Vỡ ối hoặc rỉ ối (dịch loãng chảy liên tục, có thể lẫn màu xanh/vàng).',
      'Cơn gò đều đặn theo quy tắc 5-1-1 (cách nhau ≤ 5 phút, kéo dài ≥ 1 phút trong 1 giờ).',
      'Ra máu đỏ tươi hoặc bé đạp yếu bất thường — đến cơ sở y tế ngay.',
    ],
    sourceNote: 'WHO ANC Contacts (36w–41w) & Bộ Y tế Việt Nam',
  },
];

export function getStageForWeek(week: number): PregnancyStageGuide {
  return (
    PREGNANCY_STAGE_GUIDELINES.find((s) => week >= s.weekFrom && week <= s.weekTo) ??
    PREGNANCY_STAGE_GUIDELINES[PREGNANCY_STAGE_GUIDELINES.length - 1]
  );
}
