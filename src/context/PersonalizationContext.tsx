import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type AppThemeId = 'girl' | 'boy' | 'forest';

export interface UserPersonalizationProfile {
  childName: string;
  theme: AppThemeId;
  hasCompletedWelcome: boolean;
}

export interface ThemePaletteConfig {
  id: AppThemeId;
  name: string;
  shortLabel: string;
  description: string;
  honorific: string;
  brandTitle: string;
  companionName: string;
  previewGradient: string;
  headerBg: string;
  headerBorder: string;
  primaryBtn: string;
  primaryBtnHover: string;
  accentText: string;
  accentHex: string;
  softBg: string;
  subtleBg: string;
  softBorder: string;
  dividerBorder: string;
  progressGradient: string;
  tabActiveClass: string;
  pillTrialClass: string;
  nameBadgeBg: string;
  nameBadgeBorder: string;
  nameBadgeText: string;
  activeNavText: string;
  activeNavBorder: string;
  modalAccentGradient: string;
  modalBorder: string;
}

export const THEME_CONFIGS: Record<AppThemeId, ThemePaletteConfig> = {
  girl: {
    id: 'girl',
    name: 'Công chúa Hồng – Tím',
    shortLabel: 'Bé gái',
    description: 'Hồng dâu pastel, tím oải hương dịu mắt, nơ xinh & vương miện',
    honorific: 'Công chúa',
    brandTitle: 'Công Chúa Melody',
    companionName: 'Công chúa Melody',
    previewGradient: 'from-[#FF85B3] via-[#F472B6] to-[#A855F7]',
    headerBg: 'bg-[#FFF9FB]/95',
    headerBorder: 'border-[#F9C6D9]',
    primaryBtn: 'bg-[#E11D74] hover:bg-[#BE185D]',
    primaryBtnHover: 'hover:bg-[#FFE4EE]',
    accentText: 'text-[#BE185D]',
    accentHex: '#E11D74',
    softBg: 'bg-[#FFE4EE]',
    subtleBg: 'bg-[#FFF5F8]',
    softBorder: 'border-[#F8C8DC]',
    dividerBorder: 'border-[#FCE4EE]',
    progressGradient: 'from-[#FF85B3] to-[#FF5C8D]',
    tabActiveClass: 'bg-[#FF5C8D] text-white shadow-[0_4px_12px_rgba(255,92,141,0.32)]',
    pillTrialClass: 'bg-[#FFF0F6] hover:bg-[#FFE4EE] border-[#F9A8D4] text-[#BE185D]',
    nameBadgeBg: 'bg-[#E0F2FE]',
    nameBadgeBorder: 'border-[#BAE6FD]',
    nameBadgeText: 'text-[#0369A1]',
    activeNavText: 'text-[#BE185D]',
    activeNavBorder: 'border-[#E11D74]',
    modalAccentGradient: 'from-[#FF85B3] via-[#EC4899] to-[#A855F7]',
    modalBorder: 'border-[#F9C6D9]',
  },
  boy: {
    id: 'boy',
    name: 'Siêu nhân Xanh Dương',
    shortLabel: 'Bé trai',
    description: 'Xanh dương năng động, xanh ngọc mint, tên lửa & khiên ngôi sao',
    honorific: 'Siêu nhân',
    brandTitle: 'Siêu Nhân Học Tập',
    companionName: 'Phi hành gia Bút Chì',
    previewGradient: 'from-[#38BDF8] via-[#0EA5E9] to-[#14B8A6]',
    headerBg: 'bg-[#F4FAFF]/95',
    headerBorder: 'border-[#BAE6FD]',
    primaryBtn: 'bg-[#0284C7] hover:bg-[#0369A1]',
    primaryBtnHover: 'hover:bg-[#E0F2FE]',
    accentText: 'text-[#0369A1]',
    accentHex: '#0284C7',
    softBg: 'bg-[#E0F2FE]',
    subtleBg: 'bg-[#F0F9FF]',
    softBorder: 'border-[#7DD3FC]',
    dividerBorder: 'border-[#E0F2FE]',
    progressGradient: 'from-[#38BDF8] to-[#0284C7]',
    tabActiveClass: 'bg-[#0284C7] text-white shadow-[0_4px_12px_rgba(2,132,199,0.32)]',
    pillTrialClass: 'bg-[#E0F2FE] hover:bg-[#BAE6FD]/80 border-[#7DD3FC] text-[#0369A1]',
    nameBadgeBg: 'bg-[#CCFBF1]',
    nameBadgeBorder: 'border-[#5EEAD4]',
    nameBadgeText: 'text-[#0F766E]',
    activeNavText: 'text-[#0369A1]',
    activeNavBorder: 'border-[#0284C7]',
    modalAccentGradient: 'from-[#38BDF8] via-[#0284C7] to-[#14B8A6]',
    modalBorder: 'border-[#BAE6FD]',
  },
  forest: {
    id: 'forest',
    name: 'Rừng Xanh Nắng Ấm',
    shortLabel: 'Rừng Xanh',
    description: 'Xanh lá dịu mắt, vàng nắng ấm áp, hành trình khám phá thiên nhiên',
    honorific: 'Nhà thám hiểm',
    brandTitle: 'Khu Rừng Tri Thức',
    companionName: 'Gấu Nhỏ Rừng Xanh',
    previewGradient: 'from-[#34D399] via-[#10B981] to-[#F59E0B]',
    headerBg: 'bg-[#F5FDF7]/95',
    headerBorder: 'border-[#A7F3D0]',
    primaryBtn: 'bg-[#059669] hover:bg-[#047857]',
    primaryBtnHover: 'hover:bg-[#D1FAE5]',
    accentText: 'text-[#047857]',
    accentHex: '#059669',
    softBg: 'bg-[#DCFCE7]',
    subtleBg: 'bg-[#F0FDF4]',
    softBorder: 'border-[#86EFAC]',
    dividerBorder: 'border-[#D1FAE5]',
    progressGradient: 'from-[#34D399] to-[#059669]',
    tabActiveClass: 'bg-[#059669] text-white shadow-[0_4px_12px_rgba(5,150,105,0.3)]',
    pillTrialClass: 'bg-[#DCFCE7] hover:bg-[#BBF7D0]/80 border-[#86EFAC] text-[#047857]',
    nameBadgeBg: 'bg-[#FEF3C7]',
    nameBadgeBorder: 'border-[#FDE68A]',
    nameBadgeText: 'text-[#B45309]',
    activeNavText: 'text-[#047857]',
    activeNavBorder: 'border-[#059669]',
    modalAccentGradient: 'from-[#34D399] via-[#10B981] to-[#F59E0B]',
    modalBorder: 'border-[#A7F3D0]',
  },
};

