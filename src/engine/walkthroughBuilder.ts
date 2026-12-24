import { MathQuestion, PlanetId, WalkthroughSpec } from '../types';

export interface PlanetDemoPreset {
  label: string;
  spec: WalkthroughSpec;
}

/**
 * Animated mini-video walkthrough presets for each Grade 2 Planet's "Khám phá nhanh" flashcards.
 */
export function getPlanetDemoPresets(planetId: PlanetId): PlanetDemoPreset[] {
  switch (planetId) {
    case 'planet-1':
      return [
        {
          label: 'Tia số & Liền trước – Liền sau',
          spec: {
            kind: 'concept-steps',
            title: 'Tìm số liền trước và liền sau trên tia số',
            visual: {
              kind: 'number-line',
              start: 42,
              step: 1,
              count: 6,
              highlightIndex: 3,
              label: 'Quan sát số 45 trên tia số',
            },
            steps: [
              {
                heading: 'Bước 1: Xác định vị trí số 45',
                formula: '42 — 43 — 44 — [45] — 46 — 47',
                narration:
                  'Trên tia số, các số tăng dần từ trái sang phải. Ánh Viên tìm số 45 ở giữa nhé!',
              },
              {
                heading: 'Bước 2: Tìm số liền trước (bớt 1)',
                formula: '45 − 1 = 44 (đứng ngay bên trái)',
                narration:
                  'Số đứng ngay bên trái số 45 là số liền trước: lấy 45 trừ 1 bằng 44.',
              },
              {
                heading: 'Bước 3: Tìm số liền sau (thêm 1)',
                formula: '45 + 1 = 46 (đứng ngay bên phải)',
                narration:
                  'Số đứng ngay bên phải số 45 là số liền sau: lấy 45 cộng 1 bằng 46. Siêu dễ nhớ!',
              },
            ],
          },
        },
        {
          label: 'Hơn, kém nhau bao nhiêu',
          spec: {
            kind: 'more-less',
            mode: 'diff',
            knownLabel: 'Ánh Viên',
            targetLabel: 'Bạn Nam',
            knownValue: 18,
            diffValue: 12,
            result: 6,
            unit: 'nhãn vở',
          },
        },
      ];

    case 'planet-2':
      return [
        {
          label: 'Cộng qua 10 (Tách số)',
          spec: {
            kind: 'make-ten',
            op: '+',
            a: 9,
            b: 5,
            part1: 1,
            part2: 4,
            result: 14,
          },
        },
        {
          label: 'Trừ qua 10 (Tách số)',
          spec: {
            kind: 'make-ten',
            op: '-',
            a: 13,
            b: 5,
            part1: 3,
            part2: 5,
            result: 8,
          },
        },
        {
          label: 'Bài toán Nhiều hơn',
          spec: {
            kind: 'more-less',
            mode: 'more',
            knownLabel: 'Ánh Viên',
            targetLabel: 'Bạn Mai',
            knownValue: 8,
            diffValue: 5,
            result: 13,
            unit: 'thuyền',
          },
        },
      ];

    case 'planet-3':
      return [
        {
          label: 'Đọc cân đĩa (ki-lô-gam)',
          spec: {
            kind: 'concept-steps',
            title: 'Tìm cân nặng trên cân đĩa thăng bằng',
            visual: {
              kind: 'scale',
              leftLabel: 'Quả dưa hấu',
              rightWeights: [2, 1],
              tilt: 'balanced',
            },
            steps: [
              {
                heading: 'Bước 1: Quan sát kim cân',
                formula: 'Hai đĩa cân ngang bằng nhau (thăng bằng)',
                narration:
                  'Hai bên đĩa cân đang ở vị trí thăng bằng, nghĩa là cân nặng hai bên bằng nhau.',
              },
              {
                heading: 'Bước 2: Cộng các quả cân ở đĩa bên phải',
                formula: '2 kg + 1 kg = 3 kg',
                narration:
                  'Đĩa bên phải có quả cân 2 kg và quả cân 1 kg. Tổng là 2 + 1 = 3 kg.',
              },
              {
                heading: 'Bước 3: Chốt kết quả',
                formula: 'Quả dưa hấu nặng 3 kg',
                narration:
                  'Vậy quả dưa hấu nặng 3 kg! Khi tính có đơn vị kg hoặc l, Ánh Viên nhớ viết kèm đơn vị nhé.',
              },
            ],
          },
        },
        {
          label: 'Tính toán với Lít (l)',
          spec: {
            kind: 'vertical-calc',
            op: '+',
            topNum: 15,
            bottomNum: 12,
            result: 27,
          },
        },
      ];

    case 'planet-4':
      return [
        {
          label: 'Cộng có nhớ (phạm vi 100)',
          spec: {
            kind: 'vertical-calc',
            op: '+',
            topNum: 36,
            bottomNum: 17,
            result: 53,
          },
        },
        {
          label: 'Trừ có nhớ (phạm vi 100)',
          spec: {
            kind: 'vertical-calc',
            op: '-',
            topNum: 42,
            bottomNum: 15,
            result: 27,
          },
        },
      ];

    case 'planet-5':
      return [
        {
          label: 'Độ dài đường gấp khúc',
          spec: {
            kind: 'polyline-sum',
            name: 'ABCD',
            labels: ['A', 'B', 'C', 'D'],
            lengths: [4, 5, 3],
            unit: 'cm',
            total: 12,
          },
        },
        {
          label: 'Ba điểm thẳng hàng',
          spec: {
            kind: 'concept-steps',
            title: 'Nhận biết ba điểm thẳng hàng',
            visual: {
              kind: 'geometry2d',
              variant: 'collinear',
              points: ['A', 'B', 'C'],
            },
            steps: [
              {
                heading: 'Bước 1: Đặt mép thước thẳng',
                formula: 'Đặt thước đi qua điểm A và điểm C',
                narration:
                  'Ánh Viên đặt mép thước thẳng nối hai điểm ngoài cùng A và C.',
              },
              {
                heading: 'Bước 2: Kiểm tra điểm ở giữa',
                formula: 'Điểm B cũng nằm ngay trên đường thẳng đó',
                narration:
                  'Ta thấy điểm B cũng nằm đúng trên đường thẳng nối A và C.',
              },
              {
                heading: 'Bước 3: Kết luận',
                formula: 'A, B, C là ba điểm thẳng hàng!',
                narration:
                  'Khi ba điểm cùng nằm trên một đường thẳng, ta gọi đó là ba điểm thẳng hàng.',
              },
            ],
          },
        },
      ];

    case 'planet-6':
      return [
        {
          label: 'Xem đồng hồ (:15, :30)',
          spec: {
            kind: 'concept-steps',
            title: 'Cách xem đồng hồ giờ – phút',
            visual: {
              kind: 'clock',
              hour: 7,
              minute: 15,
              showAngleArc: false,
            },
            steps: [
              {
                heading: 'Bước 1: Đọc kim giờ (kim ngắn màu cam)',
                formula: 'Kim ngắn vừa đi qua số 7 → 7 giờ',
                narration:
                  'Trước tiên Ánh Viên nhìn kim ngắn màu cam: kim vừa qua số 7 một chút là 7 giờ.',
              },
              {
                heading: 'Bước 2: Đọc kim phút (kim dài màu xanh)',
                formula: 'Kim dài chỉ số 3 → 15 phút (số 6 là 30 phút)',
                narration:
                  'Tiếp theo nhìn kim dài màu xanh: chỉ số 12 là đúng giờ, chỉ số 3 là 15 phút, chỉ số 6 là 30 phút!',
              },
              {
                heading: 'Bước 3: Đọc gộp giờ và phút',
                formula: 'Đồng hồ chỉ 7 giờ 15 phút',
                narration:
                  'Ghép lại ta đọc là 7 giờ 15 phút. Nếu là buổi tối thì cộng thêm 12 thành 19 giờ 15 phút nhé!',
              },
            ],
          },
        },
        {
          label: 'Đổi giờ buổi chiều, tối (24 giờ)',
          spec: {
            kind: 'concept-steps',
            title: 'Đổi giờ buổi chiều sang hệ 24 giờ',
            steps: [
              {
                heading: 'Bước 1: Nhớ quy tắc 1 ngày = 24 giờ',
                formula: 'Buổi chiều / tối = Giờ trên đồng hồ + 12',
                narration:
                  'Sau 12 giờ trưa là buổi chiều. Để đổi sang cách gọi 24 giờ, Ánh Viên cộng thêm 12 nhé!',
              },
              {
                heading: 'Bước 2: Thử đổi 3 giờ chiều',
                formula: '3 + 12 = 15 → 15 giờ',
                narration: '3 giờ chiều cộng thêm 12 sẽ ra 15 giờ.',
              },
              {
                heading: 'Bước 3: Thử đổi 8 giờ tối',
                formula: '8 + 12 = 20 → 20 giờ',
                narration: '8 giờ tối cộng thêm 12 sẽ ra 20 giờ. Quá dễ luôn phải không Ánh Viên!',
              },
            ],
          },
        },
      ];

    case 'hk2-1':
      return [
        {
          label: 'Từ phép cộng sang phép nhân',
          spec: {
            kind: 'concept-steps',
            title: 'Chuyển tổng bằng nhau thành phép nhân',
            steps: [
              {
                heading: 'Bước 1: Đếm số lần lặp lại',
                formula: '5 + 5 + 5 = ? (Số 5 được lấy 3 lần)',
                narration:
                  'Khi các số hạng giống hệt nhau, ta đếm xem số 5 xuất hiện mấy lần: có 3 lần!',
              },
              {
                heading: 'Bước 2: Viết thành phép nhân',
                formula: '5 × 3 = 15 (5 và 3 là thừa số, 15 là tích)',
                narration:
                  'Số 5 được lấy 3 lần viết là 5 × 3 = 15. Rất gọn gàng đúng không Ánh Viên!',
              },
              {
                heading: 'Bước 3: Viết phép chia tương ứng',
                formula: '15 : 5 = 3  và  15 : 3 = 5',
                narration:
                  'Từ một phép nhân, Ánh Viên còn suy ra ngay phép chia bằng cách lấy tích chia cho thừa số!',
              },
            ],
          },
        },
      ];

    case 'hk2-2':
      return [
        {
          label: 'Cấu tạo số có 3 chữ số',
          spec: {
            kind: 'concept-steps',
            title: 'Viết số có 3 chữ số thành tổng',
            steps: [
              {
                heading: 'Bước 1: Tách từng hàng',
                formula: 'Số 345 gồm: 3 trăm, 4 chục, 5 đơn vị',
                narration:
                  'Số có 3 chữ số gồm 3 hàng từ trái sang phải: hàng trăm, hàng chục và hàng đơn vị.',
              },
              {
                heading: 'Bước 2: Chuyển sang giá trị mỗi hàng',
                formula: '3 trăm = 300 · 4 chục = 40 · 5 đơn vị = 5',
                narration: 'Ta viết rõ giá trị của từng hàng: 300, 40 và 5.',
              },
              {
                heading: 'Bước 3: Viết thành tổng',
                formula: '345 = 300 + 40 + 5',
                narration:
                  'Gộp lại ta được 345 = 300 + 40 + 5. Ánh Viên nhớ nhé!',
              },
            ],
          },
        },
      ];

    case 'hk2-3':
      return [
        {
          label: 'Đổi đơn vị m → dm → cm',
          spec: {
            kind: 'unit-convert',
            category: 'length',
            ladder: ['m', 'dm', 'cm'],
            fromUnit: 'm',
            toUnit: 'cm',
            fromValue: 3,
            multiplierLabel: '× 100',
            zerosToFly: 2,
            convertedMain: 300,
            finalResult: '300 cm',
          },
        },
        {
          label: 'Cộng có nhớ phạm vi 1 000',
          spec: {
            kind: 'vertical-calc',
            op: '+',
            topNum: 248,
            bottomNum: 135,
            result: 383,
          },
        },
      ];

    case 'hk2-4':
      return [
        {
          label: 'Chắc chắn – Có thể – Không thể',
          spec: {
            kind: 'concept-steps',
            title: 'Phân biệt 3 khả năng xảy ra',
            steps: [
              {
                heading: '1. Chắc chắn',
                formula: 'Hộp chỉ có toàn bóng vàng → Chắc chắn lấy bóng vàng',
                narration:
                  'Khi mọi quả bóng trong hộp đều cùng một màu, việc lấy ra màu đó là Chắc chắn.',
              },
              {
                heading: '2. Không thể',
                formula: 'Hộp không có bóng xanh → Không thể lấy bóng xanh',
                narration:
                  'Nếu trong hộp không hề có bóng xanh thì Không thể nào lấy ra bóng xanh được!',
              },
              {
                heading: '3. Có thể',
                formula: 'Hộp có cả bóng đỏ và xanh → Có thể lấy bóng đỏ',
                narration:
                  'Khi hộp có lẫn nhiều màu, ta nói Có thể lấy được màu đỏ hoặc màu xanh nhé Ánh Viên!',
              },
            ],
          },
        },
      ];
  }
}

