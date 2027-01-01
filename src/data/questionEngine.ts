import { DIVISIBILITY_RULES, PERCENT_FRACTION_TABLE } from './mathData';
import type { Difficulty, DrillOptions, Question } from '../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildNumericChoices(answer: number, spread = 10): string[] {
  const set = new Set<number>([answer]);
  const deltas = [-spread, -Math.max(1, Math.round(spread / 2)), -2, -1, 1, 2, Math.max(1, Math.round(spread / 2)), spread, 10, -10];
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const delta = pick(deltas);
    const candidate = answer + delta;
    if (candidate >= 0 && candidate !== answer) {
      set.add(candidate);
    } else {
      const alt = answer + randInt(1, Math.max(4, spread));
      if (alt !== answer) set.add(alt);
    }
  }
  return shuffle(Array.from(set).slice(0, 4).map(String));
}

function genCalcQuestion(difficulty: Difficulty, opPref: DrillOptions['calcOp'] = 'mix'): Question {
  const ops: Array<'add' | 'sub' | 'mul' | 'div'> =
    opPref && opPref !== 'mix' ? [opPref] : ['add', 'sub', 'mul', 'div'];
  const op = pick(ops);

  let a = 0;
  let b = 0;
  let ans = 0;
  let symbol = '+';
  let tag = 'FAST CALC';
  let explanation = '';

  if (op === 'add') {
    symbol = '+';
    tag = 'ADDITION';
    const range = difficulty === 'easy' ? [12, 99] : difficulty === 'medium' ? [45, 399] : [120, 999];
    a = randInt(range[0], range[1]);
    b = randInt(range[0], range[1]);
    ans = a + b;
    explanation = `${a} + ${b} = ${ans}`;
  } else if (op === 'sub') {
    symbol = '−';
    tag = 'SUBTRACTION';
    const range = difficulty === 'easy' ? [15, 99] : difficulty === 'medium' ? [80, 499] : [200, 999];
    a = randInt(range[0], range[1]);
    b = randInt(Math.floor(range[0] * 0.5), a - 1);
    ans = a - b;
    explanation = `${a} − ${b} = ${ans}`;
  } else if (op === 'mul') {
    symbol = '×';
    tag = 'MULTIPLY';
    if (difficulty === 'easy') {
      a = randInt(4, 15);
      b = randInt(3, 12);
    } else if (difficulty === 'medium') {
      a = randInt(11, 29);
      b = randInt(6, 15);
    } else {
      a = randInt(15, 49);
      b = randInt(11, 25);
    }
    ans = a * b;
    explanation = `${a} × ${b} = ${ans}`;
  } else {
    symbol = '÷';
    tag = 'DIVISION';
    const divisorRange = difficulty === 'easy' ? [2, 12] : difficulty === 'medium' ? [4, 18] : [6, 25];
    const quotientRange = difficulty === 'easy' ? [3, 15] : difficulty === 'medium' ? [6, 24] : [11, 39];
    b = randInt(divisorRange[0], divisorRange[1]);
    ans = randInt(quotientRange[0], quotientRange[1]);
    a = b * ans;
    explanation = `${a} ÷ ${b} = ${ans} (since ${b} × ${ans} = ${a})`;
  }

  return {
    id: `calc-${Date.now()}-${Math.random()}`,
    moduleId: 'calc',
    tag,
    prompt: `${a} ${symbol} ${b} = ?`,
    answer: String(ans),
    choices: buildNumericChoices(ans, op === 'mul' ? Math.max(8, Math.round(ans * 0.08)) : 10),
    explanation,
    allowKeypad: true,
  };
}

