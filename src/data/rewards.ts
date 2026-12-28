import {
  ButChiProgress,
  CastleRoomItem,
  DinoStickerItem,
  GachaRarity,
  GachaStickerItem,
  ParentVoucherItem,
  RobotOutfitItem,
  TitleBadgeConfig,
} from '../types';
import { TERM_1_PLANETS } from './curriculum';

export const GACHA_BOX_COST = 5;

export const RARITY_META: Record<
  GachaRarity,
  { label: string; border: string; bg: string; text: string; weight: number }
> = {
  common: {
    label: 'Thường',
    border: 'border-[#F8C6DA]',
    bg: 'bg-[#FFF0F5]',
    text: 'text-[#BE185D]',
    weight: 60,
  },
  rare: {
    label: 'Hiếm',
    border: 'border-[#C4B5FD]',
    bg: 'bg-[#F5F3FF]',
    text: 'text-[#6D28D9]',
    weight: 30,
  },
  'super-rare': {
    label: 'Siêu Hiếm',
    border: 'border-[#F59E0B]',
    bg: 'bg-gradient-to-br from-[#FFF8DC] via-[#FFE4EE] to-[#F3E8FF]',
    text: 'text-[#B45309]',
    weight: 10,
  },
};

export const GACHA_STICKERS: GachaStickerItem[] = [
  // Common (Thường)
  {
    id: 'gc-cake',
    name: 'Bánh Kem Dâu Tây',
    rarity: 'common',
    caption: 'Chiếc bánh kem phết kem hồng phủ quả dâu chín mọng ngọt lịm!',
    artId: 'cake',
    bgTint: '#FFF0F5',
  },
  {
    id: 'gc-lollipop',
    name: 'Kẹo Mút Cầu Vồng',
    rarity: 'common',
    caption: 'Viên kẹo mút xoắn sắc màu dành tặng Công chúa Ánh Viên chăm học!',
    artId: 'lollipop',
    bgTint: '#FEF3C7',
  },
  {
    id: 'gc-teddy',
    name: 'Gấu Bông Nơ Hồng',
    rarity: 'common',
    caption: 'Chú gấu bông mềm mịn thắt nơ dâu luôn ôm Ánh Viên khi làm bài!',
    artId: 'teddy',
    bgTint: '#FFF5F8',
  },
  {
    id: 'gc-macaron',
    name: 'Bánh Macaron Ngọt',
    rarity: 'common',
    caption: 'Bộ đôi bánh macaron hồng pastel tan chảy trong miệng!',
    artId: 'macaron',
    bgTint: '#FCE7F3',
  },
  {
    id: 'gc-cupcake',
    name: 'Cupcake Sao Vàng',
    rarity: 'common',
    caption: 'Chiếc bánh cupcake nhỏ xinh cắm ngôi sao vàng lấp lánh trên đỉnh.',
    artId: 'cupcake',
    bgTint: '#FFFBEB',
  },

  // Rare (Hiếm)
  {
    id: 'gc-pinkcat',
    name: 'Mèo Hồng Đội Nơ',
    rarity: 'rare',
    caption: 'Cô mèo con lông hồng dịu dàng thích cuộn tròn nghe Ánh Viên đọc đề.',
    artId: 'pinkcat',
    bgTint: '#F5F3FF',
  },
  {
    id: 'gc-bunnycloud',
    name: 'Thỏ Mây Kẹo Bông',
    rarity: 'rare',
    caption: 'Chú thỏ trắng bồng bềnh cưỡi đám mây hồng bay khắp bầu trời!',
    artId: 'bunnycloud',
    bgTint: '#EEF2FF',
  },
  {
    id: 'gc-starwand',
    name: 'Đũa Phép Ngôi Sao',
    rarity: 'rare',
    caption: 'Vẫy nhẹ một cái là mọi phép cộng trừ có nhớ đều hóa siêu dễ!',
    artId: 'starwand',
    bgTint: '#FAF5FF',
  },
  {
    id: 'gc-teaset',
    name: 'Ấm Trà Công Chúa',
    rarity: 'rare',
    caption: 'Bộ ấm trà hoa hồng cho bữa tiệc chiều ngọt ngào cùng Melody.',
    artId: 'teaset',
    bgTint: '#FDF2F8',
  },

  // Super Rare (Siêu Hiếm - lấp lánh!)
  {
    id: 'gc-unicorn',
    name: 'Kỳ Lân Cầu Vồng',
    rarity: 'super-rare',
    caption: 'Sticker Siêu Hiếm! Bé Kỳ Lân bờm cầu vồng tỏa ánh kim lấp lánh!',
    artId: 'unicorn',
    bgTint: '#FFFBEB',
  },
  {
    id: 'gc-castle',
    name: 'Lâu Đài Pha Lê Hồng',
    rarity: 'super-rare',
    caption: 'Sticker Siêu Hiếm! Tòa lâu đài kẹo ngọt rực rỡ của Công chúa Ánh Viên!',
    artId: 'castle',
    bgTint: '#FFF0F5',
  },
  {
    id: 'gc-melodycrown',
    name: 'Vương Miện Kim Cương',
    rarity: 'super-rare',
    caption: 'Sticker Siêu Hiếm! Vương miện hoàng gia đính ngọc hồng lấp lánh nhất!',
    artId: 'melodycrown',
    bgTint: '#FEF9C3',
  },
];

