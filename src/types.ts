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

export type NavTab = 'map' | 'review-hk1' | 'dinos' | 'progress';

export type SubjectSubTab =
  | 'term-1'
  | 'term-2'
  | 'review-1'
  | 'review-2'
  | 'exam-1'
  | 'exam-2';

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
  category: 'Nội thất' | 'Trang trí' | 'Thú cưng' | 'Bạn đồng hành' | 'Thiết bị VIP';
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
  mathHK2Stats: Record<string, MathHK2SetStats>;
  vietnameseStats: Record<string, VietnameseUnitStats>;
  englishStats: Record<string, EnglishUnitStats>;
  scienceStats: Record<string, ScienceLessonStats>;
  reviewExamHK1Stats?: Record<string, ReviewExamHK1Stat>;
  examHistory: ExamHistoryItem[];
  soundEnabled: boolean;
  musicEnabled: boolean;
}

export interface ReviewExamHK1Stat {
  bestScore: number;
  maxScore: number;
  bestReadScore?: number;
  bestWriteScore?: number;
  attempts: number;
  lastCompletedISO: string;
}

export type VietnameseQuestionType =
  | 'mcq'
  | 'multi-mcq'
  | 'fill-blanks'
  | 'true-false-table'
  | 'word-select'
  | 'match'
  | 'group-sort'
  | 'sentence-order'
  | 'dictation'
  | 'open-voice';

export type VietnameseVisualId =
  | 'luong-the-vinh'
  | 'cay-si-gia'
  | 'bay-huou'
  | 'ho-san-moi'
  | 'hoa-giay'
  | 'xom-nho'
  | 'khong-khi-tet'
  | 'hoa-mi-hot'
  | 'bac-ho-vong-bac'
  | 'en-con-qua-song'
  | 'six-objects-sgk'
  | 'four-school-items'
  | 'three-animals-simile'
  | 'do-dac-trong-nha'
  | 'gio-ra-choi'
  | 'gia-dinh'
  | 'cham-soc-cay'
  | 'canh-dong-que'
  | 'truong-xanh-sach-dep'
  | 'song-huong'
  | 'cau-chuyen-bo-dua'
  | 'chim-hai-au'
  | 'cho-tet-to-he'
  | 'bien-xom-mien'
  | 'ga-me-dan-con'
  | 'co-va-lua';

export interface VietnameseReadingPassage {
  title: string;
  author?: string;
  paragraphs: string[];
  visualId?: VietnameseVisualId;
}

export interface VietnameseFillBlankItem {
  id: string;
  before: string;
  after: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  options?: string[];
  placeholder?: string;
}

export interface VietnameseTrueFalseRow {
  id: string;
  statement: string;
  answer: 'Đ' | 'S';
  explanation: string;
}

export interface VietnameseWordSelectRow {
  id: string;
  prefix?: string;
  /** Tokens shown as clickable chips (or plain punctuation if nonSelectable) */
  tokens: { text: string; isTarget?: boolean; nonSelectable?: boolean }[];
}

export interface VietnameseMatchPair {
  id: string;
  left: string;
  right: string;
}

export interface VietnameseGroupSortConfig {
  groups: { id: string; label: string }[];
  items: { text: string; groupId: string }[];
}

export interface VietnameseSentenceOrderRow {
  id: string;
  label?: string;
  /** Words in shuffled/given order from PDF */
  givenTokens: string[];
  /** Accepted canonical joined sentence(s) */
  correctSentence: string;
  /** Ordered sequence of tokens forming the canonical sentence */
  orderedTokens: string[];
}

export interface VietnameseQuestion {
  id: string;
  numberLabel: string;
  sectionLabel: string;
  type: VietnameseQuestionType;
  prompt: string;
  /** Optional subtitle or excerpt shown directly below prompt */
  excerpt?: string;
  visualId?: VietnameseVisualId;
  /** For mcq & multi-mcq */
  options?: { key: string; text: string }[];
  /** Canonical answer key(s) for mcq (length 1) or multi-mcq (length >= 1) */
  correctKeys?: string[];
  /** For fill-blanks */
  wordBank?: string[];
  blanks?: VietnameseFillBlankItem[];
  /** For true-false-table */
  tfRows?: VietnameseTrueFalseRow[];
  /** For word-select */
  wordSelectRows?: VietnameseWordSelectRow[];
  /** For match */
  matchPairs?: VietnameseMatchPair[];
  /** For group-sort */
  groupSort?: VietnameseGroupSortConfig;
  /** For sentence-order */
  sentenceOrderRows?: VietnameseSentenceOrderRow[];
  /** For dictation */
  dictationTitle?: string;
  dictationAuthor?: string;
  dictationLines?: string[];
  dictationPoem?: boolean;
  /** For open-voice & feedback */
  guidePrompts?: string[];
  methodHint: string;
  detailedSolution: string;
  sampleAnswers?: { title: string; content: string }[];
}