function genTablesQuestion(difficulty: Difficulty, tableRange: DrillOptions['tableRange'] = '12-20'): Question {
  let minT = 2;
  let maxT = 12;

  if (typeof tableRange === 'number') {
    minT = tableRange;
    maxT = tableRange;
  } else if (tableRange === '12-20') {
    minT = 12;
    maxT = 20;
  } else if (tableRange === '12-25') {
    minT = 12;
    maxT = 25;
  }

  const base = randInt(minT, maxT);
  const mult = randInt(difficulty === 'easy' ? 2 : 3, difficulty === 'hard' ? 12 : 10);
  const prod = base * mult;

  const missingFactor = difficulty !== 'easy' && Math.random() < 0.35;

  if (missingFactor) {
    return {
      id: `tbl-${Date.now()}-${Math.random()}`,
      moduleId: 'tables',
      tag: `TABLE OF ${base}`,
      prompt: `${base} × ? = ${prod}`,
      answer: String(mult),
      choices: buildNumericChoices(mult, 3),
      explanation: `${prod} ÷ ${base} = ${mult}`,
      allowKeypad: true,
    };
  }

  return {
    id: `tbl-${Date.now()}-${Math.random()}`,
    moduleId: 'tables',
    tag: `TABLE OF ${base}`,
    prompt: `${base} × ${mult} = ?`,
    answer: String(prod),
    choices: buildNumericChoices(prod, base),
    explanation: `${base} × ${mult} = ${prod}`,
    allowKeypad: true,
  };
}

function genPercentQuestion(difficulty: Difficulty): Question {
  const pool = PERCENT_FRACTION_TABLE.filter((entry) => {
    if (difficulty === 'easy') return entry.tier === 'easy';
    if (difficulty === 'medium') return entry.tier === 'easy' || entry.tier === 'medium';
    return true;
  });

  const target = pick(pool);
  const toFraction = Math.random() < 0.5;

  const distractors = shuffle(pool.filter((e) => e.fraction !== target.fraction)).slice(0, 3);

  if (toFraction) {
    return {
      id: `pct-${Date.now()}-${Math.random()}`,
      moduleId: 'percent',
      tag: '% → FRACTION',
      prompt: `${target.percent}`,
      subtext: 'Convert to fraction',
      answer: target.fraction,
      choices: shuffle([target.fraction, ...distractors.map((d) => d.fraction)]),
      explanation: `${target.fraction} = ${target.percent} (${target.decimal})`,
      allowKeypad: false,
    };
  }

  return {
    id: `pct-${Date.now()}-${Math.random()}`,
    moduleId: 'percent',
    tag: 'FRACTION → %',
    prompt: `${target.fraction}`,
    subtext: 'Convert to percentage',
    answer: target.percent,
    choices: shuffle([target.percent, ...distractors.map((d) => d.percent)]),
    explanation: `${target.fraction} = ${target.percent} (${target.decimal})`,
    allowKeypad: false,
  };
}

function genPowersQuestion(difficulty: Difficulty, powerMode: DrillOptions['powerMode'] = 'mix'): Question {
  const modes: Array<'sq' | 'cube' | 'root'> =
    powerMode && powerMode !== 'mix' ? [powerMode] : ['sq', 'cube', 'root'];
  const mode = pick(modes);

  const sqMax = difficulty === 'easy' ? 15 : difficulty === 'medium' ? 25 : 35;
  const cubeMax = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 15 : 20;

  if (mode === 'sq') {
    const n = randInt(difficulty === 'easy' ? 2 : 11, sqMax);
    const ans = n * n;
    return {
      id: `pow-${Date.now()}-${Math.random()}`,
      moduleId: 'powers',
      tag: 'SQUARE',
      prompt: `${n}² = ?`,
      answer: String(ans),
      choices: buildNumericChoices(ans, Math.max(10, n * 2)),
      explanation: `${n} × ${n} = ${ans}`,
      allowKeypad: true,
    };
  }

  if (mode === 'cube') {
    const n = randInt(2, cubeMax);
    const ans = n * n * n;
    return {
      id: `pow-${Date.now()}-${Math.random()}`,
      moduleId: 'powers',
      tag: 'CUBE',
      prompt: `${n}³ = ?`,
      answer: String(ans),
      choices: buildNumericChoices(ans, Math.max(12, n * n)),
      explanation: `${n} × ${n} × ${n} = ${ans}`,
      allowKeypad: true,
    };
  }

  // Roots
  const useCubeRoot = Math.random() < 0.45;
  if (useCubeRoot) {
    const n = randInt(3, cubeMax);
    const val = n * n * n;
    return {
      id: `pow-${Date.now()}-${Math.random()}`,
      moduleId: 'powers',
      tag: 'CUBE ROOT',
      prompt: `∛${val} = ?`,
      answer: String(n),
      choices: buildNumericChoices(n, 3),
      explanation: `${n}³ = ${val}`,
      allowKeypad: true,
    };
  }

  const n = randInt(4, sqMax);
  const val = n * n;
  return {
    id: `pow-${Date.now()}-${Math.random()}`,
    moduleId: 'powers',
    tag: 'SQUARE ROOT',
    prompt: `√${val} = ?`,
    answer: String(n),
    choices: buildNumericChoices(n, 4),
    explanation: `${n}² = ${val}`,
    allowKeypad: true,
  };
}