/** Weighted random gacha draw with friendly rarity distribution (60% Thường, 30% Hiếm, 10% Siêu Hiếm) */
export function drawRandomGachaSticker(ownedMap: Record<string, number>): GachaStickerItem {
  const roll = Math.random() * 100;
  let targetRarity: GachaRarity = 'common';
  if (roll < 12) {
    targetRarity = 'super-rare';
  } else if (roll < 42) {
    targetRarity = 'rare';
  }

  const pool = GACHA_STICKERS.filter((s) => s.rarity === targetRarity);
  // Slight preference for unowned stickers within the rolled rarity so Ánh Viên feels rewarded!
  const unownedInPool = pool.filter((s) => !ownedMap[s.id]);
  const pickFrom = unownedInPool.length > 0 && Math.random() < 0.72 ? unownedInPool : pool;
  return pickFrom[Math.floor(Math.random() * pickFrom.length)];
}

export const CASTLE_ROOM_ITEMS: CastleRoomItem[] = [
  {
    id: 'room-rug',
    name: 'Thảm Trái Tim Bông Xốp',
    category: 'Trang trí',
    description: 'Chiếc thảm hồng hình trái tim êm ái trải ngay dưới chân Công chúa Melody.',
    cost: 6,
    accentColor: '#FF85B3',
  },
  {
    id: 'room-starlamp',
    name: 'Đèn Ngôi Sao Lấp Lánh',
    category: 'Trang trí',
    description: 'Chùm đèn ngôi sao vàng tỏa ánh sáng ấm áp từ trần lâu đài.',
    cost: 8,
    accentColor: '#F59E0B',
  },
  {
    id: 'room-sofa',
    name: 'Ghế Sofa Hồng Công Chúa',
    category: 'Nội thất',
    description: 'Chiếc ghế sofa nhung hồng có gối ôm nơ xinh cho Melody nghỉ ngơi.',
    cost: 10,
    accentColor: '#EC4899',
  },
  {
    id: 'room-teatable',
    name: 'Bàn Trà Bánh Ngọt',
    category: 'Nội thất',
    description: 'Bàn trà trắng tinh đặt sẵn ấm trà dâu và đĩa bánh kem thơm lừng.',
    cost: 10,
    accentColor: '#F472B6',
  },
  {
    id: 'room-rainbow',
    name: 'Cầu Vồng Cửa Sổ Mây',
    category: 'Trang trí',
    description: 'Dải cầu vồng pastel rực rỡ bắc ngang khung cửa sổ mây hồng!',
    cost: 12,
    accentColor: '#A855F7',
  },
  {
    id: 'room-petcat',
    name: 'Thú Cưng Mèo Con Hồng',
    category: 'Thú cưng',
    description: 'Bé mèo nhỏ đeo chuông vàng thích chơi cuộn len ngay trong phòng!',
    cost: 12,
    accentColor: '#FB7185',
  },
  {
    id: 'room-bookshelf',
    name: 'Kệ Sách Nơ Hồng',
    category: 'Nội thất',
    description: 'Tủ sách xinh xắn xếp đầy sách Toán lớp 2 và truyện cổ tích.',
    cost: 14,
    accentColor: '#D946EF',
  },
  {
    id: 'room-petunicorn',
    name: 'Thú Cưng Kỳ Lân Nhỏ',
    category: 'Thú cưng',
    description: 'Chú kỳ lân mini bờm cầu vồng đến làm bạn thân cùng Melody!',
    cost: 18,
    accentColor: '#8B5CF6',
  },
];