/**
 * Resolves an interactive animated walkthrough for ANY question.
 * Uses explicit `question.walkthrough` if present, auto-detects Grade 2 make-ten or
 * vertical addition/subtraction, or builds a clean step-by-step concept walkthrough.
 */
export function resolveQuestionWalkthrough(question: MathQuestion): WalkthroughSpec {
  if (question.walkthrough) {
    return question.walkthrough;
  }

  // Auto-detect simple a + b or a - b expression in prompt
  const calcMatch = question.prompt.match(/(\d+)\s*([+\-−])\s*(\d+)/);
  if (calcMatch) {
    const a = Number(calcMatch[1]);
    const rawOp = calcMatch[2];
    const b = Number(calcMatch[3]);
    const op: '+' | '-' = rawOp === '+' ? '+' : '-';

    // Grade 2 make-ten (qua 10 trong phạm vi 20)
    if (op === '+' && a >= 6 && a <= 9 && b >= 2 && b <= 9 && a + b > 10) {
      const part1 = 10 - a;
      return {
        kind: 'make-ten',
        op: '+',
        a,
        b,
        part1,
        part2: b - part1,
        result: a + b,
      };
    }
    if (op === '-' && a >= 11 && a <= 18 && b >= 2 && b <= 9 && a - b < 10) {
      return {
        kind: 'make-ten',
        op: '-',
        a,
        b,
        part1: a - 10,
        part2: 10 - b,
        result: a - b,
      };
    }

    const res = op === '+' ? a + b : a - b;
    if (a >= 10 && res >= 0 && Number(question.answer) === res) {
      return {
        kind: 'vertical-calc',
        op,
        topNum: a,
        bottomNum: b,
        result: res,
      };
    }
  }

  // Fallback: crisp 3-step visual breakdown using hint + explanation + visual
  const answerDisplay = question.inputUnit
    ? `${question.answer} ${question.inputUnit}`
    : question.answer === 'Đ'
    ? 'Đúng (Đ)'
    : question.answer === 'S'
    ? 'Sai (S)'
    : question.answer;

  return {
    kind: 'concept-steps',
    title: question.topicTag,
    visual: question.visual,
    steps: [
      {
        heading: 'Bước 1: Đọc kỹ đề bài',
        formula: question.compareLeft && question.compareRight
          ? `So sánh:  ${question.compareLeft}   [ ? ]   ${question.compareRight}`
          : question.prompt.replace(/\n/g, ' '),
        narration:
          'Công chúa Ánh Viên cùng Melody đọc thật chậm đề bài và xác định xem đề hỏi gì nhé!',
      },
      {
        heading: 'Bước 2: Áp dụng bí kíp giải nhanh',
        formula: question.hint,
        narration: question.hint,
      },
      {
        heading: 'Bước 3: Chốt đáp án đúng',
        formula: `${question.explanation}  →  Đáp án: ${answerDisplay}`,
        narration: `${question.explanation} Đáp án chính xác là ${answerDisplay}!`,
      },
    ],
  };
}