function genDivisibilityQuestion(difficulty: Difficulty): Question {
  const allowedDivisors =
    difficulty === 'easy'
      ? [2, 3, 4, 5, 9, 10]
      : difficulty === 'medium'
      ? [3, 4, 6, 8, 9, 11]
      : [4, 6, 7, 8, 9, 11, 12];

  const divisor = pick(allowedDivisors);
  const shouldBeDivisible = Math.random() < 0.5;
  const ruleObj = DIVISIBILITY_RULES.find((r) => r.divisor === divisor)!;

  const minMult = difficulty === 'easy' ? 15 : difficulty === 'medium' ? 40 : 120;
  const maxMult = difficulty === 'easy' ? 99 : difficulty === 'medium' ? 350 : 750;

  let num = divisor * randInt(minMult, maxMult);
  if (!shouldBeDivisible) {
    const offset = randInt(1, divisor - 1);
    num += offset;
  }

  const isDiv = num % divisor === 0;
  return {
    id: `div-${Date.now()}-${Math.random()}`,
    moduleId: 'divisibility',
    tag: `DIVISIBLE BY ${divisor}?`,
    prompt: `${num.toLocaleString()} ÷ ${divisor}`,
    subtext: `Is ${num.toLocaleString()} divisible by ${divisor}?`,
    answer: isDiv ? 'YES' : 'NO',
    choices: ['YES', 'NO'],
    explanation: isDiv
      ? `YES! ${num.toLocaleString()} = ${divisor} × ${num / divisor}. Rule: ${ruleObj.rule}`
      : `NO (rem ${num % divisor}). Rule: ${ruleObj.rule}`,
    isBinary: true,
    allowKeypad: false,
  };
}

function genCompareQuestion(difficulty: Difficulty): Question {
  const maxDen = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 16 : 25;
  const minDen = difficulty === 'easy' ? 2 : 4;

  const isEq = Math.random() < 0.2;
  let n1 = randInt(1, maxDen - 1);
  let d1 = randInt(Math.max(minDen, n1 + 1), maxDen);
  let n2 = randInt(1, maxDen - 1);
  let d2 = randInt(Math.max(minDen, n2 + 1), maxDen);

  if (isEq) {
    const mult = pick([2, 3]);
    n2 = n1 * mult;
    d2 = d1 * mult;
  }

  const left = n1 * d2;
  const right = n2 * d1;
  const answer = left < right ? '<' : left > right ? '>' : '=';

  return {
    id: `cmp-${Date.now()}-${Math.random()}`,
    moduleId: 'compare',
    tag: 'VALUE CLASH',
    prompt: `${n1}/${d1}   ?   ${n2}/${d2}`,
    subtext: 'Pick <, =, or >',
    answer,
    choices: ['<', '=', '>'],
    explanation: `Cross-multiply: ${n1}×${d2}=${left} vs ${n2}×${d1}=${right} → ${answer}`,
    allowKeypad: false,
  };
}

