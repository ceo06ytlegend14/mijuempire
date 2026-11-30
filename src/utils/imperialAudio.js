/**
 * Physical Acoustic Chinese Imperial Audio Engine
 * Synthesizes realistic, tactile physical materials & instruments via Web Audio API:
 * - Procedural Wooden Palace Hall Convolution Reverb (generated once, zero external files)
 * - Authentic Wuziqi/Go stone clack on hollow rosewood board
 * - Authentic Mahjong bone/jade tile click & pair clack
 * - Authentic heavy wooden Xiangqi piece slam
 * - Authentic Huarong Dao / Lo Shu sliding wooden block scrape & click
 * - Harmonic Plucked Guzheng (Chinese Zither) & Inharmonic Bronze Temple Gong
 */

let audioCtx = null;
let dryBus = null;
let wetBus = null;
let noiseBuf = null;

function ensureAudio() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();

    // Master limiter/compressor so stacked sounds stay warm & never clip
    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    comp.connect(audioCtx.destination);

    dryBus = audioCtx.createGain();
    dryBus.gain.value = 0.92;
    dryBus.connect(comp);

    // Subtle Wooden Imperial Hall acoustic reverb (1.35s warm decay)
    const sr = audioCtx.sampleRate;
    const len = Math.floor(sr * 1.35);
    const impulse = audioCtx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const decay = Math.pow(1 - i / len, 2.8);
        // Gentle low-passed warm room reflections
        data[i] = (Math.random() * 2 - 1) * decay * 0.42;
      }
    }
    const convolver = audioCtx.createConvolver();
    convolver.buffer = impulse;

    const wetFilter = audioCtx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.value = 2600;

    wetBus = audioCtx.createGain();
    wetBus.gain.value = 0.28;

    convolver.connect(wetFilter);
    wetFilter.connect(wetBus);
    wetBus.connect(comp);

    // Expose reverb input on wetBus
    wetBus._convolver = convolver;

    // Reusable 1-second white noise buffer for physical wood/stone/jade transients
    const nLen = Math.floor(sr * 1.0);
    noiseBuf = audioCtx.createBuffer(1, nLen, sr);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) {
      nd[i] = Math.random() * 2 - 1;
    }
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function connectOut(node, wetAmount = 0.25) {
  node.connect(dryBus);
  if (wetAmount > 0 && wetBus?._convolver) {
    const send = audioCtx.createGain();
    send.gain.value = wetAmount;
    node.connect(send);
    send.connect(wetBus._convolver);
  }
}

/** Play a filtered noise transient (foundation of realistic wood, stone, jade, & cloth SFX) */
function playNoiseBurst(ctx, startOffset, duration, freq, Q, peakGain, filterType = 'bandpass', wet = 0.16) {
  const now = ctx.currentTime + startOffset;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freq, now);
  filter.Q.value = Q;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.0025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  connectOut(gain, wet);

  src.start(now, Math.random() * 0.4, duration + 0.02);
}

/** Play a physically modeled resonant body mode (wood cavity, stone ring, bronze partial) */
function playResonantMode(ctx, startOffset, freqStart, freqEnd, duration, peakGain, type = 'sine', wet = 0.2) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + Math.min(duration, 0.04));
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  connectOut(gain, wet);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