export interface VietnameseUnit {
  id: string;
  term: 1 | 2;
  /** Optional explicit sub-tab placement (defaults to term-1 / term-2) */
  category?: SubjectSubTab;
  /** Optional mock exam duration in minutes (shown when category is exam-1 / exam-2) */
  examDurationMinutes?: number;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  sourceLabel: string;
  symbol: string;
  visualId?: VietnameseVisualId;
  passage?: VietnameseReadingPassage;
  questions: VietnameseQuestion[];
}

export interface VietnameseUnitStats {
  completedQuestions: number;
  totalQuestions: number;
  stars: number; // 0..3
  sessionsCompleted: number;
}

export type EnglishIllustrationId =
  | 'pasta'
  | 'pizza'
  | 'popcorn'
  | 'noodles'
  | 'kite'
  | 'bike'
  | 'kitten'
  | 'puppy'
  | 'flying-kite'
  | 'riding-bike'
  | 'playing-kitten'
  | 'sail'
  | 'sun'
  | 'sea'
  | 'sand'
  | 'rainbow'
  | 'river'
  | 'road'
  | 'pond'
  | 'square'
  | 'circle'
  | 'question'
  | 'quiz'
  | 'box'
  | 'fox'
  | 'ox'
  | 'dog'
  | 'book'
  | 'jam'
  | 'jelly'
  | 'juice'
  | 'cake'
  | 'van'
  | 'car'
  | 'village'
  | 'volleyball'
  | 'football'
  | 'yogurt'
  | 'milk'
  | 'yams'
  | 'yo-yos'
  | 'spinning-top'
  | 'zoo'
  | 'zebra'
  | 'tiger'
  | 'monkey'
  | 'zebu'
  | 'sliding'
  | 'riding'
  | 'driving'
  | 'playing-football'
  | 'grapes'
  | 'table'
  | 'cake-on-table'
  | 'grapes-on-table'
  | 'apple-on-table'
  | 'bananas-on-table'
  | 'apple'
  | 'banana'
  | 'num-11'
  | 'num-12'
  | 'num-13'
  | 'num-14'
  | 'num-15'
  | 'num-16'
  | 'num-17'
  | 'num-18'
  | 'num-19'
  | 'num-20'
  | 'brother'
  | 'sister'
  | 'grandmother'
  | 'boy-cake-12'
  | 'boy-cake-16'
  | 'boy-cake-17'
  | 'boy-cake-20'
  | 'girl-cake-17'
  | 'girl-cake-18'
  | 'girl-cake-19'
  | 'girl-cake-20'
  | 'shirts'
  | 'shoes'
  | 'shorts'
  | 'tent'
  | 'teapot'
  | 'blanket'
  | 'teapot-on-table'
  | 'teapot-near-table'
  | 'blanket-on-table'
  | 'blanket-in-tent'
  | 'blanket-near-tent'
  | 'table-in-tent';

export interface EnglishVocabItem {
  word: string;
  phonetic: string;
  meaningVi: string;
  illustrationId: EnglishIllustrationId;
}

export interface EnglishStoryFrame {
  frameNumber: number;
  speakerText: string;
  illustrationId: EnglishIllustrationId;
  captionVi: string;
}

export type EnglishQuestionType =
  | 'listen-choice'
  | 'mcq'
  | 'multi-select'
  | 'true-false'
  | 'fill-blanks'
  | 'rearrange'
  | 'match'
  | 'voice-speak';

export interface EnglishChoiceOption {
  key: string;
  label?: string;
  illustrationId?: EnglishIllustrationId;
}

export interface EnglishBlankRow {
  id: string;
  before: string;
  after: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  illustrationId?: EnglishIllustrationId;
  placeholder?: string;
  /** Optional hidden word string for "Find and circle the word" exercises */
  scrambledString?: string;
  /** Optional quick letter buttons (e.g. phonics fill-in) */
  letterChoices?: string[];
}

export interface EnglishTrueFalseItem {
  id: string;
  audioText: string;
  illustrationId: EnglishIllustrationId;
  answer: 'tick' | 'cross';
  explanation: string;
}

export interface EnglishMatchPair {
  id: string;
  word: string;
  illustrationId: EnglishIllustrationId;
}

