export type HospitalRegion =
  | 'Miền Bắc'
  | 'Miền Trung'
  | 'Miền Nam'
  | 'Toàn quốc';

export type HospitalTier =
  | 'Công lập tuyến đầu'
  | 'Tư nhân & Quốc tế'
  | 'Bán công / Chuyên khoa';

export interface HospitalPriceBreakdown {
  normalBirth: string;
  cSection: string;
  extraServices: string;
  updatedAt: string;
  promoNote?: string;
  officialUrl: string;
}

export interface HospitalMaternityPackageInfo {
  id: string;
  hospitalName: string;
  region: HospitalRegion;
  province: string;
  city: string;
  type: HospitalTier;
  priceReference: string;
  priceBreakdown: HospitalPriceBreakdown;
  packages: string[];
  insuranceSupport: string;
  includedItems: string[];
  highlight: string;
}

export interface LiveHospitalRateEntry {
  normalBirth?: string;
  cSection?: string;
  extraServices?: string;
  updatedAt?: string;
  promoNote?: string;
}

export interface LiveHospitalRatesFeed {
  syncedAt: string;
  sourceNote?: string;
  rates: Record<string, LiveHospitalRateEntry>;
}

export const HOSPITAL_REGIONS: HospitalRegion[] = [
  'Miền Bắc',
  'Miền Trung',
  'Miền Nam',
  'Toàn quốc',
];

export const HOSPITAL_TIERS: HospitalTier[] = [
  'Công lập tuyến đầu',
  'Tư nhân & Quốc tế',
  'Bán công / Chuyên khoa',
];

