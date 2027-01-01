import React, { useMemo, useState } from 'react';
import { playClick } from '../audio/sfx';
import { DIVISIBILITY_RULES, PERCENT_FRACTION_TABLE, SPEED_TRICKS } from '../data/mathData';

interface CodexScreenProps {
  soundEnabled: boolean;
}

type CodexTab = 'percent' | 'tables' | 'powers' | 'div' | 'tricks';

function renderMixedPercent(value: string): React.ReactNode {
  const match = value.match(/^(\d+)\s+(\d+)\/(\d+)%$/);
  if (!match) return value;
  const [, whole, num, den] = match;
  return (
    <span className="mixed-frac">
      <span>{whole}</span>
      <span className="stacked-frac">
        <span className="stacked-num">{num}</span>
        <span className="stacked-den">{den}</span>
      </span>
      <span>%</span>
    </span>
  );
}

export const CodexScreen: React.FC<CodexScreenProps> = ({ soundEnabled }) => {
  const [tab, setTab] = useState<CodexTab>('percent');
  const [query, setQuery] = useState('');
  const [selectedTable, setSelectedTable] = useState(17);
  const [pctFilter, setPctFilter] = useState<'all' | 'easy' | 'pro'>('all');
  const [powerRange, setPowerRange] = useState<'all' | '1-20' | '21-35'>('all');
  const [trickFilter, setTrickFilter] = useState<'ALL' | 'MULTIPLY' | 'SQUARES' | 'PERCENT'>('ALL');

  const switchTab = (next: CodexTab) => {
    playClick(soundEnabled);
    setTab(next);
    setQuery('');
  };

  const q = query.trim().toLowerCase();

  const filteredPercent = useMemo(() => {
    return PERCENT_FRACTION_TABLE.filter((row) => {
      if (pctFilter === 'easy' && row.tier !== 'easy') return false;
      if (pctFilter === 'pro' && row.tier === 'easy') return false;
      if (!q) return true;
      return (
        row.fraction.toLowerCase().includes(q) ||
        row.percent.toLowerCase().includes(q) ||
        row.mixed.toLowerCase().includes(q) ||
        row.decimal.toLowerCase().includes(q)
      );
    });
  }, [pctFilter, q]);

  const filteredPowers = useMemo(() => {
    const start = powerRange === '21-35' ? 21 : 1;
    const end = powerRange === '1-20' ? 20 : 35;
    return Array.from({ length: end - start + 1 }, (_, i) => start + i).filter((n) => {
      if (!q) return true;
      return (
        String(n).includes(q) ||
        String(n * n).includes(q) ||
        (n <= 20 && String(n * n * n).includes(q))
      );
    });
  }, [powerRange, q]);

  const filteredDivRules = useMemo(() => {
    return DIVISIBILITY_RULES.filter((item) => {
      if (!q) return true;
      return (
        String(item.divisor).includes(q) ||
        item.rule.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [q]);

  const filteredTricks = useMemo(() => {
    return SPEED_TRICKS.filter((t) => {
      if (trickFilter !== 'ALL' && t.tag !== trickFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.rule.toLowerCase().includes(q) ||
        t.example.toLowerCase().includes(q)
      );
    });
  }, [trickFilter, q]);

  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="section-heading">
        <span>► EXAM CODEX</span>
        <span className="badge badge-cyan" style={{ fontSize: 7 }}>
          {tab === 'percent' && `${filteredPercent.length} ITEMS`}
          {tab === 'tables' && `×${selectedTable}`}
          {tab === 'powers' && `${filteredPowers.length} NUMS`}
          {tab === 'div' && `${filteredDivRules.length} RULES`}
          {tab === 'tricks' && `${filteredTricks.length} TRICKS`}
        </span>
      </div>

      {/* 5-Tab Pixel Strip */}
      <div className="codex-tabs">
        {([
          { id: 'percent', label: '%/FRAC' },
          { id: 'tables', label: 'TABLES' },
          { id: 'powers', label: 'x²/x³' },
          { id: 'div', label: 'DIV' },
          { id: 'tricks', label: 'TRICKS' },
        ] as const).map((t) => (
          <button
            key={t.id}
            className={`codex-tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => switchTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Quick Search (all tabs except Tables) */}
      {tab !== 'tables' && (
        <input
          type="text"
          className="pixel-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            tab === 'percent'
              ? 'Search e.g. 1/7 or 12.5%...'
              : tab === 'powers'
              ? 'Search number, square, or cube...'
              : tab === 'div'
              ? 'Search divisor e.g. 11 or 72...'
              : 'Search speed math trick...'
          }
          aria-label="Search codex"
        />
      )}

      {/* % / FRACTION TAB */}
      {tab === 'percent' && (
        <div className="col" style={{ gap: 10 }}>
          <div className="chip-row">
            {([
              { id: 'all', label: 'ALL (36)' },
              { id: 'easy', label: 'CORE' },
              { id: 'pro', label: 'PRO' },
            ] as const).map((f) => (
              <button
                key={f.id}
                className={`chip-btn ${pctFilter === f.id ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  playClick(soundEnabled);
                  setPctFilter(f.id);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="codex-tip">
            <strong style={{ color: 'var(--gold)' }}>TIP:</strong> Memorize <span style={{ color: 'var(--cyan)' }}>1/7 = 14.28%</span> (multiples cycle 14-28-42-57) and <span style={{ color: 'var(--cyan)' }}>1/8 = 12.5%</span> (3/8=37.5, 5/8=62.5, 7/8=87.5).
          </div>

          <div className="pixel-box" style={{ padding: 8 }}>
            <table className="ref-table">
              <thead>
                <tr>
                  <th>FRAC</th>
                  <th>DEC %</th>
                  <th>MIXED %</th>
                  <th>DEC</th>
                </tr>
              </thead>
              <tbody>
                {filteredPercent.map((row) => (
                  <tr key={row.fraction}>
                    <td style={{ color: 'var(--cyan)', fontWeight: 'bold' }}>{row.fraction}</td>
                    <td style={{ color: 'var(--gold)' }}>{row.percent}</td>
                    <td style={{ color: 'var(--emerald)' }}>{renderMixedPercent(row.mixed)}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.decimal}</td>
                  </tr>
                ))}
                {filteredPercent.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      No matches found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TABLES TAB */}
      {tab === 'tables' && (
        <div className="col" style={{ gap: 10 }}>
          <div className="pixel-box col" style={{ gap: 8 }}>
            <div className="row-between">
              <span className="font-pixel" style={{ fontSize: 9, color: 'var(--emerald)' }}>
                TABLE OF {selectedTable}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: 17 }}>Pick 2–25</span>
            </div>
            <div className="chip-row" style={{ gap: 5 }}>
              {Array.from({ length: 24 }, (_, i) => i + 2).map((n) => (
                <button
                  key={n}
                  className={`chip-btn ${selectedTable === n ? 'active' : ''}`}
                  style={{ padding: '6px 8px', minWidth: 34 }}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedTable(n);
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="pixel-box" style={{ padding: 8 }}>
            <table className="ref-table">
              <thead>
                <tr>
                  <th>EXPRESSION</th>
                  <th>RESULT</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 25].map((m) => (
                  <tr key={m}>
                    <td style={m > 12 ? { color: 'var(--gold)' } : undefined}>
                      {selectedTable} × {m} {m > 12 ? '★' : ''}
                    </td>
                    <td style={{ color: m > 12 ? 'var(--gold)' : 'var(--emerald)', fontWeight: 'bold' }}>
                      {(selectedTable * m).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SQUARES & CUBES TAB */}
      {tab === 'powers' && (
        <div className="col" style={{ gap: 10 }}>
          <div className="chip-row">
            {([
              { id: 'all', label: 'ALL (1-35)' },
              { id: '1-20', label: '1-20' },
              { id: '21-35', label: '21-35' },
            ] as const).map((r) => (
              <button
                key={r.id}
                className={`chip-btn ${powerRange === r.id ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  playClick(soundEnabled);
                  setPowerRange(r.id);
                }}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="codex-tip">
            <strong style={{ color: 'var(--gold)' }}>TIP:</strong> Perfect squares NEVER end in <span style={{ color: 'var(--ruby)' }}>2, 3, 7, or 8</span>. Cubes keep unique last digits (except 2/8 and 3/7 swap!).
          </div>

          <div className="pixel-box" style={{ padding: 8 }}>
            <table className="ref-table">
              <thead>
                <tr>
                  <th>N</th>
                  <th>N²</th>
                  <th>N³</th>
                  <th>UNIT</th>
                </tr>
              </thead>
              <tbody>
                {filteredPowers.map((n) => (
                  <tr key={n}>
                    <td style={{ color: 'var(--cyan)', fontWeight: 'bold' }}>{n}</td>
                    <td style={{ color: 'var(--gold)' }}>{(n * n).toLocaleString()}</td>
                    <td style={{ color: n <= 20 ? 'var(--violet)' : 'var(--text-dim)' }}>
                      {n <= 20 ? (n * n * n).toLocaleString() : '—'}
                    </td>
                    <td style={{ color: 'var(--emerald)' }}>{(n * n) % 10}</td>
                  </tr>
                ))}
                {filteredPowers.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      No matches found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DIVISIBILITY TAB */}
      {tab === 'div' && (
        <div className="col" style={{ gap: 8 }}>
          <div className="codex-tip">
            <strong style={{ color: 'var(--gold)' }}>EXAM FAVORITE:</strong> For composite divisors like <span style={{ color: 'var(--cyan)' }}>72</span>, factor into coprimes (<span style={{ color: 'var(--emerald)' }}>8 × 9</span>) and check both rules!
          </div>
          {filteredDivRules.map((item) => (
            <div key={item.divisor} className="trick-card" style={{ '--accent': 'var(--ruby)' } as React.CSSProperties}>
              <div className="row-between">
                <span className="font-pixel" style={{ fontSize: 10, color: 'var(--ruby)' }}>
                  DIV BY {item.divisor}
                </span>
                <span className="badge" style={{ fontSize: 7, color: 'var(--emerald)', borderColor: 'var(--emerald)' }}>
                  {item.divisor > 12 ? 'PRO RULE' : 'CORE'}
                </span>
              </div>
              <div style={{ color: 'var(--text-main)', fontSize: 19 }}>{item.rule}</div>
              <div className="trick-formula">{item.example}</div>
            </div>
          ))}
          {filteredDivRules.length === 0 && (
            <div className="pixel-box" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              No divisibility rule matches &quot;{query}&quot;.
            </div>
          )}
        </div>
      )}

      {/* SPEED TRICKS TAB */}
      {tab === 'tricks' && (
        <div className="col" style={{ gap: 10 }}>
          <div className="chip-row">
            {(['ALL', 'MULTIPLY', 'SQUARES', 'PERCENT'] as const).map((cat) => (
              <button
                key={cat}
                className={`chip-btn ${trickFilter === cat ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  playClick(soundEnabled);
                  setTrickFilter(cat);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredTricks.map((trick) => (
            <div
              key={trick.id}
              className="trick-card"
              style={{ '--accent': trick.accent } as React.CSSProperties}
            >
              <div className="row-between">
                <span className="font-pixel" style={{ fontSize: 9, color: trick.accent }}>
                  {trick.title}
                </span>
                <span className="badge" style={{ fontSize: 7, borderColor: trick.accent, color: trick.accent }}>
                  {trick.tag}
                </span>
              </div>
              <div style={{ color: 'var(--text-main)', fontSize: 19 }}>{trick.rule}</div>
              <div className="trick-formula">{trick.example}</div>
            </div>
          ))}

          {filteredTricks.length === 0 && (
            <div className="pixel-box" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              No tricks match &quot;{query}&quot;.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