export interface EnglishQuestion {
  id: string;
  exerciseLabel: string;
  sectionLabel: string;
  type: EnglishQuestionType;
  prompt: string;
  promptVi: string;
  /** Audio script read aloud via Web Speech API (en-US) for listening tasks */
  audioText?: string;
  illustrationId?: EnglishIllustrationId;
  /** For listen-choice & mcq */
  options?: EnglishChoiceOption[];
  correctKeys?: string[];
  /** For multi-select (e.g., Phil & Sue story word circle) */
  selectableWords?: { word: string; isTarget: boolean }[];
  /** For true-false (Listen and tick or cross) */
  tfItems?: EnglishTrueFalseItem[];
  /** For fill-blanks & rearrange */
  blanks?: EnglishBlankRow[];
  /** For match */
  matchPairs?: EnglishMatchPair[];
  /** For voice-speak (Let's talk / Look, read and answer) */
  speakCards?: {
    label: string;
    illustrationId: EnglishIllustrationId;
    patternPrompt: string;
    sampleAnswer: string;
  }[];
  speechLang?: 'en-US' | 'vi-VN';
  hint: string;
  solution: string;
}

export interface EnglishUnit {
  id: string;
  category: 'term-1' | 'term-2' | 'review-1' | 'review-2';
  order: number;
  badge: string;
  title: string;
  subtitleVi: string;
  phonicsLabel?: string;
  patternSentence?: string;
  patternAudio?: string;
  symbol: string;
  sourcePages: string;
  vocab?: EnglishVocabItem[];
  chant?: {
    title: string;
    lines: string[];
  };
  song?: {
    title: string;
    lines: string[];
  };
  story?: {
    title: string;
    frames: EnglishStoryFrame[];
  };
  questions: EnglishQuestion[];
}

export interface EnglishUnitStats {
  completedQuestions: number;
  totalQuestions: number;
  stars: number; // 0..3
  sessionsCompleted: number;
}

export type MathHK2QuestionType =
  | 'mcq'
  | 'input'
  | 'compare'
  | 'truefalse'
  | 'match'
  | 'order'
  | 'word-voice';

export type MathHK2SolidKind = 'cylinder' | 'sphere' | 'cube' | 'cuboid';

export type MathHK2VisualSpec =
  | {
      kind: 'array-groups';
      groups: number;
      perGroup: number;
      itemKind: 'dot' | 'apple' | 'flower' | 'star' | 'nut' | 'crab' | 'bamboo';
      caption?: string;
    }
  | {
      kind: 'solids-gallery';
      items: {
        solid: MathHK2SolidKind;
        label: string;
        subLabel?: string;
      }[];
      caption?: string;
    }
  | {
      kind: 'solid-pattern';
      mode: 'sequence' | 'can-tower';
      sequence?: MathHK2SolidKind[];
      caption?: string;
    }
  | {
      kind: 'base10-blocks';
      hundreds: number;
      tens: number;
      ones: number;
      caption?: string;
    }
  | {
      kind: 'number-line';
      values: (number | null)[];
      highlightIndex?: number;
      caption?: string;
    }
  | {
      kind: 'ruler-dm';
      unit: 'cm' | 'dm';
      maxTick: number;
      objectFrom: number;
      objectTo: number;
      objectLabel: string;
    }
  | {
      kind: 'vietnam-money';
      notes: (100 | 200 | 500 | 1000)[];
      caption?: string;
    }
  | {
      kind: 'polyline';
      labels: string[];
      lengths: number[];
      unit: 'cm' | 'dm' | 'm' | 'km';
      caption?: string;
    }
  | {
      kind: 'geometry-figure';
      variant:
        | 'six-segments'
        | 'football-curves'
        | 'quadrilaterals'
        | 'collinear-3'
        | 'snail-paths';
      caption?: string;
    }
  | {
      kind: 'balance-scale';
      leftItems: string[];
      rightItems: string[];
      caption?: string;
    }
  | {
      kind: 'water-cans';
      cans: { label: string; liters: number; color: string }[];
      caption?: string;
    }
  | {
      kind: 'clock-analog';
      hour: number;
      minute: number;
      periodLabel?: string;
    }
  | {
      kind: 'clock-compare';
      clocks: { label: string; hour: number; minute: number }[];
      targetLabel?: string;
    }
  | {
      kind: 'pictograph';
      title: string;
      legend?: string;
      rows: {
        label: string;
        icon:
          | 'circle'
          | 'square'
          | 'triangle'
          | 'rect'
          | 'flower'
          | 'car'
          | 'toy'
          | 'bundle10'
          | 'chicken'
          | 'bag10-dot1';
        count: number;
        /** Used when icon === 'bag10-dot1': tens = bags of 10, ones = single dots */
        bagsOfTen?: number;
        singleDots?: number;
        color: string;
      }[];
    }
  | {
      kind: 'probability-box';
      mode: 'boxes' | 'die';
      boxes?: {
        label: string;
        balls: ('blue' | 'red' | 'yellow')[];
      }[];
      caption?: string;
    }
  | {
      kind: 'arrow-chain';
      start: number;
      steps: { op: '+' | '-' | '×' | ':'; val: number; hideResult?: boolean }[];
    }
  | {
      kind: 'data-table';
      title: string;
      headers: string[];
      rows: string[][];
    };

