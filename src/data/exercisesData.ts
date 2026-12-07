export type ExercisePoseId =
  | 'walk'
  | 'kegel'
  | 'cat_cow'
  | 'butterfly'
  | 'pelvic_ball'
  | 'wall_squat'
  | 'calf_stretch'
  | 'breathing';

export interface ExerciseStepDetail {
  title: string;
  instruction: string;
  durationSeconds: number;
  tip?: string;
}

export interface PrenatalExercise {
  id: string;
  poseId: ExercisePoseId;
  title: string;
  emoji: string;
  trimesters: (1 | 2 | 3)[];
  durationLabel: string;
  frequency: string;
  intensity: 'Rất nhẹ' | 'Nhẹ' | 'Vừa phải';
  equipment: string;
  breathingCue: string;
  benefitsForMomAndBaby: string;
  detailedSteps: ExerciseStepDetail[];
  caution: string;
  stopSigns: string[];
}

export const PRENATAL_EXERCISES: PrenatalExercise[] = [
  {
    id: 'ex-walk',
    poseId: 'walk',
    title: 'Đi bộ thư giãn mỗi ngày',
    emoji: '🚶‍♀️',
    trimesters: [1, 2, 3],
    durationLabel: '20–30 phút',
    frequency: '4–5 buổi/tuần',
    intensity: 'Nhẹ',
    equipment: 'Giày đế mềm chống trượt, bình nước lọc, trang phục thoáng mát',
    breathingCue: 'Hít vào tự nhiên bằng mũi, thở ra đều đặn; vẫn nói chuyện thoải mái khi đi.',
    benefitsForMomAndBaby:
      'Tăng lưu lượng máu qua nhau thai, kiểm soát đường huyết thai kỳ, giảm sưng phù chân và giúp mẹ ngủ sâu hơn.',
    detailedSteps: [
      {
        title: 'Khởi động làm ấm khớp',
        instruction:
          'Đứng vững gần tường hoặc ghế, xoay tròn nhẹ cổ tay, cổ chân mỗi bên 10 vòng và xoay nhẹ vai ra sau để đánh thức cơ thể.',
        durationSeconds: 180,
        tip: 'Không xoay giật cục; giữ lưng thẳng và thả lỏng vai.',
      },
      {
        title: 'Đi bộ nhịp chậm ổn định',
        instruction:
          'Bước đi nhẹ nhàng, đặt gót chân chạm đất trước rồi lăn đều tới mũi bàn chân. Đánh tay tự nhiên dọc theo thân người.',
        durationSeconds: 600,
        tip: 'Áp dụng "bài kiểm tra nói chuyện": nếu hụt hơi không nói trọn câu là mẹ đang đi quá nhanh.',
      },
      {
        title: 'Duy trì nhịp thở đều & uống nước',
        instruction:
          'Tiếp tục đi ở tốc độ thoải mái trên mặt đường bằng phẳng. Nghỉ 1 phút nếu thấy khát và nhấp vài ngụm nước nhỏ.',
        durationSeconds: 480,
        tip: 'Ưu tiên đi vào sáng sớm hoặc chiều mát ở công viên, nơi thoáng khí.',
      },
      {
        title: 'Giảm tốc & thả lỏng hạ nhiệt',
        instruction:
          'Đi chậm dần lại trong 3 phút cuối rồi đứng thả lỏng, hít sâu 3–5 hơi chậm trước khi ngồi nghỉ.',
        durationSeconds: 180,
      },
    ],
    caution:
      'Tránh đi đường dốc gồ ghề hoặc trời nắng gắt. Theo khuyến nghị WHO, mẹ bầu khỏe mạnh duy trì vận động vừa phải ~150 phút/tuần.',
    stopSigns: [
      'Chóng mặt, hoa mắt hoặc khó thở bất thường',
      'Đau tức bụng dưới hoặc xuất hiện cơn gò đều đặn',
      'Ra máu hoặc rỉ dịch âm đạo',
    ],
  },
  {
    id: 'ex-kegel',
    poseId: 'kegel',
    title: 'Bài tập cơ sàn chậu (Kegel)',
    emoji: '🌸',
    trimesters: [1, 2, 3],
    durationLabel: '5–10 phút',
    frequency: '2–3 lần/ngày',
    intensity: 'Rất nhẹ',
    equipment: 'Không cần dụng cụ (có thể ngồi ghế êm hoặc nằm nghiêng trên thảm)',
    breathingCue: 'Tuyệt đối không nín thở; thở ra nhẹ khi siết cơ và hít vào khi thả lỏng.',
    benefitsForMomAndBaby:
      'Tăng sức nâng đỡ bàng quang và tử cung, giảm són tiểu khi ho/cười, hỗ trợ rặn sinh hiệu quả và phục hồi nhanh sau sinh.',
    detailedSteps: [
      {
        title: 'Chuẩn bị bàng quang trống & tư thế',
        instruction:
          'Đi tiểu sạch trước khi tập. Ngồi thẳng lưng trên ghế hoặc nằm nghiêng trái kẹp gối giữa hai đầu gối, thả lỏng toàn thân.',
        durationSeconds: 30,
        tip: 'Không tập Kegel ngay trong lúc đang đi tiểu vì dễ gây nhiễm trùng tiết niệu.',
      },
      {
        title: 'Xác định & siết cơ sàn chậu',
        instruction:
          'Tưởng tượng mẹ đang nhịn tiểu và nhịn xì hơi cùng lúc: nhẹ nhàng siết và nâng cơ vùng đáy chậu lên trong 5 giây.',
        durationSeconds: 45,
        tip: 'Đặt tay lên bụng và đùi để kiểm tra: bụng, đùi và mông phải vẫn mềm, không gồng cứng.',
      },
      {
        title: 'Thả lỏng hoàn toàn & phục hồi',
        instruction:
          'Từ từ thả lỏng toàn bộ cơ sàn chậu trong 5–10 giây để cơ được nghỉ ngơi hoàn toàn trước lần siết tiếp theo.',
        durationSeconds: 60,
        tip: 'Thả lỏng hoàn toàn quan trọng ngang với lúc siết cơ.',
      },
      {
        title: 'Hoàn thành hiệp 10 lần',
        instruction:
          'Lặp lại chu kỳ Siết 5 giây – Thả lỏng 5 giây đủ 10 lần cho một hiệp, hít thở đều và nhẹ nhàng.',
        durationSeconds: 90,
      },
    ],
    caution: 'Nếu thấy đau nhói vùng chậu khi tập hoặc có chỉ định hạn chế vận động vùng chậu từ bác sĩ, hãy tạm ngưng và hỏi bác sĩ.',
    stopSigns: ['Đau vùng xương mu hoặc vùng kín tăng lên', 'Cảm giác co thắt bụng dưới'],
  },
  {
    id: 'ex-cat-cow',
    poseId: 'cat_cow',
    title: 'Yoga tư thế Mèo – Bò (Cat–Cow)',
    emoji: '🧘‍♀️',
    trimesters: [1, 2, 3],
    durationLabel: '5–8 phút',
    frequency: '1–2 lần/ngày (sáng hoặc tối)',
    intensity: 'Nhẹ',
    equipment: 'Thảm yoga hoặc nệm mỏng, khăn gấp lót dưới đầu gối',
    breathingCue: 'Hít vào khi lưng thẳng/mở ngực – Thở ra khi cuộn lưng con mèo.',
    benefitsForMomAndBaby:
      'Giải tỏa ngay cơn đau mỏi thắt lưng do bụng lớn, tăng độ linh hoạt cột sống và hỗ trợ thai nhi xoay về ngôi đầu thuận lợi ở quý 3.',
    detailedSteps: [
      {
        title: 'Vào tư thế cái bàn vững chắc',
        instruction:
          'Quỳ chống hai tay và hai đầu gối trên thảm. Điều chỉnh cổ tay nằm thẳng dưới vai, hai đầu gối mở rộng bằng hông (nếu bụng lớn có thể mở gối rộng hơn chút để tạo khoảng trống cho bé).',
        durationSeconds: 30,
        tip: 'Trải khăn mềm dưới đầu gối nếu khớp gối bị cấn.',
      },
      {
        title: 'Tư thế Con Bò nhẹ (Hít vào)',
        instruction:
          'Hít vào chậm rãi bằng mũi, mở nhẹ lồng ngực hướng về trước, mắt nhìn chếch xuống sàn phía trước tay. Không võng sâu thắt lưng.',
        durationSeconds: 45,
        tip: 'Mẹ bầu lưu ý chỉ giữ lưng trung tính hoặc hơi mở ngực, tránh võng thắt lưng quá sâu để không căng cơ bụng.',
      },
      {
        title: 'Tư thế Con Mèo (Thở ra)',
        instruction:
          'Thở ra êm bằng miệng, từ từ cuộn xương cụt xuống dưới, đẩy phần lưng giữa và lưng dưới cong tròn lên trần, cúi cằm nhẹ nhìn về rốn.',
        durationSeconds: 45,
        tip: 'Cảm nhận vùng thắt lưng được kéo giãn cực kỳ dễ chịu.',
      },
      {
        title: 'Lặp lại 8–10 nhịp & thư giãn',
        instruction:
          'Chuyển động chậm rãi hòa cùng nhịp thở trong 8–10 lần, sau đó lùi hông nhẹ về gót chân (mở rộng hai gối cho bụng) nghỉ 30 giây.',
        durationSeconds: 180,
      },
    ],
    caution: 'Nếu mỏi cổ tay, mẹ có thể nắm nhẹ tay thành nắm đấm hoặc chống bằng cẳng tay lên gối cao.',
    stopSigns: ['Đau cổ tay nhói', 'Đau thắt lưng tăng lên hoặc chóng mặt'],
  },
  {
    id: 'ex-butterfly',
    poseId: 'butterfly',
    title: 'Tư thế Cánh bướm mở khớp háng',
    emoji: '🦋',
    trimesters: [2, 3],
    durationLabel: '5–10 phút',
    frequency: 'Hằng ngày vào buổi tối',
    intensity: 'Rất nhẹ',
    equipment: 'Thảm tập hoặc giường phẳng, gối mỏng kê dưới hông hoặc đùi',
    breathingCue: 'Hít vào sâu 4 giây – Thở ra chậm 6 giây để các cơ khớp háng tự mềm ra.',
    benefitsForMomAndBaby:
      'Tăng lưu thông máu vùng chậu, giảm căng cứng cơ đùi trong và hỗ trợ khớp háng mở linh hoạt chuẩn bị cho cuộc chuyển dạ.',
    detailedSteps: [
      {
        title: 'Ngồi thẳng lưng có điểm tựa',
        instruction:
          'Ngồi trên thảm hoặc kê một chiếc gối mỏng dưới mông để nâng nhẹ xương chậu (có thể tựa lưng vào tường để không mỏi lưng).',
        durationSeconds: 30,
        tip: 'Giữ cột sống vươn thẳng tự nhiên, không gù lưng.',
      },
      {
        title: 'Áp hai lòng bàn chân vào nhau',
        instruction:
          'Gập hai gối mở sang hai bên, áp hai lòng bàn chân chạm nhau. Kéo gót chân về gần thân đến khoảng cách mẹ thấy thoải mái nhất.',
        durationSeconds: 30,
      },
      {
        title: 'Nhấp nhẹ đầu gối như cánh bướm',
        instruction:
          'Hai tay nắm nhẹ cổ chân hoặc đặt lên đùi, nhấp nhẹ hai đầu gối lên xuống chậm rãi trong 20–30 giây như cánh bướm vỗ.',
        durationSeconds: 60,
        tip: 'Tuyệt đối không dùng tay ấn mạnh đầu gối xuống sàn.',
      },
      {
        title: 'Giữ tĩnh & thở sâu thư giãn',
        instruction:
          'Dừng nhấp, giữ yên tư thế và tập trung thả lỏng vùng hông qua 6–8 nhịp thở sâu chậm rồi từ từ duỗi chân ra nghỉ.',
        durationSeconds: 90,
      },
    ],
    caution: 'Mẹ bị đau khớp mu (SPD) nên mở hai gối vừa phải, kê gối nâng đỡ dưới hai đùi và không kéo gót chân quá sát.',
    stopSigns: ['Đau nhói vùng khớp háng hoặc xương mu', 'Chuột rút đùi trong'],
  },
  {
    id: 'ex-pelvic-ball',
    poseId: 'pelvic_ball',
    title: 'Xoay hông trên bóng tập sinh (Birthing Ball)',
    emoji: '🔵',
    trimesters: [2, 3],
    durationLabel: '10–15 phút',
    frequency: '1–2 lần/ngày',
    intensity: 'Nhẹ',
    equipment: 'Bóng tập yoga chống nổ (đường kính 55–75 cm tùy chiều cao), đặt trên thảm chống trượt sát tường',
    breathingCue: 'Thả lỏng vai, thở đều nhịp nhàng theo từng vòng xoay hông.',
    benefitsForMomAndBaby:
      'Giảm áp lực nặng nề lên đáy chậu và lưng dưới, giảm đau thần kinh tọa và khuyến khích bé tụt xuống khung chậu đúng tư thế.',
    detailedSteps: [
      {
        title: 'Kiểm tra độ cao & vị trí bóng an toàn',
        instruction:
          'Đặt bóng trên thảm chống trượt gần tường hoặc ghế vững. Ngồi lên tâm bóng, hai bàn chân đặt phẳng hoàn toàn trên sàn, mở rộng hơn vai; đầu gối thấp hơn hoặc ngang hông.',
        durationSeconds: 30,
        tip: 'Nếu đầu gối cao hơn hông, hãy bơm bóng căng hơn hoặc đổi bóng cỡ lớn hơn.',
      },
      {
        title: 'Đưa hông trước – sau (Nghiêng xương chậu)',
        instruction:
          'Hai tay đặt nhẹ lên đùi hoặc hông. Đẩy nhẹ xương chậu về phía trước rồi cuộn nhẹ ra sau chậm rãi 10 lần để giãn vùng thắt lưng.',
        durationSeconds: 90,
      },
      {
        title: 'Xoay vòng tròn & hình số 8',
        instruction:
          'Xoay hông theo vòng tròn thuận chiều kim đồng hồ 8 vòng, rồi xoay ngược lại 8 vòng. Tiếp theo lắc hông vẽ hình số 8 dịu dàng.',
        durationSeconds: 150,
        tip: 'Động tác hình số 8 cực kỳ hữu ích để giảm đau khi bắt đầu có cơn gò chuyển dạ sớm.',
      },
      {
        title: 'Nghỉ ngơi thư giãn',
        instruction:
          'Đặt hai tay lên đùi, dừng xoay hông và hít thở sâu 5 hơi trước khi đứng dậy từ từ.',
        durationSeconds: 45,
      },
    ],
    caution: 'Luôn kiểm tra mặt sàn khô ráo chống trượt; nên có người thân ở gần khi mới tập ở tam cá nguyệt 3.',
    stopSigns: ['Mất thăng bằng', 'Chóng mặt hoặc co thắt bụng liên tục'],
  },
  {
    id: 'ex-wall-squat',
    poseId: 'wall_squat',
    title: 'Squat nông tựa lưng tường mở khung chậu',
    emoji: '🧱',
    trimesters: [2, 3],
    durationLabel: '5–8 phút',
    frequency: '3–4 buổi/tuần',
    intensity: 'Vừa phải',
    equipment: 'Bức tường phẳng, có thể kẹp bóng tập giữa lưng và tường',
    breathingCue: 'Hít vào khi hạ người xuống – Thở ra nhẹ khi đẩy gót chân đứng lên.',
    benefitsForMomAndBaby:
      'Tăng sức mạnh cơ đùi và mông giúp mẹ giữ thăng bằng tốt hơn, đồng thời mở rộng đường kính khung chậu hỗ trợ quá trình sinh thường.',
    detailedSteps: [
      {
        title: 'Đứng tựa lưng vững vào tường',
        instruction:
          'Đứng tựa toàn bộ lưng vào tường, hai bàn chân bước lên phía trước khoảng 30–40 cm, mở rộng bằng hoặc hơn vai một chút, mũi chân hơi chếch ra ngoài 15 độ.',
        durationSeconds: 30,
      },
      {
        title: 'Từ từ trượt lưng hạ người (Squat nông)',
        instruction:
          'Hít vào, từ từ trượt lưng xuống theo tường cho đến khi đầu gối gập khoảng 45–60 độ (không cần ngồi quá sâu). Đảm bảo đầu gối hướng theo mũi chân, không vượt quá mũi chân.',
        durationSeconds: 30,
        tip: 'Chỉ hạ đến độ sâu mẹ thấy đùi căng nhẹ và vẫn giữ lưng áp sát tường.',
      },
      {
        title: 'Giữ tư thế & thở đều',
        instruction:
          'Giữ nguyên tư thế trong 5–10 giây, siết nhẹ cơ mông và đùi, không nín thở.',
        durationSeconds: 30,
      },
      {
        title: 'Đứng lên & lặp lại 8–10 lần',
        instruction:
          'Thở ra, dồn lực vào hai gót chân đẩy người trượt từ từ lên vị trí ban đầu. Nghỉ 15 giây rồi lặp lại 8–10 lần.',
        durationSeconds: 180,
      },
    ],
    caution: 'Không thực hiện bài Squat sâu nếu mẹ có dấu hiệu nhau tiền đạo, cổ tử cung ngắn hoặc có nguy cơ sinh non.',
    stopSigns: ['Đau đầu gối hoặc đau khớp háng', 'Cảm giác tức nặng vùng dưới'],
  },
  {
    id: 'ex-calf-stretch',
    poseId: 'calf_stretch',
    title: 'Giãn bắp chân & Xoay cổ chân ngừa chuột rút',
    emoji: '🦵',
    trimesters: [1, 2, 3],
    durationLabel: '5 phút',
    frequency: 'Mỗi tối trước khi đi ngủ',
    intensity: 'Rất nhẹ',
    equipment: 'Tường phẳng hoặc dây/khăn dài khi ngồi trên giường',
    breathingCue: 'Hít thở chậm sâu, thả lỏng bắp chân khi thở ra.',
    benefitsForMomAndBaby:
      'Giảm rõ rệt tình trạng chuột rút bắp chân ban đêm và giúp máu tĩnh mạch từ chân trở về tim tốt hơn, giảm phù mắt cá chân.',
    detailedSteps: [
      {
        title: 'Xoay cổ chân & gập duỗi bàn chân',
        instruction:
          'Ngồi tựa lưng trên giường hoặc ghế, duỗi thẳng chân. Gập mũi chân hướng về phía đầu gối giữ 5 giây rồi duỗi nhẹ ra (10 lần), sau đó xoay tròn cổ chân mỗi chiều 10 vòng.',
        durationSeconds: 90,
        tip: 'Khi duỗi mũi chân, chỉ duỗi nhẹ nhàng vừa phải để tránh kích hoạt chuột rút.',
      },
      {
        title: 'Đứng chống tay vào tường giãn bắp chân trái',
        instruction:
          'Đứng đối diện tường cách một sải tay, chống hai bàn tay ngang vai lên tường. Bước chân trái lùi ra sau một bước, giữ gót chân trái chạm hẳn xuống sàn và thẳng gối sau.',
        durationSeconds: 45,
      },
      {
        title: 'Đổi bên giãn bắp chân phải',
        instruction:
          'Bước chân trái lên và đưa chân phải ra sau, ép nhẹ gót chân phải xuống sàn, gập nhẹ gối trước đến khi thấy bắp chân sau căng êm ái trong 20–30 giây.',
        durationSeconds: 45,
      },
      {
        title: 'Kê cao chân nghỉ ngơi',
        instruction:
          'Nằm nghiêng trái hoặc kê gối mềm dưới hai bắp chân 3–5 phút để máu lưu thông nhẹ nhàng.',
        durationSeconds: 120,
      },
    ],
    caution: 'Nếu chân sưng phù một bên đột ngột kèm đau nóng đỏ bắp chân, không xoa bóp mạnh mà cần đi khám ngay.',
    stopSigns: ['Đau nhói bắp chân một bên bất thường', 'Tê buốt lan xuống bàn chân'],
  },
  {
    id: 'ex-breathing',
    poseId: 'breathing',
    title: 'Hít thở sâu bụng & Giãn cơ cổ vai gáy',
    emoji: '🌬️',
    trimesters: [1, 2, 3],
    durationLabel: '5–10 phút',
    frequency: 'Mỗi ngày (bất kỳ lúc nào căng thẳng hoặc trước ngủ)',
    intensity: 'Rất nhẹ',
    equipment: 'Ghế tựa êm hoặc thảm + gối ôm bà bầu',
    breathingCue: 'Quy tắc 4–6: Hít vào 4 giây qua mũi – Thở ra 6 giây êm qua miệng.',
    benefitsForMomAndBaby:
      'Tăng cung cấp oxy cho mẹ và bé, hạ nhịp tim và huyết áp khi hồi hộp, đồng thời là kỹ thuật giảm đau tự nhiên quan trọng khi chuyển dạ.',
    detailedSteps: [
      {
        title: 'Ổn định tư thế & thả lỏng vai',
        instruction:
          'Ngồi xếp bằng thoải mái trên gối hoặc nằm nghiêng bên trái. Xoay tròn hai vai lên – ra sau – xuống dưới 5 lần để trút bỏ căng thẳng ở cổ vai gáy.',
        durationSeconds: 45,
      },
      {
        title: 'Nghiêng cổ giãn hai bên vai gáy',
        instruction:
          'Từ từ nghiêng đầu sang phải (tai hướng về vai phải, không nhấc vai lên), giữ 15 giây rồi đổi sang trái 15 giây.',
        durationSeconds: 45,
        tip: 'Mỗi bên giữ nhẹ nhàng, không dùng tay kéo mạnh đầu.',
      },
      {
        title: 'Thực hành thở bụng 4–6 kết nối với bé',
        instruction:
          'Đặt hai tay lên bụng. Hít chậm qua mũi đếm 1–2–3–4 cho bụng phình mềm; rồi chúm môi thở ra thật êm đếm 1–2–3–4–5–6.',
        durationSeconds: 180,
        tip: 'Có thể vừa thở vừa thì thầm trò chuyện hoặc vuốt nhẹ bụng cho bé nghe.',
      },
      {
        title: 'Thả lỏng toàn thân kết thúc',
        instruction:
          'Trở về nhịp thở tự nhiên, nhắm mắt nghỉ ngơi 1 phút và cảm nhận sự bình yên của hai mẹ con.',
        durationSeconds: 60,
      },
    ],
    caution: 'Nếu thấy hơi choáng do thở quá sâu hoặc quá nhanh, hãy dừng đếm và thở bình thường trở lại.',
    stopSigns: ['Choáng váng, tê đầu ngón tay', 'Khó thở tức ngực'],
  },
];
