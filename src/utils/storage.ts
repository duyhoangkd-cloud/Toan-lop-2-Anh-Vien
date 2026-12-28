import {
  ButChiProgress,
  CastleRoomItemId,
  ExamHistoryItem,
  GachaStickerItem,
  MistakeTopicRecord,
  ParentVoucherItem,
  PlanetId,
  RedeemedVoucher,
  RobotOutfitId,
  TitleBadgeId,
} from '../types';
import { drawRandomGachaSticker, GACHA_BOX_COST } from '../data/rewards';

const STORAGE_KEY = 'anhvien_math2_space_dino_v1';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateKey(base: Date = new Date()): string {
  const prev = new Date(base);
  prev.setDate(prev.getDate() - 1);
  return getLocalDateKey(prev);
}

export function recordStudyDayActivity(prev: ButChiProgress): ButChiProgress {
  const today = getLocalDateKey();
  if (prev.lastStudyDate === today) {
    const hasToday = prev.studyDaysHistory.includes(today);
    if (hasToday && prev.studyStreak >= 1) return prev;
    return {
      ...prev,
      studyStreak: Math.max(1, prev.studyStreak),
      longestStreak: Math.max(prev.longestStreak, Math.max(1, prev.studyStreak)),
      studyDaysHistory: hasToday
        ? prev.studyDaysHistory
        : [...prev.studyDaysHistory, today].slice(-30),
    };
  }

  const yesterday = getYesterdayDateKey();
  const nextStreak = prev.lastStudyDate === yesterday ? prev.studyStreak + 1 : 1;
  const nextLongest = Math.max(prev.longestStreak, nextStreak);
  const nextHistory = Array.from(new Set([...prev.studyDaysHistory, today])).slice(-30);

  return {
    ...prev,
    studyStreak: nextStreak,
    longestStreak: nextLongest,
    lastStudyDate: today,
    studyDaysHistory: nextHistory,
  };
}

export const DEFAULT_PROGRESS: ButChiProgress = {
  totalStars: 0,
  goldStars: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestCombo: 0,
  unlockedDinos: [],
  unlockedStickers: [],
  equippedStickerId: null,
  unlockedOutfits: ['classic'],
  equippedOutfitId: 'classic',
  gachaStickers: {},
  gachaBoxesOpened: 0,
  ownedRoomItems: [],
  placedRoomItems: [],
  redeemedVouchers: [],
  studyStreak: 0,
  longestStreak: 0,
  lastStudyDate: null,
  studyDaysHistory: [],
  equippedTitleId: null,
  mistakeLog: {},
  planetStats: {},
  mathHK2Stats: {},
  vietnameseStats: {},
  englishStats: {},
  scienceStats: {},
  reviewExamHK1Stats: {},
  examHistory: [],
  soundEnabled: true,
  musicEnabled: true,
};

