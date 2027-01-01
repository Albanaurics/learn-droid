import React from 'react';
import { getHeroRank, MODULES } from '../data/mathData';
import type { AvatarId, ProgressState } from '../types';
import { HeroAvatar, PaletteIcon } from './PixelSprites';

const AVATARS: Array<{ id: AvatarId; label: string }> = [
  { id: 'droid', label: 'DROID' },
  { id: 'wizard', label: 'WIZARD' },
  { id: 'knight', label: 'KNIGHT' },
  { id: 'ninja', label: 'NINJA' },
  { id: 'cat', label: 'CAT' },
  { id: 'scholar', label: 'CROWN' },
];

interface HeroStatsScreenProps {
  progress: ProgressState;
  level: number;
  currentXp: number;
  requiredXp: number;
  onChangeHeroName: (name: string) => void;
  onChangeAvatar: (avatar: AvatarId) => void;
  onOpenSettings: () => void;
}

export const HeroStatsScreen: React.FC<HeroStatsScreenProps> = ({
  progress,
  level,
  currentXp,
  requiredXp,
  onChangeHeroName,
  onChangeAvatar,
  onOpenSettings,
}) => {
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;
  const displayName = (progress.heroName || '').trim() || getHeroRank(level);

  return (
    <div className="col" style={{ gap: 14 }}>
      {/* Hero Card */}
      <div className="hero-banner col" style={{ gap: 12 }}>
        <div className="row" style={{ gap: 12 }}>
          <div className="hero-avatar-box" style={{ borderColor: 'var(--gold)' }}>
            <HeroAvatar avatar={progress.avatar} size={42} className="bob" />
          </div>
          <div className="col" style={{ gap: 4, flex: 1, minWidth: 0 }}>
            <div className="font-pixel" style={{ fontSize: 12, color: 'var(--gold)', wordBreak: 'break-word' }}>
              {displayName}
            </div>
            <div className="font-pixel" style={{ fontSize: 9, color: 'var(--cyan)' }}>
              LVL {level} · {progress.xp} XP
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: 17 }}>
              {requiredXp - currentXp} XP to next level
            </div>
          </div>
        </div>

        {/* Name Input */}
        <div className="col" style={{ gap: 6, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <label htmlFor="hero-name-input" className="stat-label" style={{ fontSize: 8 }}>
            HERO NAME
          </label>
          <input
            id="hero-name-input"
            type="text"
            className="pixel-input"
            maxLength={18}
            value={progress.heroName || ''}
            onChange={(e) => onChangeHeroName(e.target.value)}
            placeholder={getHeroRank(level)}
          />
        </div>

        {/* Avatar Picker */}
        <div className="col" style={{ gap: 6 }}>
          <span className="stat-label" style={{ fontSize: 8 }}>
            AVATAR
          </span>
          <div className="option-grid-3">
            {AVATARS.map((av) => {
              const active = (progress.avatar || 'droid') === av.id;
              return (
                <button
                  key={av.id}
                  className={`style-option-btn ${active ? 'active' : ''}`}
                  onClick={() => onChangeAvatar(av.id)}
                  style={{ padding: '8px 4px', gap: 5 }}
                >
                  <HeroAvatar avatar={av.id} size={28} />
                  <span style={{ fontSize: 7 }}>{av.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Global Stats */}
      <div className="mini-grid">
        <div className="stat-tile">
          <span className="stat-label">ANSWERED</span>
          <span className="stat-value" style={{ color: 'var(--cyan)' }}>
            {progress.totalAnswered}
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">ACCURACY</span>
          <span className="stat-value" style={{ color: 'var(--emerald)' }}>
            {accuracy}%
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">BEST STREAK</span>
          <span className="stat-value" style={{ color: 'var(--amber)' }}>
            {progress.bestStreak}x
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">DAILY STREAK</span>
          <span className="stat-value" style={{ color: 'var(--gold)' }}>
            {progress.currentDailyStreak}d
          </span>
        </div>
      </div>

      {/* Module Records */}
      <div className="section-heading">► DUNGEON RECORDS</div>
      <div className="pixel-box" style={{ padding: 8 }}>
        <table className="ref-table">
          <thead>
            <tr>
              <th>DUNGEON</th>
              <th>BEST</th>
              <th>ACC</th>
              <th>RUNS</th>
            </tr>
          </thead>
          <tbody>
            {MODULES.map((mod) => {
              const st = progress.modules[mod.id];
              const modAcc = st.total > 0 ? `${Math.round((st.correct / st.total) * 100)}%` : '—';
              return (
                <tr key={mod.id}>
                  <td style={{ color: mod.accent }}>{mod.shortTitle}</td>
                  <td style={{ color: 'var(--gold)' }}>{st.bestScore}</td>
                  <td style={{ color: 'var(--emerald)' }}>{modAcc}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{st.played}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Quick shortcut to Settings Menu */}
      <button className="pixel-btn pixel-btn-cyan" style={{ width: '100%' }} onClick={onOpenSettings}>
        <PaletteIcon color="#061b24" size={16} />
        <span>THEMES &amp; SETTINGS</span>
      </button>
    </div>
  );
};
