import React, { useEffect, useRef } from 'react';
import { playDragonWhoosh, playDragonIntroRoar } from '../utils/imperialAudio';

const SEG_COUNT = 22;
const WHISKER_NODES = 8;
const MAX_PARTICLES = 44;

const RIG_SOURCES = {
  head: '/assets/dragon-rig/dragon-head-clean.png?v=2',
  body: '/assets/dragon-rig/dragon-body-clean.png?v=2',
  claw: '/assets/dragon-rig/dragon-claw-clean.png?v=2',
  tail: '/assets/dragon-rig/dragon-tail-clean.png?v=2',
};

export const DRAGON_SKINS = {
  gold: {
    id: 'gold',
    name: 'Imperial Gold',
    subtitle: 'Jin Loong • Sovereign of Sun & Flame',
    ringColor: '#ffd86b',
    whiskerColor: 'rgba(255, 224, 134, 0.88)',
    emberMid: 'rgba(255, 226, 112, 0.88)',
    fireMid: 'rgba(255, 130, 42, 0.82)',
    auraInner: 'rgba(255, 224, 110, 0.34)',
    auraMid: 'rgba(255, 132, 36, 0.14)',
    swatch: 'linear-gradient(135deg, #fff1b3 0%, #f3b83f 55%, #c93818 100%)',
  },
  jade: {
    id: 'jade',
    name: 'Celestial Jade',
    subtitle: 'Cui Long • Guardian of Immortal Springs',
    ringColor: '#5eead4',
    whiskerColor: 'rgba(153, 246, 228, 0.9)',
    emberMid: 'rgba(94, 234, 212, 0.88)',
    fireMid: 'rgba(16, 185, 129, 0.82)',
    auraInner: 'rgba(94, 234, 212, 0.34)',
    auraMid: 'rgba(16, 185, 129, 0.14)',
    swatch: 'linear-gradient(135deg, #ccfbf1 0%, #2dd4bf 52%, #047857 100%)',
  },
  crimson: {
    id: 'crimson',
    name: 'Crimson Phoenix',
    subtitle: 'Chi Long • Lord of the Vermilion Sky',
    ringColor: '#ff6b57',
    whiskerColor: 'rgba(255, 186, 148, 0.9)',
    emberMid: 'rgba(255, 138, 76, 0.9)',
    fireMid: 'rgba(239, 44, 44, 0.86)',
    auraInner: 'rgba(255, 102, 66, 0.36)',
    auraMid: 'rgba(210, 24, 24, 0.16)',
    swatch: 'linear-gradient(135deg, #ffd4a3 0%, #ff5733 52%, #8b0c0c 100%)',
  },
  amethyst: {
    id: 'amethyst',
    name: 'Starlight Amethyst',
    subtitle: 'Zi Long • Astral Emperor of the Nine Heavens',
    ringColor: '#d8b4fe',
    whiskerColor: 'rgba(233, 213, 255, 0.9)',
    emberMid: 'rgba(216, 180, 254, 0.9)',
    fireMid: 'rgba(168, 85, 247, 0.84)',
    auraInner: 'rgba(192, 132, 252, 0.36)',
    auraMid: 'rgba(126, 34, 206, 0.16)',
    swatch: 'linear-gradient(135deg, #f3e8ff 0%, #c084fc 52%, #581c87 100%)',
  },
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function angleDiff(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** Pre-bake a tiny radial glow stamp ONCE per skin */
function makeGlowStamp(size, innerColor, midColor) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  const half = size * 0.5;
  const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.4, midColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, size, size);
  return c;
}

