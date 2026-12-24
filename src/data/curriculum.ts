import { DinoReward, PlanetConfig } from '../types';

/** User-uploaded Princess Melody main character artwork */
export const HERO_BANNER_IMAGE = '/assets/aistudio/melody_824056eb.png';

export const DINO_COLLECTION: DinoReward[] = [
  {
    id: 'dino-trike',
    name: 'Thỏ Bông Dâu Tây',
    species: 'Bạn Thân Lâu Đài 1',
    title: 'Thủ lĩnh Tia Số & Thành Phần Phép Tính',
    fact: 'Đôi tai dài nơ dâu của bạn Thỏ giúp Công chúa Ánh Viên nhớ nhanh số liền trước, số liền sau và số hạng – tổng, số bị trừ – hiệu!',
    unlockRequirement: 'Hoàn thành Lâu đài 1: Ôn tập & Tia số',
    planetId: 'planet-1',
    accentColor: '#FF85B3',
  },
  {
    id: 'dino-stego',
    name: 'Gấu Mây Kẹo Bông',
    species: 'Bạn Thân Lâu Đài 2',
    title: 'Chuyên gia Tách Số Qua 10',
    fact: 'Những viên kẹo bông mềm xốp xếp gọn thành từng bó 10 ngôi sao giúp Ánh Viên tính nhẩm cộng trừ qua 10 siêu nhanh!',
    unlockRequirement: 'Hoàn thành Lâu đài 2: Phép cộng, trừ qua 10',
    planetId: 'planet-2',
    accentColor: '#F472B6',
  },
  {
    id: 'dino-anky',
    name: 'Mèo Nơ Oải Hương',
    species: 'Bạn Thân Lâu Đài 3',
    title: 'Bậc thầy Ki-lô-gam & Lít',
    fact: 'Chiếc cân kẹo ngọt của bạn Mèo Oải Hương cân chuẩn từng ki-lô-gam (kg) và đong khéo từng bình sữa dâu 1 lít (l)!',
    unlockRequirement: 'Hoàn thành Lâu đài 3: Ki-lô-gam & Lít',
    planetId: 'planet-3',
    accentColor: '#A855F7',
  },
  {
    id: 'dino-brachi',
    name: 'Sóc Bánh Kem Vàng',
    species: 'Bạn Thân Lâu Đài 4',
    title: 'Vua Đặt Tính Có Nhớ Phạm Vi 100',
    fact: 'Bạn Sóc xếp từng tầng bánh kem thẳng hàng chục, thẳng hàng đơn vị giúp Ánh Viên đặt tính có nhớ không bao giờ quên nhớ 1!',
    unlockRequirement: 'Hoàn thành Lâu đài 4: Cộng, trừ có nhớ (phạm vi 100)',
    planetId: 'planet-4',
    accentColor: '#F59E0B',
  },
  {
    id: 'dino-ptero',
    name: 'Cừu Trắng Mây Hồng',
    species: 'Bạn Thân Lâu Đài 5',
    title: 'Kiến trúc sư Đường Gấp Khúc & Tứ Giác',
    fact: 'Bạn Cừu bồng bềnh bước qua các điểm thẳng hàng, đo từng đoạn thẳng và tính độ dài đường gấp khúc cực chuẩn!',
    unlockRequirement: 'Hoàn thành Lâu đài 5: Hình phẳng & Đường gấp khúc',
    planetId: 'planet-5',
    accentColor: '#FB7185',
  },
  {
    id: 'dino-para',
    name: 'Cáo Nhỏ Đồng Hồ',
    species: 'Bạn Thân Lâu Đài 6',
    title: 'Người giữ Đồng Hồ & Tờ Lịch',
    fact: 'Chiếc đồng hồ nơ hồng của bạn Cáo luôn nhắc Công chúa Ánh Viên xem đúng giờ – phút và nhớ số ngày của 12 tháng!',
    unlockRequirement: 'Hoàn thành Lâu đài 6: Ngày – Giờ & Tờ lịch',
    planetId: 'planet-6',
    accentColor: '#8B5CF6',
  },
  {
    id: 'dino-trex',
    name: 'Công Chúa Melody Vương Miện',
    species: 'Biểu Tượng Vương Quốc Kẹo Ngọt',
    title: 'Quán quân Đề Thi Học Kì 1 Toán 2',
    fact: 'Chỉ xuất hiện khi Công chúa Ánh Viên chinh phục Đề Thi Thử Học Kì 1 Toán 2 với từ 7/10 điểm trở lên!',
    unlockRequirement: 'Đạt từ 7/10 điểm trong Đề Thi Thử HK1',
    planetId: 'exam-hk1',
    imageUrl: '/assets/aistudio/melody_824056eb.png',
    accentColor: '#E11D74',
  },
];

