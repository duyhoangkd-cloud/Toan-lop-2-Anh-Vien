import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Gift,
  Home,
  IceCream,
  Rocket,
  Sparkles,
  Star,
  Sun,
  Ticket,
  Trees,
  Tv,
} from 'lucide-react';
import {
  ButChiProgress,
  CastleRoomItemId,
  GachaRarity,
  GachaStickerItem,
  ParentVoucherItem,
  RedeemedVoucher,
  TitleBadgeId,
} from '../types';
import {
  GACHA_BOX_COST,
  GACHA_STICKERS,
  getThemedRoomItems,
  PARENT_VOUCHERS,
  RARITY_META,
  REWARD_THEME_META,
} from '../data/rewards';
import { FireworksOverlay } from './FireworksOverlay';
import { GachaStickerArt, SurpriseGiftBoxArt } from './GachaStickerArt';
import { MelodyRoomCanvas, RoomItemThumb } from './MelodyRoomCanvas';
import { PinkRibbonBow } from './PinkRibbonBow';
import { RobotMascot } from './RobotMascot';
import { StreakTitlesBar } from './StreakTitlesBar';
import { VoucherTicketModal } from './VoucherTicketModal';
import { soundEngine } from '../utils/sound';
import { AppThemeId, usePersonalization } from '../context/PersonalizationContext';

type RewardTab = 'gacha' | 'castle' | 'vouchers';

interface DinoCollectionViewProps {
  progress: ButChiProgress;
  onOpenGachaBox: () => {
    drawn: GachaStickerItem;
    isDuplicate: boolean;
    luckyRefund: number;
  } | null;
  onBuyRoomItem: (itemId: CastleRoomItemId, cost: number) => boolean;
  onToggleRoomItem: (itemId: CastleRoomItemId) => void;
  onRedeemVoucher: (voucher: ParentVoucherItem) => RedeemedVoucher | null;
  onMarkVoucherFulfilled: (ticketId: string) => void;
  onEquipTitle: (titleId: TitleBadgeId | null) => void;
}

const VoucherIcon: React.FC<{
  kind: ParentVoucherItem['iconKind'];
  theme: AppThemeId;
}> = ({ kind, theme }) => {
  const primaryColor =
    theme === 'boy'
      ? 'text-[#0284C7]'
      : theme === 'forest'
      ? 'text-[#059669]'
      : 'text-[#E11D74]';
  const secondaryColor =
    theme === 'boy'
      ? 'text-[#0D9488]'
      : theme === 'forest'
      ? 'text-[#16A34A]'
      : 'text-[#EC4899]';

  switch (kind) {
    case 'tv':
      return <Tv className={`w-7 h-7 ${primaryColor}`} />;
    case 'icecream':
      return <IceCream className="w-7 h-7 text-[#D97706]" />;
    case 'book':
      return <BookOpen className={`w-7 h-7 ${theme === 'boy' ? 'text-[#2563EB]' : theme === 'forest' ? 'text-[#0D9488]' : 'text-[#7E22CE]'}`} />;
    case 'park':
      return <Sun className={`w-7 h-7 ${secondaryColor}`} />;
  }
};

function getVoucherGradient(voucher: ParentVoucherItem, theme: AppThemeId): string {
  if (theme === 'boy') {
    const map: Record<string, [string, string]> = {
      'voucher-cartoon': ['#E0F2FE', '#F0F9FF'],
      'voucher-icecream': ['#FEF3C7', '#FFFBEB'],
      'voucher-bookstore': ['#CCFBF1', '#F0FDFA'],
      'voucher-weekend': ['#DBEAFE', '#FEF3C7'],
    };
    const [from, to] = map[voucher.id] ?? ['#E0F2FE', '#F0F9FF'];
    return `linear-gradient(135deg, ${from} 0%, #FFFFFF 55%, ${to} 100%)`;
  }
  if (theme === 'forest') {
    const map: Record<string, [string, string]> = {
      'voucher-cartoon': ['#DCFCE7', '#F0FDF4'],
      'voucher-icecream': ['#FEF3C7', '#FFFBEB'],
      'voucher-bookstore': ['#CCFBF1', '#F0FDFA'],
      'voucher-weekend': ['#D1FAE5', '#FEF3C7'],
    };
    const [from, to] = map[voucher.id] ?? ['#DCFCE7', '#F0FDF4'];
    return `linear-gradient(135deg, ${from} 0%, #FFFFFF 55%, ${to} 100%)`;
  }
  return `linear-gradient(135deg, ${voucher.accentFrom} 0%, #FFFFFF 55%, ${voucher.accentTo} 100%)`;
}

