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

/* ================= ARENA COMBAT SFX ================= */

let lastShootTs = 0;
export function playArenaShoot(enabled = true, tier = 3) {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastShootTs < 65) return;
  lastShootTs = nowMs;
  const ctx = getCtx();
  if (!ctx) return;
  const baseFreq = 420 + tier * 55;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = tier >= 5 ? 'sawtooth' : 'triangle';
  osc.frequency.setValueAtTime(baseFreq * 1.35, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.065);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.022, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}

let lastHitTs = 0;
export function playArenaHit(enabled = true, isCrit = false) {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastHitTs < 45) return;
  lastHitTs = nowMs;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, isCrit ? 190 : 135, 0, 0.07, isCrit ? 0.05 : 0.032, 'triangle');
  if (isCrit) {
    playTone(ctx, 980, 0.008, 0.09, 0.03, 'sine');
  }
}

let lastOrbTs = 0;
export function playArenaOrb(enabled = true, combo = 1) {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastOrbTs < 55) return;
  lastOrbTs = nowMs;
  const ctx = getCtx();
  if (!ctx) return;
  // Pentatonic climb with combo!
  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5];
  const note = scale[Math.min(scale.length - 1, Math.floor(combo / 3) % scale.length)];
  playTone(ctx, note, 0, 0.11, 0.032, 'sine');
}

export function playArenaDash(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.11);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.16);
}

export function playArenaDamage(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 110, 0, 0.22, 0.085, 'sawtooth');
  playTone(ctx, 72, 0.03, 0.26, 0.07, 'triangle');
}

export function playArenaBossAlert(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 110, 0, 0.35, 0.09, 'sawtooth');
  playTone(ctx, 164.8, 0.18, 0.42, 0.08, 'sawtooth');
  playTone(ctx, 220, 0.36, 0.65, 0.09, 'triangle');
}

export function playArenaUltimate(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 98, 0, 1.1, 0.11, 'sawtooth');
  playTone(ctx, 196, 0.04, 0.95, 0.08, 'triangle');
  playTone(ctx, 392, 0.09, 0.85, 0.06, 'sine');
  playTone(ctx, 587.33, 0.15, 0.78, 0.05, 'sine');
  playTone(ctx, 783.99, 0.22, 0.75, 0.04, 'sine');
}