/** Authentic Plucked Chinese Guzheng (古箏) String — metallic fingernail pick + warm paulownia wood resonance */
export function playGuzhengPluck(ctx, freq, startOffset = 0, peakGain = 0.09, duration = 1.15) {
  const now = ctx.currentTime + startOffset;

  // 1. Crisp fingernail/pick transient
  playNoiseBurst(ctx, startOffset, 0.018, freq * 3.2, 4.5, peakGain * 0.45, 'bandpass', 0.35);

  // 2. Layered silk-steel string harmonics (fundamental + 2nd + 3rd + shimmering 4th)
  const harmonics = [
    { mult: 1.0, amp: 1.0, dur: duration, type: 'triangle' },
    { mult: 2.0, amp: 0.42, dur: duration * 0.68, type: 'sine' },
    { mult: 3.01, amp: 0.18, dur: duration * 0.42, type: 'sine' },
    { mult: 4.02, amp: 0.09, dur: duration * 0.24, type: 'sine' },
  ];

  // Subtle initial pitch bend characteristic of plucked Guzheng silk tension
  harmonics.forEach((h) => {
    const osc = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = h.type;
    osc.frequency.setValueAtTime(freq * h.mult * 1.012, now);
    osc.frequency.exponentialRampToValueAtTime(freq * h.mult, now + 0.035);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(Math.min(7200, freq * 8), now);
    lpf.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 2.2), now + h.dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain * h.amp, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + h.dur);

    osc.connect(lpf);
    lpf.connect(gain);
    connectOut(gain, 0.42);

    osc.start(now);
    osc.stop(now + h.dur + 0.04);
  });
}

/** Authentic Ceremonial Bronze Temple Gong — inharmonic metallic shimmer with blooming sustain */
export function playRealTempleGong(enabled = true, pitch = 130.81) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  // Felt mallet strike thump
  playNoiseBurst(ctx, 0, 0.08, 360, 1.2, 0.16, 'lowpass', 0.45);

  // Authentic bronze gong inharmonic partials (ratios create unmistakable shimmering bronze bloom)
  const partials = [
    { ratio: 1.0, amp: 0.14, dur: 2.3, attack: 0.015 },
    { ratio: 1.48, amp: 0.085, dur: 1.85, attack: 0.03 },
    { ratio: 2.03, amp: 0.06, dur: 1.5, attack: 0.045 },
    { ratio: 2.74, amp: 0.04, dur: 1.15, attack: 0.06 },
    { ratio: 3.62, amp: 0.025, dur: 0.85, attack: 0.08 },
    { ratio: 4.91, amp: 0.015, dur: 0.65, attack: 0.09 },
  ];

  const now = ctx.currentTime;
  partials.forEach((p) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch * p.ratio, now);
    // Subtle metallic pitch shimmer
    osc.frequency.exponentialRampToValueAtTime(pitch * p.ratio * 0.992, now + p.dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(p.amp, now + p.attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

    osc.connect(gain);
    connectOut(gain, 0.55);

    osc.start(now);
    osc.stop(now + p.dur + 0.05);
  });
}

/* ============================================================================
   REALISTIC PHYSICAL GAME SFX FOR ANCIENT CHINESE BOARD & TILE GAMES
   ============================================================================ */

/** 1. Wuziqi / Go Stone (五子棋) — Crisp obsidian/shell stone snap on hollow Kaya/rosewood board */
export function playWoodStoneClack(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  const v = 0.94 + Math.random() * 0.12; // Natural organic variation per stone!
  // Sharp stone-on-wood contact snap (12ms)
  playNoiseBurst(ctx, 0, 0.016, 2250 * v, 3.2, 0.36, 'bandpass', 0.18);
  // Crisp hard ceramic stone click overtone
  playResonantMode(ctx, 0, 2900 * v, 1750 * v, 0.022, 0.14, 'triangle', 0.15);
  // Hollow rosewood board resonance cavity thump
  playResonantMode(ctx, 0.001, 410 * v, 245 * v, 0.068, 0.24, 'sine', 0.22);
  playResonantMode(ctx, 0.002, 890 * v, 620 * v, 0.038, 0.09, 'triangle', 0.15);
}

