import React, { useState } from 'react';
import { Download, PlusSquare, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { soundEngine } from '../utils/sound';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Already running as an installed standalone PWA -> hide button cleanly
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop native install prompt
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          void install();
        }}
        title="Cài đặt ứng dụng để học Toán offline"
        className="min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFE4EE] hover:bg-[#FFD1E3] border border-[#FF85B3] text-[#BE185D] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Cài ứng dụng</span>
      </button>
    );
  }

  // iPhone / iPad Safari flow (WebKit requires Add to Home Screen via Share menu)
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowIOSGuide(true);
          }}
          title="Hướng dẫn cài lên màn hình chính iPhone để học offline"
          className="min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFE4EE] hover:bg-[#FFD1E3] border border-[#FF85B3] text-[#BE185D] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>Cài iPhone</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B27]/50 backdrop-blur-xs animate-pop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="relative w-full max-w-sm bg-[#FFF9FB] border-2 border-[#F8C8DC] rounded-3xl p-6 shadow-2xl space-y-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowIOSGuide(false);
                }}
                aria-label="Đóng hướng dẫn"
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white border border-[#F8C8DC] text-[#5E4357] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-1 pr-8">
                <p className="text-xs font-extrabold text-[#BE185D]">
                  Học Toán 2 Offline trên iPhone / iPad
                </p>
                <h3
                  id="ios-install-title"
                  className="font-display text-xl font-extrabold text-[#2B1B27]"
                >
                  Thêm Melody vào Màn hình chính
                </h3>
              </div>

              <ol className="space-y-3 text-sm text-[#3B2335]">
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#FFE4EE] text-[#BE185D] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Bấm biểu tượng <Share className="inline w-4 h-4 text-[#E11D74] mx-0.5" />{' '}
                    <strong>Chia sẻ</strong> ở thanh công cụ dưới cùng của Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#FFE4EE] text-[#BE185D] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Cuộn xuống và chọn <PlusSquare className="inline w-4 h-4 text-[#E11D74] mx-0.5" />{' '}
                    <strong>Thêm vào Màn hình chính</strong> (Add to Home Screen).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#FFE4EE] text-[#BE185D] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Bấm <strong>Thêm</strong>. Từ giờ bé Ánh Viên có thể mở học toàn màn hình hoàn toàn <strong>không cần Wi-Fi / 4G</strong>!
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowIOSGuide(false);
                }}
                className="w-full min-h-[46px] rounded-xl bg-[#FF5C8D] hover:bg-[#EC407A] text-white font-extrabold text-sm transition-colors"
              >
                Đã hiểu rồi!
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-4 left-4 z-50 bg-[#FFF3C4] border border-[#F59E0B] text-[#78350F] rounded-xl px-3.5 py-2 text-xs font-extrabold shadow-md inline-flex items-center gap-2"
    >
      <WifiOff className="w-4 h-4 text-[#D97706] shrink-0" />
      <span>Đang học Offline · Dữ liệu của Ánh Viên vẫn được lưu đầy đủ</span>
    </div>
  );
};
