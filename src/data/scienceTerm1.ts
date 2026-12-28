import { ScienceLesson } from '../types';

/**
 * Tự nhiên và Xã hội 2 (Kết nối tri thức với cuộc sống)
 * HỌC KÌ 1 (Chủ đề 1, 2, 3: Bài 1–4, 6–9, 11–14)
 * & ÔN TẬP HK1 (Bài 5, Bài 10, Bài 15)
 * 100% bám sát SGK đính kèm (tr.6–57).
 */
export const SCIENCE_TERM_1_LESSONS: ScienceLesson[] = [
  /* =====================================================================
   * CHỦ ĐỀ 1: GIA ĐÌNH (Bài 1–5, tr.6–23)
   * ===================================================================== */
  {
    id: 'sci-b1',
    category: 'term-1',
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Gia đình',
    lessonNumber: 1,
    order: 1,
    badge: 'Bài 1 · tr.6–9',
    title: 'Các thế hệ trong gia đình',
    subtitle: 'Gia đình hai thế hệ, ba thế hệ và sự yêu thương, chia sẻ giữa các thành viên',
    symbol: '👨‍👩‍👧‍👦',
    sourcePages: 'SGK tr.6–9',
    sunNote:
      'Gia đình hai thế hệ thường có bố mẹ và con. Gia đình ba thế hệ có ông bà, bố mẹ và con. Mỗi gia đình thường có các thế hệ cùng chung sống. Mọi người luôn yêu thương, chăm sóc và chia sẻ công việc nhà với nhau.',
    keyPoints: [
      'Những người ngang hàng trên sơ đồ các thế hệ là cùng một thế hệ.',
      'Gia đình Hoa có 3 thế hệ: ông bà (thế hệ 1), bố mẹ (thế hệ 2), Hoa và em trai Hoa (thế hệ 3).',
      'Mọi người trong gia đình cần quan tâm, chăm sóc, chia sẻ công việc nhà với nhau.',
    ],
    questions: [
      {
        id: 'b1-q1',
        activityLabel: 'Khám phá · tr.6',
        type: 'order',
        prompt:
          'Quan sát tranh gia đình Hoa đi chơi công viên. Em hãy sắp xếp các thành viên trong gia đình Hoa theo thứ tự từ người nhiều tuổi đến người ít tuổi:',
        visualId: 'family-park',
        orderDirectionLabel: 'Từ nhiều tuổi nhất → ít tuổi nhất',
        orderItems: ['Hoa', 'Bố, mẹ', 'Em trai của Hoa', 'Ông, bà'],
        correctOrder: ['Ông, bà', 'Bố, mẹ', 'Hoa', 'Em trai của Hoa'],
        hint: 'Trong gia đình, ông bà nhiều tuổi nhất, sau đó đến bố mẹ, rồi đến chị Hoa và ít tuổi nhất là em trai của Hoa.',
        solution:
          'Thứ tự từ người nhiều tuổi đến người ít tuổi trong gia đình Hoa là: Ông, bà → Bố, mẹ → Hoa → Em trai của Hoa.',
      },
      {
        id: 'b1-q2',
        activityLabel: 'Khám phá · tr.7',
        type: 'mcq',
        prompt:
          'Quan sát sơ đồ các thế hệ trong gia đình Hoa (những người ngang hàng là cùng một thế hệ). Gia đình Hoa có mấy thế hệ cùng chung sống?',
        visualId: 'family-tree',
        options: [
          { key: 'A', text: '2 thế hệ (chỉ có bố mẹ và con)' },
          { key: 'B', text: '3 thế hệ (ông bà; bố mẹ; Hoa và em của Hoa)' },
          { key: 'C', text: '4 thế hệ (cụ, ông bà, bố mẹ và con)' },
          { key: 'D', text: '1 thế hệ' },
        ],
        correctKeys: ['B'],
        hint: 'Đếm số hàng ngang trên sơ đồ: Hàng 1 có ông và bà; Hàng 2 có mẹ và bố; Hàng 3 có Hoa và em của Hoa.',
        solution:
          'Đáp án B. Gia đình Hoa có 3 thế hệ cùng chung sống: thế hệ thứ nhất là ông bà, thế hệ thứ hai là bố mẹ, thế hệ thứ ba là Hoa và em của Hoa.',
      },
      {
        id: 'b1-q3',
        activityLabel: 'Khám phá · tr.7',
        type: 'fill-blanks',
        prompt: 'Hoàn thành lời ghi nhớ của Mặt Trời về các thế hệ trong gia đình:',
        wordBank: ['hai thế hệ', 'ba thế hệ', 'ông bà', 'bố mẹ'],
        blanks: [
          {
            id: 'b1-f1',
            before: 'Gia đình ',
            after: ' thường có bố mẹ và con.',
            acceptedAnswers: ['hai thế hệ', '2 thế hệ'],
            displayAnswer: 'hai thế hệ',
          },
          {
            id: 'b1-f2',
            before: 'Gia đình ',
            after: ' có ông bà, bố mẹ và con.',
            acceptedAnswers: ['ba thế hệ', '3 thế hệ'],
            displayAnswer: 'ba thế hệ',
          },
        ],
        hint: 'Gia đình chỉ có bố mẹ và con gọi là gia đình mấy thế hệ? Thêm ông bà nữa là mấy thế hệ?',
        solution:
          'Gia đình hai thế hệ thường có bố mẹ và con. Gia đình ba thế hệ có ông bà, bố mẹ và con.',
      },
      {
        id: 'b1-q4',
        activityLabel: 'Khám phá · tr.8',
        type: 'multi-select',
        prompt:
          'Quan sát tranh gia đình sum họp ở trang 8. Những việc làm nào dưới đây thể hiện sự quan tâm, chăm sóc giữa các thế hệ trong tranh?',
        options: [
          { key: 'A', text: 'Mẹ bóp vai cho bà' },
          { key: 'B', text: 'Ông dạy cháu gấp giấy và cháu lau bàn cùng ông' },
          { key: 'C', text: 'Bố bưng đĩa hoa quả, em nhỏ bê hộp bánh mời cả nhà' },
          { key: 'D', text: 'Các bạn bỏ đi chơi, không giúp đỡ ai' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Hãy chọn tất cả những hành động đẹp thể hiện sự yêu thương, chăm sóc ông bà và chia sẻ việc nhà.',
        solution:
          'Đáp án đúng là A, B, C: Mẹ bóp vai cho bà, ông cùng cháu lau bàn/gấp giấy, bố bưng hoa quả và em nhỏ bê hộp bánh cùng cả nhà quây quần.',
      },
      {
        id: 'b1-q5',
        activityLabel: 'Thực hành & Vận dụng · tr.8–9',
        type: 'open-voice',
        prompt:
          'Quan sát 2 tình huống trong tranh:\n• Tình huống 1: Đã 6 giờ tối, mẹ đi làm về muộn xách nhiều đồ nặng nói "Xin lỗi các con, mẹ về muộn quá!", em gái nhỏ chạy ra nói "Mẹ ơi, con đói!".\n• Tình huống 2: Ông nhờ "Cháu đọc báo cho ông nghe nhé!" đúng lúc bạn đứng ngoài cửa rủ "Nam ơi, đi chơi không?".\nNếu gặp những tình huống đó, em sẽ nói và làm gì?',
        visualId: 'family-care-situations',
        guidePrompts: [
          'Tình huống 1: Em giúp mẹ xách đồ, dỗ em gái và phụ mẹ việc gì?',
          'Tình huống 2: Em sẽ trả lời bạn thế nào để đọc báo giúp ông?',
          'Kể thêm 1 việc em đã làm thể hiện sự quan tâm với người thân trong gia đình em.',
        ],
        hint: 'Ở tình huống 1, hãy đón đồ cho mẹ, lấy nước cho mẹ nghỉ và dỗ em gái. Ở tình huống 2, hãy hẹn bạn chơi sau để đọc báo cho ông nghe trước.',
        solution:
          'Gợi ý trả lời:\n• Tình huống 1: Em chạy ra đỡ túi đồ giúp mẹ, rót cốc nước mời mẹ uống cho đỡ mệt, dỗ em gái: "Em ngoan đợi chị phụ mẹ dọn cơm nhé!".\n• Tình huống 2: Em nói với bạn: "Cậu đợi mình một lát hoặc chiều mình ra chơi nhé, giờ mình đọc báo cho ông nghe đã!" rồi ngồi đọc báo cho ông nghe.',
      },
    ],
  },

  {
    id: 'sci-b2',
    category: 'term-1',
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Gia đình',
    lessonNumber: 2,
    order: 2,
    badge: 'Bài 2 · tr.10–13',
    title: 'Nghề nghiệp của người lớn trong gia đình',
    subtitle: 'Nghề nghiệp tạo ra thu nhập và các công việc tình nguyện không nhận lương',
    symbol: '👩‍⚕️',
    sourcePages: 'SGK tr.10–13',
    sunNote:
      'Nghề nghiệp tạo ra thu nhập để đảm bảo cuộc sống và của cải, vật chất cho gia đình và xã hội. Có nhiều công việc tình nguyện không nhận lương mang đến giá trị tốt đẹp cho cuộc sống. "Lao động là vinh quang" (Hồ Chí Minh).',
    keyPoints: [
      'Các nghề có thu nhập trong bài: đánh bắt cá (ngư dân), chiến sĩ hải quân, công nhân may, thợ làm nón, nông dân gặt lúa, người bán hoa quả.',
      'Các công việc tình nguyện không nhận lương: thanh niên tình nguyện làm đường, bác sĩ khám bệnh miễn phí, cô giáo dạy lớp học tình thương.',
      'Mọi nghề nghiệp lương thiện và công việc tình nguyện đều đáng quý.',
    ],
    questions: [
      {
        id: 'b2-q1',
        activityLabel: 'Khám phá · tr.10–11',
        type: 'match',
        prompt:
          'Quan sát 6 hình minh họa các nghề nghiệp (hình 2–7 trong SGK). Hãy nối tên nghề nghiệp với lợi ích của nghề đó:',
        visualId: 'jobs-gallery',
        matchLeftTitle: 'Nghề nghiệp',
        matchRightTitle: 'Lợi ích mang lại',
        matchPairs: [
          { id: 'p1', left: '1. Ngư dân đánh bắt cá', right: 'Cung cấp cá, hải sản làm thức ăn' },
          { id: 'p2', left: '2. Chiến sĩ hải quân', right: 'Bảo vệ biển đảo Tổ quốc bình yên' },
          { id: 'p3', left: '3. Công nhân may', right: 'May ra quần áo đẹp cho mọi người' },
          { id: 'p4', left: '4. Nông dân trồng lúa', right: 'Tạo ra thóc gạo nuôi sống mọi người' },
        ],
        hint: 'Chú ý trang phục và dụng cụ ở từng ô hình 1, 2, 3, 4, 5, 6 để nối đúng lợi ích của từng nghề.',
        solution:
          'Ngư dân: cung cấp cá, hải sản; Chiến sĩ hải quân: bảo vệ biển đảo; Công nhân may: may quần áo; Nông dân: làm ra thóc gạo. Ngoài ra còn có thợ làm nón lá (tạo nón che nắng mưa) và người bán hoa quả (cung cấp trái cây tươi).',
      },
      {
        id: 'b2-q2',
        activityLabel: 'Khám phá · tr.12',
        type: 'multi-select',
        prompt:
          'Quan sát 3 hình về công việc tình nguyện (tr.12). Những thông tin nào trong tranh cho em biết đó là công việc tình nguyện không nhận lương?',
        visualId: 'volunteer-work',
        options: [
          { key: 'A', text: 'Áo xanh có chữ "Thanh niên tình nguyện" đang đắp, sửa đường' },
          { key: 'B', text: 'Bác sĩ khám bệnh dưới tấm biển "Khám bệnh miễn phí"' },
          { key: 'C', text: 'Cô giáo dạy các em nhỏ dưới tấm biển "Lớp học tình thương"' },
          { key: 'D', text: 'Cửa hàng thu tiền mua bán hoa quả' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Nhìn kỹ các dòng chữ đặc trưng trên áo và biển hiệu trong 3 bức tranh ở trang 12.',
        solution:
          'Đáp án A, B, C: Dòng chữ "Thanh niên tình nguyện", "Khám bệnh miễn phí" và "Lớp học tình thương" cho thấy đây là những công việc tình nguyện không nhận lương nhưng mang lại giá trị rất tốt đẹp cho xã hội.',
      },
      {
        id: 'b2-q3',
        activityLabel: 'Thực hành · tr.12–13',
        type: 'true-false',
        prompt: 'Phân loại các công việc dưới đây: Đâu là nghề tạo ra thu nhập, đâu là công việc tình nguyện không nhận lương?',
        tfTrueLabel: 'Nghề có thu nhập',
        tfFalseLabel: 'Tình nguyện không lương',
        tfRows: [
          {
            id: 'tf1',
            statement: 'Cô thợ làm nón lá và bán nón',
            answer: 'T',
            explanation: 'Làm nón lá là nghề thủ công giúp tạo ra thu nhập cho gia đình.',
          },
          {
            id: 'tf2',
            statement: 'Bác sĩ khám bệnh miễn phí cho người dân vùng khó khăn',
            answer: 'F',
            explanation: 'Khám bệnh miễn phí là công việc tình nguyện không nhận lương.',
          },
          {
            id: 'tf3',
            statement: 'Các bạn học sinh quyên góp sách lập "Tủ sách ủng hộ vùng khó khăn"',
            answer: 'F',
            explanation: 'Ủng hộ sách là hoạt động tình nguyện vì cộng đồng, không nhận lương.',
          },
          {
            id: 'tf4',
            statement: 'Cô chú công nhân may quần áo tại xưởng may',
            answer: 'T',
            explanation: 'Công nhân may làm việc tạo ra của cải vật chất và nhận lương.',
          },
        ],
        hint: 'Công việc miễn phí, tình thương, ủng hộ vùng khó khăn là việc tình nguyện không nhận lương.',
        solution:
          'Nghề có thu nhập: thợ làm nón lá, công nhân may. Công việc tình nguyện không lương: khám bệnh miễn phí, làm "Tủ sách ủng hộ vùng khó khăn".',
      },
      {
        id: 'b2-q4',
        activityLabel: 'Vận dụng · tr.12–13',
        type: 'open-voice',
        prompt:
          'Chia sẻ với bạn: Lớn lên, em thích làm nghề gì? Vì sao em muốn làm nghề đó? (Em cũng có thể kể nghề nghiệp của bố mẹ em nữa nhé!)',
        guidePrompts: [
          'Lớn lên em mơ ước làm nghề gì? (ví dụ: bác sĩ, cô giáo, kĩ sư, đầu bếp...)',
          'Nghề đó mang lại lợi ích gì cho mọi người và xã hội?',
          'Vì sao em muốn tham gia kế hoạch "Tủ sách ủng hộ vùng khó khăn"?',
        ],
        hint: 'Em hãy nói rõ tên nghề nghiệp mơ ước và lợi ích tốt đẹp của nghề đó nhé.',
        solution:
          'Gợi ý: "Lớn lên em thích làm cô giáo để dạy các bạn nhỏ học đọc, học viết và biết thêm nhiều điều hay" hoặc "Em thích làm bác sĩ để khám chữa bệnh giúp mọi người luôn khoẻ mạnh". Kế hoạch "Tủ sách ủng hộ vùng khó khăn" giúp các bạn vùng xa có thêm nhiều sách hay để đọc.',
      },
    ],
  },

  {
    id: 'sci-b3',
    category: 'term-1',
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Gia đình',
    lessonNumber: 3,
    order: 3,
    badge: 'Bài 3 · tr.14–17',
    title: 'Phòng tránh ngộ độc khi ở nhà',
    subtitle: 'Nhận biết nguyên nhân gây ngộ độc qua đường ăn uống và cách bảo quản an toàn',
    symbol: '🍎',
    sourcePages: 'SGK tr.14–17',
    sunNote:
      'Cất giữ, bảo quản thức ăn không cẩn thận; ăn thức ăn ôi thiu, mốc, hỏng; uống thuốc không đúng cách,... là những nguyên nhân có thể gây ngộ độc. "Ăn chín, uống sôi"; cất giữ, bảo quản thức ăn, đồ uống,... cẩn thận, đúng cách và sử dụng thuốc theo đúng hướng dẫn của bác sĩ.',
    keyPoints: [
      'Nguyên nhân gây ngộ độc: ăn thức ăn ôi thiu/mốc/quá hạn, thức ăn bị ruồi muỗi đậu vào, để nhầm nước rửa bát cạnh dầu ăn, để thuốc chung với kẹo, uống thuốc không đúng cách.',
      'Cách nhận biết thực phẩm an toàn: xem ngày sản xuất, hạn sử dụng, cách bảo quản và kiểm tra màu sắc, mùi vị.',
      'Khi có người bị đau bụng, nghi ngộ độc: báo ngay cho bố mẹ/người lớn hoặc gọi cấp cứu 115.',
    ],
    questions: [
      {
        id: 'b3-q1',
        activityLabel: 'Khám phá · tr.14–15',
        type: 'multi-select',
        prompt:
          'Quan sát tranh buổi trò chuyện với bác sĩ và các hình 2–7 (tr.14–15). Những lí do nào có thể gây ngộ độc qua đường ăn uống khi ở nhà?',
        visualId: 'food-poisoning',
        options: [
          { key: 'A', text: 'Ăn phải hoa quả dập hỏng, bánh mì bị mốc hoặc thức ăn có mùi thiu' },
          { key: 'B', text: 'Ăn thức ăn không đậy lồng bàn, bị ruồi, muỗi đậu vào' },
          { key: 'C', text: 'Để nước rửa bát cạnh dầu ăn, để kẹo trong tủ thuốc dễ ăn uống nhầm' },
          { key: 'D', text: 'Ăn thức ăn quá hạn sử dụng hoặc uống thuốc không đúng cách' },
        ],
        correctKeys: ['A', 'B', 'C', 'D'],
        hint: 'Cả 4 trường hợp này đều xuất hiện trong tranh bác sĩ giải thích và hình 2, 3, 4, 5, 6, 7 ở SGK trang 14–15 đấy!',
        solution:
          'Tất cả các đáp án A, B, C, D đều đúng. Thức ăn mốc/ôi thiu/quá hạn, bị ruồi đậu vào, cất giữ hoá chất và thuốc không cẩn thận đều dễ gây ngộ độc.',
      },
      {
        id: 'b3-q2',
        activityLabel: 'Khám phá · tr.16',
        type: 'true-false',
        prompt:
          'Quan sát cách cất giữ, bảo quản thức ăn, đồ uống, đồ dùng trong gia đình Minh (tr.16–17). Việc nào NÊN làm và việc nào KHÔNG NÊN làm?',
        visualId: 'safe-storage',
        tfTrueLabel: 'Nên làm',
        tfFalseLabel: 'Không nên',
        tfRows: [
          {
            id: 'b3-tf1',
            statement: 'Cất sữa chua, thức ăn thừa đã đậy kín vào ngăn mát tủ lạnh',
            answer: 'T',
            explanation: 'Nên làm: giúp thực phẩm tươi lâu, không bị ôi thiu.',
          },
          {
            id: 'b3-tf2',
            statement: 'Đậy thức ăn cẩn thận bằng lồng bàn sạch sẽ',
            answer: 'T',
            explanation: 'Nên làm: ngăn ruồi, muỗi, bụi bẩn bám vào thức ăn.',
          },
          {
            id: 'b3-tf3',
            statement: 'Để chai nước rửa bát ngay sát cạnh chai dầu ăn trên kệ gia vị',
            answer: 'F',
            explanation: 'Không nên: rất dễ lấy nhầm nước rửa bát thay cho dầu ăn gây ngộ độc.',
          },
          {
            id: 'b3-tf4',
            statement: 'Xem kỹ Ngày sản xuất, Hạn sử dụng và Cách bảo quản trên bao bì hộp sữa, thịt, bánh mì',
            answer: 'T',
            explanation: 'Nên làm: giúp nhận biết thực phẩm còn hạn dùng và bảo quản đúng nơi quy định.',
          },
        ],
        hint: 'Nhớ bảng phân loại NÊN và KHÔNG NÊN của bạn nhỏ ở trang 17 nhé!',
        solution:
          'Nên làm: bảo quản trong tủ lạnh, đậy lồng bàn, kiểm tra ngày sản xuất – hạn sử dụng. Không nên: để nước rửa bát lẫn với dầu ăn hoặc ăn đồ đã mốc, ôi thiu.',
      },
      {
        id: 'b3-q3',
        activityLabel: 'Thực hành · tr.16',
        type: 'mcq',
        prompt:
          'Quan sát nhãn hộp sữa tươi (Ngày sản xuất: 2-10-2020; Hạn sử dụng: 9-10-2020; Cách bảo quản: Ngăn mát tủ lạnh). Muốn nhận biết thức ăn, đồ uống đóng gói có an toàn không, em cần xem những thông tin nào trên bao bì?',
        options: [
          { key: 'A', text: 'Chỉ cần nhìn màu sắc vỏ hộp đẹp là được' },
          { key: 'B', text: 'Ngày sản xuất (hoặc ngày đóng gói), hạn sử dụng và cách bảo quản' },
          { key: 'C', text: 'Chỉ cần xem giá tiền của sản phẩm' },
          { key: 'D', text: 'Không cần xem thông tin gì trên vỏ hộp' },
        ],
        correctKeys: ['B'],
        hint: 'Nhìn vào 3 thông tin in trên nhãn hộp sữa, khay thịt và túi bánh mì ở trang 16 SGK.',
        solution:
          'Đáp án B. Khi dùng thực phẩm đóng gói, cần kiểm tra kỹ ngày sản xuất/đóng gói, hạn sử dụng và cách bảo quản (ngăn mát tủ lạnh hay nơi thoáng mát).',
      },
      {
        id: 'b3-q4',
        activityLabel: 'Thực hành xử lí tình huống · tr.17',
        type: 'mcq',
        prompt:
          'Tình huống trang 17: Em trai vừa ăn miếng dưa hấu bị hỏng xong thì ôm bụng khóc nói "Chị ơi, em đau bụng quá!". Nếu là chị, em sẽ làm gì?',
        options: [
          { key: 'A', text: 'Tự lấy thuốc người lớn trong tủ cho em uống' },
          { key: 'B', text: 'Mặc kệ em ngồi khóc rồi đi chơi tiếp' },
          { key: 'C', text: 'Bình tĩnh gọi điện báo ngay cho bố mẹ/người lớn hoặc gọi cấp cứu 115' },
          { key: 'D', text: 'Cho em ăn thêm miếng dưa hấu nữa' },
        ],
        correctKeys: ['C'],
        hint: 'Nhìn hai đám mây suy nghĩ của chị gái trong tranh trang 17: "Bố ơi,..." và số điện thoại "115".',
        solution:
          'Đáp án C. Khi nghi ngờ em bị ngộ độc thức ăn, cần gọi ngay cho bố mẹ/người lớn gần nhất hoặc gọi cấp cứu 115 để đưa em đi khám kịp thời, tuyệt đối không tự ý cho uống thuốc.',
      },
    ],
  },

  {
    id: 'sci-b4',
    category: 'term-1',
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Gia đình',
    lessonNumber: 4,
    order: 4,
    badge: 'Bài 4 · tr.18–21',
    title: 'Giữ sạch nhà ở',
    subtitle: 'Các việc làm giữ vệ sinh nhà ở, thứ tự quét nhà – rửa cốc chén và tái chế hộp giấy',
    symbol: '🧹',
    sourcePages: 'SGK tr.18–21',
    sunNote:
      '"Nhà sạch thì mát, bát sạch ngon cơm". Hãy cùng bố mẹ dọn dẹp nhà cửa nhé! Giữ gìn nhà ở sạch sẽ là yêu quý ngôi nhà của mình. Em hãy làm những việc phù hợp với mình nhé!',
    keyPoints: [
      'Những việc phù hợp giúp giữ sạch nhà: lau bàn, cọ rửa nhà vệ sinh cùng bố (đeo khẩu trang, găng tay), quét sân, rửa bát cùng mẹ.',
      'Trình tự quét nhà: Quét gom rác → Hót rác vào hót rác → Đổ rác vào thùng rác.',
      'Trình tự rửa cốc chén: Rửa bằng nước rửa chén → Tráng sạch dưới vòi nước → Tráng lại nước sạch → Úp ráo cốc chén lên khay.',
      'Làm hộp đựng đồ dùng từ hộp giấy đã qua sử dụng giúp gọn gàng và giảm rác thải.',
    ],
    questions: [
      {
        id: 'b4-q1',
        activityLabel: 'Thực hành · tr.19',
        type: 'order',
        prompt:
          'Quan sát hình "Quét nhà" (tr.19). Hãy sắp xếp đúng trình tự các bước thực hiện việc quét nhà:',
        visualId: 'clean-house-steps',
        orderDirectionLabel: 'Bước 1 → Bước 2 → Bước 3',
        orderItems: [
          'Đổ rác từ hót rác vào thùng rác có nắp đậy',
          'Đeo khẩu trang, cầm chổi quét gom rác lại một chỗ',
          'Hót gọn đống rác vào chiếc hót rác',
        ],
        correctOrder: [
          'Đeo khẩu trang, cầm chổi quét gom rác lại một chỗ',
          'Hót gọn đống rác vào chiếc hót rác',
          'Đổ rác từ hót rác vào thùng rác có nắp đậy',
        ],
        hint: 'Đầu tiên phải quét gom rác (hình 2), sau đó hót rác vào hót (hình 3), cuối cùng mới đổ rác vào thùng (hình 1).',
        solution:
          'Trình tự đúng khi quét nhà: (1) Đeo khẩu trang, quét gom rác → (2) Hót rác vào hót rác → (3) Đổ rác vào thùng rác.',
      },
      {
        id: 'b4-q2',
        activityLabel: 'Thực hành · tr.19',
        type: 'order',
        prompt:
          'Quan sát 4 hình "Rửa cốc chén" (tr.19). Hãy sắp xếp đúng trình tự các bước rửa cốc chén:',
        orderDirectionLabel: 'Bước 1 → Bước 2 → Bước 3 → Bước 4',
        orderItems: [
          'Úp cốc chén gọn gàng lên khay cho ráo nước',
          'Rửa sạch cốc chén với xà phòng/nước rửa chén (cọ tạo bọt)',
          'Tráng sạch xà phòng dưới vòi nước sạch',
          'Tráng lại lần nữa trong chậu nước sạch cho hết hẳn bọt',
        ],
        correctOrder: [
          'Rửa sạch cốc chén với xà phòng/nước rửa chén (cọ tạo bọt)',
          'Tráng sạch xà phòng dưới vòi nước sạch',
          'Tráng lại lần nữa trong chậu nước sạch cho hết hẳn bọt',
          'Úp cốc chén gọn gàng lên khay cho ráo nước',
        ],
        hint: 'Trong SGK trang 19: rửa bọt (hình 4) → xả nước dưới vòi (hình 3) → tráng sạch lại trong chậu (hình 1) → úp lên khay (hình 2).',
        solution:
          'Trình tự đúng: Cọ rửa sạch với nước rửa chén → Xả sạch bọt dưới vòi nước → Tráng sạch lại trong chậu nước → Úp cốc chén ráo nước lên khay.',
      },
      {
        id: 'b4-q3',
        activityLabel: 'Vận dụng · tr.20–21',
        type: 'order',
        prompt:
          'Để làm hộp đựng đồ dùng từ hộp giấy đã qua sử dụng (tr.21), em thực hiện theo thứ tự các bước nào?',
        orderDirectionLabel: 'Bước 1 → Bước 2 → Bước 3',
        orderItems: [
          'Vẽ và trang trí xung quanh hộp theo ý tưởng của em',
          'Cắt nắp hộp giấy thành chiếc hộp mở miệng',
          'Dán giấy màu xung quanh hộp',
        ],
        correctOrder: [
          'Cắt nắp hộp giấy thành chiếc hộp mở miệng',
          'Dán giấy màu xung quanh hộp',
          'Vẽ và trang trí xung quanh hộp theo ý tưởng của em',
        ],
        hint: 'Nhìn 3 gạch đầu dòng ở mục "Các bước thực hiện" (tr.21): Cắt nắp → Dán giấy màu → Vẽ và trang trí.',
        solution:
          'Thứ tự đúng: Bước 1: Cắt nắp hộp giấy → Bước 2: Dán giấy màu quanh hộp → Bước 3: Vẽ và trang trí xung quanh hộp. Làm hộp từ vật liệu đã qua sử dụng giúp giảm rác thải và giữ nhà gọn gàng.',
      },
      {
        id: 'b4-q4',
        activityLabel: 'Thực hành xử lí tình huống · tr.20',
        type: 'open-voice',
        prompt:
          'Cuối tuần, Hoa đến nhà Minh chơi và thấy bếp còn nồi bát bẩn chưa rửa có ruồi bay, sàn nhà vương hộp sữa đổ, còn em nhỏ đang kéo đứt giấy vệ sinh vứt bừa bãi.\n1. Nêu nhận xét của em về căn phòng trên.\n2. Nếu là Hoa, em sẽ nói gì với Minh và em của Minh?',
        guidePrompts: [
          'Căn phòng hiện tại trông như thế nào? Có gọn gàng, sạch sẽ không?',
          'Nếu là Hoa, em sẽ khuyên em nhỏ và rủ Minh làm gì?',
        ],
        hint: 'Căn phòng rất bừa bộn và mất vệ sinh. Hoa có thể nhẹ nhàng nhắc em nhỏ không nghịch giấy vệ sinh và cùng Minh dọn dẹp lại nhà cửa.',
        solution:
          'Gợi ý trả lời:\n1. Căn phòng rất bừa bộn, bẩn thỉu, mất vệ sinh (xoong nồi chưa rửa có ruồi, sữa đổ ra sàn, giấy vệ sinh xả bừa bãi).\n2. Nếu là Hoa, em sẽ nhẹ nhàng nói với em nhỏ không kéo giấy vệ sinh bừa bãi nữa, rồi rủ Minh cùng nhau lau sàn, thu dọn đồ đạc và rửa bát đĩa cho căn nhà sạch sẽ.',
      },
    ],
  },

  {
    id: 'sci-b5',
    category: 'review-1',
    themeNumber: 1,
    themeTitle: 'Chủ đề 1: Gia đình',
    lessonNumber: 5,
    order: 5,
    badge: 'Bài 5 · Ôn tập CĐ1 · tr.22–23',
    title: 'Ôn tập chủ đề Gia đình',
    subtitle: 'Hệ thống hoá kiến thức về các thế hệ, nghề nghiệp, phòng tránh ngộ độc và giữ sạch nhà ở',
    symbol: '🏡',
    sourcePages: 'SGK tr.22–23',
    sunNote:
      'Bây giờ, em có thể: Làm được một số việc thể hiện sự quan tâm, chăm sóc đối với các thế hệ trong gia đình; nói được nghề nghiệp của người lớn và nghề em yêu thích; biết cách phòng tránh ngộ độc qua đường ăn uống và giữ gìn vệ sinh nhà ở.',
    keyPoints: [
      'Gia đình gồm 4 nhánh chính: Các thế hệ, Nghề nghiệp, Giữ sạch nhà ở, Phòng tránh ngộ độc.',
      'Phân loại cất giữ an toàn: Hoá chất → Tủ bảo quản hoá chất; Rau củ, hoa quả, thịt cá → Tủ lạnh; Thuốc → Tủ thuốc gia đình.',
    ],
    questions: [
      {
        id: 'b5-q1',
        activityLabel: 'Ôn tập 1 · tr.22',
        type: 'match',
        prompt:
          'Hoàn thành sơ đồ chủ đề GIA ĐÌNH (tr.22) bằng cách nối mỗi nhánh với đúng ví dụ tương ứng:',
        matchLeftTitle: 'Nhánh kiến thức Gia đình',
        matchRightTitle: 'Ví dụ hoàn thiện sơ đồ',
        matchPairs: [
          { id: 'r1', left: 'Các thế hệ', right: 'Ông bà, bố mẹ, con cái' },
          { id: 'r2', left: 'Nghề nghiệp', right: 'Bác sĩ, giáo viên, nông dân, công nhân' },
          { id: 'r3', left: 'Giữ sạch nhà ở', right: 'Quét nhà, lau bàn, rửa bát' },
          { id: 'r4', left: 'Phòng tránh ngộ độc', right: 'Bảo quản thức ăn, ăn chín uống sôi, dùng thuốc đúng cách' },
        ],
        hint: 'Nhớ lại sơ đồ hình ngôi nhà ở trang 22 SGK với 4 nhánh màu cam, hồng, xanh dương và xanh lá.',
        solution:
          'Các thế hệ: ông bà, bố mẹ, con cái; Nghề nghiệp: bác sĩ, giáo viên, nông dân...; Giữ sạch nhà ở: quét nhà, lau bàn, rửa bát...; Phòng tránh ngộ độc: bảo quản thức ăn, ăn chín uống sôi, không ăn đồ ôi thiu.',
      },
      {
        id: 'b5-q2',
        activityLabel: 'Ôn tập 2 · tr.22',
        type: 'multi-select',
        prompt:
          'Quan sát 3 hình gia đình Hoa chuẩn bị sinh nhật bà (tr.22). Những việc làm nào thể hiện sự quan tâm đến bà của gia đình Hoa?',
        options: [
          { key: 'A', text: 'Hoa tự làm tấm thiệp ghi "Chúc mừng sinh nhật bà"' },
          { key: 'B', text: 'Bố mẹ và em chọn mua chiếc khăn ấm tặng bà' },
          { key: 'C', text: 'Cả nhà sum vầy chúc mừng, Hoa tặng thiệp chúc bà mạnh khoẻ' },
          { key: 'D', text: 'Quên ngày sinh nhật của bà' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Xem kỹ 3 bức tranh ở bài tập 2 trang 22.',
        solution:
          'Đáp án A, B, C đều là những việc làm ấm áp thể hiện tình yêu thương, sự quan tâm của cả gia đình Hoa dành cho bà.',
      },
      {
        id: 'b5-q3',
        activityLabel: 'Trò chơi sắp xếp · tr.23',
        type: 'match',
        prompt:
          'Chơi trò chơi trang 23: Sắp xếp thức ăn, đồ uống, đồ dùng (a, b, c, d, e) vào đúng vị trí (A: Tủ bảo quản hoá chất, B: Tủ lạnh, C: Tủ thuốc) để đảm bảo vệ sinh và an toàn:',
        visualId: 'safe-storage',
        matchLeftTitle: 'Nhóm thực phẩm / đồ dùng',
        matchRightTitle: 'Nơi cất giữ an toàn',
        matchPairs: [
          { id: 's1', left: 'Rau củ tươi (a) và hoa quả (c)', right: 'Tủ lạnh (B)' },
          { id: 's2', left: 'Thịt cá tươi sống (e)', right: 'Ngăn mát / ngăn đá tủ lạnh (B)' },
          { id: 's3', left: 'Cồn 90°, nước tẩy rửa, thuốc diệt kiến, nước lau sàn (b)', right: 'Tủ bảo quản hoá chất (A)' },
          { id: 's4', left: 'Các vỉ thuốc chữa bệnh (d)', right: 'Tủ thuốc gia đình (C)' },
        ],
        hint: 'Thức ăn tươi cất trong tủ lạnh (B), hoá chất tẩy rửa cất riêng vào tủ hoá chất có khoá (A), thuốc uống cất trong tủ thuốc (C).',
        solution:
          'Sắp xếp đúng: a (rau củ), c (hoa quả), e (thịt cá) → B (Tủ lạnh); b (hoá chất tẩy rửa) → A (Tủ bảo quản hoá chất); d (thuốc) → C (Tủ thuốc).',
      },
      {
        id: 'b5-q4',
        activityLabel: 'Vận dụng · tr.23',
        type: 'open-voice',
        prompt: 'Chia sẻ với bạn về lợi ích của nghề nghiệp mà em yêu thích.',
        guidePrompts: [
          'Nghề em yêu thích là nghề gì?',
          'Nghề đó giúp ích gì cho gia đình và xã hội?',
        ],
        hint: 'Nói ngắn gọn tên nghề và 1–2 lợi ích của nghề đó.',
        solution:
          'Gợi ý: Em yêu thích nghề bác sĩ vì bác sĩ khám bệnh, kê đơn thuốc và chăm sóc giúp mọi người mau khỏi ốm, luôn khoẻ mạnh.',
      },
    ],
  },

  /* =====================================================================
   * CHỦ ĐỀ 2: TRƯỜNG HỌC (Bài 6–10, tr.24–41)
   * ===================================================================== */
  {
    id: 'sci-b6',
    category: 'term-1',
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Trường học',
    lessonNumber: 6,
    order: 6,
    badge: 'Bài 6 · tr.24–27',
    title: 'Chào đón ngày khai giảng',
    subtitle: 'Các hoạt động ý nghĩa trong lễ khai giảng và chuẩn bị đón năm học mới',
    symbol: '🥁',
    sourcePages: 'SGK tr.24–27',
    sunNote:
      'Ngày khai giảng thật là vui. Sau tiếng trống khai giảng, các em bắt đầu năm học mới.',
    keyPoints: [
      'Lễ khai giảng diễn ra vào ngày 5 tháng 9 hằng năm, mở đầu năm học mới.',
      'Các hoạt động trong lễ khai giảng (tr.24–25): chào cờ, đón học sinh lớp 1, cô Hiệu trưởng đánh trống khai trường, đại diện học sinh phát biểu, biểu diễn văn nghệ.',
      'Các hoạt động bên lề (tr.26–27): dắt em lớp 1 vào lớp, tặng quà các bạn có hoàn cảnh khó khăn, dọn dẹp sân trường.',
    ],
    questions: [
      {
        id: 'b6-q1',
        activityLabel: 'Khám phá · tr.24–25',
        type: 'multi-select',
        prompt:
          'Quan sát các hình ở trang 24, 25 về lễ khai giảng Trường Tiểu học Ánh Dương. Những hoạt động nào đã diễn ra trong lễ khai giảng?',
        visualId: 'opening-day',
        options: [
          { key: 'A', text: 'Nghi lễ chào cờ đầu năm học mới' },
          { key: 'B', text: 'Đón các em học sinh lớp 1 vào trường' },
          { key: 'C', text: 'Cô Hiệu trưởng đánh trống khai giảng năm học mới' },
          { key: 'D', text: 'Đại diện học sinh phát biểu cảm nghĩ và biểu diễn văn nghệ' },
        ],
        correctKeys: ['A', 'B', 'C', 'D'],
        hint: 'Xem đủ 5 hình đánh số từ 1 đến 5 ở trang 24–25 SGK nhé!',
        solution:
          'Tất cả các đáp án A, B, C, D đều có trong hình 1–5 trang 24–25: chào cờ, đón học sinh lớp 1, đánh trống khai giảng, học sinh phát biểu và múa hát văn nghệ.',
      },
      {
        id: 'b6-q2',
        activityLabel: 'Khám phá · tr.24',
        type: 'mcq',
        prompt: 'Ý nghĩa của ngày lễ khai giảng là gì?',
        options: [
          { key: 'A', text: 'Kết thúc năm học để bắt đầu nghỉ hè' },
          { key: 'B', text: 'Báo hiệu bắt đầu một năm học mới với nhiều niềm vui và cố gắng mới' },
          { key: 'C', text: 'Chỉ là ngày các bạn đến trường để xem văn nghệ' },
          { key: 'D', text: 'Là ngày kiểm tra cuối học kì' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc lại lời Mặt Trời trang 27: "Sau tiếng trống khai giảng, các em bắt đầu năm học mới."',
        solution:
          'Đáp án B. Ngày khai giảng mang ý nghĩa mở đầu một năm học mới, tạo không khí vui tươi, hào hứng cho thầy cô và học sinh.',
      },
      {
        id: 'b6-q3',
        activityLabel: 'Khám phá · tr.26–27',
        type: 'multi-select',
        prompt:
          'Ngoài phần lễ chính, các bạn học sinh trong tranh trang 26–27 còn tham gia những hoạt động ý nghĩa nào?',
        options: [
          { key: 'A', text: 'Chỉ đường và dắt em học sinh lớp 1 đến lớp' },
          { key: 'B', text: 'Tặng quà cho các bạn có hoàn cảnh khó khăn' },
          { key: 'C', text: 'Cùng cô giáo dọn dẹp, quét sân trường và xếp ghế gọn gàng' },
          { key: 'D', text: 'Xả rác ra sân trường sau buổi lễ' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Xem 3 bóng suy nghĩ của các bạn ở trang 26 và 27 SGK.',
        solution:
          'Đáp án A, B, C: Các bạn đã rất tích cực, nhiệt tình giúp đỡ em lớp 1, tặng quà bạn có hoàn cảnh khó khăn và dọn dẹp sân trường sạch đẹp.',
      },
      {
        id: 'b6-q4',
        activityLabel: 'Thực hành & Vận dụng · tr.26',
        type: 'open-voice',
        prompt:
          'Nói với bạn những hoạt động em đã tham gia trong ngày khai giảng. Em thích nhất hoạt động nào? Hãy nói mong muốn của em về ngày khai giảng năm học mới!',
        guidePrompts: [
          'Em nhớ nhất hoạt động nào trong ngày khai giảng (nghe tiếng trống, văn nghệ, gặp lại thầy cô bạn bè...)?',
          'Cảm xúc của em hôm đó thế nào?',
          'Mong muốn của em về ngày khai giảng là gì?',
        ],
        hint: 'Chia sẻ cảm nhận thật của em về ngày khai giảng nhé.',
        solution:
          'Gợi ý: Em rất hào hứng và vui mừng trong ngày khai giảng. Em thích nhất lúc nghe cô Hiệu trưởng đánh trống khai trường và xem tiết mục văn nghệ. Em mong năm học mới mình sẽ học thật giỏi và có thêm nhiều niềm vui bên bạn bè.',
      },
    ],
  },

  {
    id: 'sci-b7',
    category: 'term-1',
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Trường học',
    lessonNumber: 7,
    order: 7,
    badge: 'Bài 7 · tr.28–31',
    title: 'Ngày hội đọc sách của chúng em',
    subtitle: 'Các hoạt động trong Ngày hội đọc sách và ý nghĩa của việc đọc sách',
    symbol: '📚',
    sourcePages: 'SGK tr.28–31',
    sunNote:
      'Ngày 21 tháng 4 hằng năm là Ngày Sách Việt Nam đấy! Sách không chỉ là người bạn, người thầy, sách còn cho ta niềm vui và nhiều điều bổ ích.',
    keyPoints: [
      'Ngày 21 tháng 4 hằng năm là Ngày Sách Việt Nam.',
      'Các hoạt động trong Ngày hội đọc sách: quyên góp sách ("Góp một cuốn sách nhỏ, đọc nghìn cuốn sách hay"), trưng bày – đọc sách, kể chuyện theo sách (Tích Chu), giới thiệu sách yêu thích (Dế Mèn phiêu lưu kí, Người con gái Đất Đỏ, Bác Hồ của chúng em...).',
      'Sách giúp ta khám phá thế giới, tìm hiểu lịch sử, mang lại niềm vui và nhiều điều bổ ích.',
    ],
    questions: [
      {
        id: 'b7-q1',
        activityLabel: 'Khám phá · tr.29',
        type: 'mcq',
        prompt: 'Theo lời nhắc của Mặt Trời (tr.29), Ngày Sách Việt Nam là ngày nào hằng năm?',
        visualId: 'book-festival',
        options: [
          { key: 'A', text: 'Ngày 5 tháng 9' },
          { key: 'B', text: 'Ngày 20 tháng 11' },
          { key: 'C', text: 'Ngày 21 tháng 4' },
          { key: 'D', text: 'Ngày 1 tháng 6' },
        ],
        correctKeys: ['C'],
        hint: 'Xem ô mây của ông Mặt Trời ở góc dưới bên phải trang 29 SGK.',
        solution:
          'Đáp án C. Ngày 21 tháng 4 hằng năm là Ngày Sách Việt Nam.',
      },
      {
        id: 'b7-q2',
        activityLabel: 'Khám phá · tr.28–29',
        type: 'multi-select',
        prompt:
          'Quan sát tranh Ngày hội đọc sách ở trường Minh và Hoa (tr.28–29). Những hoạt động nào đã diễn ra trong ngày hội?',
        options: [
          { key: 'A', text: 'Quyên góp sách với khẩu hiệu "Góp một cuốn sách nhỏ, đọc nghìn cuốn sách hay"' },
          { key: 'B', text: 'Trưng bày sách mới và chọn đọc sách cùng bạn bè' },
          { key: 'C', text: 'Kể chuyện theo sách trên sân khấu (câu chuyện Tích Chu)' },
          { key: 'D', text: 'Giới thiệu cuốn sách yêu thích trước lớp' },
        ],
        correctKeys: ['A', 'B', 'C', 'D'],
        hint: 'Tất cả 4 hoạt động này đều có mặt trên các trang 28, 29, 30 của bài học đấy!',
        solution:
          'Đáp án A, B, C, D: Ngày hội đọc sách gồm quyên góp sách, trưng bày và đọc sách, kể chuyện theo sách và giới thiệu cuốn sách yêu thích.',
      },
      {
        id: 'b7-q3',
        activityLabel: 'Khám phá · tr.28 & 31',
        type: 'fill-blanks',
        prompt: 'Hoàn thành câu ghi nhớ về ý nghĩa của sách (tr.31):',
        wordBank: ['người bạn', 'người thầy', 'niềm vui', 'bổ ích'],
        blanks: [
          {
            id: 'b7-f1',
            before: 'Sách không chỉ là ',
            after: ', ',
            acceptedAnswers: ['người bạn'],
            displayAnswer: 'người bạn',
          },
          {
            id: 'b7-f2',
            before: '',
            after: ', sách còn cho ta niềm vui và nhiều điều ',
            acceptedAnswers: ['người thầy'],
            displayAnswer: 'người thầy',
          },
          {
            id: 'b7-f3',
            before: '',
            after: '.',
            acceptedAnswers: ['bổ ích'],
            displayAnswer: 'bổ ích',
          },
        ],
        hint: 'Đọc câu khẩu hiệu của ngày hội và lời Mặt Trời ở trang 31 SGK.',
        solution:
          'Sách không chỉ là người bạn, người thầy, sách còn cho ta niềm vui và nhiều điều bổ ích.',
      },
      {
        id: 'b7-q4',
        activityLabel: 'Thực hành & Vận dụng · tr.30–31',
        type: 'open-voice',
        prompt:
          'Giới thiệu với bạn cuốn sách em yêu thích nhất theo gợi ý: tên cuốn sách, tác giả, nhân vật và nội dung mà em thích. (Hoặc nêu kế hoạch đọc sách trong tháng của em)',
        guidePrompts: [
          'Tên cuốn sách em thích là gì? (ví dụ: Dế Mèn phiêu lưu kí, truyện cổ tích...)',
          'Trong sách có nhân vật nào và nội dung gì thú vị?',
          'Mỗi tuần em dự định đọc mấy cuốn sách vào lúc nào?',
        ],
        hint: 'Em có thể kể một cuốn truyện ngắn hoặc sách khoa học mà em đã đọc.',
        solution:
          'Gợi ý: Cuốn sách em yêu thích nhất là "Dế Mèn phiêu lưu kí" của nhà văn Tô Hoài. Em thích nhân vật Dế Trũi vì bạn ấy rất tốt bụng, vui tính và biết giúp đỡ bạn bè. Mỗi tuần em sẽ dành 15 phút buổi tối để đọc sách.',
      },
    ],
  },

  {
    id: 'sci-b8',
    category: 'term-1',
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Trường học',
    lessonNumber: 8,
    order: 8,
    badge: 'Bài 8 · tr.32–35',
    title: 'An toàn khi ở trường',
    subtitle: 'Nhận biết tình huống nguy hiểm, rủi ro ở trường và cách phòng tránh an toàn',
    symbol: '🛡️',
    sourcePages: 'SGK tr.32–35',
    sunNote:
      'Khi tham gia các hoạt động ở trường, nhớ giữ an toàn và phòng tránh nguy hiểm, rủi ro em nhé!',
    keyPoints: [
      'Tình huống nguy hiểm ở trường: chen lấn xô đẩy gần cô nhân viên bưng canh nóng; chạy đuổi nhau trên sàn bể bơi trơn trượt; chơi đánh quay chỗ đông người; xịt nước vào mặt bạn; tự ý vào bể bơi; tự ý cắm điện loa đài.',
      'Hoạt động an toàn: chơi cờ vua trên ghế đá, chơi bịt mắt bắt dê ở sân rộng, đeo khẩu trang khi vệ sinh sân trường.',
    ],
    questions: [
      {
        id: 'b8-q1',
        activityLabel: 'Khám phá · tr.32–33',
        type: 'true-false',
        prompt:
          'Quan sát 6 tình huống ở trường (hình 1–6, tr.32–33). Tình huống nào là AN TOÀN, tình huống nào là NGUY HIỂM?',
        visualId: 'school-safety',
        tfTrueLabel: 'An toàn',
        tfFalseLabel: 'Nguy hiểm',
        tfRows: [
          {
            id: 'b8-tf1',
            statement: 'Hình 1: Chen lấn, xô đẩy nhau trong nhà ăn ngay sau cô nhân viên đang bưng khay canh nóng',
            answer: 'F',
            explanation: 'Nguy hiểm: có thể va vào cô làm đổ canh nóng gây bỏng.',
          },
          {
            id: 'b8-tf2',
            statement: 'Hình 2: Chạy đuổi nhau trên sàn ướt ở bể bơi dù thầy giáo đã thổi còi nhắc nhở',
            answer: 'F',
            explanation: 'Nguy hiểm: sàn trơn dễ bị trượt ngã chấn thương hoặc rơi xuống bể bơi.',
          },
          {
            id: 'b8-tf3',
            statement: 'Hình 3: Chơi đánh quay chỗ đông các bạn đang nhảy dây trên sân trường',
            answer: 'F',
            explanation: 'Nguy hiểm: con quay có thể bắn trúng vào người các bạn xung quanh.',
          },
          {
            id: 'b8-tf4',
            statement: 'Hình 4 & 6: Ngồi chơi cờ vua trên ghế đá và chơi bịt mắt bắt dê ở bãi cỏ bằng phẳng',
            answer: 'T',
            explanation: 'An toàn: các bạn chơi vui vẻ, đoàn kết ở nơi thoáng mát, không có vật nguy hiểm.',
          },
          {
            id: 'b8-tf5',
            statement: 'Hình 5: Dùng bình xịt nước phun thẳng vào mặt bạn khi chăm sóc vườn hoa',
            answer: 'F',
            explanation: 'Nguy hiểm: nước có thể bắn vào mắt bạn và làm ướt quần áo dễ bị cảm lạnh.',
          },
        ],
        hint: 'Nhìn kỹ từng tình huống xem có nguy cơ gây bỏng, trượt ngã, va đập hay tổn thương mắt không nhé.',
        solution:
          'Nguy hiểm: Hình 1 (xô đẩy gần canh nóng), Hình 2 (chạy ở bể bơi), Hình 3 (chơi quay chỗ đông người), Hình 5 (xịt nước vào mặt bạn). An toàn: Hình 4 (chơi cờ vua), Hình 6 (bịt mắt bắt dê).',
      },
      {
        id: 'b8-q2',
        activityLabel: 'Thực hành gắn cánh hoa · tr.34',
        type: 'true-false',
        prompt:
          'Gắn cánh hoa cho chậu "Vệ sinh sân trường" (tr.34): Việc nào NÊN làm và việc nào KHÔNG NÊN làm khi tham gia hoạt động ở trường?',
        tfTrueLabel: 'Nên làm',
        tfFalseLabel: 'Không nên',
        tfRows: [
          {
            id: 'fl1',
            statement: 'Đeo khẩu trang, găng tay khi quét dọn sân trường',
            answer: 'T',
            explanation: 'Nên làm để tránh hít phải bụi và bảo vệ tay sạch sẽ.',
          },
          {
            id: 'fl2',
            statement: 'Chạy đuổi nhau, cầm chổi vung nghịch khi đang dọn vệ sinh',
            answer: 'F',
            explanation: 'Không nên vì dễ va chạm, ngã hoặc chổi quệt trúng bạn.',
          },
          {
            id: 'fl3',
            statement: 'Xếp hàng trật tự khi vào nhà ăn hoặc lên xuống cầu thang',
            answer: 'T',
            explanation: 'Nên làm để tránh chen lấn, xô đẩy gây ngã.',
          },
          {
            id: 'fl4',
            statement: 'Nghịch nước làm trơn trượt sàn nhà vệ sinh',
            answer: 'F',
            explanation: 'Không nên vì sàn ướt dễ làm mình và các bạn trượt ngã.',
          },
        ],
        hint: 'Chọn những việc giúp bảo vệ sức khoẻ và phòng tránh tai nạn ở trường.',
        solution:
          'Nên làm: đeo khẩu trang/găng tay khi vệ sinh, xếp hàng trật tự. Không nên: đuổi nhau, nghịch nước ở nhà vệ sinh.',
      },
      {
        id: 'b8-q3',
        activityLabel: 'Vận dụng xử lí tình huống · tr.34–35',
        type: 'mcq',
        prompt:
          'Quan sát 2 tình huống vận dụng (tr.34–35):\n• Tình huống 1: Trước cửa bể bơi có biển "KHÔNG ĐƯỢC TỰ Ý VÀO BỂ BƠI", bạn rủ "Vào bể bơi chơi đi!".\n• Tình huống 2: Trong buổi hoạt động ngoại khoá, bạn cầm phích cắm loa nói "Chúng mình cắm thử xem sao".\nCách ứng xử đúng của em là gì?',
        options: [
          { key: 'A', text: 'Đồng ý vào bể bơi chơi một lát rồi ra' },
          { key: 'B', text: 'Cùng bạn cắm thử phích điện xem loa có kêu không' },
          { key: 'C', text: 'Kiên quyết từ chối và ngăn bạn lại vì rất nguy hiểm (dễ đuối nước, dễ bị điện giật), nhờ thầy cô khi cần' },
          { key: 'D', text: 'Đứng nhìn bạn làm mà không nói gì' },
        ],
        correctKeys: ['C'],
        hint: 'Tự ý vào bể bơi không có người lớn có thể bị đuối nước; tự ý cắm điện có nguy cơ bị điện giật!',
        solution:
          'Đáp án C. Cần khuyên ngăn bạn: tuyệt đối không tự ý vào bể bơi khi không có thầy cô/người lớn giám sát và không tự ý chạm vào ổ điện, phích cắm để tránh điện giật.',
      },
      {
        id: 'b8-q4',
        activityLabel: 'Cam kết an toàn · tr.35',
        type: 'open-voice',
        prompt:
          'Viết hoặc nói 2–3 điều em cam kết thực hiện để đảm bảo an toàn khi tham gia các hoạt động ở trường (mẫu SGK: "Không nghịch nước ở nhà vệ sinh").',
        guidePrompts: [
          'Khi đi cầu thang và vào nhà ăn em sẽ làm gì?',
          'Khi giờ ra chơi ở sân trường em tránh trò chơi nguy hiểm nào?',
          'Với ổ điện và bể bơi ở trường em cam kết điều gì?',
        ],
        hint: 'Ví dụ: Không chen lấn xô đẩy, không tự ý vào bể bơi, không nghịch ổ điện...',
        solution:
          'Gợi ý cam kết:\n• Không nghịch nước ở nhà vệ sinh.\n• Không chen lấn, xô đẩy ở cầu thang và nhà ăn.\n• Không tự ý vào bể bơi và không tự ý cắm, nghịch ổ điện ở trường.',
      },
    ],
  },

  {
    id: 'sci-b9',
    category: 'term-1',
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Trường học',
    lessonNumber: 9,
    order: 9,
    badge: 'Bài 9 · tr.36–39',
    title: 'Giữ vệ sinh trường học',
    subtitle: 'Giữ gìn vệ sinh sân trường, lớp học và thực hiện Dự án "Làm xanh trường lớp"',
    symbol: '🌿',
    sourcePages: 'SGK tr.36–39',
    sunNote:
      'Trồng thêm hay chăm sóc một cây xanh cũng là góp phần giữ sạch trường lớp của mình đấy! Trường học là ngôi nhà thứ hai của em. Giữ gìn vệ sinh, bảo vệ cảnh quan chính là cách thể hiện tình yêu đối với trường, lớp của mình.',
    keyPoints: [
      'Không đồng tình: chạy giẫm bẩn hành lang đang lau ướt, vứt vỏ hộp sữa bừa bãi ra sân trường.',
      'Đồng tình: đeo khẩu trang quét sân, nhặt rác, cất ghế sau buổi lễ; tưới nước, nhổ cỏ chăm sóc bồn hoa.',
      'Chuẩn bị vệ sinh sân trường: chổi, bình tưới cây, sọt rác, găng tay, khẩu trang.',
      'Dự án "Làm xanh trường lớp": Bước 1 chuẩn bị cây xanh → Bước 2 trồng ở "Công trình măng non" và tưới hằng ngày → Bước 3 chia sẻ kết quả.',
    ],
    questions: [
      {
        id: 'b9-q1',
        activityLabel: 'Khám phá · tr.36–37',
        type: 'true-false',
        prompt:
          'Quan sát 4 hình ở trang 36–37 SGK. Em ĐỒNG TÌNH hay KHÔNG ĐỒNG TÌNH với việc làm của các bạn trong mỗi hình?',
        visualId: 'school-hygiene',
        tfTrueLabel: 'Đồng tình',
        tfFalseLabel: 'Không đồng tình',
        tfRows: [
          {
            id: 'b9-tf1',
            statement: 'Hình 1: Chạy đuổi nhau giẫm đầy dấu chân bẩn lên hành lang bác lao công vừa lau (có biển "Sàn ướt")',
            answer: 'F',
            explanation: 'Không đồng tình: vừa làm bẩn hành lang, phụ công bác lao công, vừa rất dễ trượt ngã.',
          },
          {
            id: 'b9-tf2',
            statement: 'Hình 2: Vứt vỏ hộp sữa bừa bãi ngay giữa sân trường',
            answer: 'F',
            explanation: 'Không đồng tình: xả rác làm mất mỹ quan và gây ô nhiễm sân trường.',
          },
          {
            id: 'b9-tf3',
            statement: 'Hình 3: Đeo khẩu trang quét sân, thu gom rác và xếp ghế gọn gàng sau lễ kỉ niệm 20-11',
            answer: 'T',
            explanation: 'Đồng tình: các bạn giữ sân trường sạch đẹp và biết tự bảo vệ mình khi dọn vệ sinh.',
          },
          {
            id: 'b9-tf4',
            statement: 'Hình 4: Cùng nhau nhổ cỏ, tưới nước chăm sóc bồn hoa, cây xanh ở sân trường',
            answer: 'T',
            explanation: 'Đồng tình: chăm sóc cây xanh giúp trường lớp thêm xanh, sạch, đẹp.',
          },
        ],
        hint: 'Những việc làm bẩn trường học là không đồng tình; việc quét dọn, chăm sóc cây là đồng tình.',
        solution:
          'Không đồng tình: Hình 1 (chạy làm bẩn sàn ướt) và Hình 2 (vứt rác bừa bãi). Đồng tình: Hình 3 (dọn vệ sinh sau buổi lễ) và Hình 4 (chăm sóc bồn hoa).',
      },
      {
        id: 'b9-q2',
        activityLabel: 'Thực hành vệ sinh sân trường · tr.38',
        type: 'multi-select',
        prompt:
          'Để tham gia buổi vệ sinh sân trường (Tổ 1, 2 quét sân; Tổ 3, 4 chăm sóc cây và bồn hoa — tr.38), chúng ta cần chuẩn bị những đồ dùng nào dưới đây?',
        options: [
          { key: 'A', text: 'Chổi quét sân và sọt đựng rác' },
          { key: 'B', text: 'Bình tưới nước cho cây và bồn hoa' },
          { key: 'C', text: 'Khẩu trang và găng tay bảo hộ' },
          { key: 'D', text: 'Bóng đá và đồ chơi điện tử' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Nhìn 5 món đồ dùng minh họa trong khung "Chuẩn bị" ở trang 38 SGK.',
        solution:
          'Đáp án A, B, C: Cần chuẩn bị bình tưới cây, sọt rác, chổi quét, găng tay và khẩu trang.',
      },
      {
        id: 'b9-q3',
        activityLabel: 'Dự án "Làm xanh trường lớp" · tr.39',
        type: 'order',
        prompt:
          'Sắp xếp đúng thứ tự 3 bước thực hiện Dự án "Làm xanh trường lớp" (tr.39):',
        orderDirectionLabel: 'Bước 1 → Bước 2 → Bước 3',
        orderItems: [
          'Các nhóm chia sẻ kết quả sau khi thực hiện Dự án trong bài Ôn tập chủ đề',
          'Mỗi nhóm tự chuẩn bị một cây xanh mang đến lớp',
          'Trồng cây ở "Công trình măng non" của lớp mình, tưới nước và chăm sóc cây hằng ngày',
        ],
        correctOrder: [
          'Mỗi nhóm tự chuẩn bị một cây xanh mang đến lớp',
          'Trồng cây ở "Công trình măng non" của lớp mình, tưới nước và chăm sóc cây hằng ngày',
          'Các nhóm chia sẻ kết quả sau khi thực hiện Dự án trong bài Ôn tập chủ đề',
        ],
        hint: 'Chuẩn bị cây trước → trồng và chăm sóc hằng ngày → cuối cùng chia sẻ kết quả.',
        solution:
          'Bước 1: Chuẩn bị cây xanh mang đến lớp → Bước 2: Trồng ở "Công trình măng non" và tưới nước chăm sóc hằng ngày → Bước 3: Chia sẻ kết quả trong bài Ôn tập chủ đề.',
      },
      {
        id: 'b9-q4',
        activityLabel: 'Mở đầu & Vận dụng · tr.36–37',
        type: 'open-voice',
        prompt:
          'Em có nhận xét gì khi thấy sân trường sau buổi sinh hoạt dưới cờ có ghế để lộn xộn và rác vương vãi (tr.36)? Em đã tham gia những việc gì để giữ vệ sinh trường lớp mình?',
        guidePrompts: [
          'Nhận xét về khung cảnh sân trường bừa bộn ghế và rác.',
          'Kể 2–3 việc em thường làm để giữ lớp học và sân trường sạch đẹp.',
        ],
        hint: 'Sân trường như vậy trông rất bừa bộn, thiếu ngăn nắp. Chúng ta cần cất ghế ngay ngắn và bỏ rác vào thùng.',
        solution:
          'Gợi ý: Sân trường sau buổi sinh hoạt dưới cờ trong tranh rất bừa bộn và bẩn vì ghế không được xếp gọn và có nhiều giấy rác vương vãi. Ở trường, em luôn bỏ rác đúng nơi quy định, cất ghế sau khi chào cờ, trực nhật lớp sạch sẽ và tưới hoa cùng các bạn.',
      },
    ],
  },

  {
    id: 'sci-b10',
    category: 'review-1',
    themeNumber: 2,
    themeTitle: 'Chủ đề 2: Trường học',
    lessonNumber: 10,
    order: 10,
    badge: 'Bài 10 · Ôn tập CĐ2 · tr.40–41',
    title: 'Ôn tập chủ đề Trường học',
    subtitle: 'Triển lãm sự kiện ở trường, xử lí tình huống an toàn – vệ sinh và báo cáo Dự án xanh',
    symbol: '🏫',
    sourcePages: 'SGK tr.40–41',
    sunNote:
      'Bây giờ, em có thể: Kể được một số sự kiện ở trường và nói được cảm nhận của em; nhận biết những tình huống nguy hiểm, rủi ro ở trường và biết cách phòng tránh; thực hiện được việc giữ gìn vệ sinh trường học.',
    keyPoints: [
      'Các sự kiện tiêu biểu ở trường: Ngày khai giảng, Ngày hội đọc sách, Sinh hoạt dưới cờ.',
      'Xử lí tình huống: nhắc bạn nhặt cốc nhựa vứt đúng thùng rác và khuyên bạn không nhoài người qua lan can tầng trên rất nguy hiểm.',
      'Chia sẻ kết quả Dự án "Làm xanh trường lớp": số lượng cây, tên cây, cách chăm sóc, kết quả và cảm nhận.',
    ],
    questions: [
      {
        id: 'b10-q1',
        activityLabel: 'Ôn tập 2 · Tình huống 2 (tr.40)',
        type: 'mcq',
        prompt:
          'Quan sát hình 2 trang 40: Khi cả lớp đang đeo khẩu trang thu dọn rác sau buổi Sinh hoạt dưới cờ thì một bạn nam vừa chạy vừa ném vỏ cốc nhựa xuống sân (dù ngay gần đó có thùng rác). Em sẽ nói và làm gì?',
        visualId: 'school-hygiene',
        options: [
          { key: 'A', text: 'Làm ngơ không nhắc bạn vì sợ bạn giận' },
          { key: 'B', text: 'Bắt chước bạn ném rác ra sân rồi chạy đi chơi' },
          { key: 'C', text: 'Gọi bạn lại, nhẹ nhàng khuyên bạn nhặt vỏ cốc bỏ vào thùng rác và cùng cả lớp dọn sạch sân trường' },
          { key: 'D', text: 'Đá vỏ cốc sang khu vực lớp khác' },
        ],
        correctKeys: ['C'],
        hint: 'Bỏ rác vào đúng thùng rác là giữ gìn vệ sinh chung cho trường lớp.',
        solution:
          'Đáp án C. Em sẽ nhắc bạn: "Bạn ơi, đừng vứt rác bừa bãi nhé! Hãy nhặt cốc bỏ vào thùng rác và cùng chúng mình dọn sân trường cho sạch đẹp."',
      },
      {
        id: 'b10-q2',
        activityLabel: 'Ôn tập 2 · Tình huống 3 (tr.40)',
        type: 'mcq',
        prompt:
          'Quan sát hình 3 trang 40: Trên hành lang tầng trên, một bạn nam đang nhoài hẳn người ra ngoài lan can với tay lấy chiếc máy bay giấy mắc trên cành cây. Tình huống này nguy hiểm thế nào và em sẽ làm gì?',
        visualId: 'school-safety',
        options: [
          { key: 'A', text: 'Cổ vũ "Cố lên!" để bạn với ra xa hơn' },
          { key: 'B', text: 'Rất nguy hiểm vì dễ bị mất thăng bằng, rơi ngã từ tầng cao xuống — cần ngăn bạn lại ngay!' },
          { key: 'C', text: 'Trèo lên lan can lấy giúp bạn' },
          { key: 'D', text: 'Gấp thêm máy bay giấy phóng lên cành cây' },
        ],
        correctKeys: ['B'],
        hint: 'Nhoài người ra ngoài lan can tầng trên rất dễ bị ngã xuống đất gây chấn thương nặng!',
        solution:
          'Đáp án B. Nhoài người ra khỏi lan can tầng cao cực kì nguy hiểm. Em cần giữ bạn lại và nói: "Nguy hiểm lắm, dễ bị ngã đấy! Bạn đừng nhoài người ra lan can, mình sẽ gấp chiếc máy bay khác chơi ở dưới sân nhé!"',
      },
      {
        id: 'b10-q3',
        activityLabel: 'Ôn tập 1 · tr.40',
        type: 'match',
        prompt: 'Nối tên sự kiện ở trường với hoạt động đặc trưng của sự kiện đó:',
        matchLeftTitle: 'Sự kiện ở trường',
        matchRightTitle: 'Hoạt động đặc trưng',
        matchPairs: [
          { id: 'e1', left: 'Ngày khai giảng', right: 'Đón học sinh lớp 1, nghe tiếng trống khai trường' },
          { id: 'e2', left: 'Ngày hội đọc sách', right: 'Góp sách, trưng bày và kể chuyện theo sách' },
          { id: 'e3', left: 'Dự án "Làm xanh trường lớp"', right: 'Trồng và chăm sóc cây xanh ở Công trình măng non' },
        ],
        hint: 'Nhớ lại các Bài 6, 7 và 9 trong Chủ đề 2 nhé!',
        solution:
          'Ngày khai giảng: đón học sinh lớp 1, tiếng trống khai trường; Ngày hội đọc sách: góp sách, kể chuyện theo sách; Làm xanh trường lớp: trồng và chăm sóc cây xanh.',
      },
      {
        id: 'b10-q4',
        activityLabel: 'Vận dụng · tr.41',
        type: 'open-voice',
        prompt:
          'Chia sẻ về Dự án "Làm xanh trường lớp" của lớp em (hoặc dự định trồng cây của em) theo gợi ý: Số lượng cây xanh, tên cây xanh, hoạt động chăm sóc cây, kết quả và cảm nhận của em.',
        guidePrompts: [
          'Em hoặc lớp em đã trồng những cây hoa, cây xanh nào?',
          'Hằng ngày em chăm sóc cây ra sao (tưới nước, nhổ cỏ, bắt sâu)?',
          'Kết quả và cảm nhận của em khi nhìn cây lớn lên?',
        ],
        hint: 'Kể tự nhiên những điều em đã làm hoặc muốn làm cho bồn hoa lớp mình.',
        solution:
          'Gợi ý: Lớp em đã trồng 2 chậu cây hoa hồng và cây bàng non ở Công trình măng non. Hằng ngày tổ em thay phiên nhau tưới nước và nhổ cỏ cho cây. Nhờ vậy cây ra nhiều lá xanh và nở hoa rất đẹp, em cảm thấy rất vui và yêu lớp mình hơn.',
      },
    ],
  },

  /* =====================================================================
   * CHỦ ĐỀ 3: CỘNG ĐỒNG ĐỊA PHƯƠNG (Bài 11–15, tr.42–57)
   * ===================================================================== */
  {
    id: 'sci-b11',
    category: 'term-1',
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Cộng đồng địa phương',
    lessonNumber: 11,
    order: 11,
    badge: 'Bài 11 · tr.42–45',
    title: 'Hoạt động mua bán hàng hoá',
    subtitle: 'Các loại hàng hoá thiết yếu, nơi diễn ra hoạt động mua bán và cách lựa chọn hàng hoá',
    symbol: '🛒',
    sourcePages: 'SGK tr.42–45',
    sunNote:
      'Trong cuộc sống hằng ngày, ai cũng cần đến thực phẩm, đồ uống, trang phục, đồ dùng,... Khi mua hàng hoá, em cần lựa chọn cẩn thận nhé!',
    keyPoints: [
      'Các nhóm hàng hoá cần thiết (tr.42–43): lương thực thực phẩm (gạo, rau, thịt, trứng, dầu ăn, nước mắm), đồ dùng gia đình (quạt, ti vi), trang phục (mũ bảo hiểm, quần áo), phương tiện đi lại (xe máy), thuốc chữa bệnh, đồ dùng học tập (sách vở, đèn học, bút).',
      'Nơi mua bán hàng hoá (tr.44–45): siêu thị, chợ truyền thống (chợ trung tâm), cửa hàng (cửa hàng bánh), chợ nổi trên sông.',
      'Khác nhau: ở siêu thị hàng hoá xếp theo quầy có niêm yết giá sẵn và trả tiền ở quầy thu ngân; ở chợ truyền thống/chợ nổi người mua hỏi giá và trả tiền trực tiếp cho người bán.',
      'Lập danh sách đồ dùng cần mua theo thứ tự ưu tiên và lựa chọn cẩn thận về chất lượng, hạn sử dụng, giá cả.',
    ],
    questions: [
      {
        id: 'b11-q1',
        activityLabel: 'Khám phá · tr.42–43',
        type: 'match',
        prompt:
          'Quan sát 6 hình hàng hoá (tr.42–43). Hãy nối từng nhóm hàng hoá với sự cần thiết của chúng đối với gia đình:',
        matchLeftTitle: 'Nhóm hàng hoá',
        matchRightTitle: 'Sự cần thiết trong đời sống',
        matchPairs: [
          { id: 'g1', left: 'Gạo, rau, thịt, trứng, dầu ăn, nước mắm', right: 'Cung cấp bữa ăn hằng ngày để sống và lớn lên' },
          { id: 'g2', left: 'Quạt điện, ti vi', right: 'Phục vụ sinh hoạt, làm mát và giải trí' },
          { id: 'g3', left: 'Xe máy, mũ bảo hiểm', right: 'Giúp đi lại nhanh chóng và an toàn' },
          { id: 'g4', left: 'Đèn học, sách vở, bút', right: 'Phục vụ việc học tập hằng ngày' },
        ],
        hint: 'Suy nghĩ xem gia đình em dùng mỗi nhóm đồ vật ấy vào việc gì nhé!',
        solution:
          'Lương thực thực phẩm giúp ăn uống hằng ngày; quạt/ti vi phục vụ sinh hoạt; xe máy/mũ bảo hiểm giúp đi lại an toàn; sách vở/đèn học phục vụ học tập; ngoài ra còn có thuốc giúp chữa bệnh.',
      },
      {
        id: 'b11-q2',
        activityLabel: 'Khám phá · tr.44–45',
        type: 'multi-select',
        prompt:
          'Quan sát 4 hình ở trang 44–45 SGK. Hoạt động mua bán hàng hoá thường diễn ra ở những nơi nào?',
        visualId: 'goods-shopping',
        options: [
          { key: 'A', text: 'Siêu thị (có các quầy rau củ, sữa, gia dụng, thời trang, bánh kẹo)' },
          { key: 'B', text: 'Chợ truyền thống / Chợ trung tâm' },
          { key: 'C', text: 'Cửa hàng (ví dụ: Cửa hàng bánh)' },
          { key: 'D', text: 'Chợ nổi trên sông (mua bán trên thuyền, ghe)' },
        ],
        correctKeys: ['A', 'B', 'C', 'D'],
        hint: 'Đếm đủ 4 bức tranh đánh số 1, 2, 3, 4 ở trang 44 và 45 SGK.',
        solution:
          'Cả 4 đáp án A, B, C, D đều đúng: Hoạt động mua bán hàng hoá diễn ra ở siêu thị, chợ truyền thống, cửa hàng và chợ nổi trên sông.',
      },
      {
        id: 'b11-q3',
        activityLabel: 'Khám phá · tr.44',
        type: 'mcq',
        prompt:
          'Điểm khác nhau nổi bật khi mua hàng ở SIÊU THỊ so với ở CHỢ TRUYỀN THỐNG là gì?',
        options: [
          { key: 'A', text: 'Ở siêu thị hàng hoá bày theo từng quầy rõ ràng, có ghi giá niêm yết sẵn và thanh toán tại quầy thu ngân' },
          { key: 'B', text: 'Ở siêu thị không bán rau củ và thực phẩm' },
          { key: 'C', text: 'Ở chợ truyền thống không có người bán hàng' },
          { key: 'D', text: 'Ở siêu thị không cần trả tiền khi mua hàng' },
        ],
        correctKeys: ['A'],
        hint: 'So sánh hình 1 (Siêu thị) và hình 2 (Chợ trung tâm: bà hỏi "Cô ơi, thịt giá bao nhiêu?") ở trang 44.',
        solution:
          'Đáp án A. Ở siêu thị, hàng hoá được phân khu theo quầy ngăn nắp, niêm yết giá sẵn và thanh toán tại quầy thu ngân; còn ở chợ, người mua thường hỏi giá và trả tiền trực tiếp cho người bán.',
      },
      {
        id: 'b11-q4',
        activityLabel: 'Thực hành & Vận dụng · tr.45',
        type: 'open-voice',
        prompt:
          'Chuẩn bị cho năm học mới, em hãy kể tên những đồ dùng học tập cần mua theo thứ tự ưu tiên và đề xuất cách lựa chọn khi mua một loại hàng hoá (ví dụ: hộp bút màu, sách vở hoặc thực phẩm).',
        guidePrompts: [
          'Những đồ dùng học tập cần ưu tiên mua trước (bút viết, vở ô li, thước kẻ, tẩy...)?',
          'Khi chọn mua hàng hoá, em cần chú ý những điều gì (chất lượng, giá cả, hạn sử dụng, sự cần thiết)?',
        ],
        hint: 'Ưu tiên mua những thứ thật sự cần thiết trước, kiểm tra chất lượng tốt và giá cả phù hợp.',
        solution:
          'Gợi ý: Đồ dùng học tập ưu tiên: 1. Vở viết và bút chì/bút mực; 2. Thước kẻ, tẩy; 3. Hộp bút màu. Khi mua hàng hoá cần xem sản phẩm có mới, nguyên vẹn, còn hạn sử dụng, đảm bảo chất lượng và giá cả phù hợp không.',
      },
    ],
  },

  {
    id: 'sci-b12',
    category: 'term-1',
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Cộng đồng địa phương',
    lessonNumber: 12,
    order: 12,
    badge: 'Bài 12 · tr.46–47',
    title: 'Thực hành mua bán hàng hoá',
    subtitle: 'Trưng bày sản phẩm, thực hành mua bán ở siêu thị – chợ quê và lưu ý chọn hàng',
    symbol: '🛍️',
    sourcePages: 'SGK tr.46–47',
    sunNote:
      'Khi mua hàng hoá em cần lựa chọn phù hợp về giá cả và chất lượng nhé!',
    keyPoints: [
      'Chuẩn bị thực hành: đồ dùng học tập, bộ đồ dùng gia đình/trang phục đồ chơi, thực phẩm (cà rốt, củ cải, cà chua, táo, ổi...), bộ thẻ mệnh giá tiền.',
      'Ở góc Siêu thị: phân chia quầy (Hàng Việt Nam, Rau sạch, Quầy thu ngân), xem giá rồi mới mua.',
      'Ở góc Chợ quê: bày hàng trên chiếu/mẹt, người mua hỏi giá trực tiếp người bán.',
      'Lưu ý khi mua bán: chọn hàng hoá tươi ngon/chất lượng tốt, giá cả hợp lí, giao tiếp lịch sự.',
    ],
    questions: [
      {
        id: 'b12-q1',
        activityLabel: 'Thực hành · tr.46–47',
        type: 'mcq',
        prompt:
          'Quan sát tranh thực hành góc "Siêu thị" ở trang 46. Bạn nữ đứng trước quầy sách vở nhắc bạn nam điều gì rất hay trước khi mua hàng?',
        visualId: 'goods-shopping',
        options: [
          { key: 'A', text: 'Mua thật nhiều đồ dù không dùng đến' },
          { key: 'B', text: '"Mình xem giá rồi hãy mua." (và nhận xét "Cái mũ này đẹp nhưng giá hơi đắt.")' },
          { key: 'C', text: 'Không cần trả tiền ở quầy thu ngân' },
          { key: 'D', text: 'Xé bao bì sản phẩm ra xem trước khi mua' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc hai bóng lời thoại của các bạn ở góc Siêu thị trang 46 SGK.',
        solution:
          'Đáp án B. Khi mua sắm ở siêu thị, các bạn biết xem giá niêm yết, cân nhắc món nào phù hợp túi tiền rồi mới quyết định mua và ra quầy thu ngân thanh toán.',
      },
      {
        id: 'b12-q2',
        activityLabel: 'Thực hành · tr.46–47',
        type: 'true-false',
        prompt:
          'Khi thực hành mua bán hàng hoá (tr.46–47), những lưu ý nào sau đây là ĐÚNG và lưu ý nào là SAI?',
        tfTrueLabel: 'Đúng',
        tfFalseLabel: 'Sai',
        tfRows: [
          {
            id: 'b12-tf1',
            statement: 'Lựa chọn hàng hoá phù hợp về cả giá cả và chất lượng',
            answer: 'T',
            explanation: 'Đúng theo lời nhắc của ông Mặt Trời ở trang 47.',
          },
          {
            id: 'b12-tf2',
            statement: 'Ở góc Chợ quê, người mua hỏi giá trực tiếp ("Cà chua giá bao nhiêu thế bạn?") rồi trả tiền cho người bán',
            answer: 'T',
            explanation: 'Đúng với hoạt động mua bán ở chợ truyền thống/chợ quê (hình 2, tr.47).',
          },
          {
            id: 'b12-tf3',
            statement: 'Chỉ cần chọn đồ rẻ nhất, không cần quan tâm đến chất lượng hay sạch sẽ hay không',
            answer: 'F',
            explanation: 'Sai: hàng hoá quá rẻ nhưng kém chất lượng, ôi hỏng có thể gây hại cho sức khoẻ.',
          },
          {
            id: 'b12-tf4',
            statement: 'Biết nói năng lễ phép, lịch sự khi mua và bán hàng hoá',
            answer: 'T',
            explanation: 'Đúng: giao tiếp lịch sự giúp hoạt động mua bán vui vẻ, văn minh.',
          },
        ],
        hint: 'Nhớ lời Mặt Trời trang 47: "Khi mua hàng hoá em cần lựa chọn phù hợp về giá cả và chất lượng nhé!"',
        solution:
          'Đúng: chọn phù hợp giá cả và chất lượng, hỏi giá trực tiếp ở chợ quê, giao tiếp lịch sự. Sai: chỉ mua đồ rẻ nhất mà bỏ qua chất lượng.',
      },
      {
        id: 'b12-q3',
        activityLabel: 'Thảo luận · tr.47',
        type: 'open-voice',
        prompt:
          'Khi cùng bố mẹ đi mua hàng hoá ở siêu thị hoặc chợ, em cần lưu ý những điều gì? Vì sao?',
        guidePrompts: [
          'Em kiểm tra điều gì về chất lượng hàng hoá (rau quả tươi, còn hạn sử dụng...)?',
          'Em chú ý điều gì về giá cả và nhu cầu sử dụng?',
        ],
        hint: 'Cần chọn hàng đúng nhu cầu, chất lượng đảm bảo, còn hạn sử dụng và giá cả hợp lí.',
        solution:
          'Gợi ý: Khi mua hàng hoá, em cần lựa chọn những món thật sự cần thiết, kiểm tra chất lượng (rau quả tươi sạch, đồ đóng gói còn hạn sử dụng) và xem giá cả phù hợp để vừa tiết kiệm vừa đảm bảo an toàn sức khoẻ.',
      },
    ],
  },

  {
    id: 'sci-b13',
    category: 'term-1',
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Cộng đồng địa phương',
    lessonNumber: 13,
    order: 13,
    badge: 'Bài 13 · tr.48–51',
    title: 'Hoạt động giao thông',
    subtitle: 'Các loại đường, phương tiện giao thông và 3 nhóm biển báo giao thông cơ bản',
    symbol: '🚦',
    sourcePages: 'SGK tr.48–51',
    sunNote:
      'Mỗi phương tiện thường chỉ đi trên một loại đường giao thông. Phương tiện giao thông giúp con người di chuyển nhanh hơn và vận chuyển hàng hoá đi khắp nơi. Biển báo cấm thường có hình tròn, viền đỏ, nền trắng. Biển báo nguy hiểm có hình tam giác, viền đỏ, nền vàng. Biển báo chỉ dẫn có hình vuông hoặc hình chữ nhật, nền xanh. Để đảm bảo an toàn, chúng ta cần tuân thủ theo các biển báo giao thông.',
    keyPoints: [
      '4 loại đường giao thông: đường bộ (xe đạp, xe máy, ô tô, xe buýt, xe tải), đường sắt (tàu hoả), đường thuỷ (thuyền, ca nô, tàu chở hàng), đường hàng không (máy bay).',
      'Biển báo cấm: hình tròn, viền đỏ, nền trắng (vd: Cấm xe đạp, Cấm xe ô tô).',
      'Biển báo nguy hiểm: hình tam giác, viền đỏ, nền vàng (vd: Công trường đang thi công, Giao nhau với đường sắt có rào chắn).',
      'Biển báo chỉ dẫn: hình vuông hoặc chữ nhật, nền xanh (vd: Cầu vượt qua đường dành cho người đi bộ, Nơi đỗ xe dành cho người tàn tật).',
    ],
    questions: [
      {
        id: 'b13-q1',
        activityLabel: 'Khám phá · tr.48–49',
        type: 'match',
        prompt:
          'Quan sát các phương tiện giao thông bạn Minh sử dụng (tr.48–49). Hãy nối mỗi phương tiện với đúng loại đường giao thông:',
        visualId: 'transport-modes',
        matchLeftTitle: 'Phương tiện giao thông',
        matchRightTitle: 'Loại đường giao thông',
        matchPairs: [
          { id: 't1', left: '1. Máy bay', right: 'Đường hàng không' },
          { id: 't2', left: '2. Xe ô tô khách, xe tải', right: 'Đường bộ' },
          { id: 't3', left: '3. Tàu hoả', right: 'Đường sắt' },
          { id: 't4', left: '4. Ca nô, tàu chở hàng', right: 'Đường thuỷ' },
        ],
        hint: 'Mỗi phương tiện chỉ di chuyển trên một loại đường giao thông thích hợp.',
        solution:
          'Máy bay → đường hàng không; Ô tô khách/xe tải → đường bộ; Tàu hoả → đường sắt; Ca nô/tàu chở hàng → đường thuỷ.',
      },
      {
        id: 'b13-q2',
        activityLabel: 'Khám phá · tr.48–49',
        type: 'mcq',
        prompt: 'Các phương tiện giao thông mang lại tiện ích gì cho con người?',
        options: [
          { key: 'A', text: 'Chỉ dùng để trang trí trên đường phố' },
          { key: 'B', text: 'Giúp con người di chuyển nhanh hơn và vận chuyển hàng hoá đi khắp nơi' },
          { key: 'C', text: 'Làm cho con người không cần đi bộ nữa' },
          { key: 'D', text: 'Chỉ dùng để chở học sinh đi học' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc lời ghi nhớ của Mặt Trời ở trang 49 SGK.',
        solution:
          'Đáp án B. Phương tiện giao thông giúp con người di chuyển nhanh hơn, thuận tiện hơn và vận chuyển hàng hoá đi khắp nơi.',
      },
      {
        id: 'b13-q3',
        activityLabel: 'Khám phá & Thực hành · tr.50',
        type: 'match',
        prompt:
          'Quan sát 6 biển báo giao thông (tr.50). Hãy nối mỗi nhóm biển báo với đúng hình dạng, màu sắc và ví dụ:',
        visualId: 'traffic-signs',
        matchLeftTitle: 'Nhóm biển báo',
        matchRightTitle: 'Đặc điểm & Ví dụ SGK',
        matchPairs: [
          {
            id: 's1',
            left: 'Biển báo cấm (hình 1, 2)',
            right: 'Hình tròn, viền đỏ, nền trắng (Cấm xe đạp, Cấm xe ô tô)',
          },
          {
            id: 's2',
            left: 'Biển báo nguy hiểm (hình 3, 4)',
            right: 'Hình tam giác, viền đỏ, nền vàng (Công trường đang thi công, Giao nhau với đường sắt có rào chắn)',
          },
          {
            id: 's3',
            left: 'Biển báo chỉ dẫn (hình 5, 6)',
            right: 'Hình vuông/chữ nhật, nền xanh (Cầu vượt người đi bộ, Nơi đỗ xe người tàn tật)',
          },
        ],
        hint: 'Tròn viền đỏ = Cấm; Tam giác viền đỏ nền vàng = Nguy hiểm; Vuông/chữ nhật nền xanh = Chỉ dẫn.',
        solution:
          'Biển báo cấm: hình tròn, viền đỏ, nền trắng; Biển báo nguy hiểm: hình tam giác, viền đỏ, nền vàng; Biển báo chỉ dẫn: hình vuông hoặc hình chữ nhật, nền xanh.',
      },
      {
        id: 'b13-q4',
        activityLabel: 'Vận dụng · tr.51',
        type: 'mcq',
        prompt:
          'Trên đường đi bộ tới trường (tr.51), khi muốn sang đường ở nơi có biển báo "Cầu vượt qua đường dành cho người đi bộ" (nền xanh) hoặc vạch kẻ đường có đèn tín hiệu, bạn nhỏ nên làm gì?',
        options: [
          { key: 'A', text: 'Chạy băng ngang qua đường ngay giữa dòng xe cho nhanh' },
          { key: 'B', text: 'Đi theo cầu vượt dành cho người đi bộ hoặc đi đúng vạch kẻ trắng khi đèn xanh cho người đi bộ bật sáng' },
          { key: 'C', text: 'Trèo qua dải phân cách sang bên kia đường' },
          { key: 'D', text: 'Vừa đi bộ vừa đùa nghịch dưới lòng đường' },
        ],
        correctKeys: ['B'],
        hint: 'Xem lời khuyên của bạn nữ ở góc dưới trang 51: "Không được, chúng mình phải đi theo cầu vượt."',
        solution:
          'Đáp án B. Để đảm bảo an toàn, chúng ta cần đi theo cầu vượt dành cho người đi bộ hoặc qua đường đúng vạch kẻ khi có tín hiệu đèn cho phép.',
      },
    ],
  },

  {
    id: 'sci-b14',
    category: 'term-1',
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Cộng đồng địa phương',
    lessonNumber: 14,
    order: 14,
    badge: 'Bài 14 · tr.52–55',
    title: 'Cùng tham gia giao thông',
    subtitle: 'Tuân thủ quy định an toàn khi đi xe máy, ô tô, xe buýt, xe đạp, thuyền và qua đường sắt',
    symbol: '⛑️',
    sourcePages: 'SGK tr.52–55',
    sunNote:
      'Cần tuân thủ quy định khi đi trên các phương tiện giao thông để đảm bảo an toàn cho bản thân và những người xung quanh.',
    keyPoints: [
      'Đi đúng quy định (tr.52): đội mũ bảo hiểm khi đi xe máy; thắt dây an toàn trên ô tô; mặc áo phao khi đi thuyền; đi xe đạp đúng làn đường, đội mũ bảo hiểm; xếp hàng trật tự khi lên xe buýt.',
      'Hành vi nguy hiểm (tr.53): đi xe máy không đội mũ/nghe tai nghe/chở quá số người; thò đầu tay ra cửa xe buýt hoặc đuổi theo xe đang chạy; đi thuyền không mặc áo phao; đi xe đạp thả hai tay; đi chơi trên đường ray tàu hoả.',
      'Tuyệt đối không lái xe sau khi uống rượu bia và không chui qua rào chắn đường sắt khi tàu sắp đến.',
    ],
    questions: [
      {
        id: 'b14-q1',
        activityLabel: 'Khám phá · tr.52',
        type: 'match',
        prompt:
          'Quan sát 5 hình an toàn giao thông ở trang 52 SGK. Nối mỗi phương tiện với quy định an toàn mà các bạn đã thực hiện:',
        visualId: 'traffic-safety',
        matchLeftTitle: 'Phương tiện',
        matchRightTitle: 'Quy định an toàn đã thực hiện',
        matchPairs: [
          { id: 'ts1', left: '1. Đi xe máy', right: 'Đội mũ bảo hiểm cài quai đúng cách' },
          { id: 'ts2', left: '2. Ngồi trên xe ô tô', right: 'Thắt dây an toàn cẩn thận' },
          { id: 'ts3', left: '3. Đi thuyền trên sông', right: 'Mặc áo phao đầy đủ, ngồi ngay ngắn' },
          { id: 'ts4', left: '4. Đi xe buýt', right: 'Xếp hàng trật tự chờ lên xe đúng cửa' },
        ],
        hint: 'Xem kỹ 5 hình 1, 2, 3, 4, 5 ở trang 52 (hình 4 là đi xe đạp đúng phần đường bên phải và đội mũ bảo hiểm).',
        solution:
          'Đi xe máy: đội mũ bảo hiểm; Đi ô tô: thắt dây an toàn; Đi thuyền: mặc áo phao; Đi xe đạp: đi đúng phần đường bên phải, đội mũ bảo hiểm; Đi xe buýt: xếp hàng trật tự khi lên xe.',
      },
      {
        id: 'b14-q2',
        activityLabel: 'Khám phá · tr.53',
        type: 'true-false',
        prompt:
          'Đánh giá các hành vi khi tham gia giao thông (tr.52–53): Việc nào AN TOÀN, việc nào NGUY HIỂM?',
        tfTrueLabel: 'An toàn',
        tfFalseLabel: 'Nguy hiểm',
        tfRows: [
          {
            id: 'b14-tf1',
            statement: 'Hình 6 & 8: Đi xe máy đeo tai nghe nhạc, không đội mũ bảo hiểm hoặc chở 4 người trên một xe máy',
            answer: 'F',
            explanation: 'Nguy hiểm: không nghe được còi xe, dễ mất lái và chấn thương nặng nếu va chạm.',
          },
          {
            id: 'b14-tf2',
            statement: 'Hình 7: Thò đầu, vẫy tay ra ngoài cửa xe đang chạy và chạy đuổi theo sau xe ô tô',
            answer: 'F',
            explanation: 'Nguy hiểm: dễ bị va đập vào vật cản bên đường hoặc bị xe khác đâm trúng.',
          },
          {
            id: 'b14-tf3',
            statement: 'Hình 10 & 11: Đi xe đạp thả hai tay trên dốc và đi chơi trên đường ray tàu hoả',
            answer: 'F',
            explanation: 'Nguy hiểm: xe đạp thả tay dễ ngã, chơi trên đường ray dễ gặp tai nạn tàu hoả.',
          },
          {
            id: 'b14-tf4',
            statement: 'Trang 55: Nhắc bố "Bố dừng xe sát vào lề đường rồi hãy nghe điện thoại!"',
            answer: 'T',
            explanation: 'An toàn: vừa lái xe vừa nghe điện thoại rất dễ gây tai nạn, cần dừng sát lề đường.',
          },
        ],
        hint: 'Tất cả các hình 6–11 ở trang 53 đều là tình huống vi phạm giao thông rất nguy hiểm.',
        solution:
          'An toàn: nhắc bố dừng xe sát lề đường mới nghe điện thoại. Nguy hiểm: chở quá số người, đeo tai nghe khi lái xe, thò tay ra cửa xe, thả hai tay khi đạp xe, chơi trên đường ray.',
      },
      {
        id: 'b14-q3',
        activityLabel: 'Thực hành xử lí tình huống · tr.54',
        type: 'mcq',
        prompt:
          'Tình huống 1 (tr.54): Bố vừa uống bia ở quán ăn xong và định tự lái xe máy chở em về nhà. Em nên chọn phương án nào (hình a hay hình b)?',
        options: [
          { key: 'A', text: 'Hình a: Để bố tự lái xe máy chở em về cho tiết kiệm' },
          { key: 'B', text: 'Hình b: Khuyên bố không lái xe sau khi uống rượu, bia mà gọi xe taxi (hoặc nhờ người thân không uống bia đón về)' },
        ],
        correctKeys: ['B'],
        hint: 'Đã uống rượu, bia thì tuyệt đối không lái xe để phòng tránh tai nạn giao thông!',
        solution:
          'Đáp án B (Hình b). Uống rượu, bia làm giảm tỉnh táo, rất dễ gây tai nạn. Em cần khuyên bố gọi taxi hoặc nhờ người thân đón về cho an toàn.',
      },
      {
        id: 'b14-q4',
        activityLabel: 'Thực hành xử lí tình huống · tr.54',
        type: 'open-voice',
        prompt:
          'Tình huống 2 (tr.54): Rào chắn đường sắt đã hạ xuống và tàu hoả đang lao tới gần, nhưng hai bạn nhỏ lại định cúi người chui qua thanh chắn để sang đường. Nếu ở đó, em sẽ nói và làm gì?',
        guidePrompts: [
          'Em sẽ gọi và ngăn hai bạn như thế nào?',
          'Em giải thích vì sao phải đứng sau rào chắn chờ tàu đi qua?',
        ],
        hint: 'Gọi to ngăn bạn dừng lại ngay, giải thích tàu hoả đang đến rất gần, chui qua rào chắn có thể bị tàu đâm cực kì nguy hiểm.',
        solution:
          'Gợi ý: Em sẽ hô to ngăn ngay: "Hai bạn ơi dừng lại! Tàu hoả sắp đến rồi, không được chui qua rào chắn đâu, nguy hiểm lắm! Chúng mình phải đứng sau vạch chờ tàu đi qua và rào chắn mở ra mới được đi."',
      },
    ],
  },

  {
    id: 'sci-b15',
    category: 'review-1',
    themeNumber: 3,
    themeTitle: 'Chủ đề 3: Cộng đồng địa phương',
    lessonNumber: 15,
    order: 15,
    badge: 'Bài 15 · Ôn tập CĐ3 · tr.56–57',
    title: 'Ôn tập chủ đề Cộng đồng địa phương',
    subtitle: 'Sơ đồ mua bán hàng hoá, lựa chọn thực phẩm và ghép biển báo giao thông',
    symbol: '🏙️',
    sourcePages: 'SGK tr.56–57',
    sunNote:
      'Bây giờ, em có thể: Biết lựa chọn, mua bán hàng hoá phù hợp về giá cả và chất lượng; nói được tên các loại đường, phương tiện giao thông và tiện ích của chúng; phân biệt được một số loại biển báo giao thông và biết tham gia giao thông an toàn.',
    keyPoints: [
      'Sơ đồ Mua bán hàng hoá: Nơi mua bán (chợ truyền thống, cửa hàng, siêu thị, chợ nổi), Lí do lựa chọn (giá cả phù hợp, chất lượng đảm bảo), Tên hàng hoá (thực phẩm, đồ dùng, trang phục).',
      'Ghép biển báo (tr.57): Nền xanh vuông + giường dấu cộng đỏ = Bệnh viện (chỉ dẫn); Tròn viền đỏ gạch chéo + xe máy = Cấm xe gắn máy (cấm); Tam giác viền đỏ nền vàng + xe trượt = Đường trơn (nguy hiểm).',
    ],
    questions: [
      {
        id: 'b15-q1',
        activityLabel: 'Ôn tập 1 · tr.56',
        type: 'fill-blanks',
        prompt: 'Hoàn thành sơ đồ "MUA BÁN HÀNG HOÁ" (tr.56) bằng các từ gợi ý:',
        wordBank: ['Siêu thị', 'Chất lượng tốt', 'Cá, thịt, rau', 'Ti vi, quạt', 'Mũ, quần áo'],
        blanks: [
          {
            id: 'b15-f1',
            before: 'Nơi mua bán gồm: Chợ truyền thống, Cửa hàng, ',
            after: '...',
            acceptedAnswers: ['Siêu thị', 'siêu thị'],
            displayAnswer: 'Siêu thị',
          },
          {
            id: 'b15-f2',
            before: 'Lí do lựa chọn gồm: Giá cả phù hợp và ',
            after: '.',
            acceptedAnswers: ['Chất lượng tốt', 'chất lượng tốt'],
            displayAnswer: 'Chất lượng tốt',
          },
          {
            id: 'b15-f3',
            before: 'Tên hàng hoá gồm Thực phẩm (',
            after: '), Đồ dùng (ti vi), Trang phục (mũ).',
            acceptedAnswers: ['Cá, thịt, rau', 'cá, thịt, rau', 'cá'],
            displayAnswer: 'Cá, thịt, rau',
          },
        ],
        hint: 'Xem các ô còn trống dấu "..." trong sơ đồ trang 56 SGK.',
        solution:
          'Nơi mua bán: Chợ truyền thống, Cửa hàng, Siêu thị; Lí do lựa chọn: Giá cả phù hợp, Chất lượng tốt; Tên hàng hoá: Thực phẩm (cá...), Đồ dùng (ti vi...), Trang phục (mũ...).',
      },
      {
        id: 'b15-q2',
        activityLabel: 'Ôn tập 3 · Ghép biển báo (tr.57)',
        type: 'match',
        prompt:
          'Quan sát bảng ghép hình cột A (khung biển báo) và cột B (biểu tượng) ở trang 57. Hãy ghép để gọi đúng tên từng biển báo giao thông:',
        visualId: 'traffic-sign-parts',
        matchLeftTitle: 'Cột A + Cột B',
        matchRightTitle: 'Tên & Nhóm biển báo',
        matchPairs: [
          {
            id: 'tsg1',
            left: '1. Hình vuông nền xanh + Giường chữ thập đỏ',
            right: 'Biển báo chỉ dẫn: Bệnh viện',
          },
          {
            id: 'tsg2',
            left: '2. Hình tròn viền đỏ gạch chéo + Xe gắn máy',
            right: 'Biển báo cấm: Cấm xe gắn máy',
          },
          {
            id: 'tsg3',
            left: '3. Hình tam giác viền đỏ nền vàng + Ô tô đi đường trơn',
            right: 'Biển báo nguy hiểm: Đường trơn',
          },
        ],
        hint: 'Vuông xanh = Chỉ dẫn (Bệnh viện); Tròn đỏ = Cấm (Cấm xe gắn máy); Tam giác vàng = Nguy hiểm (Đường trơn).',
        solution:
          '1. Biển báo chỉ dẫn: Bệnh viện; 2. Biển báo cấm: Cấm xe gắn máy; 3. Biển báo nguy hiểm: Đường trơn.',
      },
      {
        id: 'b15-q3',
        activityLabel: 'Ôn tập 2 · tr.56',
        type: 'multi-select',
        prompt:
          'Khi cùng mẹ đi chợ mua thực phẩm, đồ dùng cần thiết trong 9 hình trang 56 (gạo, cá, thịt đóng gói có hạn sử dụng, sữa, dưa hấu, rau củ, nến, quần áo, nước tinh khiết), em cần lưu ý những điều gì?',
        options: [
          { key: 'A', text: 'Chọn thực phẩm tươi ngon, không dập nát, không có mùi ôi thiu' },
          { key: 'B', text: 'Xem ngày đóng gói, hạn sử dụng và cách bảo quản trên thịt, sữa, nước đóng chai' },
          { key: 'C', text: 'Ưu tiên mua thực phẩm, đồ dùng thiết yếu phù hợp giá cả và nhu cầu gia đình' },
          { key: 'D', text: 'Mua thật nhiều đồ không cần thiết mà không xem hạn sử dụng' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Nhớ bài học về chọn mua hàng hoá chất lượng, còn hạn sử dụng và phù hợp nhu cầu.',
        solution:
          'Đáp án A, B, C: Cần chọn thực phẩm tươi sạch, kiểm tra ngày đóng gói/hạn sử dụng, mua đồ cần thiết với giá cả phù hợp.',
      },
      {
        id: 'b15-q4',
        activityLabel: 'Ôn tập 3 · tr.57',
        type: 'open-voice',
        prompt: 'Giải thích vì sao em phải thực hiện đúng quy định của các biển báo giao thông?',
        guidePrompts: [
          'Biển báo giao thông giúp người đi đường biết điều gì?',
          'Nếu mọi người đều tuân thủ biển báo giao thông thì điều gì sẽ xảy ra?',
        ],
        hint: 'Biển báo chỉ dẫn lối đi, báo cấm và cảnh báo nguy hiểm để tránh tai nạn giao thông.',
        solution:
          'Gợi ý: Em phải thực hiện đúng quy định của các biển báo giao thông vì biển báo giúp người đi đường biết nơi nào được đi, nơi nào bị cấm hay có nguy hiểm phía trước, từ đó phòng tránh tai nạn và đảm bảo an toàn cho bản thân cũng như mọi người xung quanh.',
      },
    ],
  },
];
