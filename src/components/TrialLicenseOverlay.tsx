import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Unlock,
  Wrench,
  X,
} from 'lucide-react';
import { usePersonalization } from '../context/PersonalizationContext';
import {
  DeviceLicenseState,
  formatTrialCountdown,
  generatePermanentKeyForDevice,
  isAdminPasscode,
  isValidDeviceIdFormat,
  normalizeDeviceId,
  ZALO_QR_IMAGE,
} from '../utils/license';
import { CompanionAvatar } from './CompanionAvatar';
import { soundEngine } from '../utils/sound';

/* =========================================================================
 * 1. INLINE HEADER TRIAL COUNTDOWN PILL (⏳ DD:HH:MM)
 * Sits cleanly in the Header right control bar (next to Stars / Audio / Settings).
 * Hidden completely once the device is permanently unlocked.
 * ========================================================================= */
interface TrialCountdownBadgeProps {
  license: DeviceLicenseState;
  remainingMs: number;
  onClick: () => void;
}

export const TrialCountdownBadge: React.FC<TrialCountdownBadgeProps> = ({
  license,
  remainingMs,
  onClick,
}) => {
  const { themeConfig } = usePersonalization();

  if (license.isUnlocked) return null;

  const isLowTime = remainingMs > 0 && remainingMs < 60 * 60 * 1000; // < 1 hour
  const formatted = formatTrialCountdown(remainingMs);

  return (
    <button
      type="button"
      onClick={() => {
        soundEngine.playClick();
        onClick();
      }}
      title="Thời gian dùng thử 5 ngày còn lại (Ngày:Giờ:Phút) — Bấm để xem Mã máy & mở khóa vĩnh viễn"
      aria-label={`Thời gian dùng thử còn lại ${formatted}, bấm để mở khóa`}
      className={`min-h-[38px] sm:min-h-[42px] px-2 sm:px-3 py-1 rounded-full border inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs font-mono font-extrabold tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
        isLowTime
          ? 'bg-orange-50 hover:bg-orange-100 border-orange-300 text-rose-600'
          : themeConfig.pillTrialClass
      }`}
    >
      <span aria-hidden="true" className="text-xs sm:text-[13px] leading-none">
        ⏳
      </span>
      <span>{formatted}</span>
    </button>
  );
};

/* =========================================================================
 * 2. FULL-SCREEN 3 -> 2 -> 1 -> 0 COUNTDOWN + CUTE ZALO QR LOCK DIALOG
 * ========================================================================= */
export type LockOverlayStage = 'hidden' | 'countdown' | 'locked';

interface TrialLockSystemProps {
  stage: LockOverlayStage;
  canDismiss: boolean;
  onCountdownFinish: () => void;
  onDismiss: () => void;
  license: DeviceLicenseState;
  onAttemptUnlock: (rawKey: string) => { success: boolean; error?: string };
  onOpenAdminPanel: () => void;
}

