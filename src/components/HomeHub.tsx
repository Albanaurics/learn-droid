import React from 'react';
import { getHeroRank, MODULES } from '../data/mathData';
import type { ModuleId, ProgressState } from '../types';
import {
  CipherIcon,
  CubeIcon,
  GlyphIcon,
  GridIcon,
  HeroAvatar,
  MirrorIcon,
  PercentIcon,
  ScaleIcon,
  SeriesIcon,
  ShieldIcon,
  SwordIcon,
  TargetIcon,
  TrendIcon,
  VaultIcon,
} from './PixelSprites';

export type RealmId = 'dungeon' | 'reasoning' | 'micro';

interface RealmMeta {
  id: RealmId;
  title: string;
  subtitle: string;
  countLabel: string;
  accent: string;
  icon: React.ReactNode;
}

const REALMS: RealmMeta[] = [
  {
    id: 'dungeon',
    title: 'MATH DUNGEONS',
    subtitle: 'Calc, tables, % / frac, x²/x³ & divisibility',
    countLabel: '5 DUNGEONS',
    accent: 'var(--cyan)',
    icon: <SwordIcon size={30} />,
  },
  {
    id: 'reasoning',
    title: 'REASONING REALM',
    subtitle: 'Number series, letter jumps, analogies & coding',
    countLabel: '4 ARENAS',
    accent: 'var(--violet)',
    icon: <SeriesIcon size={30} />,
  },
  {
    id: 'micro',
    title: 'SPEED MICRO-DRILLS',
    subtitle: 'Compare < = >, base minus, net % & A–Z ranks',
    countLabel: '4 DRILLS',
    accent: 'var(--emerald)',
    icon: <TargetIcon size={30} />,
  },
];

interface HomeHubProps {
  progress: ProgressState;
  level: number;
  selectedRealm: RealmId | null;
  onSelectRealm: (realm: RealmId | null) => void;
  onSelectModule: (id: ModuleId) => void;
}

function renderIcon(id: ModuleId) {
  switch (id) {
    case 'calc':
      return <SwordIcon size={28} />;
    case 'tables':
      return <GridIcon size={26} />;
    case 'percent':
      return <PercentIcon size={26} />;
    case 'powers':
      return <CubeIcon size={26} />;
    case 'divisibility':
      return <ShieldIcon size={26} />;
    case 'compare':
      return <ScaleIcon size={26} />;
    case 'complement':
      return <TargetIcon size={26} />;
    case 'pctchange':
      return <TrendIcon size={26} />;
    case 'alpha':
      return <CipherIcon size={26} />;
    case 'series':
      return <SeriesIcon size={26} />;
    case 'letterseries':
      return <GlyphIcon size={26} />;
    case 'analogy':
      return <MirrorIcon size={26} />;
    case 'coding':
      return <VaultIcon size={26} />;
  }
}

