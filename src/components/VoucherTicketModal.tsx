import React from 'react';
import { CheckCircle2, Crown, Leaf, Rocket, Sparkles, Star, X } from 'lucide-react';
import { RedeemedVoucher } from '../types';
import { REWARD_THEME_META } from '../data/rewards';
import { PinkRibbonBow } from './PinkRibbonBow';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface VoucherTicketModalProps {
  ticket: RedeemedVoucher | null;
  onClose: () => void;
  onMarkFulfilled: (ticketId: string) => void;
}

function formatDateVN(iso: string): string {
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export const VoucherTicketModal: React.FC<VoucherTicketModalProps> = ({
  ticket,
  onClose,
  onMarkFulfilled,
}) => {
  const { profile, childName, titledChildName, themeConfig, t } = usePersonalization();
  if (!ticket) return null;

  const theme = profile.theme;
  const roomMeta = REWARD_THEME_META[theme];
  const HeaderIcon = theme === 'boy' ? Rocket : theme === 'forest' ? Leaf : Crown;

  const modalBg =
    theme === 'boy'
      ? 'from-[#F0F9FF] via-[#FFFFFF] to-[#FEF3C7]/70'
      : theme === 'forest'
      ? 'from-[#F0FDF4] via-[#FFFFFF] to-[#FEF3C7]/70'
      : 'from-[#FFF9FB] via-[#FFFDF9] to-[#FFF3C4]/80';

  const pendingStampClass =
    theme === 'boy'
      ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1]'
      : theme === 'forest'
      ? 'border-[#059669] bg-[#DCFCE7] text-[#047857]'
      : 'border-[#E11D74] bg-[#FFF0F5] text-[#BE185D]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B27]/55 backdrop-blur-xs animate-pop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voucher-ticket-title"
    >
      <div
        className={`relative w-full max-w-lg bg-gradient-to-br ${modalBg} border-2 border-[#F59E0B] rounded-[30px] p-5 sm:p-7 shadow-[0_24px_60px_rgba(43,27,39,0.3)] space-y-5`}
      >
        <PinkRibbonBow className="w-12 h-10 absolute -top-4 -right-2.5" />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onClose();
          }}
          aria-label="Đóng tấm phiếu"
          className={`absolute top-4 left-4 w-9 h-9 rounded-xl bg-white/90 border ${themeConfig.softBorder} text-[#5E4357] hover:text-[#2B1B27] flex items-center justify-center transition-colors`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ticket Header */}
        <div className="text-center space-y-1 pt-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
            <HeaderIcon className="w-4 h-4 text-[#D97706]" />
            {roomMeta.voucherHeaderLabel}
          </div>
          <h2
            id="voucher-ticket-title"
            className="font-display text-2xl sm:text-[26px] font-extrabold text-[#2B1B27] leading-snug pt-1"
          >
            {t(ticket.title)}
          </h2>
        </div>

        {/* Perforated Ticket Body */}
        <div
          className={`relative bg-white/95 border-2 border-dashed ${themeConfig.softBorder} rounded-2xl p-4 sm:p-5 space-y-3 overflow-hidden`}
        >
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="block text-[11px] font-bold text-[#64748B]">
                Dành riêng cho
              </span>
              <span className={`font-extrabold ${themeConfig.accentText}`}>
                {titledChildName}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] font-bold text-[#64748B]">
                Mã phiếu xác nhận
              </span>
              <span className="font-mono font-extrabold text-[#2B1B27] tabular-nums">
                {ticket.ticketCode}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-bold text-[#64748B]">
                Giá trị đổi thưởng
              </span>
              <span className="inline-flex items-center gap-1 font-extrabold text-[#D97706] tabular-nums">
                <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                {ticket.cost} sao vàng
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] font-bold text-[#64748B]">
                Thời gian đổi
              </span>
              <span className="text-xs font-bold text-[#5E4357] tabular-nums">
                {formatDateVN(ticket.redeemedAtISO)}
              </span>
            </div>
          </div>

          {/* Official Circular Confirmation Stamp */}
          <div
            className={`pt-3 border-t ${themeConfig.dividerBorder} flex items-center justify-between gap-3`}
          >
            <div className="text-xs sm:text-sm text-[#5E4357] leading-relaxed">
              {ticket.fulfilled ? (
                <span className="font-bold text-[#047857]">
                  Bố mẹ đã xác nhận trao món quà này cho {titledChildName}
                  {ticket.fulfilledAtISO ? ` lúc ${formatDateVN(ticket.fulfilledAtISO)}` : ''}!
                </span>
              ) : (
                <span>
                  {childName} hãy đưa tấm vé này cho bố mẹ xem để nhận quà thật nhé!
                </span>
              )}
            </div>

            <div
              className={`animate-stamp-press shrink-0 w-24 h-24 rounded-full border-[3px] border-double flex flex-col items-center justify-center text-center p-1.5 select-none ${
                ticket.fulfilled
                  ? 'border-[#059669] bg-[#ECFDF5] text-[#047857]'
                  : pendingStampClass
              }`}
            >
              {ticket.fulfilled ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mb-0.5" />
                  <span className="text-[10px] font-extrabold leading-tight">
                    ĐÃ TRAO QUÀ
                  </span>
                  <span className="text-[9px] font-bold opacity-80">
                    BỐ MẸ DUYỆT
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mb-0.5" />
                  <span className="text-[10px] font-extrabold leading-tight">
                    XÁC NHẬN
                  </span>
                  <span className="text-[9px] font-bold opacity-85">
                    CHỜ TRAO QUÀ
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Parent Action Controls */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          {!ticket.fulfilled ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playVictory();
                onMarkFulfilled(ticket.id);
              }}
              className="flex-1 min-h-[50px] px-5 py-2.5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white font-extrabold text-sm sm:text-base shadow-sm active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              Đã trao quà (Dành cho bố mẹ)
            </button>
          ) : (
            <div className="flex-1 min-h-[50px] px-5 py-2.5 rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] text-[#047857] font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Bố mẹ đã trao quà thành công!
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className={`min-h-[50px] px-5 py-2.5 rounded-2xl bg-white ${themeConfig.primaryBtnHover} border ${themeConfig.softBorder} text-[#5E4357] font-bold text-sm sm:text-base transition-colors`}
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