export const TERM_1_PLANETS: PlanetConfig[] = [
  {
    id: 'planet-1',
    order: 1,
    term: 1,
    name: 'Lâu đài 1: Ôn Tập & Tia Số',
    shortName: 'Ôn tập & Tia số',
    subtitle: 'Các số đến 100, tia số, số liền trước – liền sau, số hạng – tổng, số bị trừ – số trừ – hiệu',
    skills: [
      'Số có 2 chữ số (chục, đơn vị)',
      'Tia số, liền trước & liền sau',
      'Số hạng – Tổng · Số bị trừ – Hiệu',
      'Hơn, kém nhau bao nhiêu',
    ],
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#BE185D]',
    accentBorder: 'border-[#F9A8D4]',
    planetColor: '#FF85B3',
    ringColor: '#FFE4EE',
    dinoId: 'dino-trike',
    flashcards: [
      {
        id: 'p1-c1',
        frontTitle: 'Số liền trước và số liền sau trên tia số',
        frontPrompt: 'Công chúa Ánh Viên tìm số liền trước và số liền sau của một số bằng cách nào cho nhanh nhất?',
        backTitle: 'Liền trước bớt 1 · Liền sau thêm 1',
        backTip:
          'Trên tia số, số đứng ngay bên trái là số liền trước (bớt đi 1 đơn vị). Số đứng ngay bên phải là số liền sau (thêm 1 đơn vị).',
        example: 'Số 45 có số liền trước là 44 (45 − 1), số liền sau là 46 (45 + 1).',
      },
      {
        id: 'p1-c2',
        frontTitle: 'Tên gọi các thành phần phép cộng, phép trừ',
        frontPrompt: 'Trong phép tính 32 + 15 = 47 và 58 − 24 = 34, mỗi số có tên gọi là gì?',
        backTitle: 'Cộng: Số hạng, Tổng · Trừ: Số bị trừ, Số trừ, Hiệu',
        backTip:
          'Phép cộng có: Số hạng + Số hạng = Tổng. Phép trừ có: Số bị trừ − Số trừ = Hiệu. Lưu ý: 32 + 15 cũng gọi là tổng, 58 − 24 cũng gọi là hiệu!',
        example: 'Tổng của 24 và 35 là 24 + 35 = 59. Hiệu của 68 và 23 là 68 − 23 = 45.',
      },
      {
        id: 'p1-c3',
        frontTitle: 'Bài toán hơn, kém nhau bao nhiêu',
        frontPrompt: 'Muốn biết số lớn hơn số bé (hoặc số bé kém số lớn) bao nhiêu đơn vị, ta làm phép tính gì?',
        backTitle: 'Lấy Số lớn trừ Số bé',
        backTip:
          'Cả hai câu hỏi "hơn bao nhiêu" và "kém bao nhiêu" đều làm phép trừ: lấy số lớn trừ đi số bé.',
        example: 'Ánh Viên có 15 nhãn vở, em có 11 nhãn vở. Ánh Viên có nhiều hơn em: 15 − 11 = 4 (nhãn vở).',
      },
    ],
  },
  {
    id: 'planet-2',
    order: 2,
    term: 1,
    name: 'Lâu đài 2: Phép Cộng, Trừ Qua 10',
    shortName: 'Cộng, trừ qua 10',
    subtitle: 'Bảng cộng (qua 10), bảng trừ (qua 10) trong phạm vi 20, bài toán thêm – bớt, nhiều hơn – ít hơn',
    skills: [
      'Cộng qua 10 bằng tách số',
      'Trừ qua 10 bằng tách số',
      'Bài toán thêm, bớt một số đơn vị',
      'Bài toán nhiều hơn, ít hơn',
    ],
    accentBg: 'bg-[#FFF3C4]',
    accentText: 'text-[#92400E]',
    accentBorder: 'border-[#FCD34D]',
    planetColor: '#F472B6',
    ringColor: '#FCE7F3',
    dinoId: 'dino-stego',
    flashcards: [
      {
        id: 'p2-c1',
        frontTitle: 'Mẹo Cộng (qua 10) trong phạm vi 20',
        frontPrompt: 'Tính 9 + 5 hoặc 8 + 6 bằng cách tách số cho đủ 10 như thế nào?',
        backTitle: 'Tách số sau để gộp thành 10 rồi cộng tiếp',
        backTip:
          'Ta tách số thứ hai để gộp với số thứ nhất cho đủ 10, sau đó lấy 10 cộng với phần còn lại. Nhẩm cực nhanh mà không sợ đếm nhầm!',
        example: '9 + 5: Tách 5 = 1 + 4. Ta có 9 + 1 = 10, rồi 10 + 4 = 14.',
      },
      {
        id: 'p2-c2',
        frontTitle: 'Mẹo Trừ (qua 10) trong phạm vi 20',
        frontPrompt: 'Tính 13 − 5 hoặc 14 − 7 bằng cách tách số như thế nào?',
        backTitle: 'Tách thành 10 + đơn vị, lấy 10 trừ rồi cộng lại',
        backTip:
          'Tách số bị trừ thành 10 và số đơn vị. Lấy 10 trừ đi số trừ, được bao nhiêu cộng thêm phần đơn vị. (Hoặc trừ cho về 10 rồi trừ tiếp!)',
        example: '13 − 5: Tách 13 = 10 + 3. Lấy 10 − 5 = 5, rồi 5 + 3 = 8.',
      },
      {
        id: 'p2-c3',
        frontTitle: 'Phân biệt bài toán Nhiều hơn và Ít hơn',
        frontPrompt: 'Khi đề bài nói "nhiều hơn ... đơn vị" hay "ít hơn ... đơn vị", ta chọn phép tính nào?',
        backTitle: 'Đọc kỹ xem đang tìm số lớn hay số bé!',
        backTip:
          'Nếu vật cần tìm NHIỀU HƠN số đã biết → làm phép CỘNG. Nếu vật cần tìm ÍT HƠN số đã biết → làm phép TRỪ.',
        example: 'Ánh Viên gấp 8 thuyền, bạn gấp nhiều hơn 5 thuyền → Bạn gấp: 8 + 5 = 13 (thuyền).',
      },
    ],
  },
  {
    id: 'planet-3',
    order: 3,
    term: 1,
    name: 'Lâu đài 3: Ki-lô-gam & Lít',
    shortName: 'Ki-lô-gam & Lít',
    subtitle: 'Nặng hơn – nhẹ hơn, đơn vị khối lượng ki-lô-gam (kg), đơn vị dung tích lít (l)',
    skills: [
      'So sánh nặng hơn, nhẹ hơn',
      'Đọc cân đĩa & quả cân (kg)',
      'Đong nước bằng ca, can (l)',
      'Tính & giải toán với kg, l',
    ],
    accentBg: 'bg-[#F3E8FF]',
    accentText: 'text-[#6B21A8]',
    accentBorder: 'border-[#D8B4FE]',
    planetColor: '#C084FC',
    ringColor: '#F3E8FF',
    dinoId: 'dino-anky',
    flashcards: [
      {
        id: 'p3-c1',
        frontTitle: 'Ki-lô-gam (kg) dùng để đo gì?',
        frontPrompt: 'Khi nào ta dùng đơn vị ki-lô-gam và cách đọc cân đĩa ra sao?',
        backTitle: 'Ki-lô-gam (viết tắt là kg) đo khối lượng',
        backTip:
          'Trên cân đĩa: bên nào thấp hơn thì nặng hơn, bên nào cao hơn thì nhẹ hơn. Khi kim cân chỉ đúng vạch giữa (thăng bằng), cân nặng của vật bằng tổng các quả cân bên kia.',
        example: 'Một quả dưa cân thăng bằng với quả cân 2 kg và 1 kg → Quả dưa nặng 2 + 1 = 3 kg.',
      },
      {
        id: 'p3-c2',
        frontTitle: 'Lít (l) dùng để đo gì?',
        frontPrompt: 'Đơn vị lít viết tắt thế nào và khi cộng trừ các số đo có đơn vị cần nhớ gì?',
        backTitle: 'Lít (viết tắt là l) đo lượng chất lỏng (dung tích)',
        backTip:
          'Ta dùng lít (l) để đo lượng nước, sữa, mật ong, nước ép dâu... Khi cộng trừ hai số đo cùng đơn vị kg hoặc l, ta cộng trừ các số rồi viết lại đơn vị ở kết quả.',
        example: '18 l − 9 l = 9 l;   25 kg + 14 kg = 39 kg.',
      },
    ],
  },
  {
    id: 'planet-4',
    order: 4,
    term: 1,
    name: 'Lâu đài 4: Cộng, Trừ Có Nhớ',
    shortName: 'Cộng, trừ có nhớ',
    subtitle: 'Đặt tính rồi tính phép cộng, phép trừ (có nhớ) trong phạm vi 100 & toán lời văn',
    skills: [
      'Cộng có nhớ số có 2 chữ số',
      'Trừ có nhớ số có 2 chữ số',
      'Tính dãy 2 phép tính trái → phải',
      'Giải bài toán phạm vi 100',
    ],
    accentBg: 'bg-[#FFF3C4]',
    accentText: 'text-[#92400E]',
    accentBorder: 'border-[#FDE047]',
    planetColor: '#F59E0B',
    ringColor: '#FFF3C4',
    dinoId: 'dino-brachi',
    flashcards: [
      {
        id: 'p4-c1',
        frontTitle: 'Quy tắc đặt tính Phép cộng (có nhớ) phạm vi 100',
        frontPrompt: 'Khi cộng 36 + 17, Ánh Viên tính theo thứ tự nào để không bị quên nhớ 1?',
        backTitle: 'Cộng từ phải sang trái · Nhớ 1 sang hàng chục',
        backTip:
          'Viết hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục. Cộng hàng đơn vị trước: nếu được từ 10 trở lên thì viết chữ số đơn vị, nhớ 1 thêm vào hàng chục!',
        example: '36 + 17: 6 cộng 7 bằng 13, viết 3 nhớ 1. 3 thêm 1 bằng 4, 4 cộng 1 bằng 5, viết 5 → 53.',
      },
      {
        id: 'p4-c2',
        frontTitle: 'Quy tắc đặt tính Phép trừ (có nhớ) phạm vi 100',
        frontPrompt: 'Khi trừ 42 − 15, thấy 2 không trừ được 5 thì Ánh Viên làm sao?',
        backTitle: 'Lấy 12 trừ 5, viết 7 nhớ 1 · Trừ trả 1 ở hàng chục',
        backTip:
          'Ở hàng đơn vị: 2 không trừ được 5, lấy 12 trừ 5 bằng 7, viết 7, nhớ 1. Sang hàng chục: nhớ trừ bớt 1 đã mượn (4 trừ 1 bằng 3, 3 trừ 1 bằng 2, viết 2).',
        example: '42 − 15 = 27. Với số tròn chục: 50 − 18: lấy 10 − 8 = 2, viết 2 nhớ 1; 5 − 1 = 4, 4 − 1 = 3 → 32.',
      },
      {
        id: 'p4-c3',
        frontTitle: 'Dãy có 2 phép tính cộng và trừ',
        frontPrompt: 'Gặp bài tính như 45 − 18 + 26, ta thực hiện phép tính nào trước?',
        backTitle: 'Tính lần lượt từ trái sang phải',
        backTip:
          'Với biểu thức chỉ có phép cộng và phép trừ, Công chúa Ánh Viên luôn tính lần lượt từ trái sang phải, tính xong bước 1 mới làm tiếp bước 2!',
        example: '45 − 18 + 26 = 27 + 26 = 53.',
      },
    ],
  },
  {
    id: 'planet-5',
    order: 5,
    term: 1,
    name: 'Lâu đài 5: Hình Phẳng & Đường Gấp Khúc',
    shortName: 'Hình phẳng',
    subtitle: 'Điểm, đoạn thẳng, ba điểm thẳng hàng, đường thẳng – đường cong, đường gấp khúc, hình tứ giác',
    skills: [
      'Điểm, đoạn thẳng & thước cm',
      'Đường thẳng, đường cong, thẳng hàng',
      'Tính độ dài đường gấp khúc',
      'Nhận biết & đếm hình tứ giác',
    ],
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#BE185D]',
    accentBorder: 'border-[#FDA4AF]',
    planetColor: '#FB7185',
    ringColor: '#FFE4E6',
    dinoId: 'dino-ptero',
    flashcards: [
      {
        id: 'p5-c1',
        frontTitle: 'Ba điểm thẳng hàng là gì?',
        frontPrompt: 'Làm sao kiểm tra 3 điểm A, B, C có thẳng hàng với nhau hay không?',
        backTitle: 'Cùng nằm trên một đường thẳng',
        backTip:
          'Khi 3 điểm cùng nằm trên một đường thẳng (đặt mép thước thẳng đi qua cả 3 điểm), ta nói đó là ba điểm thẳng hàng.',
        example: 'Ba chậu hoa xếp dọc theo một cạnh thước thẳng tạo thành ba điểm thẳng hàng.',
      },
      {
        id: 'p5-c2',
        frontTitle: 'Tính độ dài đường gấp khúc',
        frontPrompt: 'Muốn tính độ dài đường gấp khúc ABCD gồm 3 đoạn thẳng AB, BC, CD ta làm thế nào?',
        backTitle: 'Cộng độ dài tất cả các đoạn thẳng lại',
        backTip:
          'Độ dài đường gấp khúc bằng TỔNG độ dài các đoạn thẳng của đường gấp khúc đó (nhớ kiểm tra cùng đơn vị đo nhé!).',
        example: 'Đường gấp khúc ABCD có AB = 4 cm, BC = 5 cm, CD = 3 cm → Độ dài: 4 + 5 + 3 = 12 (cm).',
      },
      {
        id: 'p5-c3',
        frontTitle: 'Nhận biết Hình tứ giác',
        frontPrompt: 'Hình như thế nào được gọi là hình tứ giác?',
        backTitle: 'Hình phẳng khép kín có đúng 4 cạnh',
        backTip:
          'Đếm số cạnh thẳng xung quanh hình: có 3 cạnh là hình tam giác, có 4 cạnh là hình tứ giác! Hình vuông và hình chữ nhật cũng là hình tứ giác đó Ánh Viên.',
        example: 'Tấm thảm chữ nhật, mảnh ghép 4 cạnh đều là hình tứ giác.',
      },
    ],
  },
  {
    id: 'planet-6',
    order: 6,
    term: 1,
    name: 'Lâu đài 6: Ngày – Giờ & Tờ Lịch',
    shortName: 'Thời gian & Lịch',
    subtitle: '1 ngày = 24 giờ, xem đồng hồ giờ – phút (15 phút, 30 phút), số ngày trong tháng & xem lịch',
    skills: [
      'Đổi giờ buổi chiều, tối (24 giờ)',
      'Xem đồng hồ: đúng giờ, :15, :30',
      'Số ngày trong mỗi tháng',
      'Xem tờ lịch & tính ngày trong tuần',
    ],
    accentBg: 'bg-[#F3E8FF]',
    accentText: 'text-[#6D28D9]',
    accentBorder: 'border-[#DDD6FE]',
    planetColor: '#A855F7',
    ringColor: '#F3E8FF',
    dinoId: 'dino-para',
    flashcards: [
      {
        id: 'p6-c1',
        frontTitle: 'Một ngày có 24 giờ',
        frontPrompt: '3 giờ chiều hay 7 giờ tối còn được gọi là mấy giờ theo cách đọc 24 giờ?',
        backTitle: 'Giờ buổi chiều/tối/đêm = Giờ đồng hồ + 12',
        backTip:
          'Một ngày có 24 giờ, bắt đầu từ 12 giờ đêm hôm trước đến 12 giờ đêm hôm sau. Từ 1 giờ chiều trở đi, Công chúa Ánh Viên cộng thêm 12 để ra giờ 24h nhé!',
        example: '2 giờ chiều = 14 giờ;  6 giờ tối = 18 giờ;  9 giờ tối = 21 giờ.',
      },
      {
        id: 'p6-c2',
        frontTitle: 'Xem đồng hồ Giờ – Phút (:00, :15, :30)',
        frontPrompt: 'Khi kim phút chỉ vào số 12, số 3 hoặc số 6 thì đọc là bao nhiêu phút?',
        backTitle: 'Số 12: đúng giờ · Số 3: 15 phút · Số 6: 30 phút (rưỡi)',
        backTip:
          '1 giờ = 60 phút. Kim ngắn chỉ giờ, kim dài chỉ phút: chỉ số 12 là giờ đúng, chỉ số 3 là 15 phút, chỉ số 6 là 30 phút (còn đọc là giờ rưỡi).',
        example: 'Kim giờ qua số 7 một chút, kim phút chỉ số 3 → 7 giờ 15 phút (7:15).',
      },
      {
        id: 'p6-c3',
        frontTitle: 'Nhớ số ngày của 12 tháng & xem tờ lịch',
        frontPrompt: 'Những tháng nào có 31 ngày, 30 ngày? Tuần sau cùng thứ thì cộng thêm mấy ngày?',
        backTitle: '31 ngày: 1,3,5,7,8,10,12 · 30 ngày: 4,6,9,11 · 1 tuần = 7 ngày',
        backTip:
          'Tháng 2 có 28 hoặc 29 ngày. Một tuần lễ có 7 ngày nên cùng một thứ ở tuần sau thì cộng thêm 7 ngày, tuần trước thì trừ đi 7 ngày!',
        example: 'Thứ Sáu tuần này là ngày 8 thì Thứ Sáu tuần sau là ngày 8 + 7 = 15.',
      },
    ],
  },
];

