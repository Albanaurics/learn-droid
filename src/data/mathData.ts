import type { ModuleConfig } from '../types';

export const MODULES: ModuleConfig[] = [
  {
    id: 'calc',
    title: 'SPEED CALC ARENA',
    shortTitle: 'Calc',
    description: 'Fast +, −, ×, ÷ drills to crush exam arithmetic',
    accent: '#4cc9f0',
    monsterName: 'ARITHMO SLIME',
    monsterColor: '#4cc9f0',
    xpPerCorrect: 12,
  },
  {
    id: 'tables',
    title: 'TABLES DUNGEON',
    shortTitle: 'Tables',
    description: 'Multiplication tables 2–25 & missing factor drills',
    accent: '#38ef7d',
    monsterName: 'FACTOR GOBLIN',
    monsterColor: '#38ef7d',
    xpPerCorrect: 10,
  },
  {
    id: 'percent',
    title: 'FRACTION FORTRESS',
    shortTitle: '% ↔ Frac',
    description: 'High-yield % to fraction exam conversions',
    accent: '#b388ff',
    monsterName: 'RATIO WRAITH',
    monsterColor: '#b388ff',
    xpPerCorrect: 15,
  },
  {
    id: 'powers',
    title: 'POWER TOWER',
    shortTitle: 'x² / x³',
    description: 'Squares (1–35), Cubes (1–20) & fast roots',
    accent: '#ffd93d',
    monsterName: 'CUBE GOLEM',
    monsterColor: '#ffd93d',
    xpPerCorrect: 14,
  },
  {
    id: 'divisibility',
    title: 'DIVISOR KEEPS',
    shortTitle: 'Divide',
    description: 'Rapid divisibility rule checks for 2 to 12',
    accent: '#ff4d6d',
    monsterName: 'PRIME KNIGHT',
    monsterColor: '#ff4d6d',
    xpPerCorrect: 12,
    group: 'dungeon',
  },
  {
    id: 'compare',
    title: 'VALUE CLASH',
    shortTitle: 'Compare',
    description: 'Compare fractions & % fast with <, =, >',
    accent: '#48cae4',
    monsterName: 'SCALE MIMIC',
    monsterColor: '#48cae4',
    xpPerCorrect: 14,
    group: 'micro',
  },
  {
    id: 'complement',
    title: 'BASE MINUS',
    shortTitle: 'Base −',
    description: 'Instant complements to 100, 1,000 & 10,000',
    accent: '#06d6a0',
    monsterName: 'ZERO SHADE',
    monsterColor: '#06d6a0',
    xpPerCorrect: 11,
    group: 'micro',
  },
  {
    id: 'pctchange',
    title: 'NET SHIFT',
    shortTitle: 'Net %',
    description: 'Successive % change (x + y + xy/100)',
    accent: '#ff9f1c',
    monsterName: 'SHIFT IMP',
    monsterColor: '#ff9f1c',
    xpPerCorrect: 16,
    group: 'micro',
  },
  {
    id: 'alpha',
    title: 'CIPHER LAB',
    shortTitle: 'A–Z Code',
    description: 'Letter ranks (A=1..Z=26) & opposite pairs',
    accent: '#f72585',
    monsterName: 'RUNE DROID',
    monsterColor: '#f72585',
    xpPerCorrect: 12,
    group: 'micro',
  },
  {
    id: 'series',
    title: 'SERIES CRYPT',
    shortTitle: 'Num Ser',
    description: 'Missing number patterns (AP, GP, squares, cubes)',
    accent: '#70e000',
    monsterName: 'SEQ GOLEM',
    monsterColor: '#70e000',
    xpPerCorrect: 15,
    group: 'reasoning',
  },
  {
    id: 'letterseries',
    title: 'GLYPH TRAIL',
    shortTitle: 'ABC Ser',
    description: 'Letter jumps, reverse pairs & mixed series',
    accent: '#00bbf9',
    monsterName: 'ALPHA BAT',
    monsterColor: '#00bbf9',
    xpPerCorrect: 15,
    group: 'reasoning',
  },
  {
    id: 'analogy',
    title: 'MIRROR GATE',
    shortTitle: 'Analogy',
    description: 'Number analogies (A:B :: C:?) & odd one out',
    accent: '#f15bb5',
    monsterName: 'TWIN SHADE',
    monsterColor: '#f15bb5',
    xpPerCorrect: 14,
    group: 'reasoning',
  },
  {
    id: 'coding',
    title: 'CIPHER VAULT',
    shortTitle: 'Coding',
    description: 'Word shift coding & opposite-letter decoding',
    accent: '#fee440',
    monsterName: 'LOCK MAGE',
    monsterColor: '#fee440',
    xpPerCorrect: 16,
    group: 'reasoning',
  },
];

