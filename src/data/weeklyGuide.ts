export interface WeekGuide {
  week: number;
  fruitName: string;
  emoji: string;
  lengthCm: number;
  weightGrams: number;
  babyHighlight: string;
  momTip: string;
}

export const WEEKLY_GUIDE: WeekGuide[] = [
  { week: 1, fruitName: 'Hạt mầm nhỏ xíu', emoji: '✨', lengthCm: 0.1, weightGrams: 0, babyHighlight: 'Cơ thể mẹ đang chuẩn bị niêm mạc tử cung cho hành trình mới.', momTip: 'Bổ sung Axit Folic 400mcg mỗi ngày và giữ tinh thần thoải mái.' },
  { week: 2, fruitName: 'Hạt cát', emoji: '🫧', lengthCm: 0.1, weightGrams: 0, babyHighlight: 'Giai đoạn rụng trứng và chuẩn bị thụ tinh kỳ diệu.', momTip: 'Duy trì ăn uống cân bằng, tránh rượu bia và caffeine quá mức.' },
  { week: 3, fruitName: 'Hạt vừng siêu nhỏ', emoji: '🌱', lengthCm: 0.15, weightGrams: 0, babyHighlight: 'Phôi nang đang di chuyển về tử cung và bắt đầu làm tổ.', momTip: 'Nghỉ ngơi nhẹ nhàng, có thể thấy ra một chút máu báo thai.' },
  { week: 4, fruitName: 'Hạt anh túc', emoji: '🫘', lengthCm: 0.2, weightGrams: 0.1, babyHighlight: 'Phôi thai bắt đầu hình thành túi ối và noãn hoàng nuôi dưỡng bé.', momTip: 'Có thể thử que vào cuối tuần này và đặt lịch khám lần đầu.' },
  { week: 5, fruitName: 'Hạt mè', emoji: '🌾', lengthCm: 0.3, weightGrams: 0.2, babyHighlight: 'Ống thần kinh và tim sơ khai của bé bắt đầu hình thành.', momTip: 'Chia nhỏ bữa ăn để giảm cảm giác buồn nôn và mệt mỏi.' },
  { week: 6, fruitName: 'Hạt đậu lăng', emoji: '🫛', lengthCm: 0.6, weightGrams: 0.5, babyHighlight: 'Nhịp tim đầu tiên của bé bắt đầu đập khoảng 100–110 nhịp/phút.', momTip: 'Uống đủ nước ấm, thêm gừng hoặc bánh quy nhạt vào buổi sáng nếu nghén.' },
  { week: 7, fruitName: 'Quả việt quất', emoji: '🫐', lengthCm: 1.2, weightGrams: 1, babyHighlight: 'Nụ tay, nụ chân và các đường nét khuôn mặt đang dần rõ hơn.', momTip: 'Ngủ đủ giấc và tránh đứng lên quá nhanh để hạn chế chóng mặt.' },
  { week: 8, fruitName: 'Quả mâm xôi', emoji: '🍓', lengthCm: 1.6, weightGrams: 2, babyHighlight: 'Ngón tay, ngón chân bé đã chớm hình thành và bé có những cử động đầu tiên.', momTip: 'Chọn áo ngực mềm nâng đỡ tốt và ưu tiên đạm dễ tiêu hóa.' },
  { week: 9, fruitName: 'Quả nho nhỏ', emoji: '🍇', lengthCm: 2.3, weightGrams: 3, babyHighlight: 'Các cơ quan quan trọng như gan, thận, não tiếp tục hoàn thiện nhanh chóng.', momTip: 'Bổ sung vitamin tổng hợp đều đặn và ăn thêm trái cây giàu vitamin C.' },
  { week: 10, fruitName: 'Quả quất', emoji: '🍊', lengthCm: 3.1, weightGrams: 4, babyHighlight: 'Bé chính thức bước từ giai đoạn phôi sang thai nhi, móng tay nhỏ đang mọc.', momTip: 'Chuẩn bị cho lịch khám mốc 11–13 tuần để đo độ mờ da gáy.' },
  { week: 11, fruitName: 'Quả sung', emoji: '🍐', lengthCm: 4.1, weightGrams: 7, babyHighlight: 'Bé duỗi người, nấc cụt và đạp nhẹ dù mẹ chưa cảm nhận được.', momTip: 'Tăng cường chất xơ từ rau xanh và uống nước để ngừa táo bón.' },
  { week: 12, fruitName: 'Quả chanh xanh', emoji: '🍋', lengthCm: 5.4, weightGrams: 14, babyHighlight: 'Phản xạ mút ngón tay bắt đầu xuất hiện, các cơ quan đã hình thành đủ.', momTip: 'Mẹ sắp hết giai đoạn ốm nghén đầu thai kỳ rồi, hãy giữ tinh thần tích cực.' },
  { week: 13, fruitName: 'Trái đào non', emoji: '🍑', lengthCm: 7.4, weightGrams: 23, babyHighlight: 'Dấu vân tay độc nhất của bé đang hình thành trên đầu ngón tay.', momTip: 'Bước vào cuối tam cá nguyệt 1 — bắt đầu mặc quần áo rộng rãi thoải mái.' },
  { week: 14, fruitName: 'Quả chanh vàng', emoji: '🍋', lengthCm: 8.7, weightGrams: 43, babyHighlight: 'Bé bắt đầu nhăn mặt, nheo mắt và lớp lông tơ mịn bao phủ bảo vệ da.', momTip: 'Tam cá nguyệt 2 bắt đầu! Mẹ có thể đi bộ nhẹ nhàng 20–30 phút mỗi ngày.' },
  { week: 15, fruitName: 'Quả táo', emoji: '🍎', lengthCm: 10.1, weightGrams: 70, babyHighlight: 'Xương bé đang cứng cáp hơn và bé cảm nhận được ánh sáng qua mí mắt.', momTip: 'Chú ý bổ sung Canxi và Vitamin D theo chỉ định bác sĩ.' },
  { week: 16, fruitName: 'Quả bơ', emoji: '🥑', lengthCm: 11.6, weightGrams: 100, babyHighlight: 'Thính giác phát triển, bé bắt đầu nghe được nhịp tim và giọng nói của mẹ.', momTip: 'Nằm nghiêng bên trái giúp tăng lưu thông máu đến nhau thai.' },
  { week: 17, fruitName: 'Quả lê', emoji: '🍐', lengthCm: 13.0, weightGrams: 140, babyHighlight: 'Lớp mỡ dưới da bắt đầu tích tụ giúp bé điều hòa thân nhiệt sau này.', momTip: 'Dưỡng ẩm vùng da bụng, đùi để giảm cảm giác căng ngứa.' },
  { week: 18, fruitName: 'Quả ớt chuông', emoji: '🫑', lengthCm: 14.2, weightGrams: 190, babyHighlight: 'Bé ngáp, vươn vai và nhiều mẹ bắt đầu cảm nhận cử động máy thai đầu tiên.', momTip: 'Đặt lịch siêu âm hình thái học 4D trong giai đoạn 20–24 tuần.' },
  { week: 19, fruitName: 'Quả xoài', emoji: '🥭', lengthCm: 15.3, weightGrams: 240, babyHighlight: 'Chất gây trắng (vernix) phủ lên da bé để bảo vệ trong môi trường nước ối.', momTip: 'Tập bài kéo giãn nhẹ cho lưng và hông nếu mẹ bắt đầu đau thắt lưng.' },
  { week: 20, fruitName: 'Quả chuối', emoji: '🍌', lengthCm: 25.6, weightGrams: 300, babyHighlight: 'Đi qua nửa chặng đường! Bé nuốt nước ối để tập cho hệ tiêu hóa.', momTip: 'Bổ sung đủ Sắt để phòng thiếu máu khi thể tích máu mẹ tăng cao.' },
  { week: 21, fruitName: 'Củ cà rốt', emoji: '🥕', lengthCm: 26.7, weightGrams: 360, babyHighlight: 'Chồi vị giác của bé hoạt động, bé cảm nhận hương vị từ thức ăn mẹ ăn.', momTip: 'Thử trò chuyện, đọc sách hoặc cho bé nghe nhạc dịu nhẹ mỗi tối.' },
  { week: 22, fruitName: 'Quả đu đủ nhỏ', emoji: '🍈', lengthCm: 27.8, weightGrams: 430, babyHighlight: 'Lông mày, lông mi và giác mạc phát triển rõ nét hơn.', momTip: 'Kê cao chân khi ngồi nghỉ để giảm sưng phù bàn chân.' },
  { week: 23, fruitName: 'Quả bưởi nhỏ', emoji: '🍊', lengthCm: 28.9, weightGrams: 500, babyHighlight: 'Phổi bé phát triển các nhánh phế quản và mạch máu chuẩn bị cho hô hấp.', momTip: 'Đừng quên nghiệm pháp dung nạp đường huyết trong tuần 24–28.' },
  { week: 24, fruitName: 'Bắp ngô', emoji: '🌽', lengthCm: 30.0, weightGrams: 600, babyHighlight: 'Não bộ tăng tốc phát triển, bé có chu kỳ ngủ và thức rõ rệt hơn.', momTip: 'Nếu mẹ thấy ợ nóng, hãy chia 5–6 bữa nhỏ và không nằm ngay sau khi ăn.' },
  { week: 25, fruitName: 'Củ cải trắng', emoji: '🥬', lengthCm: 34.6, weightGrams: 660, babyHighlight: 'Bé có thể nắm bàn tay lại và phản ứng lại khi mẹ xoa bụng.', momTip: 'Theo dõi huyết áp định kỳ và giữ lượng muối vừa phải trong bữa ăn.' },
  { week: 26, fruitName: 'Bắp cải tím', emoji: '🥗', lengthCm: 35.6, weightGrams: 760, babyHighlight: 'Mắt bé bắt đầu mở hé và chớp mắt trong bụng mẹ.', momTip: 'Uống nhiều nước vào ban ngày và giảm nhẹ trước khi đi ngủ để ngủ ngon hơn.' },
  { week: 27, fruitName: 'Bông cải xanh', emoji: '🥦', lengthCm: 36.6, weightGrams: 875, babyHighlight: 'Bé có thể nấc cụt khá thường xuyên — mẹ sẽ thấy bụng giật nhịp đều.', momTip: 'Chuẩn bị bước vào tam cá nguyệt 3! Kiểm tra lịch tiêm phòng uốn ván.' },
  { week: 28, fruitName: 'Quả cà tím', emoji: '🍆', lengthCm: 37.6, weightGrams: 1005, babyHighlight: 'Thị giác tiếp tục hoàn thiện, bé có thể mơ trong lúc ngủ REM.', momTip: 'Bắt đầu đếm cử động thai (Kick Counter) đều đặn mỗi ngày.' },
  { week: 29, fruitName: 'Quả bí đỏ nhỏ', emoji: '🎃', lengthCm: 38.6, weightGrams: 1150, babyHighlight: 'Xương bé hấp thụ lượng lớn canxi để cứng cáp hơn từng ngày.', momTip: 'Bổ sung thực phẩm giàu Omega-3 (cá hồi chín kỹ, hạt óc chó, chia).' },
  { week: 30, fruitName: 'Bắp cải lớn', emoji: '🥬', lengthCm: 39.9, weightGrams: 1320, babyHighlight: 'Lượng nước ối đạt gần mức tối đa, bé tăng cân rất nhanh.', momTip: 'Chú ý tư thế đứng ngồi thẳng lưng và dùng gối ôm bà bầu khi ngủ.' },
  { week: 31, fruitName: 'Quả dừa', emoji: '🥥', lengthCm: 41.1, weightGrams: 1500, babyHighlight: 'Cả 5 giác quan của bé đều đã hoạt động khá nhạy bén.', momTip: 'Nếu có cơn gò Braxton Hicks (gò nhẹ không đều), hãy nghỉ ngơi và uống nước.' },
  { week: 32, fruitName: 'Quả bí xanh lớn', emoji: '🍈', lengthCm: 42.4, weightGrams: 1700, babyHighlight: 'Nhiều bé đã bắt đầu quay đầu xuống dưới chuẩn bị cho ngày chào đời.', momTip: 'Bắt đầu chuẩn bị giỏ đồ đi sinh (Hospital Bag) để an tâm hơn nhé.' },
  { week: 33, fruitName: 'Quả dứa', emoji: '🍍', lengthCm: 43.7, weightGrams: 1920, babyHighlight: 'Hệ miễn dịch của bé nhận kháng thể quý giá truyền từ mẹ qua nhau thai.', momTip: 'Ưu tiên thực phẩm giàu đạm, sắt và kẽm để chuẩn bị thể lực cho mẹ.' },
  { week: 34, fruitName: 'Dưa lưới vàng', emoji: '🍈', lengthCm: 45.0, weightGrams: 2150, babyHighlight: 'Phổi và hệ thần kinh trung ương tiếp tục trưởng thành vững vàng.', momTip: 'Lên kế hoạch người đưa đi sinh và kiểm tra hồ sơ bệnh án mang theo.' },
  { week: 35, fruitName: 'Dưa hấu non', emoji: '🍉', lengthCm: 46.2, weightGrams: 2380, babyHighlight: 'Bé tăng khoảng 200–250g mỗi tuần và tích lũy lớp mỡ ấm áp.', momTip: 'Khám thai mỗi 1–2 tuần và làm xét nghiệm GBS theo chỉ định bác sĩ.' },
  { week: 36, fruitName: 'Cây xà lách Romaine', emoji: '🥬', lengthCm: 47.4, weightGrams: 2620, babyHighlight: 'Bé tụt dần xuống vùng chậu giúp mẹ dễ thở hơn đôi chút.', momTip: 'Hoàn tất checklist đồ đi sinh và giữ điện thoại luôn đầy pin.' },
  { week: 37, fruitName: 'Chùm nho lớn', emoji: '🍇', lengthCm: 48.6, weightGrams: 2860, babyHighlight: 'Bé được coi là đủ tháng sớm! Các cơ quan sẵn sàng thích nghi bên ngoài.', momTip: 'Theo dõi sát dấu hiệu chuyển dạ: cơn gò đều, ra nhớt hồng hoặc rỉ ối.' },
  { week: 38, fruitName: 'Quả bí đao', emoji: '🍈', lengthCm: 49.8, weightGrams: 3080, babyHighlight: 'Chất gây dần bong ra, bé tiếp tục luyện nhịp thở và phản xạ nắm chặt.', momTip: 'Ăn uống nhẹ nhàng, ngủ tranh thủ và tập thở sâu thư giãn.' },
  { week: 39, fruitName: 'Quả dưa hấu nhỏ', emoji: '🍉', lengthCm: 50.7, weightGrams: 3290, babyHighlight: 'Bé đã sẵn sàng gặp mẹ bất cứ lúc nào!', momTip: 'Dùng bộ đếm cơn gò trong app nếu thấy bụng gò đều đặn.' },
  { week: 40, fruitName: 'Quả dưa hấu lớn', emoji: '🍉', lengthCm: 51.2, weightGrams: 3460, babyHighlight: 'Chạm mốc dự sinh! Bé đang chờ khoảnh khắc cất tiếng khóc đầu tiên.', momTip: 'Giữ tâm lý bình tĩnh, tin tưởng vào cơ thể mình và liên hệ bác sĩ theo lịch hẹn.' },
  { week: 41, fruitName: 'Quả mít non', emoji: '🍈', lengthCm: 51.7, weightGrams: 3600, babyHighlight: 'Bé tiếp tục được nhau thai nuôi dưỡng nhưng cần theo dõi sát tại viện.', momTip: 'Khám thai kiểm tra nước ối và tim thai (monitoring) mỗi 2 ngày theo dặn dò.' },
  { week: 42, fruitName: 'Quả mít chín', emoji: '💛', lengthCm: 52.0, weightGrams: 3700, babyHighlight: 'Bác sĩ sẽ tư vấn phương án hỗ trợ sinh an toàn nhất cho hai mẹ con.', momTip: 'Liên hệ bệnh viện ngay để được theo dõi sát và đón bé bình an.' },
];

export function getGuideForWeek(week: number): WeekGuide {
  const clamped = Math.min(42, Math.max(1, Math.round(week)));
  return WEEKLY_GUIDE[clamped - 1];
}
