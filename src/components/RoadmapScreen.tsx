import React, { useEffect, useMemo, useRef, useState } from 'react';
import { playClick, playCorrect, playGameOver, playLevelUp, playVictory, playWrong } from '../audio/sfx';
import { getXpForLevel } from '../data/mathData';
import {
  REASONING_ROADMAP_STAGES,
  ROADMAP_STAGES,
  type RoadmapQuestion,
  type RoadmapStage,
} from '../data/roadmapData';
import type { ProgressState } from '../types';
import { LockIcon, StarIcon } from './PixelSprites';

interface RoadmapScreenProps {
  progress: ProgressState;
  onCompleteStage: (stageId: string, stars: number, xpEarned: number, correct: number, total: number) => void;
  backHandlerRef?: React.MutableRefObject<(() => boolean) | null>;
}

type StagePhase = 'map' | 'lesson' | 'quiz' | 'result';
type RoadmapTrack = 'math' | 'reasoning';

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({ progress, onCompleteStage, backHandlerRef }) => {
  const [track, setTrack] = useState<RoadmapTrack>('math');
  const [phase, setPhase] = useState<StagePhase>('map');
  const [activeStage, setActiveStage] = useState<RoadmapStage | null>(null);
  const [questions, setQuestions] = useState<RoadmapQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'bad'; text: string } | null>(null);
  const [locked, setLocked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedStars, setEarnedStars] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [leveledUp, setLeveledUp] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const stages = track === 'math' ? ROADMAP_STAGES : REASONING_ROADMAP_STAGES;

  const totalStars = useMemo(
    () => stages.reduce((sum, s) => sum + (progress.roadmapStars[s.id] || 0), 0),
    [stages, progress.roadmapStars]
  );
  const maxStars = stages.length * 3;
  const clearedCount = useMemo(
    () => stages.filter((s) => (progress.roadmapStars[s.id] || 0) > 0).length,
    [stages, progress.roadmapStars]
  );

  const isUnlocked = (index: number) => {
    if (index === 0) return true;
    const prevStage = stages[index - 1];
    return (progress.roadmapStars[prevStage.id] || 0) > 0;
  };

  const openStage = (stage: RoadmapStage) => {
    playClick(progress.soundEnabled);
    setActiveStage(stage);
    setPhase('lesson');
  };

  const startQuiz = () => {
    if (!activeStage) return;
    playClick(progress.soundEnabled);
    setQuestions(activeStage.buildQuestions());
    setQIndex(0);
    setCorrectCount(0);
    setSelected(null);
    setFeedback(null);
    setLocked(false);
    setPhase('quiz');
  };

  const finishStage = (finalCorrect: number) => {
    if (!activeStage) return;
    const total = questions.length;
    const stars = finalCorrect === total ? 3 : finalCorrect >= 3 ? 2 : finalCorrect >= 1 ? 1 : 0;
    const prevStars = progress.roadmapStars[activeStage.id] || 0;
    const xpGain =
      stars === 0
        ? 10
        : prevStars === 0
        ? activeStage.xpReward + stars * 10
        : Math.max(15, Math.round(activeStage.xpReward * 0.4));

    const prevLvl = getXpForLevel(progress.xp).level;
    const newLvl = getXpForLevel(progress.xp + xpGain).level;
    const didLevel = newLvl > prevLvl;

    setEarnedStars(stars);
    setEarnedXp(xpGain);
    setLeveledUp(didLevel);

    if (didLevel) {
      playLevelUp(progress.soundEnabled);
    } else if (stars >= 1) {
      playVictory(progress.soundEnabled);
    } else {
      playGameOver(progress.soundEnabled);
    }

    onCompleteStage(activeStage.id, stars, xpGain, finalCorrect, total);
    setPhase('result');
  };

  const handleAnswer = (choice: string) => {
    if (locked || !questions[qIndex]) return;
    const q = questions[qIndex];
    setLocked(true);
    setSelected(choice);

    const isRight = choice === q.answer;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;

    if (isRight) {
      playCorrect(progress.soundEnabled, nextCorrect);
      setCorrectCount(nextCorrect);
      setFeedback({ type: 'ok', text: `NICE! ${q.explanation}` });
    } else {
      playWrong(progress.soundEnabled);
      setFeedback({ type: 'bad', text: q.explanation });
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (qIndex + 1 >= questions.length) {
        finishStage(nextCorrect);
      } else {
        setQIndex((i) => i + 1);
        setSelected(null);
        setFeedback(null);
        setLocked(false);
      }
    }, isRight ? 650 : 1200);
  };

  const backToMap = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    playClick(progress.soundEnabled);
    setPhase('map');
    setActiveStage(null);
  };

  // Register Android back-button handler when inside a stage lesson/quiz/result
  useEffect(() => {
    if (!backHandlerRef) return;
    backHandlerRef.current = () => {
      if (phase !== 'map') {
        backToMap();
        return true;
      }
      return false;
    };
    return () => {
      backHandlerRef.current = null;
    };
  });

  // LESSON PHASE
  if (phase === 'lesson' && activeStage) {
    return (
      <div className="col" style={{ gap: 14 }}>
        <div className="row-between">
          <button className="pixel-btn pixel-btn-ghost" onClick={backToMap}>
            ◄ MAP
          </button>
          <span className="badge" style={{ borderColor: activeStage.accent, color: activeStage.accent }}>
            STAGE 0{activeStage.stageNum}
          </span>
        </div>

        <div className="hero-banner col" style={{ gap: 8, borderColor: activeStage.accent }}>
          <div className="font-pixel" style={{ fontSize: 12, color: activeStage.accent }}>
            {activeStage.title}
          </div>
          <div style={{ fontSize: 19, color: 'var(--text-main)', lineHeight: 1.3 }}>
            {activeStage.hook}
          </div>
        </div>

        <div className="pixel-box col" style={{ gap: 10 }}>
          <div className="section-heading">► HOW THE TRICK WORKS</div>
          {activeStage.steps.map((step, i) => (
            <div key={i} className="row" style={{ alignItems: 'flex-start', gap: 10 }}>
              <span
                className="badge"
                style={{ borderColor: activeStage.accent, color: activeStage.accent, padding: '3px 6px' }}
              >
                {i + 1}
              </span>
              <span style={{ fontSize: 19, color: 'var(--text-main)', flex: 1 }}>{step}</span>
            </div>
          ))}
        </div>

        <div className="trick-card" style={{ '--accent': 'var(--gold)' } as React.CSSProperties}>
          <div className="font-pixel" style={{ fontSize: 9, color: 'var(--gold)' }}>
            WORKED EXAMPLE: {activeStage.exampleTitle}
          </div>
          <div className="col" style={{ gap: 4, marginTop: 4 }}>
            {activeStage.exampleSteps.map((s, i) => (
              <div key={i} className="trick-formula" style={{ padding: '5px 9px' }}>
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="codex-tip">
          <strong style={{ color: 'var(--gold)' }}>PRO TIP:</strong> {activeStage.tip}
        </div>

        <button
          className="pixel-btn pixel-btn-gold"
          style={{ width: '100%', padding: 15, fontSize: 12 }}
          onClick={startQuiz}
        >
          ► PRACTICE (5 Qs)
        </button>
      </div>
    );
  }

  // QUIZ PHASE
  if (phase === 'quiz' && activeStage && questions[qIndex]) {
    const q = questions[qIndex];
    const progressPct = Math.round(((qIndex + 1) / questions.length) * 100);

    return (
      <div className="arena-stage">
        <div className="row-between">
          <button className="pixel-btn pixel-btn-ghost" onClick={backToMap}>
            ✕ MAP
          </button>
          <span className="badge" style={{ borderColor: activeStage.accent, color: activeStage.accent }}>
            Q {qIndex + 1} / {questions.length}
          </span>
        </div>

        <div className="xp-bar-wrap">
          <div className="xp-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div
          className={`question-box ${feedback?.type === 'ok' ? 'flash-ok' : feedback?.type === 'bad' ? 'flash-bad' : ''}`}
        >
          <div className="question-tag" style={{ color: activeStage.accent }}>
            {activeStage.title}
          </div>
          <div className="question-prompt">{q.prompt}</div>
          <div className="question-sub">{q.hint}</div>
        </div>

        <div
          className="feedback-line"
          data-feedback={feedback?.type || ''}
          style={{
            color:
              feedback?.type === 'ok'
                ? 'var(--emerald)'
                : feedback?.type === 'bad'
                ? 'var(--ruby)'
                : 'var(--text-dim)',
          }}
        >
          {feedback ? feedback.text : 'USE THE TRICK YOU JUST LEARNED!'}
        </div>

        <div className="choices-grid">
          {q.choices.map((c) => {
            const isCorrectChoice = feedback !== null && c === q.answer;
            const isWrongSelected = feedback?.type === 'bad' && selected === c;
            return (
              <button
                key={c}
                disabled={locked}
                className={`choice-btn ${isCorrectChoice ? 'correct' : ''} ${isWrongSelected ? 'wrong' : ''}`}
                style={q.choices.length === 2 ? { minHeight: 74, fontSize: 16 } : undefined}
                onClick={() => handleAnswer(c)}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // RESULT PHASE
  if (phase === 'result' && activeStage) {
    const nextIdx = stages.findIndex((s) => s.id === activeStage.id) + 1;
    const nextStage = nextIdx < stages.length ? stages[nextIdx] : null;
    const passed = earnedStars >= 1;

    return (
      <div className="col" style={{ gap: 14 }}>
        <div
          className={`pixel-box ${leveledUp ? 'pixel-box-gold' : passed ? 'pixel-box-emerald' : 'pixel-box-ruby'}`}
          style={{ textAlign: 'center', padding: '22px 14px' }}
        >
          <div className="font-pixel pop-text" style={{ fontSize: 14, color: passed ? 'var(--gold)' : 'var(--ruby)' }}>
            {leveledUp ? '★ LEVEL UP! ★' : passed ? 'STAGE CLEAR!' : 'TRY AGAIN!'}
          </div>
          <div className="row" style={{ justifyContent: 'center', gap: 10, margin: '14px 0' }}>
            {[1, 2, 3].map((n) => (
              <StarIcon key={n} filled={n <= earnedStars} size={28} />
            ))}
          </div>
          <div className="font-pixel" style={{ fontSize: 10, color: 'var(--cyan)' }}>
            {correctCount} / {questions.length} CORRECT · +{earnedXp} XP
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 18, marginTop: 6 }}>
            {activeStage.title}
          </div>
        </div>

        {passed && nextStage && (
          <button
            className="pixel-btn pixel-btn-gold"
            style={{ width: '100%', padding: 15 }}
            onClick={() => {
              playClick(progress.soundEnabled);
              setActiveStage(nextStage);
              setPhase('lesson');
            }}
          >
            ► NEXT: {nextStage.title}
          </button>
        )}

        <button className="pixel-btn pixel-btn-cyan" style={{ width: '100%' }} onClick={startQuiz}>
          ↻ PRACTICE AGAIN
        </button>

        <button className="pixel-btn" style={{ width: '100%' }} onClick={backToMap}>
          ◄ BACK TO MAP
        </button>
      </div>
    );
  }

  // MAP VIEW
  return (
    <div className="col" style={{ gap: 14 }}>
      {/* Track Switcher */}
      <div className="chip-row">
        <button
          className={`chip-btn ${track === 'math' ? 'active-gold' : ''}`}
          style={{ flex: 1, padding: '10px 8px' }}
          onClick={() => {
            playClick(progress.soundEnabled);
            setTrack('math');
          }}
        >
          MATH ({ROADMAP_STAGES.length})
        </button>
        <button
          className={`chip-btn ${track === 'reasoning' ? 'active-gold' : ''}`}
          style={{ flex: 1, padding: '10px 8px' }}
          onClick={() => {
            playClick(progress.soundEnabled);
            setTrack('reasoning');
          }}
        >
          REASONING ({REASONING_ROADMAP_STAGES.length})
        </button>
      </div>

      <div className="hero-banner" style={{ borderColor: track === 'math' ? 'var(--gold)' : 'var(--cyan)' }}>
        <div className="row-between">
          <div className="col" style={{ gap: 4 }}>
            <div className="font-pixel" style={{ fontSize: 11, color: track === 'math' ? 'var(--gold)' : 'var(--cyan)' }}>
              {track === 'math' ? 'MATH ROADMAP' : 'REASONING ROADMAP'}
            </div>
            <div style={{ fontSize: 18, color: 'var(--text-muted)' }}>
              {track === 'math'
                ? 'Learn a speed trick, then conquer each stage!'
                : 'Master SSC & RRB reasoning patterns step-by-step!'}
            </div>
          </div>
          <div className="row" style={{ gap: 4 }}>
            <StarIcon filled={true} size={18} />
            <span className="font-pixel" style={{ fontSize: 10, color: 'var(--gold)' }}>
              {totalStars}/{maxStars}
            </span>
          </div>
        </div>
        <div className="xp-bar-wrap" style={{ marginTop: 10 }}>
          <div
            className="xp-bar-fill"
            style={{ width: `${Math.round((clearedCount / stages.length) * 100)}%` }}
          />
        </div>
      </div>

      <div className="roadmap-path">
        {stages.map((stage, idx) => {
          const stars = progress.roadmapStars[stage.id] || 0;
          const unlocked = isUnlocked(idx);
          const isCurrent = unlocked && stars === 0;
          const alignClass = idx % 2 === 0 ? 'align-left' : 'align-right';

          return (
            <React.Fragment key={stage.id}>
              {idx > 0 && (
                <div
                  className={`roadmap-connector ${unlocked ? 'unlocked' : ''}`}
                  aria-hidden="true"
                />
              )}
              <button
                className={`roadmap-node ${alignClass} ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}`}
                style={{ '--node-accent': stage.accent } as React.CSSProperties}
                disabled={!unlocked}
                onClick={() => openStage(stage)}
              >
                <div className="roadmap-badge">
                  {unlocked ? (
                    <span className="font-pixel" style={{ fontSize: 10 }}>
                      0{stage.stageNum}
                    </span>
                  ) : (
                    <LockIcon color="var(--text-dim)" size={16} />
                  )}
                </div>
                <div className="col" style={{ gap: 3, flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <div className="row-between" style={{ gap: 6 }}>
                    <span
                      className="font-pixel"
                      style={{ fontSize: 9, color: unlocked ? stage.accent : 'var(--text-dim)' }}
                    >
                      {stage.title}
                    </span>
                    {isCurrent && (
                      <span className="badge" style={{ fontSize: 6, padding: '2px 5px', borderColor: 'var(--gold)', color: 'var(--gold)' }}>
                        NEXT
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 17, color: unlocked ? 'var(--text-muted)' : 'var(--text-dim)' }}>
                    {stage.subtitle}
                  </div>
                  <div className="row" style={{ gap: 3, marginTop: 2 }}>
                    {[1, 2, 3].map((n) => (
                      <StarIcon key={n} filled={n <= stars} size={13} />
                    ))}
                    <span style={{ fontSize: 14, color: 'var(--text-dim)', marginLeft: 4 }}>
                      +{stage.xpReward} XP
                    </span>
                  </div>
                </div>
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