export interface PercentFractionEntry {
  fraction: string;
  percent: string;
  mixed: string;
  decimal: string;
  tier: 'easy' | 'medium' | 'hard';
}

export const PERCENT_FRACTION_TABLE: PercentFractionEntry[] = [
  { fraction: '1/2', percent: '50%', mixed: '50%', decimal: '0.5', tier: 'easy' },
  { fraction: '1/3', percent: '33.33%', mixed: '33 1/3%', decimal: '0.333', tier: 'easy' },
  { fraction: '2/3', percent: '66.67%', mixed: '66 2/3%', decimal: '0.667', tier: 'easy' },
  { fraction: '1/4', percent: '25%', mixed: '25%', decimal: '0.25', tier: 'easy' },
  { fraction: '3/4', percent: '75%', mixed: '75%', decimal: '0.75', tier: 'easy' },
  { fraction: '1/5', percent: '20%', mixed: '20%', decimal: '0.2', tier: 'easy' },
  { fraction: '2/5', percent: '40%', mixed: '40%', decimal: '0.4', tier: 'easy' },
  { fraction: '3/5', percent: '60%', mixed: '60%', decimal: '0.6', tier: 'easy' },
  { fraction: '4/5', percent: '80%', mixed: '80%', decimal: '0.8', tier: 'easy' },
  { fraction: '1/6', percent: '16.67%', mixed: '16 2/3%', decimal: '0.167', tier: 'easy' },
  { fraction: '5/6', percent: '83.33%', mixed: '83 1/3%', decimal: '0.833', tier: 'medium' },
  { fraction: '1/7', percent: '14.28%', mixed: '14 2/7%', decimal: '0.143', tier: 'medium' },
  { fraction: '2/7', percent: '28.57%', mixed: '28 4/7%', decimal: '0.286', tier: 'hard' },
  { fraction: '3/7', percent: '42.86%', mixed: '42 6/7%', decimal: '0.429', tier: 'hard' },
  { fraction: '4/7', percent: '57.14%', mixed: '57 1/7%', decimal: '0.571', tier: 'hard' },
  { fraction: '1/8', percent: '12.5%', mixed: '12 1/2%', decimal: '0.125', tier: 'easy' },
  { fraction: '3/8', percent: '37.5%', mixed: '37 1/2%', decimal: '0.375', tier: 'medium' },
  { fraction: '5/8', percent: '62.5%', mixed: '62 1/2%', decimal: '0.625', tier: 'medium' },
  { fraction: '7/8', percent: '87.5%', mixed: '87 1/2%', decimal: '0.875', tier: 'medium' },
  { fraction: '1/9', percent: '11.11%', mixed: '11 1/9%', decimal: '0.111', tier: 'medium' },
  { fraction: '2/9', percent: '22.22%', mixed: '22 2/9%', decimal: '0.222', tier: 'medium' },
  { fraction: '4/9', percent: '44.44%', mixed: '44 4/9%', decimal: '0.444', tier: 'hard' },
  { fraction: '5/9', percent: '55.56%', mixed: '55 5/9%', decimal: '0.556', tier: 'hard' },
  { fraction: '1/10', percent: '10%', mixed: '10%', decimal: '0.1', tier: 'easy' },
  { fraction: '1/11', percent: '9.09%', mixed: '9 1/11%', decimal: '0.091', tier: 'medium' },
  { fraction: '2/11', percent: '18.18%', mixed: '18 2/11%', decimal: '0.182', tier: 'hard' },
  { fraction: '1/12', percent: '8.33%', mixed: '8 1/3%', decimal: '0.083', tier: 'medium' },
  { fraction: '5/12', percent: '41.67%', mixed: '41 2/3%', decimal: '0.417', tier: 'hard' },
  { fraction: '7/12', percent: '58.33%', mixed: '58 1/3%', decimal: '0.583', tier: 'hard' },
  { fraction: '11/12', percent: '91.67%', mixed: '91 2/3%', decimal: '0.917', tier: 'hard' },
  { fraction: '1/13', percent: '7.69%', mixed: '7 9/13%', decimal: '0.077', tier: 'hard' },
  { fraction: '1/14', percent: '7.14%', mixed: '7 1/7%', decimal: '0.071', tier: 'hard' },
  { fraction: '1/15', percent: '6.67%', mixed: '6 2/3%', decimal: '0.067', tier: 'medium' },
  { fraction: '1/16', percent: '6.25%', mixed: '6 1/4%', decimal: '0.0625', tier: 'medium' },
  { fraction: '1/20', percent: '5%', mixed: '5%', decimal: '0.05', tier: 'easy' },
  { fraction: '1/25', percent: '4%', mixed: '4%', decimal: '0.04', tier: 'easy' },
];

