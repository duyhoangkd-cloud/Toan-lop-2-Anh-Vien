export interface ReviewVnMcqOption {
  key: string;
  text: string;
}

export interface ReviewVnFillBlank {
  id: string;
  before: string;
  after: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  options?: string[];
  placeholder?: string;
}

export interface ReviewVnMatchPair {
  id: string;
  left: string;
  right: string;
}

export interface ReviewVnWordToken {
  text: string;
  isTarget?: boolean;
  nonSelectable?: boolean;
}

export interface ReviewVnTrueFalseRow {
  id: string;
  statement: string;
  answer: 'Đ' | 'S';
  explanation: string;
}

export interface ReviewVnQuestion {
  id: string;
  numberLabel: string;
  categoryLabel: string;
  points: number;
  type: 'mcq' | 'open-voice' | 'word-select' | 'match' | 'fill-blanks' | 'true-false';
  prompt: string;
  excerpt?: string;
  options?: ReviewVnMcqOption[];
  correctKey?: string;
  sampleAnswer?: string;
  wordSelectRows?: { id: string; prefix?: string; tokens: ReviewVnWordToken[] }[];
  matchPairs?: ReviewVnMatchPair[];
  blanks?: ReviewVnFillBlank[];
  tfRows?: ReviewVnTrueFalseRow[];
  explanation: string;
}

export interface ReviewHK1VietnameseExam {
  id: string;
  order: number;
  codeLabel: string;
  title: string;
  themeSubtitle: string;
  suggestedMinutes: number;
  /** PHẦN A.1 — ĐỌC THÀNH TIẾNG (3 điểm) */
  readAloud: {
    title: string;
    author: string;
    points: number;
    instruction: string;
    plainLines: string[];
    pauseMarkedLines: string[];
    rubric: { id: string; label: string; maxPoints: number }[];
  };
  /** PHẦN A.2 — ĐỌC HIỂU & LUYỆN TỪ VÀ CÂU (7 điểm) */
  readingQuestions: ReviewVnQuestion[];
  /** PHẦN B.1 — NGHE – VIẾT CHÍNH TẢ (4 điểm) */
  dictation: {
    title: string;
    author?: string;
    points: number;
    sentences: string[];
    errorProneWords: string[];
    note: string;
  };
  /** PHẦN B.2 — VIẾT ĐOẠN VĂN TẢ, KỂ (6 điểm) */
  essay: {
    points: number;
    prompt: string;
    outlinePrompts: string[];
    sampleEssay: string;
    rubric: { id: string; label: string; maxPoints: number }[];
  };
}

// ==========================
// MATH TYPES FOR REVIEW HK1
// ==========================

export type ReviewMathVisualSpec =
  | {
      kind: 'balance-scale';
      leftLabel: string;
      rightWeights: number[];
    }
  | {
      kind: 'water-cans';
      cans: { label: string; liters: number; color: string }[];
    }
  | {
      kind: 'geometry-panel';
      variant: 'exam1-polyline-collinear' | 'exam2-lines-quads' | 'exam3-collinear-polyline';
    }
  | {
      kind: 'clock-calendar';
      clockHour: number;
      clockMinute: number;
      calendarMonth: number;
      calendarDays: number;
      /** 0 = Thứ Hai, 1 = Thứ Ba, ..., 6 = Chủ nhật */
      calendarStartWeekday: number;
      highlightDay?: number;
    };

export interface ReviewMathVerticalItem {
  id: string;
  top: number;
  bottom: number;
  op: '+' | '-';
  answer: number;
}

export interface ReviewMathFillBlank {
  id: string;
  before: string;
  after: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  options?: string[];
  unit?: string;
  placeholder?: string;
}

export interface ReviewMathQuestion {
  id: string;
  numberLabel: string;
  topicNumber: number;
  topicTag: string;
  points: number;
  type:
    | 'mcq'
    | 'fill-blanks'
    | 'vertical-calc'
    | 'match'
    | 'true-false'
    | 'ruler-draw'
    | 'word-problem';
  prompt: string;
  visual?: ReviewMathVisualSpec;
  options?: { key: string; text: string }[];
  correctKey?: string;
  blanks?: ReviewMathFillBlank[];
  verticalItems?: ReviewMathVerticalItem[];
  matchPairs?: { id: string; left: string; right: string }[];
  tfRows?: { id: string; statement: string; answer: 'Đ' | 'S'; explanation: string }[];
  rulerSpec?: {
    segmentName: string;
    targetCm: number;
    maxCm: number;
    paperTip: string;
  };
  wordProblem?: {
    branchLabel: string;
    answerNumber: string;
    unit: string;
    solutionSteps: string[];
  };
  explanation: string;
}

export interface ReviewHK1MathExam {
  id: string;
  order: number;
  codeLabel: string;
  title: string;
  themeSubtitle: string;
  suggestedMinutes: number;
  questions: ReviewMathQuestion[];
}

// =========================================================================
// 3 ĐỀ THI THỬ MÔN TIẾNG VIỆT (ĐỌC 10Đ + VIẾT 10Đ · TUẦN 1–17)
// =========================================================================