export interface MathHK2MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MathHK2Question {
  id: string;
  level: 'Cơ bản' | 'Vận dụng';
  topicTag: string;
  type: MathHK2QuestionType;
  prompt: string;
  visual?: MathHK2VisualSpec;
  /** For mcq: 4 choices; compare: ['<','=','>']; truefalse: ['Đ','S'] */
  options?: string[];
  compareLeft?: string;
  compareRight?: string;
  /** Canonical answer string for mcq/input/compare/truefalse */
  answer?: string;
  /** Additional accepted strings for input (e.g. '1000' and '1 000') */
  acceptedAnswers?: string[];
  inputUnit?: string;
  inputPlaceholder?: string;
  /** For match */
  matchPairs?: MathHK2MatchPair[];
  /** For order: given shuffled items + canonical ordered sequence */
  orderItems?: string[];
  correctOrder?: string[];
  orderDirectionLabel?: string;
  /** For word-voice: sample solution & key result number/text */
  sampleSolution?: string;
  keyResult?: string;
  hint: string;
  explanation: string;
}

export interface MathHK2Castle {
  id: string;
  category: 'term-2' | 'review-2';
  chapterNumber: number;
  chapterTitle: string;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  skills: string[];
  symbol: string;
  sourceLessons: string;
  flashcards: Flashcard[];
  questions: MathHK2Question[];
}

export interface MathHK2SetStats {
  bestCorrect: number;
  totalQuestions: number;
  stars: number; // 0..3
  sessionsCompleted: number;
}

export type ScienceQuestionType =
  | 'mcq'
  | 'multi-select'
  | 'true-false'
  | 'match'
  | 'fill-blanks'
  | 'order'
  | 'open-voice';

export type ScienceVisualId =
  | 'family-park'
  | 'family-tree'
  | 'family-care-situations'
  | 'jobs-gallery'
  | 'volunteer-work'
  | 'food-poisoning'
  | 'safe-storage'
  | 'clean-house-steps'
  | 'opening-day'
  | 'book-festival'
  | 'school-safety'
  | 'school-hygiene'
  | 'goods-shopping'
  | 'transport-modes'
  | 'traffic-signs'
  | 'traffic-safety'
  | 'traffic-sign-parts'
  | 'plants-habitat'
  | 'water-hyacinth-experiment'
  | 'animals-habitat'
  | 'animal-danger'
  | 'env-protection'
  | 'locomotor-system'
  | 'arm-muscle-flex'
  | 'posture-check'
  | 'respiratory-system'
  | 'respiratory-care'
  | 'urinary-system'
  | 'urinary-care'
  | 'four-seasons'
  | 'seasonal-clothes'
  | 'natural-disasters'
  | 'disaster-response';

export interface ScienceTrueFalseRow {
  id: string;
  statement: string;
  answer: 'T' | 'F';
  explanation: string;
}

export interface ScienceMatchPair {
  id: string;
  left: string;
  right: string;
}

export interface ScienceFillBlankItem {
  id: string;
  before: string;
  after: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  options?: string[];
  placeholder?: string;
}

export interface ScienceQuestion {
  id: string;
  activityLabel: string;
  type: ScienceQuestionType;
  prompt: string;
  contextNote?: string;
  visualId?: ScienceVisualId;
  /** For mcq & multi-select */
  options?: { key: string; text: string }[];
  correctKeys?: string[];
  /** For true-false (also supports Nên làm / Không nên, Có lợi / Gây hại, Đồng tình / Không đồng tình) */
  tfTrueLabel?: string;
  tfFalseLabel?: string;
  tfRows?: ScienceTrueFalseRow[];
  /** For match */
  matchLeftTitle?: string;
  matchRightTitle?: string;
  matchPairs?: ScienceMatchPair[];
  /** For fill-blanks */
  wordBank?: string[];
  blanks?: ScienceFillBlankItem[];
  /** For order */
  orderItems?: string[];
  correctOrder?: string[];
  orderDirectionLabel?: string;
  /** For open-voice */
  guidePrompts?: string[];
  hint: string;
  solution: string;
}

export interface ScienceLesson {
  id: string;
  category: 'term-1' | 'term-2' | 'review-1' | 'review-2';
  themeNumber: number;
  themeTitle: string;
  lessonNumber: number;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  symbol: string;
  sourcePages: string;
  sunNote: string;
  keyPoints: string[];
  questions: ScienceQuestion[];
}

export interface ScienceLessonStats {
  completedQuestions: number;
  totalQuestions: number;
  stars: number; // 0..3
  sessionsCompleted: number;
}