/** Pre-scale and tint a dragon sprite ONCE onto an offscreen canvas (0ms per frame!) */
function bakeTintedSprite(img, maxW, skinId) {
  const ratio = Math.min(1, maxW / img.width);
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const sctx = c.getContext('2d');
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = 'high';
  sctx.drawImage(img, 0, 0, w, h);

  if (skinId === 'gold') return c;

  const imgData = sctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 4) continue;
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (skinId === 'jade') {
      // Transform warm gold/crimson into luminous Celestial Jade + Aqua Spirit Flame!
      const isFlame = r > g * 1.38 && r > 110;
      if (isFlame) {
        d[i] = clamp(b * 0.5 + lum * 0.35, 0, 255);
        d[i + 1] = clamp(r * 1.08 + 24, 0, 255);
        d[i + 2] = clamp(r * 0.96 + 34, 0, 255);
      } else {
        d[i] = clamp(g * 0.52 + b * 0.35 + 12, 0, 255);
        d[i + 1] = clamp(r * 1.06 + 18, 0, 255);
        d[i + 2] = clamp(g * 0.92 + 24, 0, 255);
      }
    } else if (skinId === 'crimson') {
      // Blazing Vermilion Ruby Dragon with white-hot golden core!
      d[i] = clamp(r * 1.18 + 26, 0, 255);
      d[i + 1] = clamp(g * 0.62 + (lum > 205 ? 45 : 0), 0, 255);
      d[i + 2] = clamp(b * 0.52 + (lum > 220 ? 30 : 0), 0, 255);
    } else if (skinId === 'amethyst') {
      // Cosmic Royal Amethyst & Starlight Lavender-Gold Dragon!
      const isHighlight = lum > 200;
      d[i] = clamp(r * 0.92 + 28, 0, 255);
      d[i + 1] = clamp(b * 0.72 + g * 0.42 + (isHighlight ? 46 : 6), 0, 255);
      d[i + 2] = clamp(r * 1.12 + 38, 0, 255);
    }
  }

  sctx.putImageData(imgData, 0, 0);
  return c;
}

/**
 * Ultra-fast 60fps 3D-painted Chinese Imperial Dragon UI overlay with 4 switchable
 * Elemental Skins (Gold, Jade, Crimson, Amethyst), smooth S-curve flight arcs,
 * zero shadowBlur, and automatic rAF sleep when hidden.
 */