export const REVIEW_HK1_VN_EXAMS: ReviewHK1VietnameseExam[] = [
  {
    id: 'hk1-vn-1',
    order: 1,
    codeLabel: 'Đề số 1',
    title: 'Buổi sáng ở sân trường em',
    themeSubtitle:
      'Đọc: Sân trường buổi sớm · LTVC: Sự vật, hoạt động, 3 kiểu câu, dấu câu · Viết: Chiếc cặp sách & Kể đồ dùng học tập',
    suggestedMinutes: 60,
    readAloud: {
      title: 'Buổi sáng ở sân trường em',
      author: 'Theo Minh Hà',
      points: 3,
      instruction:
        'Đọc lưu loát, phát âm rõ tiếng, ngắt nghỉ đúng dấu phẩy, dấu chấm và giữa các cụm từ dài.',
      plainLines: [
        'Sáng sớm, ánh nắng dịu dàng trải khắp sân trường em.',
        'Cây bàng góc sân xoè tán lá xanh mát, đón những chú chim sẻ về líu lo ca hát. Các bạn học sinh mặc đồng phục gọn gàng, tung tăng bước qua cổng trường.',
        'Ở giữa sân, vài nhóm bạn đang nhảy dây, đá cầu rất vui vẻ. Thấy cô giáo bước tới, chúng em lễ phép khoanh tay chào cô. Cô mỉm cười hiền hậu rồi dắt tay các bạn nhỏ vào lớp.',
        'Tiếng trống trường vang lên rộn rã, báo hiệu một ngày học mới thật nhiều niềm vui đã bắt đầu.',
      ],
      pauseMarkedLines: [
        'Sáng sớm, / ánh nắng dịu dàng / trải khắp sân trường em. //',
        'Cây bàng góc sân / xoè tán lá xanh mát, / đón những chú chim sẻ / về líu lo ca hát. // Các bạn học sinh / mặc đồng phục gọn gàng, / tung tăng bước qua cổng trường. //',
        'Ở giữa sân, / vài nhóm bạn đang nhảy dây, / đá cầu rất vui vẻ. // Thấy cô giáo bước tới, / chúng em lễ phép / khoanh tay chào cô. // Cô mỉm cười hiền hậu / rồi dắt tay các bạn nhỏ vào lớp. //',
        'Tiếng trống trường / vang lên rộn rã, / báo hiệu một ngày học mới / thật nhiều niềm vui đã bắt đầu. //',
      ],
      rubric: [
        { id: 'fluency', label: 'Đọc lưu loát, to rõ, tốc độ phù hợp lớp 2', maxPoints: 1 },
        { id: 'pauses', label: 'Ngắt nghỉ đúng dấu phẩy, dấu chấm và cụm từ', maxPoints: 1 },
        { id: 'accuracy', label: 'Đọc đúng tiếng, không đọc sai hoặc bỏ chữ', maxPoints: 1 },
      ],
    },
    readingQuestions: [
      {
        id: 'vn1-q1',
        numberLabel: 'Câu 1',
        categoryLabel: 'Đọc hiểu',
        points: 1,
        type: 'mcq',
        prompt: 'Buổi sáng, trên tán lá xanh mát của cây bàng góc sân có con vật nào về ca hát?',
        options: [
          { key: 'A', text: 'Những chú chim sơn ca' },
          { key: 'B', text: 'Những chú chim sẻ' },
          { key: 'C', text: 'Những chú chim én' },
          { key: 'D', text: 'Những chú bướm vàng' },
        ],
        correctKey: 'B',
        explanation:
          'Trong đoạn 2 có câu: “Cây bàng góc sân xoè tán lá xanh mát, đón những chú chim sẻ về líu lo ca hát.” Đáp án đúng là B.',
      },
      {
        id: 'vn1-q2',
        numberLabel: 'Câu 2',
        categoryLabel: 'Đọc hiểu',
        points: 1,
        type: 'mcq',
        prompt: 'Khi thấy cô giáo bước tới, các bạn học sinh đã làm gì?',
        options: [
          { key: 'A', text: 'Chạy ùa vào lớp ngồi ngay ngắn' },
          { key: 'B', text: 'Tiếp tục chơi nhảy dây và đá cầu' },
          { key: 'C', text: 'Lễ phép khoanh tay chào cô' },
          { key: 'D', text: 'Đứng xếp hàng dưới gốc cây bàng' },
        ],
        correctKey: 'C',
        explanation:
          'Đoạn 3 nêu rõ: “Thấy cô giáo bước tới, chúng em lễ phép khoanh tay chào cô.” Đáp án đúng là C.',
      },
      {
        id: 'vn1-q3',
        numberLabel: 'Câu 3',
        categoryLabel: 'Đọc hiểu · Câu hỏi mở',
        points: 1,
        type: 'open-voice',
        prompt:
          'Em thích hình ảnh hoặc hoạt động nào nhất trong bài đọc “Buổi sáng ở sân trường em”? Vì sao?',
        sampleAnswer:
          'Em thích nhất hình ảnh các bạn học sinh lễ phép khoanh tay chào cô giáo và cô mỉm cười hiền hậu dắt các bạn nhỏ vào lớp, vì cảnh đó rất ấm áp và gần gũi.',
        explanation:
          'Học sinh nêu được 1 hình ảnh hoặc hoạt động có trong bài (như cây bàng có chim sẻ hót, bạn nhỏ nhảy dây – đá cầu, học sinh khoanh tay chào cô, tiếng trống trường) và nói được lí do hợp lí.',
      },
      {
        id: 'vn1-q4',
        numberLabel: 'Câu 4',
        categoryLabel: 'LTVC · Từ chỉ sự vật & hoạt động',
        points: 1,
        type: 'word-select',
        prompt: 'Chạm chọn TẤT CẢ các từ ngữ chỉ hoạt động trong câu văn sau:',
        wordSelectRows: [
          {
            id: 'r1',
            tokens: [
              { text: 'Các bạn học sinh' },
              { text: 'khoanh tay', isTarget: true },
              { text: 'chào', isTarget: true },
              { text: 'cô giáo' },
              { text: 'rồi' },
              { text: 'bước', isTarget: true },
              { text: 'vào' },
              { text: 'lớp học' },
              { text: '.', nonSelectable: true },
            ],
          },
        ],
        explanation:
          'Các từ chỉ hoạt động là: “khoanh tay”, “chào”, “bước”. Còn “Các bạn học sinh”, “cô giáo”, “lớp học” là từ chỉ sự vật.',
      },
      {
        id: 'vn1-q5',
        numberLabel: 'Câu 5',
        categoryLabel: 'LTVC · Các kiểu câu',
        points: 1,
        type: 'match',
        prompt: 'Nối mỗi câu ở cột A với đúng kiểu câu ở cột B:',
        matchPairs: [
          { id: 'm1', left: 'Cô Lan là giáo viên chủ nhiệm lớp em.', right: 'Câu giới thiệu' },
          { id: 'm2', left: 'Các bạn nhỏ đang đá cầu giữa sân.', right: 'Câu nêu hoạt động' },
          { id: 'm3', left: 'Tán lá cây bàng rất xanh mát.', right: 'Câu nêu đặc điểm' },
        ],
        explanation:
          '“Cô Lan là giáo viên chủ nhiệm lớp em.” có từ “là” → Câu giới thiệu. “đang đá cầu” → Câu nêu hoạt động. “rất xanh mát” → Câu nêu đặc điểm.',
      },
      {
        id: 'vn1-q6',
        numberLabel: 'Câu 6',
        categoryLabel: 'LTVC · Điền dấu câu',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Chọn dấu chấm (.), dấu chấm hỏi (?), dấu chấm than (!) hoặc dấu phẩy (,) điền vào chỗ trống:',
        blanks: [
          {
            id: 'b1',
            before: 'Trên bàn học của em có sách giáo khoa',
            after: ' vở ô li và hộp bút.',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b2',
            before: 'Lan hỏi Minh: – Cậu đã chuẩn bị bài đọc chưa',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b3',
            before: 'Minh đáp: – Tớ luyện đọc xong từ tối qua rồi',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b4',
            before: 'Ôi, sân trường buổi sáng đẹp quá',
            after: '',
            acceptedAnswers: ['!'],
            displayAnswer: '!',
            options: [',', '.', '?', '!'],
          },
        ],
        explanation:
          'Ngăn cách các từ ngữ liệt kê dùng dấu phẩy (,). Cuối câu hỏi dùng (?). Cuối câu kể dùng (.). Cuối câu cảm thán “Ôi, ... đẹp quá” dùng (!).',
      },
      {
        id: 'vn1-q7',
        numberLabel: 'Câu 7',
        categoryLabel: 'LTVC · Đúng / Sai về từ chỉ sự vật',
        points: 1,
        type: 'true-false',
        prompt: 'Xác định mỗi nhận xét sau là Đúng (Đ) hay Sai (S):',
        tfRows: [
          {
            id: 't1',
            statement: 'Các từ “cây bàng, chim sẻ, trống trường” đều là từ chỉ sự vật.',
            answer: 'Đ',
            explanation: 'Cây cối, con vật và đồ vật đều thuộc nhóm từ chỉ sự vật.',
          },
          {
            id: 't2',
            statement: 'Từ “nhảy dây” trong câu “Các bạn đang nhảy dây” là từ chỉ sự vật.',
            answer: 'S',
            explanation: '“nhảy dây” là từ chỉ hoạt động vui chơi, không phải từ chỉ sự vật.',
          },
          {
            id: 't3',
            statement: 'Câu “Cậu có thích chơi đá cầu không?” là câu hỏi.',
            answer: 'Đ',
            explanation: 'Câu dùng để hỏi điều chưa biết và kết thúc bằng dấu chấm hỏi (?).',
          },
        ],
        explanation: 'Thứ tự đáp án: Đ – S – Đ.',
      },
    ],
    dictation: {
      title: 'Chiếc cặp sách mới',
      author: 'Theo Hồng Anh',
      points: 4,
      sentences: [
        'Đầu năm học lớp hai, mẹ mua cho em một chiếc cặp sách màu xanh da trời.',
        'Trên nắp cặp có in hình chú thỏ trắng đang cầm quyển vở rất xinh xắn.',
        'Bên trong cặp chia làm ba ngăn rộng rãi để em xếp sách giáo khoa, vở ô li và hộp bút gọn gàng.',
        'Em rất yêu quý chiếc cặp và luôn giữ gìn thật sạch sẽ.',
      ],
      errorProneWords: ['chiếc cặp', 'xanh da trời', 'quyển vở', 'xinh xắn', 'rộng rãi', 'gọn gàng', 'sạch sẽ'],
      note: 'Chú ý phân biệt s/x (xanh, xinh xắn, sách, sạch sẽ), ch/tr (chiếc, trời, trắng) và viết hoa chữ đầu câu.',
    },
    essay: {
      points: 6,
      prompt: 'Viết một đoạn văn ngắn (từ 3 đến 5 câu) kể về một đồ dùng học tập mà em yêu thích.',
      outlinePrompts: [
        'Đồ dùng học tập em muốn kể là gì? (chiếc bút mực, hộp bút, thước kẻ, chiếc cặp sách...)',
        'Đồ dùng đó có hình dáng, màu sắc và bộ phận gì nổi bật?',
        'Nó giúp ích gì cho em trong giờ học hằng ngày?',
        'Tình cảm và cách giữ gìn đồ dùng đó của em như thế nào?',
      ],
      sampleEssay:
        'Em có một chiếc hộp bút màu hồng nhạt mà mẹ tặng nhân dịp bước vào lớp hai. Hộp bút hình chữ nhật, nắp hộp in hình những ngôi sao nhỏ lấp lánh rất dễ thương. Bên trong hộp có hai ngăn gọn gàng để em đựng bút chì, cục tẩy và thước kẻ. Mỗi khi học xong, em đều xếp lại đồ dùng ngay ngắn rồi đóng nắp cẩn thận. Em rất quý chiếc hộp bút vì nó là người bạn đồng hành thân thiết của em ở lớp.',
      rubric: [
        { id: 'len', label: 'Đúng yêu cầu kể về 1 đồ dùng học tập, đủ 3–5 câu', maxPoints: 2 },
        { id: 'idea', label: 'Nêu được đặc điểm, công dụng và tình cảm giữ gìn', maxPoints: 2 },
        { id: 'mech', label: 'Viết hoa đầu câu, dùng đúng dấu chấm và ít lỗi chính tả', maxPoints: 2 },
      ],
    },
  },
  {
    id: 'hk1-vn-2',
    order: 2,
    codeLabel: 'Đề số 2',
    title: 'Bàn tay dịu dàng của bà',
    themeSubtitle:
      'Đọc: Tình cảm gia đình · LTVC: Từ sự vật – hoạt động, câu kể – câu hỏi, dấu câu · Viết: Cơn mưa mùa thu & Kể việc yêu thương người thân',
    suggestedMinutes: 60,
    readAloud: {
      title: 'Bàn tay dịu dàng của bà',
      author: 'Theo Thu Trang',
      points: 3,
      instruction:
        'Đọc giọng nhẹ nhàng, tình cảm, ngắt nghỉ đúng dấu phẩy, dấu chấm và lời trò chuyện.',
      plainLines: [
        'Bà nội em năm nay đã ngoài bảy mươi tuổi. Mái tóc bà bạc trắng như mây, còn đôi bàn tay thì đã nổi nhiều nếp nhăn.',
        'Ấy vậy mà đôi bàn tay ấy khéo léo lắm. Sáng sớm, bà nhẹ nhàng tết tóc cho em đi học. Trưa về, bà quạt mát cho em ngủ ngon giấc.',
        'Những hôm trời trở gió, bàn tay ấm áp của bà lại cẩn thận kéo chăn đắp cho em. Em thường nắm lấy tay bà và thủ thỉ: “Bà ơi, cháu yêu bà nhiều lắm!”',
        'Nghe vậy, bà mỉm cười hiền từ, đôi mắt ánh lên niềm vui lấp lánh.',
      ],
      pauseMarkedLines: [
        'Bà nội em / năm nay đã ngoài bảy mươi tuổi. // Mái tóc bà / bạc trắng như mây, / còn đôi bàn tay / thì đã nổi nhiều nếp nhăn. //',
        'Ấy vậy mà / đôi bàn tay ấy khéo léo lắm. // Sáng sớm, / bà nhẹ nhàng tết tóc / cho em đi học. // Trưa về, / bà quạt mát / cho em ngủ ngon giấc. //',
        'Những hôm trời trở gió, / bàn tay ấm áp của bà / lại cẩn thận kéo chăn đắp cho em. // Em thường nắm lấy tay bà / và thủ thỉ: / “Bà ơi, / cháu yêu bà nhiều lắm!” //',
        'Nghe vậy, / bà mỉm cười hiền từ, / đôi mắt ánh lên / niềm vui lấp lánh. //',
      ],
      rubric: [
        { id: 'fluency', label: 'Đọc trôi chảy, giọng đọc ấm áp, diễn cảm', maxPoints: 1 },
        { id: 'pauses', label: 'Ngắt nghỉ đúng dấu câu và lời nói của cháu', maxPoints: 1 },
        { id: 'accuracy', label: 'Phát âm chính xác, không thêm bớt chữ', maxPoints: 1 },
      ],
    },
    readingQuestions: [
      {
        id: 'vn2-q1',
        numberLabel: 'Câu 1',
        categoryLabel: 'Đọc hiểu',
        points: 1,
        type: 'mcq',
        prompt: 'Trong bài đọc, mái tóc của bà nội được so sánh với hình ảnh nào?',
        options: [
          { key: 'A', text: 'Bạc trắng như bông' },
          { key: 'B', text: 'Bạc trắng như mây' },
          { key: 'C', text: 'Đen mượt như nhung' },
          { key: 'D', text: 'Trắng muốt như cước' },
        ],
        correctKey: 'B',
        explanation: 'Câu thứ hai đoạn 1 viết: “Mái tóc bà bạc trắng như mây”. Đáp án đúng là B.',
      },
      {
        id: 'vn2-q2',
        numberLabel: 'Câu 2',
        categoryLabel: 'Đọc hiểu',
        points: 1,
        type: 'mcq',
        prompt: 'Buổi sáng sớm, đôi bàn tay khéo léo của bà đã làm gì cho bạn nhỏ?',
        options: [
          { key: 'A', text: 'Quạt mát cho bạn nhỏ ngủ trưa' },
          { key: 'B', text: 'Kéo chăn đắp khi trời trở gió' },
          { key: 'C', text: 'Nhẹ nhàng tết tóc cho bạn nhỏ đi học' },
          { key: 'D', text: 'Gọt hoa quả cho bạn nhỏ ăn' },
        ],
        correctKey: 'C',
        explanation:
          'Đoạn 2 có câu: “Sáng sớm, bà nhẹ nhàng tết tóc cho em đi học.” Đáp án đúng là C.',
      },
      {
        id: 'vn2-q3',
        numberLabel: 'Câu 3',
        categoryLabel: 'Đọc hiểu · Câu hỏi mở',
        points: 1,
        type: 'open-voice',
        prompt:
          'Ở nhà, em thường làm gì để thể hiện tình yêu thương và lòng biết ơn đối với ông bà, bố mẹ?',
        sampleAnswer:
          'Ở nhà, em thường rót nước mời ông bà, bóp vai giúp bà đỡ mỏi và tự giác dọn dẹp đồ chơi, quét nhà giúp bố mẹ.',
        explanation:
          'Học sinh nêu được 1–2 việc làm cụ thể, lễ phép, gần gũi với lứa tuổi lớp 2 thể hiện tình cảm với ông bà, bố mẹ.',
      },
      {
        id: 'vn2-q4',
        numberLabel: 'Câu 4',
        categoryLabel: 'LTVC · Từ chỉ sự vật',
        points: 1,
        type: 'word-select',
        prompt: 'Chạm chọn TẤT CẢ các từ ngữ chỉ sự vật trong câu văn sau:',
        wordSelectRows: [
          {
            id: 'r1',
            tokens: [
              { text: 'Bà nội', isTarget: true },
              { text: 'cẩn thận' },
              { text: 'kéo' },
              { text: 'chiếc chăn', isTarget: true },
              { text: 'đắp' },
              { text: 'cho' },
              { text: 'cháu nhỏ', isTarget: true },
              { text: '.', nonSelectable: true },
            ],
          },
        ],
        explanation:
          'Từ chỉ sự vật (chỉ người, đồ vật): “Bà nội”, “chiếc chăn”, “cháu nhỏ”. Còn “kéo”, “đắp” là từ chỉ hoạt động; “cẩn thận” là từ chỉ đặc điểm.',
      },
      {
        id: 'vn2-q5',
        numberLabel: 'Câu 5',
        categoryLabel: 'LTVC · Các kiểu câu',
        points: 1,
        type: 'match',
        prompt: 'Nối mỗi câu ở cột A với đúng kiểu câu ở cột B:',
        matchPairs: [
          { id: 'm1', left: 'Ông ngoại em là bác sĩ đã nghỉ hưu.', right: 'Câu giới thiệu' },
          { id: 'm2', left: 'Mẹ đang nhặt rau ngoài sân.', right: 'Câu nêu hoạt động' },
          { id: 'm3', left: 'Bàn tay của bà rất ấm áp.', right: 'Câu nêu đặc điểm' },
          { id: 'm4', left: 'Bà ơi, hôm nay bà có mệt không?', right: 'Câu hỏi' },
        ],
        explanation:
          'Câu có “là” → Câu giới thiệu; “đang nhặt rau” → Câu nêu hoạt động; “rất ấm áp” → Câu nêu đặc điểm; cuối câu có dấu (?) để hỏi → Câu hỏi.',
      },
      {
        id: 'vn2-q6',
        numberLabel: 'Câu 6',
        categoryLabel: 'LTVC · Điền dấu câu',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Chọn dấu chấm (.), dấu chấm hỏi (?), dấu chấm than (!) hoặc dấu phẩy (,) thích hợp:',
        blanks: [
          {
            id: 'b1',
            before: 'Chiều nay',
            after: ' hai chị em cùng nhau tưới hoa ngoài ban công.',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b2',
            before: 'Bé hỏi bà: – Bà ơi, bông hồng này có thơm không ạ',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b3',
            before: 'Bà mỉm cười đáp: – Bông hồng này thơm lắm cháu ạ',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b4',
            before: 'Cháu yêu bà nội biết bao nhiêu',
            after: '',
            acceptedAnswers: ['!'],
            displayAnswer: '!',
            options: [',', '.', '?', '!'],
          },
        ],
        explanation:
          'Sau trạng ngữ chỉ thời gian “Chiều nay” dùng dấu phẩy (,). Câu hỏi dùng (?). Câu kể dùng (.). Câu bộc lộ tình cảm “biết bao nhiêu” dùng (!).',
      },
      {
        id: 'vn2-q7',
        numberLabel: 'Câu 7',
        categoryLabel: 'LTVC · Phân biệt từ chỉ hoạt động',
        points: 1,
        type: 'mcq',
        prompt: 'Dòng nào dưới đây gồm TOÀN các từ chỉ hoạt động?',
        options: [
          { key: 'A', text: 'tết tóc, quạt mát, đắp chăn, mỉm cười' },
          { key: 'B', text: 'bàn tay, mái tóc, chiếc chăn, đôi mắt' },
          { key: 'C', text: 'ấm áp, dịu dàng, khéo léo, hiền từ' },
          { key: 'D', text: 'tết tóc, mái tóc, ấm áp, mỉm cười' },
        ],
        correctKey: 'A',
        explanation:
          'Dòng A toàn bộ là từ chỉ hoạt động (tết tóc, quạt mát, đắp chăn, mỉm cười). Dòng B là từ chỉ sự vật; dòng C là từ chỉ đặc điểm.',
      },
    ],
    dictation: {
      title: 'Cơn mưa mùa thu',
      author: 'Theo Ngọc Mai',
      points: 4,
      sentences: [
        'Chiều mùa thu, bầu trời bỗng kéo đến những đám mây xám nhẹ.',
        'Một cơn gió mát thổi qua làm những chiếc lá vàng khẽ xoay tròn rơi xuống sân.',
        'Rồi những giọt mưa lất phất bay, đậu lên cánh hoa cúc vàng rực bên thềm nhà.',
        'Không khí trở nên trong lành và dễ chịu biết bao.',
      ],
      errorProneWords: ['mây xám', 'xoay tròn', 'rơi xuống', 'lất phất', 'hoa cúc', 'trong lành', 'dễ chịu'],
      note: 'Chú ý phân biệt s/x (xám, xoay, xuống), tr/ch (tròn, trong, chịu), r/d/gi (rơi, giọt, rực, dễ).',
    },
    essay: {
      points: 6,
      prompt:
        'Viết một đoạn văn ngắn (từ 3 đến 5 câu) kể về một việc làm thể hiện tình yêu thương của em đối với người thân trong gia đình.',
      outlinePrompts: [
        'Người thân em muốn nhắc tới là ai? (ông, bà, bố, mẹ, anh, chị, em bé...)',
        'Em đã làm việc gì để giúp đỡ hoặc chăm sóc người thân đó?',
        'Người thân đã phản ứng và nói gì với em?',
        'Em cảm thấy thế nào sau khi làm việc tốt đó?',
      ],
      sampleEssay:
        'Chủ nhật tuần trước, thấy mẹ vừa đi chợ về còn mệt, em liền chạy ra xách giúp mẹ giỏ rau nhỏ vào bếp. Sau đó, em tự tay rót một cốc nước mát mời mẹ uống rồi lấy chổi quét sạch phòng khách. Mẹ xoa đầu em và khen em thật ngoan, biết đỡ đần việc nhà. Em cảm thấy rất vui và tự nhủ sẽ chăm làm nhiều việc nhỏ nữa để bố mẹ luôn vui lòng.',
      rubric: [
        { id: 'len', label: 'Đúng chủ đề kể việc thể hiện tình yêu thương, đủ 3–5 câu', maxPoints: 2 },
        { id: 'idea', label: 'Kể rõ việc đã làm và cảm xúc chân thật, tự nhiên', maxPoints: 2 },
        { id: 'mech', label: 'Viết hoa đúng quy tắc, dùng dấu câu phù hợp, sạch lỗi chính tả', maxPoints: 2 },
      ],
    },
  },
  {
    id: 'hk1-vn-3',
    order: 3,
    codeLabel: 'Đề số 3',
    title: 'Đôi bạn Sóc Nâu và Nhím Con',
    themeSubtitle:
      'Đọc: Tình bạn trong khu rừng · LTVC: Từ loại, kiểu câu, dấu câu · Viết: Hạt nắng ban mai & Kể về bạn thân của em',
    suggestedMinutes: 60,
    readAloud: {
      title: 'Đôi bạn Sóc Nâu và Nhím Con',
      author: 'Theo Khánh Linh',
      points: 3,
      instruction:
        'Đọc lưu loát, phân biệt giọng người kể chuyện và giọng vui vẻ của Sóc Nâu, Nhím Con.',
      plainLines: [
        'Trong khu rừng xanh mát, Sóc Nâu và Nhím Con là đôi bạn thân thiết. Hằng ngày, hai bạn thường rủ nhau đi tìm hạt dẻ và hái quả chín.',
        'Một hôm, trời đổ mưa rào bất chợt. Trên đường chạy về hang, Nhím Con không may bị trượt chân ngã xuống rãnh nước nhỏ, giỏ quả dại lăn tung toé khắp nơi.',
        'Thấy vậy, Sóc Nâu vội vàng chạy lại đỡ Nhím Con đứng dậy, rồi nhanh nhẹn nhặt từng quả chín bỏ lại vào giỏ giúp bạn.',
        'Nhím Con cảm động nói: “Cảm ơn Sóc Nâu nhé! Có cậu làm bạn thật là tuyệt vời!”',
      ],
      pauseMarkedLines: [
        'Trong khu rừng xanh mát, / Sóc Nâu và Nhím Con / là đôi bạn thân thiết. // Hằng ngày, / hai bạn thường rủ nhau / đi tìm hạt dẻ / và hái quả chín. //',
        'Một hôm, / trời đổ mưa rào bất chợt. // Trên đường chạy về hang, / Nhím Con không may / bị trượt chân ngã xuống rãnh nước nhỏ, / giỏ quả dại lăn tung toé khắp nơi. //',
        'Thấy vậy, / Sóc Nâu vội vàng chạy lại / đỡ Nhím Con đứng dậy, / rồi nhanh nhẹn nhặt từng quả chín / bỏ lại vào giỏ giúp bạn. //',
        'Nhím Con cảm động nói: / “Cảm ơn Sóc Nâu nhé! / Có cậu làm bạn / thật là tuyệt vời!” //',
      ],
      rubric: [
        { id: 'fluency', label: 'Đọc lưu loát, thể hiện được cảm xúc nhân vật', maxPoints: 1 },
        { id: 'pauses', label: 'Ngắt nghỉ đúng dấu phẩy, dấu chấm, dấu chấm than', maxPoints: 1 },
        { id: 'accuracy', label: 'Đọc chính xác toàn bộ tiếng trong đoạn văn', maxPoints: 1 },
      ],
    },
    readingQuestions: [
      {
        id: 'vn3-q1',
        numberLabel: 'Câu 1',
        categoryLabel: 'Đọc hiểu',
        points: 1,
        type: 'mcq',
        prompt: 'Chuyện gì đã xảy ra với Nhím Con khi trời bất chợt đổ mưa rào?',
        options: [
          { key: 'A', text: 'Nhím Con bị lạc đường trong rừng sâu' },
          { key: 'B', text: 'Nhím Con bị trượt chân ngã xuống rãnh nước nhỏ, quả dại lăn tung toé' },
          { key: 'C', text: 'Nhím Con quên mang theo giỏ đựng hạt dẻ' },
          { key: 'D', text: 'Nhím Con bị gai đâm vào chân nên không đi được' },
        ],
        correctKey: 'B',
        explanation:
          'Đoạn 2 viết: “Nhím Con không may bị trượt chân ngã xuống rãnh nước nhỏ, giỏ quả dại lăn tung toé khắp nơi.” Đáp án B.',
      },
      {
        id: 'vn3-q2',
        numberLabel: 'Câu 2',
        categoryLabel: 'Đọc hiểu',
        points: 1,
        type: 'mcq',
        prompt: 'Khi thấy Nhím Con bị ngã, Sóc Nâu đã làm gì để giúp bạn?',
        options: [
          { key: 'A', text: 'Chạy về gọi bác Gấu ra giúp' },
          { key: 'B', text: 'Đưa chiếc áo mưa cho Nhím Con mặc' },
          { key: 'C', text: 'Đỡ Nhím Con đứng dậy và nhặt từng quả chín bỏ vào giỏ giúp bạn' },
          { key: 'D', text: 'Chia một nửa số hạt dẻ của mình cho Nhím Con' },
        ],
        correctKey: 'C',
        explanation:
          'Đoạn 3 nêu rõ: “Sóc Nâu vội vàng chạy lại đỡ Nhím Con đứng dậy, rồi nhanh nhẹn nhặt từng quả chín bỏ lại vào giỏ giúp bạn.” Đáp án C.',
      },
      {
        id: 'vn3-q3',
        numberLabel: 'Câu 3',
        categoryLabel: 'Đọc hiểu · Câu hỏi mở',
        points: 1,
        type: 'open-voice',
        prompt:
          'Câu chuyện “Đôi bạn Sóc Nâu và Nhím Con” muốn khuyên chúng ta điều gì về tình bạn?',
        sampleAnswer:
          'Câu chuyện khuyên chúng ta cần biết yêu thương, quan tâm và sẵn sàng giúp đỡ bạn bè khi bạn gặp khó khăn, đồng thời biết nói lời cảm ơn khi được giúp đỡ.',
        explanation:
          'Học sinh rút ra được bài học: tình bạn đẹp là biết giúp đỡ nhau lúc khó khăn và trân trọng, cảm ơn lòng tốt của bạn.',
      },
      {
        id: 'vn3-q4',
        numberLabel: 'Câu 4',
        categoryLabel: 'LTVC · Từ chỉ sự vật & hoạt động',
        points: 1,
        type: 'word-select',
        prompt: 'Chạm chọn TẤT CẢ các từ ngữ chỉ hoạt động trong câu văn sau:',
        wordSelectRows: [
          {
            id: 'r1',
            tokens: [
              { text: 'Sóc Nâu' },
              { text: 'nhanh nhẹn' },
              { text: 'chạy', isTarget: true },
              { text: 'lại' },
              { text: 'đỡ', isTarget: true },
              { text: 'Nhím Con' },
              { text: 'và' },
              { text: 'nhặt', isTarget: true },
              { text: 'quả chín' },
              { text: '.', nonSelectable: true },
            ],
          },
        ],
        explanation:
          'Các từ chỉ hoạt động là: “chạy”, “đỡ”, “nhặt”. Còn “Sóc Nâu”, “Nhím Con”, “quả chín” là từ chỉ sự vật; “nhanh nhẹn” là từ chỉ đặc điểm.',
      },
      {
        id: 'vn3-q5',
        numberLabel: 'Câu 5',
        categoryLabel: 'LTVC · Các kiểu câu',
        points: 1,
        type: 'match',
        prompt: 'Nối mỗi câu ở cột A với đúng kiểu câu ở cột B:',
        matchPairs: [
          { id: 'm1', left: 'Sóc Nâu và Nhím Con là đôi bạn thân thiết.', right: 'Câu giới thiệu' },
          { id: 'm2', left: 'Hai bạn rủ nhau đi tìm hạt dẻ trong rừng.', right: 'Câu nêu hoạt động' },
          { id: 'm3', left: 'Khu rừng mùa thu thật xanh mát và yên bình.', right: 'Câu nêu đặc điểm' },
        ],
        explanation:
          'Câu có từ “là” → Câu giới thiệu; “rủ nhau đi tìm” → Câu nêu hoạt động; “xanh mát và yên bình” → Câu nêu đặc điểm.',
      },
      {
        id: 'vn3-q6',
        numberLabel: 'Câu 6',
        categoryLabel: 'LTVC · Điền dấu câu',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Điền dấu chấm (.), dấu chấm hỏi (?), dấu chấm than (!) hoặc dấu phẩy (,) vào ô thích hợp:',
        blanks: [
          {
            id: 'b1',
            before: 'Trong giỏ của Nhím Con có hạt dẻ',
            after: ' quả dâu rừng và vài quả táo dại.',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b2',
            before: 'Sóc Nâu lo lắng hỏi: – Nhím Con ơi, cậu có bị đau chân không',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b3',
            before: 'Nhím Con cười đáp: – Tớ không sao đâu, tớ đi lại bình thường rồi',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: [',', '.', '?', '!'],
          },
          {
            id: 'b4',
            before: 'Cậu thật là một người bạn tốt bụng quá đi mất',
            after: '',
            acceptedAnswers: ['!'],
            displayAnswer: '!',
            options: [',', '.', '?', '!'],
          },
        ],
        explanation:
          'Ngăn cách bộ phận liệt kê dùng dấu phẩy (,). Câu hỏi dùng (?). Câu kể dùng (.). Câu cảm thán dùng (!).',
      },
      {
        id: 'vn3-q7',
        numberLabel: 'Câu 7',
        categoryLabel: 'LTVC · Đúng / Sai về từ loại & kiểu câu',
        points: 1,
        type: 'true-false',
        prompt: 'Xác định mỗi nhận xét dưới đây là Đúng (Đ) hay Sai (S):',
        tfRows: [
          {
            id: 't1',
            statement: 'Các từ “khu rừng, hạt dẻ, rãnh nước, giỏ quả” đều là từ chỉ sự vật.',
            answer: 'Đ',
            explanation: 'Cả 4 từ đều gọi tên cảnh vật, cây trái, đồ vật nên đều là từ chỉ sự vật.',
          },
          {
            id: 't2',
            statement: 'Câu “Có cậu làm bạn thật là tuyệt vời!” là câu hỏi.',
            answer: 'S',
            explanation: 'Đây là câu cảm (bộc lộ cảm xúc vui mừng, cảm kích) kết thúc bằng dấu chấm than (!).',
          },
          {
            id: 't3',
            statement: 'Trong câu “Sóc Nâu đỡ Nhím Con đứng dậy”, từ “đỡ” và “đứng dậy” là từ chỉ hoạt động.',
            answer: 'Đ',
            explanation: '“đỡ” và “đứng dậy” đều nêu việc làm, hành động của nhân vật.',
          },
        ],
        explanation: 'Thứ tự đáp án: Đ – S – Đ.',
      },
    ],
    dictation: {
      title: 'Hạt nắng ban mai',
      author: 'Theo Thảo Nguyên',
      points: 4,
      sentences: [
        'Mặt trời vừa nhô lên sau rặng tre xanh, những hạt nắng ban mai liền nhảy múa trên thảm cỏ ướt sương.',
        'Đàn ong chăm chỉ vội bay ra vườn hoa tìm mật ngọt.',
        'Cả khu vườn bừng tỉnh, rộn ràng tiếng chim hót và hương thơm ngào ngạt của hoa hồng, hoa nhài.',
        'Một buổi sáng mới thật tươi đẹp biết bao!',
      ],
      errorProneWords: ['rặng tre', 'nhảy múa', 'ướt sương', 'chăm chỉ', 'rộn ràng', 'ngào ngạt', 'tươi đẹp'],
      note: 'Chú ý phân biệt r/d/gi (rặng, rộn ràng), s/x (xanh, sương, sáng), tr/ch (tre, chăm chỉ, chim) và dấu chấm than cuối bài.',
    },
    essay: {
      points: 6,
      prompt: 'Viết một đoạn văn ngắn (từ 3 đến 5 câu) kể về một người bạn thân của em ở lớp.',
      outlinePrompts: [
        'Bạn thân của em tên là gì? Bạn học cùng lớp nào với em?',
        'Ngoại hình hoặc tính cách của bạn có điểm gì đáng yêu?',
        'Hằng ngày, em và bạn thường cùng nhau học tập, vui chơi những gì?',
        'Tình cảm của em dành cho người bạn thân ấy như thế nào?',
      ],
      sampleEssay:
        'Ở lớp 2A, bạn thân nhất của em là Minh Anh. Bạn có mái tóc tết hai bím gọn gàng, đôi mắt đen tròn và nụ cười rất tươi. Trong giờ học, Minh Anh luôn chăm chú nghe giảng và hay giúp đỡ em mỗi khi gặp bài Toán khó. Giờ ra chơi, hai đứa em thường cùng nhau đọc truyện tranh hoặc chơi nhảy dây ngoài sân trường. Em rất quý Minh Anh và mong chúng em sẽ mãi là đôi bạn thân thiết.',
      rubric: [
        { id: 'len', label: 'Đúng chủ đề kể về người bạn thân ở lớp, đủ 3–5 câu', maxPoints: 2 },
        { id: 'idea', label: 'Nêu được đặc điểm, hoạt động chung và tình cảm với bạn', maxPoints: 2 },
        { id: 'mech', label: 'Viết hoa tên riêng bạn, đúng dấu câu và ít lỗi chính tả', maxPoints: 2 },
      ],
    },
  },
];

