export type QuestionType = 'mcq' | 'input' | 'compare' | 'truefalse';

export type PlanetId =
  | 'planet-1'
  | 'planet-2'
  | 'planet-3'
  | 'planet-4'
  | 'planet-5'
  | 'planet-6'
  | 'hk2-1'
  | 'hk2-2'
  | 'hk2-3'
  | 'hk2-4';

export type RobotMood = 'happy' | 'celebrate' | 'thinking' | 'sleepy' | 'exam';

export type NavTab = 'map' | 'exam' | 'dinos' | 'progress';

export interface ClockVisual {
  kind: 'clock';
  hour: number; // 1..12
  minute: number; // 0..55
  showAngleArc?: boolean;
}

export interface AngleVisual {
  kind: 'angle';
  degrees: number; // 15..180
  vertexLabel: string;
  rayALabel: string;
  rayBLabel: string;
  showProtractor?: boolean;
  rotationOffset?: number;
}

export interface LinesVisual {
  kind: 'lines';
  relation: 'perpendicular' | 'parallel' | 'intersecting';
  labelA: string;
  labelB: string;
  showRightAngleMark?: boolean;
  tiltDeg?: number;
}

export interface ShapeVisual {
  kind: 'shape';
  shape: 'parallelogram' | 'rhombus' | 'rectangle' | 'square' | 'trapezoid';
  vertexLabels: [string, string, string, string];
  highlightParallel?: boolean;
  highlightDiagonals?: boolean;
  showEqualTicks?: boolean;
}

export interface BarChartVisual {
  kind: 'barchart';
  title: string;
  unit: string;
  bars: { label: string; value: number; color: string }[];
}

export interface NumberLineVisual {
  kind: 'number-line';
  start: number;
  step: number;
  count: number;
  highlightIndex?: number;
  missingIndex?: number;
  label?: string;
}

export interface PolylineVisual {
  kind: 'polyline';
  labels: string[];
  lengths: number[];
  unit: 'cm' | 'dm' | 'm';
}

export interface Geometry2DVisual {
  kind: 'geometry2d';
  variant:
    | 'collinear'
    | 'non-collinear'
    | 'line-vs-curve'
    | 'quadrilateral'
    | 'count-quads'
    | 'segment-ruler';
  points?: string[];
  rulerCm?: number;
  subLabel?: string;
}

export interface ScaleVisual {
  kind: 'scale';
  leftLabel: string;
  rightWeights: number[];
  tilt: 'balanced' | 'left-heavier' | 'right-heavier';
  rightLabel?: string;
}

export interface Solid3DVisual {
  kind: 'solid3d';
  solid: 'cylinder' | 'sphere' | 'cube' | 'cuboid';
  objectHint?: string;
}

export interface ArrowChainVisual {
  kind: 'arrow-chain';
  start: number;
  steps: { op: '+' | '-'; val: number }[];
}

export interface CalendarVisual {
  kind: 'calendar';
  month: number;
  daysInMonth: number;
  /** 0 = Thứ hai, 1 = Thứ ba, ..., 6 = Chủ nhật */
  startWeekday: number;
  highlightDay?: number;
}

export type ExamShapeFigureId =
  | 'tri-rect-x'
  | 'split-tri-6'
  | 'trap-left-diag'
  | 'inv-trap-diag'
  | 'trap-segments-8'
  | 'tri-cross-3'
  | 'trap-right-tri'
  | 'trap-mnp-collinear';

export interface ExamShapeVisual {
  kind: 'exam-shape';
  figureId: ExamShapeFigureId;
}

export interface SegmentSumVisual {
  kind: 'segment-sum';
  labels: [string, string, string];
  len1: number;
  len2: number;
  unit: 'cm' | 'dm';
}

export interface FlowerPuzzleVisual {
  kind: 'flower-puzzle';
  rose: number;
  daisy: number;
  sunflower: number;
}

export type MathVisualSpec =
  | ClockVisual
  | AngleVisual
  | LinesVisual
  | ShapeVisual
  | BarChartVisual
  | NumberLineVisual
  | PolylineVisual
  | Geometry2DVisual
  | ScaleVisual
  | Solid3DVisual
  | ArrowChainVisual
  | CalendarVisual
  | ExamShapeVisual
  | SegmentSumVisual
  | FlowerPuzzleVisual;

export interface SumDiffWalkthrough {
  kind: 'sum-diff';
  sum: number;
  diff: number;
  small: number;
  big: number;
  askBig: boolean;
  labelSmall: string;
  labelBig: string;
  unit: string;
}