export function loadProgress(): ButChiProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<ButChiProgress>;
    const totalStars = typeof parsed.totalStars === 'number' ? parsed.totalStars : 0;
    // Migrate existing players smoothly: keep their exact goldStars intact!
    const goldStars =
      typeof parsed.goldStars === 'number' ? parsed.goldStars : totalStars;
    const unlockedOutfits: RobotOutfitId[] = Array.isArray(parsed.unlockedOutfits)
      ? Array.from(new Set<RobotOutfitId>(['classic', ...parsed.unlockedOutfits]))
      : ['classic'];

    const ownedRoomItems: CastleRoomItemId[] = Array.isArray(parsed.ownedRoomItems)
      ? parsed.ownedRoomItems
      : [];
    const placedRoomItems: CastleRoomItemId[] = Array.isArray(parsed.placedRoomItems)
      ? parsed.placedRoomItems.filter((id) => ownedRoomItems.includes(id))
      : ownedRoomItems;

    // Preserve daily streak cleanly & check if streak expired (>1 day gap)
    const today = getLocalDateKey();
    const yesterday = getYesterdayDateKey();
    let studyStreak = typeof parsed.studyStreak === 'number' ? parsed.studyStreak : 0;
    let lastStudyDate = typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null;
    let studyDaysHistory = Array.isArray(parsed.studyDaysHistory)
      ? parsed.studyDaysHistory
      : [];

    // Smooth migration if student already answered questions before streak feature was added
    if (!lastStudyDate && (parsed.totalAnswered ?? 0) > 0) {
      studyStreak = 1;
      lastStudyDate = today;
      studyDaysHistory = [today];
    } else if (lastStudyDate && lastStudyDate !== today && lastStudyDate !== yesterday) {
      studyStreak = 0;
    }

    const longestStreak = Math.max(
      typeof parsed.longestStreak === 'number' ? parsed.longestStreak : 0,
      studyStreak
    );

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      totalStars,
      goldStars,
      unlockedOutfits,
      equippedOutfitId: parsed.equippedOutfitId ?? 'classic',
      unlockedStickers: Array.isArray(parsed.unlockedStickers)
        ? parsed.unlockedStickers
        : [],
      equippedStickerId: parsed.equippedStickerId ?? null,
      gachaStickers:
        parsed.gachaStickers && typeof parsed.gachaStickers === 'object'
          ? parsed.gachaStickers
          : {},
      gachaBoxesOpened:
        typeof parsed.gachaBoxesOpened === 'number' ? parsed.gachaBoxesOpened : 0,
      ownedRoomItems,
      placedRoomItems,
      redeemedVouchers: Array.isArray(parsed.redeemedVouchers)
        ? parsed.redeemedVouchers
        : [],
      studyStreak,
      longestStreak,
      lastStudyDate,
      studyDaysHistory,
      equippedTitleId: parsed.equippedTitleId ?? null,
      mistakeLog: parsed.mistakeLog ?? {},
      planetStats: parsed.planetStats ?? {},
      mathHK2Stats:
        parsed.mathHK2Stats && typeof parsed.mathHK2Stats === 'object'
          ? parsed.mathHK2Stats
          : {},
      vietnameseStats:
        parsed.vietnameseStats && typeof parsed.vietnameseStats === 'object'
          ? parsed.vietnameseStats
          : {},
      englishStats:
        parsed.englishStats && typeof parsed.englishStats === 'object'
          ? parsed.englishStats
          : {},
      scienceStats:
        parsed.scienceStats && typeof parsed.scienceStats === 'object'
          ? parsed.scienceStats
          : {},
      reviewExamHK1Stats:
        parsed.reviewExamHK1Stats && typeof parsed.reviewExamHK1Stats === 'object'
          ? parsed.reviewExamHK1Stats
          : {},
      unlockedDinos: Array.isArray(parsed.unlockedDinos) ? parsed.unlockedDinos : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      musicEnabled:
        typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : true,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: ButChiProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors in restricted sandboxes
  }
}

export function makeMistakeKey(planetId: PlanetId, topicTag: string): string {
  return `${planetId}::${topicTag}`;
}

export function addMistakeEntries(
  prevLog: Record<string, MistakeTopicRecord>,
  entries: { planetId: PlanetId; topicTag: string }[]
): Record<string, MistakeTopicRecord> {
  if (entries.length === 0) return prevLog;
  const next = { ...prevLog };
  const nowISO = new Date().toISOString();
  for (const e of entries) {
    const key = makeMistakeKey(e.planetId, e.topicTag);
    const existing = next[key];
    next[key] = {
      key,
      planetId: e.planetId,
      topicTag: e.topicTag,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      lastMissedISO: nowISO,
    };
  }
  return next;
}