export const HOSPITAL_MATERNITY_PACKAGES: HospitalMaternityPackageInfo[] = [
  // === HỆ THỐNG TOÀN QUỐC ===
  {
    id: 'hosp-vinmec',
    hospitalName: 'Hệ thống Y tế Vinmec',
    region: 'Toàn quốc',
    province: 'Đa tỉnh thành',
    city: 'Hà Nội, Hải Phòng, Hạ Long, Đà Nẵng, Nha Trang, TP.HCM, Phú Quốc',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường thai đơn: ~27–52 triệu · Sinh mổ: ~35–84 triệu (tùy mốc tuần & số lần mổ cũ)',
    priceBreakdown: {
      normalBirth: '~27 – 52 triệu VNĐ (tùy gói 12, 27, 36 tuần hoặc chuyển dạ)',
      cSection: '~35 – 84 triệu VNĐ (phụ thuộc số lần mổ cũ & thai đơn/đôi)',
      extraServices: 'Đã gồm gây tê giảm đau, phòng lưu viện chuẩn quốc tế & chăm bé cơ bản',
      updatedAt: '12/2026',
      promoNote: 'Thường giảm thêm khi đăng ký gói sớm từ tuần 12 hoặc qua thẻ VinClub/bảo lãnh',
      officialUrl: 'https://www.vinmec.com',
    },
    packages: ['Gói 12 / 27 / 36 tuần', 'Gói chuyển dạ', 'Gói thai đôi'],
    insuranceSupport:
      'Bảo lãnh viện phí trực tiếp hầu hết hãng bảo hiểm trong nước & quốc tế; có áp dụng BHYT tùy cơ sở.',
    includedItems: [
      'Đầy đủ mốc khám thai, siêu âm 3D/4D hình thái, xét nghiệm máu, nước tiểu & sàng lọc theo tuần gói.',
      'Ekip Sản – Gây mê – Nhi chuyên nghiệp, gây tê ngoài màng cứng giảm đau, phòng sinh/mổ vô khuẩn chuẩn quốc tế.',
      'Chăm sóc hậu sản toàn diện cho mẹ & bé, bác sĩ Sản/Nhi thăm khám hàng ngày, tắm bé & sàng lọc sơ sinh.',
    ],
    highlight:
      'Hệ thống phủ cả 3 miền, không gian riêng tư yên tĩnh, quy trình vô khuẩn chặt chẽ & bảo mật thông tin.',
  },
  {
    id: 'hosp-tamanh',
    hospitalName: 'Hệ thống Bệnh viện Đa khoa Tâm Anh',
    region: 'Toàn quốc',
    province: 'Đa tỉnh thành',
    city: 'Hà Nội & TP. Hồ Chí Minh',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Trọn gói ~35–80+ triệu (tùy gói 12, 22, 27, 32, 36 tuần / gói sinh & hạng phòng)',
    priceBreakdown: {
      normalBirth: '~35 – 55+ triệu VNĐ (tùy mốc tuần & hạng phòng tiêu chuẩn hay VIP)',
      cSection: '~45 – 80+ triệu VNĐ (gói sinh mổ đơn/đôi, phòng riêng / phòng Tổng thống)',
      extraServices: 'Chiếu tia Plasma vết thương, cơm cữ tận phòng, sàng lọc gót chân sơ sinh',
      updatedAt: '12/2026',
      promoNote: 'Có chia nhỏ nhiều mốc tuần linh hoạt (12, 22, 27, 32, 36 tuần & chuyển dạ)',
      officialUrl: 'https://tamanhhospital.vn',
    },
    packages: ['Gói 12, 22, 27, 32, 36 tuần', 'Gói chuyển dạ (sinh thường / mổ)'],
    insuranceSupport:
      'Áp dụng BHYT đúng quy định + Bảo lãnh viện phí liên kết nhiều bảo hiểm sức khỏe thương mại.',
    includedItems: [
      'Khám thai với chuyên gia Sản khoa, siêu âm 4D/5D, xét nghiệm OGTT tiểu đường, liên cầu khuẩn GBS & monitoring.',
      'Đẻ không đau, da kề da ngay sau sinh, bố cắt rốn cho bé, lớp học tiền sản miễn phí.',
      'Phòng lưu viện chuẩn khách sạn, cơm cữ phục vụ tận giường, chiếu tia Plasma & sàng lọc gót chân bé.',
    ],
    highlight:
      'Quy tụ nhiều Giáo sư/Bác sĩ đầu ngành Sản & Hỗ trợ sinh sản (IVF), nổi bật xử lý thai kỳ nguy cơ cao.',
  },

  // === MIỀN BẮC ===
  {
    id: 'hosp-pstw',
    hospitalName: 'Bệnh viện Phụ sản Trung ương (Viện C)',
    region: 'Miền Bắc',
    province: 'Hà Nội',
    city: 'Hoàn Kiếm, Hà Nội',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Tạm ứng khu thường (BHYT): ~3–5 triệu · Khu sinh mổ / dịch vụ yêu cầu: ~10–20 triệu',
    priceBreakdown: {
      normalBirth: 'Tạm ứng khu BHYT ~3–5 triệu · Tổng chi phí thực tế khu dịch vụ theo bảng giá viện',
      cSection: 'Tạm ứng dịch vụ / sinh mổ ~10–20 triệu VNĐ (quyết toán thừa/thiếu khi ra viện)',
      extraServices: 'Tùy chọn chọn bác sĩ đỡ/mổ, gây tê ngoài màng cứng, phòng yêu cầu',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphusantrunguong.org.vn',
    },
    packages: ['Sinh khu thường (BHYT)', 'Sinh dịch vụ / Chọn bác sĩ theo yêu cầu'],
    insuranceSupport:
      'Áp dụng BHYT đúng tuyến & thông tuyến nội trú trên chi phí danh mục Bộ Y tế.',
    includedItems: [
      'Ekip đỡ đẻ / phẫu thuật tuyến cuối trực tiếp thực hiện, đảm bảo an toàn cao nhất cho ca sinh phức tạp.',
      'Tùy chọn đăng ký chọn bác sĩ, giảm đau gây tê ngoài màng cứng, phòng dịch vụ theo yêu cầu.',
      'Chăm sóc sau sinh, tiêm vitamin K & vắc-xin Viêm gan B mũi đầu đời cho trẻ sơ sinh.',
    ],
    highlight:
      'Bệnh viện tuyến cuối Sản – Sơ sinh miền Bắc, lựa chọn hàng đầu khi thai kỳ có bệnh lý nền hoặc nguy cơ cao.',
  },
  {
    id: 'hosp-pshn',
    hospitalName: 'Bệnh viện Phụ sản Hà Nội',
    region: 'Miền Bắc',
    province: 'Hà Nội',
    city: 'Đê La Thành & các cơ sở, Hà Nội',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Khu dịch vụ D3–D5: sinh thường ~10–15 triệu · sinh mổ ~15–25 triệu (tạm ứng ~15–30 triệu)',
    priceBreakdown: {
      normalBirth: '~10 – 15 triệu VNĐ (khu dịch vụ D; khu A hưởng BHYT tiết kiệm hơn nhiều)',
      cSection: '~15 – 25 triệu VNĐ (chưa gồm phí chọn bác sĩ riêng ~6–13 triệu)',
      extraServices: 'Tạm ứng nhập viện ~15–30 triệu; có chiếu Plasma, xông sàn chậu, tắm bé',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphusanhanoi.vn',
    },
    packages: ['Sinh khoa Thường (Khu A — BHYT)', 'Sinh tự nguyện trọn gói (Khu D3, D4, D5)'],
    insuranceSupport:
      'Áp dụng BHYT cho phần chi phí danh mục quy định; phần dịch vụ tự nguyện khu D tính riêng theo bảng giá.',
    includedItems: [
      'Chọn bác sĩ đỡ đẻ/mổ, phòng sinh gia đình ấm cúng, gây tê ngoài màng cứng giảm đau trong đẻ.',
      'Phòng lưu viện tự nguyện khép kín có nôi bé, sofa cho người nhà chăm sóc.',
      'Tiện ích hậu sản phong phú: chiếu tia Plasma lạnh, xông hơi sàn chậu, tắm & massage bé.',
    ],
    highlight:
      'Viện chuyên khoa hạng I Thủ đô, kết hợp chuyên môn công lập vững vàng với khu dịch vụ D khang trang.',
  },
  {
    id: 'hosp-vietphap',
    hospitalName: 'Bệnh viện Việt Pháp Hà Nội (HFH)',
    region: 'Miền Bắc',
    province: 'Hà Nội',
    city: 'Đống Đa, Hà Nội',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Gói sinh trọn gói: ~31–58 triệu · Gói theo dõi thai sản từ đầu + sinh: ~38–64+ triệu',
    priceBreakdown: {
      normalBirth: '~31 – 45+ triệu VNĐ (gói sinh; gói theo dõi từ đầu thai kỳ cao hơn)',
      cSection: '~45 – 64+ triệu VNĐ (tùy sinh đôi, hạng phòng & thời điểm đăng ký)',
      extraServices: 'Đã gồm phòng LDR hiện đại, gây tê giảm đau 24/7 & kiểm tra Nhi trước xuất viện',
      updatedAt: '12/2026',
      officialUrl: 'https://www.hfh.com.vn',
    },
    packages: ['Thai sản trọn gói (khám + sinh)', 'Gói sinh trọn gói (thai đơn / thai đôi)'],
    insuranceSupport:
      'Bảo lãnh viện phí với hầu hết các hãng bảo hiểm quốc tế & bảo hiểm sức khỏe cao cấp trong nước.',
    includedItems: [
      'Khám thai 1-1 với bác sĩ Sản khoa đào tạo chuẩn Pháp/quốc tế, đầy đủ siêu âm & xét nghiệm.',
      'Phòng sinh hiện đại kết hợp theo dõi chuyển dạ & sinh tại chỗ (LDR), gây tê giảm đau 24/7.',
      'Chăm sóc hậu sản chuẩn châu Âu, hướng dẫn nuôi con bằng sữa mẹ & khám Nhi trước xuất viện.',
    ],
    highlight:
      'Uy tín lâu đời tại Hà Nội về trải nghiệm sinh tự nhiên nhẹ nhàng, ít can thiệp không cần thiết.',
  },
  {
    id: 'hosp-thucuc',
    hospitalName: 'Bệnh viện Đa khoa Quốc tế Thu Cúc (TCI)',
    region: 'Miền Bắc',
    province: 'Hà Nội',
    city: 'Thụy Khuê · Trần Duy Hưng · Đại Từ, Hà Nội',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường: ~20–35 triệu · Sinh mổ: ~35–60 triệu (tùy mốc tuần 8, 12, 22, 32 hay chuyển dạ)',
    priceBreakdown: {
      normalBirth: '~20 – 35 triệu VNĐ (tùy gói tuần sớm hay gói chuyển dạ)',
      cSection: '~35 – 60 triệu VNĐ (đã gồm công mổ, phòng lưu viện & chăm sóc sau sinh)',
      extraServices: 'Gồm siêu âm 5D, đẻ không đau, chiếu Plasma & nhật ký vượt cạn',
      updatedAt: '12/2026',
      promoNote: 'Thường có ưu đãi giảm 20–35% gói thai sản khi đặt sớm theo chương trình tháng',
      officialUrl: 'https://benhvienthucuc.vn',
    },
    packages: ['Thai sản trọn gói từ tuần 8 / 12 / 22 / 32 / 36', 'Gói chuyển dạ'],
    insuranceSupport:
      'Áp dụng BHYT + Bảo lãnh viện phí trực tiếp nhiều bảo hiểm thương mại (giảm đáng kể chi phí thực đóng).',
    includedItems: [
      'Trọn bộ khám thai, siêu âm 5D, xét nghiệm máu, nước tiểu, sàng lọc tiểu đường, GBS & lớp học tiền sản.',
      'Chọn bác sĩ theo yêu cầu, đẻ không đau, da kề da với bố/mẹ, kẹp dây rốn chậm.',
      'Chiếu tia Plasma vết mổ/khâu, xông hơi phục hồi, cơm cữ ngon & bộ ảnh/video vượt cạn.',
    ],
    highlight:
      'Chi phí tầm trung hợp lý, hay có ưu đãi theo tháng và chăm sóc điều dưỡng nhẹ nhàng chu đáo.',
  },
  {
    id: 'hosp-hongngoc',
    hospitalName: 'Bệnh viện Đa khoa Hồng Ngọc',
    region: 'Miền Bắc',
    province: 'Hà Nội',
    city: 'Phúc Trường Minh · Yên Ninh, Hà Nội',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Từ ~25–60 triệu tùy gói (An tâm / Thai sản trọn gói, sinh thường hoặc mổ & hạng phòng)',
    priceBreakdown: {
      normalBirth: '~25 – 42 triệu VNĐ (tùy mốc tuần đăng ký & loại phòng lưu viện)',
      cSection: '~35 – 60 triệu VNĐ (gói trọn vẹn từ khám thai đến hồi sức sau mổ)',
      extraServices: 'Chăm bé 24/24 khi mẹ nghỉ, cắt rốn chậm, sàng lọc sơ sinh & BHYT bảo lãnh',
      updatedAt: '12/2026',
      officialUrl: 'https://hongngochospital.vn',
    },
    packages: ['Gói Thai sản trọn gói (theo mốc tuần)', 'Gói Sinh An tâm'],
    insuranceSupport:
      'Hỗ trợ đồng thời BHYT và bảo lãnh viện phí các công ty bảo hiểm nhân thọ/phi nhân thọ.',
    includedItems: [
      'Khám thai, siêu âm màu đa chiều, xét nghiệm sàng lọc định kỳ suốt thai kỳ.',
      'Phòng sinh hiện đại, đẻ không đau, da kề da và cắt rốn chậm cho trẻ sơ sinh.',
      'Phòng lưu viện kiểu bệnh viện – khách sạn xanh mát, chăm bé 24/24 khi mẹ cần nghỉ ngơi.',
    ],
    highlight:
      'Không gian sang trọng, thoáng mát đặc biệt tại cơ sở Phúc Trường Minh, điều dưỡng hỗ trợ mẹ rất sát.',
  },
  {
    id: 'hosp-phuongdong',
    hospitalName: 'Bệnh viện Đa khoa Phương Đông',
    region: 'Miền Bắc',
    province: 'Hà Nội',
    city: 'Cổ Nhuế, Bắc Từ Liêm, Hà Nội',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      '~20–50 triệu tùy mốc tuần đăng ký, phương pháp sinh & chương trình ưu đãi hàng tháng',
    priceBreakdown: {
      normalBirth: '~20 – 34 triệu VNĐ (thường giảm tốt khi áp dụng ưu đãi + BHYT)',
      cSection: '~30 – 50 triệu VNĐ (tùy gói tuần sớm/muộn & hạng phòng)',
      extraServices: 'Gồm chiếu Plasma, xông vùng kín, cơm cữ 4 bữa/ngày & phòng cây xanh',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphuongdong.vn',
    },
    packages: ['Gói thai sản từ tuần 12 / 22 / 28 / 36', 'Gói chuyển dạ'],
    insuranceSupport:
      'Thanh toán BHYT đúng tuyến/thông tuyến + Bảo lãnh viện phí bảo hiểm sức khỏe tư nhân.',
    includedItems: [
      'Đầy đủ lịch khám thai, siêu âm, xét nghiệm trước sinh và học tiền sản.',
      'Gây tê ngoài màng cứng, chọn giờ/bác sĩ theo yêu cầu, lưu khoảnh khắc vượt cạn.',
      'Phòng nghỉ dưỡng rộng rãi nhìn ra khuôn viên cây xanh, chiếu Plasma & cơm cữ 4 bữa/ngày.',
    ],
    highlight:
      'Khuôn viên rộng như khu nghỉ dưỡng, chi phí cạnh tranh với nhiều quyền lợi cộng thêm cho gia đình.',
  },
  {
    id: 'hosp-snbacninh',
    hospitalName: 'Bệnh viện Sản Nhi Bắc Ninh (Đơn nguyên Sản Tự nguyện)',
    region: 'Miền Bắc',
    province: 'Bắc Ninh',
    city: 'TP. Bắc Ninh, Bắc Ninh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Cơ bản BHYT + tự nguyện: ~3–7 triệu (chưa gồm phòng dịch vụ riêng, chọn bác sĩ & gói tiện ích thêm)',
    priceBreakdown: {
      normalBirth: '~3 – 6 triệu VNĐ (khi kết hợp BHYT + dịch vụ cơ bản; thấp hơn nếu chỉ dùng BHYT thường)',
      cSection: '~5 – 10+ triệu VNĐ (tùy BHYT, chọn bác sĩ/giờ mổ & loại phòng 1–3 giường)',
      extraServices: 'Gây tê đẻ không đau, chiếu tia Plasma, xông sàn chậu, massage vú & tắm bé',
      updatedAt: '12/2026',
      officialUrl: 'https://benhviensannhibacninh.vn',
    },
    packages: [
      'Sinh khu thường (BHYT)',
      'Đơn nguyên Sản Phụ theo yêu cầu (Cơ sở 2)',
    ],
    insuranceSupport:
      'Áp dụng BHYT đúng tuyến & thông tuyến tỉnh nội trú; các dịch vụ tự nguyện đóng theo bảng giá công khai.',
    includedItems: [
      'Chủ động chọn bác sĩ đỡ đẻ/mổ đẻ, chọn giờ sinh mổ theo chỉ định an toàn & đẻ không đau.',
      'Phòng dịch vụ khép kín 1–3 giường, chiếu tia Plasma vết thương, xông phục hồi sàn chậu & massage vú.',
      'Sàng lọc sơ sinh, tắm & massage bé hàng ngày, tiêm vitamin K và vắc-xin Viêm gan B.',
    ],
    highlight:
      'Bệnh viện chuyên khoa Sản – Nhi tuyến cuối tỉnh Bắc Ninh, Đơn nguyên tự nguyện khang trang như viện tư.',
  },
  {
    id: 'hosp-hoanmy-bacninh',
    hospitalName: 'Bệnh viện Quốc tế Hoàn Mỹ Bắc Ninh',
    region: 'Miền Bắc',
    province: 'Bắc Ninh',
    city: 'TP. Bắc Ninh, Bắc Ninh',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Gói sinh trọn gói tham khảo: ~10–20+ triệu tùy hình thức sinh, hạng phòng & ưu đãi thời điểm',
    priceBreakdown: {
      normalBirth: '~10 – 16 triệu VNĐ (gói sinh thường trọn gói phòng tiêu chuẩn/riêng)',
      cSection: '~15 – 24+ triệu VNĐ (gói sinh mổ trọn gói gồm tiền phòng & công phẫu thuật)',
      extraServices: 'Khám thai trọn kỳ, tắm bé, sàng lọc sơ sinh & chiếu tia Plasma tùy gói',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienquoctehoanmy.vn',
    },
    packages: ['Gói khám thai định kỳ', 'Gói sinh thường / Sinh mổ trọn gói'],
    insuranceSupport:
      'Hỗ trợ áp dụng BHYT đúng quy định kết hợp thanh toán bảo hiểm sức khỏe tư nhân liên kết.',
    includedItems: [
      'Tiền phòng nội trú sạch đẹp, công bác sĩ đỡ đẻ/phẫu thuật và ekip gây mê hồi sức.',
      'Chăm sóc hậu sản toàn diện cho mẹ và bé (tắm bé, chăm rốn, chiếu Plasma phục hồi vết thương).',
      'Tiêm chủng sơ sinh mũi đầu đời & sàng lọc sơ sinh cơ bản ngay tại bệnh viện.',
    ],
    highlight:
      'Lựa chọn tư nhân tiện nghi ngay tại trung tâm Bắc Ninh cho mẹ muốn gói trọn gói, ít chờ đợi.',
  },
  {
    id: 'hosp-pshaiphong',
    hospitalName: 'Bệnh viện Phụ sản Hải Phòng',
    region: 'Miền Bắc',
    province: 'Hải Phòng',
    city: 'Lê Chân, Hải Phòng',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh thường cơ bản (3 ngày): ~4,5 triệu · Sinh mổ & chăm sóc 24/24 (~650k/ngày) tính thêm theo bảng giá',
    priceBreakdown: {
      normalBirth: '~4,5 – 7 triệu VNĐ (chi phí cơ bản 3 ngày lưu viện gồm phòng dịch vụ cơ bản)',
      cSection: '~8 – 15 triệu VNĐ (tùy vật tư, loại phòng yêu cầu & mức hưởng BHYT)',
      extraServices: 'Dịch vụ chăm sóc mẹ & bé toàn diện 24/24 (~650.000đ/ngày), đẻ không đau',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphusanhp.vn',
    },
    packages: ['Sinh thường / Sinh mổ BHYT', 'Chọn phòng & chăm sóc mẹ-bé 24/24'],
    insuranceSupport:
      'Áp dụng BHYT đúng tuyến và thông tuyến nội trú theo quy định nhà nước.',
    includedItems: [
      'Đỡ sinh / phẫu thuật sản khoa bởi bác sĩ chuyên khoa đầu ngành vùng Duyên hải Bắc Bộ.',
      'Tùy chọn phòng dịch vụ khép kín, gây tê giảm đau sản khoa và gói chăm sóc mẹ bé 24/24.',
      'Sàng lọc sơ sinh, tiêm phòng mũi đầu cho bé ngay tại khoa Sản – Sơ sinh.',
    ],
    highlight:
      'Bệnh viện chuyên khoa Sản tuyến cuối thành phố Hải Phòng, chi phí công lập minh bạch, tiết kiệm.',
  },
  {
    id: 'hosp-snquangninh',
    hospitalName: 'Bệnh viện Sản Nhi Quảng Ninh',
    region: 'Miền Bắc',
    province: 'Quảng Ninh',
    city: 'Hạ Long, Quảng Ninh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Thanh toán viện phí BHYT theo danh mục + chọn phòng dịch vụ & gói sàng lọc 4D/5D công khai',
    priceBreakdown: {
      normalBirth: '~3 – 6 triệu VNĐ (theo bảng giá BHYT + phòng yêu cầu 1–2 giường)',
      cSection: '~6 – 12 triệu VNĐ (tùy diện BHYT, thuốc tự nguyện & hạng phòng lưu viện)',
      extraServices: 'Hồi sức sơ sinh NICU đồng bộ, sàng lọc thính lực & tim bẩm sinh',
      updatedAt: '12/2026',
      officialUrl: 'https://sannhiquangninh.vn',
    },
    packages: ['Sinh thường / Sinh mổ hưởng BHYT', 'Khu phòng dịch vụ theo yêu cầu'],
    insuranceSupport:
      'Hưởng BHYT đúng tuyến & thông tuyến tỉnh nội trú đầy đủ quyền lợi.',
    includedItems: [
      'Theo dõi chuyển dạ, sinh thường/mổ đẻ, xử trí cấp cứu sản khoa & hồi sức sơ sinh (NICU) đồng bộ.',
      'Cơ sở vật chất khang trang, có lựa chọn phòng lưu viện 1–2 giường tiện nghi.',
      'Sàng lọc sơ sinh lấy máu gót chân, đo thính lực, tim bẩm sinh cho bé.',
    ],
    highlight:
      'Cơ sở Sản – Nhi hiện đại hàng đầu vùng Đông Bắc, mạnh cả Sản khoa lẫn Nhi sơ sinh.',
  },
  {
    id: 'hosp-snphutho',
    hospitalName: 'Bệnh viện Sản Nhi tỉnh Phú Thọ',
    region: 'Miền Bắc',
    province: 'Phú Thọ',
    city: 'Việt Trì, Phú Thọ',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Gói thai sản & sinh trọn gói bệnh viện – khách sạn linh hoạt, áp dụng BHYT & bảo lãnh',
    priceBreakdown: {
      normalBirth: '~8 – 14 triệu VNĐ (gói sinh & chăm sóc sau sinh tùy hạng phòng, chưa trừ BHYT)',
      cSection: '~12 – 20+ triệu VNĐ (bao gồm công mổ, phòng 2 giường chuẩn khách sạn & hậu sản)',
      extraServices: 'Gồm chiếu Plasma (Plamamed), xông sàn chậu, siêu âm tim/ổ bụng & sàng lọc 5 bệnh cho bé',
      updatedAt: '12/2026',
      officialUrl: 'https://sannhiphutho.com',
    },
    packages: ['Thai sản trọn gói tiêu chuẩn khách sạn', 'Sinh BHYT / Dịch vụ'],
    insuranceSupport:
      'Hỗ trợ thanh toán BHYT đúng quy định kết hợp bảo hiểm bảo lãnh viện phí.',
    includedItems: [
      'Khám thai theo lịch, phòng 2 giường điều hòa – tủ lạnh chuẩn khách sạn & phục vụ bữa ăn trong ngày.',
      'Giảm đau sau sinh/mổ, chiếu tia Plasma vết thương, xông phục hồi sàn chậu & massage vú.',
      'Bộ đồ sơ sinh vô khuẩn, tắm/massage bé, sàng lọc thính lực, 5 bệnh sơ sinh & siêu âm cho bé.',
    ],
    highlight:
      'Bệnh viện công chất lượng cao vận hành theo mô hình bệnh viện – khách sạn nổi tiếng khu vực Trung du Bắc Bộ.',
  },
  {
    id: 'hosp-psthaibinh',
    hospitalName: 'Bệnh viện Phụ sản Thái Bình',
    region: 'Miền Bắc',
    province: 'Thái Bình',
    city: 'TP. Thái Bình, Thái Bình',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Khu BHYT vài triệu · Khu dịch vụ trọn gói / phòng VIP: ~10–16 triệu tùy dịch vụ đi kèm',
    priceBreakdown: {
      normalBirth: '~2 – 5 triệu (khu BHYT) · ~8 – 12 triệu VNĐ (nếu chọn dịch vụ & phòng VIP)',
      cSection: '~5 – 8 triệu (khu BHYT) · ~12 – 16 triệu VNĐ (dịch vụ & phòng VIP)',
      extraServices: 'Giảm đau trong đẻ, phòng VIP phục vụ tận giường',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphusanthaibinh.vn',
    },
    packages: ['Sinh khu thường BHYT', 'Sinh dịch vụ & Phòng VIP'],
    insuranceSupport:
      'Áp dụng BHYT đúng tuyến và thông tuyến tỉnh nội trú theo biểu giá Bộ Y tế.',
    includedItems: [
      'Đội ngũ bác sĩ chuyên khoa sản tuyến tỉnh giàu kinh nghiệm xử trí các ca sinh thường/mổ.',
      'Khu dịch vụ phòng VIP khép kín có giảm đau trong đẻ và hỗ trợ chăm sóc tận phòng.',
      'Chăm sóc sơ sinh, tiêm phòng Viêm gan B và sàng lọc cơ bản cho bé.',
    ],
    highlight:
      'Địa chỉ chuyên khoa sản đầu ngành tại Thái Bình, chi phí dễ tiếp cận cho gia đình.',
  },

  // === MIỀN TRUNG ===
  {
    id: 'hosp-psthanhhoa',
    hospitalName: 'Bệnh viện Phụ sản Thanh Hóa',
    region: 'Miền Trung',
    province: 'Thanh Hóa',
    city: 'TP. Thanh Hóa, Thanh Hóa',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Chưa trừ BHYT: Sinh thường thực tế ~2–4 triệu · Sinh mổ thực tế ~6–15 triệu (tùy chọn dịch vụ)',
    priceBreakdown: {
      normalBirth: 'Viện phí gốc ~0,7–1,3 triệu · Thực tế kèm phòng dịch vụ/giảm đau ~2 – 4 triệu VNĐ',
      cSection: 'Viện phí gốc ~2,3–8 triệu · Thực tế kèm phòng/dịch vụ ~6 – 15 triệu VNĐ',
      extraServices: 'Chọn bác sĩ, giảm đau sản khoa, phòng yêu cầu, tắm bé (có BHYT giảm thêm)',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphusanthanhhoa.com.vn',
    },
    packages: ['Sinh thường / Sinh mổ BHYT', 'Dịch vụ tự chọn khi nhập viện'],
    insuranceSupport:
      'Hưởng BHYT đúng tuyến và thông tuyến nội trú rất tiết kiệm; dịch vụ tự nguyện tính theo danh mục.',
    includedItems: [
      'Đỡ sinh, phẫu thuật lấy thai & cấp cứu sản phụ khoa tuyến đầu tỉnh Thanh Hóa.',
      'Các tiện ích tự chọn thêm khi nhập viện: phòng dịch vụ, giảm đau trong đẻ, tắm bé.',
      'Tiêm phòng mũi đầu & sàng lọc sơ sinh theo hướng dẫn Bộ Y tế.',
    ],
    highlight:
      'Bệnh viện chuyên khoa hạng I của Thanh Hóa với mức chi phí công lập cực kỳ hợp lý.',
  },
  {
    id: 'hosp-snnghean',
    hospitalName: 'Bệnh viện Sản Nhi Nghệ An',
    region: 'Miền Trung',
    province: 'Nghệ An',
    city: 'TP. Vinh, Nghệ An',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh BHYT từ vài triệu; có Gói Thai sản trọn gói tuyến tỉnh hạng I (3 ngày thường / 5 ngày mổ)',
    priceBreakdown: {
      normalBirth: '~3 – 8 triệu VNĐ (kết hợp BHYT; gói dịch vụ trọn gói lưu viện 3 ngày theo bảng giá)',
      cSection: '~7 – 16 triệu VNĐ (tùy diện BHYT, chọn bác sĩ & gói trọn gói 5 ngày)',
      extraServices: 'Chọn bác sĩ/giờ mổ, đẻ không đau, chiếu tia Plasma & lấy máu gót chân bé',
      updatedAt: '12/2026',
      officialUrl: 'https://sannhinghean.vn',
    },
    packages: ['Sinh thường / Sinh mổ BHYT', 'Dịch vụ Thai sản trọn gói'],
    insuranceSupport:
      'Kết hợp thanh toán BHYT đúng quy định với dịch vụ thai sản trọn gói/yêu cầu.',
    includedItems: [
      'Chủ động chọn bác sĩ đỡ/mổ, áp dụng đẻ không đau gây tê ngoài màng cứng.',
      'Phòng lưu viện tiện nghi theo yêu cầu (3 ngày sinh thường / 5 ngày sinh mổ), chiếu tia Plasma.',
      'Sàng lọc sơ sinh lấy máu gót chân, chăm sóc bé toàn diện tại viện chuyên khoa Sản – Nhi.',
    ],
    highlight:
      'Bệnh viện chuyên khoa Sản – Nhi tuyến đầu khu vực Bắc Trung Bộ tại TP. Vinh.',
  },
  {
    id: 'hosp-twhue',
    hospitalName: 'Bệnh viện Trung ương Huế (Khu Yêu cầu & Quốc tế)',
    region: 'Miền Trung',
    province: 'TP. Huế',
    city: 'TP. Huế, Thừa Thiên Huế',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Khu Yêu cầu / Quốc tế: sinh thường ~8–10 triệu · sinh mổ ~13–15+ triệu · phòng ~1–2 triệu/ngày',
    priceBreakdown: {
      normalBirth: '~8 – 10 triệu VNĐ tại khu Yêu cầu / Quốc tế (khu BHYT thấp hơn nhiều)',
      cSection: '~13 – 15+ triệu VNĐ (tùy phẫu thuật yêu cầu & hạng phòng 1–2 giường)',
      extraServices: 'Đẻ không đau, chọn bác sĩ đỡ đẻ, phòng riêng 1–2 giường (~1–2 triệu/ngày)',
      updatedAt: '12/2026',
      officialUrl: 'https://bvtwhue.com.vn',
    },
    packages: ['Sinh khu thường (BHYT)', 'Khu Yêu cầu / Trung tâm Điều trị Quốc tế'],
    insuranceSupport:
      'Hỗ trợ thanh toán BHYT theo quy định hiện hành kết hợp dịch vụ tự chọn.',
    includedItems: [
      'Ekip bác sĩ Sản – Nhi tuyến trung ương khu vực miền Trung, mạnh về thai kỳ nguy cơ cao.',
      'Hỗ trợ đẻ không đau (gây tê ngoài màng cứng), chọn bác sĩ và phòng nghỉ riêng 1–2 giường.',
      'Chăm sóc hậu sản và sàng lọc sơ sinh đầy đủ trước khi xuất viện.',
    ],
    highlight:
      'Bệnh viện hạng đặc biệt tuyến cuối miền Trung với đội ngũ chuyên môn dày dạn kinh nghiệm.',
  },
  {
    id: 'hosp-psndanang',
    hospitalName: 'Bệnh viện Phụ sản – Nhi Đà Nẵng',
    region: 'Miền Trung',
    province: 'Đà Nẵng',
    city: 'Ngũ Hành Sơn, Đà Nẵng',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Viện phí cơ bản BHYT + phòng Khoa Tự nguyện (~500.000đ – 1.300.000đ/ngày tùy hạng phòng)',
    priceBreakdown: {
      normalBirth: '~3 – 7 triệu VNĐ (viện phí BHYT + phòng yêu cầu Khoa Tự nguyện)',
      cSection: '~7 – 14 triệu VNĐ (tùy diện BHYT, hạng phòng & dịch vụ tự nguyện thêm)',
      extraServices: 'Phòng dịch vụ Khoa Tự nguyện ~500k–1,3 triệu/ngày; hồi sức sơ sinh chuyên sâu',
      updatedAt: '12/2026',
      officialUrl: 'https://phusannhidanang.org.vn',
    },
    packages: ['Sinh khu BHYT thông thường', 'Khoa Phụ sản Tự nguyện'],
    insuranceSupport:
      'Áp dụng BHYT đúng tuyến & thông tuyến nội trú; phần phòng và dịch vụ tự nguyện tính riêng.',
    includedItems: [
      'Khám, theo dõi sinh và phẫu thuật sản khoa bởi các bác sĩ đầu ngành tại Đà Nẵng.',
      'Khu Tự nguyện sạch sẽ với đa dạng phòng 1–2 giường, có phòng gia đình.',
      'Sàng lọc sơ sinh, chăm sóc rốn, tắm bé và hồi sức sơ sinh chuyên sâu nếu cần.',
    ],
    highlight:
      'Địa chỉ tin cậy số 1 tại Đà Nẵng và các tỉnh miền Trung cho cả mẹ bầu thường lẫn ca sinh khó.',
  },
  {
    id: 'hosp-hoanmydn',
    hospitalName: 'Bệnh viện Hoàn Mỹ Đà Nẵng',
    region: 'Miền Trung',
    province: 'Đà Nẵng',
    city: 'Thanh Khê, Đà Nẵng',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Gói sinh con trọn gói tham khảo: ~8,7–16,9+ triệu (tùy sinh thường, sinh mổ & hạng phòng)',
    priceBreakdown: {
      normalBirth: '~8,7 – 13 triệu VNĐ (gói sinh thường trọn gói, có thể giảm thêm khi trừ BHYT)',
      cSection: '~12,5 – 16,9+ triệu VNĐ (gói sinh mổ trọn gói & lưu viện chăm sóc mẹ bé)',
      extraServices: 'Lớp tiền sản miễn phí, sàng lọc sơ sinh cơ bản & bảo hiểm bảo lãnh',
      updatedAt: '12/2026',
      officialUrl: 'https://hoanmydanang.com',
    },
    packages: ['Gói sinh thường trọn gói', 'Gói sinh mổ trọn gói', 'Gói khám thai'],
    insuranceSupport:
      'Khấu trừ trực tiếp BHYT phần thuộc danh mục + hỗ trợ bảo hiểm sức khỏe tư nhân liên kết.',
    includedItems: [
      'Các mốc khám thai, lớp học tiền sản miễn phí, phòng sinh vô khuẩn & bác sĩ Sản – Nhi đồng hành.',
      'Chăm sóc hậu sản cho mẹ và bé trong suốt thời gian lưu viện, tắm bé mỗi ngày.',
      'Sàng lọc sơ sinh cơ bản & hỗ trợ tư vấn nuôi con bằng sữa mẹ.',
    ],
    highlight:
      'Chi phí trọn gói rất dễ tiếp cận tại Đà Nẵng, thủ tục nhanh nhẹn không phải chờ đợi lâu.',
  },
  {
    id: 'hosp-khanhhoa',
    hospitalName: 'Bệnh viện Đa khoa tỉnh Khánh Hòa (Sản Dịch vụ)',
    region: 'Miền Trung',
    province: 'Khánh Hòa',
    city: 'Nha Trang, Khánh Hòa',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Viện phí Nhà nước có BHYT + phụ thu chọn bác sĩ & phòng dịch vụ Trung tâm Y tế theo yêu cầu',
    priceBreakdown: {
      normalBirth: '~2,5 – 6 triệu VNĐ (kết hợp BHYT & phòng dịch vụ theo yêu cầu)',
      cSection: '~6 – 13 triệu VNĐ (kết hợp BHYT + phí dịch vụ chọn ekip/phòng riêng)',
      extraServices: 'Chọn bác sĩ sản khoa, phòng dịch vụ khép kín; có thêm lựa chọn Vinmec Nha Trang cùng tỉnh',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienkhanhhoa.org.vn',
    },
    packages: ['Sinh thường / Sinh mổ BHYT', 'Bộ phận Sản Dịch vụ theo yêu cầu'],
    insuranceSupport:
      'Áp dụng đầy đủ BHYT đúng tuyến và thông tuyến tỉnh nội trú; phần dịch vụ đóng thêm theo niêm yết.',
    includedItems: [
      'Theo dõi thai kỳ, đỡ sinh & mổ đẻ tại bệnh viện đa khoa hạng I tuyến cuối tỉnh Khánh Hòa.',
      'Đăng ký chọn bác sĩ, chọn phòng dịch vụ riêng tại Trung tâm Dịch vụ Y tế.',
      'Sàng lọc sơ sinh & chăm sóc sau sinh phối hợp khoa Nhi tuyến tỉnh.',
    ],
    highlight:
      'Lựa chọn công lập uy tín và tiết kiệm hàng đầu tại Nha Trang – Khánh Hòa.',
  },

  // === MIỀN NAM & ĐBSCL ===
  {
    id: 'hosp-tudu',
    hospitalName: 'Bệnh viện Từ Dũ',
    region: 'Miền Nam',
    province: 'TP. Hồ Chí Minh',
    city: 'Quận 1, TP. Hồ Chí Minh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh thường + phòng dịch vụ: ~8–12 triệu · Sinh mổ (5 ngày): ~12–18 triệu (chưa trừ BHYT)',
    priceBreakdown: {
      normalBirth: '~8 – 12 triệu VNĐ (chưa trừ BHYT; tùy hạng phòng từ vài trăm nghìn đến 1–4 triệu/ngày)',
      cSection: '~12 – 18 triệu VNĐ (chưa trừ BHYT, lưu viện ~5 ngày; sanh thương gia cao hơn)',
      extraServices: 'Sanh gia đình (người thân vào phòng sanh), Sanh thương gia VIP, đẻ không đau',
      updatedAt: '12/2026',
      officialUrl: 'https://tudu.com.vn',
    },
    packages: ['Sanh thường / Sanh mổ BHYT', 'Sanh tiêu chuẩn / Gia đình / Thương gia'],
    insuranceSupport:
      'Áp dụng BHYT phần viện phí nội trú theo quy định; tiền phòng dịch vụ/thương gia và chọn bác sĩ tính thêm.',
    includedItems: [
      'Công sinh/mổ chủ động hoặc cấp cứu tại bệnh viện sản phụ khoa đầu ngành phía Nam.',
      'Tùy chọn Sanh gia đình (người thân vào phòng sinh cùng mẹ) hoặc Sanh thương gia phòng VIP.',
      'Da kề da sau sinh, sàng lọc sơ sinh & chăm sóc mẹ bé đúng chuẩn Bộ Y tế.',
    ],
    highlight:
      'Viện tuyến cuối phía Nam xử lý mọi tình huống sản khoa phức tạp, bảng giá công lập rõ ràng.',
  },
  {
    id: 'hosp-hungvuong',
    hospitalName: 'Bệnh viện Hùng Vương',
    region: 'Miền Nam',
    province: 'TP. Hồ Chí Minh',
    city: 'Quận 5, TP. Hồ Chí Minh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh thường dịch vụ: ~7–14 triệu · Sinh mổ: ~12–22 triệu (đẻ không đau phụ thu ~2–2,5 triệu)',
    priceBreakdown: {
      normalBirth: '~7 – 9 triệu (phòng tiêu chuẩn) · ~10 – 14 triệu VNĐ (phòng VIP)',
      cSection: '~12 – 16 triệu (lần đầu) · ~16 – 22 triệu VNĐ (vết mổ cũ / đa thai)',
      extraServices: 'Gây tê ngoài màng cứng đẻ không đau phụ thu ~2–2,5 triệu; chọn bác sĩ',
      updatedAt: '12/2026',
      officialUrl: 'https://bvhungvuong.vn',
    },
    packages: ['Sinh thường / Sinh mổ BHYT', 'Sinh dịch vụ / Phòng VIP'],
    insuranceSupport:
      'Hưởng BHYT đúng tuyến & thông tuyến nội trú theo quy định; dịch vụ yêu cầu chọn khi nhập viện.',
    includedItems: [
      'Đội ngũ bác sĩ Sản khoa giàu kinh nghiệm, phòng sanh gia đình cho bố vào đồng hành.',
      'Dịch vụ đẻ không đau, chọn bác sĩ phẫu thuật/đỡ sinh và phòng hậu sản từ tiêu chuẩn đến VIP.',
      'Chăm sóc rốn, tắm bé, sàng lọc sơ sinh (máu gót chân, thính lực, tim bẩm sinh).',
    ],
    highlight:
      'Ngang tầm tuyến cuối với Từ Dũ tại TP.HCM, quy trình nhập viện dịch vụ thân thiện, chi phí hợp lý.',
  },
  {
    id: 'hosp-mekong',
    hospitalName: 'Bệnh viện Phụ sản MêKông',
    region: 'Miền Nam',
    province: 'TP. Hồ Chí Minh',
    city: 'Tân Bình, TP. Hồ Chí Minh',
    type: 'Bán công / Chuyên khoa',
    priceReference:
      'Sinh thường trọn gói cơ bản: ~25–30 triệu · Sinh mổ (5 ngày): ~35–40 triệu',
    priceBreakdown: {
      normalBirth: '~25 – 30 triệu VNĐ (gồm công đỡ sinh & phòng lưu viện đơn/đôi)',
      cSection: '~35 – 40 triệu VNĐ (sinh mổ lần đầu, lưu viện khoảng 5 ngày)',
      extraServices: 'Phòng đơn/đôi yên tĩnh; bảo lãnh nhiều bảo hiểm thương mại',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienphusanmekong.com',
    },
    packages: ['Gói sinh thường chọn gói', 'Gói sinh mổ chọn gói'],
    insuranceSupport:
      'Liên kết bảo lãnh nhiều hãng bảo hiểm thương mại; lưu ý không áp dụng BHYT nhà nước.',
    includedItems: [
      'Chi phí đỡ sinh / phẫu thuật, gây mê hồi sức và tiền phòng lưu viện (phòng đơn/đôi yên tĩnh).',
      'Theo dõi chuyển dạ sát sao, chăm sóc hậu sản mẹ & bé hàng ngày bởi nữ hộ sinh chuyên sản.',
      'Sàng lọc sơ sinh, tiêm phòng mũi đầu và hướng dẫn mẹ chăm bé sơ sinh.',
    ],
    highlight:
      'Bệnh viện chuyên Sản tách từ cơ sở y tế ĐH Y Dược cũ, đỡ đông đúc hơn viện công lớn nhưng chuyên môn sâu.',
  },
  {
    id: 'hosp-aih-fv',
    hospitalName: 'BV Quốc tế Mỹ (AIH) & BV FV Thomson',
    region: 'Miền Nam',
    province: 'TP. Hồ Chí Minh',
    city: 'TP. Thủ Đức & Quận 7, TP. Hồ Chí Minh',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'FV Thomson: ~19,5–41+ triệu (thường) / ~26–55+ triệu (mổ) · AIH: ~50–100+ triệu tùy hạng phòng',
    priceBreakdown: {
      normalBirth: 'FV ~19,5 – 41+ triệu · AIH ~50 – 80+ triệu VNĐ (tùy gói phòng chuẩn / Suite)',
      cSection: 'FV ~26 – 55+ triệu · AIH ~65 – 100+ triệu VNĐ (bao gồm hạng VVIP ở cữ)',
      extraServices: 'Phòng sinh LDR, chăm sóc 1:1, FV gói Bạch Kim gồm chăm tại nhà & sàng lọc 73 bệnh',
      updatedAt: '12/2026',
      officialUrl: 'https://www.fvhospital.com',
    },
    packages: ['FV: Tiêu chuẩn / Gia đình / Bạch Kim', 'AIH: Sinh JCI / Ở cữ VVIP'],
    insuranceSupport:
      'Bảo lãnh viện phí quốc tế & thương mại đa dạng (chủ yếu không dùng BHYT nhà nước trừ diện chuyển cấp cứu).',
    includedItems: [
      'Tiêu chuẩn chất lượng JCI quốc tế: phòng sinh LDR, da kề da 100% và chăm sóc 1:1.',
      'Thực đơn dinh dưỡng thiết kế riêng cho sản phụ bởi chuyên gia tiết chế.',
      'Gói cao cấp có sàng lọc sơ sinh mở rộng (nhiều bệnh bẩm sinh), chăm sóc tại nhà & bảo hiểm bé.',
    ],
    highlight:
      'Trải nghiệm sinh nở nghỉ dưỡng 5 sao tại TP.HCM, quy trình y khoa chuẩn Mỹ/Pháp.',
  },
  {
    id: 'hosp-hanhphuc',
    hospitalName: 'Bệnh viện Quốc tế Hạnh Phúc',
    region: 'Miền Nam',
    province: 'Bình Dương',
    city: 'Thuận An, Bình Dương (giáp TP. Thủ Đức) & Q.1 TP.HCM',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường: ~30–50+ triệu · Sinh mổ: ~50–80+ triệu (gói An Nhiên, Cát Tường, Như Ý)',
    priceBreakdown: {
      normalBirth: '~30 – 50+ triệu VNĐ (tùy chọn gói An Nhiên, Cát Tường hoặc Như Ý)',
      cSection: '~50 – 80+ triệu VNĐ (gồm công mổ, phòng lưu viện chuẩn Singapore & chăm sóc toàn diện)',
      extraServices: 'Chăm bé 24/7, massage kích sữa, phục hồi sàn chậu & sàng lọc sơ sinh mở rộng',
      updatedAt: '12/2026',
      officialUrl: 'https://www.hanhphuchospital.com',
    },
    packages: ['Gói An Nhiên / Cát Tường / Như Ý', 'Theo dõi thai kỳ + sinh trọn gói'],
    insuranceSupport:
      'Bảo lãnh viện phí trực tiếp với hầu hết bảo hiểm sức khỏe tư nhân cao cấp & quốc tế.',
    includedItems: [
      'Dịch vụ chuẩn Singapore: phòng sinh/hậu sản sang trọng, giường người thân đi cùng.',
      'Chăm sóc bé 24/7 khi mẹ nghỉ, massage thông tắc tia sữa, phục hồi sàn chậu cho mẹ.',
      'Sàng lọc sơ sinh toàn diện, bác sĩ Sản – Nhi thăm khám riêng từng phòng.',
    ],
    highlight:
      'Thương hiệu sản – nhi quốc tế chuẩn Singapore hàng đầu phía Nam với dịch vụ chăm sóc mẹ và bé tỉ mỉ.',
  },
  {
    id: 'hosp-becamex-columbia',
    hospitalName: 'BV Quốc tế Becamex & Columbia Asia Bình Dương',
    region: 'Miền Nam',
    province: 'Bình Dương',
    city: 'Thuận An, Bình Dương',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Becamex: sinh thường dịch vụ ~22,5 triệu+ · sinh mổ ~33,5 triệu+ (chưa gồm tiền phòng ~420k–1,2 triệu/ngày)',
    priceBreakdown: {
      normalBirth: 'Becamex ~22,5+ triệu VNĐ (chưa gồm tiền phòng; phòng riêng từ ~1,2 triệu/ngày)',
      cSection: 'Becamex ~33,5+ triệu VNĐ (tùy gói & chỉ định mổ; Columbia Asia báo giá theo kỳ ưu đãi)',
      extraServices: 'Phòng 3–4 giường (~420k/ngày), 2 giường (~600k/ngày), 1 giường (~1,2 triệu/ngày)',
      updatedAt: '12/2026',
      officialUrl: 'https://bih.vn',
    },
    packages: ['Gói sinh dịch vụ tiêu chuẩn / phòng riêng', 'Ưu đãi theo nhóm (Columbia)'],
    insuranceSupport:
      'Hỗ trợ bảo lãnh viện phí nhiều hãng bảo hiểm thương mại; liên hệ trực tiếp quầy BHYT từng viện.',
    includedItems: [
      'Khám, theo dõi sinh & phẫu thuật sản khoa tại cơ sở tư nhân lớn nhất Bình Dương.',
      'Tùy chọn đa dạng hạng phòng từ 3–4 giường đến phòng đơn riêng tư tiện nghi.',
      'Chăm sóc bé sơ sinh, tiêm ngừa mũi đầu & sàng lọc gót chân cơ bản.',
    ],
    highlight:
      'Tiện lợi cho gia đình làm việc tại Bình Dương, cơ sở vật chất hiện đại không cần di chuyển xa vào nội thành TP.HCM.',
  },
  {
    id: 'hosp-auco-dongnai',
    hospitalName: 'Bệnh viện Phụ sản Âu Cơ (Biên Hòa)',
    region: 'Miền Nam',
    province: 'Đồng Nai',
    city: 'TP. Biên Hòa, Đồng Nai',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường trọn gói ~10 triệu · Sinh mổ lần đầu ~18 triệu (chia Gói Bạc / Kim Cương)',
    priceBreakdown: {
      normalBirth: '~10 triệu VNĐ (đã gồm tiền phòng & thuốc cơ bản)',
      cSection: '~18 triệu VNĐ (sinh mổ lần đầu; mổ lần sau chênh lệch nhẹ)',
      extraServices: 'Có gói khám thai xuyên suốt ~13,5 triệu VNĐ; nâng cấp Gói Kim Cương thêm tiện ích',
      updatedAt: '12/2026',
      officialUrl: 'https://benhvienauco.com.vn',
    },
    packages: ['Gói Sinh Bạc / Gói Kim Cương', 'Gói khám thai theo Tam cá nguyệt'],
    insuranceSupport:
      'Liên hệ bộ phận chăm sóc khách hàng của viện để áp dụng bảo lãnh bảo hiểm & BHYT theo danh mục.',
    includedItems: [
      'Hoạt động theo mô hình bệnh viện – khách sạn chuyên sâu Sản Phụ & Nhi khoa tại Biên Hòa.',
      'Bao gồm phòng lưu viện, công đỡ/mổ, thuốc cơ bản và theo dõi hậu sản.',
      'Dịch vụ chăm sóc mẹ & bé sau sinh chu đáo, không gian gọn gàng ấm cúng.',
    ],
    highlight:
      'Bệnh viện chuyên sản tư nhân nổi tiếng hàng đầu tại Đồng Nai với mức chi phí trọn gói mềm.',
  },
  {
    id: 'hosp-hoanmy-dongnai',
    hospitalName: 'Bệnh viện Quốc tế Hoàn Mỹ Đồng Nai',
    region: 'Miền Nam',
    province: 'Đồng Nai',
    city: 'TP. Biên Hòa, Đồng Nai',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Gói tiêu chuẩn: thường ~8 triệu / mổ ~12,5 triệu · Gói toàn diện: thường ~10,5+ triệu / mổ ~16,9+ triệu',
    priceBreakdown: {
      normalBirth: '~8 triệu (Gói tiêu chuẩn) · ~10,5+ triệu VNĐ (Gói toàn diện)',
      cSection: '~12,5 triệu (Gói tiêu chuẩn) · ~16,9+ triệu VNĐ (Gói toàn diện)',
      extraServices: 'Giảm đau đẻ < 2 triệu · Yêu cầu BS ~2 triệu · Phòng sinh gia đình > 1 triệu',
      updatedAt: '12/2026',
      officialUrl: 'https://hoanmydongnai.com',
    },
    packages: ['Gói Tiêu chuẩn (Sinh thường / Mổ)', 'Gói Toàn diện'],
    insuranceSupport:
      'Áp dụng BHYT phần danh mục quy định + Bảo lãnh viện phí bảo hiểm thương mại.',
    includedItems: [
      'Gồm công sinh/mổ, phòng lưu viện, da kề da sau sinh và tiêm ngừa sơ sinh.',
      'Chăm sóc tắm bé hàng ngày, khám Sản – Nhi theo lịch trong thời gian lưu viện.',
      'Tùy chọn linh hoạt thêm đẻ không đau, phòng sinh gia đình hoặc chọn bác sĩ.',
    ],
    highlight:
      'Chi phí minh bạch nhiều phân khúc tại Biên Hòa – Đồng Nai, dịch vụ ổn định thuộc tập đoàn Hoàn Mỹ.',
  },
  {
    id: 'hosp-cantho',
    hospitalName: 'Bệnh viện Phụ sản Thành phố Cần Thơ',
    region: 'Miền Nam',
    province: 'Cần Thơ',
    city: 'Ninh Kiều, TP. Cần Thơ (ĐBSCL)',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Gói mổ trọn gói (5 ngày): ~20,1–28,7 triệu (sinh thường thấp hơn nhiều; giảm đau ~1–2,2 triệu)',
    priceBreakdown: {
      normalBirth: 'Thấp hơn gói mổ đáng kể; có bảng giá sinh trọn gói cơ bản & cao cấp (có/không BHYT)',
      cSection: '~20,1 – 28,7 triệu VNĐ (gói 5 ngày gồm phòng dịch vụ, phẫu thuật, ăn uống & sàng lọc)',
      extraServices: 'Giảm đau sản khoa ~1–2,2 triệu; xông thảo dược vùng kín & Yoga bầu miễn phí',
      updatedAt: '12/2026',
      officialUrl: 'https://bvphusanct.com.vn',
    },
    packages: [
      'Sinh thường / Sinh mổ BHYT',
      'Dịch vụ sinh trọn gói (Cơ bản / Cao cấp)',
    ],
    insuranceSupport:
      'Hưởng BHYT đúng tuyến & thông tuyến nội trú; hỗ trợ tính gói sinh có BHYT rõ ràng.',
    includedItems: [
      'Công sinh/mổ, phòng nội trú 5 ngày tiện nghi và suất ăn cho sản phụ.',
      'Xét nghiệm cận lâm sàng, sàng lọc sơ sinh, chăm sóc mẹ bé & xông thảo dược vùng kín.',
      'Các lớp Yoga bầu & Tiền sản miễn phí hướng dẫn mẹ chuẩn bị vượt cạn.',
    ],
    highlight:
      'Bệnh viện chuyên khoa Sản tuyến cuối Đồng bằng sông Cửu Long với gói sinh trọn gói minh bạch giá.',
  },
];

