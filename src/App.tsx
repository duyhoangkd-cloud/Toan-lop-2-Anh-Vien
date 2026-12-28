import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Castle,
  ClipboardCheck,
  Crown,
  Gift,
  Hourglass,
  Music,
  Pause,
  Play,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import {
  ButChiProgress,
  CastleRoomItemId,
  ExamHistoryItem,
  NavTab,
  ParentVoucherItem,
  PlanetConfig,
  PlanetId,
  TitleBadgeId,
} from './types';
import {
  buyCastleRoomItem,
  DEFAULT_PROGRESS,
  equipTitleBadge,
  loadProgress,
  markVoucherFulfilled,
  openGachaBoxReward,
  recordExamResult,
  recordMistakeReviewResult,
  recordPracticeResult,
  redeemParentVoucher,
  saveProgress,
  toggleCastleRoomItem,
} from './utils/storage';
import { getStickerById } from './data/rewards';
import { soundEngine } from './utils/sound';
import { OutfitProvider } from './context/OutfitContext';
import { SpaceMapView } from './components/SpaceMapView';
import { MistakeReviewConfig, PracticeSession } from './components/PracticeSession';
import { MockExamView } from './components/MockExamView';
import { DinoCollectionView } from './components/DinoCollectionView';
import { ProgressView } from './components/ProgressView';
import { RestReminderModal } from './components/RestReminderModal';
import { StickerArt } from './components/StickerArt';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallControls';

interface ActivePractice {
  planet?: PlanetConfig;
  mistakeReview?: MistakeReviewConfig;
  openFlashcards: boolean;
}