export function recordPracticeResult(
  prev: ButChiProgress,
  planetId: PlanetId,
  correctCount: number,
  totalCount: number,
  maxStreak: number,
  streakBonusStars: number,
  missedTopics: { planetId: PlanetId; topicTag: string }[],
  dinoToUnlock?: string
): {
  next: ButChiProgress;
  earnedStars: number;
  goldStarsAwarded: number;
  newlyUnlockedDino: string | null;
} {
  const ratio = totalCount > 0 ? correctCount / totalCount : 0;
  const earnedStars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio >= 0.4 ? 1 : 0;
  const planetGold = earnedStars === 3 ? 5 : earnedStars === 2 ? 3 : earnedStars === 1 ? 2 : 1;
  const goldStarsAwarded = planetGold + streakBonusStars;

  const existing = prev.planetStats[planetId] ?? {
    attempted: 0,
    correct: 0,
    stars: 0,
    sessionsCompleted: 0,
    bestStreak: 0,
  };

  let newlyUnlockedDino: string | null = null;
  const nextDinos = [...prev.unlockedDinos];
  if (dinoToUnlock && earnedStars >= 1 && !nextDinos.includes(dinoToUnlock)) {
    nextDinos.push(dinoToUnlock);
    newlyUnlockedDino = dinoToUnlock;
  }

  const nextMistakeLog = addMistakeEntries(prev.mistakeLog, missedTopics);

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + correctCount,
    totalAnswered: prev.totalAnswered + totalCount,
    bestCombo: Math.max(prev.bestCombo, maxStreak),
    unlockedDinos: nextDinos,
    mistakeLog: nextMistakeLog,
    planetStats: {
      ...prev.planetStats,
      [planetId]: {
        attempted: existing.attempted + totalCount,
        correct: existing.correct + correctCount,
        stars: Math.max(existing.stars, earnedStars),
        sessionsCompleted: existing.sessionsCompleted + 1,
        bestStreak: Math.max(existing.bestStreak, maxStreak),
      },
    },
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded, newlyUnlockedDino };
}

export function recordVietnameseResult(
  prev: ButChiProgress,
  unitId: string,
  completedQuestions: number,
  totalQuestions: number
): {
  next: ButChiProgress;
  earnedStars: number;
  goldStarsAwarded: number;
} {
  const ratio = totalQuestions > 0 ? completedQuestions / totalQuestions : 0;
  const earnedStars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : ratio >= 0.25 ? 1 : 0;
  const goldStarsAwarded = earnedStars === 3 ? 5 : earnedStars === 2 ? 3 : earnedStars === 1 ? 2 : 1;

  const existing = prev.vietnameseStats[unitId] ?? {
    completedQuestions: 0,
    totalQuestions,
    stars: 0,
    sessionsCompleted: 0,
  };

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + completedQuestions,
    totalAnswered: prev.totalAnswered + totalQuestions,
    vietnameseStats: {
      ...prev.vietnameseStats,
      [unitId]: {
        completedQuestions: Math.max(existing.completedQuestions, completedQuestions),
        totalQuestions,
        stars: Math.max(existing.stars, earnedStars),
        sessionsCompleted: existing.sessionsCompleted + 1,
      },
    },
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded };
}

export function recordEnglishResult(
  prev: ButChiProgress,
  unitId: string,
  completedQuestions: number,
  totalQuestions: number
): {
  next: ButChiProgress;
  earnedStars: number;
  goldStarsAwarded: number;
} {
  const ratio = totalQuestions > 0 ? completedQuestions / totalQuestions : 0;
  const earnedStars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : ratio >= 0.25 ? 1 : 0;
  const goldStarsAwarded = earnedStars === 3 ? 5 : earnedStars === 2 ? 3 : earnedStars === 1 ? 2 : 1;

  const existing = prev.englishStats?.[unitId] ?? {
    completedQuestions: 0,
    totalQuestions,
    stars: 0,
    sessionsCompleted: 0,
  };

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + completedQuestions,
    totalAnswered: prev.totalAnswered + totalQuestions,
    englishStats: {
      ...(prev.englishStats ?? {}),
      [unitId]: {
        completedQuestions: Math.max(existing.completedQuestions, completedQuestions),
        totalQuestions,
        stars: Math.max(existing.stars, earnedStars),
        sessionsCompleted: existing.sessionsCompleted + 1,
      },
    },
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded };
}