/** 2. Mahjong Tile Select (麻將) — Glassy ivory/bone/bamboo tile tap */
export function playMahjongTileClick(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  const v = 0.95 + Math.random() * 0.1;
  // High glossy bone/ivory click transient
  playNoiseBurst(ctx, 0, 0.014, 3850 * v, 4.8, 0.34, 'bandpass', 0.2);
  // Dual ceramic/ivory ring modes (signature Mahjong clink!)
  playResonantMode(ctx, 0, 3450 * v, 3150 * v, 0.036, 0.14, 'sine', 0.25);
  playResonantMode(ctx, 0.002, 5120 * v, 4680 * v, 0.024, 0.075, 'sine', 0.2);
  playResonantMode(ctx, 0, 1280 * v, 960 * v, 0.032, 0.1, 'triangle', 0.14);
}

/** 2b. Mahjong Pair Matched (麻將配對) — Crisp double-tile clack + warm Guzheng harmonic */
export function playMahjongPairMatch(enabled = true, combo = 1) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  // Two bone tiles knocking crisply together ("CLACK-CLACK!")
  playMahjongTileClick(true);
  const v = 1.04 + Math.random() * 0.06;
  playNoiseBurst(ctx, 0.058, 0.016, 4100 * v, 4.6, 0.36, 'bandpass', 0.22);
  playResonantMode(ctx, 0.058, 3750 * v, 3400 * v, 0.042, 0.15, 'sine', 0.25);

  // Rising Chinese pentatonic Guzheng pluck that climbs with your streak!
  const scale = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
  const note = scale[Math.min(scale.length - 1, Math.max(0, combo - 1))];
  playGuzhengPluck(ctx, note, 0.07, 0.075, 0.72);
}

/** 3. Xiangqi Carved Wood Piece Slam (象棋) — Heavy tactile wooden disc slapped onto wood board */
export function playXiangqiSlam(enabled = true, isCapture = false) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  const v = 0.94 + Math.random() * 0.1;
  // Dry hardwood slap transient
  playNoiseBurst(ctx, 0, 0.026, 1380 * v, 1.9, isCapture ? 0.48 : 0.36, 'bandpass', 0.24);
  // Deep carved rosewood chest thud
  playResonantMode(ctx, 0, 235 * v, 128 * v, 0.095, isCapture ? 0.36 : 0.28, 'sine', 0.28);
  playResonantMode(ctx, 0.002, 560 * v, 340 * v, 0.055, 0.16, 'triangle', 0.22);

  if (isCapture) {
    // Secondary displaced piece clatter
    playNoiseBurst(ctx, 0.045, 0.022, 1820 * v, 2.5, 0.22, 'bandpass', 0.2);
  }
}

/** 4. Huarong Dao & Lo Shu Wood Block Slide (華容道 / 九宮格) — Soft wood glide + carved stop click */
export function playWoodSlide(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  const v = 0.95 + Math.random() * 0.1;
  // Soft dry wood-on-wood friction whisper (38ms)
  playNoiseBurst(ctx, 0, 0.044, 780 * v, 1.6, 0.14, 'bandpass', 0.15);
  // Tactile wooden knock as the block seats into its slot
  playNoiseBurst(ctx, 0.032, 0.018, 1650 * v, 2.8, 0.26, 'bandpass', 0.18);
  playResonantMode(ctx, 0.032, 340 * v, 210 * v, 0.052, 0.18, 'sine', 0.2);
}

/** 5. Bagua Jade Tablet Flip (八卦神印) — Smooth carved jade turn-over click */
export function playTabletFlip(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  const v = 0.95 + Math.random() * 0.1;
  playNoiseBurst(ctx, 0, 0.02, 2600 * v, 3.6, 0.22, 'bandpass', 0.24);
  playResonantMode(ctx, 0.005, 1960 * v, 2480 * v, 0.075, 0.08, 'sine', 0.35);
}

/* ============================================================================
   CORE DASHBOARD & DRAGON SFX (UPGRADED TO REAL ACOUSTIC GUZHENG & GONG!)
   ============================================================================ */

