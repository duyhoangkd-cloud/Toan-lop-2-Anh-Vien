export type SubjectId = 'math' | 'vietnamese' | 'english' | 'science' | 'advanced';

export interface SubjectUnitPreview {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  symbol: string;
}

export interface SubjectConfig {
  id: SubjectId;
  name: string;
  fullTitle: string;
  tagline: string;
  badgeText?: string;
  hasRealContent: boolean;
  /** Soft vibrant gradient + tactile 3D bottom border classes */
  gradientClass: string;
  borderBottomClass: string;
  tabActiveClass: string;
  accentTextClass: string;
  softBgClass: string;
  softBorderClass: string;
  term1Units: SubjectUnitPreview[];
  term2Units: SubjectUnitPreview[];
}

export const SUBJECT_LIST: SubjectConfig[] = [
  {
    id: 'math',
    name: 'Toán',
    fullTitle: 'Toán Lớp 2 · Kết nối tri thức',
    tagline: '30 lâu đài HK1–HK2 & Ôn tập · Đề thi HK1',
    hasRealContent: true,
    gradientClass: 'from-[#F59E0B] via-[#F97316] to-[#EA580C]',
    borderBottomClass: 'border-b-[5px] border-[#C2410C]',
    tabActiveClass: 'bg-[#F97316] text-white shadow-[0_4px_12px_rgba(249,115,22,0.28)]',
    accentTextClass: 'text-[#C2410C]',
    softBgClass: 'bg-[#FFF7ED]',
    softBorderClass: 'border-[#FED7AA]',
    term1Units: [],
    term2Units: [],
  },
  {
    id: 'vietnamese',
    name: 'Tiếng Việt',
    fullTitle: 'Tiếng Việt Lớp 2 · Kết nối tri thức',
    tagline: 'Học kì 1–2 · 5 bộ Ôn tập HK1 · 4 Đề thi thử HK1 · Ghi âm',
    hasRealContent: true,
    gradientClass: 'from-[#F472B6] via-[#EC4899] to-[#DB2777]',
    borderBottomClass: 'border-b-[5px] border-[#9D174D]',
    tabActiveClass: 'bg-[#EC4899] text-white shadow-[0_4px_12px_rgba(236,72,153,0.28)]',
    accentTextClass: 'text-[#BE185D]',
    softBgClass: 'bg-[#FDF2F8]',
    softBorderClass: 'border-[#FBCFE8]',
    term1Units: [
      {
        id: 'vn-1-1',
        order: 1,
        title: 'Em lớn lên từng ngày',
        subtitle: 'Tập đọc, viết hoa tên riêng & mở rộng vốn từ về trẻ em',
        symbol: 'Aa',
      },
      {
        id: 'vn-1-2',
        order: 2,
        title: 'Đi học vui sao',
        subtitle: 'Chính tả nghe – viết, từ chỉ sự vật và dấu chấm câu',
        symbol: '✎',
      },
      {
        id: 'vn-1-3',
        order: 3,
        title: 'Mái ấm gia đình',
        subtitle: 'Từ chỉ hoạt động, câu giới thiệu & kể chuyện ngắn',
        symbol: '♥',
      },
    ],
    term2Units: [
      {
        id: 'vn-2-1',
        order: 1,
        title: 'Vẻ đẹp quanh em',
        subtitle: 'Từ chỉ đặc điểm, tả cảnh thiên nhiên bốn mùa',
        symbol: '❀',
      },
      {
        id: 'vn-2-2',
        order: 2,
        title: 'Hành tinh xanh của em',
        subtitle: 'Luyện đọc hiểu, phân biệt chính tả s/x, ch/tr & đặt câu hỏi',
        symbol: '✦',
      },
    ],
  },
  {
    id: 'english',
    name: 'Tiếng Anh',
    fullTitle: 'Tiếng Anh Lớp 2 · Global Success',
    tagline: '16 Unit HK1–HK2 · Fun time & Review · Phát âm & Ghi âm',
    hasRealContent: true,
    gradientClass: 'from-[#A78BFA] via-[#8B5CF6] to-[#7C3AED]',
    borderBottomClass: 'border-b-[5px] border-[#5B21B6]',
    tabActiveClass: 'bg-[#7C3AED] text-white shadow-[0_4px_12px_rgba(124,58,237,0.28)]',
    accentTextClass: 'text-[#6D28D9]',
    softBgClass: 'bg-[#F5F3FF]',
    softBorderClass: 'border-[#DDD6FE]',
    term1Units: [
      {
        id: 'en-1-1',
        order: 1,
        title: 'At my birthday party & In the backyard',
        subtitle: 'Phát âm chữ cái, đồ vật quen thuộc và màu sắc cơ bản',
        symbol: 'AB',
      },
      {
        id: 'en-1-2',
        order: 2,
        title: 'At the seaside & In the countryside',
        subtitle: 'Từ vựng thiên nhiên, con vật và mẫu câu "I can see..."',
        symbol: '♪',
      },
      {
        id: 'en-1-3',
        order: 3,
        title: 'In the classroom & On the farm',
        subtitle: 'Đồ dùng học tập, số đếm và hỏi đáp ngắn cùng Melody',
        symbol: '★',
      },
    ],
    term2Units: [
      {
        id: 'en-2-1',
        order: 1,
        title: 'In the kitchen & At the zoo',
        subtitle: 'Đồ ăn yêu thích, động vật sở thú và mẫu câu "What is he doing?"',
        symbol: '☀',
      },
      {
        id: 'en-2-2',
        order: 2,
        title: 'In the clothes shop & At the campsite',
        subtitle: 'Trang phục hằng ngày, hoạt động ngoài trời & ôn tập cuối năm',
        symbol: '✈',
      },
    ],
  },
  {
    id: 'science',
    name: 'Tự nhiên & Xã hội',
    fullTitle: 'Tự nhiên & Xã hội Lớp 2 · Kết nối tri thức',
    tagline: '31 bài · 6 chủ đề HK1–HK2 & Ôn tập · Hình minh hoạ & Ghi âm',
    hasRealContent: true,
    gradientClass: 'from-[#34D399] via-[#10B981] to-[#059669]',
    borderBottomClass: 'border-b-[5px] border-[#047857]',
    tabActiveClass: 'bg-[#059669] text-white shadow-[0_4px_12px_rgba(5,150,105,0.28)]',
    accentTextClass: 'text-[#047857]',
    softBgClass: 'bg-[#ECFDF5]',
    softBorderClass: 'border-[#A7F3D0]',
    term1Units: [
      {
        id: 'sc-1-1',
        order: 1,
        title: 'Gia đình & Giữ gìn nhà ở sạch sẽ',
        subtitle: 'Các thế hệ trong gia đình, nghề nghiệp và phòng tránh ngộ độc',
        symbol: '⌂',
      },
      {
        id: 'sc-1-2',
        order: 2,
        title: 'Trường học & Cộng đồng địa phương',
        subtitle: 'An toàn khi đi học, biển báo giao thông và mua bán hàng hóa',
        symbol: '⚑',
      },
    ],
    term2Units: [
      {
        id: 'sc-2-1',
        order: 1,
        title: 'Thực vật, động vật & Môi trường sống',
        subtitle: 'Nơi sống của cây cối, động vật và cách bảo vệ thiên nhiên',
        symbol: '✿',
      },
      {
        id: 'sc-2-2',
        order: 2,
        title: 'Cơ thể người & Trái Đất – Bầu trời',
        subtitle: 'Cơ quan vận động, hô hấp, các mùa trong năm và phòng tránh thiên tai',
        symbol: '☼',
      },
    ],
  },
  {
    id: 'advanced',
    name: 'Nâng cao',
    fullTitle: 'Thử Thách Nâng Cao Lớp 2',
    tagline: 'Toán tư duy · Đố vui logic thông minh',
    badgeText: 'Thử thách ⭐',
    hasRealContent: false,
    gradientClass: 'from-[#38BDF8] via-[#2563EB] to-[#1D4ED8]',
    borderBottomClass: 'border-b-[5px] border-[#1E3A8A]',
    tabActiveClass: 'bg-[#2563EB] text-white shadow-[0_4px_12px_rgba(37,99,235,0.28)]',
    accentTextClass: 'text-[#1D4ED8]',
    softBgClass: 'bg-[#EFF6FF]',
    softBorderClass: 'border-[#BFDBFE]',
    term1Units: [
      {
        id: 'adv-1-1',
        order: 1,
        title: 'Quy luật dãy số & Điền số bí ẩn',
        subtitle: 'Tìm quy luật tăng giảm, bảng số ma thuật và bài toán tìm X nâng cao',
        symbol: '?',
      },
      {
        id: 'adv-1-2',
        order: 2,
        title: 'Tư duy hình học & Đếm hình thông minh',
        subtitle: 'Đếm hình ghép nhiều tầng, cắt ghép hình và câu đố que diêm',
        symbol: '◇',
      },
    ],
    term2Units: [
      {
        id: 'adv-2-1',
        order: 1,
        title: 'Bài toán lời văn ngược & Suy luận logic',
        subtitle: 'Bài toán trồng cây, tính tuổi, suy luận lịch và giờ nâng cao',
        symbol: '★',
      },
      {
        id: 'adv-2-2',
        order: 2,
        title: 'Đấu trường Olympic Toán 2 cùng Melody',
        subtitle: 'Bộ đề thử thách tổng hợp rèn tốc độ và tư duy sáng tạo',
        symbol: '♛',
      },
    ],
  },
];

export function getSubjectById(id: SubjectId): SubjectConfig {
  return SUBJECT_LIST.find((s) => s.id === id) ?? SUBJECT_LIST[0];
}