export default function App() {
  const [progress, setProgress] = useState<ButChiProgress>(() => {
    const loaded = loadProgress();
    soundEngine.setSfxEnabled(loaded.soundEnabled);
    soundEngine.setMusicEnabled(loaded.musicEnabled);
    return loaded;
  });

  // 20-minute eye-protection countdown cycle
  const STUDY_CYCLE_SECONDS = 20 * 60;
  const [activeTab, setActiveTab] = useState<NavTab>('map');
  const [activePractice, setActivePractice] = useState<ActivePractice | null>(null);
  const [studySecondsLeft, setStudySecondsLeft] = useState<number>(STUDY_CYCLE_SECONDS);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [timerMenuOpen, setTimerMenuOpen] = useState<boolean>(false);
  const [audioMenuOpen, setAudioMenuOpen] = useState<boolean>(false);
  const [restModalOpen, setRestModalOpen] = useState<boolean>(false);
  const timerMenuRef = useRef<HTMLDivElement | null>(null);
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

  // Automatic 15:00 countdown timer running immediately when app opens
  useEffect(() => {
    if (timerPaused || restModalOpen) return;
    if (studySecondsLeft <= 0) {
      soundEngine.playFlip();
      setRestModalOpen(true);
      setTimerMenuOpen(false);
      return;
    }
    const id = window.setInterval(() => {
      setStudySecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerPaused, restModalOpen, studySecondsLeft]);

  // Close timer or audio popover when clicking outside or pressing Escape
  useEffect(() => {
    if (!timerMenuOpen && !audioMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (timerMenuOpen && timerMenuRef.current && !timerMenuRef.current.contains(target)) {
        setTimerMenuOpen(false);
      }
      if (audioMenuOpen && audioMenuRef.current && !audioMenuRef.current.contains(target)) {
        setAudioMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTimerMenuOpen(false);
        setAudioMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [timerMenuOpen, audioMenuOpen]);

  const formattedStudyTimer = `${String(Math.floor(studySecondsLeft / 60)).padStart(
    2,
    '0'
  )}:${String(studySecondsLeft % 60).padStart(2, '0')}`;

  const handleToggleTimerPause = () => {
    soundEngine.playClick();
    setTimerPaused((p) => !p);
  };

  const handleResetStudyTimer = () => {
    soundEngine.playClick();
    setStudySecondsLeft(STUDY_CYCLE_SECONDS);
    setTimerPaused(false);
    setTimerMenuOpen(false);
  };

  const handleResumeAfterRest = () => {
    setRestModalOpen(false);
    setStudySecondsLeft(STUDY_CYCLE_SECONDS);
    setTimerPaused(false);
  };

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
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPlanet = (planet: PlanetConfig, openFlashcards: boolean) => {
    setActivePractice({ planet, openFlashcards });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMistakeReview = (
    title: string,
    targets: { planetId: PlanetId; topicTag: string }[]
  ) => {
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
    { id: 'map', label: 'Vương quốc', icon: Castle },
    { id: 'exam', label: 'Thi thử HK1', icon: ClipboardCheck },
    { id: 'dinos', label: 'Kho quà', icon: Gift },
    { id: 'progress', label: 'Tiến độ', icon: BarChart3 },
  ];

  const showMobileBottomNav = !activePractice;

  return (
    <OutfitProvider outfitId={progress.equippedOutfitId}>
      <div className="min-h-screen space-canvas flex flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 h-14 md:h-16 bg-[#FFF9FB]/95 backdrop-blur-md border-b border-[#F9C6D9]">
          <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2 md:gap-8">
            {/* Zone 1: Single-line Brand Wordmark + Crown / Equipped Sticker */}
            <button
              type="button"
              onClick={() => handleNavChange('map')}
              className="inline-flex items-center gap-1.5 sm:gap-2 font-display text-[15px] sm:text-xl font-extrabold text-[#3B2335] tracking-tight whitespace-nowrap shrink-0 hover:text-[#E11D74] transition-colors"
            >
              {equippedSticker ? (
                <StickerArt sticker={equippedSticker} unlocked size="sm" />
              ) : (
                <span className="w-8 h-8 rounded-xl bg-[#FFE4EE] border border-[#F9A8D4] text-[#E11D74] flex items-center justify-center shrink-0">
                  <Crown className="w-4 h-4 fill-[#FF85B3]" />
                </span>
              )}
              <span>Công Chúa Melody</span>
            </button>

            {/* Zone 2: Desktop Single-Line Navigation Links */}
            <nav
              className="hidden md:flex items-center gap-6 text-sm font-bold text-[#6E4E66]"
              aria-label="Điều hướng chính"
            >
              {navItems.map((item) => {
                const isActive = !activePractice && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavChange(item.id)}
                    className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                      isActive
                        ? 'text-[#BE185D] border-[#E11D74]'
                        : 'border-transparent hover:text-[#3B2335]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Install PWA + Spendable Gold Stars + Audio + 15:00 Countdown Timer */}
            <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
              <PWAInstallButton />
              <button
                type="button"
                onClick={() => handleNavChange('dinos')}
                className="min-h-[44px] px-2 sm:px-2.5 rounded-xl bg-[#FFF3C4]/80 hover:bg-[#FFF3C4] border border-[#FDE047] inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#92400E] tabular-nums whitespace-nowrap transition-colors"
                aria-label={`Công chúa Ánh Viên có ${progress.goldStars} sao vàng, chạm để đổi quà`}
                title="Chạm để đổi Huy hiệu & Tủ đồ Melody"
              >
                <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                {progress.goldStars}
              </button>

              {/* Dual Audio Control Popover */}
              <div className="relative" ref={audioMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTimerMenuOpen(false);
                    setAudioMenuOpen((open) => !open);
                  }}
                  aria-expanded={audioMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Cài đặt Nhạc nền và Hiệu ứng âm thanh"
                  title="Bật / tắt Nhạc nền và Hiệu ứng âm thanh"
                  className="relative min-w-[40px] sm:min-w-[44px] min-h-[44px] rounded-xl text-[#6E4E66] hover:bg-[#FFE4EE] flex items-center justify-center transition-colors"
                >
                  {progress.soundEnabled || progress.musicEnabled ? (
                    <Volume2 className="w-5 h-5 text-[#E11D74]" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-[#A78B9F]" />
                  )}
                  {progress.musicEnabled && (
                    <span
                      className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#F59E0B] ring-2 ring-[#FFF9FB]"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {audioMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 bg-[#FFF9FB] border border-[#F9C6D9] rounded-2xl shadow-lg p-2.5 space-y-1.5 z-50 animate-pop"
                  >
                    <div className="px-2.5 py-1 text-xs font-bold text-[#6E4E66]">
                      Âm thanh Vương Quốc Kẹo Ngọt
                    </div>

                    <button
                      type="button"
                      role="menuitemcheckbox"
                      aria-checked={progress.musicEnabled}
                      onClick={handleToggleMusic}
                      className="w-full min-h-[48px] px-2.5 py-2 rounded-xl hover:bg-[#FFE4EE]/70 flex items-center justify-between gap-2.5 text-left transition-colors"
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
                            ? 'bg-[#E11D74] justify-end'
                            : 'bg-[#E5D3DF] justify-start'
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
                      className="w-full min-h-[48px] px-2.5 py-2 rounded-xl hover:bg-[#FFE4EE]/70 flex items-center justify-between gap-2.5 text-left transition-colors"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-[#FFE4EE] text-[#BE185D] flex items-center justify-center shrink-0">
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
                            ? 'bg-[#E11D74] justify-end'
                            : 'bg-[#E5D3DF] justify-start'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Live 15:00 Countdown Timer with Pause/Resume & Reset Popover */}
              <div className="relative" ref={timerMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setAudioMenuOpen(false);
                    setTimerMenuOpen((open) => !open);
                  }}
                  aria-expanded={timerMenuOpen}
                  aria-haspopup="menu"
                  aria-label={`Đồng hồ buổi học bảo vệ mắt còn ${formattedStudyTimer}`}
                  title="Bấm để Tạm dừng, Tiếp tục hoặc Đặt lại đồng hồ 20 phút"
                  className={`min-h-[44px] px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-mono font-bold tabular-nums inline-flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap transition-colors border ${
                    timerPaused
                      ? 'bg-[#FFF3C4] hover:bg-[#FDE68A] text-[#92400E] border-[#FCD34D]'
                      : studySecondsLeft <= 60
                      ? 'bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#BE123C] border-[#FDA4AF]'
                      : 'bg-[#F3E8FF] hover:bg-[#E9D5FF] text-[#6B21A8] border-[#DDD6FE]'
                  }`}
                >
                  <Hourglass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>{formattedStudyTimer}</span>
                </button>

                {timerMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 bg-[#FFF9FB] border border-[#F9C6D9] rounded-2xl shadow-lg p-2 space-y-1 z-50 animate-pop"
                  >
                    <div className="px-3 py-1.5 text-xs font-semibold text-[#6E4E66]">
                      {timerPaused
                        ? 'Đồng hồ đang tạm dừng'
                        : 'Buổi học 20 phút bảo vệ mắt'}
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleToggleTimerPause}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl hover:bg-[#FFE4EE]/70 text-sm font-bold text-[#3B2335] inline-flex items-center gap-2.5 transition-colors"
                    >
                      {timerPaused ? (
                        <>
                          <Play className="w-4 h-4 text-[#E11D74]" />
                          Tiếp tục đếm ngược
                        </>
                      ) : (
                        <>
                          <Pause className="w-4 h-4 text-[#B45309]" />
                          Tạm dừng đồng hồ
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleResetStudyTimer}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl hover:bg-[#FFE4EE]/70 text-sm font-bold text-[#6E4E66] inline-flex items-center gap-2.5 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-[#7E22CE]" />
                      Đặt lại 20:00
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className={`flex-1 ${showMobileBottomNav ? 'pb-20 md:pb-10' : 'pb-10'}`}>
          {activePractice ? (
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
            <SpaceMapView
              progress={progress}
              onStartPlanet={handleStartPlanet}
              onOpenExam={() => handleNavChange('exam')}
            />
          ) : activeTab === 'exam' ? (
            <MockExamView
              onFinishExam={handleExamFinish}
              onReviewPlanet={(planet) => handleStartPlanet(planet, false)}
              onStartMistakeReview={handleStartMistakeReview}
              onExitToMap={() => handleNavChange('map')}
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
              onStartExam={() => handleNavChange('exam')}
              onOpenRewards={() => handleNavChange('dinos')}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>

        {/* MOBILE BOTTOM TAB BAR */}
        {showMobileBottomNav && (
          <nav
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFF9FB]/95 backdrop-blur-md border-t border-[#F9C6D9] pb-safe"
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
                    className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                      isActive ? 'text-[#E11D74]' : 'text-[#6E4E66]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                    <span className="text-[11px] font-bold tracking-tight whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* MELODY 15-MINUTE EYE-REST MODAL */}
        <RestReminderModal
          open={restModalOpen}
          onResumeStudy={handleResumeAfterRest}
        />

        {/* OFFLINE MODE INDICATOR */}
        <OfflineIndicator />
      </div>
      <Analytics />
    </OutfitProvider>
  );
}