export interface ConvenientAddWalkthrough {
  kind: 'convenient-add';
  a: number;
  b: number;
  c: number;
  roundSum: number;
  total: number;
}

export interface ThreeStepWalkthrough {
  kind: 'three-step';
  step1Title: string;
  step1Expr: string;
  step1Result: string;
  step2Title: string;
  step2Expr: string;
  step2Result: string;
  step3Title: string;
  step3Expr: string;
  step3Result: string;
  unit: string;
}

export interface AngleMeasureWalkthrough {
  kind: 'angle-measure';
  degrees: number;
  angleName: 'Góc nhọn' | 'Góc vuông' | 'Góc tù' | 'Góc bẹt';
  mode: 'protractor' | 'clock';
  hour?: number;
}

export interface UnitConvertWalkthrough {
  kind: 'unit-convert';
  category: 'mass' | 'area' | 'time' | 'century' | 'length';
  ladder: string[];
  fromUnit: string;
  toUnit: string;
  fromValue: number;
  extraValue?: number;
  extraUnit?: string;
  multiplierLabel: string;
  zerosToFly: number; // 1, 2, 3 (0 if non-power-of-10 like ×60 or century)
  convertedMain: number;
  finalResult: string;
  yearForCentury?: number;
  centuryNum?: number;
}

export interface VerticalCalcWalkthrough {
  kind: 'vertical-calc';
  op: '+' | '-';
  topNum: number;
  bottomNum: number;
  result: number;
}

export interface MakeTenWalkthrough {
  kind: 'make-ten';
  op: '+' | '-';
  a: number;
  b: number;
  part1: number;
  part2: number;
  result: number;
}

export interface MoreLessWalkthrough {
  kind: 'more-less';
  mode: 'more' | 'less' | 'diff';
  knownLabel: string;
  targetLabel: string;
  knownValue: number;
  diffValue: number;
  result: number;
  unit: string;
}

export interface PolylineSumWalkthrough {
  kind: 'polyline-sum';
  name: string;
  labels: string[];
  lengths: number[];
  unit: 'cm' | 'dm' | 'm';
  total: number;
}

export interface ConceptStepsWalkthrough {
  kind: 'concept-steps';
  title: string;
  steps: {
    heading: string;
    formula: string;
    narration: string;
  }[];
  visual?: MathVisualSpec;
}

export type WalkthroughSpec =
  | SumDiffWalkthrough
  | ConvenientAddWalkthrough
  | ThreeStepWalkthrough
  | AngleMeasureWalkthrough
  | UnitConvertWalkthrough
  | VerticalCalcWalkthrough
  | MakeTenWalkthrough
  | MoreLessWalkthrough
  | PolylineSumWalkthrough
  | ConceptStepsWalkthrough;

export interface MathQuestion {
  id: string;
  planetId: PlanetId;
  topicTag: string;
  type: QuestionType;
  prompt: string;
  /** For 'compare' questions: left and right expressions */
  compareLeft?: string;
  compareRight?: string;
  /** For 'mcq': 4 choices; for 'compare': ['<', '=', '>']; for 'truefalse': ['Đ', 'S'] */
  options?: string[];
  /** Canonical answer string (for input: digits without spaces; for mcq: option string; for compare: '<'|'='|'>'; for truefalse: 'Đ'|'S') */
  answer: string;
  /** Unit shown next to numeric input box, e.g., 'kg', 'dm²', 'con' */
  inputUnit?: string;
  /** Gentle step-by-step hint spoken by Robot */
  hint: string;
  /** Full clear explanation after answering or in Exam review */
  explanation: string;
  visual?: MathVisualSpec;
  walkthrough?: WalkthroughSpec;
}

export interface Flashcard {
  id: string;
  frontTitle: string;
  frontPrompt: string;
  backTitle: string;
  backTip: string;
  example: string;
}

export interface PlanetConfig {
  id: PlanetId;
  order: number;
  term: 1 | 2;
  name: string;
  shortName: string;
  subtitle: string;
  skills: string[];
  accentBg: string;
  accentText: string;
  accentBorder: string;
  planetColor: string;
  ringColor: string;
  dinoId: string;
  flashcards: Flashcard[];
}

export interface DinoReward {
  id: string;
  name: string;
  species: string;
  title: string;
  fact: string;
  unlockRequirement: string;
  planetId?: PlanetId | 'exam-hk1';
  imageUrl?: string;
  svgType?: 'stegosaurus' | 'pterodactyl' | 'ankylosaurus' | 'parasaurolophus';
  accentColor: string;
}