export interface DivisibilityRule {
  divisor: number;
  rule: string;
  example: string;
}

export const DIVISIBILITY_RULES: DivisibilityRule[] = [
  { divisor: 2, rule: 'Last digit is even (0, 2, 4, 6, 8).', example: '438 → ends in 8' },
  { divisor: 3, rule: 'Sum of digits is divisible by 3.', example: '519 → 5+1+9 = 15' },
  { divisor: 4, rule: 'Last 2 digits are divisible by 4.', example: '1,324 → 24 ÷ 4 = 6' },
  { divisor: 5, rule: 'Last digit is 0 or 5.', example: '785 → ends in 5' },
  { divisor: 6, rule: 'Divisible by both 2 and 3.', example: '234 → even & sum 9' },
  { divisor: 7, rule: 'Double last digit, subtract from rest; check ÷7.', example: '343 → 34 − 6 = 28' },
  { divisor: 8, rule: 'Last 3 digits are divisible by 8.', example: '5,128 → 128 ÷ 8 = 16' },
  { divisor: 9, rule: 'Sum of digits is divisible by 9.', example: '729 → 7+2+9 = 18' },
  { divisor: 10, rule: 'Last digit is 0.', example: '1,450 → ends in 0' },
  { divisor: 11, rule: 'Alternating digit sum difference is 0 or ÷11.', example: '1,331 → (1+3)−(3+1) = 0' },
  { divisor: 12, rule: 'Divisible by both 3 and 4.', example: '468 → sum 18 & 68÷4' },
  { divisor: 13, rule: 'Multiply last digit by 4, add to rest; check ÷13.', example: '325 → 32 + 20 = 52' },
  { divisor: 15, rule: 'Divisible by both 3 and 5.', example: '465 → ends 5 & sum 15' },
  { divisor: 18, rule: 'Even number and digit sum divisible by 9.', example: '576 → even & sum 18' },
  { divisor: 25, rule: 'Last 2 digits are 00, 25, 50, or 75.', example: '1,875 → ends in 75' },
  { divisor: 72, rule: 'Divisible by both 8 and 9 (coprime!).', example: '2,448 → 448÷8 & sum 18' },
];

export interface SpeedTrick {
  id: string;
  title: string;
  tag: string;
  accent: string;
  rule: string;
  example: string;
}