export const TrialLockSystem: React.FC<TrialLockSystemProps> = ({
  stage,
  canDismiss,
  onCountdownFinish,
  onDismiss,
  license,
  onAttemptUnlock,
  onOpenAdminPanel,
}) => {
  const { themeConfig } = usePersonalization();
  const [countValue, setCountValue] = useState<number>(3);
  const [keyInput, setKeyInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);

  // Smooth 3 -> 2 -> 1 -> 0 countdown (1 second per digit)
  useEffect(() => {
    if (stage !== 'countdown') return;
    setCountValue(3);
    soundEngine.playStep();

    const t1 = window.setTimeout(() => {
      setCountValue(2);
      soundEngine.playStep();
    }, 1000);
    const t2 = window.setTimeout(() => {
      setCountValue(1);
      soundEngine.playStep();
    }, 2000);
    const t3 = window.setTimeout(() => {
      setCountValue(0);
      soundEngine.playFlip();
    }, 3000);
    const t4 = window.setTimeout(() => {
      onCountdownFinish();
    }, 3900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [stage, onCountdownFinish]);

  useEffect(() => {
    if (stage === 'locked') {
      setKeyInput('');
      setErrorMsg(null);
      setCopiedId(false);
    }
  }, [stage]);

  if (stage === 'hidden') return null;

  /* STAGE A: 3 -> 2 -> 1 -> 0 CENTER SCREEN COUNTDOWN */
  if (stage === 'countdown') {
    return (
      <div
        className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-md flex flex-col items-center justify-center p-6 select-none"
        role="alertdialog"
        aria-modal="true"
        aria-label="Đếm ngược kết thúc thời gian dùng thử"
      >
        <div className="flex flex-col items-center text-center space-y-6">
          <div
            key={countValue}
            className={`animate-countdown-digit w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br ${themeConfig.modalAccentGradient} shadow-[0_20px_60px_rgba(0,0,0,0.35)] border-4 border-white/80 flex items-center justify-center`}
          >
            <span className="font-display text-7xl sm:text-8xl font-extrabold text-white tabular-nums drop-shadow-sm">
              {countValue}
            </span>
          </div>

          <p className="font-display text-lg sm:text-2xl font-extrabold text-white drop-shadow-sm max-w-md">
            Chuyến tàu dùng thử sắp tạm dừng rồi...
          </p>
        </div>
      </div>
    );
  }

  /* STAGE B: CUTE ZALO QR LOCK DIALOG */
  const handleCopyDeviceId = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(license.deviceId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    }
  };

  const handleSubmitKey = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isAdminPasscode(keyInput)) {
      soundEngine.playClick();
      setKeyInput('');
      onOpenAdminPanel();
      return;
    }

    const res = onAttemptUnlock(keyInput);
    if (res.success) {
      soundEngine.playVictory();
      setKeyInput('');
      setErrorMsg(null);
    } else {
      soundEngine.playWrong();
      setErrorMsg(res.error ?? 'Mã kích hoạt không khớp với thiết bị này');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mở khóa bản quyền Hd - Education"
    >
      <div
        className={`relative w-full max-w-lg bg-white border-2 ${themeConfig.modalBorder} rounded-[30px] shadow-[0_24px_70px_rgba(15,23,42,0.35)] overflow-hidden animate-pop my-auto max-h-[94vh] flex flex-col`}
      >
        {/* Top Cute Gradient Header */}
        <div
          className={`bg-gradient-to-br ${themeConfig.modalAccentGradient} text-white px-5 sm:px-6 pt-5 pb-4 text-center relative shrink-0`}
        >
          {canDismiss && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onDismiss();
              }}
              aria-label="Đóng hộp thoại"
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          )}

          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/95 p-1.5 shadow-md mb-2.5 flex items-center justify-center">
            <CompanionAvatar className="w-full h-full object-contain" />
          </div>

          <h2 className="font-display text-xl sm:text-[22px] font-extrabold leading-snug text-white">
            🌟 Ối! Chuyến tàu dùng thử 5 ngày vừa cập bến rồi!
          </h2>
        </div>

        {/* Scrollable Dialog Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <p className="text-sm sm:text-[15px] font-semibold text-[#3B2335] leading-relaxed text-center">
            Con đã học tập thật chăm chỉ suốt 5 ngày qua! Để tiếp tục hành trình chinh phục trọn bộ các môn lớp 2 và rinh thật nhiều sao thưởng cùng{' '}
            <strong className="font-extrabold text-[#1E293B]">Hd - Education</strong>, nhờ ba mẹ quét mã QR Zalo bên dưới để nhận Chìa khóa mở cửa vĩnh viễn cho con nhé! 🔑💛
          </p>

          {/* Device ID + Copy Button */}
          <div
            className={`rounded-2xl ${themeConfig.softBg} border ${themeConfig.softBorder} px-4 py-3 flex flex-wrap items-center justify-between gap-2.5`}
          >
            <div>
              <span className="block text-xs font-bold text-[#5E4357]">
                Mã máy riêng của thiết bị này:
              </span>
              <span className="font-mono text-lg sm:text-xl font-extrabold text-[#1E293B] tracking-wider">
                {license.deviceId}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyDeviceId}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#1E293B] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-xs transition-colors whitespace-nowrap"
            >
              {copiedId ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Đã sao chép!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  📋 Sao chép Mã máy
                </>
              )}
            </button>
          </div>

          {/* Centered Crisp Zalo QR Business Card */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[260px] sm:max-w-[280px] rounded-2xl overflow-hidden border-2 border-slate-200 bg-[#3B5578] shadow-md">
              {!qrFailed ? (
                <img
                  src={ZALO_QR_IMAGE}
                  alt="Mã QR Danh thiếp Zalo Hd - Education"
                  referrerPolicy="no-referrer"
                  onError={() => setQrFailed(true)}
                  className="w-full h-auto block object-contain"
                />
              ) : (
                <div className="p-6 text-center text-white space-y-2">
                  <Lock className="w-8 h-8 mx-auto text-amber-300" />
                  <p className="font-bold text-sm">Danh thiếp Zalo Hd - Education</p>
                  <p className="text-xs text-white/80">
                    Gửi Mã máy {license.deviceId} qua Zalo để nhận mã kích hoạt
                  </p>
                </div>
              )}
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-1.5 text-center">
              Ba mẹ quét mã QR Zalo ở trên và gửi Mã máy <strong className="font-mono text-slate-700">{license.deviceId}</strong> cho Hd - Education
            </p>
          </div>

          {/* License Key Input + Unlock CTA */}
          <form onSubmit={handleSubmitKey} className="space-y-2.5 pt-1">
            <label
              htmlFor="license-key-unlock-input"
              className="block text-xs sm:text-sm font-extrabold text-[#2B1B27]"
            >
              Nhập Chìa khóa mở cửa vĩnh viễn:
            </label>
            <input
              id="license-key-unlock-input"
              type="text"
              value={keyInput}
              onChange={(e) => {
                setKeyInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="VD: HDE-HD-XXXXX-YYYYYY"
              autoComplete="off"
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border-2 border-slate-300 focus:border-slate-500 bg-white font-mono text-sm sm:text-base font-extrabold text-slate-900 uppercase placeholder:normal-case placeholder:font-sans focus:outline-none"
            />

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2 text-xs sm:text-sm font-bold text-rose-700 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className={`w-full min-h-[52px] rounded-2xl bg-gradient-to-r ${themeConfig.modalAccentGradient} text-white font-extrabold text-base shadow-md active:scale-[0.99] transition-transform`}
            >
              🔓 Mở khóa ngay
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
 * 3. ADMIN TOOLS MODAL (Opened via ADMIN0346)
 * ========================================================================= */
interface AdminToolsModalProps {
  open: boolean;
  onClose: () => void;
  license: DeviceLicenseState;
  remainingMs: number;
  onPreviewCountdown: () => void;
  onTest59Min: () => void;
  onReset5Days: () => void;
  onUnlockThisDevice: () => void;
  onExpireRealNow: () => void;
}

export const AdminToolsModal: React.FC<AdminToolsModalProps> = ({
  open,
  onClose,
  license,
  remainingMs,
  onPreviewCountdown,
  onTest59Min,
  onReset5Days,
  onUnlockThisDevice,
  onExpireRealNow,
}) => {
  const [targetDeviceInput, setTargetDeviceInput] = useState('');
  const [generatedKey, setGeneratedKey] = useState('');
  const [genError, setGenError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTargetDeviceInput('');
      setGeneratedKey('');
      setGenError(null);
      setCopiedKey(false);
      setStatusNotice(null);
    }
  }, [open]);

  if (!open) return null;

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    setGenError(null);
    setCopiedKey(false);
    const normalized = normalizeDeviceId(targetDeviceInput);
    if (!isValidDeviceIdFormat(normalized)) {
      setGeneratedKey('');
      setGenError('Mã máy phải đúng định dạng HD-XXXXX (VD: HD-7K9M4).');
      return;
    }
    const key = generatePermanentKeyForDevice(normalized);
    setTargetDeviceInput(normalized);
    setGeneratedKey(key);
    soundEngine.playCorrect(2);
  };

  const handleCopyGenerated = async () => {
    if (!generatedKey) return;
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(generatedKey);
      setCopiedKey(true);
      window.setTimeout(() => setCopiedKey(false), 1800);
    } catch {
      setCopiedKey(true);
      window.setTimeout(() => setCopiedKey(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Công cụ quản trị Admin Hd - Education"
    >
      <div className="w-full max-w-lg bg-white border-2 border-slate-300 rounded-3xl shadow-2xl overflow-hidden animate-pop my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold leading-tight">
                Công cụ Quản trị · Hd - Education
              </h2>
              <p className="text-xs text-slate-300">
                Máy hiện tại: <strong className="font-mono text-amber-300">{license.deviceId}</strong> ·{' '}
                {license.isUnlocked
                  ? 'Đã mở vĩnh viễn'
                  : `Còn ${formatTrialCountdown(remainingMs)}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Đóng bảng Admin"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto">
          {/* 1. Key Generator for Parent Device ID */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-600" />
                Tạo chìa khóa vĩnh viễn theo Mã máy
              </h3>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTargetDeviceInput(license.deviceId);
                  setGenError(null);
                }}
                className="text-xs font-extrabold text-sky-700 hover:underline whitespace-nowrap"
              >
                Điền mã máy này
              </button>
            </div>

            <form onSubmit={handleGenerateKey} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={targetDeviceInput}
                  onChange={(e) => {
                    setTargetDeviceInput(e.target.value.toUpperCase());
                    if (genError) setGenError(null);
                  }}
                  placeholder="Nhập Mã máy phụ huynh (HD-XXXXX)"
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-slate-300 focus:border-slate-600 bg-white font-mono text-sm font-extrabold text-slate-900 uppercase placeholder:normal-case placeholder:font-sans focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm whitespace-nowrap transition-colors"
                >
                  Tạo chìa khóa vĩnh viễn
                </button>
              </div>
              {genError && (
                <p className="text-xs font-bold text-rose-600">{genError}</p>
              )}
            </form>

            {generatedKey && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold text-emerald-700">
                    Chìa khóa chỉ dùng cho máy {normalizeDeviceId(targetDeviceInput)}:
                  </span>
                  <span className="font-mono text-sm sm:text-base font-extrabold text-emerald-950 break-all">
                    {generatedKey}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyGenerated}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedKey ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Đã sao chép!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* 2. Quick QA Test Controls */}
          <div className="space-y-2.5">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-600" />
              Kiểm tra nhanh trước khi gửi phụ huynh
            </h3>

            {statusNotice && (
              <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2 text-xs sm:text-sm font-bold text-sky-900">
                {statusNotice}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                  onPreviewCountdown();
                }}
                className="sm:col-span-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Clock className="w-4 h-4" />
                Xem thử đếm ngược 3 giây → QR Zalo
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onTest59Min();
                  setStatusNotice('Đã đặt thời gian dùng thử còn 59 phút (nhãn góc phải đã đổi màu cảnh báo).');
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-300 text-orange-800 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Clock className="w-4 h-4" />
                Test còn 59 phút
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onReset5Days();
                  setStatusNotice('Đã đặt lại đủ 5 ngày dùng thử (120 giờ) cho máy này.');
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-800 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset đủ 5 ngày
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playVictory();
                  onUnlockThisDevice();
                  setStatusNotice('Đã mở khóa vĩnh viễn cho máy này và ẩn đồng hồ dùng thử!');
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Unlock className="w-4 h-4" />
                Mở vĩnh viễn máy này
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playWrong();
                  onClose();
                  onExpireRealNow();
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-800 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Lock className="w-4 h-4" />
                Khóa hết hạn thật
              </button>
            </div>
          </div>

          <div className="pt-1 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Khóa mã hóa riêng theo từng máy
            </span>
            <span>Hd - Education Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
};