export function recordMathHK2Result(
  prev: ButChiProgress,
  castleId: string,
  correctCount: number,
  totalQuestions: number
): {
  next: ButChiProgress;
  earnedStars: number;
  goldStarsAwarded: number;
} {
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const earnedStars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio >= 0.4 ? 1 : 0;
  const goldStarsAwarded = earnedStars === 3 ? 5 : earnedStars === 2 ? 3 : earnedStars === 1 ? 2 : 1;

  const existing = prev.mathHK2Stats?.[castleId] ?? {
    bestCorrect: 0,
    totalQuestions,
    stars: 0,
    sessionsCompleted: 0,
  };

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + correctCount,
    totalAnswered: prev.totalAnswered + totalQuestions,
    mathHK2Stats: {
      ...(prev.mathHK2Stats ?? {}),
      [castleId]: {
        bestCorrect: Math.max(existing.bestCorrect, correctCount),
        totalQuestions,
        stars: Math.max(existing.stars, earnedStars),
        sessionsCompleted: existing.sessionsCompleted + 1,
      },
    },
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded };
}

export function recordScienceResult(
  prev: ButChiProgress,
  lessonId: string,
  completedQuestions: number,
  totalQuestions: number
): {
  next: ButChiProgress;
  earnedStars: number;
  goldStarsAwarded: number;
} {
  const ratio = totalQuestions > 0 ? completedQuestions / totalQuestions : 0;
  const earnedStars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : ratio >= 0.25 ? 1 : 0;
  const goldStarsAwarded =
    earnedStars === 3 ? 5 : earnedStars === 2 ? 3 : earnedStars === 1 ? 2 : 1;

  const existing = prev.scienceStats?.[lessonId] ?? {
    completedQuestions: 0,
    totalQuestions,
    stars: 0,
    sessionsCompleted: 0,
  };

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + completedQuestions,
    totalAnswered: prev.totalAnswered + totalQuestions,
    scienceStats: {
      ...(prev.scienceStats ?? {}),
      [lessonId]: {
        completedQuestions: Math.max(existing.completedQuestions, completedQuestions),
        totalQuestions,
        stars: Math.max(existing.stars, earnedStars),
        sessionsCompleted: existing.sessionsCompleted + 1,
      },
    },
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded };
}

export function recordMistakeReviewResult(
  prev: ButChiProgress,
  correctCount: number,
  totalCount: number,
  maxStreak: number,
  streakBonusStars: number,
  masteredKeys: string[],
  stillMissedTopics: { planetId: PlanetId; topicTag: string }[]
): {
  next: ButChiProgress;
  earnedStars: number;
  goldStarsAwarded: number;
} {
  const ratio = totalCount > 0 ? correctCount / totalCount : 0;
  const earnedStars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
  const goldStarsAwarded = earnedStars + 1 + streakBonusStars;

  const updatedLog: Record<string, MistakeTopicRecord> = { ...prev.mistakeLog };
  for (const key of masteredKeys) {
    const rec = updatedLog[key];
    if (!rec) continue;
    if (rec.wrongCount <= 1) {
      delete updatedLog[key];
    } else {
      updatedLog[key] = { ...rec, wrongCount: rec.wrongCount - 1 };
    }
  }
  const finalLog = addMistakeEntries(updatedLog, stillMissedTopics);

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + correctCount,
    totalAnswered: prev.totalAnswered + totalCount,
    bestCombo: Math.max(prev.bestCombo, maxStreak),
    mistakeLog: finalLog,
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded };
}

export function recordExamResult(
  prev: ButChiProgress,
  item: ExamHistoryItem,
  perPlanetDelta: Record<string, { attempted: number; correct: number }>,
  missedTopics: { planetId: PlanetId; topicTag: string }[]
): { next: ButChiProgress; newlyUnlockedRex: boolean; goldStarsAwarded: number } {
  const nextStats = { ...prev.planetStats };
  for (const [pid, delta] of Object.entries(perPlanetDelta)) {
    const existing = nextStats[pid] ?? {
      attempted: 0,
      correct: 0,
      stars: 0,
      sessionsCompleted: 0,
      bestStreak: 0,
    };
    nextStats[pid] = {
      ...existing,
      attempted: existing.attempted + delta.attempted,
      correct: existing.correct + delta.correct,
    };
  }

  const goldStarsAwarded = item.scoreTen >= 9 ? 8 : item.scoreTen >= 7 ? 5 : 3;
  const nextDinos = [...prev.unlockedDinos];
  let newlyUnlockedRex = false;
  if (item.scoreTen >= 7 && !nextDinos.includes('dino-trex')) {
    nextDinos.push('dino-trex');
    newlyUnlockedRex = true;
  }

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + item.correctCount,
    totalAnswered: prev.totalAnswered + item.totalQuestions,
    unlockedDinos: nextDinos,
    mistakeLog: addMistakeEntries(prev.mistakeLog, missedTopics),
    planetStats: nextStats,
    examHistory: [item, ...prev.examHistory].slice(0, 15),
  });

  saveProgress(next);
  return { next, newlyUnlockedRex, goldStarsAwarded };
}

