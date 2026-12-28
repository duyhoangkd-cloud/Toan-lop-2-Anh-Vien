import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  KeyRound,
  Leaf,
  QrCode,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import {
  AppThemeId,
  THEME_CONFIGS,
  usePersonalization,
} from '../context/PersonalizationContext';
import {
  DeviceLicenseState,
  formatTrialCountdown,
  getRemainingTrialMs,
  isAdminPasscode,
} from '../utils/license';
import { CompanionAvatar } from './CompanionAvatar';
import { soundEngine } from '../utils/sound';

interface PersonalizationModalProps {
  open: boolean;
  mode: 'welcome' | 'settings';
  onClose: () => void;
  license: DeviceLicenseState;
  remainingMs: number;
  onAttemptUnlock: (rawKey: string) => { success: boolean; error?: string };
  onOpenAdminPanel: () => void;
  onOpenQrDialog: () => void;
}

const THEME_OPTIONS: {
  id: AppThemeId;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'girl', icon: Crown },
  { id: 'boy', icon: Rocket },
  { id: 'forest', icon: Leaf },
];

export const PersonalizationModal: React.FC<PersonalizationModalProps> = ({
  open,
  mode,
  onClose,
  license,
  remainingMs,
  onAttemptUnlock,
  onOpenAdminPanel,
  onOpenQrDialog,
}) => {
  const { profile, themeConfig, updateProfile } = usePersonalization();
  const [nameInput, setNameInput] = useState(profile.childName);
  const [keyInput, setKeyInput] = useState('');
  const [keyError, setKeyError] = useState<string | null>(null);
  const [keySuccess, setKeySuccess] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (open) {
      setNameInput(profile.childName);
      setKeyInput('');
      setKeyError(null);
      setKeySuccess(null);
    }
  }, [open, profile.childName]);

  if (!open) return null;

  const previewName = nameInput.trim() || 'Ánh Viên';
  const previewTitle = `${themeConfig.honorific} ${previewName}`;

  const handleSelectTheme = (themeId: AppThemeId) => {
    soundEngine.playClick();
    updateProfile({ theme: themeId, childName: nameInput.trim() || 'Ánh Viên' });
  };

  const handleSaveAndClose = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    soundEngine.playClick();
    updateProfile({
      childName: nameInput.trim() || 'Ánh Viên',
      hasCompletedWelcome: true,
    });
    onClose();
  };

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

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setKeyError(null);
    setKeySuccess(null);

    if (isAdminPasscode(keyInput)) {
      soundEngine.playClick();
      setKeyInput('');
      onClose();
      onOpenAdminPanel();
      return;
    }

    const res = onAttemptUnlock(keyInput);
    if (res.success) {
      soundEngine.playVictory();
      setKeySuccess('Tuyệt vời! Thiết bị này đã được mở khóa vĩnh viễn!');
      setKeyInput('');
    } else {
      soundEngine.playWrong();
      setKeyError(res.error ?? 'Mã kích hoạt không khớp với thiết bị này');
    }
  };

  const formattedRemaining = formatTrialCountdown(
    getRemainingTrialMs(license, Date.now()) > 0 ? remainingMs : 0
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'welcome' ? 'Chào mừng bé đến với ứng dụng học tập lớp 2' : 'Cài đặt cá nhân và bản quyền'}
    >
      <div
        className={`relative w-full max-w-xl bg-white border-2 ${themeConfig.modalBorder} rounded-3xl shadow-2xl overflow-hidden animate-pop my-auto max-h-[92vh] flex flex-col`}
      >
        {/* Top Banner */}
        <div
          className={`bg-gradient-to-r ${themeConfig.modalAccentGradient} text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-white/25 border border-white/35 p-1 flex items-center justify-center shrink-0">
              <CompanionAvatar className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white/90">
                {mode === 'welcome'
                  ? 'Chào mừng đến với Hd - Education · Lớp 2'
                  : 'Cài đặt cá nhân · Lưu tự động'}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-extrabold leading-tight truncate">
                {mode === 'welcome'
                  ? 'Đặt tên & Chọn giao diện của con!'
                  : `Hồ sơ của ${previewTitle}`}
              </h2>
            </div>
          </div>

          {mode === 'settings' && (
            <button
              type="button"
              onClick={handleSaveAndClose}
              aria-label="Đóng cài đặt"
              className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          )}
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">
          {/* SECTION 1: Child Name Input */}
          <form onSubmit={handleSaveAndClose} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="child-name-input"
                className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#2B1B27]"
              >
                <UserRound className={`w-4 h-4 ${themeConfig.accentText}`} />
                Tên của bé
              </label>
              <input
                id="child-name-input"
                type="text"
                maxLength={28}
                value={nameInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setNameInput(val);
                  if (val.trim()) {
                    updateProfile({ childName: val.trim() });
                  }
                }}
                placeholder="Nhập tên bé (VD: Ánh Viên, Gia Bảo...)"
                className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border-2 ${themeConfig.softBorder} bg-white text-[#2B1B27] font-extrabold text-base focus:outline-none focus:ring-4 focus:ring-sky-200/70 transition-all`}
              />
              <p className="text-xs sm:text-sm font-semibold text-[#645264]">
                Lời chào trong app sẽ hiện:{' '}
                <span className={`font-extrabold ${themeConfig.accentText}`}>
                  Chào {previewTitle}!
                </span>
              </p>
            </div>

            {/* SECTION 2: 3 Theme Selector Cards */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#2B1B27]">
                <Sparkles className={`w-4 h-4 ${themeConfig.accentText}`} />
                Chọn giao diện yêu thích
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {THEME_OPTIONS.map(({ id, icon: Icon }) => {
                  const cfg = THEME_CONFIGS[id];
                  const selected = profile.theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectTheme(id)}
                      className={`relative text-left rounded-2xl p-3.5 border-2 transition-all flex sm:flex-col items-center sm:items-stretch gap-3 ${
                        selected
                          ? `${cfg.softBg} ${cfg.softBorder} ring-2 ring-offset-1 ring-slate-800/15 shadow-sm`
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 sm:w-full sm:h-16 rounded-xl bg-gradient-to-br ${cfg.previewGradient} flex items-center justify-center gap-2 p-1.5 shrink-0`}
                      >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/90 p-0.5 flex items-center justify-center">
                          <CompanionAvatar themeOverride={id} className="w-full h-full object-contain" />
                        </div>
                        <Icon className="w-5 h-5 text-white hidden sm:block" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display font-extrabold text-sm text-[#2B1B27]">
                            {cfg.shortLabel}
                          </span>
                          {selected && (
                            <span
                              className={`w-5 h-5 rounded-full bg-gradient-to-br ${cfg.previewGradient} text-white flex items-center justify-center shrink-0`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <p className={`text-xs font-extrabold ${cfg.accentText} truncate`}>
                          {cfg.honorific} {previewName}
                        </p>
                        <p className="text-[11px] font-medium text-slate-600 leading-snug line-clamp-2">
                          {cfg.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className={`w-full min-h-[50px] rounded-2xl bg-gradient-to-r ${themeConfig.modalAccentGradient} text-white font-extrabold text-base shadow-md active:scale-[0.99] transition-transform`}
            >
              {mode === 'welcome' ? `Bắt đầu học cùng ${previewTitle}!` : 'Lưu & Quay lại học'}
            </button>
          </form>

          {/* SECTION 3: License & Activation inside Settings Modal */}
          {mode === 'settings' && (
            <div className="pt-5 border-t border-slate-200 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#2B1B27]">
                  <KeyRound className={`w-4 h-4 ${themeConfig.accentText}`} />
                  Bản quyền & Mở khóa thiết bị
                </div>
                {license.isUnlocked ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Đã mở khóa vĩnh viễn
                  </span>
                ) : (
                  <span className="text-xs font-bold text-slate-600 tabular-nums">
                    Dùng thử · còn {formattedRemaining}
                  </span>
                )}
              </div>

              {/* Device ID Row */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold text-slate-500">
                    Mã máy riêng của thiết bị này
                  </span>
                  <span className="font-mono text-base font-extrabold text-slate-900 tracking-wider">
                    {license.deviceId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyDeviceId}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedId ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép Mã máy
                    </>
                  )}
                </button>
              </div>

              {/* Unlock Key Input Form (also accepts ADMIN0346) */}
              <form onSubmit={handleUnlockSubmit} className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={keyInput}
                    onChange={(e) => {
                      setKeyInput(e.target.value);
                      if (keyError) setKeyError(null);
                    }}
                    placeholder="Nhập chìa khóa kích hoạt (HDE-HD-XXXXX-...)"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-slate-200 focus:border-slate-400 text-sm font-mono font-bold text-slate-900 uppercase placeholder:normal-case placeholder:font-sans focus:outline-none"
                  />
                  <button
                    type="submit"
                    className={`min-h-[44px] px-4 py-2 rounded-xl ${themeConfig.primaryBtn} text-white font-extrabold text-sm whitespace-nowrap transition-colors`}
                  >
                    🔓 Mở khóa ngay
                  </button>
                </div>

                {keyError && (
                  <p className="text-xs sm:text-sm font-bold text-rose-600">
                    {keyError}
                  </p>
                )}
                {keySuccess && (
                  <p className="text-xs sm:text-sm font-bold text-emerald-700">
                    {keySuccess}
                  </p>
                )}
              </form>

              {!license.isUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                    onOpenQrDialog();
                  }}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <QrCode className="w-4 h-4 text-amber-700" />
                  Xem mã QR Zalo Hd - Education để nhận chìa khóa vĩnh viễn
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