function genComplementQuestion(difficulty: Difficulty): Question {
  const base =
    difficulty === 'easy'
      ? 100
      : difficulty === 'medium'
      ? pick([100, 1000])
      : pick([1000, 10000]);

  const n = randInt(Math.floor(base * 0.11), base - 11);
  const ans = base - n;

  return {
    id: `cpl-${Date.now()}-${Math.random()}`,
    moduleId: 'complement',
    tag: `COMPLEMENT TO ${base.toLocaleString()}`,
    prompt: `${base.toLocaleString()} − ${n.toLocaleString()} = ?`,
    subtext: 'All from 9, last from 10',
    answer: String(ans),
    choices: buildNumericChoices(ans, base >= 1000 ? 10 : 5),
    explanation: `${n.toLocaleString()} + ${ans.toLocaleString()} = ${base.toLocaleString()}`,
    allowKeypad: true,
  };
}

function genPctChangeQuestion(difficulty: Difficulty): Question {
  const easyVals = [10, 20, 25, 50, -10, -20, -25, -50];
  const medVals = [10, 15, 20, 25, 30, 40, 50, -10, -15, -20, -25, -30, -40];
  const hardVals = [5, 10, 12, 15, 20, 25, 30, 35, 40, 50, 60, -5, -10, -12, -15, -20, -25, -30, -40];
  const pool = difficulty === 'easy' ? easyVals : difficulty === 'medium' ? medVals : hardVals;

  const x = pick(pool);
  const y = pick(pool);
  const rawNet = x + y + (x * y) / 100;
  const rounded = Math.round(rawNet * 100) / 100;

  const fmt = (v: number) => (v > 0 ? `+${v}%` : v < 0 ? `−${Math.abs(v)}%` : '0%');
  const ans = fmt(rounded);

  const distractorSet = new Set<string>([ans, fmt(x + y)]);
  const offsets = [-10, -5, -4, -2, -1, 1, 2, 4, 5, 10];
  let guard = 0;
  while (distractorSet.size < 4 && guard < 40) {
    guard++;
    const cand = Math.round((rounded + pick(offsets)) * 100) / 100;
    distractorSet.add(fmt(cand));
  }

  return {
    id: `pch-${Date.now()}-${Math.random()}`,
    moduleId: 'pctchange',
    tag: 'SUCCESSIVE % CHANGE',
    prompt: `${fmt(x)}  then  ${fmt(y)}`,
    subtext: 'Net % change = x + y + xy/100',
    answer: ans,
    choices: shuffle(Array.from(distractorSet).slice(0, 4)),
    explanation: `${x} + (${y}) + (${x}×${y})/100 = ${rounded} → ${ans}`,
    allowKeypad: false,
  };
}

