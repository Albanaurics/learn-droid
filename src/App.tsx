import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { playClick } from './audio/sfx';
import { CodexScreen } from './components/CodexScreen';
import { GameArena } from './components/GameArena';
import { HeroStatsScreen } from './components/HeroStatsScreen';
import { HomeHub, type RealmId } from './components/HomeHub';
import { BookIcon, HeroAvatar, HomeIcon, MapIcon, MenuDotsIcon, TrophyIcon } from './components/PixelSprites';
import { QuestSetup } from './components/QuestSetup';
import { RoadmapScreen } from './components/RoadmapScreen';
import { SettingsMenu } from './components/SettingsMenu';
import { SplashScreen } from './components/SplashScreen';
import { getXpForLevel, MODULES } from './data/mathData';
import {
  getInitialProgress,
  loadProgress,
  recordRoadmapStage,
  recordSessionResult,
  saveProgress,
} from './store/progress';
import type { AvatarId, DrillOptions, FontId, ModuleId, ProgressState, TabId, ThemeId, UiStyleId } from './types';

type ViewMode = 'tabs' | 'setup' | 'battle';

declare global {
  interface Window {
    __LEARN_DROID_BACK__?: () => 'handled' | 'exit';
  }
}

export function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<TabId>('quests');
  const [view, setView] = useState<ViewMode>('tabs');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [selectedRealm, setSelectedRealm] = useState<RealmId | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>('calc');
  const roadmapBackRef = useRef<(() => boolean) | null>(null);
  const backStateRef = useRef({ menuOpen, view, activeTab, selectedRealm, soundEnabled: progress.soundEnabled });
  const [options, setOptions] = useState<DrillOptions>({
    moduleId: 'calc',
    difficulty: 'medium',
    durationSec: 60,
    inputMode: 'mcq',
    tableRange: '12-20',
    calcOp: 'mix',
    powerMode: 'mix',
  });

  const xpInfo = useMemo(() => getXpForLevel(progress.xp), [progress.xp]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', progress.theme || 'dungeon');
    document.documentElement.setAttribute('data-font', progress.font || 'modern');
    document.documentElement.setAttribute('data-ui', progress.uiStyle || 'modern');
  }, [progress.theme, progress.font, progress.uiStyle]);

  // Keep latest navigation state available to native Android back-button listener
  useEffect(() => {
    backStateRef.current = { menuOpen, view, activeTab, selectedRealm, soundEnabled: progress.soundEnabled };
  }, [menuOpen, view, activeTab, selectedRealm, progress.soundEnabled]);

  useEffect(() => {
    window.__LEARN_DROID_BACK__ = () => {
      const s = backStateRef.current;

      // 1. Close Settings Menu if open
      if (s.menuOpen) {
        playClick(s.soundEnabled);
        setMenuOpen(false);
        return 'handled';
      }

      // 2. Exit Battle -> Quest Setup
      if (s.view === 'battle') {
        playClick(s.soundEnabled);
        setView('setup');
        return 'handled';
      }

      // 3. Exit Quest Setup -> Quests Tab
      if (s.view === 'setup') {
        playClick(s.soundEnabled);
        setView('tabs');
        return 'handled';
      }

      // 4. Inside Roadmap stage (Lesson / Quiz / Result) -> back to Roadmap Map
      if (s.activeTab === 'map' && roadmapBackRef.current?.()) {
        return 'handled';
      }

      // 5. On MAP / CODEX / HERO tab -> back to QUESTS home tab
      if (s.activeTab !== 'quests') {
        playClick(s.soundEnabled);
        setActiveTab('quests');
        return 'handled';
      }

      // 6. Inside an open Realm on QUESTS -> back to Realm picker
      if (s.selectedRealm !== null) {
        playClick(s.soundEnabled);
        setSelectedRealm(null);
        return 'handled';
      }

      // 7. Already on QUESTS home screen -> minimize app natively
      return 'exit';
    };

    return () => {
      delete window.__LEARN_DROID_BACK__;
    };
  }, []);
  const selectedModule = useMemo(
    () => MODULES.find((m) => m.id === selectedModuleId) || MODULES[0],
    [selectedModuleId]
  );

  const handleSelectModule = (id: ModuleId) => {
    playClick(progress.soundEnabled);
    setSelectedModuleId(id);
    setOptions((prev) => ({
      ...prev,
      moduleId: id,
      inputMode:
        id === 'percent' ||
        id === 'divisibility' ||
        id === 'compare' ||
        id === 'pctchange' ||
        id === 'letterseries' ||
        id === 'analogy' ||
        id === 'coding'
          ? 'mcq'
          : prev.inputMode,
    }));
    setView('setup');
  };

  const handleFinishSession = (result: {
    correct: number;
    total: number;
    bestStreak: number;
    score: number;
    xpEarned: number;
  }) => {
    setProgress((prev) => recordSessionResult(prev, selectedModuleId, result));
  };

  const handleCompleteRoadmapStage = (
    stageId: string,
    stars: number,
    xpEarned: number,
    correct: number,
    total: number
  ) => {
    setProgress((prev) => recordRoadmapStage(prev, stageId, stars, xpEarned, correct, total));
  };

  const handleToggleSound = () => {
    const next = { ...progress, soundEnabled: !progress.soundEnabled };
    setProgress(next);
    saveProgress(next);
    if (next.soundEnabled) playClick(true);
  };

  const handleChangeTheme = (theme: ThemeId) => {
    playClick(progress.soundEnabled);
    const next = { ...progress, theme };
    setProgress(next);
    saveProgress(next);
  };

  const handleChangeFont = (font: FontId) => {
    playClick(progress.soundEnabled);
    const next = { ...progress, font };
    setProgress(next);
    saveProgress(next);
  };

  const handleChangeUiStyle = (uiStyle: UiStyleId) => {
    playClick(progress.soundEnabled);
    const next = { ...progress, uiStyle };
    setProgress(next);
    saveProgress(next);
  };

  const handleChangeHeroName = (heroName: string) => {
    const next = { ...progress, heroName };
    setProgress(next);
    saveProgress(next);
  };

  const handleChangeAvatar = (avatar: AvatarId) => {
    playClick(progress.soundEnabled);
    const next = { ...progress, avatar };
    setProgress(next);
    saveProgress(next);
  };

  const handleToggleScanlines = () => {
    playClick(progress.soundEnabled);
    const next = { ...progress, scanlinesEnabled: !progress.scanlinesEnabled };
    setProgress(next);
    saveProgress(next);
  };

  const handleReset = () => {
    playClick(progress.soundEnabled);
    const fresh = getInitialProgress();
    setProgress(fresh);
    saveProgress(fresh);
  };

  const handleSplashDone = useCallback(() => setShowSplash(false), []);

  const showBottomNav = view === 'tabs';

  return (
    <div className="app-viewport">
      {showSplash && <SplashScreen avatar={progress.avatar} onDone={handleSplashDone} />}
      <div className={`app-shell ${progress.scanlinesEnabled ? 'scanlines' : ''}`}>
        {/* Minimal Pixel HUD Header */}
        <header className="hud-header">
          <div className="hud-row">
            <div className="brand-group">
              <HeroAvatar avatar={progress.avatar} size={28} />
              <div>
                <div className="brand-title">LEARN DROID</div>
                <div className="brand-sub">LVL {xpInfo.level} · {xpInfo.current}/{xpInfo.required} XP</div>
              </div>
            </div>

            <button
              className="icon-btn"
              aria-label="Open menu and settings"
              title="Menu & Settings"
              onClick={() => {
                playClick(progress.soundEnabled);
                setMenuOpen(true);
              }}
            >
              <MenuDotsIcon color="var(--gold)" size={18} />
            </button>
          </div>

          <div className="hud-xp-edge" aria-label={`XP progress ${xpInfo.pct}%`}>
            <div className="hud-xp-edge-fill" style={{ width: `${xpInfo.pct}%` }} />
          </div>
        </header>

        {/* Main View */}
        <main className={`main-content ${!showBottomNav ? 'no-nav' : ''}`}>
          {view === 'tabs' && activeTab === 'quests' && (
            <HomeHub
              progress={progress}
              level={xpInfo.level}
              selectedRealm={selectedRealm}
              onSelectRealm={(realm) => {
                playClick(progress.soundEnabled);
                setSelectedRealm(realm);
              }}
              onSelectModule={handleSelectModule}
            />
          )}

          {view === 'tabs' && activeTab === 'map' && (
            <RoadmapScreen
              progress={progress}
              onCompleteStage={handleCompleteRoadmapStage}
              backHandlerRef={roadmapBackRef}
            />
          )}

          {view === 'tabs' && activeTab === 'codex' && (
            <CodexScreen soundEnabled={progress.soundEnabled} />
          )}

          {view === 'tabs' && activeTab === 'hero' && (
            <HeroStatsScreen
              progress={progress}
              level={xpInfo.level}
              currentXp={xpInfo.current}
              requiredXp={xpInfo.required}
              onChangeHeroName={handleChangeHeroName}
              onChangeAvatar={handleChangeAvatar}
              onOpenSettings={() => {
                playClick(progress.soundEnabled);
                setMenuOpen(true);
              }}
            />
          )}

          {view === 'setup' && (
            <QuestSetup
              module={selectedModule}
              options={options}
              soundEnabled={progress.soundEnabled}
              onChange={setOptions}
              onStart={() => {
                playClick(progress.soundEnabled);
                setView('battle');
              }}
              onBack={() => {
                playClick(progress.soundEnabled);
                setView('tabs');
              }}
            />
          )}

          {view === 'battle' && (
            <GameArena
              module={selectedModule}
              options={options}
              currentXp={progress.xp}
              soundEnabled={progress.soundEnabled}
              onFinish={handleFinishSession}
              onExit={() => {
                playClick(progress.soundEnabled);
                setView('tabs');
              }}
            />
          )}
        </main>

        {/* Bottom Pixel Navigation */}
        {showBottomNav && (
          <nav className="bottom-nav" aria-label="Main navigation">
            <button
              className={`nav-item ${activeTab === 'quests' ? 'active' : ''}`}
              onClick={() => {
                playClick(progress.soundEnabled);
                setActiveTab('quests');
              }}
            >
              <HomeIcon color={activeTab === 'quests' ? 'var(--gold)' : 'var(--text-muted)'} size={18} />
              <span>QUESTS</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'map' ? 'active' : ''}`}
              onClick={() => {
                playClick(progress.soundEnabled);
                setActiveTab('map');
              }}
            >
              <MapIcon color={activeTab === 'map' ? 'var(--gold)' : 'var(--text-muted)'} size={18} />
              <span>MAP</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'codex' ? 'active' : ''}`}
              onClick={() => {
                playClick(progress.soundEnabled);
                setActiveTab('codex');
              }}
            >
              <BookIcon color={activeTab === 'codex' ? 'var(--gold)' : 'var(--text-muted)'} size={18} />
              <span>CODEX</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'hero' ? 'active' : ''}`}
              onClick={() => {
                playClick(progress.soundEnabled);
                setActiveTab('hero');
              }}
            >
              <TrophyIcon color={activeTab === 'hero' ? 'var(--gold)' : 'var(--text-muted)'} size={18} />
              <span>HERO</span>
            </button>
          </nav>
        )}
        {/* Three-dot Menu & Settings Modal */}
        <SettingsMenu
          open={menuOpen}
          progress={progress}
          level={xpInfo.level}
          onClose={() => {
            playClick(progress.soundEnabled);
            setMenuOpen(false);
          }}
          onChangeTheme={handleChangeTheme}
          onChangeFont={handleChangeFont}
          onChangeUiStyle={handleChangeUiStyle}
          onToggleSound={handleToggleSound}
          onToggleScanlines={handleToggleScanlines}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}

export default App;