export const TERM_2_PLANETS: PlanetConfig[] = [
  {
    id: 'hk2-1',
    order: 7,
    term: 2,
    name: 'Lâu đài 7 · Bảng Nhân & Bảng Chia 2, 5',
    shortName: 'Nhân & Chia 2, 5',
    subtitle: 'Phép nhân (thừa số, tích), phép chia (số bị chia, số chia, thương), bảng nhân & chia 2, 5',
    skills: [
      'Tổng các số hạng bằng nhau → Phép nhân',
      'Thừa số – Tích · Số bị chia – Thương',
      'Bảng nhân 2 & Bảng nhân 5',
      'Bảng chia 2 & Bảng chia 5',
    ],
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#BE185D]',
    accentBorder: 'border-[#F9A8D4]',
    planetColor: '#EC4899',
    ringColor: '#FFE4EE',
    dinoId: 'dino-trike',
    flashcards: [
      {
        id: 'hk2-1-c1',
        frontTitle: 'Phép nhân và Thừa số, Tích',
        frontPrompt: 'Khi cộng nhiều số hạng giống hệt nhau, ta viết gọn thành phép tính gì?',
        backTitle: 'Số giống nhau × số lần xuất hiện = Tích',
        backTip:
          'Trong phép nhân 5 × 3 = 15: 5 và 3 gọi là các THỪA SỐ, 15 (và 5 × 3) gọi là TÍCH.',
        example: '2 + 2 + 2 + 2 = 2 × 4 = 8;   5 + 5 + 5 = 5 × 3 = 15.',
      },
      {
        id: 'hk2-1-c2',
        frontTitle: 'Phép chia và Số bị chia, Số chia, Thương',
        frontPrompt: 'Từ một phép nhân như 2 × 6 = 12, Ánh Viên viết được mấy phép chia?',
        backTitle: 'Viết được 2 phép chia tương ứng!',
        backTip:
          'Trong 12 : 2 = 6: 12 là SỐ BỊ CHIA, 2 là SỐ CHIA, 6 là THƯƠNG. Lấy tích chia cho thừa số này sẽ được thừa số kia.',
        example: 'Từ 5 × 4 = 20 ta có ngay: 20 : 5 = 4 và 20 : 4 = 5.',
      },
    ],
  },
  {
    id: 'hk2-2',
    order: 8,
    term: 2,
    name: 'Lâu đài 8 · Số Đến 1 000 & Khối Trụ, Khối Cầu',
    shortName: 'Số đến 1 000 & Khối',
    subtitle: 'Khối trụ, khối cầu; đơn vị, chục, trăm, nghìn; đọc viết & so sánh số có 3 chữ số',
    skills: [
      'Nhận biết Khối trụ & Khối cầu',
      'Đọc, viết số có 3 chữ số',
      'Viết số thành tổng trăm, chục, đơn vị',
      'So sánh số trong phạm vi 1 000',
    ],
    accentBg: 'bg-[#F3E8FF]',
    accentText: 'text-[#6B21A8]',
    accentBorder: 'border-[#D8B4FE]',
    planetColor: '#A855F7',
    ringColor: '#F3E8FF',
    dinoId: 'dino-brachi',
    flashcards: [
      {
        id: 'hk2-2-c1',
        frontTitle: 'Khối trụ và Khối cầu khác nhau thế nào?',
        frontPrompt: 'Quả bóng bàn và lon nước ngọt mỗi vật có dạng khối hình gì?',
        backTitle: 'Quả bóng là khối cầu · Lon nước là khối trụ',
        backTip:
          'Khối cầu tròn đều mọi phía, lăn được về mọi hướng (quả bóng, viên bi). Khối trụ có 2 mặt đáy hình tròn bằng nhau và mặt xung quanh cong (lon sữa, hộp kẹo tròn).',
        example: 'Quả bóng và viên bi có dạng khối cầu; hộp bánh ống và khúc gỗ tròn có dạng khối trụ.',
      },
      {
        id: 'hk2-2-c2',
        frontTitle: 'Cấu tạo & So sánh số có 3 chữ số',
        frontPrompt: '10 trăm bằng bao nhiêu? So sánh hai số có 3 chữ số bắt đầu từ hàng nào?',
        backTitle: '10 trăm = 1 nghìn (1 000) · So sánh từ hàng trăm trước',
        backTip:
          'Số có 3 chữ số gồm hàng trăm, hàng chục, hàng đơn vị. Khi so sánh 2 số có 3 chữ số, so sánh hàng trăm trước; bằng nhau thì so hàng chục, rồi hàng đơn vị.',
        example: '345 = 300 + 40 + 5. So sánh 428 và 451: cùng 4 trăm, 2 chục < 5 chục nên 428 < 451.',
      },
    ],
  },
  {
    id: 'hk2-3',
    order: 9,
    term: 2,
    name: 'Lâu đài 9 · Cộng Trừ 1 000, Độ Dài & Tiền Việt Nam',
    shortName: 'Cộng trừ 1 000 & m, km',
    subtitle: 'Đề-xi-mét (dm), mét (m), ki-lô-mét (km), tiền Việt Nam và cộng trừ trong phạm vi 1 000',
    skills: [
      'Đổi đơn vị dm, m, cm, km',
      'Tiền Việt Nam (100đ, 200đ, 500đ, 1 000đ)',
      'Cộng, trừ không nhớ phạm vi 1 000',
      'Cộng, trừ có nhớ phạm vi 1 000',
    ],
    accentBg: 'bg-[#FFF3C4]',
    accentText: 'text-[#92400E]',
    accentBorder: 'border-[#FCD34D]',
    planetColor: '#F59E0B',
    ringColor: '#FFF3C4',
    dinoId: 'dino-anky',
    flashcards: [
      {
        id: 'hk2-3-c1',
        frontTitle: 'Bảng đổi đơn vị đo độ dài lớp 2',
        frontPrompt: '1 dm bằng mấy cm? 1 m bằng mấy dm, cm? 1 km bằng mấy m?',
        backTitle: '1 dm = 10 cm · 1 m = 10 dm = 100 cm · 1 km = 1 000 m',
        backTip:
          'Mỗi bậc liền nhau giữa m – dm – cm hơn kém nhau 10 lần (thêm hoặc bớt 1 chữ số 0). Riêng 1 km = 1 000 m (thêm 3 chữ số 0)!',
        example: '3 m = 30 dm = 300 cm;   5 dm = 50 cm;   2 km = 2 000 m.',
      },
      {
        id: 'hk2-3-c2',
        frontTitle: 'Cộng, trừ số có 3 chữ số (có nhớ)',
        frontPrompt: 'Đặt tính cộng, trừ các số trong phạm vi 1 000 cần nhớ điều gì?',
        backTitle: 'Đặt thẳng hàng trăm – chục – đơn vị · Tính từ phải sang trái',
        backTip:
          'Giống hệt cộng trừ phạm vi 100, Công chúa Ánh Viên tính từ hàng đơn vị → hàng chục → hàng trăm và nhớ cộng/trừ số nhớ 1 sang hàng kế bên nhé!',
        example: '248 + 135 = 383 (8+5=13 viết 3 nhớ 1; 4+1+3=8; 2+1=3).',
      },
    ],
  },
  {
    id: 'hk2-4',
    order: 10,
    term: 2,
    name: 'Lâu đài 10 · Biểu Đồ Tranh & Chắc Chắn – Có Thể',
    shortName: 'Biểu đồ & Xác suất',
    subtitle: 'Thu thập, kiểm đếm số liệu, đọc biểu đồ tranh và nhận biết chắc chắn, có thể, không thể',
    skills: [
      'Đọc số liệu biểu đồ tranh',
      'Tìm nhiều nhất, ít nhất & hiệu',
      'Chắc chắn – Có thể – Không thể',
    ],
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#BE185D]',
    accentBorder: 'border-[#F9A8D4]',
    planetColor: '#F43F8E',
    ringColor: '#FFE4EE',
    dinoId: 'dino-para',
    flashcards: [
      {
        id: 'hk2-4-c1',
        frontTitle: 'Cách đọc Biểu đồ tranh',
        frontPrompt: 'Nhìn vào biểu đồ tranh, làm sao tìm loại nhiều nhất, ít nhất và tổng số?',
        backTitle: 'Đếm từng cột, so sánh cột cao nhất và thấp nhất',
        backTip:
          'Cột có số lớn nhất là nhiều nhất, cột có số nhỏ nhất là ít nhất. Muốn biết nhiều hơn bao nhiêu thì lấy số lớn trừ số bé!',
        example: 'Táo: 9 quả, Cam: 6 quả → Táo nhiều hơn cam 9 − 6 = 3 quả.',
      },
      {
        id: 'hk2-4-c2',
        frontTitle: 'Chắc chắn – Có thể – Không thể',
        frontPrompt: 'Phân biệt 3 khả năng khi lấy một quả bóng từ hộp kín như thế nào?',
        backTitle: 'Toàn bộ 1 màu → Chắc chắn · Có 2 màu → Có thể · Không có màu đó → Không thể',
        backTip:
          'Nếu trong hộp chỉ có toàn bóng hồng: lấy được bóng hồng là CHẮC CHẮN, lấy được bóng xanh là KHÔNG THỂ. Nếu có cả hồng và vàng: lấy được bóng hồng là CÓ THỂ.',
        example: 'Hộp có 5 bóng vàng: lấy 1 bóng thì CHẮC CHẮN lấy được bóng vàng.',
      },
    ],
  },
];

export const ALL_PLANETS: PlanetConfig[] = [...TERM_1_PLANETS, ...TERM_2_PLANETS];

export function getPlanetById(id: string): PlanetConfig | undefined {
  return ALL_PLANETS.find((p) => p.id === id);
}

export function getDinoById(id: string): DinoReward | undefined {
  return DINO_COLLECTION.find((d) => d.id === id);
}