export const PARENT_VOUCHERS: ParentVoucherItem[] = [
  {
    id: 'voucher-cartoon',
    title: 'Xem thêm 15 phút hoạt hình',
    subtitle: 'Thưởng ngay 15 phút xem bộ phim hoạt hình Công chúa Ánh Viên yêu thích nhất!',
    cost: 15,
    iconKind: 'tv',
    accentFrom: '#FFE4EE',
    accentTo: '#FFF5F8',
  },
  {
    id: 'voucher-icecream',
    title: '1 cây kem / ly sữa chua dâu',
    subtitle: 'Một cây kem mát lạnh hoặc ly sữa chua dâu ngọt ngào do Ánh Viên tự chọn vị!',
    cost: 25,
    iconKind: 'icecream',
    accentFrom: '#FFF3C4',
    accentTo: '#FFFBEB',
  },
  {
    id: 'voucher-bookstore',
    title: 'Đi nhà sách hoặc chọn 1 món đồ nhỏ',
    subtitle: 'Cùng bố mẹ ghé nhà sách chọn truyện tranh, sticker hoặc 1 món đồ xinh xắn!',
    cost: 40,
    iconKind: 'book',
    accentFrom: '#F3E8FF',
    accentTo: '#FAF5FF',
  },
  {
    id: 'voucher-weekend',
    title: '1 buổi đi chơi cuối tuần theo ý Ánh Viên',
    subtitle: 'Phiếu Đặc Quyền VIP: Công chúa Ánh Viên tự chọn địa điểm đi chơi cuối tuần cùng cả nhà!',
    cost: 60,
    iconKind: 'park',
    accentFrom: '#FFE0EC',
    accentTo: '#FFF3C4',
  },
];

export const TITLE_BADGES: TitleBadgeConfig[] = [
  {
    id: 'title-bunny',
    name: 'Thỏ Hồng Chăm Chỉ',
    requirementText: 'Học ít nhất 1 ngày hoặc hoàn thành 5 câu Toán',
    accentColor: '#EC4899',
    bgTint: '#FFF0F5',
  },
  {
    id: 'title-princess',
    name: 'Công Chúa Tính Nhẩm',
    requirementText: 'Trả lời đúng 15 câu Toán hoặc đạt chuỗi 4 câu đúng liên tiếp',
    accentColor: '#8B5CF6',
    bgTint: '#F5F3FF',
  },
  {
    id: 'title-queen',
    name: 'Nữ Hoàng Kẹo Ngọt',
    requirementText: 'Tích lũy 30 sao vàng hoặc hoàn thành 3 Lâu đài Học kì 1',
    accentColor: '#D97706',
    bgTint: '#FFF8DC',
  },
];

export function evaluateTitleBadges(progress: ButChiProgress): Record<
  TitleBadgeConfig['id'],
  { unlocked: boolean; progressLabel: string; percent: number }