// =========================================================================
// 3 ĐỀ THI THỬ MÔN TOÁN (THANG 10Đ · ĐỦ 9 DẠNG BÀI TUẦN 1–17)
// =========================================================================

export const REVIEW_HK1_MATH_EXAMS: ReviewHK1MathExam[] = [
  {
    id: 'hk1-math-1',
    order: 1,
    codeLabel: 'Đề số 1',
    title: 'Đề Tổng hợp Cuối HK1 – Số 1',
    themeSubtitle:
      'Đủ 9 dạng bài: Liền trước/sau · Thành phần · Hơn kém · Qua 10 · Có nhớ 100 · kg/l · Hình học & Vẽ đoạn 7 cm · Đồng hồ 8:30 & Lịch Tháng 12 · 3 bài lời văn',
    suggestedMinutes: 40,
    questions: [
      {
        id: 'm1-q1',
        numberLabel: 'Câu 1',
        topicNumber: 1,
        topicTag: 'Số liền trước, số liền sau',
        points: 0.5,
        type: 'fill-blanks',
        prompt: 'Điền số thích hợp vào chỗ trống:',
        blanks: [
          {
            id: 'a',
            before: 'a) Số liền trước của 50 là ',
            after: '.',
            acceptedAnswers: ['49'],
            displayAnswer: '49',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Số liền sau của 79 là ',
            after: '.',
            acceptedAnswers: ['80'],
            displayAnswer: '80',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) Số đứng liền sau 68 và liền trước 70 là ',
            after: '.',
            acceptedAnswers: ['69'],
            displayAnswer: '69',
            placeholder: '...',
          },
        ],
        explanation:
          'Muốn tìm số liền trước ta bớt 1 đơn vị (50 − 1 = 49). Muốn tìm số liền sau ta thêm 1 đơn vị (79 + 1 = 80). Số ở giữa 68 và 70 là 69.',
      },
      {
        id: 'm1-q2',
        numberLabel: 'Câu 2',
        topicNumber: 2,
        topicTag: 'Thành phần của phép cộng, phép trừ',
        points: 0.5,
        type: 'mcq',
        prompt: 'Biết số bị trừ là 64 và số trừ là 27. Hiệu của hai số đó là bao nhiêu?',
        options: [
          { key: 'A', text: '47' },
          { key: 'B', text: '37' },
          { key: 'C', text: '43' },
          { key: 'D', text: '91' },
        ],
        correctKey: 'B',
        explanation: 'Hiệu = Số bị trừ − Số trừ = 64 − 27 = 37. Chọn đáp án B.',
      },
      {
        id: 'm1-q3',
        numberLabel: 'Câu 3',
        topicNumber: 3,
        topicTag: 'Dạng toán hơn, kém nhau bao nhiêu',
        points: 0.5,
        type: 'fill-blanks',
        prompt: 'Lan gấp được 15 ngôi sao giấy, Hoa gấp được 9 ngôi sao giấy. Điền số thích hợp:',
        blanks: [
          {
            id: 'a',
            before: 'a) Lan gấp hơn Hoa ',
            after: ' ngôi sao.',
            acceptedAnswers: ['6'],
            displayAnswer: '6',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Hoa gấp kém Lan ',
            after: ' ngôi sao.',
            acceptedAnswers: ['6'],
            displayAnswer: '6',
            placeholder: '...',
          },
        ],
        explanation:
          'Muốn biết số lớn hơn số bé (hoặc số bé kém số lớn) bao nhiêu đơn vị, ta lấy số lớn trừ số bé: 15 − 9 = 6 (ngôi sao).',
      },
      {
        id: 'm1-q4',
        numberLabel: 'Câu 4',
        topicNumber: 4,
        topicTag: 'Cộng, trừ (qua 10) phạm vi 20',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Tính nhẩm và điền dấu >, <, = thích hợp:',
        blanks: [
          {
            id: 'a',
            before: 'a) 8 + 7 = ',
            after: '',
            acceptedAnswers: ['15'],
            displayAnswer: '15',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) 14 − 6 = ',
            after: '',
            acceptedAnswers: ['8'],
            displayAnswer: '8',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) 9 + 5 ',
            after: ' 6 + 8',
            acceptedAnswers: ['='],
            displayAnswer: '=',
            options: ['<', '=', '>'],
          },
          {
            id: 'd',
            before: 'd) 13 − 5 ',
            after: ' 16 − 7',
            acceptedAnswers: ['<'],
            displayAnswer: '<',
            options: ['<', '=', '>'],
          },
        ],
        explanation:
          '8 + 7 = 15; 14 − 6 = 8. Ta có 9 + 5 = 14 và 6 + 8 = 14 nên điền (=). Ta có 13 − 5 = 8 và 16 − 7 = 9, vì 8 < 9 nên điền (<).',
      },
      {
        id: 'm1-q5',
        numberLabel: 'Câu 5',
        topicNumber: 5,
        topicTag: 'Cộng, trừ (có nhớ) phạm vi 100',
        points: 1,
        type: 'vertical-calc',
        prompt: 'Tính kết quả của 4 phép đặt tính cột dọc (có nhớ) dưới đây:',
        verticalItems: [
          { id: 'v1', top: 38, bottom: 25, op: '+', answer: 63 },
          { id: 'v2', top: 47, bottom: 36, op: '+', answer: 83 },
          { id: 'v3', top: 72, bottom: 28, op: '-', answer: 44 },
          { id: 'v4', top: 90, bottom: 45, op: '-', answer: 45 },
        ],
        explanation:
          '38 + 25 = 63 (8 + 5 = 13 viết 3 nhớ 1; 3 + 2 + 1 = 6).\n47 + 36 = 83 (7 + 6 = 13 viết 3 nhớ 1; 4 + 3 + 1 = 8).\n72 − 28 = 44 (12 − 8 = 4 viết 4 nhớ 1; 7 − 3 = 4).\n90 − 45 = 45 (10 − 5 = 5 viết 5 nhớ 1; 9 − 5 = 4).',
      },
      {
        id: 'm1-q6',
        numberLabel: 'Câu 6',
        topicNumber: 6,
        topicTag: 'Đơn vị đo khối lượng (kg), dung tích (l)',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát chiếc cân thăng bằng dưới đây rồi tính và điền số thích hợp:',
        visual: {
          kind: 'balance-scale',
          leftLabel: 'Túi gạo',
          rightWeights: [5, 2, 1],
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Túi gạo trên đĩa cân nặng ',
            after: ' kg.',
            acceptedAnswers: ['8'],
            displayAnswer: '8',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) 26 kg + 18 kg = ',
            after: ' kg.',
            acceptedAnswers: ['44'],
            displayAnswer: '44',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) 50 l − 17 l = ',
            after: ' l.',
            acceptedAnswers: ['33'],
            displayAnswer: '33',
            placeholder: '...',
          },
        ],
        explanation:
          'Cân thăng bằng nên cân nặng túi gạo bằng tổng các quả cân: 5 + 2 + 1 = 8 (kg). Tiếp theo: 26 + 18 = 44 (kg) và 50 − 17 = 33 (l).',
      },
      {
        id: 'm1-q7',
        numberLabel: 'Câu 7',
        topicNumber: 7,
        topicTag: 'Hình học · Đường gấp khúc, Ba điểm thẳng hàng',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát hình vẽ và hoàn thành các câu hỏi sau:',
        visual: {
          kind: 'geometry-panel',
          variant: 'exam1-polyline-collinear',
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Độ dài đường gấp khúc ABCD là ',
            after: ' cm.',
            acceptedAnswers: ['47'],
            displayAnswer: '47',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Trong hình bên phải, ba điểm thẳng hàng là: ',
            after: '',
            acceptedAnswers: ['M, N, P'],
            displayAnswer: 'M, N, P',
            options: ['M, N, Q', 'M, N, P', 'N, P, Q'],
          },
        ],
        explanation:
          'a) Độ dài đường gấp khúc ABCD = 14 + 18 + 15 = 47 (cm).\nb) Ba điểm M, N, P cùng nằm trên một đường thẳng nên M, N, P là ba điểm thẳng hàng (điểm Q nằm ngoài đường thẳng).',
      },
      {
        id: 'm1-q8',
        numberLabel: 'Câu 8',
        topicNumber: 7,
        topicTag: 'Hình học · Thực hành vẽ đoạn thẳng',
        points: 0.5,
        type: 'ruler-draw',
        prompt:
          'Chạm chọn 2 vạch số trên thước đo cm dưới đây để vẽ đoạn thẳng AB có độ dài đúng 7 cm:',
        rulerSpec: {
          segmentName: 'AB',
          targetCm: 7,
          maxCm: 14,
          paperTip:
            'Khi vẽ ra vở ô li: Đặt thước thẳng, chấm điểm A tại vạch 0 cm, chấm điểm B tại vạch 7 cm rồi nối thẳng từ A đến B và viết tên A, B, 7 cm.',
        },
        explanation:
          'Đoạn thẳng AB dài 7 cm có khoảng cách giữa hai đầu mút đúng bằng 7 cm (ví dụ từ vạch 0 cm đến vạch 7 cm).',
      },
      {
        id: 'm1-q9',
        numberLabel: 'Câu 9',
        topicNumber: 8,
        topicTag: 'Thời gian · Đồng hồ & Tờ lịch tháng',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát đồng hồ và tờ lịch tháng 12 dưới đây rồi chọn/điền đáp án đúng:',
        visual: {
          kind: 'clock-calendar',
          clockHour: 8,
          clockMinute: 30,
          calendarMonth: 12,
          calendarDays: 31,
          calendarStartWeekday: 1, // Thứ Ba
          highlightDay: 22,
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Đồng hồ bên trái chỉ: ',
            after: '',
            acceptedAnswers: ['8 giờ 30 phút'],
            displayAnswer: '8 giờ 30 phút',
            options: ['8 giờ 30 phút', '6 giờ 40 phút', '9 giờ 30 phút', '8 giờ 15 phút'],
          },
          {
            id: 'b',
            before: 'b) Ngày 22 tháng 12 là: ',
            after: '',
            acceptedAnswers: ['Thứ Ba'],
            displayAnswer: 'Thứ Ba',
            options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'],
          },
          {
            id: 'c',
            before: 'c) 1 ngày có ',
            after: ' giờ.',
            acceptedAnswers: ['24'],
            displayAnswer: '24',
            placeholder: '...',
          },
        ],
        explanation:
          'a) Kim ngắn ở giữa số 8 và 9, kim dài chỉ số 6 → 8 giờ 30 phút.\nb) Dóng từ số 22 trên tờ lịch lên cột thứ thấy là Thứ Ba.\nc) 1 ngày có 24 giờ.',
      },
      {
        id: 'm1-q10',
        numberLabel: 'Câu 10',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Thêm, bớt',
        points: 1,
        type: 'word-problem',
        prompt:
          'Trên sân trường có 36 bạn đang chơi nhảy dây. Sau đó có thêm 18 bạn nữa chạy ra chơi cùng. Hỏi trên sân trường có tất cả bao nhiêu bạn?',
        wordProblem: {
          branchLabel: 'Bài toán về thêm, bớt một số đơn vị',
          answerNumber: '54',
          unit: 'bạn',
          solutionSteps: [
            'Bài giải:',
            'Trên sân trường có tất cả số bạn là:',
            '36 + 18 = 54 (bạn)',
            'Đáp số: 54 bạn.',
          ],
        },
        explanation: 'Bài toán có từ khoá “thêm ... có tất cả” nên ta thực hiện phép cộng: 36 + 18 = 54 (bạn).',
      },
      {
        id: 'm1-q11',
        numberLabel: 'Câu 11',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Nhiều hơn, ít hơn',
        points: 1,
        type: 'word-problem',
        prompt:
          'Thư viện lớp 2A có 42 quyển truyện tranh. Số truyện tranh của lớp 2B ít hơn lớp 2A là 15 quyển. Hỏi thư viện lớp 2B có bao nhiêu quyển truyện tranh?',
        wordProblem: {
          branchLabel: 'Bài toán về nhiều hơn, ít hơn một số đơn vị',
          answerNumber: '27',
          unit: 'quyển',
          solutionSteps: [
            'Bài giải:',
            'Thư viện lớp 2B có số quyển truyện tranh là:',
            '42 − 15 = 27 (quyển)',
            'Đáp số: 27 quyển truyện tranh.',
          ],
        },
        explanation: 'Lớp 2B ít hơn lớp 2A 15 quyển nên ta làm phép trừ: 42 − 15 = 27 (quyển).',
      },
      {
        id: 'm1-q12',
        numberLabel: 'Câu 12',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Dung tích (l)',
        points: 1,
        type: 'word-problem',
        prompt:
          'Một thùng đựng 45 l nước mắm. Cô bán hàng đã rót bán 19 l nước mắm. Hỏi trong thùng còn lại bao nhiêu lít nước mắm?',
        wordProblem: {
          branchLabel: 'Bài toán liên quan đến khối lượng và dung tích',
          answerNumber: '26',
          unit: 'l',
          solutionSteps: [
            'Bài giải:',
            'Trong thùng còn lại số lít nước mắm là:',
            '45 − 19 = 26 (l)',
            'Đáp số: 26 l nước mắm.',
          ],
        },
        explanation: 'Đã rót bán đi 19 l nên ta lấy lượng ban đầu trừ đi lượng đã bán: 45 − 19 = 26 (l).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ TOÁN SỐ 2
  // =========================================================================
  {
    id: 'hk1-math-2',
    order: 2,
    codeLabel: 'Đề số 2',
    title: 'Đề Tổng hợp Cuối HK1 – Số 2',
    themeSubtitle:
      'Đủ 9 dạng bài: Liền trước/sau · Nối thành phần · Hơn kém · Qua 10 · Có nhớ 100 · Can lít · Đường cong, Tứ giác & Vẽ 9 cm · Đồng hồ 4:15 & Lịch Tháng 11 · 3 bài lời văn',
    suggestedMinutes: 40,
    questions: [
      {
        id: 'm2-q1',
        numberLabel: 'Câu 1',
        topicNumber: 1,
        topicTag: 'Số liền trước, số liền sau',
        points: 0.5,
        type: 'mcq',
        prompt: 'Số liền trước của số lớn nhất có hai chữ số là số nào?',
        options: [
          { key: 'A', text: '100' },
          { key: 'B', text: '98' },
          { key: 'C', text: '97' },
          { key: 'D', text: '89' },
        ],
        correctKey: 'B',
        explanation: 'Số lớn nhất có hai chữ số là 99. Số liền trước của 99 là 99 − 1 = 98. Chọn B.',
      },
      {
        id: 'm2-q2',
        numberLabel: 'Câu 2',
        topicNumber: 2,
        topicTag: 'Thành phần của phép cộng, phép trừ',
        points: 0.5,
        type: 'match',
        prompt: 'Nối mỗi số trong hai phép tính 28 + 35 = 63 và 81 − 24 = 57 với đúng tên gọi thành phần:',
        matchPairs: [
          { id: 'p1', left: 'Số 28 trong phép tính 28 + 35 = 63', right: 'Số hạng' },
          { id: 'p2', left: 'Số 63 trong phép tính 28 + 35 = 63', right: 'Tổng' },
          { id: 'p3', left: 'Số 81 trong phép tính 81 − 24 = 57', right: 'Số bị trừ' },
          { id: 'p4', left: 'Số 57 trong phép tính 81 − 24 = 57', right: 'Hiệu' },
        ],
        explanation:
          'Trong phép cộng 28 + 35 = 63: 28 và 35 là số hạng, 63 là tổng. Trong phép trừ 81 − 24 = 57: 81 là số bị trừ, 24 là số trừ, 57 là hiệu.',
      },
      {
        id: 'm2-q3',
        numberLabel: 'Câu 3',
        topicNumber: 3,
        topicTag: 'Dạng toán hơn, kém nhau bao nhiêu',
        points: 0.5,
        type: 'mcq',
        prompt: 'Nam có 24 viên bi, Minh có 16 viên bi. Minh có ít hơn Nam bao nhiêu viên bi?',
        options: [
          { key: 'A', text: '6 viên bi' },
          { key: 'B', text: '8 viên bi' },
          { key: 'C', text: '12 viên bi' },
          { key: 'D', text: '40 viên bi' },
        ],
        correctKey: 'B',
        explanation: 'Số viên bi Minh có ít hơn Nam là: 24 − 16 = 8 (viên bi). Chọn B.',
      },
      {
        id: 'm2-q4',
        numberLabel: 'Câu 4',
        topicNumber: 4,
        topicTag: 'Cộng, trừ (qua 10) phạm vi 20',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Tính nhẩm, tìm số còn thiếu và điền dấu >, <, = thích hợp:',
        blanks: [
          {
            id: 'a',
            before: 'a) 7 + 6 = ',
            after: '',
            acceptedAnswers: ['13'],
            displayAnswer: '13',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) 15 − 8 = ',
            after: '',
            acceptedAnswers: ['7'],
            displayAnswer: '7',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) 6 + ',
            after: ' = 15',
            acceptedAnswers: ['9'],
            displayAnswer: '9',
            placeholder: '...',
          },
          {
            id: 'd',
            before: 'd) 12 − 4 ',
            after: ' 16 − 9',
            acceptedAnswers: ['>'],
            displayAnswer: '>',
            options: ['<', '=', '>'],
          },
        ],
        explanation:
          '7 + 6 = 13; 15 − 8 = 7; 6 + 9 = 15. Ta có 12 − 4 = 8 và 16 − 9 = 7, vì 8 > 7 nên điền dấu (>).',
      },
      {
        id: 'm2-q5',
        numberLabel: 'Câu 5',
        topicNumber: 5,
        topicTag: 'Cộng, trừ (có nhớ) phạm vi 100',
        points: 1,
        type: 'vertical-calc',
        prompt: 'Tính kết quả của 4 phép tính đặt tính cột dọc (có nhớ) dưới đây:',
        verticalItems: [
          { id: 'v1', top: 29, bottom: 54, op: '+', answer: 83 },
          { id: 'v2', top: 56, bottom: 19, op: '+', answer: 75 },
          { id: 'v3', top: 84, bottom: 37, op: '-', answer: 47 },
          { id: 'v4', top: 61, bottom: 26, op: '-', answer: 35 },
        ],
        explanation:
          '29 + 54 = 83 (9 + 4 = 13 viết 3 nhớ 1; 2 + 5 + 1 = 8).\n56 + 19 = 75 (6 + 9 = 15 viết 5 nhớ 1; 5 + 1 + 1 = 7).\n84 − 37 = 47 (14 − 7 = 7 viết 7 nhớ 1; 8 − 4 = 4).\n61 − 26 = 35 (11 − 6 = 5 viết 5 nhớ 1; 6 − 3 = 3).',
      },
      {
        id: 'm2-q6',
        numberLabel: 'Câu 6',
        topicNumber: 6,
        topicTag: 'Đơn vị đo khối lượng (kg), dung tích (l)',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát 3 can nước dưới đây rồi điền số và dấu thích hợp:',
        visual: {
          kind: 'water-cans',
          cans: [
            { label: 'Can A', liters: 15, color: '#0EA5E9' },
            { label: 'Can B', liters: 8, color: '#10B981' },
            { label: 'Can C', liters: 10, color: '#F59E0B' },
          ],
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Tổng số lít nước trong cả 3 can là ',
            after: ' l.',
            acceptedAnswers: ['33'],
            displayAnswer: '33',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Can A đựng nhiều hơn Can B ',
            after: ' l nước.',
            acceptedAnswers: ['7'],
            displayAnswer: '7',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) 34 kg + 29 kg ',
            after: ' 60 kg',
            acceptedAnswers: ['>'],
            displayAnswer: '>',
            options: ['<', '=', '>'],
          },
        ],
        explanation:
          'a) 15 + 8 + 10 = 33 (l).\nb) 15 − 8 = 7 (l).\nc) 34 kg + 29 kg = 63 kg, mà 63 kg > 60 kg nên điền dấu (>).',
      },
      {
        id: 'm2-q7',
        numberLabel: 'Câu 7',
        topicNumber: 7,
        topicTag: 'Hình học · Đường thẳng, Đường cong, Đường gấp khúc & Tứ giác',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát kỹ hai hình vẽ dưới đây và trả lời các câu hỏi:',
        visual: {
          kind: 'geometry-panel',
          variant: 'exam2-lines-quads',
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Trong hình bên trái, đường nào là đường cong? ',
            after: '',
            acceptedAnswers: ['Đường b'],
            displayAnswer: 'Đường b',
            options: ['Đường a', 'Đường b', 'Đường c'],
          },
          {
            id: 'b',
            before: 'b) Độ dài đường gấp khúc MNP (đường c) là ',
            after: ' cm.',
            acceptedAnswers: ['31'],
            displayAnswer: '31',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) Hình bên phải có tất cả ',
            after: ' hình tứ giác.',
            acceptedAnswers: ['3'],
            displayAnswer: '3',
            placeholder: '...',
          },
        ],
        explanation:
          'a) Đường a là đường thẳng, đường b là đường cong, đường c là đường gấp khúc.\nb) Độ dài đường gấp khúc MNP = 12 + 19 = 31 (cm).\nc) Hình bên phải gồm 2 hình tứ giác nhỏ ở hai bên và 1 hình tứ giác lớn bao ngoài → tổng cộng 3 hình tứ giác.',
      },
      {
        id: 'm2-q8',
        numberLabel: 'Câu 8',
        topicNumber: 7,
        topicTag: 'Hình học · Thực hành vẽ đoạn thẳng',
        points: 0.5,
        type: 'ruler-draw',
        prompt:
          'Chạm chọn 2 vạch số trên thước đo cm dưới đây để vẽ đoạn thẳng MN có độ dài đúng 9 cm:',
        rulerSpec: {
          segmentName: 'MN',
          targetCm: 9,
          maxCm: 14,
          paperTip:
            'Khi vẽ ra vở ô li: Đặt mép thước trùng dòng kẻ ngang, đánh dấu điểm M ở vạch 0 cm và điểm N ở vạch 9 cm, dùng bút chì nối thẳng M với N.',
        },
        explanation:
          'Đoạn thẳng MN dài 9 cm khi khoảng cách giữa điểm đầu M và điểm cuối N bằng đúng 9 cm (ví dụ từ vạch 0 cm đến vạch 9 cm).',
      },
      {
        id: 'm2-q9',
        numberLabel: 'Câu 9',
        topicNumber: 8,
        topicTag: 'Thời gian · Đồng hồ & Tờ lịch tháng',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát đồng hồ và tờ lịch tháng 11 dưới đây rồi hoàn thành các câu sau:',
        visual: {
          kind: 'clock-calendar',
          clockHour: 4,
          clockMinute: 15,
          calendarMonth: 11,
          calendarDays: 30,
          calendarStartWeekday: 4, // Thứ Sáu
          highlightDay: 20,
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Đồng hồ bên trái chỉ: ',
            after: '',
            acceptedAnswers: ['4 giờ 15 phút'],
            displayAnswer: '4 giờ 15 phút',
            options: ['4 giờ 15 phút', '3 giờ 20 phút', '4 giờ 30 phút', '5 giờ 15 phút'],
          },
          {
            id: 'b',
            before: 'b) Ngày 20 tháng 11 (Ngày Nhà giáo Việt Nam) là: ',
            after: '',
            acceptedAnswers: ['Thứ Tư'],
            displayAnswer: 'Thứ Tư',
            options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'],
          },
          {
            id: 'c',
            before: 'c) Tháng 11 có tất cả ',
            after: ' ngày.',
            acceptedAnswers: ['30'],
            displayAnswer: '30',
            placeholder: '...',
          },
        ],
        explanation:
          'a) Kim ngắn chỉ qua số 4 một chút, kim dài chỉ đúng số 3 → 4 giờ 15 phút.\nb) Dóng từ ngày 20 trên tờ lịch tháng 11 lên hàng thứ thấy là Thứ Tư.\nc) Tờ lịch kết thúc ở ngày 30 nên tháng 11 có 30 ngày.',
      },
      {
        id: 'm2-q10',
        numberLabel: 'Câu 10',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Thêm, bớt',
        points: 1,
        type: 'word-problem',
        prompt:
          'Bác Hùng thu hoạch được 62 quả bưởi. Bác đã đem biếu họ hàng 27 quả bưởi. Hỏi bác Hùng còn lại bao nhiêu quả bưởi?',
        wordProblem: {
          branchLabel: 'Bài toán về thêm, bớt một số đơn vị',
          answerNumber: '35',
          unit: 'quả',
          solutionSteps: [
            'Bài giải:',
            'Bác Hùng còn lại số quả bưởi là:',
            '62 − 27 = 35 (quả)',
            'Đáp số: 35 quả bưởi.',
          ],
        },
        explanation: 'Bác Hùng biếu đi 27 quả nên ta thực hiện phép trừ: 62 − 27 = 35 (quả).',
      },
      {
        id: 'm2-q11',
        numberLabel: 'Câu 11',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Nhiều hơn, ít hơn',
        points: 1,
        type: 'word-problem',
        prompt:
          'Tổ Một trồng được 28 cây hoa. Tổ Hai trồng được nhiều hơn Tổ Một 14 cây hoa. Hỏi Tổ Hai trồng được bao nhiêu cây hoa?',
        wordProblem: {
          branchLabel: 'Bài toán về nhiều hơn, ít hơn một số đơn vị',
          answerNumber: '42',
          unit: 'cây',
          solutionSteps: [
            'Bài giải:',
            'Tổ Hai trồng được số cây hoa là:',
            '28 + 14 = 42 (cây)',
            'Đáp số: 42 cây hoa.',
          ],
        },
        explanation: 'Tổ Hai trồng nhiều hơn Tổ Một 14 cây nên ta làm phép cộng: 28 + 14 = 42 (cây).',
      },
      {
        id: 'm2-q12',
        numberLabel: 'Câu 12',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Khối lượng (kg)',
        points: 1,
        type: 'word-problem',
        prompt:
          'Bao ngô cân nặng 35 kg. Bao gạo cân nặng hơn bao ngô 17 kg. Hỏi bao gạo cân nặng bao nhiêu ki-lô-gam?',
        wordProblem: {
          branchLabel: 'Bài toán liên quan đến khối lượng và dung tích',
          answerNumber: '52',
          unit: 'kg',
          solutionSteps: [
            'Bài giải:',
            'Bao gạo cân nặng số ki-lô-gam là:',
            '35 + 17 = 52 (kg)',
            'Đáp số: 52 kg.',
          ],
        },
        explanation: 'Bao gạo nặng hơn bao ngô 17 kg nên ta cộng lại: 35 + 17 = 52 (kg).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ TOÁN SỐ 3
  // =========================================================================
  {
    id: 'hk1-math-3',
    order: 3,
    codeLabel: 'Đề số 3',
    title: 'Đề Tổng hợp Cuối HK1 – Số 3',
    themeSubtitle:
      'Đủ 9 dạng bài: Đúng/Sai liền trước sau · Tìm tổng & hiệu · Hơn kém · Qua 10 · Có nhớ 100 · Cân giỏ cam · Đếm đoạn thẳng & Vẽ 6 cm · Đồng hồ 7:30 & Lịch Tháng 10 · 3 bài lời văn',
    suggestedMinutes: 40,
    questions: [
      {
        id: 'm3-q1',
        numberLabel: 'Câu 1',
        topicNumber: 1,
        topicTag: 'Số liền trước, số liền sau',
        points: 0.5,
        type: 'true-false',
        prompt: 'Xác định mỗi câu sau là Đúng (Đ) hay Sai (S):',
        tfRows: [
          {
            id: 't1',
            statement: 'Số liền sau của 89 là 90.',
            answer: 'Đ',
            explanation: '89 + 1 = 90 nên số liền sau của 89 là 90.',
          },
          {
            id: 't2',
            statement: 'Số liền trước của 40 là 41.',
            answer: 'S',
            explanation: 'Số liền trước của 40 phải là 40 − 1 = 39 (41 là số liền sau).',
          },
          {
            id: 't3',
            statement: 'Số liền trước của 100 là 99.',
            answer: 'Đ',
            explanation: '100 − 1 = 99 nên số liền trước của 100 là 99.',
          },
        ],
        explanation: 'Thứ tự đáp án đúng là: Đ – S – Đ.',
      },
      {
        id: 'm3-q2',
        numberLabel: 'Câu 2',
        topicNumber: 2,
        topicTag: 'Thành phần của phép cộng, phép trừ',
        points: 0.5,
        type: 'fill-blanks',
        prompt: 'Tính và điền số thích hợp vào chỗ chấm:',
        blanks: [
          {
            id: 'a',
            before: 'a) Tổng của hai số hạng 39 và 24 là ',
            after: '.',
            acceptedAnswers: ['63'],
            displayAnswer: '63',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Hiệu của số bị trừ 75 và số trừ 28 là ',
            after: '.',
            acceptedAnswers: ['47'],
            displayAnswer: '47',
            placeholder: '...',
          },
        ],
        explanation: 'a) Tổng = 39 + 24 = 63.\nb) Hiệu = 75 − 28 = 47.',
      },
      {
        id: 'm3-q3',
        numberLabel: 'Câu 3',
        topicNumber: 3,
        topicTag: 'Dạng toán hơn, kém nhau bao nhiêu',
        points: 0.5,
        type: 'fill-blanks',
        prompt: 'Anh cao 95 cm, em cao 78 cm. Điền số thích hợp vào chỗ chấm:',
        blanks: [
          {
            id: 'a',
            before: 'a) Anh cao hơn em ',
            after: ' cm.',
            acceptedAnswers: ['17'],
            displayAnswer: '17',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Em kém anh ',
            after: ' cm.',
            acceptedAnswers: ['17'],
            displayAnswer: '17',
            placeholder: '...',
          },
        ],
        explanation: 'Ta lấy chiều cao của anh trừ chiều cao của em: 95 − 78 = 17 (cm).',
      },
      {
        id: 'm3-q4',
        numberLabel: 'Câu 4',
        topicNumber: 4,
        topicTag: 'Cộng, trừ (qua 10) phạm vi 20',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Tính nhẩm, điền số còn thiếu và điền dấu >, <, = thích hợp:',
        blanks: [
          {
            id: 'a',
            before: 'a) 9 + 8 = ',
            after: '',
            acceptedAnswers: ['17'],
            displayAnswer: '17',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) 16 − 9 = ',
            after: '',
            acceptedAnswers: ['7'],
            displayAnswer: '7',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) 14 − ',
            after: ' = 9',
            acceptedAnswers: ['5'],
            displayAnswer: '5',
            placeholder: '...',
          },
          {
            id: 'd',
            before: 'd) 7 + 5 ',
            after: ' 8 + 6',
            acceptedAnswers: ['<'],
            displayAnswer: '<',
            options: ['<', '=', '>'],
          },
        ],
        explanation:
          '9 + 8 = 17; 16 − 9 = 7; 14 − 5 = 9. Ta có 7 + 5 = 12 và 8 + 6 = 14, vì 12 < 14 nên điền dấu (<).',
      },
      {
        id: 'm3-q5',
        numberLabel: 'Câu 5',
        topicNumber: 5,
        topicTag: 'Cộng, trừ (có nhớ) phạm vi 100',
        points: 1,
        type: 'vertical-calc',
        prompt: 'Tính kết quả của 4 phép tính đặt tính cột dọc (có nhớ) dưới đây:',
        verticalItems: [
          { id: 'v1', top: 45, bottom: 38, op: '+', answer: 83 },
          { id: 'v2', top: 19, bottom: 67, op: '+', answer: 86 },
          { id: 'v3', top: 93, bottom: 46, op: '-', answer: 47 },
          { id: 'v4', top: 70, bottom: 34, op: '-', answer: 36 },
        ],
        explanation:
          '45 + 38 = 83 (5 + 8 = 13 viết 3 nhớ 1; 4 + 3 + 1 = 8).\n19 + 67 = 86 (9 + 7 = 16 viết 6 nhớ 1; 1 + 6 + 1 = 8).\n93 − 46 = 47 (13 − 6 = 7 viết 7 nhớ 1; 9 − 5 = 4).\n70 − 34 = 36 (10 − 4 = 6 viết 6 nhớ 1; 7 − 4 = 3).',
      },
      {
        id: 'm3-q6',
        numberLabel: 'Câu 6',
        topicNumber: 6,
        topicTag: 'Đơn vị đo khối lượng (kg), dung tích (l)',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát chiếc cân thăng bằng và thực hiện các phép tính sau:',
        visual: {
          kind: 'balance-scale',
          leftLabel: 'Giỏ cam',
          rightWeights: [5, 5, 2],
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Giỏ cam trên cân nặng ',
            after: ' kg.',
            acceptedAnswers: ['12'],
            displayAnswer: '12',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) 46 l + 27 l = ',
            after: ' l.',
            acceptedAnswers: ['73'],
            displayAnswer: '73',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) 62 kg − 25 kg = ',
            after: ' kg.',
            acceptedAnswers: ['37'],
            displayAnswer: '37',
            placeholder: '...',
          },
        ],
        explanation:
          'a) Giỏ cam cân bằng với 3 quả cân 5 kg, 5 kg và 2 kg nên nặng 5 + 5 + 2 = 12 (kg).\nb) 46 + 27 = 73 (l).\nc) 62 − 25 = 37 (kg).',
      },
      {
        id: 'm3-q7',
        numberLabel: 'Câu 7',
        topicNumber: 7,
        topicTag: 'Hình học · Điểm, Đoạn thẳng, Ba điểm thẳng hàng & Đường gấp khúc',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát hai hình vẽ dưới đây và điền số thích hợp:',
        visual: {
          kind: 'geometry-panel',
          variant: 'exam3-collinear-polyline',
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Trên hình bên trái (ba điểm A, B, C thẳng hàng) có tất cả ',
            after: ' đoạn thẳng.',
            acceptedAnswers: ['3'],
            displayAnswer: '3',
            placeholder: '...',
          },
          {
            id: 'b',
            before: 'b) Độ dài đường gấp khúc PQRS ở hình bên phải là ',
            after: ' cm.',
            acceptedAnswers: ['50'],
            displayAnswer: '50',
            placeholder: '...',
          },
        ],
        explanation:
          'a) Từ 3 điểm A, B, C thẳng hàng có 3 đoạn thẳng: AB, BC và AC.\nb) Độ dài đường gấp khúc PQRS = 15 + 16 + 19 = 50 (cm).',
      },
      {
        id: 'm3-q8',
        numberLabel: 'Câu 8',
        topicNumber: 7,
        topicTag: 'Hình học · Thực hành vẽ đoạn thẳng',
        points: 0.5,
        type: 'ruler-draw',
        prompt:
          'Chạm chọn 2 vạch số trên thước đo cm dưới đây để vẽ đoạn thẳng PQ có độ dài đúng 6 cm:',
        rulerSpec: {
          segmentName: 'PQ',
          targetCm: 6,
          maxCm: 14,
          paperTip:
            'Khi vẽ ra vở ô li: Đặt thước thẳng, đánh dấu điểm P tại vạch 0 cm, điểm Q tại vạch 6 cm rồi kẻ đoạn thẳng nối P với Q và ghi 6 cm.',
        },
        explanation:
          'Đoạn thẳng PQ dài 6 cm khi hai đầu mút cách nhau đúng 6 cm trên thước (ví dụ từ vạch 0 cm đến vạch 6 cm).',
      },
      {
        id: 'm3-q9',
        numberLabel: 'Câu 9',
        topicNumber: 8,
        topicTag: 'Thời gian · Đồng hồ, Giờ chiều & Tờ lịch tháng',
        points: 1,
        type: 'fill-blanks',
        prompt: 'Quan sát đồng hồ và tờ lịch tháng 10 rồi trả lời các câu hỏi sau:',
        visual: {
          kind: 'clock-calendar',
          clockHour: 7,
          clockMinute: 30,
          calendarMonth: 10,
          calendarDays: 31,
          calendarStartWeekday: 3, // Thứ Năm
          highlightDay: 20,
        },
        blanks: [
          {
            id: 'a',
            before: 'a) Đồng hồ bên trái chỉ: ',
            after: '',
            acceptedAnswers: ['7 giờ 30 phút'],
            displayAnswer: '7 giờ 30 phút',
            options: ['7 giờ 30 phút', '6 giờ 35 phút', '8 giờ 30 phút', '7 giờ 15 phút'],
          },
          {
            id: 'b',
            before: 'b) 2 giờ chiều còn gọi là ',
            after: ' giờ.',
            acceptedAnswers: ['14'],
            displayAnswer: '14',
            placeholder: '...',
          },
          {
            id: 'c',
            before: 'c) Ngày 20 tháng 10 (Ngày Phụ nữ Việt Nam) là: ',
            after: '',
            acceptedAnswers: ['Thứ Ba'],
            displayAnswer: 'Thứ Ba',
            options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'],
          },
        ],
        explanation:
          'a) Kim ngắn giữa số 7 và số 8, kim dài chỉ số 6 → 7 giờ 30 phút.\nb) 2 giờ chiều = 12 + 2 = 14 giờ.\nc) Dóng từ số 20 trên tờ lịch tháng 10 lên cột thứ thấy là Thứ Ba.',
      },
      {
        id: 'm3-q10',
        numberLabel: 'Câu 10',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Thêm, bớt',
        points: 1,
        type: 'word-problem',
        prompt:
          'Bến xe có 54 chiếc ô tô. Có 19 chiếc ô tô rời bến đi chở khách. Hỏi ở bến xe còn lại bao nhiêu chiếc ô tô?',
        wordProblem: {
          branchLabel: 'Bài toán về thêm, bớt một số đơn vị',
          answerNumber: '35',
          unit: 'chiếc',
          solutionSteps: [
            'Bài giải:',
            'Ở bến xe còn lại số chiếc ô tô là:',
            '54 − 19 = 35 (chiếc)',
            'Đáp số: 35 chiếc ô tô.',
          ],
        },
        explanation: 'Có 19 chiếc rời bến đi nên ta làm phép trừ: 54 − 19 = 35 (chiếc).',
      },
      {
        id: 'm3-q11',
        numberLabel: 'Câu 11',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Nhiều hơn, ít hơn',
        points: 1,
        type: 'word-problem',
        prompt:
          'Đàn gà nhà bà ngoại có 29 con gà mái. Số gà trống ít hơn số gà mái 12 con. Hỏi nhà bà ngoại có bao nhiêu con gà trống?',
        wordProblem: {
          branchLabel: 'Bài toán về nhiều hơn, ít hơn một số đơn vị',
          answerNumber: '17',
          unit: 'con',
          solutionSteps: [
            'Bài giải:',
            'Nhà bà ngoại có số con gà trống là:',
            '29 − 12 = 17 (con)',
            'Đáp số: 17 con gà trống.',
          ],
        },
        explanation: 'Số gà trống ít hơn số gà mái 12 con nên ta thực hiện phép trừ: 29 − 12 = 17 (con).',
      },
      {
        id: 'm3-q12',
        numberLabel: 'Câu 12',
        topicNumber: 9,
        topicTag: 'Giải toán có lời văn · Dung tích (l)',
        points: 1,
        type: 'word-problem',
        prompt:
          'Can thứ nhất đựng 28 l dầu. Can thứ hai đựng nhiều hơn can thứ nhất 16 l dầu. Hỏi can thứ hai đựng bao nhiêu lít dầu?',
        wordProblem: {
          branchLabel: 'Bài toán liên quan đến khối lượng và dung tích',
          answerNumber: '44',
          unit: 'l',
          solutionSteps: [
            'Bài giải:',
            'Can thứ hai đựng số lít dầu là:',
            '28 + 16 = 44 (l)',
            'Đáp số: 44 l dầu.',
          ],
        },
        explanation: 'Can thứ hai đựng nhiều hơn can thứ nhất 16 l nên ta làm phép cộng: 28 + 16 = 44 (l).',
      },
    ],
  },
];