export interface PlanetStats {
  attempted: number;
  correct: number;
  stars: number; // 0..3 best stars earned on a session
  sessionsCompleted: number;
  bestStreak: number;
}

export interface ExamAnswerRecord {
  question: MathQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

export interface ExamHistoryItem {
  id: string;
  dateISO: string;
  totalQuestions: number;
  correctCount: number;
  scoreTen: number;
  durationSec: number;
  weakPlanetIds: PlanetId[];
}

export type RobotOutfitId =
  | 'classic'
  | 'dino-hood'
  | 'star-cape'
  | 'explorer-hat'
  | 'royal-crown'
  | 'galaxy-wizard';

export interface RobotOutfitItem {
  id: RobotOutfitId;
  name: string;
  description: string;
  cost: number; // Gold stars required (0 = free default)
  accentColor: string;
}

export interface DinoStickerItem {
  id: string;
  name: string;
  caption: string;
  cost: number;
  artType:
    | 'trex-star'
    | 'stego-rocket'
    | 'trike-math'
    | 'brachi-moon'
    | 'ptero-rainbow'
    | 'anky-crown'
    | 'cosmic-egg'
    | 'butchi-rocket';
  bgTint: string;
}

export interface MistakeTopicRecord {
  key: string; // `${planetId}::${topicTag}`
  planetId: PlanetId;
  topicTag: string;
  wrongCount: number;
  lastMissedISO: string;
}

export type GachaRarity = 'common' | 'rare' | 'super-rare';

export type GachaStickerArtId =
  | 'cake'
  | 'lollipop'
  | 'teddy'
  | 'macaron'
  | 'cupcake'
  | 'pinkcat'
  | 'bunnycloud'
  | 'starwand'
  | 'teaset'
  | 'unicorn'
  | 'castle'
  | 'melodycrown';

export interface GachaStickerItem {
  id: string;
  name: string;
  rarity: GachaRarity;
  caption: string;
  artId: GachaStickerArtId;
  bgTint: string;
}

export type CastleRoomItemId =
  | 'room-rug'
  | 'room-sofa'
  | 'room-teatable'
  | 'room-starlamp'
  | 'room-petcat'
  | 'room-rainbow'
  | 'room-bookshelf'
  | 'room-petunicorn';

export interface CastleRoomItem {
  id: CastleRoomItemId;
  name: string;
  category: 'Nội thất' | 'Trang trí' | 'Thú cưng';
  description: string;
  cost: number;
  accentColor: string;
}

export interface ParentVoucherItem {
  id: string;
  title: string;
  subtitle: string;
  cost: number;
  iconKind: 'tv' | 'icecream' | 'book' | 'park';
  accentFrom: string;
  accentTo: string;
}

export interface RedeemedVoucher {
  id: string;
  voucherId: string;
  title: string;
  cost: number;
  ticketCode: string;
  redeemedAtISO: string;
  fulfilled: boolean;
  fulfilledAtISO?: string;
}

export type TitleBadgeId = 'title-bunny' | 'title-princess' | 'title-queen';

export interface TitleBadgeConfig {
  id: TitleBadgeId;
  name: string;
  requirementText: string;
  accentColor: string;
  bgTint: string;
}

export interface ButChiProgress {
  totalStars: number;
  /** Spendable golden stars earned from planets, streaks, exams & mistake reviews */
  goldStars: number;
  totalCorrect: number;
  totalAnswered: number;
  bestCombo: number;
  unlockedDinos: string[];
  unlockedStickers: string[];
  equippedStickerId: string | null;
  unlockedOutfits: RobotOutfitId[];
  equippedOutfitId: RobotOutfitId;
  /** Tab 1: Gacha Surprise Box collected sticker counts (stickerId -> count) */
  gachaStickers: Record<string, number>;
  /** Total gacha boxes opened */
  gachaBoxesOpened: number;
  /** Tab 2: Castle Room furniture & pets owned */
  ownedRoomItems: CastleRoomItemId[];
  /** Tab 2: Currently displayed items inside Melody's room */
  placedRoomItems: CastleRoomItemId[];
  /** Tab 3: Real-world parent privilege vouchers redeemed by Ánh Viên */
  redeemedVouchers: RedeemedVoucher[];
  /** Daily diligent study streak */
  studyStreak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  studyDaysHistory: string[];
  /** Currently equipped title badge */
  equippedTitleId: TitleBadgeId | null;
  mistakeLog: Record<string, MistakeTopicRecord>;
  planetStats: Record<string, PlanetStats>;
  examHistory: ExamHistoryItem[];
  soundEnabled: boolean;
  musicEnabled: boolean;
}


