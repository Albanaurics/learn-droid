import type { ModuleId, ModuleStats, ProgressState } from '../types';

const STORAGE_KEY = 'learn_droid_progress_v1';

const emptyModuleStats = (): ModuleStats => ({
  played: 0,
  correct: 0,
  total: 0,
  bestScore: 0,
  bestStreak: 0,
});

export function getInitialProgress(): ProgressState {
  return {
    xp: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    bestStreak: 0,
    currentDailyStreak: 0,
    lastPlayedDate: null,
    soundEnabled: true,
    scanlinesEnabled: false,
    theme: 'dungeon',
    font: 'modern',
    uiStyle: 'modern',
    heroName: '',
    avatar: 'droid',
    roadmapStars: {},
    modules: {
      calc: emptyModuleStats(),
      tables: emptyModuleStats(),
      percent: emptyModuleStats(),
      powers: emptyModuleStats(),
      divisibility: emptyModuleStats(),
      compare: emptyModuleStats(),
      complement: emptyModuleStats(),
      pctchange: emptyModuleStats(),
      alpha: emptyModuleStats(),
      series: emptyModuleStats(),
      letterseries: emptyModuleStats(),
      analogy: emptyModuleStats(),
      coding: emptyModuleStats(),
    },
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base = getInitialProgress();
    return {
      ...base,
      ...parsed,
      roadmapStars: parsed.roadmapStars || {},
      modules: {
        ...base.modules,
        ...(parsed.modules || {}),
      },
    };
  } catch {
    return getInitialProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function recordSessionResult(
  prev: ProgressState,
  moduleId: ModuleId,
  session: { correct: number; total: number; bestStreak: number; score: number; xpEarned: number }
): ProgressState {
  const today = getTodayIso();
  let dailyStreak = prev.currentDailyStreak;
  if (prev.lastPlayedDate !== today) {
    dailyStreak = prev.lastPlayedDate === getYesterdayIso() ? dailyStreak + 1 : 1;
  }

  const prevMod = prev.modules[moduleId];
  const nextMod: ModuleStats = {
    played: prevMod.played + 1,
    correct: prevMod.correct + session.correct,
    total: prevMod.total + session.total,
    bestScore: Math.max(prevMod.bestScore, session.score),
    bestStreak: Math.max(prevMod.bestStreak, session.bestStreak),
  };

  const next: ProgressState = {
    ...prev,
    xp: prev.xp + session.xpEarned,
    totalCorrect: prev.totalCorrect + session.correct,
    totalAnswered: prev.totalAnswered + session.total,
    bestStreak: Math.max(prev.bestStreak, session.bestStreak),
    currentDailyStreak: dailyStreak,
    lastPlayedDate: today,
    modules: {
      ...prev.modules,
      [moduleId]: nextMod,
    },
  };

  saveProgress(next);
  return next;
}

export function recordRoadmapStage(
  prev: ProgressState,
  stageId: string,
  stars: number,
  xpEarned: number,
  correct: number,
  total: number
): ProgressState {
  const prevStars = prev.roadmapStars[stageId] || 0;
  const bestStars = Math.max(prevStars, stars);
  const next: ProgressState = {
    ...prev,
    xp: prev.xp + xpEarned,
    totalCorrect: prev.totalCorrect + correct,
    totalAnswered: prev.totalAnswered + total,
    roadmapStars: {
      ...prev.roadmapStars,
      [stageId]: bestStars,
    },
  };
  saveProgress(next);
  return next;
}