export const DinoCollectionView: React.FC<DinoCollectionViewProps> = ({
  progress,
  onOpenGachaBox,
  onBuyRoomItem,
  onToggleRoomItem,
  onRedeemVoucher,
  onMarkVoucherFulfilled,
  onEquipTitle,
}) => {
  const { profile, childName, titledChildName, themeConfig, t } = usePersonalization();
  const theme = profile.theme;
  const roomMeta = REWARD_THEME_META[theme];
  const roomItems = getThemedRoomItems(theme);

  const [subTab, setSubTab] = useState<RewardTab>('gacha');
  const [rarityFilter, setRarityFilter] = useState<'all' | GachaRarity>('all');
  const [isOpeningBox, setIsOpeningBox] = useState(false);
  const [lastDrawn, setLastDrawn] = useState<{
    sticker: GachaStickerItem;
    isDuplicate: boolean;
    luckyRefund: number;
  } | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [burstMode, setBurstMode] = useState<'mini' | 'full'>('mini');
  const [activeTicketId, setActiveTicketId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 3400);
  };

  const triggerFireworks = (mode: 'mini' | 'full' = 'mini') => {
    setBurstMode(mode);
    setBurstKey((k) => k + 1);
  };

  const uniqueCollectedCount = GACHA_STICKERS.filter(
    (s) => (progress.gachaStickers[s.id] ?? 0) > 0
  ).length;

  const filteredGachaStickers =
    rarityFilter === 'all'
      ? GACHA_STICKERS
      : GACHA_STICKERS.filter((s) => s.rarity === rarityFilter);

  const activeTicket =
    activeTicketId
      ? progress.redeemedVouchers.find((tk) => tk.id === activeTicketId) ?? null
      : null;

  const handlePressOpenGacha = () => {
    if (isOpeningBox || progress.goldStars < GACHA_BOX_COST) return;
    soundEngine.playClick();
    setIsOpeningBox(true);
    setLastDrawn(null);

    openTimerRef.current = window.setTimeout(() => {
      const result = onOpenGachaBox();
      setIsOpeningBox(false);
      if (result) {
        setLastDrawn({
          sticker: result.drawn,
          isDuplicate: result.isDuplicate,
          luckyRefund: result.luckyRefund,
        });
        const isSuper = result.drawn.rarity === 'super-rare';
        triggerFireworks(isSuper ? 'full' : 'mini');
        if (isSuper) {
          soundEngine.playVictory();
        } else {
          soundEngine.playCombo();
        }
      }
    }, 880);
  };

  const handleBuyItem = (itemId: CastleRoomItemId, name: string, cost: number) => {
    const ok = onBuyRoomItem(itemId, cost);
    if (ok) {
      soundEngine.playVictory();
      triggerFireworks('mini');
      showToast(`Tuyệt vời! "${name}" đã được bày ngay vào ${roomMeta.roomBadgePrefix}!`);
    }
  };

  const handleRedeem = (voucher: ParentVoucherItem) => {
    const ticket = onRedeemVoucher(voucher);
    if (ticket) {
      soundEngine.playVictory();
      triggerFireworks('full');
      setActiveTicketId(ticket.id);
    }
  };

  const RoomTabIcon = theme === 'boy' ? Rocket : theme === 'forest' ? Trees : Home;

  const primaryActionBtn =
    theme === 'boy'
      ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-[0_6px_16px_rgba(2,132,199,0.32)]'
      : theme === 'forest'
      ? 'bg-[#059669] hover:bg-[#047857] text-white shadow-[0_6px_16px_rgba(5,150,105,0.30)]'
      : 'bg-[#FF5C8D] hover:bg-[#EC407A] text-white shadow-[0_6px_16px_rgba(255,92,141,0.34)]';

  const disabledActionBtn =
    theme === 'boy'
      ? 'bg-[#E2E8F0] text-[#64748B] shadow-none cursor-not-allowed'
      : theme === 'forest'
      ? 'bg-[#E2EFE8] text-[#64748B] shadow-none cursor-not-allowed'
      : 'bg-[#F5EBF0] text-[#9E7E94] shadow-none cursor-not-allowed';

  const placedCardClass =
    theme === 'boy'
      ? 'bg-[#F0F9FF] border-[#38BDF8] shadow-xs'
      : theme === 'forest'
      ? 'bg-[#F0FDF4] border-[#34D399] shadow-xs'
      : 'bg-[#FFF5F8] border-[#FF85B3] shadow-xs';

  const stageShadowClass =
    theme === 'boy'
      ? 'shadow-[0_12px_32px_rgba(2,132,199,0.12)]'
      : theme === 'forest'
      ? 'shadow-[0_12px_32px_rgba(5,150,105,0.12)]'
      : 'shadow-[0_12px_32px_rgba(244,114,182,0.14)]';

  const getRarityStyle = (rarity: GachaRarity) => {
    if (rarity === 'common' && theme === 'boy') {
      return {
        ...RARITY_META.common,
        border: 'border-[#7DD3FC]',
        bg: 'bg-[#F0F9FF]',
        text: 'text-[#0369A1]',
      };
    }
    if (rarity === 'common' && theme === 'forest') {
      return {
        ...RARITY_META.common,
        border: 'border-[#86EFAC]',
        bg: 'bg-[#F0FDF4]',
        text: 'text-[#047857]',
      };
    }
    return RARITY_META[rarity];
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Sparkling fireworks for Gacha, Room Decor & Parent Vouchers */}
      {burstKey > 0 && (
        <FireworksOverlay active={true} mode={burstMode} burstKey={burstKey} />
      )}

      {/* Header + Spendable Gold Stars Balance */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className={`text-sm font-bold ${themeConfig.accentText}`}>
            Dùng sao vàng học tập để mở hộp quà bí mật, {roomMeta.roomHeaderHint} & đổi quà thật từ bố mẹ
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27] mt-0.5">
            Kho Quà Kỳ Diệu của {titledChildName}
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 text-base font-extrabold text-[#92400E] bg-[#FFF3C4] border-2 border-[#F5CBA7] px-4 py-2 rounded-2xl tabular-nums self-start sm:self-auto shadow-xs">
          <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
          <span>{progress.goldStars} sao vàng đang có</span>
        </div>
      </div>

      {/* Daily Study Streak & 3 Title Badges */}
      <StreakTitlesBar progress={progress} onEquipTitle={onEquipTitle} />

      {/* 3 Main Interactive Reward Tabs */}
      <div
        className={`grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 bg-white/95 border ${themeConfig.softBorder} rounded-2xl shadow-xs`}
        role="tablist"
        aria-label={`Khu vực phần thưởng của ${childName}`}
      >
        {[
          {
            id: 'gacha' as RewardTab,
            label: `Hộp Quà Bất Ngờ (${uniqueCollectedCount}/${GACHA_STICKERS.length})`,
            shortLabel: 'Hộp Quà Gacha',
            icon: Gift,
          },
          {
            id: 'castle' as RewardTab,
            label: `${roomMeta.roomTabTitle} (${progress.ownedRoomItems.length}/${roomItems.length})`,
            shortLabel: roomMeta.roomTabShort,
            icon: RoomTabIcon,
          },
          {
            id: 'vouchers' as RewardTab,
            label: 'Đổi Quà Thật Từ Bố Mẹ',
            shortLabel: 'Quà Từ Bố Mẹ',
            icon: Ticket,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                soundEngine.playClick();
                setSubTab(tab.id);
              }}
              className={`min-h-[48px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap truncate ${
                active
                  ? themeConfig.tabActiveClass
                  : `text-[#5E4357] hover:text-[#2B1B27] ${themeConfig.primaryBtnHover}`
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">{tab.label}</span>
              <span className="md:hidden truncate">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {toastMsg && (
        <div
          className={`${themeConfig.softBg} border ${themeConfig.softBorder} rounded-2xl px-4 py-3 text-sm font-bold ${themeConfig.accentText} animate-pop`}
        >
          {toastMsg}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 1: HỘP QUÀ BẤT NGỜ (GACHA) + SỔ SƯU TẬP STICKER                   */}
      {/* ===================================================================== */}
      {subTab === 'gacha' && (
        <div className="space-y-6 animate-pop">
          {/* Interactive Gacha Box Stage */}
          <div
            className={`relative bg-white/95 border-2 ${themeConfig.softBorder} rounded-[30px] p-5 sm:p-7 ${stageShadowClass} overflow-hidden`}
          >
            <PinkRibbonBow className="w-11 h-9 absolute -top-3 -right-2" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left / Center Stage: Gift Box or Revealed Sticker */}
              <div className="lg:col-span-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="shrink-0 flex flex-col items-center justify-center min-w-[180px]">
                  {lastDrawn && !isOpeningBox ? (
                    <div className="animate-pop flex flex-col items-center gap-2">
                      <GachaStickerArt sticker={lastDrawn.sticker} collected size="lg" />
                      <span
                        className={`text-xs font-extrabold ${
                          getRarityStyle(lastDrawn.sticker.rarity).text
                        }`}
                      >
                        Độ hiếm: {RARITY_META[lastDrawn.sticker.rarity].label}
                        {lastDrawn.sticker.rarity === 'super-rare' ? ' ✨' : ''}
                      </span>
                    </div>
                  ) : (
                    <SurpriseGiftBoxArt shaking={isOpeningBox} />
                  )}
                </div>

                <div className="flex-1 text-center sm:text-left space-y-3">
                  {isOpeningBox ? (
                    <>
                      <p className={`text-sm font-extrabold ${themeConfig.accentText}`}>
                        Hộp quà đang rung lắc lấp lánh...
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
                        Bí mật gì sắp bung ra cho {childName} đây ta?!
                      </h2>
                      <p className="text-sm text-[#5E4357]">
                        {titledChildName} đếm 3... 2... 1... cùng {themeConfig.companionName} nhé!
                      </p>
                    </>
                  ) : lastDrawn ? (
                    <>
                      <p
                        className={`text-sm font-extrabold ${
                          getRarityStyle(lastDrawn.sticker.rarity).text
                        }`}
                      >
                        {lastDrawn.sticker.rarity === 'super-rare'
                          ? 'QUÁ ĐỈNH! MỞ TRÚNG STICKER SIÊU HIẾM LẤP LÁNH!'
                          : lastDrawn.sticker.rarity === 'rare'
                          ? 'TUYỆT VỜI! BẠN VỪA MỞ TRÚNG STICKER HIẾM!'
                          : `CHÚC MỪNG ${titledChildName.toUpperCase()} MỞ QUÀ THÀNH CÔNG!`}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
                        {lastDrawn.sticker.name}
                      </h2>
                      <p className="text-sm sm:text-[15px] text-[#5E4357] leading-relaxed">
                        {t(lastDrawn.sticker.caption)}
                      </p>
                      {lastDrawn.isDuplicate && (
                        <p className="text-xs sm:text-sm font-bold text-[#B45309]">
                          Sticker đã có trong sổ — {themeConfig.companionName} tặng lại {childName} +{lastDrawn.luckyRefund} sao may mắn nhé!
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <p className={`text-sm font-bold ${themeConfig.accentText}`}>
                        Hộp Quà Bí Mật Gacha · Chỉ {GACHA_BOX_COST} sao / 1 lần mở
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B1B27]">
                        Mở Hộp Quà Rơi Ra Sticker Dễ Thương!
                      </h2>
                      <p className="text-sm sm:text-[15px] text-[#5E4357] leading-relaxed">
                        Mỗi lần mở hộp quà sẽ rung lắc, bung pháo hoa và tặng ngẫu nhiên 1 Sticker thuộc 3 cấp độ: <strong>Thường</strong> · <strong>Hiếm</strong> · <strong>Siêu Hiếm (lấp lánh)</strong>!
                      </p>
                    </>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                    <button
                      type="button"
                      disabled={isOpeningBox || progress.goldStars < GACHA_BOX_COST}
                      onClick={handlePressOpenGacha}
                      className={`min-h-[52px] px-6 py-3 rounded-2xl font-extrabold text-base active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                        isOpeningBox || progress.goldStars < GACHA_BOX_COST
                          ? disabledActionBtn
                          : primaryActionBtn
                      }`}
                    >
                      <Gift className="w-5 h-5" />
                      {isOpeningBox
                        ? 'Đang mở hộp quà...'
                        : progress.goldStars >= GACHA_BOX_COST
                        ? lastDrawn
                          ? `Mở thêm 1 hộp (${GACHA_BOX_COST} sao)`
                          : `Mở Hộp Quà Bí Mật (${GACHA_BOX_COST} sao)`
                        : `Cần thêm ${GACHA_BOX_COST - progress.goldStars} sao để mở`}
                    </button>

                    <span className="text-xs font-bold text-[#64748B] tabular-nums">
                      Đã mở {progress.gachaBoxesOpened} hộp · Sưu tập {uniqueCollectedCount}/{GACHA_STICKERS.length} mẫu
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Side: Companion cheering */}
              <div className="lg:col-span-4 flex justify-center">
                <RobotMascot
                  layout="column"
                  size="lg"
                  mood={lastDrawn ? 'celebrate' : isOpeningBox ? 'thinking' : 'happy'}
                  message={
                    lastDrawn?.sticker.rarity === 'super-rare'
                      ? `Ôi chao ơi! ${titledChildName} may mắn quá, mở trúng Sticker Siêu Hiếm lấp lánh luôn!`
                      : isOpeningBox
                      ? `Hộp quà rung mạnh lắm rồi ${childName} ơi!`
                      : 'Cứ học xong 1 chặng bài là con lại đủ sao mở hộp quà bí mật đó!'
                  }
                  className="max-w-[240px]"
                />
              </div>
            </div>
          </div>

          {/* Sổ Sưu Tập Sticker */}
          <div
            className={`bg-white/95 border ${themeConfig.softBorder} rounded-[28px] p-5 sm:p-6 shadow-xs space-y-5`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#2B1B27]">
                  Sổ Sưu Tập Sticker của {childName}
                </h2>
                <p className="text-xs sm:text-sm text-[#5E4357] tabular-nums">
                  Đã sưu tầm {uniqueCollectedCount}/{GACHA_STICKERS.length} mẫu sticker · Chia 3 độ hiếm Thường, Hiếm, Siêu Hiếm
                </p>
              </div>

              {/* Rarity Filter Controls */}
              <div
                className={`flex items-center gap-1 p-1 ${themeConfig.subtleBg} border ${themeConfig.softBorder} rounded-xl self-start sm:self-auto`}
              >
                {[
                  { id: 'all' as const, label: 'Tất cả' },
                  { id: 'common' as const, label: 'Thường' },
                  { id: 'rare' as const, label: 'Hiếm' },
                  { id: 'super-rare' as const, label: 'Siêu Hiếm' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setRarityFilter(f.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                      rarityFilter === f.id
                        ? themeConfig.tabActiveClass
                        : 'text-[#5E4357] hover:text-[#2B1B27]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {filteredGachaStickers.map((stk) => {
                const count = progress.gachaStickers[stk.id] ?? 0;
                const collected = count > 0;
                const meta = getRarityStyle(stk.rarity);

                return (
                  <article
                    key={stk.id}
                    className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center gap-2.5 transition-all ${
                      collected
                        ? `${meta.bg} ${meta.border}`
                        : `bg-white ${themeConfig.dividerBorder}`
                    }`}
                  >
                    <GachaStickerArt sticker={stk} collected={collected} size="md" />
                    <div className="space-y-0.5">
                      <p className={`text-[11px] font-extrabold ${meta.text} tabular-nums`}>
                        {meta.label}
                        {stk.rarity === 'super-rare' ? ' ✨' : ''}
                        {collected && count > 1 ? ` · ×${count}` : ''}
                      </p>
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#2B1B27] leading-snug">
                        {collected ? stk.name : 'Sticker bí ẩn'}
                      </h3>
                      <p className="text-xs text-[#5E4357] leading-relaxed line-clamp-2">
                        {collected ? t(stk.caption) : 'Mở Hộp Quà Bất Ngờ để khám phá mẫu này nhé!'}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: TRANG TRÍ PHÒNG (LÂU ĐÀI / TRẠM VŨ TRỤ / NHÀ CÂY XANH)         */}
      {/* ===================================================================== */}
      {subTab === 'castle' && (
        <div className="space-y-6 animate-pop">
          {/* Live Interactive Themed Room Scene */}
          <MelodyRoomCanvas
            placedItems={progress.placedRoomItems}
            totalOwned={progress.ownedRoomItems.length}
            totalCatalog={roomItems.length}
          />

          {/* Furniture & Companions Shop */}
          <div className="space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#2B1B27]">
                  {roomMeta.roomShopTitle}
                </h2>
                <p className="text-sm text-[#5E4357]">
                  Mỗi món đồ {childName} mua sẽ tự động hiện lên trong {roomMeta.roomBadgePrefix} phía trên!
                </p>
              </div>
              <span className={`text-xs font-bold ${themeConfig.accentText} tabular-nums`}>
                Đang bày {progress.placedRoomItems.length}/{roomItems.length} món trong phòng
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {roomItems.map((item) => {
                const owned = progress.ownedRoomItems.includes(item.id);
                const placed = progress.placedRoomItems.includes(item.id);
                const canAfford = progress.goldStars >= item.cost;

                return (
                  <article
                    key={item.id}
                    className={`relative rounded-[24px] p-4 sm:p-5 border-2 flex flex-col justify-between gap-4 transition-all ${
                      placed ? placedCardClass : `bg-white/95 ${themeConfig.softBorder}`
                    }`}
                  >
                    {owned && (
                      <PinkRibbonBow className="w-8 h-7 absolute -top-2.5 -right-1.5" />
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <RoomItemThumb itemId={item.id} />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-[11px] font-bold text-[#64748B]">
                            {item.category} ·{' '}
                            <span className="text-[#D97706] tabular-nums">
                              {item.cost} sao
                            </span>
                          </p>
                          <h3 className="text-[15px] font-extrabold text-[#2B1B27] leading-snug">
                            {item.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-xs text-[#5E4357] leading-relaxed">
                        {t(item.description)}
                      </p>
                    </div>

                    {!owned ? (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyItem(item.id, item.name, item.cost)}
                        className={`w-full min-h-[44px] px-3 py-2 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                          canAfford ? primaryActionBtn : disabledActionBtn
                        }`}
                      >
                        <Star className="w-4 h-4 fill-current" />
                        {canAfford
                          ? `Mua & Bày (${item.cost} sao)`
                          : `Thiếu ${item.cost - progress.goldStars} sao`}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onToggleRoomItem(item.id);
                        }}
                        className={`w-full min-h-[44px] px-3 py-2 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                          placed
                            ? `bg-white border ${themeConfig.softBorder} ${themeConfig.accentText} ${themeConfig.primaryBtnHover}`
                            : 'bg-[#FFF3C4] border border-[#F5CBA7] text-[#92400E] hover:bg-[#FDE68A]'
                        }`}
                      >
                        {placed ? (
                          <>
                            <EyeOff className="w-4 h-4" />
                            Đang bày (Chạm để cất)
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" />
                            Bày lại vào phòng
                          </>
                        )}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: ĐỔI QUÀ THẬT TỪ BỐ MẸ (PHIẾU ĐẶC QUYỀN)                        */}
      {/* ===================================================================== */}
      {subTab === 'vouchers' && (
        <div className="space-y-6 animate-pop">
          <div
            className={`bg-white/95 border ${themeConfig.softBorder} rounded-[26px] p-5 flex flex-col sm:flex-row items-center gap-4 shadow-xs`}
          >
            <RobotMascot
              mood="celebrate"
              size="sm"
              message={`${titledChildName} chăm chỉ gom sao thật để đổi Phiếu Đặc Quyền cùng bố mẹ nha! Khi bấm Đổi, tấm vé có dấu xác nhận sẽ hiện ra để bố mẹ xem và bấm Đã trao quà!`}
            />
          </div>

          {/* 4 Eye-Catching Real-World Privilege Vouchers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PARENT_VOUCHERS.map((voucher) => {
              const canAfford = progress.goldStars >= voucher.cost;

              return (
                <article
                  key={voucher.id}
                  className={`relative rounded-[28px] p-5 sm:p-6 border-2 ${themeConfig.softBorder} ${stageShadowClass} flex flex-col justify-between gap-5`}
                  style={{
                    background: getVoucherGradient(voucher, theme),
                  }}
                >
                  <PinkRibbonBow className="w-10 h-8 absolute -top-3 -right-2" />

                  <div
                    className={`border-2 border-dashed ${themeConfig.softBorder} rounded-2xl p-4 bg-white/85 space-y-3`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-14 h-14 rounded-2xl ${themeConfig.subtleBg} border ${themeConfig.softBorder} flex items-center justify-center shrink-0`}
                      >
                        <VoucherIcon kind={voucher.iconKind} theme={theme} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-xs font-extrabold text-[#B45309] inline-flex items-center gap-1 tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                          Phiếu Đặc Quyền · {voucher.cost} sao vàng
                        </p>
                        <h3 className="font-display text-xl font-extrabold text-[#2B1B27] leading-snug">
                          {t(voucher.title)}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-[#5E4357] leading-relaxed">
                      {t(voucher.subtitle)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#5E4357] tabular-nums">
                      {canAfford
                        ? `${titledChildName} đã đủ sao đổi rồi!`
                        : `Còn thiếu ${voucher.cost - progress.goldStars} sao nữa nhé!`}
                    </span>

                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => handleRedeem(voucher)}
                      className={`min-h-[48px] px-5 py-2.5 rounded-xl font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 active:scale-[0.98] ${
                        canAfford ? primaryActionBtn : disabledActionBtn
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      {canAfford ? `Đổi ngay (${voucher.cost} sao)` : `Cần ${voucher.cost} sao`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Redeemed Vouchers Wallet */}
          <div
            className={`bg-white/95 border ${themeConfig.softBorder} rounded-[28px] p-5 sm:p-6 shadow-xs space-y-4`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#2B1B27]">
                  Túi Phiếu Đã Đổi của {childName}
                </h2>
                <p className="text-xs sm:text-sm text-[#5E4357]">
                  Chạm vào bất kỳ tấm phiếu nào để mở lại dấu xác nhận cho bố mẹ bấm "Đã trao quà".
                </p>
              </div>
              <span className={`text-xs font-extrabold ${themeConfig.accentText} tabular-nums`}>
                {progress.redeemedVouchers.length} phiếu
              </span>
            </div>

            {progress.redeemedVouchers.length === 0 ? (
              <div
                className={`rounded-2xl ${themeConfig.subtleBg} border border-dashed ${themeConfig.softBorder} p-6 text-center text-sm text-[#5E4357]`}
              >
                {childName} chưa đổi Phiếu Đặc Quyền nào. Con gom đủ 15 sao trở lên để đổi tấm phiếu đầu tiên với bố mẹ nhé!
              </div>
            ) : (
              <div className={`divide-y ${themeConfig.dividerBorder}`}>
                {progress.redeemedVouchers.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-xs font-bold tabular-nums">
                        <span className="font-mono text-[#5E4357]">{ticket.ticketCode}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D97706]">{ticket.cost} sao</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            ticket.fulfilled ? 'text-[#047857]' : themeConfig.accentText
                          }
                        >
                          {ticket.fulfilled ? 'Bố mẹ đã trao quà' : 'Chờ bố mẹ trao quà'}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#2B1B27]">
                        {t(ticket.title)}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveTicketId(ticket.id);
                      }}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                        ticket.fulfilled
                          ? 'bg-[#ECFDF5] border border-[#6EE7B7] text-[#047857] hover:bg-[#D1FAE5]'
                          : 'bg-[#FFF3C4] border border-[#F5CBA7] text-[#92400E] hover:bg-[#FDE68A]'
                      }`}
                    >
                      {ticket.fulfilled ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Xem dấu xác nhận
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" />
                          Mở phiếu cho bố mẹ
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Official Parent Confirmation Ticket Popup Modal */}
      <VoucherTicketModal
        ticket={activeTicket}
        onClose={() => setActiveTicketId(null)}
        onMarkFulfilled={onMarkVoucherFulfilled}
      />
    </div>
  );
};
