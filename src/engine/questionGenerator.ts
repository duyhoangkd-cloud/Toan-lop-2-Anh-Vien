import { MathQuestion, PlanetId } from '../types';

/* =========================================================================
 * HELPERS
 * ========================================================================= */
let qCounter = 1;
function uid(prefix: string): string {
  qCounter += 1;
  return `${prefix}-${Date.now()}-${qCounter}-${Math.floor(Math.random() * 10000)}`;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function formatVN(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

const DIGITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

export function numberToVietnameseWords(n: number): string {
  if (n === 0) return 'Không';
  if (n === 1000) return 'Một nghìn';
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  const parts: string[] = [];

  if (h > 0) {
    parts.push(`${DIGITS_VI[h]} trăm`);
  }

  if (t > 1) {
    parts.push(`${DIGITS_VI[t]} mươi`);
    if (u === 1) parts.push('mốt');
    else if (u === 4) parts.push('tư');
    else if (u === 5) parts.push('lăm');
    else if (u > 0) parts.push(DIGITS_VI[u]);
  } else if (t === 1) {
    parts.push('mười');
    if (u === 5) parts.push('lăm');
    else if (u > 0) parts.push(DIGITS_VI[u]);
  } else if (t === 0 && u > 0) {
    if (h > 0) parts.push('linh');
    parts.push(DIGITS_VI[u]);
  }

  const raw = parts.join(' ').trim();
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function makeNumericDistractors(answer: number, offsets: number[], minVal = 0): string[] {
  const set = new Set<number>([answer]);
  for (const off of shuffle(offsets)) {
    const candidate = answer + off;
    if (candidate >= minVal && !set.has(candidate)) {
      set.add(candidate);
    }
    if (set.size >= 4) break;
  }
  let guard = 1;
  while (set.size < 4) {
    const cand = answer + guard;
    if (cand >= minVal) set.add(cand);
    guard += 1;
  }
  return shuffle(Array.from(set)).map((v) => formatVN(v));
}

function makeUnitDistractors(answer: number, unit: string, offsets: number[], minVal = 1): string[] {
  const set = new Set<number>([answer]);
  for (const off of shuffle(offsets)) {
    const candidate = answer + off;
    if (candidate >= minVal && !set.has(candidate)) {
      set.add(candidate);
    }
    if (set.size >= 4) break;
  }
  let guard = 1;
  while (set.size < 4) {
    if (answer + guard >= minVal) set.add(answer + guard);
    guard += 1;
  }
  return shuffle(Array.from(set)).map((v) => `${formatVN(v)} ${unit}`);
}

/* =========================================================================
 * HÀNH TINH 1: ÔN TẬP VÀ BỔ SUNG (SGK Toán 2 - Tập 1, Chủ đề 1, Bài 1–6)
 * ========================================================================= */
function genPlanet1(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Cấu tạo số có 2 chữ số (chục, đơn vị)
  {
    const tens = randInt(2, 9);
    const ones = randInt(1, 9);
    const num = tens * 10 + ones;
    const askWrite = Math.random() < 0.5;
    if (askWrite) {
      list.push({
        id: uid('p1-place'),
        planetId: 'planet-1',
        topicTag: 'Số có 2 chữ số (chục, đơn vị)',
        type: 'input',
        prompt: `Số gồm ${tens} chục và ${ones} đơn vị được viết là số nào?`,
        answer: String(num),
        hint: `Ánh Viên viết chữ số hàng chục (${tens}) trước, rồi viết chữ số hàng đơn vị (${ones}) ngay bên phải nhé!`,
        explanation: `Số gồm ${tens} chục và ${ones} đơn vị viết là ${num} (${num} = ${tens * 10} + ${ones}).`,
      });
    } else {
      const correctOpt = `${tens} chục và ${ones} đơn vị`;
      const d1 = `${ones} chục và ${tens} đơn vị`;
      const d2 = `${tens} chục và ${ones === 9 ? 8 : ones + 1} đơn vị`;
      const d3 = `${tens === 9 ? 8 : tens + 1} chục và ${ones} đơn vị`;
      const options = shuffle(Array.from(new Set([correctOpt, d1, d2, d3])));
      while (options.length < 4) {
        options.push(`${randInt(1, 8)} chục và 0 đơn vị`);
      }
      list.push({
        id: uid('p1-place'),
        planetId: 'planet-1',
        topicTag: 'Số có 2 chữ số (chục, đơn vị)',
        type: 'mcq',
        prompt: `Số ${num} gồm mấy chục và mấy đơn vị?`,
        options: shuffle(options.slice(0, 4)),
        answer: correctOpt,
        hint: `Chữ số bên trái (${tens}) chỉ số chục, chữ số bên phải (${ones}) chỉ số đơn vị.`,
        explanation: `Số ${num} gồm ${tens} chục và ${ones} đơn vị (đọc là "${numberToVietnameseWords(num)}").`,
      });
    }
  }

  // 2. Tia số, số liền trước, số liền sau
  {
    const start = randInt(12, 85);
    const askNext = Math.random() < 0.5;
    const missingIdx = askNext ? 3 : 2;
    const highlightIdx = askNext ? 2 : 3;
    const refVal = start + highlightIdx;
    const ans = start + missingIdx;

    list.push({
      id: uid('p1-ray'),
      planetId: 'planet-1',
      topicTag: 'Tia số, số liền trước – liền sau',
      type: 'input',
      prompt: askNext
        ? `Quan sát tia số: Số liền sau của ${refVal} (ô có dấu ?) là số nào?`
        : `Quan sát tia số: Số liền trước của ${refVal} (ô có dấu ?) là số nào?`,
      answer: String(ans),
      hint: askNext
        ? `Số liền sau đứng ngay bên phải trên tia số: Ánh Viên lấy ${refVal} + 1 nhé!`
        : `Số liền trước đứng ngay bên trái trên tia số: Ánh Viên lấy ${refVal} − 1 nhé!`,
      explanation: askNext
        ? `Số liền sau của ${refVal} là ${refVal} + 1 = ${ans}.`
        : `Số liền trước của ${refVal} là ${refVal} − 1 = ${ans}.`,
      visual: {
        kind: 'number-line',
        start,
        step: 1,
        count: 6,
        highlightIndex: highlightIdx,
        missingIndex: missingIdx,
        label: 'Tìm số thích hợp thay cho dấu ? trên tia số',
      },
    });
  }

  // 3. Thành phần phép cộng: Số hạng, tổng (cộng không nhớ)
  {
    const t1 = randInt(1, 5);
    const o1 = randInt(1, 5);
    const t2 = randInt(1, 9 - t1);
    const o2 = randInt(1, 9 - o1);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    const sum = a + b;
    const askTerm = Math.random() < 0.35;

    if (askTerm) {
      const target = pick(['số hạng', 'tổng'] as const);
      const shownNum = target === 'số hạng' ? a : sum;
      list.push({
        id: uid('p1-addterm'),
        planetId: 'planet-1',
        topicTag: 'Số hạng và Tổng',
        type: 'mcq',
        prompt: `Trong phép cộng ${a} + ${b} = ${sum}, số ${shownNum} được gọi là gì?`,
        options: shuffle(['Số hạng', 'Tổng', 'Số bị trừ', 'Hiệu']),
        answer: target === 'số hạng' ? 'Số hạng' : 'Tổng',
        hint: `Trong phép cộng: Số hạng + Số hạng = Tổng.`,
        explanation: `Trong phép cộng ${a} + ${b} = ${sum}: ${a} và ${b} là các số hạng, còn ${sum} là tổng.`,
      });
    } else {
      list.push({
        id: uid('p1-addsum'),
        planetId: 'planet-1',
        topicTag: 'Số hạng và Tổng',
        type: 'input',
        prompt: `Tìm tổng của hai số hạng ${a} và ${b}.`,
        answer: String(sum),
        hint: `Muốn tìm tổng, Ánh Viên thực hiện phép cộng ${a} + ${b} (cộng hàng đơn vị rồi cộng hàng chục).`,
        explanation: `Tổng của ${a} và ${b} là: ${a} + ${b} = ${sum}.`,
        walkthrough: {
          kind: 'vertical-calc',
          op: '+',
          topNum: a,
          bottomNum: b,
          result: sum,
        },
      });
    }
  }

  // 4. Thành phần phép trừ: Số bị trừ, số trừ, hiệu (trừ không nhớ)
  {
    const t2 = randInt(1, 4);
    const o2 = randInt(1, 5);
    const t1 = randInt(t2 + 1, 9);
    const o1 = randInt(o2, 9);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    const diff = a - b;
    const askTerm = Math.random() < 0.35;

    if (askTerm) {
      const role = pick(['sbt', 'st', 'hieu'] as const);
      const shownNum = role === 'sbt' ? a : role === 'st' ? b : diff;
      const ansLabel =
        role === 'sbt' ? 'Số bị trừ' : role === 'st' ? 'Số trừ' : 'Hiệu';
      list.push({
        id: uid('p1-subterm'),
        planetId: 'planet-1',
        topicTag: 'Số bị trừ, Số trừ và Hiệu',
        type: 'mcq',
        prompt: `Trong phép trừ ${a} − ${b} = ${diff}, số ${shownNum} được gọi là gì?`,
        options: shuffle(['Số bị trừ', 'Số trừ', 'Hiệu', 'Số hạng']),
        answer: ansLabel,
        hint: `Nhớ thứ tự phép trừ: Số bị trừ − Số trừ = Hiệu.`,
        explanation: `Trong phép trừ ${a} − ${b} = ${diff}: ${a} là số bị trừ, ${b} là số trừ và ${diff} là hiệu.`,
      });
    } else {
      list.push({
        id: uid('p1-subdiff'),
        planetId: 'planet-1',
        topicTag: 'Số bị trừ, Số trừ và Hiệu',
        type: 'input',
        prompt: `Tìm hiệu biết số bị trừ là ${a} và số trừ là ${b}.`,
        answer: String(diff),
        hint: `Muốn tìm hiệu, Ánh Viên lấy Số bị trừ trừ đi Số trừ: ${a} − ${b}.`,
        explanation: `Hiệu cần tìm là: ${a} − ${b} = ${diff}.`,
        walkthrough: {
          kind: 'vertical-calc',
          op: '-',
          topNum: a,
          bottomNum: b,
          result: diff,
        },
      });
    }
  }

  // 5. Hơn, kém nhau bao nhiêu (Bài 4 SGK)
  {
    const scenarios = [
      {
        aName: 'Ánh Viên',
        bName: 'Bạn Nam',
        item: 'nhãn vở',
        unit: 'nhãn vở',
      },
      {
        aName: 'Tổ Một',
        bName: 'Tổ Hai',
        item: 'bông hoa điểm tốt',
        unit: 'bông hoa',
      },
      {
        aName: 'Giỏ cam',
        bName: 'Giỏ táo',
        item: 'quả',
        unit: 'quả',
      },
    ];
    const sc = pick(scenarios);
    const small = randInt(11, 24);
    const diff = randInt(3, 9);
    const big = small + diff;
    // Keep non-borrowing units for Chapter 1 comfort
    const adjSmall = Math.floor(small / 10) * 10 + randInt(1, 3);
    const adjDiff = randInt(2, 6);
    const adjBig = adjSmall + adjDiff;
    const askMore = Math.random() < 0.5;

    list.push({
      id: uid('p1-diff'),
      planetId: 'planet-1',
      topicTag: 'Hơn, kém nhau bao nhiêu',
      type: 'input',
      prompt: askMore
        ? `${sc.aName} có ${adjBig} ${sc.item}, ${sc.bName} có ${adjSmall} ${sc.item}. Hỏi ${sc.aName} có nhiều hơn ${sc.bName} bao nhiêu ${sc.unit}?`
        : `${sc.aName} có ${adjBig} ${sc.item}, ${sc.bName} có ${adjSmall} ${sc.item}. Hỏi ${sc.bName} có ít hơn ${sc.aName} bao nhiêu ${sc.unit}?`,
      answer: String(adjDiff),
      inputUnit: sc.unit,
      hint: `Muốn biết hơn hay kém nhau bao nhiêu, Ánh Viên lấy số lớn trừ số bé: ${adjBig} − ${adjSmall}.`,
      explanation: `Số ${sc.unit} ${askMore ? 'nhiều hơn' : 'ít hơn'} là: ${adjBig} − ${adjSmall} = ${adjDiff} (${sc.unit}).`,
      walkthrough: {
        kind: 'more-less',
        mode: 'diff',
        knownLabel: sc.aName,
        targetLabel: sc.bName,
        knownValue: adjBig,
        diffValue: adjSmall,
        result: adjDiff,
        unit: sc.unit,
      },
    });
    void big;
    void diff;
  }

  // 6. So sánh biểu thức cộng, trừ không nhớ trong phạm vi 100
  {
    const a1 = randInt(2, 5) * 10 + randInt(1, 4);
    const a2 = randInt(1, 3) * 10 + randInt(1, 5);
    const leftVal = a1 + a2;
    const delta = pick([-10, -2, 0, 2, 10]);
    const rightVal = Math.max(10, Math.min(99, leftVal + delta));
    const cmp = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';

    list.push({
      id: uid('p1-cmp'),
      planetId: 'planet-1',
      topicTag: 'So sánh & Cộng trừ không nhớ',
      type: 'compare',
      prompt: 'Chọn dấu thích hợp (<, =, >) điền vào ô trống:',
      compareLeft: `${a1} + ${a2}`,
      compareRight: `${rightVal}`,
      options: ['<', '=', '>'],
      answer: cmp,
      hint: `Ánh Viên tính vế trái ${a1} + ${a2} trước rồi so sánh với ${rightVal} nhé!`,
      explanation: `Ta có ${a1} + ${a2} = ${leftVal}. Vì ${leftVal} ${cmp} ${rightVal} nên điền dấu "${cmp}".`,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HÀNH TINH 2: PHÉP CỘNG, PHÉP TRỪ QUA 10 TRONG PHẠM VI 20 (Chủ đề 2, Bài 7–14)
 * ========================================================================= */
function genPlanet2(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Phép cộng (qua 10) trong phạm vi 20 (tách số gộp thành 10)
  {
    const a = randInt(6, 9);
    const minB = 11 - a;
    const b = randInt(minB, 9);
    const sum = a + b;
    const part1 = 10 - a;
    const part2 = b - part1;

    list.push({
      id: uid('p2-add20'),
      planetId: 'planet-2',
      topicTag: 'Bảng cộng (qua 10) trong phạm vi 20',
      type: 'input',
      prompt: `Tính nhẩm (qua 10):  ${a} + ${b} = ?`,
      answer: String(sum),
      hint: `Mẹo tách số: Tách ${b} = ${part1} + ${part2}. Lấy ${a} + ${part1} = 10, rồi 10 + ${part2} = ?`,
      explanation: `Tách ${b} = ${part1} + ${part2}. Ta có ${a} + ${part1} = 10; 10 + ${part2} = ${sum}. Vậy ${a} + ${b} = ${sum}.`,
      walkthrough: {
        kind: 'make-ten',
        op: '+',
        a,
        b,
        part1,
        part2,
        result: sum,
      },
    });
  }

  // 2. Phép trừ (qua 10) trong phạm vi 20 (tách 10 + đơn vị)
  {
    const a = randInt(11, 18);
    const ones = a - 10;
    const b = randInt(ones + 1, 9);
    const res = a - b;

    list.push({
      id: uid('p2-sub20'),
      planetId: 'planet-2',
      topicTag: 'Bảng trừ (qua 10) trong phạm vi 20',
      type: 'input',
      prompt: `Tính nhẩm (qua 10):  ${a} − ${b} = ?`,
      answer: String(res),
      hint: `Mẹo tách số: Tách ${a} = 10 + ${ones}. Lấy 10 − ${b} = ${10 - b}, rồi cộng thêm ${ones}!`,
      explanation: `Tách ${a} = 10 + ${ones}. Ta có 10 − ${b} = ${10 - b}; ${10 - b} + ${ones} = ${res}. Vậy ${a} − ${b} = ${res}.`,
      walkthrough: {
        kind: 'make-ten',
        op: '-',
        a,
        b,
        part1: ones,
        part2: 10 - b,
        result: res,
      },
    });
  }

  // 3. Bài toán về thêm / bớt một số đơn vị (Bài 12 SGK)
  {
    const isAdd = Math.random() < 0.5;
    if (isAdd) {
      const a = randInt(6, 9);
      const b = randInt(11 - a, 9);
      const total = a + b;
      const sc = pick([
        { place: 'Trên sân', obj: 'bạn đang nhảy dây', action: 'bạn chạy tới cùng chơi', unit: 'bạn' },
        { place: 'Trong bể', obj: 'con cá vàng', action: 'con cá nữa được thả thêm vào', unit: 'con cá' },
        { place: 'Trên cành cây', obj: 'con chim đang đậu', action: 'con chim nữa bay đến', unit: 'con chim' },
      ]);
      list.push({
        id: uid('p2-addword'),
        planetId: 'planet-2',
        topicTag: 'Bài toán về thêm, bớt một số đơn vị',
        type: 'input',
        prompt: `${sc.place} có ${a} ${sc.obj}, sau đó có thêm ${b} ${sc.action}. Hỏi có tất cả bao nhiêu ${sc.unit}?`,
        answer: String(total),
        inputUnit: sc.unit,
        hint: `Có thêm nghĩa là làm phép CỘNG: ${a} + ${b}. Ánh Viên dùng mẹo tách số qua 10 nhé!`,
        explanation: `Số ${sc.unit} có tất cả là: ${a} + ${b} = ${total} (${sc.unit}).`,
        walkthrough: {
          kind: 'make-ten',
          op: '+',
          a,
          b,
          part1: 10 - a,
          part2: b - (10 - a),
          result: total,
        },
      });
    } else {
      const a = randInt(12, 18);
      const ones = a - 10;
      const b = randInt(ones + 1, 9);
      const left = a - b;
      const sc = pick([
        { ctx: `Trên bến có ${a} chiếc thuyền, có ${b} chiếc thuyền rời bến. Hỏi trên bến còn lại bao nhiêu chiếc thuyền?`, unit: 'chiếc' },
        { ctx: `Ánh Viên có ${a} quả bóng bay, Ánh Viên tặng em ${b} quả. Hỏi Ánh Viên còn lại bao nhiêu quả bóng bay?`, unit: 'quả' },
        { ctx: `Trong chuồng có ${a} con thỏ, chạy ra ngoài vườn ${b} con. Hỏi trong chuồng còn lại bao nhiêu con thỏ?`, unit: 'con' },
      ]);
      list.push({
        id: uid('p2-subword'),
        planetId: 'planet-2',
        topicTag: 'Bài toán về thêm, bớt một số đơn vị',
        type: 'input',
        prompt: sc.ctx,
        answer: String(left),
        inputUnit: sc.unit,
        hint: `Bài toán hỏi "còn lại" nên Ánh Viên làm phép TRỪ: ${a} − ${b}.`,
        explanation: `Số ${sc.unit} còn lại là: ${a} − ${b} = ${left} (${sc.unit}).`,
        walkthrough: {
          kind: 'make-ten',
          op: '-',
          a,
          b,
          part1: ones,
          part2: 10 - b,
          result: left,
        },
      });
    }
  }

  // 4. Bài toán về nhiều hơn một số đơn vị (Bài 13 SGK)
  {
    const a = randInt(6, 9);
    const diff = randInt(11 - a, 8);
    const ans = a + diff;
    const sc = pick([
      {
        known: 'Ánh Viên',
        target: 'Bạn Mai',
        prompt: `Ánh Viên gấp được ${a} chiếc máy bay giấy. Bạn Mai gấp được nhiều hơn Ánh Viên ${diff} chiếc. Hỏi bạn Mai gấp được bao nhiêu chiếc máy bay giấy?`,
        unit: 'chiếc',
      },
      {
        known: 'Hàng trên',
        target: 'Hàng dưới',
        prompt: `Hàng trên có ${a} chậu hoa. Hàng dưới có nhiều hơn hàng trên ${diff} chậu hoa. Hỏi hàng dưới có bao nhiêu chậu hoa?`,
        unit: 'chậu hoa',
      },
    ]);

    list.push({
      id: uid('p2-more'),
      planetId: 'planet-2',
      topicTag: 'Bài toán về nhiều hơn, ít hơn',
      type: 'input',
      prompt: sc.prompt,
      answer: String(ans),
      inputUnit: sc.unit,
      hint: `${sc.target} có NHIỀU HƠN ${sc.known} ${diff} ${sc.unit} nên Ánh Viên làm phép CỘNG: ${a} + ${diff}!`,
      explanation: `Số ${sc.unit} của ${sc.target} là: ${a} + ${diff} = ${ans} (${sc.unit}).`,
      walkthrough: {
        kind: 'more-less',
        mode: 'more',
        knownLabel: sc.known,
        targetLabel: sc.target,
        knownValue: a,
        diffValue: diff,
        result: ans,
        unit: sc.unit,
      },
    });
  }

  // 5. Bài toán về ít hơn một số đơn vị (Bài 13 SGK)
  {
    const a = randInt(12, 17);
    const diff = randInt(a - 9, 8);
    const ans = a - diff;
    const sc = pick([
      {
        known: 'Tòa nhà A',
        target: 'Tòa nhà B',
        prompt: `Tòa nhà A cao ${a} tầng. Tòa nhà B thấp hơn tòa nhà A ${diff} tầng. Hỏi tòa nhà B cao bao nhiêu tầng?`,
        unit: 'tầng',
      },
      {
        known: 'Rổ cam',
        target: 'Rổ lê',
        prompt: `Rổ cam có ${a} quả. Rổ lê có ít hơn rổ cam ${diff} quả. Hỏi rổ lê có bao nhiêu quả?`,
        unit: 'quả',
      },
    ]);

    list.push({
      id: uid('p2-less'),
      planetId: 'planet-2',
      topicTag: 'Bài toán về nhiều hơn, ít hơn',
      type: 'input',
      prompt: sc.prompt,
      answer: String(ans),
      inputUnit: sc.unit,
      hint: `${sc.target} có ÍT HƠN (thấp hơn) ${sc.known} ${diff} ${sc.unit} nên Ánh Viên làm phép TRỪ: ${a} − ${diff}!`,
      explanation: `Kết quả là: ${a} − ${diff} = ${ans} (${sc.unit}).`,
      walkthrough: {
        kind: 'more-less',
        mode: 'less',
        knownLabel: sc.known,
        targetLabel: sc.target,
        knownValue: a,
        diffValue: diff,
        result: ans,
        unit: sc.unit,
      },
    });
  }

  // 6. So sánh phép cộng, trừ qua 10
  {
    const a = randInt(7, 9);
    const b = randInt(11 - a, 8);
    const leftVal = a + b;
    const c = randInt(13, 18);
    const d = randInt(c - 9, 9);
    // Make right expression either another add or a close number
    const useTwoExprs = Math.random() < 0.6;
    const rightA = randInt(6, 9);
    const rightB = randInt(11 - rightA, 9);
    const rightVal = useTwoExprs ? rightA + rightB : leftVal + pick([-2, -1, 0, 1, 2]);
    const rightText = useTwoExprs ? `${rightA} + ${rightB}` : `${rightVal}`;
    const cmp = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
    void c;
    void d;

    list.push({
      id: uid('p2-cmp'),
      planetId: 'planet-2',
      topicTag: 'So sánh phép tính phạm vi 20',
      type: 'compare',
      prompt: 'So sánh hai vế và chọn dấu thích hợp:',
      compareLeft: `${a} + ${b}`,
      compareRight: rightText,
      options: ['<', '=', '>'],
      answer: cmp,
      hint: `Tính từng vế trước: ${a} + ${b} = ${leftVal}${useTwoExprs ? `, còn ${rightText} = ${rightVal}` : ''}.`,
      explanation: `Ta có ${a} + ${b} = ${leftVal}${useTwoExprs ? ` và ${rightText} = ${rightVal}` : ''}. Vì ${leftVal} ${cmp} ${rightVal} nên chọn dấu "${cmp}".`,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HÀNH TINH 3: LÀM QUEN VỚI KHỐI LƯỢNG, DUNG TÍCH (Chủ đề 3, Bài 15–18)
 * ========================================================================= */
function genPlanet3(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Đọc cân đĩa thăng bằng (kg)
  {
    const combos = [
      { item: 'Quả dưa hấu', weights: [2, 1] },
      { item: 'Quả bí ngô', weights: [5, 1] },
      { item: 'Túi gạo', weights: [5, 2] },
      { item: 'Giỏ cam', weights: [2, 2, 1] },
      { item: 'Quả mít', weights: [5, 2, 1] },
    ];
    const picked = pick(combos);
    const total = picked.weights.reduce((s, w) => s + w, 0);

    list.push({
      id: uid('p3-scale-bal'),
      planetId: 'planet-3',
      topicTag: 'Đọc cân đĩa & Ki-lô-gam (kg)',
      type: 'input',
      prompt: `Quan sát cân đĩa đang thăng bằng. Hỏi ${picked.item.toLowerCase()} nặng bao nhiêu ki-lô-gam?`,
      answer: String(total),
      inputUnit: 'kg',
      hint: `Khi cân thăng bằng, cân nặng của ${picked.item.toLowerCase()} bằng tổng các quả cân ở đĩa bên phải!`,
      explanation: `Cân thăng bằng nên ${picked.item.toLowerCase()} nặng: ${picked.weights.join(' + ')} = ${total} (kg).`,
      visual: {
        kind: 'scale',
        leftLabel: picked.item,
        rightWeights: picked.weights,
        tilt: 'balanced',
      },
    });
  }

  // 2. Nặng hơn, nhẹ hơn trên cân đĩa
  {
    const pairs = [
      { left: 'Quả bưởi', right: 'Quả táo' },
      { left: 'Con mèo', right: 'Con gà' },
      { left: 'Cặp sách', right: 'Hộp bút' },
    ];
    const p = pick(pairs);
    const leftHeavier = Math.random() < 0.5;
    const askHeavier = Math.random() < 0.5;
    const heavier = leftHeavier ? p.left : p.right;
    const lighter = leftHeavier ? p.right : p.left;
    const ans = askHeavier ? heavier : lighter;

    list.push({
      id: uid('p3-heavier'),
      planetId: 'planet-3',
      topicTag: 'Nặng hơn, nhẹ hơn',
      type: 'mcq',
      prompt: `Quan sát chiếc cân đĩa: Hỏi vật nào ${askHeavier ? 'nặng hơn' : 'nhẹ hơn'}?`,
      options: shuffle([p.left, p.right, 'Hai vật nặng bằng nhau', 'Không so sánh được']),
      answer: ans,
      hint: `Trên cân đĩa, bên nào hạ thấp xuống thì vật bên đó NẶNG HƠN, bên nâng cao hơn thì NHẸ HƠN!`,
      explanation: `Đĩa đựng ${heavier.toLowerCase()} hạ thấp hơn nên ${heavier.toLowerCase()} nặng hơn ${lighter.toLowerCase()}. Vậy vật ${askHeavier ? 'nặng hơn' : 'nhẹ hơn'} là ${ans}.`,
      visual: {
        kind: 'scale',
        leftLabel: p.left,
        rightLabel: p.right,
        rightWeights: [],
        tilt: leftHeavier ? 'left-heavier' : 'right-heavier',
      },
    });
  }

  // 3. Cộng, trừ số đo khối lượng (kg)
  {
    const isAdd = Math.random() < 0.5;
    const a = isAdd ? randInt(12, 35) : randInt(25, 48);
    const b = isAdd ? randInt(6, 18) : randInt(7, 16);
    const res = isAdd ? a + b : a - b;

    list.push({
      id: uid('p3-kgcalc'),
      planetId: 'planet-3',
      topicTag: 'Tính với đơn vị ki-lô-gam (kg)',
      type: 'input',
      prompt: `Tính:  ${a} kg ${isAdd ? '+' : '−'} ${b} kg = ?`,
      answer: String(res),
      inputUnit: 'kg',
      hint: `Hai số đo cùng đơn vị kg, Ánh Viên chỉ cần tính ${a} ${isAdd ? '+' : '−'} ${b} rồi giữ nguyên đơn vị kg nhé!`,
      explanation: `${a} kg ${isAdd ? '+' : '−'} ${b} kg = ${res} kg.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: isAdd ? '+' : '-',
        topNum: a,
        bottomNum: b,
        result: res,
      },
    });
  }

  // 4. Bài toán về Lít (l) — rót thêm hoặc rót ra (Bài 16 SGK)
  {
    const isAdd = Math.random() < 0.5;
    if (isAdd) {
      const a = randInt(7, 16);
      const b = randInt(5, 12);
      const total = a + b;
      list.push({
        id: uid('p3-lword'),
        planetId: 'planet-3',
        topicTag: 'Đơn vị dung tích Lít (l)',
        type: 'input',
        prompt: `Trong bình có ${a} l nước. Ánh Viên rót thêm vào bình ${b} l nước nữa. Hỏi trong bình có tất cả bao nhiêu lít nước?`,
        answer: String(total),
        inputUnit: 'l',
        hint: `Rót thêm vào bình nên ta làm phép CỘNG: ${a} + ${b}.`,
        explanation: `Số lít nước trong bình có tất cả là: ${a} + ${b} = ${total} (l).`,
      });
    } else {
      const a = randInt(14, 28);
      const b = randInt(5, 11);
      const left = a - b;
      list.push({
        id: uid('p3-lword'),
        planetId: 'planet-3',
        topicTag: 'Đơn vị dung tích Lít (l)',
        type: 'input',
        prompt: `Một can đựng ${a} l sữa. Người ta rót ra ${b} l sữa để chia cho các bạn. Hỏi trong can còn lại bao nhiêu lít sữa?`,
        answer: String(left),
        inputUnit: 'l',
        hint: `Rót ra khỏi can thì lượng sữa giảm đi, Ánh Viên làm phép TRỪ: ${a} − ${b}.`,
        explanation: `Số lít sữa còn lại trong can là: ${a} − ${b} = ${left} (l).`,
      });
    }
  }

  // 5. So sánh biểu thức có đơn vị kg hoặc l
  {
    const unit = pick(['kg', 'l'] as const);
    const a = randInt(8, 15);
    const b = randInt(5, 12);
    const leftVal = a + b;
    const rightVal = leftVal + pick([-3, -1, 0, 2, 4]);
    const cmp = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';

    list.push({
      id: uid('p3-cmp'),
      planetId: 'planet-3',
      topicTag: 'So sánh số đo kg, l',
      type: 'compare',
      prompt: 'Chọn dấu thích hợp (<, =, >):',
      compareLeft: `${a} ${unit} + ${b} ${unit}`,
      compareRight: `${rightVal} ${unit}`,
      options: ['<', '=', '>'],
      answer: cmp,
      hint: `Tính vế trái ${a} + ${b} = ${leftVal} (${unit}), sau đó so sánh với ${rightVal} ${unit}.`,
      explanation: `Ta có ${a} ${unit} + ${b} ${unit} = ${leftVal} ${unit}. Vì ${leftVal} ${cmp} ${rightVal} nên điền dấu "${cmp}".`,
    });
  }

  // 6. Phân biệt đơn vị đo kg và l (Đúng / Sai)
  {
    const statements = [
      {
        text: 'Để đo lượng nước đựng trong một chiếc can, người ta dùng đơn vị lít (viết tắt là l).',
        isTrue: true,
        exp: 'Đúng! Lít (l) là đơn vị dùng để đo dung tích (lượng nước, sữa, dầu ăn...).',
      },
      {
        text: 'Để đo cân nặng của một bao gạo, người ta dùng đơn vị ki-lô-gam (viết tắt là kg).',
        isTrue: true,
        exp: 'Đúng! Ki-lô-gam (kg) là đơn vị dùng để đo khối lượng (cân nặng).',
      },
      {
        text: 'Để đo lượng sữa trong một chiếc ca, người ta dùng đơn vị ki-lô-gam (kg).',
        isTrue: false,
        exp: 'Sai! Để đo lượng chất lỏng (nước, sữa) trong ca, ta dùng đơn vị lít (l).',
      },
      {
        text: 'Một bình 5 l và một bình 3 l rót chung vào xô thì được tất cả 9 l nước.',
        isTrue: false,
        exp: 'Sai! Vì 5 l + 3 l = 8 l nước, không phải 9 l.',
      },
    ];
    const st = pick(statements);
    list.push({
      id: uid('p3-tf'),
      planetId: 'planet-3',
      topicTag: 'Nhận biết ki-lô-gam và lít',
      type: 'truefalse',
      prompt: `Nhận định sau Đúng (Đ) hay Sai (S)?\n"${st.text}"`,
      options: ['Đ', 'S'],
      answer: st.isTrue ? 'Đ' : 'S',
      hint: `Nhớ kỹ: kg đo cân nặng (khối lượng), còn l đo lượng nước/sữa (dung tích).`,
      explanation: st.exp,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HÀNH TINH 4: PHÉP CỘNG, PHÉP TRỪ (CÓ NHỚ) PHẠM VI 100 (Chủ đề 4, Bài 19–24)
 * ========================================================================= */
function genPlanet4(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Phép cộng (có nhớ) 2 chữ số + 1 chữ số (Bài 19)
  {
    const t = randInt(2, 8);
    const o1 = randInt(4, 9);
    const o2 = randInt(10 - o1, 9);
    const a = t * 10 + o1;
    const sum = a + o2;

    list.push({
      id: uid('p4-add21'),
      planetId: 'planet-4',
      topicTag: 'Cộng (có nhớ) phạm vi 100',
      type: 'input',
      prompt: `Đặt tính rồi tính:  ${a} + ${o2} = ?`,
      answer: String(sum),
      hint: `Cộng hàng đơn vị trước: ${o1} + ${o2} = ${o1 + o2}, viết ${(o1 + o2) % 10} nhớ 1 sang hàng chục!`,
      explanation: `${o1} cộng ${o2} bằng ${o1 + o2}, viết ${(o1 + o2) % 10}, nhớ 1. ${t} thêm 1 bằng ${t + 1}, viết ${t + 1}. Vậy ${a} + ${o2} = ${sum}.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: '+',
        topNum: a,
        bottomNum: o2,
        result: sum,
      },
    });
  }

  // 2. Phép cộng (có nhớ) 2 chữ số + 2 chữ số (Bài 20)
  {
    const t1 = randInt(1, 5);
    const t2 = randInt(1, 8 - t1);
    const o1 = randInt(4, 9);
    const o2 = randInt(10 - o1, 9);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    const sum = a + b;

    list.push({
      id: uid('p4-add22'),
      planetId: 'planet-4',
      topicTag: 'Cộng (có nhớ) phạm vi 100',
      type: 'input',
      prompt: `Tính kết quả phép cộng có nhớ:  ${a} + ${b} = ?`,
      answer: String(sum),
      hint: `Cộng từ phải sang trái: ${o1} + ${o2} = ${o1 + o2}, viết ${(o1 + o2) % 10}, nhớ 1 sang hàng chục.`,
      explanation: `${o1} + ${o2} = ${o1 + o2}, viết ${(o1 + o2) % 10} nhớ 1. ${t1} thêm 1 bằng ${t1 + 1}, ${t1 + 1} + ${t2} = ${t1 + t2 + 1}. Vậy ${a} + ${b} = ${sum}.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: '+',
        topNum: a,
        bottomNum: b,
        result: sum,
      },
    });
  }

  // 3. Phép trừ (có nhớ) 2 chữ số − 1 chữ số (Bài 22)
  {
    const t = randInt(3, 9);
    const o1 = randInt(0, 6);
    const o2 = randInt(o1 + 1, 9);
    const a = t * 10 + o1;
    const res = a - o2;

    list.push({
      id: uid('p4-sub21'),
      planetId: 'planet-4',
      topicTag: 'Trừ (có nhớ) phạm vi 100',
      type: 'input',
      prompt: `Đặt tính rồi tính:  ${a} − ${o2} = ?`,
      answer: String(res),
      hint: `${o1} không trừ được ${o2}, Ánh Viên lấy ${10 + o1} − ${o2} = ${10 + o1 - o2}, viết ${10 + o1 - o2}, nhớ 1 sang hàng chục!`,
      explanation: `${o1} không trừ được ${o2}, lấy ${10 + o1} trừ ${o2} bằng ${10 + o1 - o2}, viết ${10 + o1 - o2}, nhớ 1. ${t} trừ 1 bằng ${t - 1}, viết ${t - 1}. Vậy ${a} − ${o2} = ${res}.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: '-',
        topNum: a,
        bottomNum: o2,
        result: res,
      },
    });
  }

  // 4. Phép trừ (có nhớ) 2 chữ số − 2 chữ số (Bài 23)
  {
    const t1 = randInt(4, 9);
    const t2 = randInt(1, t1 - 2);
    const o1 = randInt(0, 6);
    const o2 = randInt(o1 + 1, 9);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    const res = a - b;

    list.push({
      id: uid('p4-sub22'),
      planetId: 'planet-4',
      topicTag: 'Trừ (có nhớ) phạm vi 100',
      type: 'input',
      prompt: `Tính kết quả phép trừ có nhớ:  ${a} − ${b} = ?`,
      answer: String(res),
      hint: `Lấy ${10 + o1} − ${o2} = ${10 + o1 - o2}, viết ${10 + o1 - o2} nhớ 1. Nhớ trừ đi 1 ở hàng chục (${t1} − 1 − ${t2})!`,
      explanation: `${o1} không trừ được ${o2}, lấy ${10 + o1} − ${o2} = ${10 + o1 - o2}, viết ${10 + o1 - o2}, nhớ 1. ${t1} − 1 = ${t1 - 1}; ${t1 - 1} − ${t2} = ${t1 - 1 - t2}. Vậy ${a} − ${b} = ${res}.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: '-',
        topNum: a,
        bottomNum: b,
        result: res,
      },
    });
  }

  // 5. Dãy 2 phép tính trong phạm vi 100 (tính từ trái sang phải)
  {
    const a = randInt(25, 48);
    const b = randInt(15, 29);
    const mid = a + b;
    const c = randInt(12, Math.min(35, mid - 10));
    const finalAns = mid - c;

    list.push({
      id: uid('p4-chain'),
      planetId: 'planet-4',
      topicTag: 'Dãy phép tính phạm vi 100',
      type: 'mcq',
      prompt: `Tính giá trị của dãy phép tính:  ${a} + ${b} − ${c}`,
      options: makeNumericDistractors(finalAns, [-10, -2, -1, 1, 2, 10], 5),
      answer: String(finalAns),
      hint: `Tính lần lượt từ trái sang phải: Bước 1 tính ${a} + ${b} = ${mid}, Bước 2 lấy ${mid} − ${c}.`,
      explanation: `Ta tính từ trái sang phải: ${a} + ${b} = ${mid}; sau đó ${mid} − ${c} = ${finalAns}.`,
      walkthrough: {
        kind: 'concept-steps',
        title: `Tính ${a} + ${b} − ${c}`,
        steps: [
          {
            heading: 'Bước 1: Tính phép tính bên trái trước',
            formula: `${a} + ${b} = ${mid}`,
            narration: `Với dãy chỉ có cộng và trừ, Ánh Viên tính từ trái sang phải: ${a} cộng ${b} bằng ${mid}.`,
          },
          {
            heading: 'Bước 2: Thực hiện phép tính tiếp theo',
            formula: `${mid} − ${c} = ${finalAns}`,
            narration: `Tiếp theo lấy ${mid} trừ ${c} bằng ${finalAns}. Xong rồi!`,
          },
        ],
      },
    });
  }

  // 6. Bài toán lời văn phạm vi 100 (có nhớ)
  {
    const isAdd = Math.random() < 0.5;
    if (isAdd) {
      const t1 = randInt(2, 4);
      const t2 = randInt(1, 3);
      const o1 = randInt(5, 9);
      const o2 = randInt(10 - o1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const sum = a + b;

      list.push({
        id: uid('p4-word'),
        planetId: 'planet-4',
        topicTag: 'Giải toán có lời văn (phạm vi 100)',
        type: 'input',
        prompt: `Vườn trường trồng ${a} cây hoa hồng và ${b} cây hoa cúc. Hỏi vườn trường trồng tất cả bao nhiêu cây hoa?`,
        answer: String(sum),
        inputUnit: 'cây hoa',
        hint: `Hỏi "tất cả" nên Ánh Viên đặt tính cộng ${a} + ${b} (nhớ 1 sang hàng chục nhé!).`,
        explanation: `Vườn trường trồng tất cả số cây hoa là: ${a} + ${b} = ${sum} (cây hoa).`,
        walkthrough: {
          kind: 'vertical-calc',
          op: '+',
          topNum: a,
          bottomNum: b,
          result: sum,
        },
      });
    } else {
      const t1 = randInt(5, 8);
      const t2 = randInt(1, 3);
      const o1 = randInt(1, 5);
      const o2 = randInt(o1 + 1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const res = a - b;

      list.push({
        id: uid('p4-word'),
        planetId: 'planet-4',
        topicTag: 'Giải toán có lời văn (phạm vi 100)',
        type: 'input',
        prompt: `Cửa hàng có ${a} quyển vở, buổi sáng đã bán ${b} quyển vở. Hỏi cửa hàng còn lại bao nhiêu quyển vở?`,
        answer: String(res),
        inputUnit: 'quyển vở',
        hint: `Đã bán bớt đi nên Ánh Viên làm phép TRỪ có nhớ: ${a} − ${b}.`,
        explanation: `Số quyển vở cửa hàng còn lại là: ${a} − ${b} = ${res} (quyển vở).`,
        walkthrough: {
          kind: 'vertical-calc',
          op: '-',
          topNum: a,
          bottomNum: b,
          result: res,
        },
      });
    }
  }

  return shuffle(list);
}

/* =========================================================================
 * HÀNH TINH 5: LÀM QUEN VỚI HÌNH PHẲNG (Chủ đề 5, Bài 25–28)
 * ========================================================================= */
function genPlanet5(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Đo độ dài đoạn thẳng bằng thước cm (Bài 25)
  {
    const cm = randInt(4, 10);
    const pair = pick([
      ['A', 'B'],
      ['M', 'N'],
      ['C', 'D'],
    ]);
    list.push({
      id: uid('p5-ruler'),
      planetId: 'planet-5',
      topicTag: 'Điểm, đoạn thẳng & đo cm',
      type: 'input',
      prompt: `Quan sát thước đo trên hình. Đoạn thẳng ${pair[0]}${pair[1]} dài bao nhiêu xăng-ti-mét?`,
      answer: String(cm),
      inputUnit: 'cm',
      hint: `Điểm ${pair[0]} nằm ở vạch số 0, Ánh Viên xem điểm ${pair[1]} chỉ đúng vạch số mấy nhé!`,
      explanation: `Điểm ${pair[0]} trùng vạch 0 cm, điểm ${pair[1]} trùng vạch ${cm} cm nên đoạn thẳng ${pair[0]}${pair[1]} dài ${cm} cm.`,
      visual: {
        kind: 'geometry2d',
        variant: 'segment-ruler',
        points: pair,
        rulerCm: cm,
      },
    });
  }

  // 2. Ba điểm thẳng hàng (Bài 26)
  {
    const isCollinear = Math.random() < 0.55;
    const pts = pick([
      ['A', 'B', 'C'],
      ['M', 'N', 'P'],
      ['D', 'E', 'G'],
    ]);
    list.push({
      id: uid('p5-collinear'),
      planetId: 'planet-5',
      topicTag: 'Ba điểm thẳng hàng',
      type: 'truefalse',
      prompt: `Quan sát hình vẽ: Ba điểm ${pts[0]}, ${pts[1]}, ${pts[2]} là ba điểm thẳng hàng. Đúng (Đ) hay Sai (S)?`,
      options: ['Đ', 'S'],
      answer: isCollinear ? 'Đ' : 'S',
      hint: `Ba điểm thẳng hàng là ba điểm cùng nằm trên một đường thẳng.`,
      explanation: isCollinear
        ? `Đúng! Cả ba điểm ${pts[0]}, ${pts[1]}, ${pts[2]} cùng nằm trên một đường thẳng nên chúng thẳng hàng.`
        : `Sai! Điểm ${pts[1]} nằm lệch hẳn lên trên, không cùng nằm trên một đường thẳng với ${pts[0]} và ${pts[2]}.`,
      visual: {
        kind: 'geometry2d',
        variant: isCollinear ? 'collinear' : 'non-collinear',
        points: pts,
      },
    });
  }

  // 3. Đường thẳng và đường cong (Bài 26)
  {
    const isCurve = Math.random() < 0.55;
    list.push({
      id: uid('p5-curve'),
      planetId: 'planet-5',
      topicTag: 'Đường thẳng, đường cong',
      type: 'mcq',
      prompt: 'Đường được vẽ trong khung dưới đây là đường gì?',
      options: shuffle(['Đường cong', 'Đường thẳng', 'Đường gấp khúc', 'Hình tứ giác']),
      answer: isCurve ? 'Đường cong' : 'Đường thẳng',
      hint: `Quan sát xem đường vẽ thẳng tắp như mép thước hay uốn lượn mềm mại nhé!`,
      explanation: isCurve
        ? 'Đường vẽ uốn lượn mềm mại, không thẳng nên đây là Đường cong.'
        : 'Đường vẽ kéo dài thẳng tắp nên đây là Đường thẳng.',
      visual: {
        kind: 'geometry2d',
        variant: 'line-vs-curve',
        subLabel: isCurve ? 'curve' : 'line',
      },
    });
  }

  // 4. Tính độ dài đường gấp khúc 3 đoạn thẳng (Bài 26 & 28)
  {
    const labels = pick([
      ['A', 'B', 'C', 'D'],
      ['M', 'N', 'P', 'Q'],
    ]);
    const l1 = randInt(3, 8);
    const l2 = randInt(4, 9);
    const l3 = randInt(3, 7);
    const total = l1 + l2 + l3;
    const name = labels.join('');

    list.push({
      id: uid('p5-poly3'),
      planetId: 'planet-5',
      topicTag: 'Tính độ dài đường gấp khúc',
      type: 'input',
      prompt: `Tính độ dài đường gấp khúc ${name} gồm 3 đoạn thẳng như hình vẽ:`,
      answer: String(total),
      inputUnit: 'cm',
      hint: `Độ dài đường gấp khúc bằng TỔNG độ dài 3 đoạn thẳng: ${l1} + ${l2} + ${l3}.`,
      explanation: `Độ dài đường gấp khúc ${name} là: ${l1} + ${l2} + ${l3} = ${total} (cm).`,
      visual: {
        kind: 'polyline',
        labels,
        lengths: [l1, l2, l3],
        unit: 'cm',
      },
      walkthrough: {
        kind: 'polyline-sum',
        name,
        labels,
        lengths: [l1, l2, l3],
        unit: 'cm',
        total,
      },
    });
  }

  // 5. Tính độ dài đường gấp khúc 2 đoạn thẳng (dạng lời văn)
  {
    const l1 = randInt(6, 14);
    const l2 = randInt(5, 13);
    const total = l1 + l2;
    const labels = ['A', 'B', 'C'];
    list.push({
      id: uid('p5-poly2'),
      planetId: 'planet-5',
      topicTag: 'Tính độ dài đường gấp khúc',
      type: 'mcq',
      prompt: `Một con ốc sên bò theo đường gấp khúc ABC gồm đoạn AB dài ${l1} cm và đoạn BC dài ${l2} cm. Hỏi con ốc sên đã bò quãng đường dài bao nhiêu xăng-ti-mét?`,
      options: makeUnitDistractors(total, 'cm', [-3, -2, 2, 4, 10], 5),
      answer: `${total} cm`,
      hint: `Cộng độ dài hai đoạn AB và BC lại: ${l1} + ${l2}.`,
      explanation: `Quãng đường ốc sên bò là độ dài đường gấp khúc ABC: ${l1} + ${l2} = ${total} (cm).`,
      visual: {
        kind: 'polyline',
        labels,
        lengths: [l1, l2],
        unit: 'cm',
      },
      walkthrough: {
        kind: 'polyline-sum',
        name: 'ABC',
        labels,
        lengths: [l1, l2],
        unit: 'cm',
        total,
      },
    });
  }

  // 6. Nhận biết & đếm Hình tứ giác (Bài 28)
  {
    const askCount = Math.random() < 0.5;
    if (askCount) {
      list.push({
        id: uid('p5-quadcount'),
        planetId: 'planet-5',
        topicTag: 'Hình tứ giác',
        type: 'mcq',
        prompt: 'Quan sát hình vẽ dưới đây. Hỏi trong hình có tất cả bao nhiêu hình tứ giác?',
        options: shuffle(['2 hình tứ giác', '3 hình tứ giác', '4 hình tứ giác', '1 hình tứ giác']),
        answer: '3 hình tứ giác',
        hint: `Đếm từng mảnh nhỏ (1), (2) rồi đừng quên ghép cả (1) và (2) thành hình tứ giác lớn bên ngoài nhé!`,
        explanation: 'Có 2 hình tứ giác nhỏ là hình (1) và hình (2), cộng thêm 1 hình tứ giác lớn ghép từ (1) và (2). Tất cả có 3 hình tứ giác!',
        visual: {
          kind: 'geometry2d',
          variant: 'count-quads',
        },
      });
    } else {
      const verts = pick([
        ['A', 'B', 'C', 'D'],
        ['M', 'N', 'P', 'Q'],
      ]);
      list.push({
        id: uid('p5-quad'),
        planetId: 'planet-5',
        topicTag: 'Hình tứ giác',
        type: 'mcq',
        prompt: `Hình ${verts.join('')} dưới đây có mấy cạnh và được gọi là hình gì?`,
        options: shuffle([
          '4 cạnh – Hình tứ giác',
          '3 cạnh – Hình tam giác',
          '5 cạnh – Hình ngũ giác',
          '0 cạnh – Hình tròn',
        ]),
        answer: '4 cạnh – Hình tứ giác',
        hint: `Ánh Viên đếm số đoạn thẳng khép kín xung quanh hình: ${verts[0]}${verts[1]}, ${verts[1]}${verts[2]}, ${verts[2]}${verts[3]}, ${verts[3]}${verts[0]}.`,
        explanation: `Hình ${verts.join('')} có 4 cạnh khép kín nên được gọi là Hình tứ giác.`,
        visual: {
          kind: 'geometry2d',
          variant: 'quadrilateral',
          points: verts,
        },
      });
    }
  }

  return shuffle(list);
}

/* =========================================================================
 * HÀNH TINH 6: NGÀY – GIỜ, GIỜ – PHÚT, NGÀY – THÁNG (Chủ đề 6, Bài 29–32)
 * ========================================================================= */
function genPlanet6(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Xem đồng hồ: giờ đúng, :15, :30 (Bài 30)
  {
    const hour = randInt(1, 11);
    const minute = pick([0, 15, 30] as const);
    const correctLabel =
      minute === 0 ? `${hour} giờ` : `${hour} giờ ${minute} phút`;
    const wrong1 =
      minute === 15
        ? `${hour} giờ 30 phút`
        : minute === 30
        ? `${hour} giờ 15 phút`
        : `${hour} giờ 15 phút`;
    const wrong2 =
      minute === 0
        ? `${hour === 12 ? 1 : hour + 1} giờ`
        : `${hour === 12 ? 1 : hour + 1} giờ ${minute} phút`;
    const wrong3 =
      minute === 15
        ? `${hour} giờ 3 phút`
        : minute === 30
        ? `${hour} giờ 6 phút`
        : `${hour === 1 ? 12 : hour - 1} giờ 30 phút`;

    list.push({
      id: uid('p6-clock'),
      planetId: 'planet-6',
      topicTag: 'Xem đồng hồ (giờ – phút)',
      type: 'mcq',
      prompt: 'Quan sát đồng hồ trên hình. Hỏi đồng hồ đang chỉ mấy giờ?',
      options: shuffle([correctLabel, wrong1, wrong2, wrong3]),
      answer: correctLabel,
      hint: `Kim ngắn (màu cam) chỉ giờ, kim dài (màu xanh) chỉ phút: số 12 là đúng giờ, số 3 là 15 phút, số 6 là 30 phút.`,
      explanation: `Kim giờ ở ${minute === 0 ? `đúng số ${hour}` : `quá số ${hour} một chút`}, kim phút chỉ số ${
        minute === 0 ? '12 (0 phút)' : minute === 15 ? '3 (15 phút)' : '6 (30 phút)'
      }. Vậy đồng hồ chỉ ${correctLabel}.`,
      visual: {
        kind: 'clock',
        hour,
        minute,
        showAngleArc: false,
      },
    });
  }

  // 2. Giờ buổi chiều / tối theo 24 giờ (Bài 29)
  {
    const cases = [
      { h12: 1, period: 'chiều', h24: 13 },
      { h12: 2, period: 'chiều', h24: 14 },
      { h12: 3, period: 'chiều', h24: 15 },
      { h12: 4, period: 'chiều', h24: 16 },
      { h12: 5, period: 'chiều', h24: 17 },
      { h12: 6, period: 'tối', h24: 18 },
      { h12: 7, period: 'tối', h24: 19 },
      { h12: 8, period: 'tối', h24: 20 },
      { h12: 9, period: 'tối', h24: 21 },
      { h12: 10, period: 'đêm', h24: 22 },
    ];
    const c = pick(cases);
    const to24 = Math.random() < 0.55;

    if (to24) {
      list.push({
        id: uid('p6-24h'),
        planetId: 'planet-6',
        topicTag: 'Ngày – Giờ (hệ 24 giờ)',
        type: 'input',
        prompt: `${c.h12} giờ ${c.period} còn được gọi là mấy giờ?`,
        answer: String(c.h24),
        inputUnit: 'giờ',
        hint: `Từ buổi chiều trở đi, Ánh Viên lấy giờ đồng hồ cộng thêm 12 nhé: ${c.h12} + 12!`,
        explanation: `${c.h12} giờ ${c.period} tương ứng với ${c.h12} + 12 = ${c.h24} giờ.`,
      });
    } else {
      const correct = `${c.h12} giờ ${c.period}`;
      const options = shuffle([
        correct,
        `${c.h12} giờ sáng`,
        `${c.h12 === 10 ? 9 : c.h12 + 1} giờ ${c.period}`,
        `${c.h12 === 1 ? 2 : c.h12 - 1} giờ ${c.period}`,
      ]);
      list.push({
        id: uid('p6-24h'),
        planetId: 'planet-6',
        topicTag: 'Ngày – Giờ (hệ 24 giờ)',
        type: 'mcq',
        prompt: `Đồng hồ điện tử hiện ${c.h24}:00. Lúc đó là mấy giờ trong ngày?`,
        options,
        answer: correct,
        hint: `Ánh Viên lấy ${c.h24} − 12 để đổi sang giờ buổi ${c.period} nhé!`,
        explanation: `${c.h24} − 12 = ${c.h12}, nên ${c.h24} giờ là ${correct}.`,
      });
    }
  }

  // 3. Số ngày trong mỗi tháng (Bài 31)
  {
    const months = [
      { m: 1, days: '31 ngày' },
      { m: 2, days: '28 hoặc 29 ngày' },
      { m: 3, days: '31 ngày' },
      { m: 4, days: '30 ngày' },
      { m: 5, days: '31 ngày' },
      { m: 6, days: '30 ngày' },
      { m: 7, days: '31 ngày' },
      { m: 8, days: '31 ngày' },
      { m: 9, days: '30 ngày' },
      { m: 10, days: '31 ngày' },
      { m: 11, days: '30 ngày' },
      { m: 12, days: '31 ngày' },
    ];
    const picked = pick(months);
    list.push({
      id: uid('p6-month'),
      planetId: 'planet-6',
      topicTag: 'Ngày – Tháng',
      type: 'mcq',
      prompt: `Tháng ${picked.m} có bao nhiêu ngày?`,
      options: shuffle(['30 ngày', '31 ngày', '28 hoặc 29 ngày', '25 ngày']),
      answer: picked.days,
      hint: `Nhớ mẹo: Tháng 4, 6, 9, 11 có 30 ngày; Tháng 2 có 28 hoặc 29 ngày; các tháng còn lại có 31 ngày!`,
      explanation: `Theo lịch năm, tháng ${picked.m} có ${picked.days}.`,
    });
  }

  // 4. Xem tờ lịch: tính ngày tuần sau / tuần trước (±7 ngày)
  {
    const weekday = pick(['Thứ Hai', 'Thứ Tư', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật']);
    const askNextWeek = Math.random() < 0.6;
    if (askNextWeek) {
      const d = randInt(3, 21);
      const ans = d + 7;
      list.push({
        id: uid('p6-cal'),
        planetId: 'planet-6',
        topicTag: 'Xem tờ lịch tháng',
        type: 'input',
        prompt: `Nếu ${weekday} tuần này là ngày ${d} của tháng thì ${weekday} tuần sau là ngày bao nhiêu?`,
        answer: String(ans),
        hint: `Một tuần lễ có 7 ngày! Ánh Viên lấy ngày ${d} cộng thêm 7 ngày nhé.`,
        explanation: `Một tuần có 7 ngày nên ${weekday} tuần sau là ngày: ${d} + 7 = ${ans}.`,
      });
    } else {
      const d = randInt(10, 27);
      const ans = d - 7;
      list.push({
        id: uid('p6-cal'),
        planetId: 'planet-6',
        topicTag: 'Xem tờ lịch tháng',
        type: 'input',
        prompt: `Nếu ${weekday} tuần này là ngày ${d} của tháng thì ${weekday} tuần trước là ngày bao nhiêu?`,
        answer: String(ans),
        hint: `Một tuần lễ có 7 ngày! Muốn tìm tuần trước, Ánh Viên lấy ${d} − 7 nhé.`,
        explanation: `${weekday} tuần trước cách 7 ngày nên là ngày: ${d} − 7 = ${ans}.`,
      });
    }
  }

  // 5. Kiến thức 1 ngày = 24 giờ, 1 giờ = 60 phút (Đúng / Sai)
  {
    const st = pick([
      {
        text: 'Một ngày có 24 giờ và một giờ có 60 phút.',
        isTrue: true,
        exp: 'Đúng! 1 ngày = 24 giờ và 1 giờ = 60 phút.',
      },
      {
        text: 'Khi đồng hồ chỉ 9 giờ 30 phút thì kim phút chỉ đúng vào số 6.',
        isTrue: true,
        exp: 'Đúng! Kim phút chỉ số 6 là 30 phút (9 giờ 30 phút hay 9 giờ rưỡi).',
      },
      {
        text: 'Một ngày có 12 giờ.',
        isTrue: false,
        exp: 'Sai! Một ngày có 24 giờ (12 giờ buổi sáng/trưa và 12 giờ buổi chiều/tối/đêm).',
      },
      {
        text: 'Khi kim phút chỉ số 3 là đồng hồ chỉ 3 phút.',
        isTrue: false,
        exp: 'Sai! Khi kim phút chỉ số 3 là 15 phút, không phải 3 phút.',
      },
    ]);
    list.push({
      id: uid('p6-tf'),
      planetId: 'planet-6',
      topicTag: 'Ngày – Giờ & Giờ – Phút',
      type: 'truefalse',
      prompt: `Nhận định sau Đúng (Đ) hay Sai (S)?\n"${st.text}"`,
      options: ['Đ', 'S'],
      answer: st.isTrue ? 'Đ' : 'S',
      hint: `Nhớ lại: 1 ngày = 24 giờ, 1 giờ = 60 phút, kim phút chỉ số 3 là 15 phút và số 6 là 30 phút.`,
      explanation: st.exp,
    });
  }

  // 6. Thời gian học / hoạt động trong ngày
  {
    const startH = randInt(7, 15);
    const dur = randInt(1, 3);
    const endH = startH + dur;
    list.push({
      id: uid('p6-dur'),
      planetId: 'planet-6',
      topicTag: 'Tính thời gian trong ngày',
      type: 'input',
      prompt: `Công chúa Ánh Viên đi tham quan Lâu đài Kẹo Ngọt từ ${startH} giờ đến ${endH} giờ. Hỏi chuyến tham quan kéo dài mấy giờ?`,
      answer: String(dur),
      inputUnit: 'giờ',
      hint: `Lấy giờ kết thúc trừ giờ bắt đầu: ${endH} − ${startH}.`,
      explanation: `Thời gian tham quan là: ${endH} − ${startH} = ${dur} (giờ).`,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HK2-1: PHÉP NHÂN, PHÉP CHIA — BẢNG NHÂN & CHIA 2, 5 (Tập 2, Chủ đề 8)
 * ========================================================================= */
function genHK2_1(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Chuyển tổng các số hạng bằng nhau thành phép nhân
  {
    const base = pick([2, 3, 4, 5]);
    const times = randInt(3, 6);
    const sumExpr = Array.from({ length: times }, () => base).join(' + ');
    const ans = `${base} × ${times}`;
    list.push({
      id: uid('hk21-to-mul'),
      planetId: 'hk2-1',
      topicTag: 'Phép nhân từ tổng các số hạng bằng nhau',
      type: 'mcq',
      prompt: `Tổng ${sumExpr} được viết thành phép nhân nào sau đây?`,
      options: shuffle([
        ans,
        `${base} × ${times + 1}`,
        `${base} + ${times}`,
        `${base + 1} × ${times}`,
      ]),
      answer: ans,
      hint: `Đếm xem số ${base} được lấy mấy lần: có ${times} số ${base} cộng lại → ${base} × ${times}.`,
      explanation: `Số ${base} được lấy ${times} lần nên ${sumExpr} = ${base} × ${times} = ${base * times}.`,
    });
  }

  // 2. Bảng nhân 2 hoặc Bảng nhân 5
  {
    const table = pick([2, 5]);
    const n = randInt(2, 10);
    const prod = table * n;
    list.push({
      id: uid('hk21-mul'),
      planetId: 'hk2-1',
      topicTag: `Bảng nhân ${table}`,
      type: 'input',
      prompt: `Tính nhẩm:  ${table} × ${n} = ?`,
      answer: String(prod),
      hint: `Ánh Viên nhẩm theo bảng nhân ${table} (đếm thêm ${table} đúng ${n} lần) nhé!`,
      explanation: `Theo bảng nhân ${table}, ta có: ${table} × ${n} = ${prod}.`,
    });
  }

  // 3. Thừa số – Tích / Số bị chia – Số chia – Thương
  {
    const isMul = Math.random() < 0.5;
    if (isMul) {
      const a = pick([2, 5]);
      const b = randInt(3, 9);
      const p = a * b;
      const askProd = Math.random() < 0.5;
      list.push({
        id: uid('hk21-term'),
        planetId: 'hk2-1',
        topicTag: 'Thừa số, Tích & Số bị chia, Thương',
        type: 'mcq',
        prompt: `Trong phép nhân ${a} × ${b} = ${p}, số ${askProd ? p : a} được gọi là gì?`,
        options: shuffle(['Thừa số', 'Tích', 'Số bị chia', 'Thương']),
        answer: askProd ? 'Tích' : 'Thừa số',
        hint: `Trong phép nhân: Thừa số × Thừa số = Tích.`,
        explanation: `Trong phép nhân ${a} × ${b} = ${p}: ${a} và ${b} là thừa số, ${p} là tích.`,
      });
    } else {
      const d = pick([2, 5]);
      const q = randInt(2, 9);
      const dividend = d * q;
      const role = pick(['sbc', 'sc', 'thuong'] as const);
      const shown = role === 'sbc' ? dividend : role === 'sc' ? d : q;
      const label =
        role === 'sbc' ? 'Số bị chia' : role === 'sc' ? 'Số chia' : 'Thương';
      list.push({
        id: uid('hk21-term'),
        planetId: 'hk2-1',
        topicTag: 'Thừa số, Tích & Số bị chia, Thương',
        type: 'mcq',
        prompt: `Trong phép chia ${dividend} : ${d} = ${q}, số ${shown} được gọi là gì?`,
        options: shuffle(['Số bị chia', 'Số chia', 'Thương', 'Thừa số']),
        answer: label,
        hint: `Nhớ thứ tự phép chia: Số bị chia : Số chia = Thương.`,
        explanation: `Trong phép chia ${dividend} : ${d} = ${q}: ${dividend} là số bị chia, ${d} là số chia, ${q} là thương.`,
      });
    }
  }

  // 4. Bảng chia 2 hoặc Bảng chia 5
  {
    const d = pick([2, 5]);
    const q = randInt(2, 10);
    const dividend = d * q;
    list.push({
      id: uid('hk21-div'),
      planetId: 'hk2-1',
      topicTag: `Bảng chia ${d}`,
      type: 'input',
      prompt: `Tính nhẩm:  ${dividend} : ${d} = ?`,
      answer: String(q),
      hint: `Ánh Viên nhẩm ngược lại: ${d} nhân với mấy thì bằng ${dividend}?`,
      explanation: `Vì ${d} × ${q} = ${dividend} nên ${dividend} : ${d} = ${q}.`,
    });
  }

  // 5. Toán có lời văn nhân / chia 2, 5
  {
    const isDiv = Math.random() < 0.5;
    if (isDiv) {
      const groups = pick([2, 5]);
      const each = randInt(2, 8);
      const total = groups * each;
      list.push({
        id: uid('hk21-word'),
        planetId: 'hk2-1',
        topicTag: 'Toán lời văn nhân, chia 2 và 5',
        type: 'input',
        prompt: `Ánh Viên chia đều ${total} chiếc bánh vào ${groups} đĩa. Hỏi mỗi đĩa có mấy chiếc bánh?`,
        answer: String(each),
        inputUnit: 'chiếc bánh',
        hint: `Chia đều vào ${groups} đĩa nên Ánh Viên làm phép CHIA: ${total} : ${groups}.`,
        explanation: `Mỗi đĩa có số chiếc bánh là: ${total} : ${groups} = ${each} (chiếc bánh).`,
      });
    } else {
      const perBox = pick([2, 5]);
      const boxes = randInt(3, 9);
      const total = perBox * boxes;
      list.push({
        id: uid('hk21-word'),
        planetId: 'hk2-1',
        topicTag: 'Toán lời văn nhân, chia 2 và 5',
        type: 'input',
        prompt: `Mỗi hộp có ${perBox} chiếc bút chì màu. Hỏi ${boxes} hộp như vậy có tất cả bao nhiêu chiếc bút chì màu?`,
        answer: String(total),
        inputUnit: 'chiếc',
        hint: `Mỗi hộp ${perBox} chiếc, có ${boxes} hộp → làm phép NHÂN: ${perBox} × ${boxes}.`,
        explanation: `${boxes} hộp có tất cả số bút chì màu là: ${perBox} × ${boxes} = ${total} (chiếc).`,
      });
    }
  }

  // 6. So sánh tích / thương
  {
    const a = pick([2, 5]);
    const b = randInt(3, 8);
    const leftVal = a * b;
    const rightVal = pick([2, 5]) * randInt(3, 8);
    const cmp = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
    list.push({
      id: uid('hk21-cmp'),
      planetId: 'hk2-1',
      topicTag: 'So sánh phép nhân, chia',
      type: 'compare',
      prompt: 'Chọn dấu thích hợp (<, =, >):',
      compareLeft: `${a} × ${b}`,
      compareRight: `${rightVal}`,
      options: ['<', '=', '>'],
      answer: cmp,
      hint: `Tính ${a} × ${b} = ${leftVal}, rồi so sánh với ${rightVal}.`,
      explanation: `Ta có ${a} × ${b} = ${leftVal}. Vì ${leftVal} ${cmp} ${rightVal} nên điền dấu "${cmp}".`,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HK2-2: KHỐI TRỤ – KHỐI CẦU & SỐ TRONG PHẠM VI 1 000 (Tập 2, Chủ đề 9–10)
 * ========================================================================= */
function genHK2_2(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Nhận biết Khối trụ, Khối cầu, Khối lập phương, Khối hộp chữ nhật
  {
    const solids = [
      { solid: 'cylinder' as const, name: 'Khối trụ', hint: 'Giống chiếc lon nước ngọt hoặc hộp đựng cầu lông' },
      { solid: 'sphere' as const, name: 'Khối cầu', hint: 'Tròn đều mọi phía như quả bóng bàn hay viên bi' },
      { solid: 'cube' as const, name: 'Khối lập phương', hint: 'Giống khối rubik hoặc viên xúc xắc 6 mặt vuông bằng nhau' },
      { solid: 'cuboid' as const, name: 'Khối hộp chữ nhật', hint: 'Giống hộp sữa giấy hoặc viên gạch' },
    ];
    const picked = pick(solids);
    list.push({
      id: uid('hk22-solid'),
      planetId: 'hk2-2',
      topicTag: 'Khối trụ, khối cầu',
      type: 'mcq',
      prompt: 'Khối hình dưới đây có tên gọi là gì?',
      options: shuffle(['Khối trụ', 'Khối cầu', 'Khối lập phương', 'Khối hộp chữ nhật']),
      answer: picked.name,
      hint: `Mẹo nhận biết: ${picked.hint}.`,
      explanation: `Hình vẽ minh họa ${picked.name} (${picked.hint.toLowerCase()}).`,
      visual: {
        kind: 'solid3d',
        solid: picked.solid,
      },
    });
  }

  // 2. Cấu tạo số có 3 chữ số (trăm, chục, đơn vị)
  {
    const h = randInt(1, 9);
    const t = randInt(0, 9);
    const u = randInt(1, 9);
    const num = h * 100 + t * 10 + u;
    list.push({
      id: uid('hk22-build'),
      planetId: 'hk2-2',
      topicTag: 'Đọc, viết số có 3 chữ số',
      type: 'input',
      prompt: `Số gồm ${h} trăm, ${t} chục và ${u} đơn vị được viết là số nào?`,
      answer: String(num),
      hint: `Viết lần lượt từ trái sang phải: hàng trăm (${h}) → hàng chục (${t}) → hàng đơn vị (${u}).`,
      explanation: `Số gồm ${h} trăm, ${t} chục và ${u} đơn vị viết là ${num} (đọc là "${numberToVietnameseWords(num)}").`,
    });
  }

  // 3. Viết số thành tổng các trăm, chục, đơn vị
  {
    const h = randInt(2, 9);
    const t = randInt(1, 9);
    const u = randInt(1, 9);
    const num = h * 100 + t * 10 + u;
    const correct = `${h * 100} + ${t * 10} + ${u}`;
    list.push({
      id: uid('hk22-expand'),
      planetId: 'hk2-2',
      topicTag: 'Viết số thành tổng trăm, chục, đơn vị',
      type: 'mcq',
      prompt: `Số ${num} được viết thành tổng các trăm, chục, đơn vị là:`,
      options: shuffle([
        correct,
        `${h * 100} + ${u * 10} + ${t}`,
        `${h} + ${t} + ${u}`,
        `${h * 10} + ${t * 10} + ${u}`,
      ]),
      answer: correct,
      hint: `${h} trăm = ${h * 100}, ${t} chục = ${t * 10}, ${u} đơn vị = ${u}.`,
      explanation: `Số ${num} gồm ${h} trăm, ${t} chục và ${u} đơn vị nên ${num} = ${correct}.`,
    });
  }

  // 4. So sánh hai số có 3 chữ số
  {
    const h = randInt(2, 8);
    const sameH = Math.random() < 0.6;
    const a = h * 100 + randInt(1, 8) * 10 + randInt(0, 9);
    const b = (sameH ? h : randInt(2, 9)) * 100 + randInt(1, 8) * 10 + randInt(0, 9);
    const cmp = a > b ? '>' : a < b ? '<' : '=';
    list.push({
      id: uid('hk22-cmp'),
      planetId: 'hk2-2',
      topicTag: 'So sánh số trong phạm vi 1 000',
      type: 'compare',
      prompt: 'So sánh hai số có 3 chữ số:',
      compareLeft: String(a),
      compareRight: String(b),
      options: ['<', '=', '>'],
      answer: cmp,
      hint: `So sánh chữ số hàng trăm trước; nếu bằng nhau thì so hàng chục, rồi hàng đơn vị.`,
      explanation: `So sánh từng hàng từ trái sang phải, ta thấy ${a} ${cmp} ${b}.`,
    });
  }

  // 5. Số liền trước / liền sau trong phạm vi 1 000
  {
    const n = pick([200, 399, 500, 609, 799, 999, randInt(125, 880)]);
    const askPrev = n === 999 ? false : Math.random() < 0.5;
    const ans = askPrev ? n - 1 : n + 1;
    list.push({
      id: uid('hk22-adj'),
      planetId: 'hk2-2',
      topicTag: 'Số liền trước, liền sau đến 1 000',
      type: 'input',
      prompt: `Tìm số ${askPrev ? 'liền trước' : 'liền sau'} của số ${n}.`,
      answer: String(ans),
      hint: `Số liền trước lấy ${n} − 1, số liền sau lấy ${n} + 1.`,
      explanation: `Số ${askPrev ? 'liền trước' : 'liền sau'} của ${n} là ${formatVN(ans)}.`,
    });
  }

  // 6. Đơn vị, chục, trăm, nghìn (Đúng / Sai)
  {
    const st = pick([
      {
        text: '10 trăm bằng 1 nghìn, viết là 1 000.',
        isTrue: true,
        exp: 'Đúng! 10 đơn vị = 1 chục, 10 chục = 1 trăm, 10 trăm = 1 nghìn (1 000).',
      },
      {
        text: 'Số 405 đọc là "Bốn trăm linh năm".',
        isTrue: true,
        exp: 'Đúng! Hàng chục là 0 nên đọc là "linh", vậy 405 đọc là "Bốn trăm linh năm".',
      },
      {
        text: 'Số lớn nhất có ba chữ số là 900.',
        isTrue: false,
        exp: 'Sai! Số lớn nhất có ba chữ số là 999.',
      },
    ]);
    list.push({
      id: uid('hk22-tf'),
      planetId: 'hk2-2',
      topicTag: 'Số đến 1 000',
      type: 'truefalse',
      prompt: `Nhận định sau Đúng (Đ) hay Sai (S)?\n"${st.text}"`,
      options: ['Đ', 'S'],
      answer: st.isTrue ? 'Đ' : 'S',
      hint: `Nhớ lại bảng đơn vị – chục – trăm – nghìn trong SGK Toán 2 Tập 2 nhé!`,
      explanation: st.exp,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HK2-3: ĐỘ DÀI (dm, m, km), TIỀN VIỆT NAM & CỘNG TRỪ 1 000 (Chủ đề 11–12)
 * ========================================================================= */
function genHK2_3(): MathQuestion[] {
  const list: MathQuestion[] = [];

  // 1. Đổi đơn vị độ dài dm, m, cm, km
  {
    const mode = pick(['dm-cm', 'm-dm', 'm-cm', 'km-m'] as const);
    if (mode === 'dm-cm') {
      const v = randInt(2, 9);
      const ans = v * 10;
      list.push({
        id: uid('hk23-len'),
        planetId: 'hk2-3',
        topicTag: 'Đổi đơn vị độ dài (dm, m, km)',
        type: 'input',
        prompt: `Đổi đơn vị đo độ dài:  ${v} dm = ? cm`,
        answer: String(ans),
        inputUnit: 'cm',
        hint: `1 dm = 10 cm → thêm 1 chữ số 0 vào bên phải số ${v}!`,
        explanation: `Vì 1 dm = 10 cm nên ${v} dm = ${ans} cm.`,
        walkthrough: {
          kind: 'unit-convert',
          category: 'length',
          ladder: ['m', 'dm', 'cm'],
          fromUnit: 'dm',
          toUnit: 'cm',
          fromValue: v,
          multiplierLabel: '× 10',
          zerosToFly: 1,
          convertedMain: ans,
          finalResult: `${ans} cm`,
        },
      });
    } else if (mode === 'm-dm') {
      const v = randInt(2, 9);
      const ans = v * 10;
      list.push({
        id: uid('hk23-len'),
        planetId: 'hk2-3',
        topicTag: 'Đổi đơn vị độ dài (dm, m, km)',
        type: 'input',
        prompt: `Đổi đơn vị đo độ dài:  ${v} m = ? dm`,
        answer: String(ans),
        inputUnit: 'dm',
        hint: `1 m = 10 dm → thêm 1 chữ số 0 vào bên phải số ${v}!`,
        explanation: `Vì 1 m = 10 dm nên ${v} m = ${ans} dm.`,
        walkthrough: {
          kind: 'unit-convert',
          category: 'length',
          ladder: ['m', 'dm', 'cm'],
          fromUnit: 'm',
          toUnit: 'dm',
          fromValue: v,
          multiplierLabel: '× 10',
          zerosToFly: 1,
          convertedMain: ans,
          finalResult: `${ans} dm`,
        },
      });
    } else if (mode === 'm-cm') {
      const v = randInt(2, 8);
      const ans = v * 100;
      list.push({
        id: uid('hk23-len'),
        planetId: 'hk2-3',
        topicTag: 'Đổi đơn vị độ dài (dm, m, km)',
        type: 'input',
        prompt: `Đổi đơn vị đo độ dài:  ${v} m = ? cm`,
        answer: String(ans),
        inputUnit: 'cm',
        hint: `1 m = 100 cm → thêm 2 chữ số 0 vào bên phải số ${v}!`,
        explanation: `Vì 1 m = 100 cm nên ${v} m = ${ans} cm.`,
        walkthrough: {
          kind: 'unit-convert',
          category: 'length',
          ladder: ['m', 'dm', 'cm'],
          fromUnit: 'm',
          toUnit: 'cm',
          fromValue: v,
          multiplierLabel: '× 100',
          zerosToFly: 2,
          convertedMain: ans,
          finalResult: `${ans} cm`,
        },
      });
    } else {
      const v = randInt(1, 5);
      const ans = v * 1000;
      list.push({
        id: uid('hk23-len'),
        planetId: 'hk2-3',
        topicTag: 'Đổi đơn vị độ dài (dm, m, km)',
        type: 'input',
        prompt: `Đổi đơn vị đo độ dài:  ${v} km = ? m`,
        answer: String(ans),
        inputUnit: 'm',
        hint: `1 km = 1 000 m → thêm 3 chữ số 0 vào bên phải số ${v}!`,
        explanation: `Vì 1 km = 1 000 m nên ${v} km = ${formatVN(ans)} m.`,
        walkthrough: {
          kind: 'unit-convert',
          category: 'length',
          ladder: ['km', 'm'],
          fromUnit: 'km',
          toUnit: 'm',
          fromValue: v,
          multiplierLabel: '× 1 000',
          zerosToFly: 3,
          convertedMain: ans,
          finalResult: `${formatVN(ans)} m`,
        },
      });
    }
  }

  // 2. Tiền Việt Nam (tờ 100đ, 200đ, 500đ, 1 000đ)
  {
    const combos = [
      { desc: '1 tờ 500 đồng và 2 tờ 200 đồng', total: 900 },
      { desc: '1 tờ 500 đồng và 3 tờ 100 đồng', total: 800 },
      { desc: '2 tờ 200 đồng và 2 tờ 100 đồng', total: 600 },
      { desc: '1 tờ 500 đồng, 1 tờ 200 đồng và 1 tờ 100 đồng', total: 800 },
      { desc: '2 tờ 500 đồng', total: 1000 },
    ];
    const c = pick(combos);
    list.push({
      id: uid('hk23-money'),
      planetId: 'hk2-3',
      topicTag: 'Tiền Việt Nam',
      type: 'mcq',
      prompt: `Trong ống tiết kiệm của Ánh Viên có ${c.desc}. Hỏi có tất cả bao nhiêu đồng?`,
      options: makeUnitDistractors(c.total, 'đồng', [-200, -100, 100, 200], 300),
      answer: `${formatVN(c.total)} đồng`,
      hint: `Ánh Viên cộng giá trị của tất cả các tờ tiền lại nhé!`,
      explanation: `Tổng số tiền là ${formatVN(c.total)} đồng.`,
    });
  }

  // 3. Phép cộng trong phạm vi 1 000 (có nhớ)
  {
    const a = randInt(125, 489);
    const b = randInt(114, 999 - a);
    const sum = a + b;
    list.push({
      id: uid('hk23-add1000'),
      planetId: 'hk2-3',
      topicTag: 'Cộng trong phạm vi 1 000',
      type: 'input',
      prompt: `Đặt tính rồi tính:  ${a} + ${b} = ?`,
      answer: String(sum),
      hint: `Đặt thẳng hàng đơn vị – hàng chục – hàng trăm rồi cộng lần lượt từ phải sang trái.`,
      explanation: `Đặt tính cộng từ phải sang trái: ${a} + ${b} = ${sum}.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: '+',
        topNum: a,
        bottomNum: b,
        result: sum,
      },
    });
  }

  // 4. Phép trừ trong phạm vi 1 000 (có nhớ)
  {
    const a = randInt(420, 895);
    const b = randInt(125, a - 110);
    const diff = a - b;
    list.push({
      id: uid('hk23-sub1000'),
      planetId: 'hk2-3',
      topicTag: 'Trừ trong phạm vi 1 000',
      type: 'input',
      prompt: `Đặt tính rồi tính:  ${a} − ${b} = ?`,
      answer: String(diff),
      hint: `Trừ lần lượt từ phải sang trái (hàng đơn vị → hàng chục → hàng trăm), nhớ trừ trả 1 nếu có mượn!`,
      explanation: `Đặt tính trừ từ phải sang trái: ${a} − ${b} = ${diff}.`,
      walkthrough: {
        kind: 'vertical-calc',
        op: '-',
        topNum: a,
        bottomNum: b,
        result: diff,
      },
    });
  }

  // 5. Tính nhẩm số tròn trăm
  {
    const isAdd = Math.random() < 0.5;
    const h1 = isAdd ? randInt(2, 5) : randInt(5, 9);
    const h2 = isAdd ? randInt(1, 9 - h1) : randInt(1, h1 - 1);
    const a = h1 * 100;
    const b = h2 * 100;
    const ans = isAdd ? a + b : a - b;
    list.push({
      id: uid('hk23-mental'),
      planetId: 'hk2-3',
      topicTag: 'Tính nhẩm số tròn trăm',
      type: 'input',
      prompt: `Tính nhẩm:  ${a} ${isAdd ? '+' : '−'} ${b} = ?`,
      answer: String(ans),
      hint: `Nhẩm theo trăm: ${h1} trăm ${isAdd ? 'cộng' : 'trừ'} ${h2} trăm bằng ${isAdd ? h1 + h2 : h1 - h2} trăm.`,
      explanation: `${h1} trăm ${isAdd ? '+' : '−'} ${h2} trăm = ${isAdd ? h1 + h2 : h1 - h2} trăm, tức là ${ans}.`,
    });
  }

  // 6. So sánh độ dài
  {
    const mVal = randInt(2, 6);
    const dmVal = mVal * 10 + pick([-5, 0, 5, 10]);
    const cmp = mVal * 10 > dmVal ? '>' : mVal * 10 < dmVal ? '<' : '=';
    list.push({
      id: uid('hk23-cmp'),
      planetId: 'hk2-3',
      topicTag: 'So sánh đơn vị độ dài',
      type: 'compare',
      prompt: 'Đổi cùng đơn vị rồi chọn dấu thích hợp:',
      compareLeft: `${mVal} m`,
      compareRight: `${dmVal} dm`,
      options: ['<', '=', '>'],
      answer: cmp,
      hint: `Đổi ${mVal} m = ${mVal * 10} dm, rồi so sánh với ${dmVal} dm.`,
      explanation: `Vì ${mVal} m = ${mVal * 10} dm và ${mVal * 10} ${cmp} ${dmVal} nên điền dấu "${cmp}".`,
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * HK2-4: BIỂU ĐỒ TRANH & CHẮC CHẮN – CÓ THỂ – KHÔNG THỂ (Tập 2, Chủ đề 13)
 * ========================================================================= */
function genHK2_4(): MathQuestion[] {
  const list: MathQuestion[] = [];

  const v1 = randInt(4, 10);
  const v2 = randInt(3, 9);
  const v3 = randInt(5, 12);
  const v4 = randInt(2, 8);
  const bars = [
    { label: 'Cam', value: v1, color: '#F97316' },
    { label: 'Táo', value: v2, color: '#EF4444' },
    { label: 'Xoài', value: v3, color: '#F59E0B' },
    { label: 'Nho', value: v4, color: '#8B5CF6' },
  ];
  // Ensure unique maximum
  const maxBar = bars.reduce((best, cur) => (cur.value > best.value ? cur : best), bars[0]);
  const dupMax = bars.filter((b) => b.value === maxBar.value);
  if (dupMax.length > 1) {
    maxBar.value += 2;
  }

  // 1. Đọc loại nhiều nhất từ biểu đồ
  list.push({
    id: uid('hk24-max'),
    planetId: 'hk2-4',
    topicTag: 'Đọc biểu đồ tranh',
    type: 'mcq',
    prompt: 'Quan sát biểu đồ số quả mà nhóm Ánh Viên thu hoạch được. Loại quả nào có số lượng NHIỀU NHẤT?',
    options: shuffle(bars.map((b) => b.label)),
    answer: maxBar.label,
    hint: `Tìm cột cao nhất (có số lớn nhất) trên biểu đồ nhé!`,
    explanation: `Cột ${maxBar.label} cao nhất với ${maxBar.value} quả nên ${maxBar.label} có số lượng nhiều nhất.`,
    visual: {
      kind: 'barchart',
      title: 'Số quả thu hoạch được',
      unit: 'quả',
      bars,
    },
  });

  // 2. Tính tổng 2 loại quả trên biểu đồ
  list.push({
    id: uid('hk24-sum'),
    planetId: 'hk2-4',
    topicTag: 'Tính toán từ biểu đồ',
    type: 'input',
    prompt: 'Dựa vào biểu đồ, tính tổng số quả Cam và quả Táo:',
    answer: String(bars[0].value + bars[1].value),
    inputUnit: 'quả',
    hint: `Lấy số quả Cam (${bars[0].value}) cộng số quả Táo (${bars[1].value}).`,
    explanation: `Tổng số quả Cam và Táo là: ${bars[0].value} + ${bars[1].value} = ${bars[0].value + bars[1].value} (quả).`,
    visual: {
      kind: 'barchart',
      title: 'Số quả thu hoạch được',
      unit: 'quả',
      bars,
    },
  });

  // 3. Xác suất: Chắc chắn / Không thể (hộp 1 màu)
  {
    const askImpossible = Math.random() < 0.5;
    list.push({
      id: uid('hk24-certain'),
      planetId: 'hk2-4',
      topicTag: 'Chắc chắn – Có thể – Không thể',
      type: 'mcq',
      prompt: askImpossible
        ? 'Trong hộp kín chỉ có toàn bóng màu đỏ. Không nhìn vào hộp, Ánh Viên lấy ra 1 quả bóng. Khả năng lấy được bóng màu xanh là:'
        : 'Trong hộp kín chỉ có toàn bóng màu vàng. Không nhìn vào hộp, Ánh Viên lấy ra 1 quả bóng. Khả năng lấy được bóng màu vàng là:',
      options: shuffle(['Chắc chắn', 'Có thể', 'Không thể', 'Chưa xác định']),
      answer: askImpossible ? 'Không thể' : 'Chắc chắn',
      hint: askImpossible
        ? `Trong hộp không hề có quả bóng xanh nào cả!`
        : `Trong hộp chỉ toàn là bóng vàng nên lấy quả nào cũng là bóng vàng!`,
      explanation: askImpossible
        ? 'Vì trong hộp chỉ có bóng đỏ, không có bóng xanh nên KHÔNG THỂ lấy được bóng màu xanh.'
        : 'Vì trong hộp chỉ toàn bóng vàng nên CHẮC CHẮN lấy được bóng màu vàng.',
    });
  }

  // 4. Xác suất: Có thể (hộp 2 màu)
  {
    const red = randInt(2, 5);
    const blue = randInt(2, 5);
    list.push({
      id: uid('hk24-possible'),
      planetId: 'hk2-4',
      topicTag: 'Chắc chắn – Có thể – Không thể',
      type: 'mcq',
      prompt: `Trong túi có ${red} viên bi đỏ và ${blue} viên bi xanh. Không nhìn vào túi, Ánh Viên lấy ra 1 viên bi. Khả năng lấy được viên bi màu đỏ là:`,
      options: shuffle(['Chắc chắn', 'Có thể', 'Không thể', 'Không bao giờ']),
      answer: 'Có thể',
      hint: `Trong túi có cả bi đỏ lẫn bi xanh nên lúc lấy có thể trúng bi đỏ, cũng có thể trúng bi xanh!`,
      explanation: `Vì trong túi có cả bi đỏ và bi xanh nên CÓ THỂ lấy được viên bi đỏ (không chắc chắn, cũng không phải không thể).`,
    });
  }

  // 5. Gieo xúc xắc 6 mặt (Đúng / Sai)
  {
    const st = pick([
      {
        text: 'Khi gieo một con xúc xắc 6 mặt (từ 1 đến 6 chấm), KHÔNG THỂ xuất hiện mặt 7 chấm.',
        isTrue: true,
        exp: 'Đúng! Con xúc xắc chỉ có các mặt từ 1 đến 6 chấm nên không thể ra mặt 7 chấm.',
      },
      {
        text: 'Khi gieo một con xúc xắc 6 mặt, CHẮC CHẮN sẽ xuất hiện mặt 6 chấm.',
        isTrue: false,
        exp: 'Sai! Chỉ CÓ THỂ xuất hiện mặt 6 chấm vì còn có thể ra mặt 1, 2, 3, 4 hoặc 5 chấm.',
      },
    ]);
    list.push({
      id: uid('hk24-tf'),
      planetId: 'hk2-4',
      topicTag: 'Chắc chắn – Có thể – Không thể',
      type: 'truefalse',
      prompt: `Nhận định sau Đúng (Đ) hay Sai (S)?\n"${st.text}"`,
      options: ['Đ', 'S'],
      answer: st.isTrue ? 'Đ' : 'S',
      hint: `Con xúc xắc có 6 mặt ghi từ 1 đến 6 chấm.`,
      explanation: st.exp,
    });
  }

  // 6. Hơn kém nhau trên biểu đồ
  {
    const hi = Math.max(bars[2].value, bars[3].value);
    const lo = Math.min(bars[2].value, bars[3].value);
    const hiName = bars[2].value >= bars[3].value ? bars[2].label : bars[3].label;
    const loName = bars[2].value >= bars[3].value ? bars[3].label : bars[2].label;
    const diff = hi - lo;
    list.push({
      id: uid('hk24-diff'),
      planetId: 'hk2-4',
      topicTag: 'Đọc biểu đồ tranh',
      type: 'input',
      prompt: `Trên biểu đồ, số quả ${hiName} nhiều hơn số quả ${loName} bao nhiêu quả?`,
      answer: String(diff),
      inputUnit: 'quả',
      hint: `Lấy số quả ${hiName} (${hi}) trừ số quả ${loName} (${lo}).`,
      explanation: `Số quả ${hiName} nhiều hơn số quả ${loName} là: ${hi} − ${lo} = ${diff} (quả).`,
      visual: {
        kind: 'barchart',
        title: 'Số quả thu hoạch được',
        unit: 'quả',
        bars,
      },
    });
  }

  return shuffle(list);
}

/* =========================================================================
 * PUBLIC API (Preserves exact signatures & randomizes every call!)
 * ========================================================================= */
export function generatePlanetQuestions(planetId: PlanetId, count = 6): MathQuestion[] {
  const generators: Record<PlanetId, () => MathQuestion[]> = {
    'planet-1': genPlanet1,
    'planet-2': genPlanet2,
    'planet-3': genPlanet3,
    'planet-4': genPlanet4,
    'planet-5': genPlanet5,
    'planet-6': genPlanet6,
    'hk2-1': genHK2_1,
    'hk2-2': genHK2_2,
    'hk2-3': genHK2_3,
    'hk2-4': genHK2_4,
  };

  const gen = generators[planetId];
  const pool: MathQuestion[] = [];
  while (pool.length < count) {
    pool.push(...gen());
  }
  return pool.slice(0, count);
}

/**
 * Generates a balanced Term 1 Grade 2 Mock Exam of the requested size (10 or 15 questions)
 * drawing fresh randomized questions evenly across all 6 Term 1 chapters.
 */
export function generateMockExamHK1(count = 12): MathQuestion[] {
  const planetIds: PlanetId[] = [
    'planet-1',
    'planet-2',
    'planet-3',
    'planet-4',
    'planet-5',
    'planet-6',
  ];
  const exam: MathQuestion[] = [];
  const perPlanet = Math.max(1, Math.ceil(count / planetIds.length));

  for (const pid of planetIds) {
    const qs = generatePlanetQuestions(pid, perPlanet);
    exam.push(...qs);
  }
  return shuffle(exam).slice(0, count);
}

/**
 * Generates similar practice questions targeting Ánh Viên's weak topics
 * for the "Ôn lại câu sai" review mode.
 */
export function generateSimilarQuestionsForTopics(
  targets: { planetId: PlanetId; topicTag: string }[],
  totalCount = 6
): MathQuestion[] {
  if (targets.length === 0) return [];
  const result: MathQuestion[] = [];
  let cursor = 0;

  while (result.length < totalCount) {
    const target = targets[cursor % targets.length];
    cursor += 1;
    let found: MathQuestion | undefined;

    for (let attempt = 0; attempt < 4; attempt += 1) {
      const batch = generatePlanetQuestions(target.planetId, 6);
      const exact = batch.find((q) => q.topicTag === target.topicTag);
      if (exact) {
        found = exact;
        break;
      }
    }

    if (!found) {
      const fallback = generatePlanetQuestions(target.planetId, 1)[0];
      if (fallback) found = fallback;
    }

    if (found) {
      result.push(found);
    } else {
      break;
    }
  }

  return result;
}

/**
 * Normalizes student input answers (strips spaces, thousand dots, commas)
 * and compares cleanly against canonical answer.
 */
export function isAnswerCorrect(question: MathQuestion, rawInput: string): boolean {
  const clean = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[\s.,]/g, '');

  if (question.type === 'input') {
    return clean(rawInput) === clean(question.answer);
  }
  return rawInput.trim() === question.answer.trim();
}
