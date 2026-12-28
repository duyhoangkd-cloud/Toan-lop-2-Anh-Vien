import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  ClipboardCheck,
  Crown,
  Gift,
  Home,
  Leaf,
  Music,
  Rocket,
  Settings,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import {
  ButChiProgress,
  CastleRoomItemId,
  EnglishUnit,
  ExamHistoryItem,
  MathHK2Castle,
  NavTab,
  ParentVoucherItem,
  PlanetConfig,
  PlanetId,
  ScienceLesson,
  SubjectSubTab,
  TitleBadgeId,
  VietnameseUnit,
} from './types';
import {
  buyCastleRoomItem,
  DEFAULT_PROGRESS,
  equipTitleBadge,
  loadProgress,
  markVoucherFulfilled,
  openGachaBoxReward,
  recordEnglishResult,
  recordExamResult,
  recordMathHK2Result,
  recordMistakeReviewResult,
  recordPracticeResult,
  recordReviewExamHK1Result,
  recordScienceResult,
  recordVietnameseResult,
  redeemParentVoucher,
  saveProgress,
  toggleCastleRoomItem,
} from './utils/storage';
import { getStickerById } from './data/rewards';
import { soundEngine } from './utils/sound';
import { OutfitProvider } from './context/OutfitContext';
import {
  PersonalizationProvider,
  usePersonalization,
} from './context/PersonalizationContext';
import {
  adminExpireTrialNow,
  adminResetFullTrial,
  adminSetRemainingMinutes,
  adminUnlockCurrentDevice,
  DeviceLicenseState,
  getRemainingTrialMs,
  loadLicenseState,
  unlockCurrentDevice,
} from './utils/license';
import { HomeSubjectsView } from './components/HomeSubjectsView';
import { SubjectDetailView } from './components/SubjectDetailView';
import { SubjectId } from './data/subjects';
import { MistakeReviewConfig, PracticeSession } from './components/PracticeSession';
import { MathHK2Session } from './components/MathHK2Session';
import { VietnameseSession } from './components/VietnameseSession';
import { EnglishSession } from './components/EnglishSession';
import { ScienceSession } from './components/ScienceSession';
import { DinoCollectionView } from './components/DinoCollectionView';
import { ProgressView } from './components/ProgressView';
import { StickerArt } from './components/StickerArt';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallControls';
import { PersonalizationModal } from './components/PersonalizationModal';
import {
  AdminToolsModal,
  LockOverlayStage,
  TrialCountdownBadge,
  TrialLockSystem,
} from './components/TrialLicenseOverlay';
import {
  ReviewHK1MathExam,
  ReviewHK1VietnameseExam,
} from './data/reviewExamHK1';
import { ReviewExamHK1Hub } from './components/ReviewExamHK1Hub';
import { ReviewExamHK1VnSession } from './components/ReviewExamHK1VnSession';
import { ReviewExamHK1MathSession } from './components/ReviewExamHK1MathSession';

interface ActivePractice {
  planet?: PlanetConfig;
  mistakeReview?: MistakeReviewConfig;
  openFlashcards: boolean;
}

export default function App() {
  return (
    <PersonalizationProvider>
      <AppShell />
    </PersonalizationProvider>
  );
}