export const HomeHub: React.FC<HomeHubProps> = ({
  progress,
  level,
  selectedRealm,
  onSelectRealm,
  onSelectModule,
}) => {
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;
  const displayName = (progress.heroName || '').trim() || getHeroRank(level);

  // Inside a specific Realm
  if (selectedRealm) {
    const realmMeta = REALMS.find((r) => r.id === selectedRealm)!;
    const realmModules = MODULES.filter((m) => (m.group || 'dungeon') === selectedRealm);

    return (
      <div className="col" style={{ gap: 14 }}>
        <div className="row-between">
          <button
            className="pixel-btn pixel-btn-ghost"
            onClick={() => onSelectRealm(null)}
            style={{ padding: '9px 12px', fontSize: 9 }}
          >
            ◄ REALMS
          </button>
          <span
            className="badge"
            style={{ borderColor: realmMeta.accent, color: realmMeta.accent, fontSize: 8 }}
          >
            {realmMeta.countLabel}
          </span>
        </div>

        <div className="realm-header" style={{ '--realm-accent': realmMeta.accent } as React.CSSProperties}>
          <div className="realm-icon-lg" style={{ '--accent': realmMeta.accent } as React.CSSProperties}>
            {realmMeta.icon}
          </div>
          <div className="col" style={{ gap: 4, flex: 1 }}>
            <div className="font-pixel" style={{ fontSize: 12, color: realmMeta.accent }}>
              {realmMeta.title}
            </div>
            <div className="realm-sub">{realmMeta.subtitle}</div>
          </div>
        </div>

        <div className="quest-grid">
          {realmModules.map((mod) => {
            const st = progress.modules[mod.id];
            const modAcc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : null;
            return (
              <button
                key={mod.id}
                className="quest-card"
                style={{ '--card-accent': mod.accent } as React.CSSProperties}
                onClick={() => onSelectModule(mod.id)}
              >
                <div className="quest-icon-wrap" style={{ '--accent': mod.accent } as React.CSSProperties}>
                  {renderIcon(mod.id)}
                </div>
                <div className="quest-info">
                  <div className="quest-title" style={{ color: mod.accent }}>
                    {mod.title}
                  </div>
                  <div className="quest-desc">{mod.description}</div>
                </div>
                {(st.bestScore > 0 || modAcc !== null) && (
                  <div className="quest-meta">
                    {st.bestScore > 0 && (
                      <span className="badge" style={{ color: 'var(--gold)', borderColor: 'var(--gold)' }}>
                        {st.bestScore}
                      </span>
                    )}
                    {modAcc !== null && <span className="badge badge-emerald">{modAcc}%</span>}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Main Realms Hub
  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="row" style={{ gap: 14 }}>
          <div className="hero-avatar-box">
            <HeroAvatar avatar={progress.avatar} size={44} className="bob" />
          </div>
          <div className="col" style={{ gap: 5, flex: 1, minWidth: 0 }}>
            <div className="font-pixel" style={{ fontSize: 12, color: 'var(--gold)', wordBreak: 'break-word' }}>
              {displayName}
            </div>
            <div style={{ color: 'var(--text-main)', fontSize: 20, opacity: 0.9 }}>
              Choose a realm to start training!
            </div>
          </div>
        </div>

        <div className="hero-stats-strip">
          <div className="hero-chip">
            <span className="hero-chip-label">DAILY</span>
            <span className="hero-chip-val" style={{ color: 'var(--amber)' }}>
              {progress.currentDailyStreak}d
            </span>
          </div>
          <div className="hero-chip">
            <span className="hero-chip-label">ACCURACY</span>
            <span className="hero-chip-val" style={{ color: 'var(--emerald)' }}>
              {accuracy}%
            </span>
          </div>
          <div className="hero-chip">
            <span className="hero-chip-label">BEST</span>
            <span className="hero-chip-val" style={{ color: 'var(--violet)' }}>
              {progress.bestStreak}x
            </span>
          </div>
        </div>
      </div>

      <div className="section-heading">
        <span>► CHOOSE REALM</span>
        <span style={{ color: 'var(--text-muted)', fontSize: 8 }}>3 REALMS</span>
      </div>

      <div className="realm-grid">
        {REALMS.map((realm) => {
          const mods = MODULES.filter((m) => (m.group || 'dungeon') === realm.id);
          const playedCount = mods.filter((m) => progress.modules[m.id].played > 0).length;
          const totalRuns = mods.reduce((sum, m) => sum + progress.modules[m.id].played, 0);

          return (
            <button
              key={realm.id}
              className="realm-card"
              style={{ '--realm-accent': realm.accent } as React.CSSProperties}
              onClick={() => onSelectRealm(realm.id)}
            >
              <div className="realm-icon-lg" style={{ '--accent': realm.accent } as React.CSSProperties}>
                {realm.icon}
              </div>

              <div className="col" style={{ gap: 4, flex: 1, minWidth: 0, textAlign: 'left' }}>
                <div className="font-pixel" style={{ fontSize: 11, color: 'var(--text-main)' }}>
                  {realm.title}
                </div>
                <div className="realm-sub">{realm.subtitle}</div>
                <div style={{ fontSize: 16, color: realm.accent, marginTop: 2 }}>
                  {mods.length} games · {playedCount} tried{totalRuns > 0 ? ` · ${totalRuns} runs` : ''}
                </div>
              </div>

              <span className="realm-arrow" aria-hidden="true">
                ►
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
