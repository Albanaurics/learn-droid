import React from 'react';
import type { FontId, ProgressState, ThemeId, UiStyleId } from '../types';

const UI_STYLES: Array<{ id: UiStyleId; name: string; desc: string }> = [
  { id: 'pixel', name: 'PIXEL', desc: '8-bit' },
  { id: 'modern', name: 'MODERN', desc: 'Rounded' },
  { id: 'minimal', name: 'FLAT', desc: 'Clean' },
];

const FONTS: Array<{ id: FontId; name: string; preview: string }> = [
  { id: 'pixel', name: 'RETRO', preview: '8-Bit' },
  { id: 'modern', name: 'CLEAN', preview: 'Sans' },
  { id: 'arcade', name: 'ARCADE', preview: 'Silk' },
  { id: 'mono', name: 'STUDY', preview: 'Mono' },
];
import { CloseIcon, PaletteIcon, SoundIcon } from './PixelSprites';

export const THEME_LIST: Array<{ id: ThemeId; name: string; tag: string; colors: string[] }> = [
  { id: 'dungeon', name: 'DUNGEON', tag: '8-BIT', colors: ['#12101f', '#4cc9f0', '#ffd93d', '#38ef7d'] },
  { id: 'cozy', name: 'COZY', tag: 'WARM', colors: ['#2a1f1a', '#f2be6b', '#8fbc8f', '#e07a5f'] },
  { id: 'gameboy', name: 'GAME BOY', tag: 'DMG', colors: ['#0f380f', '#306230', '#8bac0f', '#cadc9f'] },
  { id: 'sunset', name: 'SUNSET', tag: 'NEON', colors: ['#1b0b2e', '#f72585', '#ffd166', '#06d6a0'] },
  { id: 'pastel', name: 'PASTEL', tag: 'SOFT', colors: ['#242130', '#a8dadc', '#f6d58e', '#f4978e'] },
  { id: 'mono', name: 'MONO', tag: '1-BIT', colors: ['#0a0a0a', '#404040', '#a6a6a6', '#f5f5f5'] },
];

interface SettingsMenuProps {
  open: boolean;
  progress: ProgressState;
  level: number;
  onClose: () => void;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeFont: (font: FontId) => void;
  onChangeUiStyle: (uiStyle: UiStyleId) => void;
  onToggleSound: () => void;
  onToggleScanlines: () => void;
  onReset: () => void;
}

export const SettingsMenu: React.FC<SettingsMenuProps> = ({
  open,
  progress,
  level,
  onClose,
  onChangeTheme,
  onChangeFont,
  onChangeUiStyle,
  onToggleSound,
  onToggleScanlines,
  onReset,
}) => {
  if (!open) return null;

  return (
    <div className="menu-backdrop" role="dialog" aria-modal="true" aria-label="Settings menu" onClick={onClose}>
      <div className="menu-sheet pixel-window" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="menu-header">
          <div className="row" style={{ gap: 8 }}>
            <span className="status-dot" />
            <span className="font-pixel" style={{ fontSize: 11, color: 'var(--gold)' }}>
              MENU & SETTINGS
            </span>
          </div>
          <button
            className="icon-btn"
            aria-label="Close menu"
            onClick={onClose}
            style={{ width: 32, height: 32 }}
          >
            <CloseIcon color="var(--text-main)" size={12} />
          </button>
        </div>

        {/* UI Style Picker */}
        <div className="menu-section">
          <div className="menu-section-title">
            <span>UI STYLE</span>
          </div>
          <div className="option-grid-3">
            {UI_STYLES.map((st) => {
              const active = (progress.uiStyle || 'modern') === st.id;
              return (
                <button
                  key={st.id}
                  className={`style-option-btn ${active ? 'active' : ''}`}
                  onClick={() => onChangeUiStyle(st.id)}
                >
                  <span>{st.name}</span>
                  <span className="style-option-sub">{st.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Picker */}
        <div className="menu-section">
          <div className="menu-section-title">
            <span>FONT</span>
          </div>
          <div className="option-grid-2">
            {FONTS.map((f) => {
              const active = (progress.font || 'modern') === f.id;
              return (
                <button
                  key={f.id}
                  className={`style-option-btn ${active ? 'active' : ''}`}
                  onClick={() => onChangeFont(f.id)}
                >
                  <span>{f.name}</span>
                  <span className="style-option-sub">{f.preview}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Themes Section */}
        <div className="menu-section">
          <div className="menu-section-title">
            <PaletteIcon color="var(--cyan)" size={14} />
            <span>APPEARANCE THEME</span>
          </div>
          <div className="theme-list">
            {THEME_LIST.map((t) => {
              const active = progress.theme === t.id;
              return (
                <button
                  key={t.id}
                  className={`theme-row-btn ${active ? 'active' : ''}`}
                  onClick={() => onChangeTheme(t.id)}
                >
                  <div className="row" style={{ gap: 8 }}>
                    <div className="mini-swatches">
                      {t.colors.map((c, idx) => (
                        <span key={idx} className="mini-swatch" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <span className="font-pixel" style={{ fontSize: 9 }}>
                      {t.name}
                    </span>
                  </div>
                  <span className="badge" style={{ fontSize: 7, borderColor: active ? 'var(--gold)' : 'var(--border-pixel)', color: active ? 'var(--gold)' : 'var(--text-muted)' }}>
                    {active ? 'ON' : t.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audio & Display Toggles */}
        <div className="menu-section">
          <div className="menu-section-title">
            <SoundIcon on={progress.soundEnabled} color="var(--emerald)" size={14} />
            <span>AUDIO & DISPLAY</span>
          </div>

          <button className="menu-toggle-row" onClick={onToggleSound}>
            <div className="col" style={{ gap: 2, alignItems: 'flex-start' }}>
              <span className="font-pixel" style={{ fontSize: 9, color: 'var(--text-main)' }}>
                CHIPTUNE SFX
              </span>
              <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>
                8-bit sound effects on taps & streaks
              </span>
            </div>
            <span className={`pixel-pill ${progress.soundEnabled ? 'on' : 'off'}`}>
              {progress.soundEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          <button className="menu-toggle-row" onClick={onToggleScanlines}>
            <div className="col" style={{ gap: 2, alignItems: 'flex-start' }}>
              <span className="font-pixel" style={{ fontSize: 9, color: 'var(--text-main)' }}>
                CRT SCANLINES
              </span>
              <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>
                Retro arcade screen texture
              </span>
            </div>
            <span className={`pixel-pill ${progress.scanlinesEnabled ? 'on' : 'off'}`}>
              {progress.scanlinesEnabled ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        {/* Danger Zone / Footer */}
        <div className="menu-footer">
          <div className="col" style={{ gap: 2 }}>
            <span className="font-pixel" style={{ fontSize: 8, color: 'var(--text-muted)' }}>
              LEARN DROID v1.0
            </span>
            <span style={{ fontSize: 15, color: 'var(--text-dim)' }}>
              LVL {level} · {progress.xp} XP SAVED
            </span>
          </div>
          <button
            className="pixel-btn pixel-btn-sm pixel-btn-ruby"
            onClick={() => {
              if (window.confirm('Erase all XP, streaks, and dungeon records?')) {
                onReset();
                onClose();
              }
            }}
          >
            RESET DATA
          </button>
        </div>
      </div>
    </div>
  );
};