/** Extract distinct provinces/cities belonging to the selected region */
export function getProvincesForRegion(
  region: 'all' | HospitalRegion,
  hospitals: HospitalMaternityPackageInfo[] = HOSPITAL_MATERNITY_PACKAGES
): { province: string; count: number }[] {
  const filtered = region === 'all' ? hospitals : hospitals.filter((h) => h.region === region);
  const map = new Map<string, number>();
  for (const h of filtered) {
    map.set(h.province, (map.get(h.province) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([province, count]) => ({ province, count }));
}

/** Merge real-time Firebase rate updates onto local hospital packages */
export function mergeHospitalPackagesWithLiveRates(
  baseList: HospitalMaternityPackageInfo[],
  feed: LiveHospitalRatesFeed | null
): HospitalMaternityPackageInfo[] {
  if (!feed?.rates) return baseList;
  return baseList.map((hosp) => {
    const override = feed.rates[hosp.id];
    if (!override) return hosp;
    return {
      ...hosp,
      priceBreakdown: {
        ...hosp.priceBreakdown,
        normalBirth: override.normalBirth ?? hosp.priceBreakdown.normalBirth,
        cSection: override.cSection ?? hosp.priceBreakdown.cSection,
        extraServices: override.extraServices ?? hosp.priceBreakdown.extraServices,
        updatedAt: override.updatedAt ?? hosp.priceBreakdown.updatedAt,
        promoNote: override.promoNote ?? hosp.priceBreakdown.promoNote,
      },
    };
  });
}
