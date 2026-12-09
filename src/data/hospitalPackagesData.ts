export type HospitalRegion =
  | 'Miền Bắc'
  | 'Miền Trung'
  | 'Miền Nam'
  | 'Toàn quốc';

export type HospitalTier =
  | 'Công lập tuyến đầu'
  | 'Tư nhân & Quốc tế'
  | 'Bán công / Chuyên khoa';

export interface HospitalMaternityPackageInfo {
  id: string;
  hospitalName: string;
  region: HospitalRegion;
  city: string;
  type: HospitalTier;
  priceReference: string;
  packages: string[];
  insuranceSupport: string;
  includedItems: string[];
  highlight: string;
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
  // === HỆ THỐNG TOÀN QUỐC (BẮC - TRUNG - NAM) ===
  {
    id: 'hosp-vinmec',
    hospitalName: 'Hệ thống Y tế Vinmec',
    region: 'Toàn quốc',
    city: 'Hà Nội, Hải Phòng, Hạ Long, Đà Nẵng, Nha Trang, TP.HCM, Phú Quốc',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường thai đơn: ~27–52 triệu · Sinh mổ: ~35–84 triệu (tùy mốc tuần đăng ký & số lần mổ cũ)',
    packages: [
      'Gói 12 tuần / 27 tuần / 36 tuần',
      'Gói chuyển dạ',
      'Gói thai đôi',
    ],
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
    city: 'Hà Nội & TP.HCM',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Trọn gói từ ~35–80+ triệu (tùy gói 12, 22, 27, 32, 36 tuần / gói sinh & hạng phòng tiêu chuẩn hay VIP)',
    packages: [
      'Gói theo tuần: 12, 22, 27, 32, 36 tuần',
      'Gói chuyển dạ (sinh thường / sinh mổ)',
    ],
    insuranceSupport:
      'Áp dụng BHYT đúng quy định + Bảo lãnh viện phí liên kết nhiều bảo hiểm sức khỏe thương mại.',
    includedItems: [
      'Khám thai với chuyên gia Sản khoa, siêu âm 4D/5D, xét nghiệm OGTT tiểu đường, liên cầu khuẩn GBS & monitoring.',
      'Đẻ không đau, da kề da ngay sau sinh, bố cắt rốn cho bé, lớp học tiền sản miễn phí.',
      'Phòng lưu viện chuẩn khách sạn, cơm cữ phục vụ tận giường, chiếu tia Plasma vết thương & sàng lọc gót chân bé.',
    ],
    highlight:
      'Quy tụ nhiều Giáo sư/Bác sĩ đầu ngành Sản & Hỗ trợ sinh sản (IVF), nổi bật xử lý thai kỳ nguy cơ cao.',
  },