export default function ImperialDragonOverlay({
  mode = 'play', // 'play' | 'click' | 'off'
  skin = 'gold', // 'gold' | 'jade' | 'crimson' | 'amethyst'
  triggerEvent = null,
  soundEnabled = true,
  onDragonInteract,
}) {
  const canvasRef = useRef(null);
  const modeRef = useRef(mode);
  const skinRef = useRef(skin);
  const soundRef = useRef(soundEnabled);
  const interactCbRef = useRef(onDragonInteract);
  const stateRef = useRef(null);
  const wakeRef = useRef(null);
  const rebakeSkinRef = useRef(null);

  modeRef.current = mode;
  skinRef.current = skin;
  soundRef.current = soundEnabled;
  interactCbRef.current = onDragonInteract;

  // Rebuild offscreen tinted sprites & stamps instantly when Elemental Dragon Skin changes!
  useEffect(() => {
    rebakeSkinRef.current?.(skin);
  }, [skin]);

  // Imperative triggers (Grand Intro, Badge Showcase, Celebrate, Click)
  useEffect(() => {
    if (!triggerEvent || modeRef.current === 'off') return;
    const s = stateRef.current;
    if (!s) return;

    const w = s.w || window.innerWidth;
    const h = s.h || window.innerHeight;
    const tx = triggerEvent.x ?? w * 0.52;
    const ty = triggerEvent.y ?? h * 0.42;
    const skinMeta = DRAGON_SKINS[skinRef.current] || DRAGON_SKINS.gold;
    const accent = triggerEvent.color || skinMeta.ringColor;

    s.accentColor = accent;
    s.visibleAlphaTarget = 1;

    if (triggerEvent.type === 'intro') {
      s.choreo = 'intro';
      s.choreoTime = 0;
      s.choreoDuration = 3.1;
      s.targetX = tx;
      s.targetY = ty;
      s.roarTimer = 1.1;
      s.breathTimer = 0.95;

      if (s.alpha < 0.25 || s.choreo === 'offscreen') {
        s.resetSpineAt(-180, h * 0.76, -0.32);
      }
      s.spawnSealRing(tx, ty, accent, 1.35);
      s.spawnBurst(tx, ty, 14);
      playDragonIntroRoar(soundRef.current);
    } else if (triggerEvent.type === 'celebrate') {
      s.choreo = 'coil';
      s.choreoTime = 0;
      s.choreoDuration = 2.1;
      s.targetX = tx;
      s.targetY = ty;
      s.coilDir = Math.random() > 0.5 ? 1 : -1;
      s.coilRadius = 155;
      s.roarTimer = 0.85;
      s.breathTimer = 0.85;

      if (s.alpha < 0.25) {
        const edgeX = tx < w * 0.5 ? -150 : w + 150;
        s.resetSpineAt(
          edgeX,
          clamp(ty - 120, 80, h - 80),
          Math.atan2(ty - h * 0.3, tx - edgeX)
        );
      }
      s.spawnSealRing(tx, ty, accent, 1.3);
      s.spawnBurst(tx, ty, 16);
      playDragonIntroRoar(soundRef.current);
    } else {
      s.choreo = 'dive';
      s.choreoTime = 0;
      s.choreoDuration = modeRef.current === 'click' ? 1.85 : 1.4;
      s.targetX = tx;
      s.targetY = ty;
      s.coilDir = tx > w * 0.5 ? -1 : 1;
      s.coilRadius = 155;
      s.roarTimer = 0.42;
      s.breathTimer = 0.4;

      if (s.alpha < 0.25) {
        const fromLeft = tx >= w * 0.45;
        const startX = fromLeft ? -160 : w + 160;
        const startY = clamp(ty + (Math.random() - 0.5) * 220, 80, h - 80);
        s.resetSpineAt(startX, startY, Math.atan2(ty - startY, tx - startX));
      }
      s.spawnSealRing(tx, ty, accent, 0.95);
      s.spawnBurst(tx, ty, 10);
      playDragonWhoosh(soundRef.current);
    }

    wakeRef.current?.();
  }, [triggerEvent]);

  // Mode transitions
  useEffect(() => {
    const s = stateRef.current;
    if (!s) return;
    if (mode === 'off') {
      s.visibleAlphaTarget = 0;
    } else if (mode === 'play') {
      s.visibleAlphaTarget = 1;
      if (s.choreo === 'offscreen' || s.choreo === 'exit') {
        s.choreo = 'play';
        s.choreoTime = 0;
      }
      wakeRef.current?.();
    } else if (mode === 'click') {
      if (s.choreo === 'play') {
        s.choreo = 'exit';
        s.choreoTime = 0;
      }
    }
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rawImages = { head: null, body: null, claw: null, tail: null };
    const sprites = { head: null, body: null, claw: null, tail: null };
    const maxWidths = { head: 240, body: 110, claw: 130, tail: 200 };

    const stamps = {
      ember: null,
      flame: null,
      aura: null,
      whisker: DRAGON_SKINS.gold.whiskerColor,
      ring: DRAGON_SKINS.gold.ringColor,
    };

    const rebuildSkinAssets = (skinId) => {
      const meta = DRAGON_SKINS[skinId] || DRAGON_SKINS.gold;
      stamps.ember = makeGlowStamp(28, '#ffffff', meta.emberMid);
      stamps.flame = makeGlowStamp(36, '#ffffff', meta.fireMid);
      stamps.aura = makeGlowStamp(64, meta.auraInner, meta.auraMid);
      stamps.whisker = meta.whiskerColor;
      stamps.ring = meta.ringColor;

      Object.keys(rawImages).forEach((key) => {
        if (rawImages[key]) {
          sprites[key] = bakeTintedSprite(rawImages[key], maxWidths[key], skinId);
        }
      });
    };

    rebuildSkinAssets(skinRef.current);
    rebakeSkinRef.current = rebuildSkinAssets;

    Object.entries(RIG_SOURCES).forEach(([key, src]) => {
      const img = new Image();
      img.onload = () => {
        rawImages[key] = img;
        sprites[key] = bakeTintedSprite(img, maxWidths[key], skinRef.current);
      };
      img.src = src;
    });

    let rafId = 0;
    let running = false;
    let lastTs = performance.now();

    const state = {
      w: window.innerWidth,
      h: window.innerHeight,
      time: 0,
      alpha: 0,
      visibleAlphaTarget: modeRef.current === 'off' ? 0 : 1,
      accentColor: DRAGON_SKINS[skinRef.current]?.ringColor || '#ffd86b',
      scale: window.innerWidth < 640 ? 0.66 : 0.94,

      choreo: modeRef.current === 'off' ? 'offscreen' : 'intro',
      choreoTime: 0,
      choreoDuration: 3.1,
      targetX: window.innerWidth * 0.52,
      targetY: window.innerHeight * 0.42,
      coilDir: 1,
      coilRadius: 155,
      roarTimer: 1.0,
      breathTimer: 0.9,

      mouseX: window.innerWidth * 0.55,
      mouseY: window.innerHeight * 0.45,
      mouseMovedAt: 0,
      hasMouse: false,

      headX: -180,
      headY: window.innerHeight * 0.72,
      vx: 420,
      vy: -130,
      angle: -0.3,
      headFlipY: 1,
      segLen: 18,
      segs: [],
      whiskerL: [],
      whiskerR: [],

      particles: [],
      rings: [],

      resetSpineAt(x, y, ang) {
        this.headX = x;
        this.headY = y;
        this.angle = ang;
        this.headFlipY = Math.cos(ang) >= 0 ? 1 : -1;
        this.vx = Math.cos(ang) * 440;
        this.vy = Math.sin(ang) * 440;
        for (let i = 0; i < SEG_COUNT; i++) {
          this.segs[i] = {
            x: x - Math.cos(ang) * i * this.segLen,
            y: y - Math.sin(ang) * i * this.segLen,
            angle: ang,
          };
        }
        for (let i = 0; i < WHISKER_NODES; i++) {
          this.whiskerL[i] = { x: x - i * 7, y: y - i * 2 };
          this.whiskerR[i] = { x: x - i * 7, y: y + i * 2 };
        }
      },

      spawnSealRing(x, y, color, scale = 1) {
        if (this.rings.length > 6) this.rings.shift();
        this.rings.push({
          x,
          y,
          r: 12 * scale,
          maxR: 96 * scale,
          life: 0.68,
          maxLife: 0.68,
          color: color || stamps.ring,
        });
      },

      spawnBurst(x, y, count = 12) {
        for (let i = 0; i < count; i++) {
          if (this.particles.length >= MAX_PARTICLES) this.particles.shift();
          const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
          const spd = 80 + Math.random() * 190;
          this.particles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 20,
            size: 10 + Math.random() * 12,
            life: 0.4 + Math.random() * 0.42,
            maxLife: 0.82,
            kind: Math.random() < 0.35 ? 'flame' : 'ember',
          });
        }
      },

      spawnTrail(x, y, vx, vy, size, kind = 'ember') {
        if (this.particles.length >= MAX_PARTICLES) return;
        this.particles.push({
          x,
          y,
          vx,
          vy,
          size,
          life: 0.38 + Math.random() * 0.36,
          maxLife: 0.74,
          kind,
        });
      },
    };

    state.resetSpineAt(-180, state.h * 0.76, -0.35);
    stateRef.current = state;

    const resize = () => {
      state.w = window.innerWidth;
      state.h = window.innerHeight;
      state.scale = state.w < 640 ? 0.66 : state.w < 1100 ? 0.84 : 0.94;
      state.segLen = 18.5 * state.scale;
      canvas.width = state.w;
      canvas.height = state.h;
    };
    resize();
    window.addEventListener('resize', resize);

    const wake = () => {
      if (running) return;
      running = true;
      lastTs = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const onPointerMove = (e) => {
      state.mouseX = e.clientX;
      state.mouseY = e.clientY;
      state.mouseMovedAt = state.time;
      state.hasMouse = true;
    };

    const onGlobalClick = (e) => {
      if (modeRef.current === 'off') return;
      if (e.target?.closest?.('[data-dragon-control="true"]')) return;

      const interactive = e.target?.closest?.(
        'button, a, [role="button"], .badge-tile, .imperial-card, .imperial-library-card, input'
      );
      if (!interactive) return;

      const tx = e.clientX || state.w * 0.5;
      const ty = e.clientY || state.h * 0.45;
      if (state.choreo === 'intro' && state.choreoTime < 1.1) return;

      state.accentColor = stamps.ring;
      state.visibleAlphaTarget = 1;
      state.choreo = 'dive';
      state.choreoTime = 0;
      state.choreoDuration = modeRef.current === 'click' ? 1.85 : 1.4;
      state.targetX = tx;
      state.targetY = ty;
      state.coilDir = tx > state.w * 0.5 ? -1 : 1;
      state.coilRadius = 155;
      state.roarTimer = 0.38;
      state.breathTimer = 0.38;

      if (state.alpha < 0.2) {
        const fromLeft = tx >= state.w * 0.45;
        const sx = fromLeft ? -160 : state.w + 160;
        const sy = clamp(ty + (Math.random() - 0.5) * 200, 80, state.h - 80);
        state.resetSpineAt(sx, sy, Math.atan2(ty - sy, tx - sx));
      }

      state.spawnSealRing(tx, ty, stamps.ring, 0.92);
      state.spawnBurst(tx, ty, 10);
      playDragonWhoosh(soundRef.current);
      interactCbRef.current?.();
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onGlobalClick, true);

    /* ================= FAST PHYSICS & CHOREOGRAPHY ================= */
    const update = (dt) => {
      state.time += dt;
      state.choreoTime += dt;
      if (state.roarTimer > 0) state.roarTimer = Math.max(0, state.roarTimer - dt);
      if (state.breathTimer > 0) state.breathTimer = Math.max(0, state.breathTimer - dt);

      const fadeSpeed = state.visibleAlphaTarget > state.alpha ? 3.5 : 2.2;
      state.alpha = lerp(state.alpha, state.visibleAlphaTarget, Math.min(1, dt * fadeSpeed));

      const { w, h } = state;
      let goalX = w * 0.5;
      let goalY = h * 0.42;
      let desiredSpeed = 350;
      let turnRate = 3.2;

      if (state.choreo === 'intro') {
        const p = clamp(state.choreoTime / state.choreoDuration, 0, 1);
        const theta = p * Math.PI * 1.9;
        goalX = w * 0.5 + Math.cos(theta - Math.PI * 0.88) * (w * 0.42);
        goalY = h * 0.44 + Math.sin(theta * 2 - Math.PI * 0.25) * (h * 0.28);
        desiredSpeed = 520;
        turnRate = 3.6;
        if (p >= 1) {
          state.choreo = modeRef.current === 'play' ? 'play' : 'exit';
          state.choreoTime = 0;
        }
      } else if (state.choreo === 'dive' || state.choreo === 'coil') {
        const p = clamp(state.choreoTime / state.choreoDuration, 0, 1);
        const distToTarget = Math.hypot(state.targetX - state.headX, state.targetY - state.headY);

        if (p < 0.48 && distToTarget > 125) {
          goalX = state.targetX;
          goalY = state.targetY;
          desiredSpeed = 620;
          turnRate = 4.4;
        } else {
          const orbitAng = state.choreoTime * 2.6 * state.coilDir;
          const r = 165 + Math.sin(p * Math.PI) * 35;
          goalX = state.targetX + Math.cos(orbitAng) * r;
          goalY = state.targetY + Math.sin(orbitAng) * r * 0.78;
          desiredSpeed = 480;
          turnRate = 4.0;
        }

        if (p >= 1) {
          state.choreo = modeRef.current === 'play' ? 'play' : 'exit';
          state.choreoTime = 0;
        }
      } else if (state.choreo === 'exit') {
        goalX = w + 420;
        goalY = -180;
        desiredSpeed = 560;
        turnRate = 3.4;
        if (state.headX > w + 240 || state.headY < -140 || state.choreoTime > 2.4) {
          state.visibleAlphaTarget = 0;
          if (state.alpha < 0.03) state.choreo = 'offscreen';
        }
      } else if (state.choreo === 'play') {
        const mouseActive = state.hasMouse && state.time - state.mouseMovedAt < 4.5;
        if (mouseActive) {
          const orbitAng = state.time * 0.85;
          const orbitDistX = 240 + Math.sin(state.time * 1.1) * 55;
          const orbitDistY = 165 + Math.cos(state.time * 0.9) * 40;
          goalX = clamp(state.mouseX + Math.cos(orbitAng) * orbitDistX, 80, w - 80);
          goalY = clamp(state.mouseY + Math.sin(orbitAng) * orbitDistY, 80, h - 80);
          const d = Math.hypot(goalX - state.headX, goalY - state.headY);
          desiredSpeed = clamp(280 + d * 0.95, 280, 480);
          turnRate = 3.1;
        } else {
          const t = state.time * 0.34;
          goalX = w * 0.52 + Math.sin(t) * (w * 0.4);
          goalY = h * 0.44 + Math.sin(t * 2) * (h * 0.28);
          desiredSpeed = 320;
          turnRate = 2.6;
        }
      }

      const desiredAngle = Math.atan2(goalY - state.headY, goalX - state.headX);
      const weave = Math.sin(state.time * 5.6) * 0.19;
      const diff = angleDiff(state.angle, desiredAngle + weave);
      state.angle += clamp(diff, -turnRate * dt, turnRate * dt);

      const targetFlip = Math.cos(state.angle) >= -0.05 ? 1 : -1;
      state.headFlipY = lerp(state.headFlipY, targetFlip, Math.min(1, dt * 10));

      const curSpeed = lerp(Math.hypot(state.vx, state.vy), desiredSpeed, Math.min(1, dt * 4.2));
      state.vx = Math.cos(state.angle) * curSpeed;
      state.vy = Math.sin(state.angle) * curSpeed;
      state.headX += state.vx * dt;
      state.headY += state.vy * dt;

      // 22-node IK spine
      state.segs[0].x = state.headX;
      state.segs[0].y = state.headY;
      state.segs[0].angle = state.angle;

      for (let i = 1; i < SEG_COUNT; i++) {
        const prev = state.segs[i - 1];
        const seg = state.segs[i];
        const dx = prev.x - seg.x;
        const dy = prev.y - seg.y;
        const ang = Math.atan2(dy, dx);
        const sway =
          Math.sin(state.time * 6.8 - i * 0.58) * (0.35 + (i / SEG_COUNT) * 1.1) * state.scale;
        seg.x = prev.x - Math.cos(ang) * state.segLen - Math.sin(ang) * sway;
        seg.y = prev.y - Math.sin(ang) * state.segLen + Math.cos(ang) * sway;
        seg.angle = ang;
      }

      // 8-node flowing silk whiskers
      const cosA = Math.cos(state.angle);
      const sinA = Math.sin(state.angle);
      const snoutX = state.headX + cosA * 50 * state.scale;
      const snoutY = state.headY + sinA * 50 * state.scale;
      const perpX = -sinA;
      const perpY = cosA;

      const updateWhisker = (nodes, side) => {
        nodes[0].x = snoutX + perpX * side * 9 * state.scale;
        nodes[0].y = snoutY + perpY * side * 9 * state.scale;
        const segDist = 8.5 * state.scale;
        for (let i = 1; i < WHISKER_NODES; i++) {
          const p = nodes[i - 1];
          const n = nodes[i];
          const flutter = Math.sin(state.time * 10 + i * 0.9 + side) * 1.8;
          const dx = p.x - n.x;
          const dy = p.y - n.y;
          const dist = Math.hypot(dx, dy) || 1;
          n.x = p.x - (dx / dist) * segDist + perpX * (side * 0.65 + flutter * 0.4);
          n.y = p.y - (dy / dist) * segDist + perpY * (side * 0.65 + flutter * 0.4);
        }
      };
      updateWhisker(state.whiskerL, -1);
      updateWhisker(state.whiskerR, 1);

      if (state.alpha > 0.15) {
        if (Math.random() < 0.35) {
          const s = state.segs[Math.floor(Math.random() * SEG_COUNT)];
          state.spawnTrail(
            s.x + (Math.random() - 0.5) * 20,
            s.y + (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 26,
            -14 - Math.random() * 24,
            10 + Math.random() * 10,
            Math.random() < 0.3 ? 'flame' : 'ember'
          );
        }

        if (state.breathTimer > 0 && Math.random() < 0.75) {
          const fireAng = state.angle + (Math.random() - 0.5) * 0.34;
          const fireSpd = 220 + Math.random() * 180;
          state.spawnTrail(
            snoutX + cosA * 12,
            snoutY + sinA * 12,
            Math.cos(fireAng) * fireSpd + state.vx * 0.2,
            Math.sin(fireAng) * fireSpd + state.vy * 0.2,
            20 + Math.random() * 16,
            'flame'
          );
        }
      }

      for (let i = state.rings.length - 1; i >= 0; i--) {
        const ring = state.rings[i];
        ring.life -= dt;
        const p = 1 - ring.life / ring.maxLife;
        ring.r = lerp(14, ring.maxR, 1 - Math.pow(1 - p, 3));
        if (ring.life <= 0) state.rings.splice(i, 1);
      }

      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.95;
        pt.vy *= 0.95;
        if (pt.kind === 'flame') pt.size += dt * 16;
        pt.life -= dt;
        if (pt.life <= 0) state.particles.splice(i, 1);
      }
    };

    /* ================= ZERO-SHADOWBLUR ULTRA-FAST RENDERER ================= */
    const drawPaintedClaw = (seg, side, phase, sizeScale) => {
      if (!sprites.claw) return;
      const stride = Math.sin(state.time * 5.8 + phase) * 0.26;
      const w = 86 * state.scale * sizeScale;
      const h = (w * sprites.claw.height) / sprites.claw.width;

      ctx.save();
      ctx.translate(seg.x, seg.y);
      ctx.rotate(seg.angle);
      ctx.scale(1, side);
      ctx.rotate(0.18 + stride);
      ctx.drawImage(sprites.claw, -w * 0.46, 2 * state.scale, w, h);
      ctx.restore();
    };

    const drawWhiskers = () => {
      ctx.strokeStyle = stamps.whisker;
      ctx.lineWidth = 2 * state.scale;
      ctx.lineCap = 'round';
      for (const nodes of [state.whiskerL, state.whiskerR]) {
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let i = 1; i < nodes.length - 1; i++) {
          ctx.quadraticCurveTo(
            nodes[i].x,
            nodes[i].y,
            (nodes[i].x + nodes[i + 1].x) * 0.5,
            (nodes[i].y + nodes[i + 1].y) * 0.5
          );
        }
        ctx.stroke();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, state.w, state.h);

      // 1. Click Seal Rings
      for (const ring of state.rings) {
        const p = clamp(ring.life / ring.maxLife, 0, 1);
        ctx.save();
        ctx.globalAlpha = p * 0.82;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 2.4 * p + 0.8;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = p * 0.45;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 2. 3D Painted Imperial Dragon
      if (state.alpha > 0.015 && sprites.head && sprites.body && sprites.tail) {
        ctx.save();
        ctx.globalAlpha = state.alpha;

        // 2a. Radiant additive halo lighting up the UI under the dragon
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < SEG_COUNT; i += 4) {
          const s = state.segs[i];
          const size = (1 - (i / SEG_COUNT) * 0.42) * 140 * state.scale;
          ctx.drawImage(stamps.aura, s.x - size * 0.5, s.y - size * 0.5, size, size);
        }
        ctx.restore();

        // 2b. Blazing Flame Tail Plume
        const tailSeg = state.segs[SEG_COUNT - 1];
        const tailW = 158 * state.scale;
        const tailH = (tailW * sprites.tail.height) / sprites.tail.width;
        ctx.save();
        ctx.translate(tailSeg.x, tailSeg.y);
        ctx.rotate(tailSeg.angle);
        ctx.drawImage(sprites.tail, -tailW * 0.88, -tailH * 0.5, tailW, tailH);
        ctx.restore();

        // 2c. 4 Painted 5-Toed Imperial Claws
        drawPaintedClaw(state.segs[4], 1, 0, 1.04);
        drawPaintedClaw(state.segs[5], -1, Math.PI, 0.94);
        drawPaintedClaw(state.segs[13], 1, Math.PI * 0.55, 0.86);
        drawPaintedClaw(state.segs[14], -1, Math.PI * 1.55, 0.8);

        // 2d. Tightly Shingled 22-Node 3D Painted Scaled Torso
        for (let i = SEG_COUNT - 1; i >= 1; i--) {
          const seg = state.segs[i];
          const t = i / (SEG_COUNT - 1);
          const taper =
            t < 0.14
              ? 0.94 + (t / 0.14) * 0.1
              : Math.pow(1 - (t - 0.14) / 0.86, 0.72) * 1.04;
          const bodyH = Math.max(15 * state.scale, 55 * state.scale * taper);
          const bodyW = Math.max(36 * state.scale, 76 * state.scale * (0.66 + taper * 0.44));

          ctx.save();
          ctx.translate(seg.x, seg.y);
          ctx.rotate(seg.angle);
          ctx.drawImage(sprites.body, -bodyW * 0.5, -bodyH * 0.5, bodyW, bodyH);
          ctx.restore();
        }

        // 2e. Silky Whiskers & 3D Painted Imperial Dragon Head
        drawWhiskers();

        const headSeg = state.segs[0];
        const roarPulse = state.roarTimer > 0 ? 1 + Math.sin(state.time * 16) * 0.03 : 1;
        const headW = 176 * state.scale * roarPulse;
        const headH = (headW * sprites.head.height) / sprites.head.width;

        ctx.save();
        ctx.translate(headSeg.x, headSeg.y);
        ctx.rotate(headSeg.angle);
        const flipY =
          Math.abs(state.headFlipY) < 0.18
            ? state.headFlipY >= 0
              ? 0.18
              : -0.18
            : state.headFlipY;
        ctx.scale(1, flipY);
        ctx.drawImage(sprites.head, -headW * 0.54, -headH * 0.52, headW, headH);
        ctx.restore();

        ctx.restore();
      }

      // 3. Fast Pre-Baked Glowing Ember & Flame Stamps
      if (state.particles.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const pt of state.particles) {
          const a = clamp(pt.life / pt.maxLife, 0, 1);
          ctx.globalAlpha = pt.kind === 'flame' ? a * 0.68 : a * 0.88;
          const stamp = pt.kind === 'flame' ? stamps.flame : stamps.ember;
          const half = pt.size * 0.5;
          ctx.drawImage(stamp, pt.x - half, pt.y - half, pt.size, pt.size);
        }
        ctx.restore();
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      update(dt);
      render();

      const isIdleHidden =
        state.visibleAlphaTarget === 0 &&
        state.alpha < 0.015 &&
        state.particles.length === 0 &&
        state.rings.length === 0;

      if (isIdleHidden) {
        ctx.clearRect(0, 0, state.w, state.h);
        running = false;
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    if (modeRef.current !== 'off') {
      wake();
    }

    return () => {
      cancelAnimationFrame(rafId);
      running = false;
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onGlobalClick, true);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[70] pointer-events-none select-none"
    />
  );
}
