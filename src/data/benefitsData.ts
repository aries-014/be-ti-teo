export interface MaternityInsuranceInfo {
  id: string;
  title: string;
  badge: string;
  badgeTone: 'required' | 'recommended' | 'timing';
  whoNeeds: string;
  contributionRule: string;
  benefits: string[];
  importantNote: string;
}

export interface MaternityVaccineInfo {
  id: string;
  name: string;
  timingLabel: string;
  status: 'essential' | 'recommended' | 'avoid_pregnant';
  doses: string;
  protection: string;
  notes: string;
}

export interface HospitalMaternityPackageInfo {
  id: string;
  hospitalName: string;
  region: string;
  type: 'Công lập tuyến đầu' | 'Tư nhân & Quốc tế';
  packages: string[];
  insuranceSupport: string;
  includedItems: string[];
  highlight: string;
}

export const MATERNITY_INSURANCES: MaternityInsuranceInfo[] = [
  {
    id: 'ins-bhyt',
    title: 'Bảo hiểm Y tế (BHYT)',
    badge: 'Nên có bắt buộc',
    badgeTone: 'required',
    whoNeeds: 'Mọi mẹ bầu (qua công ty hoặc tự mua BHYT hộ gia đình).',
    contributionRule:
      'Đóng liên tục để hưởng quyền lợi ngay khi khám thai và nhập viện sinh; nếu lần đầu tham gia hoặc gián đoạn > 3 tháng thì thẻ có hiệu lực sau 30 ngày.',
    benefits: [
      'Chi trả 80%–100% chi phí trong danh mục BHYT khi khám thai định kỳ và sinh thường/sinh mổ đúng tuyến.',
      'Thông tuyến tỉnh điều trị nội trú: sinh con nội trú tại bệnh viện tuyến tỉnh hoặc bệnh viện tư có ký BHYT vẫn được hưởng theo tỷ lệ đúng tuyến trên phần viện phí BHYT.',
      'Bé sơ sinh được cấp thẻ BHYT trẻ em dưới 6 tuổi miễn phí để khám chữa bệnh tại các cơ sở công lập.',
    ],
    importantNote:
      'Luôn mang CCCD/VNeID gắn thẻ BHYT khi đi khám thai và làm thủ tục nhập viện sinh để được trừ trực tiếp vào viện phí.',
  },
  {
    id: 'ins-bhxh-mom',
    title: 'Bảo hiểm Xã hội (BHXH) — Chế độ thai sản của Mẹ',
    badge: 'Quyền lợi tiền mặt lớn',
    badgeTone: 'required',
    whoNeeds: 'Lao động nữ đóng BHXH bắt buộc tại doanh nghiệp/đơn vị.',
    contributionRule:
      'Đóng BHXH đủ từ 6 tháng trở lên trong vòng 12 tháng trước khi sinh con (có thể cộng dồn nhiều nơi làm việc, kể cả đã nghỉ việc trước khi sinh).',
    benefits: [
      'Nghỉ việc hưởng chế độ thai sản 06 tháng (tối đa 2 tháng trước sinh; sinh đôi trở lên cộng thêm 01 tháng mỗi bé từ bé thứ 2).',
      'Tiền trợ cấp hàng tháng bằng 100% mức bình quân tiền lương đóng BHXH của 6 tháng liền kề trước khi nghỉ.',
      'Trợ cấp một lần khi sinh con bằng 02 lần mức lương cơ sở / mức tham chiếu tại tháng sinh cho mỗi con.',
      'Nghỉ dưỡng sức phục hồi sau sinh từ 5–10 ngày (hưởng 30% mức tham chiếu/ngày) nếu sức khỏe yếu sau kỳ nghỉ.',
    ],
    importantNote:
      'Nếu mang thai phải nghỉ dưỡng theo chỉ định bác sĩ có xác nhận của cơ sở khám bệnh, điều kiện có thể giảm còn đóng đủ từ 3 tháng trong 12 tháng trước sinh (khi đã có tổng >= 12 tháng đóng BHXH).',
  },
  {
    id: 'ins-bhxh-dad',
    title: 'Bảo hiểm Xã hội (BHXH) — Chế độ Bố nghỉ chăm vợ sinh',
    badge: 'Quyền lợi của Bố',
    badgeTone: 'recommended',
    whoNeeds: 'Người chồng đang tham gia đóng BHXH bắt buộc tại thời điểm vợ sinh.',
    contributionRule:
      'Đang đóng BHXH bắt buộc; nộp giấy chứng sinh bản sao có chứng thực/trích sao cho bộ phận nhân sự trong vòng 60 ngày đầu sau sinh.',
    benefits: [
      'Nghỉ 05 ngày làm việc nếu vợ sinh thường 1 con.',
      'Nghỉ 07 ngày làm việc nếu vợ sinh mổ hoặc sinh con dưới 32 tuần tuổi.',
      'Nghỉ 10 ngày làm việc nếu vợ sinh đôi (từ sinh ba trở lên cộng thêm 3 ngày/bé); nghỉ 14 ngày làm việc nếu vợ sinh đôi phải phẫu thuật.',
    ],
    importantNote:
      'Bố có thể chia làm nhiều đợt nghỉ trong 60 ngày đầu sau sinh và được Quỹ BHXH trả trợ cấp cho những ngày nghỉ này.',
  },
  {
    id: 'ins-commercial',
    title: 'Bảo hiểm Thai sản Tự nguyện / Sức khỏe Thương mại',
    badge: 'Mua trước khi mang bầu',
    badgeTone: 'timing',
    whoNeeds:
      'Mẹ dự định sinh tại bệnh viện tư/quốc tế (Vinmec, Tâm Anh, Hồng Ngọc, Thu Cúc...) hoặc muốn bảo lãnh viện phí.',
    contributionRule:
      'Thời gian chờ thai sản thường là 270 ngày (khoảng 9 tháng, một số gói 365 ngày) tính từ ngày hợp đồng có hiệu lực đến ngày sinh.',
    benefits: [
      'Bảo lãnh viện phí trực tiếp hoặc bồi hoàn chi phí khám thai, sinh thường, sinh mổ, phòng lưu viện và biến chứng thai sản theo hạn mức gói.',
      'Nhiều gói cao cấp hỗ trợ thêm chi phí chăm sóc trẻ sơ sinh những ngày đầu sau sinh.',
    ],
    importantNote:
      'Bắt buộc tham gia TRƯỚC khi mang thai ít nhất 1–2 tháng để không bị thiếu ngày nếu sinh sớm hơn dự sinh. Đa số gói từ chối chi trả nếu đã có thai trước khi mua.',
  },
];