export const PROFILE_STORAGE_KEY = 'hde_user_profile_v1';

export const DEFAULT_PROFILE: UserPersonalizationProfile = {
  childName: 'Ánh Viên',
  theme: 'girl',
  hasCompletedWelcome: false,
};

export function loadUserProfile(): UserPersonalizationProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserPersonalizationProfile>;
      const theme: AppThemeId =
        parsed.theme === 'boy' || parsed.theme === 'forest' || parsed.theme === 'girl'
          ? parsed.theme
          : 'girl';
      const childName =
        typeof parsed.childName === 'string' && parsed.childName.trim().length > 0
          ? parsed.childName.trim()
          : DEFAULT_PROFILE.childName;
      return {
        childName,
        theme,
        hasCompletedWelcome: Boolean(parsed.hasCompletedWelcome),
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { ...DEFAULT_PROFILE };
}

export function saveUserProfile(profile: UserPersonalizationProfile): void {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Dynamically rewrites default "Công chúa Ánh Viên" / "Ánh Viên" / "Melody"
 * strings across lessons, greetings, hints, and praises to match the active
 * child name and chosen theme (girl / boy / forest).
 */
export function personalizeString(
  text: string,
  profile: UserPersonalizationProfile
): string {
  if (!text) return text;
  const themeCfg = THEME_CONFIGS[profile.theme];
  const name = profile.childName.trim() || 'Ánh Viên';
  const titledName = `${themeCfg.honorific} ${name}`;

  let result = text
    .replace(/Công [Cc]húa Ánh Viên/g, titledName)
    .replace(/bé Ánh Viên/gi, `bé ${name}`)
    .replace(/Ánh Viên/g, name);

  if (profile.theme !== 'girl') {
    result = result
      .replace(/Công [Cc]húa Melody/g, themeCfg.companionName)
      .replace(/Vương Quốc Kẹo Ngọt/g, profile.theme === 'boy' ? 'Trạm Vũ Trụ Tri Thức' : 'Khu Rừng Tri Thức')
      .replace(/Lâu đài Kẹo Ngọt/gi, profile.theme === 'boy' ? 'Trạm Vũ Trụ' : 'Khu Rừng Xanh')
      .replace(/\bMelody\b/g, profile.theme === 'boy' ? 'Bút Chì' : 'Gấu Nhỏ');
  }

  return result;
}

interface PersonalizationContextValue {
  profile: UserPersonalizationProfile;
  themeConfig: ThemePaletteConfig;
  childName: string;
  titledChildName: string;
  updateProfile: (patch: Partial<UserPersonalizationProfile>) => void;
  t: (rawText: string) => string;
}

const PersonalizationContext = createContext<PersonalizationContextValue | null>(null);

export const PersonalizationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [profile, setProfile] = useState<UserPersonalizationProfile>(() => loadUserProfile());

  const themeConfig = THEME_CONFIGS[profile.theme];
  const childName = profile.childName.trim() || 'Ánh Viên';
  const titledChildName = `${themeConfig.honorific} ${childName}`;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', profile.theme);
    document.title = `${themeConfig.brandTitle}: Học Tập Lớp 2 Cùng ${childName}`;
  }, [profile.theme, themeConfig.brandTitle, childName]);

  const updateProfile = (patch: Partial<UserPersonalizationProfile>) => {
    setProfile((prev) => {
      const next: UserPersonalizationProfile = {
        ...prev,
        ...patch,
        childName:
          patch.childName !== undefined
            ? patch.childName.trim() || 'Ánh Viên'
            : prev.childName,
      };
      saveUserProfile(next);
      return next;
    });
  };

  const value = useMemo<PersonalizationContextValue>(
    () => ({
      profile,
      themeConfig,
      childName,
      titledChildName,
      updateProfile,
      t: (rawText: string) => personalizeString(rawText, profile),
    }),
    [profile, themeConfig, childName, titledChildName]
  );

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
};

export function usePersonalization(): PersonalizationContextValue {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) {
    const fallback = DEFAULT_PROFILE;
    const cfg = THEME_CONFIGS[fallback.theme];
    return {
      profile: fallback,
      themeConfig: cfg,
      childName: fallback.childName,
      titledChildName: `${cfg.honorific} ${fallback.childName}`,
      updateProfile: () => {},
      t: (rawText: string) => personalizeString(rawText, fallback),
    };
  }
  return ctx;
}