export function recordReviewExamHK1Result(
  prev: ButChiProgress,
  examId: string,
  score: number,
  maxScore: number,
  extra?: { readScore?: number; writeScore?: number }
): { next: ButChiProgress; earnedStars: number; goldStarsAwarded: number } {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  const earnedStars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
  const goldStarsAwarded = ratio >= 0.9 ? 8 : ratio >= 0.7 ? 5 : 3;

  const existing = prev.reviewExamHK1Stats?.[examId];
  const nextStat = {
    bestScore: Math.max(existing?.bestScore ?? 0, score),
    maxScore,
    bestReadScore:
      extra?.readScore !== undefined
        ? Math.max(existing?.bestReadScore ?? 0, extra.readScore)
        : existing?.bestReadScore,
    bestWriteScore:
      extra?.writeScore !== undefined
        ? Math.max(existing?.bestWriteScore ?? 0, extra.writeScore)
        : existing?.bestWriteScore,
    attempts: (existing?.attempts ?? 0) + 1,
    lastCompletedISO: new Date().toISOString(),
  };

  const next = recordStudyDayActivity({
    ...prev,
    totalStars: prev.totalStars + goldStarsAwarded,
    goldStars: prev.goldStars + goldStarsAwarded,
    totalCorrect: prev.totalCorrect + Math.round(score),
    totalAnswered: prev.totalAnswered + Math.round(maxScore),
    reviewExamHK1Stats: {
      ...(prev.reviewExamHK1Stats ?? {}),
      [examId]: nextStat,
    },
  });

  saveProgress(next);
  return { next, earnedStars, goldStarsAwarded };
}

/** TAB 1: Open 1 Gacha Surprise Box for 5 Gold Stars */
export function openGachaBoxReward(
  prev: ButChiProgress
): {
  next: ButChiProgress;
  drawn: GachaStickerItem;
  isDuplicate: boolean;
  luckyRefund: number;
} | null {
  if (prev.goldStars < GACHA_BOX_COST) return null;
  const drawn = drawRandomGachaSticker(prev.gachaStickers);
  const existingCount = prev.gachaStickers[drawn.id] ?? 0;
  const isDuplicate = existingCount > 0;
  // Friendly +1 lucky star refund when pulling a duplicate so Ánh Viên always feels happy
  const luckyRefund = isDuplicate ? 1 : 0;

  const next: ButChiProgress = {
    ...prev,
    goldStars: prev.goldStars - GACHA_BOX_COST + luckyRefund,
    gachaBoxesOpened: prev.gachaBoxesOpened + 1,
    gachaStickers: {
      ...prev.gachaStickers,
      [drawn.id]: existingCount + 1,
    },
  };
  saveProgress(next);
  return { next, drawn, isDuplicate, luckyRefund };
}

/** TAB 2: Purchase a Castle Room Furniture / Pet item and place it automatically */
export function buyCastleRoomItem(
  prev: ButChiProgress,
  itemId: CastleRoomItemId,
  cost: number
): ButChiProgress | null {
  if (prev.ownedRoomItems.includes(itemId) || prev.goldStars < cost) return null;
  const next: ButChiProgress = {
    ...prev,
    goldStars: prev.goldStars - cost,
    ownedRoomItems: [...prev.ownedRoomItems, itemId],
    placedRoomItems: Array.from(new Set([...prev.placedRoomItems, itemId])),
  };
  saveProgress(next);
  return next;
}