export const MATERNITY_VACCINES: MaternityVaccineInfo[] = [
  {
    id: 'vac-tetanus',
    name: 'Uốn ván đơn (VAT / TT)',
    timingLabel: 'Tuần 20 trở đi (Mũi 2 cách ≥ 30 ngày)',
    status: 'essential',
    doses: 'Thai kỳ đầu: 2 mũi · Thai kỳ sau: 1 mũi nhắc lại nếu đã đủ lịch cơ bản',
    protection: 'Phòng bệnh uốn ván cho mẹ và uốn ván rốn sơ sinh cực kỳ nguy hiểm cho bé.',
    notes: 'Mũi 2 bắt buộc hoàn thành trước ngày dự sinh tối thiểu 30 ngày để kịp tạo kháng thể.',
  },
  {
    id: 'vac-tdap',
    name: 'Vắc-xin 3 trong 1 Tdap (Bạch hầu – Ho gà – Uốn ván)',
    timingLabel: 'Tuần 27 – 36 (lý tưởng nhất)',
    status: 'recommended',
    doses: '1 mũi trong mỗi lần mang thai',
    protection:
      'Vừa thay thế/bổ sung phòng uốn ván, vừa truyền kháng thể ho gà qua nhau thai bảo vệ trẻ sơ sinh trước khi bé đến tuổi tiêm.',
    notes: 'Được Bộ Y tế, CDC và hệ thống tiêm chủng (như VNVC) khuyến khích ưu tiên cho mỗi thai kỳ.',
  },
  {
    id: 'vac-flu',
    name: 'Vắc-xin Cúm mùa (Tứ giá bất hoạt)',
    timingLabel: 'Bất kỳ tam cá nguyệt nào (1, 2 hoặc 3)',
    status: 'recommended',
    doses: '1 mũi mỗi năm / mỗi mùa cúm',
    protection:
      'Giảm nguy cơ mẹ bầu bị cúm nặng dẫn đến viêm phổi, sinh non; đồng thời truyền kháng thể bảo vệ bé trong 6 tháng đầu đời.',
    notes: 'Vắc-xin cúm bất hoạt hoàn toàn an toàn cho phụ nữ mang thai và đang cho con bú.',
  },
  {
    id: 'vac-rsv',
    name: 'Vắc-xin RSV (Abrysvo — Virus hợp bào hô hấp)',
    timingLabel: 'Tuần 24 – 36 (Tam cá nguyệt 3)',
    status: 'recommended',
    doses: '1 mũi duy nhất theo chỉ định bác sĩ sản / tiêm chủng',
    protection:
      'Truyền kháng thể giúp trẻ sơ sinh giảm rõ rệt nguy cơ viêm tiểu phế quản và viêm phổi nặng do virus RSV từ lúc chào đời đến 6 tháng tuổi.',
    notes: 'Có mặt tại các trung tâm tiêm chủng lớn ở VN (như VNVC); hỏi bác sĩ sàng lọc trước khi tiêm.',
  },
  {
    id: 'vac-hepb',
    name: 'Vắc-xin Viêm gan B (nếu chưa có miễn dịch)',
    timingLabel: 'Sau khi xét nghiệm sàng lọc HBsAg / Anti-HBs âm tính',
    status: 'recommended',
    doses: 'Theo phác đồ chỉ định bác sĩ nếu mẹ thuộc nhóm nguy cơ cao',
    protection: 'Ngăn ngừa nhiễm Viêm gan B cho mẹ và giảm nguy cơ lây truyền sang thai nhi.',
    notes: 'Nếu mẹ đã nhiễm Viêm gan B (HBsAg+), bé sẽ được tiêm huyết thanh + mũi vắc-xin Viêm gan B ngay trong 24 giờ sau sinh.',
  },
  {
    id: 'vac-avoid-live',
    name: 'Vắc-xin sống giảm độc lực (MMR Sởi-Quai bị-Rubella, Thủy đậu, HPV)',
    timingLabel: 'CHỈ tiêm trước khi mang thai ≥ 1–3 tháng',
    status: 'avoid_pregnant',
    doses: 'Chống chỉ định trong suốt thời gian đang mang thai',
    protection: 'Cần hoàn tất trước khi có bầu để phòng Rubella bẩm sinh và thủy đậu thai kỳ.',
    notes: 'Nếu chưa kịp tiêm trước khi mang thai, mẹ giữ vệ sinh tránh tiếp xúc nguồn lây và tiêm bù sau khi sinh xong.',
  },
];

