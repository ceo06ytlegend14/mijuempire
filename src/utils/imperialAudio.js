/**
 * Procedural Imperial Web Audio Synthesizer
 * Generates subtle bronze chimes, golden equip gongs, and pentatonic unlock fanfares
 * using the browser's native AudioContext (zero external MP3 dependencies).
 */

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(ctx, freq, startOffset, duration, gainPeak, type = 'sine') {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Tactile jade seal click for filters & track toggles */
export function playSealClick(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 520, 0, 0.08, 0.045, 'triangle');
  playTone(ctx, 780, 0.015, 0.07, 0.028, 'sine');
}

/** Soft bronze/jade chime when switching badges on Page 3 or opening a badge */
export function playChime(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 587.33, 0, 0.34, 0.055, 'sine');     // D5
  playTone(ctx, 880.0, 0.045, 0.38, 0.04, 'triangle'); // A5
  playTone(ctx, 1174.66, 0.08, 0.42, 0.02, 'sine');  // D6 shimmer
}

/** Resonant warm imperial gong shimmer when equipping a badge */
export function playEquipGong(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 196.0, 0, 0.95, 0.085, 'sine');      // G3 warm body
  playTone(ctx, 392.0, 0, 0.72, 0.055, 'triangle');  // G4
  playTone(ctx, 587.33, 0.05, 0.68, 0.045, 'sine');  // D5
  playTone(ctx, 783.99, 0.1, 0.65, 0.032, 'sine');   // G5 shimmer
}

/** Triumphant Chinese pentatonic guzheng/bell arpeggio when unlocking a badge or claiming a quest */
export function playUnlockFanfare(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  // Pentatonic scale: C5, D5, E5, G5, A5, C6
  const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, idx * 0.075, 0.72, 0.055, idx % 2 === 0 ? 'triangle' : 'sine');
    playTone(ctx, freq * 2, idx * 0.075 + 0.01, 0.48, 0.018, 'sine');
  });
  // Deep ceremonial bell foundation
  playTone(ctx, 261.63, 0.15, 1.15, 0.08, 'sine');
}