> {
  const completedCastles = TERM_1_PLANETS.filter(
    (p) => (progress.planetStats[p.id]?.stars ?? 0) >= 1
  ).length;

  const bunnyUnlocked = progress.studyStreak >= 1 || progress.totalAnswered >= 5;
  const bunnyPct = bunnyUnlocked
    ? 100
    : Math.min(95, Math.round((progress.totalAnswered / 5) * 100));

  const princessUnlocked = progress.totalCorrect >= 15 || progress.bestCombo >= 4;
  const princessPct = princessUnlocked
    ? 100
    : Math.min(95, Math.round((progress.totalCorrect / 15) * 100));

  const queenUnlocked = progress.totalStars >= 30 || completedCastles >= 3;
  const queenPct = queenUnlocked
    ? 100
    : Math.min(
        95,
        Math.round(
          Math.max(progress.totalStars / 30, completedCastles / 3) * 100
        )
      );

  return {
    'title-bunny': {
      unlocked: bunnyUnlocked,
      progressLabel: bunnyUnlocked
        ? 'Đã mở khóa'
        : `${progress.totalAnswered}/5 câu`,
      percent: bunnyPct,
    },
    'title-princess': {
      unlocked: princessUnlocked,
      progressLabel: princessUnlocked
        ? 'Đã mở khóa'
        : `${progress.totalCorrect}/15 câu đúng`,
      percent: princessPct,
    },
    'title-queen': {
      unlocked: queenUnlocked,
      progressLabel: queenUnlocked
        ? 'Đã mở khóa'
        : `${progress.totalStars}/30 sao · ${completedCastles}/3 lâu đài`,
      percent: queenPct,
    },
  };
}

// Legacy outfits & stickers preserved cleanly for backwards compatibility
export const ROBOT_OUTFITS: RobotOutfitItem[] = [
  {
    id: 'classic',
    name: 'Mũ Nơ Hồng Cổ Điển',
    description: 'Chiếc mũ thỏ tai dài màu hồng dâu kèm nơ trắng xinh xắn đặc trưng của Melody!',
    cost: 0,
    accentColor: '#FF85B3',
  },
  {
    id: 'dino-hood',
    name: 'Mũ Dâu Tây Ngọt Ngào',
    description: 'Mũ tai thỏ đính quả dâu tây chín mọng và bông hoa kem cực đáng yêu!',
    cost: 5,
    accentColor: '#F43F8E',
  },
  {
    id: 'star-cape',
    name: 'Áo Choàng Công Chúa Hồng',
    description: 'Áo choàng hồng pastel cài nơ vàng lấp lánh tung bay khắp Vương Quốc Kẹo Ngọt.',
    cost: 7,
    accentColor: '#EC4899',
  },
  {
    id: 'explorer-hat',
    name: 'Mũ Hoa Oải Hương',
    description: 'Chiếc mũ tím lavender dịu dàng cài vòng hoa cúc nhỏ cho buổi dạo chơi cùng Ánh Viên.',
    cost: 9,
    accentColor: '#A855F7',
  },
  {
    id: 'royal-crown',
    name: 'Vương Miện Công Chúa Vàng',
    description: 'Vương miện vàng đính ngọc hồng lấp lánh dành riêng cho Công chúa chăm chỉ!',
    cost: 12,
    accentColor: '#F59E0B',
  },
  {
    id: 'galaxy-wizard',
    name: 'Tiên Nữ Cầu Vồng Kẹo Ngọt',
    description: 'Mũ tiên nữ kèm đũa phép trái tim biến mọi bài toán khó thành phép màu dễ hiểu.',
    cost: 15,
    accentColor: '#8B5CF6',
  },
];

