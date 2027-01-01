// Synthesized 8-bit chiptune sound effects using Web Audio API (no external audio files needed)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.08,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick(enabled: boolean): void {
  if (!enabled) return;
  playTone(520, 0.045, 'square', 0.05);
}

export function playCorrect(enabled: boolean, streak = 1): void {
  if (!enabled) return;
  const boost = Math.min(streak * 22, 180);
  playTone(523 + boost, 0.07, 'square', 0.07, 0);
  playTone(659 + boost, 0.07, 'square', 0.07, 0.06);
  playTone(784 + boost, 0.11, 'triangle', 0.09, 0.12);
}

export function playWrong(enabled: boolean): void {
  if (!enabled) return;
  playTone(220, 0.1, 'sawtooth', 0.08, 0);
  playTone(165, 0.16, 'sawtooth', 0.08, 0.09);
}

export function playLevelUp(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523, 659, 784, 1047, 784, 1047];
  const delays = [0, 0.08, 0.16, 0.24, 0.36, 0.44];
  notes.forEach((n, i) => playTone(n, i === notes.length - 1 ? 0.24 : 0.08, 'square', 0.08, delays[i]));
}

export function playGameOver(enabled: boolean): void {
  if (!enabled) return;
  playTone(392, 0.14, 'square', 0.07, 0);
  playTone(330, 0.14, 'square', 0.07, 0.13);
  playTone(262, 0.22, 'sawtooth', 0.08, 0.26);
}

export function playVictory(enabled: boolean): void {
  if (!enabled) return;
  playTone(587, 0.09, 'square', 0.07, 0);
  playTone(740, 0.09, 'square', 0.07, 0.09);
  playTone(880, 0.09, 'square', 0.07, 0.18);
  playTone(1175, 0.26, 'square', 0.09, 0.27);
}