function genAlphaQuestion(difficulty: Difficulty): Question {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const idx = randInt(0, 25); // 0-indexed
  const ch = letters[idx];
  const pos = idx + 1;
  const revPos = 27 - pos;
  const oppCh = letters[25 - idx];

  const modeRoll = Math.random();
  const mode: 'fwd' | 'rev' | 'opp' =
    difficulty === 'easy'
      ? modeRoll < 0.65 ? 'fwd' : 'opp'
      : modeRoll < 0.4 ? 'fwd' : modeRoll < 0.7 ? 'opp' : 'rev';

  if (mode === 'opp') {
    const distractors = new Set<string>([oppCh]);
    while (distractors.size < 4) {
      distractors.add(letters[randInt(0, 25)]);
    }
    return {
      id: `alp-${Date.now()}-${Math.random()}`,
      moduleId: 'alpha',
      tag: 'OPPOSITE PAIR',
      prompt: `${ch}  ↔  ?`,
      subtext: 'Reverse alphabet pair (sum = 27)',
      answer: oppCh,
      choices: shuffle(Array.from(distractors)),
      explanation: `${ch}(${pos}) + ${oppCh}(${revPos}) = 27`,
      allowKeypad: false,
    };
  }

  if (mode === 'rev') {
    const revSet = new Set<number>([revPos]);
    const offsets = shuffle([-3, -2, -1, 1, 2, 3, 4, -4]);
    for (const d of offsets) {
      if (revSet.size >= 4) break;
      const cand = revPos + d;
      if (cand >= 1 && cand <= 26) revSet.add(cand);
    }
    return {
      id: `alp-${Date.now()}-${Math.random()}`,
      moduleId: 'alpha',
      tag: 'REVERSE RANK',
      prompt: `${ch} from Z = ?`,
      subtext: 'Z = 1, Y = 2 … A = 26',
      answer: String(revPos),
      choices: shuffle(Array.from(revSet).map(String)),
      explanation: `27 − ${ch}(${pos}) = ${revPos}`,
      allowKeypad: true,
    };
  }

  return {
    id: `alp-${Date.now()}-${Math.random()}`,
    moduleId: 'alpha',
    tag: 'LETTER RANK',
    prompt: `${ch} = ?`,
    subtext: 'EJOTY = 5, 10, 15, 20, 25',
    answer: String(pos),
    choices: buildNumericChoices(pos, 3),
    explanation: `${ch} is letter #${pos} in A–Z`,
    allowKeypad: true,
  };
}

function genSeriesQuestion(difficulty: Difficulty): Question {
  const roll = Math.random();
  let seq: number[] = [];
  let ans = 0;
  let explanation = '';

  if (difficulty === 'easy' || roll < 0.28) {
    // Arithmetic progression
    const start = randInt(3, 25);
    const step = randInt(difficulty === 'easy' ? 3 : 6, difficulty === 'hard' ? 17 : 12);
    seq = [start, start + step, start + step * 2, start + step * 3];
    ans = start + step * 4;
    explanation = `Constant difference +${step} each step → ${seq[3]} + ${step} = ${ans}`;
  } else if (roll < 0.56) {
    // Increasing step
    const start = randInt(2, 15);
    const d0 = randInt(1, 3);
    const inc = pick([1, 2, 3]);
    seq = [start];
    let cur = start;
    let d = d0;
    for (let i = 0; i < 3; i++) {
      cur += d;
      seq.push(cur);
      d += inc;
    }
    ans = cur + d;
    explanation = `Gaps grow by +${inc}: next gap is +${d} → ${cur} + ${d} = ${ans}`;
  } else if (roll < 0.78) {
    // Squares or Squares + 1
    const base = randInt(2, difficulty === 'hard' ? 9 : 6);
    const offset = pick([0, 1, -1]);
    seq = [0, 1, 2, 3].map((k) => (base + k) * (base + k) + offset);
    ans = (base + 4) * (base + 4) + offset;
    explanation = `Pattern: n²${offset > 0 ? '+1' : offset < 0 ? '−1' : ''} → ${base + 4}²${offset > 0 ? '+1' : offset < 0 ? '−1' : ''} = ${ans}`;
  } else {
    // Geometric x2 or x3
    const start = randInt(2, 5);
    const mult = difficulty === 'hard' ? pick([2, 3]) : 2;
    seq = [0, 1, 2, 3].map((k) => start * Math.pow(mult, k));
    ans = start * Math.pow(mult, 4);
    explanation = `Multiply by ×${mult} each step → ${seq[3]} × ${mult} = ${ans}`;
  }

  return {
    id: `ser-${Date.now()}-${Math.random()}`,
    moduleId: 'series',
    tag: 'NUMBER SERIES',
    prompt: `${seq.join(', ')}, ?`,
    subtext: 'Find the missing number',
    answer: String(ans),
    choices: buildNumericChoices(ans, Math.max(4, Math.round(ans * 0.12))),
    explanation,
    allowKeypad: true,
  };
}

