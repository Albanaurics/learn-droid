import React from 'react';
import { playClick } from '../audio/sfx';
import type { Difficulty, DrillOptions, InputMode, ModuleConfig } from '../types';
import { SlimeMonsterSprite } from './PixelSprites';

interface QuestSetupProps {
  module: ModuleConfig;
  options: DrillOptions;
  soundEnabled: boolean;
  onChange: (next: DrillOptions) => void;
  onStart: () => void;
  onBack: () => void;
}

export const QuestSetup: React.FC<QuestSetupProps> = ({
  module,
  options,
  soundEnabled,
  onChange,
  onStart,
  onBack,
}) => {
  const setDiff = (difficulty: Difficulty) => {
    playClick(soundEnabled);
    onChange({ ...options, difficulty });
  };

  const setDuration = (durationSec: number) => {
    playClick(soundEnabled);
    onChange({ ...options, durationSec });
  };

  const setInput = (inputMode: InputMode) => {
    playClick(soundEnabled);
    onChange({ ...options, inputMode });
  };

  const supportsKeypad =
    module.id === 'calc' ||
    module.id === 'tables' ||
    module.id === 'powers' ||
    module.id === 'complement' ||
    module.id === 'alpha' ||
    module.id === 'series';

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row-between">
        <button className="pixel-btn pixel-btn-ghost" onClick={onBack}>
          ◄ BACK
        </button>
        <span className="badge" style={{ borderColor: module.accent, color: module.accent }}>
          +{module.xpPerCorrect} XP / HIT
        </span>
      </div>

      <div className="pixel-box" style={{ borderColor: module.accent }}>
        <div className="row" style={{ gap: 14 }}>
          <div className="quest-icon-wrap" style={{ '--accent': module.accent } as React.CSSProperties}>
            <SlimeMonsterSprite size={34} color={module.monsterColor} className="bob" />
          </div>
          <div className="col" style={{ gap: 4 }}>
            <div className="font-pixel" style={{ fontSize: 11, color: module.accent }}>
              {module.title}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: 18 }}>
              BOSS: {module.monsterName}
            </div>
          </div>
        </div>
      </div>

      {/* Difficulty */}
      <div className="pixel-box col" style={{ gap: 10 }}>
        <div className="section-heading">DIFFICULTY</div>
        <div className="chip-row">
          {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
            <button
              key={d}
              className={`chip-btn ${options.difficulty === d ? 'active-gold' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setDiff(d)}
            >
              {d === 'easy' ? 'EASY' : d === 'medium' ? 'KNIGHT' : 'LEGEND'}
            </button>
          ))}
        </div>
      </div>

      {/* Battle Mode */}
      <div className="pixel-box col" style={{ gap: 10 }}>
        <div className="section-heading">BATTLE MODE</div>
        <div className="chip-row">
          {[
            { sec: 60, label: '60s BLITZ' },
            { sec: 120, label: '120s RUN' },
            { sec: 0, label: '3 HP MODE' },
          ].map((m) => (
            <button
              key={m.sec}
              className={`chip-btn ${options.durationSec === m.sec ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setDuration(m.sec)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Module specific options */}
      {module.id === 'calc' && (
        <div className="pixel-box col" style={{ gap: 10 }}>
          <div className="section-heading">OPERATION</div>
          <div className="chip-row">
            {([
              { id: 'mix', label: 'MIX' },
              { id: 'add', label: '+' },
              { id: 'sub', label: '−' },
              { id: 'mul', label: '×' },
              { id: 'div', label: '÷' },
            ] as const).map((op) => (
              <button
                key={op.id}
                className={`chip-btn ${(options.calcOp || 'mix') === op.id ? 'active-gold' : ''}`}
                style={{ flex: 1, minWidth: 48 }}
                onClick={() => {
                  playClick(soundEnabled);
                  onChange({ ...options, calcOp: op.id });
                }}
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {module.id === 'tables' && (
        <div className="pixel-box col" style={{ gap: 10 }}>
          <div className="section-heading">TABLE RANGE</div>
          <div className="chip-row">
            {(['2-12', '12-20', '12-25'] as const).map((r) => (
              <button
                key={r}
                className={`chip-btn ${(options.tableRange || '12-20') === r ? 'active-gold' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  playClick(soundEnabled);
                  onChange({ ...options, tableRange: r });
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      {module.id === 'powers' && (
        <div className="pixel-box col" style={{ gap: 10 }}>
          <div className="section-heading">FOCUS</div>
          <div className="chip-row">
            {([
              { id: 'mix', label: 'ALL' },
              { id: 'sq', label: 'x²' },
              { id: 'cube', label: 'x³' },
              { id: 'root', label: '√ / ∛' },
            ] as const).map((pm) => (
              <button
                key={pm.id}
                className={`chip-btn ${(options.powerMode || 'mix') === pm.id ? 'active-gold' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  playClick(soundEnabled);
                  onChange({ ...options, powerMode: pm.id });
                }}
              >
                {pm.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input mode */}
      {supportsKeypad && (
        <div className="pixel-box col" style={{ gap: 10 }}>
          <div className="section-heading">CONTROLS</div>
          <div className="chip-row">
            <button
              className={`chip-btn ${options.inputMode === 'mcq' ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setInput('mcq')}
            >
              4 CHOICES
            </button>
            <button
              className={`chip-btn ${options.inputMode === 'keypad' ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setInput('keypad')}
            >
              SPEED KEYPAD
            </button>
          </div>
        </div>
      )}

      <button
        className="pixel-btn pixel-btn-gold"
        style={{ width: '100%', padding: '16px', fontSize: 13 }}
        onClick={onStart}
      >
        ► START BATTLE
      </button>
    </div>
  );
};