export const DINO_STICKERS: DinoStickerItem[] = [
  {
    id: 'stk-trex-star',
    name: 'Nơ Hồng Lấp Lánh',
    caption: 'Chiếc nơ hồng xinh xắn dành cho Công chúa giải toán thật cừ!',
    cost: 3,
    artType: 'trex-star',
    bgTint: '#FFE4EE',
  },
  {
    id: 'stk-stego-rocket',
    name: 'Bánh Kem Dâu Tây',
    caption: 'Ngọt ngào như chuỗi trả lời đúng liên tiếp của Ánh Viên!',
    cost: 3,
    artType: 'stego-rocket',
    bgTint: '#FFF0F6',
  },
  {
    id: 'stk-trike-math',
    name: 'Sổ Tay Bí Kíp Melody',
    caption: 'Bậc thầy thuộc lòng thẻ lật Mẹo nhanh Toán lớp 2.',
    cost: 4,
    artType: 'trike-math',
    bgTint: '#F3E8FF',
  },
  {
    id: 'stk-brachi-moon',
    name: 'Mây Hồng Trăng Sao',
    caption: 'Nhẹ nhàng vươn tới những con số thật lớn cùng Melody!',
    cost: 4,
    artType: 'brachi-moon',
    bgTint: '#FFF3C4',
  },
  {
    id: 'stk-ptero-rainbow',
    name: 'Cầu Vồng Kẹo Bông',
    caption: 'Tính nhẩm qua 10 nhanh và ngọt ngào như mây cầu vồng.',
    cost: 5,
    artType: 'ptero-rainbow',
    bgTint: '#FEFCE8',
  },
  {
    id: 'stk-anky-crown',
    name: 'Vương Miện Ngọc Hồng',
    caption: 'Không một bài đo ki-lô-gam hay lít nào làm khó được Ánh Viên!',
    cost: 6,
    artType: 'anky-crown',
    bgTint: '#FFF3C4',
  },
  {
    id: 'stk-cosmic-egg',
    name: 'Kẹo Mút Trái Tim',
    caption: 'Viên kẹo trái tim hiếm lấp lánh của Vương Quốc Kẹo Ngọt.',
    cost: 7,
    artType: 'cosmic-egg',
    bgTint: '#FFE4EE',
  },
  {
    id: 'stk-butchi-rocket',
    name: 'Lâu Đài Ánh Viên',
    caption: 'Huy hiệu Công chúa độc quyền của Công chúa Ánh Viên!',
    cost: 8,
    artType: 'butchi-rocket',
    bgTint: '#F3E8FF',
  },
];

export function getStickerById(id: string | null): DinoStickerItem | undefined {
  if (!id) return undefined;
  return DINO_STICKERS.find((s) => s.id === id);
}

export function getOutfitById(id: string): RobotOutfitItem {
  return ROBOT_OUTFITS.find((o) => o.id === id) ?? ROBOT_OUTFITS[0];
}

/* =========================================================================
 * THEME-SYNCED REWARD LABELS, 8 ROOM ITEMS & 3 TITLE BADGES (GIRL / BOY / FOREST)
 * Keeps identical localStorage item IDs & badge IDs so progress never resets!
 * ========================================================================= */
export type RewardThemeId = 'girl' | 'boy' | 'forest';

export interface RewardThemeMeta {
  roomTabTitle: string;
  roomTabShort: string;
  roomShopTitle: string;
  roomBadgePrefix: string;
  roomHeaderHint: string;
  titleSectionHeading: string;
  voucherHeaderLabel: string;
}

export const REWARD_THEME_META: Record<RewardThemeId, RewardThemeMeta> = {
  girl: {
    roomTabTitle: 'Trang Trí Lâu Đài',
    roomTabShort: 'Phòng Lâu Đài',
    roomShopTitle: 'Cửa Hàng Nội Thất & Thú Cưng Lâu Đài',
    roomBadgePrefix: 'Phòng của Công chúa Melody',
    roomHeaderHint: 'trang trí phòng Công chúa Melody',
    titleSectionHeading: '3 Huy hiệu Danh hiệu Vương Quốc Kẹo Ngọt',
    voucherHeaderLabel: 'PHIẾU ĐẶC QUYỀN HOÀNG GIA · VƯƠNG QUỐC KẸO NGỌT',
  },
  boy: {
    roomTabTitle: 'Trang Trí Trạm Vũ Trụ',
    roomTabShort: 'Trạm Vũ Trụ',
    roomShopTitle: 'Cửa Hàng Thiết Bị & Robot Trạm Vũ Trụ',
    roomBadgePrefix: 'Trạm Vũ Trụ Siêu Nhân',
    roomHeaderHint: 'trang trí Trạm Vũ Trụ',
    titleSectionHeading: '3 Huy hiệu Danh hiệu Dải Ngân Hà',
    voucherHeaderLabel: 'PHIẾU ĐẶC QUYỀN CHỈ HUY · TRẠM VŨ TRỤ SIÊU NHÂN',
  },
  forest: {
    roomTabTitle: 'Trang Trí Nhà Cây Xanh',
    roomTabShort: 'Nhà Cây Xanh',
    roomShopTitle: 'Cửa Hàng Nội Thất & Thú Cưng Rừng Xanh',
    roomBadgePrefix: 'Nhà Cây Rừng Xanh',
    roomHeaderHint: 'trang trí Nhà Cây Rừng Xanh',
    titleSectionHeading: '3 Huy hiệu Danh hiệu Khu Rừng Tri Thức',
    voucherHeaderLabel: 'PHIẾU ĐẶC QUYỀN THÁM HIỂM · KHU RỪNG TRI THỨC',
  },
};