function genLetterSeriesQuestion(difficulty: Difficulty): Question {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const roll = Math.random();

  if (roll < 0.45) {
    // Constant jump
    const step = pick(difficulty === 'easy' ? [2, 3] : [2, 3, 4, -2, -3]);
    const startIdx = step > 0 ? randInt(0, 25 - step * 4) : randInt(Math.abs(step) * 4, 25);
    const seq = [0, 1, 2, 3].map((k) => letters[startIdx + k * step]);
    const ans = letters[startIdx + 4 * step];
    const distractors = new Set<string>([ans]);
    while (distractors.size < 4) {
      distractors.add(letters[randInt(0, 25)]);
    }
    return {
      id: `lser-${Date.now()}-${Math.random()}`,
      moduleId: 'letterseries',
      tag: 'LETTER SERIES',
      prompt: `${seq.join(', ')}, ?`,
      subtext: 'Find the next letter',
      answer: ans,
      choices: shuffle(Array.from(distractors)),
      explanation: `Constant shift of ${step > 0 ? `+${step}` : step} → ${ans}`,
      allowKeypad: false,
    };
  }

  if (roll < 0.78) {
    // Increasing jump (+1, +2, +3, +4)
    const startIdx = randInt(0, 12);
    const seq = [0, 1, 3, 6].map((off) => letters[startIdx + off]);
    const ans = letters[startIdx + 10];
    const distractors = new Set<string>([ans]);
    while (distractors.size < 4) {
      distractors.add(letters[randInt(0, 25)]);
    }
    return {
      id: `lser-${Date.now()}-${Math.random()}`,
      moduleId: 'letterseries',
      tag: 'LETTER SERIES',
      prompt: `${seq.join(', ')}, ?`,
      subtext: 'Watch the growing gap',
      answer: ans,
      choices: shuffle(Array.from(distractors)),
      explanation: `Gaps +1, +2, +3, +4 → ${seq[3]} + 4 = ${ans}`,
      allowKeypad: false,
    };
  }

  // Opposite pair series: AZ, BY, CX, DW, ?
  const startIdx = randInt(0, 18);
  const makePair = (i: number) => `${letters[i]}${letters[25 - i]}`;
  const seq = [0, 1, 2, 3].map((k) => makePair(startIdx + k));
  const ans = makePair(startIdx + 4);
  const distractors = new Set<string>([
    ans,
    makePair(Math.min(25, startIdx + 5)),
    `${letters[startIdx + 4]}${letters[Math.max(0, 24 - (startIdx + 4))]}`,
    `${letters[Math.min(25, startIdx + 5)]}${letters[25 - (startIdx + 4)]}`,
  ]);
  while (distractors.size < 4) {
    distractors.add(makePair(randInt(0, 25)));
  }
  return {
    id: `lser-${Date.now()}-${Math.random()}`,
    moduleId: 'letterseries',
    tag: 'OPPOSITE PAIRS',
    prompt: `${seq.join(', ')}, ?`,
    subtext: 'Find the next pair',
    answer: ans,
    choices: shuffle(Array.from(distractors).slice(0, 4)),
    explanation: `Each pair sums to 27 (opposite letters) → ${ans}`,
    allowKeypad: false,
  };
}