export const SPEED_TRICKS: SpeedTrick[] = [
  {
    id: 'mul-5',
    title: 'MULTIPLY BY 5',
    tag: 'MULTIPLY',
    accent: '#4cc9f0',
    rule: 'Halve the number, then multiply by 10.',
    example: '86 × 5 = (86 ÷ 2) × 10 = 430',
  },
  {
    id: 'mul-11',
    title: 'MULTIPLY BY 11',
    tag: 'MULTIPLY',
    accent: '#38ef7d',
    rule: 'Keep outer digits, add adjacent digits inside (carry if ≥10).',
    example: '43 × 11 = 4 | (4+3) | 3 = 473',
  },
  {
    id: 'mul-25',
    title: 'MULTIPLY BY 25',
    tag: 'MULTIPLY',
    accent: '#ffd93d',
    rule: 'Divide by 4, then multiply by 100.',
    example: '64 × 25 = (64 ÷ 4) × 100 = 1,600',
  },
  {
    id: 'mul-9',
    title: 'MULTIPLY BY 9',
    tag: 'MULTIPLY',
    accent: '#ff9f1c',
    rule: 'Multiply by 10, then subtract the original number.',
    example: '47 × 9 = 470 − 47 = 423',
  },
  {
    id: 'sq-5',
    title: 'SQUARE ENDING IN 5',
    tag: 'SQUARES',
    accent: '#b388ff',
    rule: 'Multiply first digit(s) n by (n+1), then append 25.',
    example: '65² = (6 × 7) | 25 = 4,225',
  },
  {
    id: 'sq-near-50',
    title: 'SQUARE NEAR 50',
    tag: 'SQUARES',
    accent: '#4cc9f0',
    rule: 'Take d = n − 50. Result = (25 + d) | d² (2 digits).',
    example: '54² → d=+4 → (25+4) | 16 = 2,916',
  },
  {
    id: 'sq-near-100',
    title: 'SQUARE NEAR 100',
    tag: 'SQUARES',
    accent: '#38ef7d',
    rule: 'Take d = n − 100. Result = (n + d) | d² (2 digits).',
    example: '97² → d=−3 → (97−3) | 09 = 9,409',
  },
  {
    id: 'pct-swap',
    title: 'PERCENTAGE SWAP',
    tag: 'PERCENT',
    accent: '#ff4d6d',
    rule: 'a% of b is ALWAYS equal to b% of a. Flip for easier math!',
    example: '16% of 25 = 25% of 16 = 4',
  },
  {
    id: 'pct-split',
    title: 'SPLIT PERCENTAGES',
    tag: 'PERCENT',
    accent: '#ffd93d',
    rule: 'Break tricky % into 50%, 10%, 5%, and 1% chunks.',
    example: '15% of 240 = 10%(24) + 5%(12) = 36',
  },
  {
    id: 'mul-125',
    title: 'MULTIPLY BY 125',
    tag: 'MULTIPLY',
    accent: '#b388ff',
    rule: 'Divide by 8, then multiply by 1,000.',
    example: '48 × 125 = (48 ÷ 8) × 1,000 = 6,000',
  },
];

export function getHeroRank(level: number): string {
  if (level < 3) return 'NOVICE DROID';
  if (level < 6) return 'CALC SCOUT';
  if (level < 10) return 'NUMBER KNIGHT';
  if (level < 15) return 'SPEED MAGE';
  if (level < 22) return 'EXAM PALADIN';
  return 'GRAND WIZARD';
}

export function getXpForLevel(xp: number): { level: number; current: number; required: number; pct: number } {
  let level = 1;
  let remaining = Math.max(0, xp);
  let required = 100;
  while (remaining >= required) {
    remaining -= required;
    level += 1;
    required = Math.round(100 + (level - 1) * 40);
  }
  return {
    level,
    current: remaining,
    required,
    pct: Math.min(100, Math.round((remaining / required) * 100)),
  };
}