/** TAB 2: Toggle displaying an owned item in Melody's room */
export function toggleCastleRoomItem(
  prev: ButChiProgress,
  itemId: CastleRoomItemId
): ButChiProgress {
  if (!prev.ownedRoomItems.includes(itemId)) return prev;
  const isPlaced = prev.placedRoomItems.includes(itemId);
  const next: ButChiProgress = {
    ...prev,
    placedRoomItems: isPlaced
      ? prev.placedRoomItems.filter((id) => id !== itemId)
      : [...prev.placedRoomItems, itemId],
  };
  saveProgress(next);
  return next;
}

/** TAB 3: Redeem a real-world parent privilege voucher */
export function redeemParentVoucher(
  prev: ButChiProgress,
  voucher: ParentVoucherItem
): { next: ButChiProgress; ticket: RedeemedVoucher } | null {
  if (prev.goldStars < voucher.cost) return null;
  const codeNum = String(Math.floor(1000 + Math.random() * 9000));
  const ticket: RedeemedVoucher = {
    id: `tkt-${Date.now()}-${codeNum}`,
    voucherId: voucher.id,
    title: voucher.title,
    cost: voucher.cost,
    ticketCode: `AV-${codeNum}`,
    redeemedAtISO: new Date().toISOString(),
    fulfilled: false,
  };
  const next: ButChiProgress = {
    ...prev,
    goldStars: prev.goldStars - voucher.cost,
    redeemedVouchers: [ticket, ...prev.redeemedVouchers].slice(0, 30),
  };
  saveProgress(next);
  return { next, ticket };
}

/** TAB 3: Parents click "Đã trao quà" to stamp a redeemed voucher as fulfilled */
export function markVoucherFulfilled(
  prev: ButChiProgress,
  ticketId: string
): ButChiProgress {
  const nowISO = new Date().toISOString();
  const next: ButChiProgress = {
    ...prev,
    redeemedVouchers: prev.redeemedVouchers.map((t) =>
      t.id === ticketId && !t.fulfilled
        ? { ...t, fulfilled: true, fulfilledAtISO: nowISO }
        : t
    ),
  };
  saveProgress(next);
  return next;
}

/** Equip a title badge */
export function equipTitleBadge(
  prev: ButChiProgress,
  titleId: TitleBadgeId | null
): ButChiProgress {
  const next: ButChiProgress = {
    ...prev,
    equippedTitleId: titleId,
  };
  saveProgress(next);
  return next;
}

export function unlockStickerReward(
  prev: ButChiProgress,
  stickerId: string,
  cost: number
): ButChiProgress | null {
  if (prev.unlockedStickers.includes(stickerId) || prev.goldStars < cost) {
    return null;
  }
  const next: ButChiProgress = {
    ...prev,
    goldStars: prev.goldStars - cost,
    unlockedStickers: [...prev.unlockedStickers, stickerId],
    equippedStickerId: stickerId,
  };
  saveProgress(next);
  return next;
}

export function equipStickerReward(
  prev: ButChiProgress,
  stickerId: string | null
): ButChiProgress {
  const next: ButChiProgress = {
    ...prev,
    equippedStickerId: stickerId,
  };
  saveProgress(next);
  return next;
}

export function unlockOutfitReward(
  prev: ButChiProgress,
  outfitId: RobotOutfitId,
  cost: number
): ButChiProgress | null {
  if (prev.unlockedOutfits.includes(outfitId) || prev.goldStars < cost) {
    return null;
  }
  const next: ButChiProgress = {
    ...prev,
    goldStars: prev.goldStars - cost,
    unlockedOutfits: [...prev.unlockedOutfits, outfitId],
    equippedOutfitId: outfitId,
  };
  saveProgress(next);
  return next;
}

export function equipOutfitReward(
  prev: ButChiProgress,
  outfitId: RobotOutfitId
): ButChiProgress {
  if (!prev.unlockedOutfits.includes(outfitId)) return prev;
  const next: ButChiProgress = {
    ...prev,
    equippedOutfitId: outfitId,
  };
  saveProgress(next);
  return next;
}