function genAnalogyQuestion(difficulty: Difficulty): Question {
  const useOddOne = Math.random() < 0.35;

  if (useOddOne) {
    const mode = pick(['square', 'prime', 'mult'] as const);
    if (mode === 'square') {
      const sqs = shuffle([16, 25, 36, 49, 64, 81, 100, 121, 144]).slice(0, 3);
      const odd = pick([18, 28, 38, 45, 52, 68, 75, 92]);
      return {
        id: `anl-${Date.now()}-${Math.random()}`,
        moduleId: 'analogy',
        tag: 'ODD ONE OUT',
        prompt: 'Pick the odd number',
        subtext: '3 share a hidden property',
        answer: String(odd),
        choices: shuffle([...sqs.map(String), String(odd)]),
        explanation: `${odd} is NOT a perfect square (${sqs.join(', ')} are squares).`,
        allowKeypad: false,
      };
    }
    if (mode === 'prime') {
      const primes = shuffle([11, 13, 17, 19, 23, 29, 31, 37]).slice(0, 3);
      const odd = pick([15, 21, 25, 27, 33, 35, 39]);
      return {
        id: `anl-${Date.now()}-${Math.random()}`,
        moduleId: 'analogy',
        tag: 'ODD ONE OUT',
        prompt: 'Pick the odd number',
        subtext: 'Check prime vs composite',
        answer: String(odd),
        choices: shuffle([...primes.map(String), String(odd)]),
        explanation: `${odd} is composite; the other 3 are prime numbers.`,
        allowKeypad: false,
      };
    }
    const base = pick([6, 7, 8, 9]);
    const mults = shuffle([2, 3, 4, 5, 6]).slice(0, 3).map((m) => base * m);
    const odd = base * randInt(2, 6) + randInt(1, base - 1);
    return {
      id: `anl-${Date.now()}-${Math.random()}`,
      moduleId: 'analogy',
      tag: 'ODD ONE OUT',
      prompt: 'Pick the odd number',
      subtext: 'Check divisibility',
      answer: String(odd),
      choices: shuffle([...mults.map(String), String(odd)]),
      explanation: `${odd} is NOT divisible by ${base} (${mults.join(', ')} are).`,
      allowKeypad: false,
    };
  }

  // Number analogy A : B :: C : ?
  const kind = pick(['sq', 'sq1', 'cube', 'lin'] as const);
  let a = randInt(3, difficulty === 'hard' ? 12 : 9);
  let c = randInt(3, difficulty === 'hard' ? 14 : 10);
  if (c === a) c += 1;

  if (kind === 'sq') {
    return {
      id: `anl-${Date.now()}-${Math.random()}`,
      moduleId: 'analogy',
      tag: 'NUMBER ANALOGY',
      prompt: `${a} : ${a * a} :: ${c} : ?`,
      answer: String(c * c),
      choices: buildNumericChoices(c * c, 8),
      explanation: `Rule: n → n² (${c}² = ${c * c})`,
      allowKeypad: true,
    };
  }
  if (kind === 'sq1') {
    return {
      id: `anl-${Date.now()}-${Math.random()}`,
      moduleId: 'analogy',
      tag: 'NUMBER ANALOGY',
      prompt: `${a} : ${a * a + 1} :: ${c} : ?`,
      answer: String(c * c + 1),
      choices: buildNumericChoices(c * c + 1, 8),
      explanation: `Rule: n → n² + 1 (${c}² + 1 = ${c * c + 1})`,
      allowKeypad: true,
    };
  }
  if (kind === 'cube') {
    a = randInt(2, 6);
    c = randInt(2, 7);
    if (c === a) c += 1;
    return {
      id: `anl-${Date.now()}-${Math.random()}`,
      moduleId: 'analogy',
      tag: 'NUMBER ANALOGY',
      prompt: `${a} : ${a * a * a} :: ${c} : ?`,
      answer: String(c * c * c),
      choices: buildNumericChoices(c * c * c, 12),
      explanation: `Rule: n → n³ (${c}³ = ${c * c * c})`,
      allowKeypad: true,
    };
  }
  const k = randInt(3, 6);
  const b = randInt(1, 5);
  return {
    id: `anl-${Date.now()}-${Math.random()}`,
    moduleId: 'analogy',
    tag: 'NUMBER ANALOGY',
    prompt: `${a} : ${a * k + b} :: ${c} : ?`,
    answer: String(c * k + b),
    choices: buildNumericChoices(c * k + b, 6),
    explanation: `Rule: n × ${k} + ${b} = ${c * k + b}`,
    allowKeypad: true,
  };
}