  // === MIỀN BẮC ===
  {
    id: 'hosp-pstw',
    hospitalName: 'Bệnh viện Phụ sản Trung ương (Viện C)',
    region: 'Miền Bắc',
    city: 'Hà Nội',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Tạm ứng khu thường (BHYT): ~3–5 triệu · Khu sinh mổ / dịch vụ yêu cầu: ~10–20 triệu (quyết toán khi ra viện)',
    packages: [
      'Sinh thường / Sinh mổ khu BHYT',
      'Gói sinh dịch vụ theo yêu cầu / Chọn bác sĩ',
    ],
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
    city: 'Hà Nội (Đê La Thành & các cơ sở)',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Khu dịch vụ D3–D5: sinh thường ~10–15 triệu · sinh mổ ~15–25 triệu (tạm ứng ~15–30 triệu; chọn BS riêng ~6–13 triệu)',
    packages: [
      'Sinh khoa Thường (Khu A — BHYT)',
      'Sinh tự nguyện / Dịch vụ trọn gói (Khu D3, D4, D5)',
    ],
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
    city: 'Hà Nội',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Gói sinh trọn gói: ~31–58 triệu · Gói theo dõi thai sản từ đầu + sinh: ~38–64+ triệu',
    packages: [
      'Thai sản trọn gói (khám định kỳ + sinh)',
      'Gói sinh con trọn gói (thai đơn / thai đôi)',
    ],
    insuranceSupport:
      'Bảo lãnh viện phí với hầu hết các hãng bảo hiểm quốc tế & bảo hiểm sức khỏe cao cấp trong nước.',
    includedItems: [
      'Khám thai 1-1 với bác sĩ Sản khoa đào tạo chuẩn Pháp/quốc tế, đầy đủ siêu âm & xét nghiệm.',
      'Phòng sinh hiện đại kết hợp theo dõi chuyển dạ & sinh tại chỗ (LDR), gây tê giảm đau 24/7.',
      'Chăm sóc hậu sản chuẩn châu Âu, hướng dẫn nuôi con bằng sữa mẹ & khám Nhi kiểm tra trước xuất viện.',
    ],
    highlight:
      'Uy tín lâu đời tại Hà Nội về trải nghiệm sinh tự nhiên nhẹ nhàng, ít can thiệp không cần thiết.',
  },
  {
    id: 'hosp-thucuc',
    hospitalName: 'Bệnh viện Đa khoa Quốc tế Thu Cúc (TCI)',
    region: 'Miền Bắc',
    city: 'Hà Nội (Thụy Khuê, Trần Duy Hưng, Đại Từ)',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường: ~20–35 triệu · Sinh mổ: ~35–60 triệu (tùy mốc tuần 8, 12, 22, 32 hay chuyển dạ)',
    packages: [
      'Thai sản trọn gói từ tuần 8 / 12 / 22 / 27 / 32 / 36',
      'Gói chuyển dạ',
    ],
    insuranceSupport:
      'Áp dụng BHYT + Bảo lãnh viện phí trực tiếp nhiều bảo hiểm thương mại (giảm đáng kể chi phí thực đóng).',
    includedItems: [
      'Trọn bộ khám thai, siêu âm 5D, xét nghiệm máu, nước tiểu, sàng lọc tiểu đường, GBS & lớp học tiền sản.',
      'Chọn bác sĩ theo yêu cầu, đẻ không đau, da kề da với bố/mẹ, kẹp dây rốn chậm.',
      'Chiếu tia Plasma vết mổ/khâu, xông hơi phục hồi, cơm cữ ngon & bộ ảnh/video nhật ký vượt cạn.',
    ],
    highlight:
      'Chi phí tầm trung hợp lý, hay có ưu đãi theo tháng và chăm sóc điều dưỡng nhẹ nhàng chu đáo.',
  },
  {
    id: 'hosp-hongngoc',
    hospitalName: 'Bệnh viện Đa khoa Hồng Ngọc',
    region: 'Miền Bắc',
    city: 'Hà Nội (Phúc Trường Minh, Yên Ninh)',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Từ ~25–60 triệu tùy gói (Gói An tâm / Thai sản trọn gói, sinh thường hoặc sinh mổ & hạng phòng)',
    packages: [
      'Gói Thai sản trọn gói (theo các mốc tuần)',
      'Gói Sinh An tâm',
    ],
    insuranceSupport:
      'Hỗ trợ đồng thời BHYT và bảo lãnh viện phí các công ty bảo hiểm nhân thọ/phi nhân thọ.',
    includedItems: [
      'Khám thai, siêu âm màu đa chiều, xét nghiệm sàng lọc định kỳ suốt thai kỳ.',
      'Phòng sinh hiện đại, đẻ không đau, da kề da và cắt rốn chậm cho trẻ sơ sinh.',
      'Phòng lưu viện kiểu bệnh viện – khách sạn xanh mát, chăm bé 24/24 khi mẹ cần nghỉ ngơi & sàng lọc sơ sinh.',
    ],
    highlight:
      'Không gian sang trọng, thoáng mát đặc biệt tại cơ sở Phúc Trường Minh, điều dưỡng hỗ trợ mẹ rất sát.',
  },
  {
    id: 'hosp-phuongdong',
    hospitalName: 'Bệnh viện Đa khoa Phương Đông',
    region: 'Miền Bắc',
    city: 'Hà Nội (Cổ Nhuế)',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      '~20–50 triệu tùy mốc tuần đăng ký, phương pháp sinh & chương trình ưu đãi hàng tháng',
    packages: [
      'Gói thai sản từ tuần 12 / 22 / 28 / 36',
      'Gói chuyển dạ',
    ],
    insuranceSupport:
      'Thanh toán BHYT đúng tuyến/thông tuyến + Bảo lãnh viện phí bảo hiểm sức khỏe tư nhân.',
    includedItems: [
      'Đầy đủ lịch khám thai, siêu âm, xét nghiệm trước sinh và học tiền sản.',
      'Gây tê ngoài màng cứng, chọn giờ/bác sĩ theo yêu cầu, lưu khoảnh khắc vượt cạn.',
      'Phòng nghỉ dưỡng rộng rãi nhìn ra khuôn viên cây xanh, chiếu Plasma, xông vùng kín & cơm cữ 4 bữa/ngày.',
    ],
    highlight:
      'Khuôn viên rộng như khu nghỉ dưỡng, chi phí cạnh tranh với nhiều quyền lợi cộng thêm cho gia đình.',
  },
  {
    id: 'hosp-pshaiphong',
    hospitalName: 'Bệnh viện Phụ sản Hải Phòng',
    region: 'Miền Bắc',
    city: 'Hải Phòng',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh thường cơ bản (3 ngày): ~4,5 triệu · Sinh mổ & chọn phòng dịch vụ/chăm sóc 24/24 (~650k/ngày) tính thêm theo bảng giá',
    packages: [
      'Sinh thường / Sinh mổ BHYT',
      'Dịch vụ chọn phòng & chăm sóc mẹ-bé toàn diện',
    ],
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
    city: 'Hạ Long, Quảng Ninh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Thu viện phí theo danh mục kỹ thuật BHYT; khám 4D/5D, sàng lọc & phòng yêu cầu thu theo bảng giá niêm yết công khai',
    packages: [
      'Sinh thường / Sinh mổ hưởng BHYT',
      'Khu phòng dịch vụ theo yêu cầu',
    ],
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

  // === MIỀN TRUNG ===
  {
    id: 'hosp-twhue',
    hospitalName: 'Bệnh viện Trung ương Huế (Khu Yêu cầu & Quốc tế)',
    region: 'Miền Trung',
    city: 'TP. Huế',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Khu Yêu cầu / Quốc tế: sinh thường ~8–10 triệu · sinh mổ ~13–15+ triệu · phòng 1–2 giường ~1–2 triệu/ngày',
    packages: [
      'Sinh khu thường (BHYT)',
      'Sinh khu Yêu cầu / Trung tâm Điều trị Quốc tế',
    ],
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
    city: 'Đà Nẵng',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Viện phí cơ bản theo BHYT + phòng dịch vụ Khoa Tự nguyện (~500.000đ – 1.300.000đ/ngày tùy hạng phòng)',
    packages: [
      'Sinh khu BHYT thông thường',
      'Khoa Phụ sản Tự nguyện (chọn phòng & dịch vụ)',
    ],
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
    city: 'Đà Nẵng',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Gói sinh con trọn gói tham khảo: ~8,7–16,9+ triệu (tùy sinh thường, sinh mổ & hạng phòng lựa chọn)',
    packages: [
      'Gói sinh thường trọn gói',
      'Gói sinh mổ trọn gói',
      'Gói khám thai theo Tam cá nguyệt',
    ],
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

  // === MIỀN NAM & ĐBSCL ===
  {
    id: 'hosp-tudu',
    hospitalName: 'Bệnh viện Từ Dũ',
    region: 'Miền Nam',
    city: 'TP. Hồ Chí Minh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh thường dịch vụ + phòng: ~8–12 triệu · Sinh mổ (5 ngày): ~12–18 triệu (chưa trừ BHYT); phòng 1–4 triệu/ngày',
    packages: [
      'Sanh thường / Sanh mổ BHYT',
      'Gói Sanh tiêu chuẩn (~3 ngày) / Sanh gia đình / Sanh thương gia',
    ],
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
    city: 'TP. Hồ Chí Minh',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Sinh thường dịch vụ: ~7–14 triệu · Sinh mổ: ~12–22 triệu (đẻ không đau phụ thu ~2–2,5 triệu; áp dụng BHYT)',
    packages: [
      'Sinh thường / Sinh mổ BHYT',
      'Sinh dịch vụ / Phòng VIP & Gây tê ngoài màng cứng',
    ],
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
    city: 'TP. Hồ Chí Minh',
    type: 'Bán công / Chuyên khoa',
    priceReference:
      'Sinh thường trọn gói cơ bản: ~25–30 triệu · Sinh mổ (5 ngày): ~35–40 triệu',
    packages: [
      'Gói sinh thường chọn gói (phòng đơn/đôi)',
      'Gói sinh mổ chọn gói',
    ],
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
    id: 'hosp-hanhphuc',
    hospitalName: 'Bệnh viện Quốc tế Hạnh Phúc',
    region: 'Miền Nam',
    city: 'Bình Dương & TP. Hồ Chí Minh',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'Sinh thường: ~30–50+ triệu · Sinh mổ: ~50–80+ triệu (chia các gói An Nhiên, Cát Tường, Như Ý)',
    packages: [
      'Gói An Nhiên / Cát Tường / Như Ý',
      'Gói theo dõi thai kỳ + sinh trọn gói',
    ],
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
    id: 'hosp-aih-fv',
    hospitalName: 'BV Quốc tế Mỹ (AIH) & BV FV Thomson',
    region: 'Miền Nam',
    city: 'TP. Hồ Chí Minh',
    type: 'Tư nhân & Quốc tế',
    priceReference:
      'FV Thomson: ~19,5–41+ triệu (sinh thường) / ~26–55+ triệu (sinh mổ) · AIH: ~50–100+ triệu tùy hạng phòng',
    packages: [
      'FV Thomson: Gói sinh tiêu chuẩn / Gia đình / Bạch Kim',
      'AIH: Gói sinh JCI / Nghỉ dưỡng ở cữ VVIP',
    ],
    insuranceSupport:
      'Bảo lãnh viện phí quốc tế & thương mại đa dạng (chủ yếu không dùng BHYT nhà nước trừ diện chuyển cấp cứu).',
    includedItems: [
      'Tiêu chuẩn chất lượng JCI quốc tế: phòng sinh LDR, da kề da 100% và chăm sóc 1:1.',
      'Thực đơn dinh dưỡng thiết kế riêng cho sản phụ bởi chuyên gia tiết chế.',
      'Gói cao cấp có sàng lọc sơ sinh mở rộng (nhiều bệnh bẩm sinh), chăm sóc sau sinh tại nhà & bảo hiểm bé.',
    ],
    highlight:
      'Trải nghiệm sinh nở nghỉ dưỡng 5 sao tại TP.HCM, quy trình y khoa chuẩn Mỹ/Pháp.',
  },
  {
    id: 'hosp-cantho',
    hospitalName: 'Bệnh viện Phụ sản Thành phố Cần Thơ',
    region: 'Miền Nam',
    city: 'Cần Thơ (Miền Tây / ĐBSCL)',
    type: 'Công lập tuyến đầu',
    priceReference:
      'Gói mổ lấy thai trọn gói (5 ngày): ~20,1–28,7 triệu (sinh thường thấp hơn đáng kể; giảm đau ~1–2,2 triệu)',
    packages: [
      'Sinh thường / Sinh mổ BHYT',
      'Dịch vụ sinh trọn gói (Cơ bản / Cao cấp, có hoặc không BHYT)',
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
