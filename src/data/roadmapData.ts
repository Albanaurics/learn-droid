export interface RoadmapQuestion {
  prompt: string;
  hint: string;
  answer: string;
  choices: string[];
  explanation: string;
}

export interface RoadmapStage {
  id: string;
  stageNum: number;
  title: string;
  subtitle: string;
  accent: string;
  xpReward: number;
  hook: string;
  steps: string[];
  exampleTitle: string;
  exampleSteps: string[];
  tip: string;
  buildQuestions: () => RoadmapQuestion[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function numChoices(ans: number, step = 10): string[] {
  const s = new Set<number>([ans]);
  const deltas = [-step, step, -1, 1, -2, 2, -step * 2, step * 2, 10, -10];
  for (const d of shuffle(deltas)) {
    if (s.size >= 4) break;
    if (ans + d >= 0 && ans + d !== ans) s.add(ans + d);
  }
  return shuffle(Array.from(s).slice(0, 4).map(String));
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1-add',
    stageNum: 1,
    title: 'SPLIT & ADD',
    subtitle: 'Add left-to-right mentally',
    accent: '#4cc9f0',
    xpReward: 40,
    hook: 'Stop carrying digits right-to-left! Add big place values first, then add the ones.',
    steps: [
      'Split both numbers into tens and ones.',
      'Add the tens first (bigger chunk).',
      'Add the ones separately, then combine both!',
    ],
    exampleTitle: '47 + 36 = ?',
    exampleSteps: ['40 + 30 = 70', '7 + 6 = 13', '70 + 13 = 83'],
    tip: 'Your brain reads left-to-right — adding the same way cuts mental errors in half!',
    buildQuestions: () =>
      Array.from({ length: 5 }, () => {
        const a = randInt(23, 89);
        const b = randInt(14, 78);
        const ans = a + b;
        const t1 = Math.floor(a / 10) * 10;
        const o1 = a % 10;
        const t2 = Math.floor(b / 10) * 10;
        const o2 = b % 10;
        return {
          prompt: `${a} + ${b} = ?`,
          hint: `Try (${t1}+${t2}) + (${o1}+${o2})`,
          answer: String(ans),
          choices: numChoices(ans, 10),
          explanation: `(${t1}+${t2}) + (${o1}+${o2}) = ${t1 + t2} + ${o1 + o2} = ${ans}`,
        };
      }),
  },
  {
    id: 'stage-2-sub',
    stageNum: 2,
    title: 'BASE SUBTRACT',
    subtitle: 'All from 9, last from 10',
    accent: '#06d6a0',
    xpReward: 45,
    hook: 'Subtracting from 100 or 1,000 takes zero borrowing with the Vedic complement trick.',
    steps: [
      'Subtract every digit from 9 (left to right).',
      'Subtract the LAST digit from 10.',
      'No borrowing, no mistakes!',
    ],
    exampleTitle: '1000 − 638 = ?',
    exampleSteps: ['9 − 6 = 3', '9 − 3 = 6', '10 − 8 = 2  →  362'],
    tip: 'For 100 − ab: do (9 − a) then (10 − b). Fast as lightning!',
    buildQuestions: () =>
      Array.from({ length: 5 }, (_, idx) => {
        const base = idx < 2 ? 100 : 1000;
        const n = base === 100 ? randInt(12, 88) : randInt(121, 889);
        const ans = base - n;
        return {
          prompt: `${base} − ${n} = ?`,
          hint: 'All from 9, last from 10',
          answer: String(ans),
          choices: numChoices(ans, base === 100 ? 5 : 10),
          explanation: `${n} + ${ans} = ${base}`,
        };
      }),
  },
  {
    id: 'stage-3-mul11',
    stageNum: 3,
    title: 'TIMES 11 MAGIC',
    subtitle: 'Add adjacent digits',
    accent: '#38ef7d',
    xpReward: 50,
    hook: 'Any 2-digit number × 11 can be solved in 1 second without multiplying at all.',
    steps: [
      'Write the first digit on the left, last digit on the right.',
      'Put their SUM in the middle.',
      'If the sum is ≥ 10, carry 1 to the left digit!',
    ],
    exampleTitle: '43 × 11 = ?',
    exampleSteps: ['Outer digits: 4 _ 3', 'Middle sum: 4 + 3 = 7', 'Answer: 473'],
    tip: 'With carry: 68 × 11 → 6 | 14 | 8 → 748!',
    buildQuestions: () =>
      Array.from({ length: 5 }, () => {
        const n = randInt(12, 79);
        const ans = n * 11;
        const d1 = Math.floor(n / 10);
        const d2 = n % 10;
        return {
          prompt: `${n} × 11 = ?`,
          hint: `Outer ${d1} _ ${d2}, middle ${d1}+${d2}`,
          answer: String(ans),
          choices: numChoices(ans, 11),
          explanation: `${n} × 11 = ${ans} (middle sum ${d1}+${d2}=${d1 + d2})`,
        };
      }),
  },
  {
    id: 'stage-4-mul525',
    stageNum: 4,
    title: 'HALF & QUARTER',
    subtitle: 'Multiply by 5 & 25 fast',
    accent: '#ffd93d',
    xpReward: 50,
    hook: 'Never multiply by 5 or 25 directly — replace them with ÷2 and ÷4!',
    steps: [
      '× 5  is the same as  ÷ 2, then × 10.',
      '× 25  is the same as  ÷ 4, then × 100.',
      'Halving even numbers is instant in your head!',
    ],
    exampleTitle: '64 × 25 = ?',
    exampleSteps: ['64 ÷ 4 = 16', '16 × 100 = 1,600', 'Done in 1 second!'],
    tip: 'Same trick for × 125: just divide by 8, then multiply by 1,000!',
    buildQuestions: () =>
      Array.from({ length: 5 }, (_, idx) => {
        const is25 = idx >= 2;
        if (is25) {
          const q = randInt(4, 24);
          const n = q * 4;
          const ans = n * 25;
          return {
            prompt: `${n} × 25 = ?`,
            hint: `Do (${n} ÷ 4) × 100`,
            answer: String(ans),
            choices: numChoices(ans, 100),
            explanation: `${n} ÷ 4 = ${q}, then × 100 = ${ans}`,
          };
        }
        const q = randInt(12, 48);
        const n = q * 2;
        const ans = n * 5;
        return {
          prompt: `${n} × 5 = ?`,
          hint: `Do (${n} ÷ 2) × 10`,
          answer: String(ans),
          choices: numChoices(ans, 10),
          explanation: `${n} ÷ 2 = ${q}, then × 10 = ${ans}`,
        };
      }),
  },
  {
    id: 'stage-5-sq5',
    stageNum: 5,
    title: 'SQUARE OF _5',
    subtitle: 'n × (n+1) then append 25',
    accent: '#b388ff',
    xpReward: 55,
    hook: 'Every square ending in 5 ALWAYS ends with 25 — you only calculate the front!',
    steps: [
      'Take the first digit(s) as n.',
      'Multiply n by (n + 1).',
      'Glue "25" onto the end!',
    ],
    exampleTitle: '65² = ?',
    exampleSteps: ['n = 6, next number = 7', '6 × 7 = 42', 'Append 25  →  4,225'],
    tip: 'Works for 3-digit numbers too: 105² = (10×11) | 25 = 11,025!',
    buildQuestions: () => {
      const picks = shuffle([15, 25, 35, 45, 55, 65, 75, 85, 95]).slice(0, 5);
      return picks.map((val) => {
        const front = Math.floor(val / 10);
        const ans = val * val;
        return {
          prompt: `${val}² = ?`,
          hint: `(${front} × ${front + 1}) | 25`,
          answer: String(ans),
          choices: numChoices(ans, 100),
          explanation: `${front} × ${front + 1} = ${front * (front + 1)}, append 25 → ${ans}`,
        };
      });
    },
  },
  {
    id: 'stage-6-pct',
    stageNum: 6,
    title: 'FRACTION ANCHORS',
    subtitle: 'Master 1/2 through 1/8',
    accent: '#48cae4',
    xpReward: 60,
    hook: 'Memorizing just 6 anchor fractions lets you solve 80% of percentage questions instantly.',
    steps: [
      '1/3 = 33.33%  |  1/6 = 16.67% (half of 1/3)',
      '1/4 = 25%  |  1/8 = 12.5% (half of 1/4)',
      '1/7 = 14.28% (multiples cycle: 14, 28, 42, 57!)',
    ],
    exampleTitle: '3/8 as % = ?',
    exampleSteps: ['Know 1/8 = 12.5%', '3 × 12.5% = 37.5%', 'No long division needed!'],
    tip: 'To find 12.5% of any number, just divide it by 8!',
    buildQuestions: () => {
      const pool = [
        { p: '1/6 as % = ?', a: '16.67%', c: ['16.67%', '14.28%', '12.5%', '20%'], e: '1/6 = half of 33.33% = 16.67%' },
        { p: '1/8 as % = ?', a: '12.5%', c: ['12.5%', '11.11%', '16.67%', '8.33%'], e: '1/8 = half of 25% = 12.5%' },
        { p: '3/8 as % = ?', a: '37.5%', c: ['37.5%', '33.33%', '42.86%', '25%'], e: '3 × 12.5% = 37.5%' },
        { p: '1/7 as % = ?', a: '14.28%', c: ['14.28%', '12.5%', '16.67%', '9.09%'], e: '1/7 ≈ 14.28%' },
        { p: '5/8 as % = ?', a: '62.5%', c: ['62.5%', '66.67%', '58.33%', '75%'], e: '5 × 12.5% = 62.5%' },
        { p: '2/3 as % = ?', a: '66.67%', c: ['66.67%', '62.5%', '60%', '75%'], e: '2 × 33.33% = 66.67%' },
        { p: '7/8 as % = ?', a: '87.5%', c: ['87.5%', '83.33%', '75%', '91.67%'], e: '100% − 12.5% = 87.5%' },
      ];
      return shuffle(pool)
        .slice(0, 5)
        .map((q) => ({ prompt: q.p, hint: 'Use anchor fraction', answer: q.a, choices: shuffle(q.c), explanation: q.e }));
    },
  },
  {
    id: 'stage-7-div',
    stageNum: 7,
    title: 'DIVISIBILITY SCOUT',
    subtitle: 'Spot ÷3, ÷9 & ÷11 fast',
    accent: '#ff4d6d',
    xpReward: 60,
    hook: 'Check if giant numbers divide by 3, 9, or 11 in under 2 seconds.',
    steps: [
      '÷ 3 or ÷ 9: Add all digits. Check if the sum divides by 3 or 9.',
      '÷ 11: (Odd-place digits sum) − (Even-place digits sum).',
      'If that difference is 0 or a multiple of 11 → YES!',
    ],
    exampleTitle: 'Is 1,331 ÷ 11?',
    exampleSteps: ['Odd sum: 1 + 3 = 4', 'Even sum: 3 + 1 = 4', '4 − 4 = 0  →  YES!'],
    tip: 'With ÷9, cross out digits that sum to 9 as you read them ("casting out 9s").',
    buildQuestions: () => {
      const divisors = [3, 9, 11, 9, 11];
      return divisors.map((div) => {
        const yes = Math.random() < 0.5;
        let num = div * randInt(25, 180);
        if (!yes) num += randInt(1, div - 1);
        const actual = num % div === 0;
        return {
          prompt: `${num.toLocaleString()} ÷ ${div}?`,
          hint: div === 11 ? 'Alternating digit sum' : `Sum of digits ÷ ${div}`,
          answer: actual ? 'YES' : 'NO',
          choices: ['YES', 'NO'],
          explanation: actual
            ? `YES! ${num.toLocaleString()} divides evenly by ${div}.`
            : `NO, remainder is ${num % div}.`,
        };
      });
    },
  },
  {
    id: 'stage-8-net',
    stageNum: 8,
    title: 'NET % CHANGE BOSS',
    subtitle: 'x + y + (x × y) / 100',
    accent: '#ff9f1c',
    xpReward: 80,
    hook: 'Classic exam trap: "+20% then −20%" is NOT 0% — it is ALWAYS −4%!',
    steps: [
      'Write the formula: x + y + (x × y) / 100.',
      'Use + for increase, − for decrease.',
      'Same +a% then −a% always gives −(a² / 100)%!',
    ],
    exampleTitle: '+20% then −20%',
    exampleSteps: ['20 + (−20) = 0', '(20 × −20) / 100 = −4', 'Net Change = −4%'],
    tip: 'Use this for discounts, profit/loss, and population growth problems!',
    buildQuestions: () => {
      const pool = [
        { p: '+10% then +10%', a: '+21%', c: ['+21%', '+20%', '+19%', '+22%'], e: '10+10+(100/100) = +21%' },
        { p: '+20% then −20%', a: '−4%', c: ['−4%', '0%', '−2%', '+4%'], e: '20−20+(−400/100) = −4%' },
        { p: '+10% then −10%', a: '−1%', c: ['−1%', '0%', '+1%', '−2%'], e: '10−10+(−100/100) = −1%' },
        { p: '+20% then +20%', a: '+44%', c: ['+44%', '+40%', '+42%', '+48%'], e: '20+20+(400/100) = +44%' },
        { p: '+25% then −20%', a: '0%', c: ['0%', '+5%', '−5%', '+2%'], e: '25−20+(−500/100) = 0%' },
        { p: '+50% then −20%', a: '+20%', c: ['+20%', '+30%', '+25%', '+10%'], e: '50−20+(−1000/100) = +20%' },
        { p: '−10% then −10%', a: '−19%', c: ['−19%', '−20%', '−21%', '−18%'], e: '−10−10+(100/100) = −19%' },
      ];
      return shuffle(pool)
        .slice(0, 5)
        .map((q) => ({ prompt: q.p, hint: 'x + y + xy/100', answer: q.a, choices: shuffle(q.c), explanation: q.e }));
    },
  },
];

export const REASONING_ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'res-1-ejoty',
    stageNum: 1,
    title: 'EJOTY RANKS',
    subtitle: 'Memorize A=1 to Z=26 fast',
    accent: '#00bbf9',
    xpReward: 40,
    hook: 'Never count on your fingers from A! Anchor on 5 milestone letters: E, J, O, T, Y.',
    steps: [
      'E = 5,  J = 10,  O = 15,  T = 20,  Y = 25.',
      'To find any letter, jump from the nearest EJOTY anchor.',
      'Example: M is 2 below O (15) → 13!',
    ],
    exampleTitle: 'Rank of Q = ?',
    exampleSteps: ['Nearest anchor: O = 15', 'O → P (+1) → Q (+2)', '15 + 2 = 17'],
    tip: 'Practice spotting G(7), M(13), S(19), W(23) on sight — huge time saver in SSC/RRB!',
    buildQuestions: () => {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const picks = shuffle(letters.split('')).slice(0, 5);
      return picks.map((ch) => {
        const ans = letters.indexOf(ch) + 1;
        return {
          prompt: `Rank of ${ch} = ?`,
          hint: 'EJOTY = 5, 10, 15, 20, 25',
          answer: String(ans),
          choices: numChoices(ans, 2),
          explanation: `${ch} is letter #${ans} in the alphabet.`,
        };
      });
    },
  },
  {
    id: 'res-2-opposite',
    stageNum: 2,
    title: 'OPPOSITE PAIRS',
    subtitle: 'Reverse letters sum to 27',
    accent: '#f72585',
    xpReward: 45,
    hook: 'Every opposite letter pair in A–Z adds up to 27 (A=1 + Z=26 = 27).',
    steps: [
      'To find the opposite of a letter: 27 − rank.',
      'Use word hooks: AZad, BoY, CrX, DeW, EVen, FU, GT Road.',
      'More hooks: HighSchool, IndianRail, JungleQueen, KP, LOve, MaN.',
    ],
    exampleTitle: 'Opposite of G = ?',
    exampleSteps: ['G is rank 7', '27 − 7 = 20 (letter T)', 'Hook: "GT Road" → G ↔ T'],
    tip: 'Check quickly: if your pair adds to 27, it is ALWAYS correct!',
    buildQuestions: () => {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const indices = shuffle(Array.from({ length: 26 }, (_, i) => i)).slice(0, 5);
      return indices.map((idx) => {
        const ch = letters[idx];
        const opp = letters[25 - idx];
        const set = new Set<string>([opp]);
        while (set.size < 4) set.add(letters[randInt(0, 25)]);
        return {
          prompt: `${ch}  ↔  ?`,
          hint: 'Opposite pair (sum = 27)',
          answer: opp,
          choices: shuffle(Array.from(set)),
          explanation: `${ch}(${idx + 1}) + ${opp}(${26 - idx}) = 27`,
        };
      });
    },
  },
  {
    id: 'res-3-gaps',
    stageNum: 3,
    title: 'GAP HUNTER',
    subtitle: 'Crack difference series fast',
    accent: '#70e000',
    xpReward: 50,
    hook: '80% of exam number series crack in 3 seconds the moment you write the GAPS underneath!',
    steps: [
      'Subtract consecutive terms to list the differences.',
      'Check if the gap is constant (+7, +7, +7) or growing (+2, +4, +6).',
      'If still unclear, take the difference of the differences!',
    ],
    exampleTitle: '4, 7, 12, 19, ?',
    exampleSteps: ['Gaps: +3, +5, +7', 'Next gap: +9', '19 + 9 = 28'],
    tip: 'Always check differences FIRST before guessing complex formulas!',
    buildQuestions: () =>
      Array.from({ length: 5 }, (_, idx) => {
        const start = randInt(2, 14);
        if (idx < 2) {
          const d = randInt(4, 11);
          const seq = [start, start + d, start + d * 2, start + d * 3];
          const ans = start + d * 4;
          return {
            prompt: `${seq.join(', ')}, ?`,
            hint: 'Check the constant gap',
            answer: String(ans),
            choices: numChoices(ans, 4),
            explanation: `Constant gap +${d} → ${seq[3]} + ${d} = ${ans}`,
          };
        }
        const d0 = randInt(1, 3);
        const inc = pick([1, 2]);
        const seq = [start];
        let cur = start;
        let d = d0;
        for (let i = 0; i < 3; i++) {
          cur += d;
          seq.push(cur);
          d += inc;
        }
        const ans = cur + d;
        return {
          prompt: `${seq.join(', ')}, ?`,
          hint: 'Watch the growing gap',
          answer: String(ans),
          choices: numChoices(ans, 4),
          explanation: `Gaps increase by +${inc}, next gap +${d} → ${ans}`,
        };
      }),
  },
  {
    id: 'res-4-powers',
    stageNum: 4,
    title: 'POWER SERIES',
    subtitle: 'Spot n² & n³ ± 1 patterns',
    accent: '#ffd93d',
    xpReward: 55,
    hook: 'When a series jumps FAST, look for hidden squares (4, 9, 16, 25) or cubes (8, 27, 64)!',
    steps: [
      'Compare each term to the nearest square (n²) or cube (n³).',
      'Watch for classic exam offsets: n² + 1, n² − 1, n³ + 1.',
      'Once you see the base n, compute the next term directly!',
    ],
    exampleTitle: '5, 10, 17, 26, ?',
    exampleSteps: ['Compare to squares: 4, 9, 16, 25', 'Every term is n² + 1', '5² + 1 = 26, so 6² + 1 = 37'],
    tip: 'Knowing squares 1–30 and cubes 1–15 makes these instant giveaways!',
    buildQuestions: () =>
      Array.from({ length: 5 }, (_, idx) => {
        const isCube = idx === 4;
        if (isCube) {
          const seq = [1, 8, 27, 64];
          return {
            prompt: `${seq.join(', ')}, ?`,
            hint: 'Check cubes n³',
            answer: '125',
            choices: numChoices(125, 10),
            explanation: 'Cubes: 1³, 2³, 3³, 4³, 5³ = 125',
          };
        }
        const base = randInt(2, 7);
        const off = pick([0, 1, -1]);
        const seq = [0, 1, 2, 3].map((k) => (base + k) * (base + k) + off);
        const ans = (base + 4) * (base + 4) + off;
        return {
          prompt: `${seq.join(', ')}, ?`,
          hint: 'Compare to nearest squares',
          answer: String(ans),
          choices: numChoices(ans, 6),
          explanation: `n²${off > 0 ? '+1' : off < 0 ? '−1' : ''} → ${base + 4}²${off > 0 ? '+1' : off < 0 ? '−1' : ''} = ${ans}`,
        };
      }),
  },
  {
    id: 'res-5-coding',
    stageNum: 5,
    title: 'SHIFT CIPHERS',
    subtitle: 'Crack word coding–decoding',
    accent: '#fee440',
    xpReward: 60,
    hook: 'Compare the FIRST letter of the word and its code — you spot the shift rule instantly!',
    steps: [
      'Convert the first letter of word & code to EJOTY ranks.',
      'Find the shift (e.g., C→D is +1, A→C is +2).',
      'Verify on the second letter, then apply to the target word!',
    ],
    exampleTitle: 'CAT → DBU, DOG → ?',
    exampleSteps: ['C(+1)=D, A(+1)=B, T(+1)=U', 'Rule: +1 to every letter', 'D→E, O→P, G→H  →  EPH'],
    tip: 'If the shift looks huge, check if they used opposite pairs (sum = 27)!',
    buildQuestions: () => {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const shiftWord = (w: string, sh: number) =>
        w
          .split('')
          .map((ch) => letters[(letters.indexOf(ch) + sh + 26) % 26])
          .join('');
      const words = shuffle(['CAT', 'DOG', 'SUN', 'BOX', 'PEN', 'TOP', 'MAP', 'CUP', 'HAT', 'KEY', 'WIN', 'SKY']);
      return Array.from({ length: 5 }, (_, i) => {
        const w1 = words[i * 2];
        const w2 = words[i * 2 + 1];
        const sh = pick([1, 2, -1, 3]);
        const c1 = shiftWord(w1, sh);
        const ans = shiftWord(w2, sh);
        const set = new Set<string>([ans, shiftWord(w2, sh + 1), shiftWord(w2, sh - 1), shiftWord(w2, sh + 2)]);
        return {
          prompt: `${w1} → ${c1} | ${w2} → ?`,
          hint: 'Find the letter shift first',
          answer: ans,
          choices: shuffle(Array.from(set).slice(0, 4)),
          explanation: `Shift ${sh > 0 ? `+${sh}` : sh} → ${w2} becomes ${ans}`,
        };
      });
    },
  },
  {
    id: 'res-6-analogy',
    stageNum: 6,
    title: 'ANALOGY BOSS',
    subtitle: 'Solve A : B :: C : ? fast',
    accent: '#f15bb5',
    xpReward: 75,
    hook: 'Read "A : B" as a transformation rule, then test the EXACT same rule on C.',
    steps: [
      'Check quick relations in order: n², n² ± 1, n³, n × k ± b.',
      'For Odd One Out, test: Squares → Primes → Divisibility.',
      'Pick the simplest rule that fits!',
    ],
    exampleTitle: '6 : 37 :: 8 : ?',
    exampleSteps: ['6² + 1 = 37', 'Apply same rule to 8', '8² + 1 = 65'],
    tip: 'If options are close to squares/cubes, that is almost always the intended rule!',
    buildQuestions: () =>
      Array.from({ length: 5 }, (_, idx) => {
        const a = randInt(3, 8);
        const c = a + randInt(1, 3);
        if (idx % 2 === 0) {
          return {
            prompt: `${a} : ${a * a + 1} :: ${c} : ?`,
            hint: 'Try n² + 1',
            answer: String(c * c + 1),
            choices: numChoices(c * c + 1, 6),
            explanation: `Rule n² + 1 → ${c}² + 1 = ${c * c + 1}`,
          };
        }
        return {
          prompt: `${a} : ${a * a} :: ${c} : ?`,
          hint: 'Try n²',
          answer: String(c * c),
          choices: numChoices(c * c, 6),
          explanation: `Rule n² → ${c}² = ${c * c}`,
        };
      }),
  },
];