function genCodingQuestion(difficulty: Difficulty): Question {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const words = ['CAT', 'DOG', 'SUN', 'BOX', 'PEN', 'TOP', 'MAP', 'CUP', 'HAT', 'KEY', 'WIN', 'BAT', 'SKY', 'RUN', 'RED', 'BIG'];
  const [w1, w2] = shuffle(words).slice(0, 2);

  const shiftWord = (w: string, shift: number) =>
    w
      .split('')
      .map((ch) => letters[(letters.indexOf(ch) + shift + 26) % 26])
      .join('');

  const oppositeWord = (w: string) =>
    w
      .split('')
      .map((ch) => letters[25 - letters.indexOf(ch)])
      .join('');

  const useOpposite = difficulty !== 'easy' && Math.random() < 0.35;

  if (useOpposite) {
    const c1 = oppositeWord(w1);
    const ans = oppositeWord(w2);
    const distractors = new Set<string>([ans, shiftWord(w2, 1), shiftWord(w2, -1), oppositeWord(w2.split('').reverse().join(''))]);
    while (distractors.size < 4) {
      distractors.add(shiftWord(ans, pick([-2, -1, 1, 2])));
    }
    return {
      id: `cod-${Date.now()}-${Math.random()}`,
      moduleId: 'coding',
      tag: 'CODING–DECODING',
      prompt: `${w1} → ${c1}`,
      subtext: `Code for ${w2} = ?`,
      answer: ans,
      choices: shuffle(Array.from(distractors).slice(0, 4)),
      explanation: `Opposite letters (A↔Z): ${w2} → ${ans}`,
      allowKeypad: false,
    };
  }

  const shift = pick(difficulty === 'easy' ? [1, 2] : [1, 2, 3, -1, -2]);
  const c1 = shiftWord(w1, shift);
  const ans = shiftWord(w2, shift);
  const distractors = new Set<string>([
    ans,
    shiftWord(w2, shift + 1),
    shiftWord(w2, shift - 1),
    shiftWord(w2, shift + 2),
  ]);
  return {
    id: `cod-${Date.now()}-${Math.random()}`,
    moduleId: 'coding',
    tag: 'CODING–DECODING',
    prompt: `${w1} → ${c1}`,
    subtext: `Code for ${w2} = ?`,
    answer: ans,
    choices: shuffle(Array.from(distractors).slice(0, 4)),
    explanation: `Each letter shifted ${shift > 0 ? `+${shift}` : shift} → ${w2} = ${ans}`,
    allowKeypad: false,
  };
}

export function generateQuestion(options: DrillOptions): Question {
  switch (options.moduleId) {
    case 'calc':
      return genCalcQuestion(options.difficulty, options.calcOp);
    case 'tables':
      return genTablesQuestion(options.difficulty, options.tableRange);
    case 'percent':
      return genPercentQuestion(options.difficulty);
    case 'powers':
      return genPowersQuestion(options.difficulty, options.powerMode);
    case 'divisibility':
      return genDivisibilityQuestion(options.difficulty);
    case 'compare':
      return genCompareQuestion(options.difficulty);
    case 'complement':
      return genComplementQuestion(options.difficulty);
    case 'pctchange':
      return genPctChangeQuestion(options.difficulty);
    case 'alpha':
      return genAlphaQuestion(options.difficulty);
    case 'series':
      return genSeriesQuestion(options.difficulty);
    case 'letterseries':
      return genLetterSeriesQuestion(options.difficulty);
    case 'analogy':
      return genAnalogyQuestion(options.difficulty);
    case 'coding':
      return genCodingQuestion(options.difficulty);
  }
}
