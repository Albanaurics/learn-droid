export type ModuleId =
  | 'calc'
  | 'tables'
  | 'percent'
  | 'powers'
  | 'divisibility'
  | 'compare'
  | 'complement'
  | 'pctchange'
  | 'alpha'
  | 'series'
  | 'letterseries'
  | 'analogy'
  | 'coding';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type InputMode = 'mcq' | 'keypad';

export type TabId = 'quests' | 'map' | 'codex' | 'hero';

export type ThemeId = 'dungeon' | 'gameboy' | 'sunset' | 'pastel' | 'cozy' | 'mono';

export type FontId = 'pixel' | 'modern' | 'arcade' | 'mono';

export type UiStyleId = 'pixel' | 'modern' | 'minimal';

export type AvatarId = 'droid' | 'wizard' | 'knight' | 'ninja' | 'cat' | 'scholar';

export interface Question {
  id: string;
  moduleId: ModuleId;
  tag: string;
  prompt: string;
  subtext?: string;
  answer: string;
  choices: string[];
  explanation: string;
  isBinary?: boolean; // YES/NO for divisibility
  allowKeypad?: boolean;
}

export interface ModuleConfig {
  id: ModuleId;
  title: string;
  shortTitle: string;
  description: string;
  accent: string;
  monsterName: string;
  monsterColor: string;
  xpPerCorrect: number;
  group?: 'dungeon' | 'micro' | 'reasoning';
}

export interface ModuleStats {
  played: number;
  correct: number;
  total: number;
  bestScore: number;
  bestStreak: number;
}

export interface ProgressState {
  xp: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
  currentDailyStreak: number;
  lastPlayedDate: string | null;
  soundEnabled: boolean;
  scanlinesEnabled: boolean;
  theme: ThemeId;
  font: FontId;
  uiStyle: UiStyleId;
  heroName: string;
  avatar: AvatarId;
  roadmapStars: Record<string, number>;
  modules: Record<ModuleId, ModuleStats>;
}

export interface DrillOptions {
  moduleId: ModuleId;
  difficulty: Difficulty;
  durationSec: number; // 0 = 10-question endless hearts mode, or 60 / 120 timed
  inputMode: InputMode;
  tableRange?: '2-12' | '12-20' | '12-25' | number;
  calcOp?: 'mix' | 'add' | 'sub' | 'mul' | 'div';
  powerMode?: 'mix' | 'sq' | 'cube' | 'root';
}