function AppShell() {
  const { profile, themeConfig, titledChildName } = usePersonalization();
  const [progress, setProgress] = useState<ButChiProgress>(() => {
    const loaded = loadProgress();
    soundEngine.setSfxEnabled(loaded.soundEnabled);
    soundEngine.setMusicEnabled(loaded.musicEnabled);
    return loaded;
  });

  // 5-day (120h) device-bound trial & license state
  const [license, setLicense] = useState<DeviceLicenseState>(() => loadLicenseState());
  const [remainingTrialMs, setRemainingTrialMs] = useState<number>(() =>
    getRemainingTrialMs(loadLicenseState())
  );
  const [lockStage, setLockStage] = useState<LockOverlayStage>(() => {
    const init = loadLicenseState();
    return !init.isUnlocked && getRemainingTrialMs(init) <= 0 ? 'countdown' : 'hidden';
  });
  const [lockPreviewMode, setLockPreviewMode] = useState<boolean>(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(() => {
    const init = loadLicenseState();
    const isExpired = !init.isUnlocked && getRemainingTrialMs(init) <= 0;
    return !profile.hasCompletedWelcome && !isExpired;
  });

  const [activeTab, setActiveTab] = useState<NavTab>('map');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [selectedSubjectTab, setSelectedSubjectTab] = useState<SubjectSubTab | null>(null);
  const [isMathExamRunning, setIsMathExamRunning] = useState<boolean>(false);
  const [activePractice, setActivePractice] = useState<ActivePractice | null>(null);
  const [activeMathHK2, setActiveMathHK2] = useState<{
    castle: MathHK2Castle;
    openFlashcards: boolean;
  } | null>(null);
  const [activeVietnameseUnit, setActiveVietnameseUnit] = useState<VietnameseUnit | null>(null);
  const [activeEnglishUnit, setActiveEnglishUnit] = useState<EnglishUnit | null>(null);
  const [activeScienceLesson, setActiveScienceLesson] = useState<ScienceLesson | null>(null);
  const [activeReviewVnExam, setActiveReviewVnExam] = useState<ReviewHK1VietnameseExam | null>(
    null
  );
  const [activeReviewMathExam, setActiveReviewMathExam] = useState<ReviewHK1MathExam | null>(
    null
  );
  const [audioMenuOpen, setAudioMenuOpen] = useState<boolean>(false);
  const audioMenuRef = useRef<HTMLDivElement | null>(null);

  // Unlock gentle 4-track study BGM on first user gesture if musicEnabled is on
  useEffect(() => {
    if (!progress.musicEnabled) return;
    const unlock = () => {
      soundEngine.ensureMusicStarted();
      if (soundEngine.isMusicPlaying()) {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('click', unlock);
        window.removeEventListener('keydown', unlock);
      }
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('click', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [progress.musicEnabled]);

  // Live 1-second 5-day trial countdown watcher
  useEffect(() => {
    if (license.isUnlocked) {
      setRemainingTrialMs(0);
      return;
    }

    const tick = () => {
      const rem = getRemainingTrialMs(license, Date.now());
      setRemainingTrialMs(rem);
      if (rem <= 0 && !adminOpen) {
        setLockPreviewMode(false);
        setSettingsOpen(false);
        setWelcomeOpen(false);
        setLockStage((cur) => (cur === 'hidden' ? 'countdown' : cur));
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [license, adminOpen]);

  const handleCountdownFinish = useCallback(() => {
    setLockStage('locked');
  }, []);

  const handleAttemptUnlock = useCallback(
    (rawKey: string) => {
      const res = unlockCurrentDevice(license, rawKey);
      if (res.success) {
        setLicense(res.next);
        setRemainingTrialMs(0);
        setLockPreviewMode(false);
        setLockStage('hidden');
      }
      return { success: res.success, error: res.error };
    },
    [license]
  );

  // Close audio popover when clicking outside or pressing Escape
  useEffect(() => {
    if (!audioMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (audioMenuRef.current && !audioMenuRef.current.contains(target)) {
        setAudioMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAudioMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [audioMenuOpen]);

  const handleToggleSfx = () => {
    const nextEnabled = !progress.soundEnabled;
    soundEngine.setSfxEnabled(nextEnabled);
    if (nextEnabled) {
      soundEngine.playClick();
    }
    const next = { ...progress, soundEnabled: nextEnabled };
    setProgress(next);
    saveProgress(next);
  };

  const handleToggleMusic = () => {
    const nextMusic = !progress.musicEnabled;
    soundEngine.setMusicEnabled(nextMusic);
    if (progress.soundEnabled) {
      soundEngine.playClick();
    }
    const next = { ...progress, musicEnabled: nextMusic };
    setProgress(next);
    saveProgress(next);
  };

  const handleNavChange = (tab: NavTab) => {
    soundEngine.playClick();
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setActiveReviewVnExam(null);
    setActiveReviewMathExam(null);
    setIsMathExamRunning(false);
    setSelectedSubject(null);
    setSelectedSubjectTab(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subjectId: SubjectId) => {
    setIsMathExamRunning(false);
    setSelectedSubject(subjectId);
    setSelectedSubjectTab(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMathExam = () => {
    soundEngine.playClick();
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setIsMathExamRunning(false);
    setActiveTab('map');
    setSelectedSubject('math');
    setSelectedSubjectTab('exam-1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPlanet = (planet: PlanetConfig, openFlashcards: boolean) => {
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setIsMathExamRunning(false);
    setActiveTab('map');
    setSelectedSubject('math');
    setSelectedSubjectTab(planet.term === 1 ? 'term-1' : 'term-2');
    setActivePractice({ planet, openFlashcards });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMathHK2Castle = (
    castle: MathHK2Castle,
    openFlashcards: boolean
  ) => {
    setActivePractice(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setIsMathExamRunning(false);
    setActiveTab('map');
    setSelectedSubject('math');
    setSelectedSubjectTab(castle.category);
    setActiveMathHK2({ castle, openFlashcards });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMathHK2Complete = (
    castleId: string,
    correctCount: number,
    totalCount: number
  ) => {
    const { next, earnedStars, goldStarsAwarded } = recordMathHK2Result(
      progress,
      castleId,
      correctCount,
      totalCount
    );
    setProgress(next);
    return { earnedStars, goldStarsAwarded };
  };

  const handleStartVietnameseUnit = (unit: VietnameseUnit) => {
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setIsMathExamRunning(false);
    setActiveTab('map');
    setSelectedSubject('vietnamese');
    setSelectedSubjectTab(unit.category ?? (unit.term === 1 ? 'term-1' : 'term-2'));
    setActiveVietnameseUnit(unit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVietnameseComplete = (
    unitId: string,
    completedCount: number,
    totalCount: number
  ) => {
    const { next, earnedStars, goldStarsAwarded } = recordVietnameseResult(
      progress,
      unitId,
      completedCount,
      totalCount
    );
    setProgress(next);
    return { earnedStars, goldStarsAwarded };
  };

  const handleStartEnglishUnit = (unit: EnglishUnit) => {
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveScienceLesson(null);
    setIsMathExamRunning(false);
    setActiveTab('map');
    setSelectedSubject('english');
    setSelectedSubjectTab(unit.category);
    setActiveEnglishUnit(unit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnglishComplete = (
    unitId: string,
    completedCount: number,
    totalCount: number
  ) => {
    const { next, earnedStars, goldStarsAwarded } = recordEnglishResult(
      progress,
      unitId,
      completedCount,
      totalCount
    );
    setProgress(next);
    return { earnedStars, goldStarsAwarded };
  };

  const handleStartScienceLesson = (lesson: ScienceLesson) => {
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setIsMathExamRunning(false);
    setActiveTab('map');
    setSelectedSubject('science');
    setSelectedSubjectTab(lesson.category);
    setActiveScienceLesson(lesson);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScienceComplete = (
    lessonId: string,
    completedCount: number,
    totalCount: number
  ) => {
    const { next, earnedStars, goldStarsAwarded } = recordScienceResult(
      progress,
      lessonId,
      completedCount,
      totalCount
    );
    setProgress(next);
    return { earnedStars, goldStarsAwarded };
  };

  const handleStartReviewVnExam = (exam: ReviewHK1VietnameseExam) => {
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setActiveReviewMathExam(null);
    setIsMathExamRunning(false);
    setActiveTab('review-hk1');
    setActiveReviewVnExam(exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartReviewMathExam = (exam: ReviewHK1MathExam) => {
    setActivePractice(null);
    setActiveMathHK2(null);
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setActiveReviewVnExam(null);
    setIsMathExamRunning(false);
    setActiveTab('review-hk1');
    setActiveReviewMathExam(exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteReviewExamHK1 = (
    examId: string,
    score: number,
    maxScore: number,
    extra?: { readScore?: number; writeScore?: number }
  ) => {
    const { next, earnedStars, goldStarsAwarded } = recordReviewExamHK1Result(
      progress,
      examId,
      score,
      maxScore,
      extra
    );
    setProgress(next);
    return { earnedStars, goldStarsAwarded };
  };

  const handleStartMistakeReview = (
    title: string,
    targets: { planetId: PlanetId; topicTag: string }[]
  ) => {
    setActiveVietnameseUnit(null);
    setActiveEnglishUnit(null);
    setActiveScienceLesson(null);
    setIsMathExamRunning(false);
    setActivePractice({
      mistakeReview: { title, targets },
      openFlashcards: false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeComplete = (result: {
    planetId: PlanetId;
    correctCount: number;
    totalCount: number;
    maxStreak: number;
    streakBonusStars: number;
    missedTopics: { planetId: PlanetId; topicTag: string }[];
    dinoId?: string;
  }) => {
    const { next, earnedStars, goldStarsAwarded, newlyUnlockedDino } =
      recordPracticeResult(
        progress,
        result.planetId,
        result.correctCount,
        result.totalCount,
        result.maxStreak,
        result.streakBonusStars,
        result.missedTopics,
        result.dinoId
      );
    setProgress(next);
    return { earnedStars, goldStarsAwarded, newlyUnlockedDino };
  };

  const handleMistakeReviewComplete = (result: {
    correctCount: number;
    totalCount: number;
    maxStreak: number;
    streakBonusStars: number;
    masteredKeys: string[];
    stillMissedTopics: { planetId: PlanetId; topicTag: string }[];
  }) => {
    const { next, earnedStars, goldStarsAwarded } = recordMistakeReviewResult(
      progress,
      result.correctCount,
      result.totalCount,
      result.maxStreak,
      result.streakBonusStars,
      result.masteredKeys,
      result.stillMissedTopics
    );
    setProgress(next);
    return { earnedStars, goldStarsAwarded };
  };

  const handleExamFinish = (
    item: ExamHistoryItem,
    perPlanetDelta: Record<string, { attempted: number; correct: number }>,
    missedTopics: { planetId: PlanetId; topicTag: string }[]
  ) => {
    const { next, newlyUnlockedRex, goldStarsAwarded } = recordExamResult(
      progress,
      item,
      perPlanetDelta,
      missedTopics
    );
    setProgress(next);
    return { newlyUnlockedRex, goldStarsAwarded };
  };

  const handleOpenGachaBox = () => {
    const res = openGachaBoxReward(progress);
    if (!res) return null;
    setProgress(res.next);
    return {
      drawn: res.drawn,
      isDuplicate: res.isDuplicate,
      luckyRefund: res.luckyRefund,
    };
  };

  const handleBuyRoomItem = (itemId: CastleRoomItemId, cost: number): boolean => {
    const next = buyCastleRoomItem(progress, itemId, cost);
    if (!next) return false;
    setProgress(next);
    return true;
  };

  const handleToggleRoomItem = (itemId: CastleRoomItemId) => {
    const next = toggleCastleRoomItem(progress, itemId);
    setProgress(next);
  };

  const handleRedeemVoucher = (voucher: ParentVoucherItem) => {
    const res = redeemParentVoucher(progress, voucher);
    if (!res) return null;
    setProgress(res.next);
    return res.ticket;
  };

  const handleMarkVoucherFulfilled = (ticketId: string) => {
    const next = markVoucherFulfilled(progress, ticketId);
    setProgress(next);
  };

  const handleEquipTitle = (titleId: TitleBadgeId | null) => {
    const next = equipTitleBadge(progress, titleId);
    setProgress(next);
  };

  const handleResetProgress = () => {
    const fresh: ButChiProgress = {
      ...DEFAULT_PROGRESS,
      soundEnabled: progress.soundEnabled,
      musicEnabled: progress.musicEnabled,
    };
    saveProgress(fresh);
    setProgress(fresh);
  };

  const equippedSticker = getStickerById(progress.equippedStickerId);

  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'map', label: 'Trang chủ', icon: Home },
    { id: 'review-hk1', label: 'ÔN TẬP THI HK1', icon: ClipboardCheck },
    { id: 'dinos', label: 'Kho quà', icon: Gift },
    { id: 'progress', label: 'Tiến độ', icon: BarChart3 },
  ];

  const showMobileBottomNav =
    !activePractice &&
    !activeMathHK2 &&
    !activeVietnameseUnit &&
    !activeEnglishUnit &&
    !activeScienceLesson &&
    !activeReviewVnExam &&
    !activeReviewMathExam &&
    !isMathExamRunning;

  const BrandIcon =
    profile.theme === 'boy' ? Rocket : profile.theme === 'forest' ? Leaf : Crown;

  const isRealExpired = !license.isUnlocked && remainingTrialMs <= 0;

  return (
    <OutfitProvider outfitId={progress.equippedOutfitId}>
      <div className="min-h-screen space-canvas flex flex-col">
        {/* TOP BAR */}
        <header
          className={`sticky top-0 z-30 h-14 md:h-16 ${themeConfig.headerBg} backdrop-blur-md border-b ${themeConfig.headerBorder} transition-colors`}
        >
          <div className="max-w-6xl mx-auto h-full px-2.5 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-3 md:gap-6">
            {/* Zone 1: Single-line Theme-Synced Brand Wordmark */}
            <button
              type="button"
              onClick={() => handleNavChange('map')}
              className="inline-flex items-center gap-1.5 sm:gap-2 font-display text-[13px] sm:text-xl font-extrabold text-[#3B2335] tracking-tight whitespace-nowrap min-w-0 hover:opacity-85 transition-opacity"
            >
              {equippedSticker ? (
                <StickerArt sticker={equippedSticker} unlocked size="sm" />
              ) : (
                <span
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl ${themeConfig.softBg} border ${themeConfig.softBorder} ${themeConfig.accentText} flex items-center justify-center shrink-0`}
                >
                  <BrandIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              )}
              <span className="truncate">{themeConfig.brandTitle}</span>
            </button>

            {/* Zone 2: Desktop Single-Line Navigation Links */}
            <nav
              className="hidden md:flex items-center gap-3.5 lg:gap-6 text-sm font-bold text-[#6E4E66] shrink-0"
              aria-label="Điều hướng chính"
            >
              {navItems.map((item) => {
                const isActive =
                  !activePractice &&
                  !activeMathHK2 &&
                  !activeVietnameseUnit &&
                  !activeEnglishUnit &&
                  !activeScienceLesson &&
                  !activeReviewVnExam &&
                  !activeReviewMathExam &&
                  activeTab === item.id;
                const isReviewHighlight = item.id === 'review-hk1';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavChange(item.id)}
                    className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 inline-flex items-center gap-1.5 ${
                      isActive
                        ? `${themeConfig.activeNavText} ${themeConfig.activeNavBorder}`
                        : isReviewHighlight
                        ? 'border-transparent text-rose-600 hover:text-rose-700 font-extrabold'
                        : 'border-transparent hover:text-[#3B2335]'
                    }`}
                  >
                    {isReviewHighlight && <ClipboardCheck className="w-4 h-4 shrink-0" />}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Install PWA + Gold Stars + Audio + 5-Day Trial Countdown Pill + Personal Settings */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <PWAInstallButton />
              <button
                type="button"
                onClick={() => handleNavChange('dinos')}
                className="min-h-[38px] sm:min-h-[42px] px-2 sm:px-2.5 rounded-xl bg-[#FFF3C4]/85 hover:bg-[#FFF3C4] border border-[#FDE047] inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#92400E] tabular-nums whitespace-nowrap transition-colors shrink-0"
                aria-label={`${titledChildName} có ${progress.goldStars} sao vàng, chạm để đổi quà`}
                title="Chạm để mở Kho quà & Đổi sao thưởng"
              >
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F59E0B] fill-[#F59E0B]" />
                {progress.goldStars}
              </button>

              {/* Dual Audio Control Popover */}
              <div className="relative" ref={audioMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setAudioMenuOpen((open) => !open);
                  }}
                  aria-expanded={audioMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Cài đặt Nhạc nền và Hiệu ứng âm thanh"
                  title="Bật / tắt Nhạc nền và Hiệu ứng âm thanh"
                  className={`relative min-w-[36px] sm:min-w-[42px] min-h-[38px] sm:min-h-[42px] rounded-xl text-[#6E4E66] ${themeConfig.primaryBtnHover} flex items-center justify-center transition-colors shrink-0`}
                >
                  {progress.soundEnabled || progress.musicEnabled ? (
                    <Volume2 className={`w-4 h-4 sm:w-5 sm:h-5 ${themeConfig.accentText}`} />
                  ) : (
                    <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-[#94A3B8]" />
                  )}
                  {progress.musicEnabled && (
                    <span
                      className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F59E0B] ring-2 ring-white"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {audioMenuOpen && (
                  <div
                    role="menu"
                    className={`absolute right-0 mt-2 w-64 bg-white border ${themeConfig.softBorder} rounded-2xl shadow-lg p-2.5 space-y-1.5 z-50 animate-pop`}
                  >
                    <div className="px-2.5 py-1 text-xs font-bold text-[#6E4E66]">
                      Âm thanh {themeConfig.brandTitle}
                    </div>

                    <button
                      type="button"
                      role="menuitemcheckbox"
                      aria-checked={progress.musicEnabled}
                      onClick={handleToggleMusic}
                      className={`w-full min-h-[48px] px-2.5 py-2 rounded-xl ${themeConfig.primaryBtnHover} flex items-center justify-between gap-2.5 text-left transition-colors`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-[#FFF3C4] text-[#B45309] flex items-center justify-center shrink-0">
                          <Music className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-[#3B2335]">
                            Nhạc nền
                          </span>
                          <span className="block text-[11px] text-[#6E4E66]">
                            4 bản nhạc êm dịu
                          </span>
                        </span>
                      </span>
                      <span
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                          progress.musicEnabled
                            ? `${themeConfig.primaryBtn.split(' ')[0]} justify-end`
                            : 'bg-slate-200 justify-start'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                      </span>
                    </button>

                    <button
                      type="button"
                      role="menuitemcheckbox"
                      aria-checked={progress.soundEnabled}
                      onClick={handleToggleSfx}
                      className={`w-full min-h-[48px] px-2.5 py-2 rounded-xl ${themeConfig.primaryBtnHover} flex items-center justify-between gap-2.5 text-left transition-colors`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg ${themeConfig.softBg} ${themeConfig.accentText} flex items-center justify-center shrink-0`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-[#3B2335]">
                            Hiệu ứng âm thanh
                          </span>
                          <span className="block text-[11px] text-[#6E4E66]">
                            Chấm điểm, giải mẫu, pháo hoa
                          </span>
                        </span>
                      </span>
                      <span
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                          progress.soundEnabled
                            ? `${themeConfig.primaryBtn.split(' ')[0]} justify-end`
                            : 'bg-slate-200 justify-start'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Inline 5-Day Trial Countdown Pill (⏳ DD:HH:MM) — hidden when unlocked */}
              <TrialCountdownBadge
                license={license}
                remainingMs={remainingTrialMs}
                onClick={() => {
                  setAudioMenuOpen(false);
                  setLockPreviewMode(true);
                  setLockStage('locked');
                }}
              />

              {/* Compact Personalization & License Settings Button (⚙️) */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setAudioMenuOpen(false);
                  setSettingsOpen(true);
                }}
                aria-label="Cài đặt tên bé, giao diện và bản quyền"
                title="Cài đặt tên bé, giao diện & bản quyền"
                className={`min-w-[36px] sm:min-w-[42px] min-h-[38px] sm:min-h-[42px] rounded-xl ${themeConfig.softBg} ${themeConfig.primaryBtnHover} border ${themeConfig.softBorder} ${themeConfig.accentText} flex items-center justify-center transition-colors shrink-0`}
              >
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className={`flex-1 ${showMobileBottomNav ? 'pb-20 md:pb-10' : 'pb-10'}`}>
          {activeReviewVnExam ? (
            <ReviewExamHK1VnSession
              key={activeReviewVnExam.id}
              exam={activeReviewVnExam}
              onExit={() => {
                setActiveReviewVnExam(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCompleteExam={handleCompleteReviewExamHK1}
            />
          ) : activeReviewMathExam ? (
            <ReviewExamHK1MathSession
              key={activeReviewMathExam.id}
              exam={activeReviewMathExam}
              onExit={() => {
                setActiveReviewMathExam(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCompleteExam={(examId, score, maxScore) =>
                handleCompleteReviewExamHK1(examId, score, maxScore)
              }
            />
          ) : activeScienceLesson ? (
            <ScienceSession
              key={activeScienceLesson.id}
              lesson={activeScienceLesson}
              onExit={() => {
                setActiveScienceLesson(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCompleteLesson={handleScienceComplete}
            />
          ) : activeEnglishUnit ? (
            <EnglishSession
              key={activeEnglishUnit.id}
              unit={activeEnglishUnit}
              onExit={() => {
                setActiveEnglishUnit(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCompleteUnit={handleEnglishComplete}
            />
          ) : activeMathHK2 ? (
            <MathHK2Session
              key={`${activeMathHK2.castle.id}-${activeMathHK2.openFlashcards ? 'fc' : 'q'}`}
              castle={activeMathHK2.castle}
              initialShowFlashcards={activeMathHK2.openFlashcards}
              onExit={() => {
                setActiveMathHK2(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCompleteCastle={handleMathHK2Complete}
            />
          ) : activeVietnameseUnit ? (
            <VietnameseSession
              key={activeVietnameseUnit.id}
              unit={activeVietnameseUnit}
              onExit={() => {
                setActiveVietnameseUnit(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCompleteUnit={handleVietnameseComplete}
            />
          ) : activePractice ? (
            <PracticeSession
              key={
                activePractice.mistakeReview
                  ? `mistake-${activePractice.mistakeReview.title}-${Date.now()}`
                  : `${activePractice.planet?.id}-${activePractice.openFlashcards ? 'fc' : 'q'}`
              }
              planet={activePractice.planet}
              mistakeReview={activePractice.mistakeReview}
              initialShowFlashcards={activePractice.openFlashcards}
              progress={progress}
              onSwitchPlanet={(p) => handleStartPlanet(p, false)}
              onExit={() => setActivePractice(null)}
              onOpenRewards={() => handleNavChange('dinos')}
              onCompletePlanet={handlePracticeComplete}
              onCompleteMistakeReview={handleMistakeReviewComplete}
            />
          ) : activeTab === 'map' ? (
            selectedSubject === null ? (
              <HomeSubjectsView
                progress={progress}
                onSelectSubject={handleSelectSubject}
                onOpenRewards={() => handleNavChange('dinos')}
                onToggleSound={handleToggleSfx}
                onOpenSettings={() => setSettingsOpen(true)}
              />
            ) : (
              <SubjectDetailView
                subjectId={selectedSubject}
                activeTab={selectedSubjectTab}
                onChangeTab={setSelectedSubjectTab}
                onBack={() => {
                  setIsMathExamRunning(false);
                  setSelectedSubject(null);
                  setSelectedSubjectTab(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                progress={progress}
                onStartPlanet={handleStartPlanet}
                onStartMathHK2Castle={handleStartMathHK2Castle}
                onStartVietnameseUnit={handleStartVietnameseUnit}
                onStartEnglishUnit={handleStartEnglishUnit}
                onStartScienceLesson={handleStartScienceLesson}
                onFinishExam={handleExamFinish}
                onStartMistakeReview={handleStartMistakeReview}
                onExamRunningChange={setIsMathExamRunning}
                onSwitchToMath={() => {
                  setIsMathExamRunning(false);
                  setSelectedSubject('math');
                  setSelectedSubjectTab(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )
          ) : activeTab === 'review-hk1' ? (
            <ReviewExamHK1Hub
              progress={progress}
              onStartVnExam={handleStartReviewVnExam}
              onStartMathExam={handleStartReviewMathExam}
            />
          ) : activeTab === 'dinos' ? (
            <DinoCollectionView
              progress={progress}
              onOpenGachaBox={handleOpenGachaBox}
              onBuyRoomItem={handleBuyRoomItem}
              onToggleRoomItem={handleToggleRoomItem}
              onRedeemVoucher={handleRedeemVoucher}
              onMarkVoucherFulfilled={handleMarkVoucherFulfilled}
              onEquipTitle={handleEquipTitle}
            />
          ) : (
            <ProgressView
              progress={progress}
              onStartPlanet={handleStartPlanet}
              onStartMistakeReview={handleStartMistakeReview}
              onStartExam={handleOpenMathExam}
              onOpenRewards={() => handleNavChange('dinos')}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>

        {/* MOBILE BOTTOM TAB BAR */}
        {showMobileBottomNav && (
          <nav
            className={`md:hidden fixed bottom-0 left-0 right-0 z-40 ${themeConfig.headerBg} backdrop-blur-md border-t ${themeConfig.headerBorder} pb-safe transition-colors`}
            aria-label="Thanh điều hướng di động"
          >
            <div className="grid grid-cols-4 h-16 items-center">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavChange(item.id)}
                    className={`min-h-[48px] px-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                      isActive ? themeConfig.accentText : 'text-[#6E4E66]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-tight whitespace-nowrap truncate max-w-full">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* FIRST-LAUNCH WELCOME OR PERSONALIZATION SETTINGS MODAL */}
        <PersonalizationModal
          open={settingsOpen || (welcomeOpen && lockStage === 'hidden')}
          mode={settingsOpen ? 'settings' : 'welcome'}
          onClose={() => {
            setSettingsOpen(false);
            setWelcomeOpen(false);
          }}
          license={license}
          remainingMs={remainingTrialMs}
          onAttemptUnlock={handleAttemptUnlock}
          onOpenAdminPanel={() => setAdminOpen(true)}
          onOpenQrDialog={() => {
            setLockPreviewMode(true);
            setLockStage('locked');
          }}
        />

        {/* 3-SECOND COUNTDOWN OVERLAY + CUTE ZALO QR LOCK DIALOG */}
        <TrialLockSystem
          stage={lockStage}
          canDismiss={lockPreviewMode || !isRealExpired}
          onCountdownFinish={handleCountdownFinish}
          onDismiss={() => {
            if (!isRealExpired) {
              setLockPreviewMode(false);
              setLockStage('hidden');
            }
          }}
          license={license}
          onAttemptUnlock={handleAttemptUnlock}
          onOpenAdminPanel={() => setAdminOpen(true)}
        />

        {/* ADMIN TOOLS MODAL (ADMIN0346) */}
        <AdminToolsModal
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          license={license}
          remainingMs={remainingTrialMs}
          onPreviewCountdown={() => {
            setLockPreviewMode(true);
            setLockStage('countdown');
          }}
          onTest59Min={() => {
            const next = adminSetRemainingMinutes(license, 59);
            setLicense(next);
            setRemainingTrialMs(getRemainingTrialMs(next));
            setLockPreviewMode(false);
            setLockStage('hidden');
          }}
          onReset5Days={() => {
            const next = adminResetFullTrial(license);
            setLicense(next);
            setRemainingTrialMs(getRemainingTrialMs(next));
            setLockPreviewMode(false);
            setLockStage('hidden');
          }}
          onUnlockThisDevice={() => {
            const next = adminUnlockCurrentDevice(license);
            setLicense(next);
            setRemainingTrialMs(0);
            setLockPreviewMode(false);
            setLockStage('hidden');
          }}
          onExpireRealNow={() => {
            const next = adminExpireTrialNow(license);
            setLicense(next);
            setRemainingTrialMs(0);
            setLockPreviewMode(false);
            setSettingsOpen(false);
            setWelcomeOpen(false);
            setLockStage('countdown');
          }}
        />

        {/* OFFLINE MODE INDICATOR */}
        <OfflineIndicator />
      </div>
      <Analytics />
    </OutfitProvider>
  );
}