const BOY_ROOM_ITEMS: CastleRoomItem[] = [
  {
    id: 'room-rug',
    name: 'Thảm Bản Đồ Ngân Hà',
    category: 'Trang trí',
    description: 'Thảm tròn xanh vũ trụ in dải ngân hà trải ngay giữa khoang Trạm Vũ Trụ.',
    cost: 6,
    accentColor: '#0EA5E9',
  },
  {
    id: 'room-starlamp',
    name: 'Đèn Hành Tinh Phát Sáng',
    category: 'Trang trí',
    description: 'Chùm đèn Sao Thổ và tinh vân treo trần tỏa ánh sáng cực ngầu cho khoang lái.',
    cost: 8,
    accentColor: '#F59E0B',
  },
  {
    id: 'room-sofa',
    name: 'Ghế Chỉ Huy Phi Hành Gia',
    category: 'Nội thất',
    description: 'Chiếc ghế chỉ huy xanh dương – bạc êm ái dành riêng cho Siêu nhân nhí!',
    cost: 10,
    accentColor: '#0284C7',
  },
  {
    id: 'room-teatable',
    name: 'Bàn Radar & Mô Hình Tên Lửa',
    category: 'Nội thất',
    description: 'Bàn điều khiển màn hình xanh ngọc kèm mô hình tên lửa sẵn sàng cất cánh.',
    cost: 10,
    accentColor: '#14B8A6',
  },
  {
    id: 'room-rainbow',
    name: 'Hành Tinh Sao Thổ & Sao Băng',
    category: 'Trang trí',
    description: 'Hành tinh Sao Thổ rực rỡ cùng mưa sao băng bay ngang cửa sổ tròn vũ trụ!',
    cost: 12,
    accentColor: '#38BDF8',
  },
  {
    id: 'room-petcat',
    name: 'Robot Trợ Lý Mini',
    category: 'Bạn đồng hành',
    description: 'Chú robot nhỏ mắt sáng xanh ngọc thích cổ vũ bé giải toán siêu tốc!',
    cost: 12,
    accentColor: '#06B6D4',
  },
  {
    id: 'room-bookshelf',
    name: 'Kính Thiên Văn & Tủ Sách',
    category: 'Nội thất',
    description: 'Tủ sách khoa học vũ trụ kèm kính thiên văn ngắm các vì sao xa xôi.',
    cost: 14,
    accentColor: '#2563EB',
  },
  {
    id: 'room-petunicorn',
    name: 'Tên Lửa Siêu Tốc Mini',
    category: 'Thiết bị VIP',
    description: 'Chiếc tên lửa siêu thanh cực chất sẵn sàng cùng bé chinh phục Dải Ngân Hà!',
    cost: 18,
    accentColor: '#0284C7',
  },
];