/** Tactile carved jade seal click for UI buttons & filters */
export function playSealClick(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const v = 0.96 + Math.random() * 0.08;
  playNoiseBurst(ctx, 0, 0.015, 2400 * v, 3.4, 0.22, 'bandpass', 0.15);
  playResonantMode(ctx, 0, 520 * v, 340 * v, 0.042, 0.12, 'sine', 0.18);
}

/** Warm plucked Guzheng two-note chime when opening badges or modals */
export function playChime(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  playGuzhengPluck(ctx, 587.33, 0, 0.072, 0.9); // D5
  playGuzhengPluck(ctx, 880.0, 0.07, 0.055, 1.0); // A5
}

/** Resonant Bronze Gong + Guzheng chord when equipping badges or Dragon Forms */
export function playEquipGong(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  playRealTempleGong(true, 146.83); // Deep D3 Temple Gong
  playGuzhengPluck(ctx, 440.0, 0.04, 0.065, 1.1);
  playGuzhengPluck(ctx, 587.33, 0.1, 0.06, 1.15);
}

/** Triumphant Authentic Guzheng Pentatonic Glissando + Bronze Temple Gong for Victories & Unlocks */
export function playUnlockFanfare(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  // Classic Chinese D-Major Pentatonic Guzheng sweep (D4 E4 F#4 A4 B4 D5 F#5 A5)
  const gliss = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 739.99, 880.0];
  gliss.forEach((freq, idx) => {
    playGuzhengPluck(ctx, freq, idx * 0.058, 0.068 + idx * 0.004, 1.25);
  });

  // Ceremonial Bronze Gong blooming right on the crescendo
  setTimeout(() => {
    playRealTempleGong(true, 146.83);
  }, 240);
}

/** Silky dragon glide & airy wind chime swoop when clicking UI elements */
let lastDragonSfxTs = 0;
export function playDragonWhoosh(enabled = true) {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastDragonSfxTs < 260) return;
  lastDragonSfxTs = nowMs;
  const ctx = ensureAudio();
  if (!ctx) return;

  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(340, now);
  filter.frequency.exponentialRampToValueAtTime(1180, now + 0.16);
  filter.frequency.exponentialRampToValueAtTime(420, now + 0.44);
  filter.Q.value = 2.4;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.065, now + 0.11);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

  src.connect(filter);
  filter.connect(gain);
  connectOut(gain, 0.35);
  src.start(now, 0, 0.48);

  playGuzhengPluck(ctx, 739.99, 0.03, 0.04, 0.55);
}

/** Grand Imperial Dragon Intro — deep ceremonial bronze gong + rushing celestial wind + Guzheng cascade */
export function playDragonIntroRoar(enabled = true) {
  if (!enabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;

  playRealTempleGong(true, 130.81);

  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(240, now);
  filter.frequency.exponentialRampToValueAtTime(920, now + 0.38);
  filter.frequency.exponentialRampToValueAtTime(260, now + 0.95);
  filter.Q.value = 2.0;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.085, now + 0.2);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.98);

  src.connect(filter);
  filter.connect(gain);
  connectOut(gain, 0.45);
  src.start(now, 0, 1.0);

  const notes = [440.0, 587.33, 739.99, 880.0];
  notes.forEach((f, idx) => {
    playGuzhengPluck(ctx, f, 0.1 + idx * 0.065, 0.052, 0.9);
  });
}

/* Legacy arena exports retained cleanly for compatibility */
export function playArenaShoot(enabled = true) {
  playWoodStoneClack(enabled);
}
export function playArenaHit(enabled = true) {
  playXiangqiSlam(enabled, false);
}
export function playArenaPickup(enabled = true) {
  playMahjongTileClick(enabled);
}
export function playArenaDash(enabled = true) {
  playDragonWhoosh(enabled);
}
export function playArenaUltimate(enabled = true) {
  playDragonIntroRoar(enabled);
}
export function playArenaDamage(enabled = true) {
  playXiangqiSlam(enabled, true);
}
export function playArenaLevelUp(enabled = true) {
  playUnlockFanfare(enabled);
}