export const HK1_REVIEW_SYLLABUS = {
  vietnamese: [
    'Đọc thành tiếng: Đọc lưu loát, ngắt nghỉ đúng dấu câu',
    'Luyện từ và câu: Từ chỉ sự vật, hoạt động; câu kiểu, dấu câu',
    'Nghe – viết: Viết đúng chính tả',
    'Viết đoạn văn: Tả, kể theo yêu cầu (3–5 câu)',
    'Cấu trúc bài kiểm tra: Đọc (10đ) + Viết (10đ)',
  ],
  math: [
    'Số liền trước, số liền sau',
    'Các thành phần của phép cộng, phép trừ',
    'Dạng toán hơn, kém nhau bao nhiêu',
    'Phép cộng, phép trừ (qua 10) trong phạm vi 20',
    'Phép cộng, phép trừ (có nhớ) trong phạm vi 100',
    'Đơn vị đo khối lượng (ki-lô-gam), dung tích (lít)',
    'Hình học: điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng, đường gấp khúc, hình tứ giác & vẽ đoạn thẳng',
    'Thời gian: ngày – giờ, giờ – phút, ngày – tháng; xem đồng hồ và xem lịch',
    'Giải toán có lời văn: thêm/bớt, nhiều hơn/ít hơn, khối lượng & dung tích',
  ],
};