const FOREST_ROOM_ITEMS: CastleRoomItem[] = [
  {
    id: 'room-rug',
    name: 'Thảm Cỏ Hoa Nắng',
    category: 'Trang trí',
    description: 'Chiếc thảm xanh lá êm ái điểm hoa cúc trắng trải ngay giữa Nhà Cây.',
    cost: 6,
    accentColor: '#10B981',
  },
  {
    id: 'room-starlamp',
    name: 'Đèn Lồng Đom Đóm',
    category: 'Trang trí',
    description: 'Chùm đèn lồng vàng ấm áp như ánh đom đóm lung linh trên trần nhà cây.',
    cost: 8,
    accentColor: '#F59E0B',
  },
  {
    id: 'room-sofa',
    name: 'Ghế Gỗ Mềm Rừng Xanh',
    category: 'Nội thất',
    description: 'Ghế sofa xanh lá bọc đệm lá mềm kèm gối nắng ấm áp để nghỉ ngơi.',
    cost: 10,
    accentColor: '#059669',
  },
  {
    id: 'room-teatable',
    name: 'Bàn Gỗ Mật Ong & Trái Cây',
    category: 'Nội thất',
    description: 'Bàn gỗ sồi mộc mạc bày sẵn hũ mật ong vàng và giỏ táo chín mọng.',
    cost: 10,
    accentColor: '#D97706',
  },
  {
    id: 'room-rainbow',
    name: 'Cầu Vồng Sau Mưa Rừng',
    category: 'Trang trí',
    description: 'Dải cầu vồng tươi sáng bắc ngang vòm cây xanh mướt ngoài khung cửa sổ!',
    cost: 12,
    accentColor: '#10B981',
  },
  {
    id: 'room-petcat',
    name: 'Bạn Sóc Nâu Nhỏ',
    category: 'Thú cưng',
    description: 'Chú sóc đuôi xù lanh lợi ôm hạt dẻ luôn cổ vũ bé học thật vui!',
    cost: 12,
    accentColor: '#EA580C',
  },
  {
    id: 'room-bookshelf',
    name: 'Kệ Sách Lá Xanh',
    category: 'Nội thất',
    description: 'Kệ gỗ tự nhiên xếp đầy sách khám phá thiên nhiên và Toán lớp 2.',
    cost: 14,
    accentColor: '#047857',
  },
  {
    id: 'room-petunicorn',
    name: 'Bạn Hươu Sao Nhỏ',
    category: 'Thú cưng',
    description: 'Chú hươu sao hiền lành đốm trắng đến làm bạn thân trong Nhà Cây Xanh!',
    cost: 18,
    accentColor: '#16A34A',
  },
];

export function getThemedRoomItems(theme: RewardThemeId): CastleRoomItem[] {
  if (theme === 'boy') return BOY_ROOM_ITEMS;
  if (theme === 'forest') return FOREST_ROOM_ITEMS;
  return CASTLE_ROOM_ITEMS;
}

const BOY_TITLE_BADGES: TitleBadgeConfig[] = [
  {
    id: 'title-bunny',
    name: 'Phi Hành Gia Chăm Chỉ',
    requirementText: 'Học ít nhất 1 ngày hoặc hoàn thành 5 câu Toán',
    accentColor: '#0284C7',
    bgTint: '#E0F2FE',
  },
  {
    id: 'title-princess',
    name: 'Siêu Nhân Tính Nhẩm',
    requirementText: 'Trả lời đúng 15 câu Toán hoặc đạt chuỗi 4 câu đúng liên tiếp',
    accentColor: '#0D9488',
    bgTint: '#CCFBF1',
  },
  {
    id: 'title-queen',
    name: 'Chỉ Huy Vũ Trụ',
    requirementText: 'Tích lũy 30 sao vàng hoặc hoàn thành 3 Lâu đài Học kì 1',
    accentColor: '#D97706',
    bgTint: '#FEF3C7',
  },
];

const FOREST_TITLE_BADGES: TitleBadgeConfig[] = [
  {
    id: 'title-bunny',
    name: 'Sóc Nhỏ Chăm Chỉ',
    requirementText: 'Học ít nhất 1 ngày hoặc hoàn thành 5 câu Toán',
    accentColor: '#059669',
    bgTint: '#DCFCE7',
  },
  {
    id: 'title-princess',
    name: 'Thám Hiểm Tính Nhẩm',
    requirementText: 'Trả lời đúng 15 câu Toán hoặc đạt chuỗi 4 câu đúng liên tiếp',
    accentColor: '#0D9488',
    bgTint: '#CCFBF1',
  },
  {
    id: 'title-queen',
    name: 'Thủ Lĩnh Rừng Xanh',
    requirementText: 'Tích lũy 30 sao vàng hoặc hoàn thành 3 Lâu đài Học kì 1',
    accentColor: '#D97706',
    bgTint: '#FEF3C7',
  },
];

export function getThemedTitleBadges(theme: RewardThemeId): TitleBadgeConfig[] {
  if (theme === 'boy') return BOY_TITLE_BADGES;
  if (theme === 'forest') return FOREST_TITLE_BADGES;
  return TITLE_BADGES;
}
