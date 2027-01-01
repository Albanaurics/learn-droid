import React, { useCallback, useEffect, useRef, useState } from 'react';
import { playClick, playCorrect, playGameOver, playLevelUp, playVictory, playWrong } from '../audio/sfx';
import { getXpForLevel } from '../data/mathData';
import { generateQuestion } from '../data/questionEngine';
import type { DrillOptions, ModuleConfig, Question } from '../types';
import { HeartIcon, SlimeMonsterSprite } from './PixelSprites';

interface GameArenaProps {
  module: ModuleConfig;
  options: DrillOptions;
  currentXp: number;
  soundEnabled: boolean;
  onFinish: (result: { correct: number; total: number; bestStreak: number; score: number; xpEarned: number }) => void;
  onExit: () => void;
}

const MAX_HEARTS = 3;

export const GameArena: React.FC<GameArenaProps> = ({
  module,
  options,
  currentXp,
  soundEnabled,
  onFinish,
  onExit,
}) => {
  const isTimed = options.durationSec > 0;
  const [question, setQuestion] = useState<Question>(() => generateQuestion(options));
  const [timeLeft, setTimeLeft] = useState(options.durationSec);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [keypadVal, setKeypadVal] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'bad'; text: string } | null>(null);
  const [locked, setLocked] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [leveledUp, setLeveledUp] = useState(false);

  const finishedRef = useRef(false);
  const nextTimerRef = useRef<number | null>(null);

  const endGame = useCallback(
    (finalStats: { correct: number; total: number; bestStreak: number; score: number; xpEarned: number }) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);

      const prevLvl = getXpForLevel(currentXp).level;
      const newLvl = getXpForLevel(currentXp + finalStats.xpEarned).level;
      const didLevel = newLvl > prevLvl;
      setLeveledUp(didLevel);

      if (didLevel) {
        playLevelUp(soundEnabled);
      } else if (finalStats.correct >= Math.max(3, Math.floor(finalStats.total * 0.6))) {
        playVictory(soundEnabled);
      } else {
        playGameOver(soundEnabled);
      }

      setGameOver(true);
      onFinish(finalStats);
    },
    [currentXp, onFinish, soundEnabled]
  );

  // Countdown timer for timed modes
  useEffect(() => {
    if (!isTimed || gameOver) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimed, gameOver]);

  // Trigger endGame when timer reaches 0
  useEffect(() => {
    if (isTimed && timeLeft === 0 && !gameOver) {
      endGame({ correct, total, bestStreak, score, xpEarned });
    }
  }, [isTimed, timeLeft, gameOver, endGame, correct, total, bestStreak, score, xpEarned]);

  useEffect(() => {
    return () => {
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
    };
  }, []);

  const submitAnswer = (value: string) => {
    if (locked || gameOver || !value.trim()) return;
    setLocked(true);
    setSelected(value);

    const isRight = value.trim() === question.answer;
    const nextTotal = total + 1;

    if (isRight) {
      const nextStreak = streak + 1;
      const nextBestStreak = Math.max(bestStreak, nextStreak);
      const streakBonus = Math.min(nextStreak * 2, 16);
      const diffMult = options.difficulty === 'hard' ? 1.5 : options.difficulty === 'medium' ? 1.2 : 1;
      const pts = Math.round((10 + streakBonus) * diffMult);
      const gainedXp = Math.round((module.xpPerCorrect + Math.floor(nextStreak / 3) * 2) * diffMult);

      const nextCorrect = correct + 1;
      const nextScore = score + pts;
      const nextXp = xpEarned + gainedXp;

      playCorrect(soundEnabled, nextStreak);
      setTotal(nextTotal);
      setCorrect(nextCorrect);
      setStreak(nextStreak);
      setBestStreak(nextBestStreak);
      setScore(nextScore);
      setXpEarned(nextXp);
      setFeedback({
        type: 'ok',
        text: nextStreak >= 3 ? `CRIT HIT! +${gainedXp} XP (${nextStreak}x STREAK)` : `CORRECT! +${gainedXp} XP`,
      });

      nextTimerRef.current = window.setTimeout(() => {
        setQuestion(generateQuestion(options));
        setSelected(null);
        setKeypadVal('');
        setFeedback(null);
        setLocked(false);
      }, 420);
    } else {
      playWrong(soundEnabled);
      const nextHearts = isTimed ? hearts : Math.max(0, hearts - 1);
      setTotal(nextTotal);
      setStreak(0);
      setHearts(nextHearts);
      setFeedback({
        type: 'bad',
        text: question.explanation,
      });

      if (!isTimed && nextHearts <= 0) {
        nextTimerRef.current = window.setTimeout(() => {
          endGame({ correct, total: nextTotal, bestStreak, score, xpEarned });
        }, 900);
      } else {
        nextTimerRef.current = window.setTimeout(() => {
          setQuestion(generateQuestion(options));
          setSelected(null);
          setKeypadVal('');
          setFeedback(null);
          setLocked(false);
        }, question.isBinary ? 1200 : 880);
      }
    }
  };

  const handleKeypad = (key: string) => {
    if (locked || gameOver) return;
    playClick(soundEnabled);
    if (key === 'C') {
      setKeypadVal('');
    } else if (key === '⌫') {
      setKeypadVal((v) => v.slice(0, -1));
    } else if (key === 'OK') {
      submitAnswer(keypadVal);
    } else if (keypadVal.length < 7) {
      setKeypadVal((v) => v + key);
    }
  };

  const useKeypad = options.inputMode === 'keypad' && Boolean(question.allowKeypad);
  const timerPct = isTimed ? Math.max(0, Math.round((timeLeft / options.durationSec) * 100)) : 100;
  const timerColor = timerPct > 45 ? 'var(--emerald)' : timerPct > 20 ? 'var(--gold)' : 'var(--ruby)';

  if (gameOver) {
    const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
    const rank = acc >= 90 ? 'S' : acc >= 75 ? 'A' : acc >= 55 ? 'B' : 'C';
    return (
      <div className="col" style={{ gap: 14 }}>
        <div
          className={`pixel-box ${leveledUp ? 'pixel-box-gold' : 'pixel-box-cyan'}`}
          style={{ textAlign: 'center', padding: '20px 14px' }}
        >
          <div className="font-pixel pop-text" style={{ fontSize: 15, color: leveledUp ? 'var(--gold)' : 'var(--emerald)' }}>
            {leveledUp ? '★ LEVEL UP! ★' : 'BATTLE CLEAR!'}
          </div>
          <div className="font-pixel" style={{ fontSize: 34, color: 'var(--gold)', margin: '12px 0 6px' }}>
            RANK {rank}
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 19 }}>{module.title}</div>
        </div>

        <div className="mini-grid">
          <div className="stat-tile">
            <span className="stat-label">SCORE</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">XP EARNED</span>
            <span className="stat-value" style={{ color: 'var(--emerald)' }}>+{xpEarned}</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">ACCURACY</span>
            <span className="stat-value" style={{ color: 'var(--cyan)' }}>
              {acc}% ({correct}/{total})
            </span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">BEST STREAK</span>
            <span className="stat-value" style={{ color: 'var(--amber)' }}>{bestStreak}x</span>
          </div>
        </div>

        <button
          className="pixel-btn pixel-btn-gold"
          style={{ width: '100%', padding: 15 }}
          onClick={() => {
            finishedRef.current = false;
            setQuestion(generateQuestion(options));
            setTimeLeft(options.durationSec);
            setHearts(MAX_HEARTS);
            setScore(0);
            setCorrect(0);
            setTotal(0);
            setStreak(0);
            setBestStreak(0);
            setXpEarned(0);
            setSelected(null);
            setKeypadVal('');
            setFeedback(null);
            setLocked(false);
            setLeveledUp(false);
            setGameOver(false);
          }}
        >
          ↻ PLAY AGAIN
        </button>
        <button className="pixel-btn" style={{ width: '100%' }} onClick={onExit}>
          ◄ QUEST BOARD
        </button>
      </div>
    );
  }

  return (
    <div className="arena-stage">
      {/* Top Arena Controls */}
      <div className="row-between">
        <button className="pixel-btn pixel-btn-ghost" onClick={onExit}>
          ✕ QUIT
        </button>
        <div className="row" style={{ gap: 8 }}>
          <span className="badge badge-cyan">{score} PTS</span>
          {streak > 1 && <span className="badge" style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}>{streak}x 🔥</span>}
        </div>
      </div>

      {/* Monster / Hearts / Timer Header */}
      <div className="monster-bar">
        <div className="row" style={{ gap: 10 }}>
          <SlimeMonsterSprite
            size={36}
            color={module.monsterColor}
            className={feedback?.type === 'ok' ? '' : 'bob'}
          />
          <div className="col" style={{ gap: 2 }}>
            <span className="font-pixel" style={{ fontSize: 8, color: module.accent }}>
              {module.monsterName}
            </span>
            <span style={{ fontSize: 17, color: 'var(--text-muted)' }}>
              {correct} HITS · {total > 0 ? Math.round((correct / total) * 100) : 100}%
            </span>
          </div>
        </div>

        {isTimed ? (
          <span
            className="badge"
            style={{
              fontSize: 11,
              borderColor: timerColor,
              color: timerColor,
              padding: '6px 8px',
            }}
          >
            {timeLeft}s
          </span>
        ) : (
          <div className="hearts-row" aria-label={`${hearts} hearts left`}>
            {Array.from({ length: MAX_HEARTS }).map((_, i) => (
              <HeartIcon key={i} filled={i < hearts} size={20} />
            ))}
          </div>
        )}
      </div>

      {isTimed && (
        <div className="timer-bar-wrap">
          <div className="timer-bar-fill" style={{ width: `${timerPct}%`, backgroundColor: timerColor }} />
        </div>
      )}

      {/* Question Card */}
      <div
        className={`question-box ${feedback?.type === 'ok' ? 'flash-ok' : feedback?.type === 'bad' ? 'flash-bad' : ''}`}
      >
        <div className="question-tag">{question.tag}</div>
        <div className="question-prompt">{question.prompt}</div>
        {question.subtext && <div className="question-sub">{question.subtext}</div>}
      </div>

      <div
        className="feedback-line"
        data-feedback={feedback?.type || ''}
        style={{
          color: feedback?.type === 'ok' ? 'var(--emerald)' : feedback?.type === 'bad' ? 'var(--ruby)' : 'var(--text-dim)',
        }}
      >
        {feedback ? feedback.text : useKeypad ? 'TYPE ANSWER & PRESS OK' : 'CHOOSE FAST!'}
      </div>

      {/* Answer Input */}
      {useKeypad ? (
        <div className="col" style={{ gap: 10 }}>
          <div className="answer-display">{keypadVal || '_'}</div>
          <div className="keypad-grid">
            {['7', '8', '9', '4', '5', '6', '1', '2', '3', 'C', '0', '⌫'].map((k) => (
              <button key={k} className="keypad-key" onClick={() => handleKeypad(k)}>
                {k}
              </button>
            ))}
          </div>
          <button
            className="pixel-btn pixel-btn-emerald"
            style={{ width: '100%', padding: 14 }}
            disabled={!keypadVal || locked}
            onClick={() => handleKeypad('OK')}
          >
            ► SUBMIT
          </button>
        </div>
      ) : (
        <div
          className="choices-grid"
          style={{
            gridTemplateColumns:
              question.choices.length === 3 ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)',
          }}
        >
          {question.choices.map((choice) => {
            const isCorrectChoice = feedback !== null && choice === question.answer;
            const isWrongSelected = feedback?.type === 'bad' && selected === choice;
            return (
              <button
                key={choice}
                disabled={locked}
                className={`choice-btn ${isCorrectChoice ? 'correct' : ''} ${isWrongSelected ? 'wrong' : ''}`}
                style={
                  question.isBinary || question.choices.length === 3
                    ? { minHeight: 74, fontSize: 18 }
                    : undefined
                }
                onClick={() => submitAnswer(choice)}
              >
                {choice}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