export const HOSPITAL_MATERNITY_PACKAGES: HospitalMaternityPackageInfo[] = [
  {
    id: 'hosp-pstw',
    hospitalName: 'Bệnh viện Phụ sản Trung ương (Viện C)',
    region: 'Hà Nội',
    type: 'Công lập tuyến đầu',
    packages: ['Sinh thường / Sinh mổ BHYT (Khu thường)', 'Gói sinh dịch vụ / Chọn bác sĩ / Sinh gia đình'],
    insuranceSupport: 'Áp dụng BHYT đúng tuyến & thông tuyến nội trú; thanh toán quyết toán tạm ứng khi xuất viện.',
    includedItems: [
      'Theo dõi chuyển dạ, đỡ đẻ thường hoặc phẫu thuật lấy thai với ekip bác sĩ tuyến cuối.',
      'Tùy chọn dịch vụ: chọn bác sĩ đỡ/mổ, gây tê ngoài màng cứng giảm đau, phòng dịch vụ theo yêu cầu.',
      'Chăm sóc sau sinh, sàng lọc sơ sinh cơ bản và tiêm vitamin K / Viêm gan B cho bé.',
    ],
    highlight: 'Thế mạnh xử lý ca khó, sinh non và cấp cứu sản – sơ sinh tuyến cuối miền Bắc với chi phí hợp lý.',
  },
  {
    id: 'hosp-pshn',
    hospitalName: 'Bệnh viện Phụ sản Hà Nội',
    region: 'Hà Nội',
    type: 'Công lập tuyến đầu',
    packages: ['Sinh khoa Thường (Khu A — BHYT)', 'Gói sinh tự nguyện trọn gói (Khu D3, D4, D5)'],
    insuranceSupport: 'Áp dụng BHYT phần viện phí theo quy định; phần dịch vụ tự nguyện tính theo bảng giá niêm yết.',
    includedItems: [
      'Chọn bác sĩ đỡ đẻ hoặc mổ lấy thai, phòng sinh gia đình có người thân đồng hành.',
      'Gây tê ngoài màng cứng giảm đau trong đẻ; phòng lưu viện tự nguyện khép kín có nôi bé.',
      'Dịch vụ hậu sản tự chọn: chiếu tia Plasma lạnh vết mổ/khâu, xông hơi sàn chậu, tắm & massage bé.',
    ],
    highlight: 'Kết hợp chuyên môn bệnh viện hạng I Thủ đô với khu dịch vụ D khang trang, nhiều tiện ích phục hồi sau sinh.',
  },
  {
    id: 'hosp-tudu',
    hospitalName: 'Bệnh viện Từ Dũ',
    region: 'TP.HCM',
    type: 'Công lập tuyến đầu',
    packages: ['Gói sanh tiêu chuẩn (~3 ngày lưu viện)', 'Sanh dịch vụ / Sanh gia đình / Sanh thương gia'],
    insuranceSupport: 'Áp dụng BHYT theo quy định cho phần nội trú; chi phí phòng dịch vụ/thương gia và phát sinh tính riêng.',
    includedItems: [
      'Công sinh thường hoặc mổ lấy thai chủ động/theo yêu cầu bác sĩ; da kề da sau sinh.',
      'Phòng 1–2 giường tiện nghi (khu dịch vụ/thương gia), cho phép người nhà vào phòng sanh gia đình.',
      'Chăm sóc thiết yếu sau sinh cho mẹ và bé, sàng lọc sơ sinh và tiêm mũi đầu cho trẻ.',
    ],
    highlight: 'Bệnh viện đầu ngành Sản Phụ khoa phía Nam, linh hoạt đăng ký dịch vụ ngay khi nhập viện.',
  },
  {
    id: 'hosp-tamanh',
    hospitalName: 'Hệ thống Bệnh viện Đa khoa Tâm Anh',
    region: 'Hà Nội & TP.HCM',
    type: 'Tư nhân & Quốc tế',
    packages: ['Gói thai sản 12, 22, 27, 32, 36 tuần', 'Gói chuyển dạ (sinh thường / sinh mổ)'],
    insuranceSupport: 'Hỗ trợ BHYT + Bảo lãnh viện phí với nhiều hãng bảo hiểm sức khỏe thương mại.',
    includedItems: [
      'Trọn bộ lịch khám thai, siêu âm 4D/5D, xét nghiệm máu, OGTT tiểu đường thai kỳ, GBS & monitoring.',
      'Sinh không đau (gây tê ngoài màng cứng), da kề da, bố cắt rốn cho bé, lớp học tiền sản miễn phí.',
      'Phòng nội trú tiêu chuẩn khách sạn, phục vụ suất ăn dinh dưỡng tận giường, chiếu tia Plasma & sàng lọc gót chân bé.',
    ],
    highlight: 'Quy tụ nhiều chuyên gia đầu ngành Sản & Hỗ trợ sinh sản (IVF), mạnh về theo dõi thai kỳ nguy cơ cao.',
  },
  {
    id: 'hosp-vinmec',
    hospitalName: 'Hệ thống Y tế Vinmec',
    region: 'Toàn quốc',
    type: 'Tư nhân & Quốc tế',
    packages: ['Gói thai sản 12 tuần, 27 tuần, 36 tuần', 'Gói chuyển dạ'],
    insuranceSupport: 'Liên kết bảo lãnh viện phí rộng rãi với bảo hiểm sức khỏe trong nước & quốc tế (có áp dụng BHYT tùy cơ sở).',
    includedItems: [
      'Toàn bộ mốc khám sản khoa, siêu âm hình thái 3D/4D, xét nghiệm máu, nước tiểu & sàng lọc theo tuần gói.',
      'Ekip đỡ đẻ/mổ, gây tê giảm đau ngoài màng cứng, phòng sinh – phòng mổ vô khuẩn chuẩn quốc tế.',
      'Chăm sóc mẹ & bé sau sinh toàn diện (bác sĩ Sản & Nhi thăm khám mỗi ngày, tắm bé, sàng lọc sơ sinh, bộ quà tặng).',
    ],
    highlight: 'Không gian riêng tư yên tĩnh, quy trình vô khuẩn chặt chẽ và bảo mật thông tin chuẩn quốc tế.',
  },
  {
    id: 'hosp-thucuc-hn-pd',
    hospitalName: 'BV Thu Cúc TCI · Hồng Ngọc · Phương Đông',
    region: 'Hà Nội',
    type: 'Tư nhân & Quốc tế',
    packages: ['Gói thai sản trọn gói từ tuần 12 / 22 / 28 / 36', 'Gói đi sinh không kèm khám trước'],
    insuranceSupport: 'Hỗ trợ thanh toán BHYT + Bảo lãnh viện phí trực tiếp các hãng bảo hiểm thương mại.',
    includedItems: [
      'Khám thai định kỳ, siêu âm 4D/5D, các xét nghiệm sàng lọc và lớp học tiền sản.',
      'Giảm đau ngoài màng cứng, chọn bác sĩ đỡ/mổ theo yêu cầu, da kề da & quay/chụp khoảnh khắc bé chào đời.',
      'Chiếu tia Plasma vết thương, xông hơi phục hồi, sàng lọc máu gót chân & thính lực sơ sinh, cơm cữ tận phòng.',
    ],
    highlight: 'Thủ tục nhanh gọn, dịch vụ kiểu bệnh viện – khách sạn, thường có nhiều ưu đãi trọn gói và chăm sóc nhẹ nhàng.',
  },
];
