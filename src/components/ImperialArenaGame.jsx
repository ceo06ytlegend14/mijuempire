import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import {
  Sword,
  Play,
  Pause,
  Lightning,
  Heart,
  Crown,
  Sparkle,
  Trophy,
  Flame,
  ShieldCheck,
  ArrowClockwise,
  Check,
  SpeakerHigh,
  SpeakerSlash,
  Gift,
  Star,
} from './PhosphorIcons';
import { ALL_BADGES } from '../data/badgesData';
import BadgeArtwork, { PREMIUM_BADGE_ART, getRarityFx } from './BadgeArtwork';
import {
  playArenaShoot,
  playArenaHit,
  playArenaOrb,
  playArenaDash,
  playArenaDamage,
  playArenaBossAlert,
  playArenaUltimate,
  playUnlockFanfare,
  playChime,
  playSealClick,
} from '../utils/imperialAudio';

const ARENA_W = 1040;
const ARENA_H = 600;

const DIFFICULTIES = [
  {
    id: 'normal',
    label: 'Recruit',
    sub: 'Balanced',
    enemyHpMult: 1.0,
    enemySpdMult: 1.0,
    spawnMult: 1.0,
    rewardMult: 1.0,
    accent: '#4ade80',
  },
  {
    id: 'hard',
    label: 'Vanguard',
    sub: '1.5x Rewards',
    enemyHpMult: 1.32,
    enemySpdMult: 1.15,
    spawnMult: 0.84,
    rewardMult: 1.5,
    accent: '#fbbf24',
  },
  {
    id: 'emperor',
    label: 'Emperor',
    sub: '2.25x Rewards',
    enemyHpMult: 1.7,
    enemySpdMult: 1.28,
    spawnMult: 0.7,
    rewardMult: 2.25,
    accent: '#f87171',
  },
];

/** Maps each badge rarity into a unique playable combat archetype */
function getChampionProfile(badge) {
  const rarity = badge?.rarity || 'Rare';
  switch (rarity) {
    case 'Mythic':
      return {
        archetype: 'Dragonflame Sovereign',
        weaponName: 'Triple Dragonflame Volley',
        hp: 135,
        speed: 278,
        damage: 34,
        fireRate: 0.34,
        projectiles: 3,
        pierce: 2,
        homing: 0.04,
        critChance: 0.24,
        dashCd: 2.25,
        xpMult: 1.05,
        scoreMult: 1.15,
      };
    case 'Legendary':
      return {
        archetype: 'Celestial Guardian',
        weaponName: 'Homing Solar Twin Orbs',
        hp: 128,
        speed: 270,
        damage: 32,
        fireRate: 0.35,
        projectiles: 2,
        pierce: 1,
        homing: 0.14,
        critChance: 0.2,
        dashCd: 2.35,
        xpMult: 1.1,
        scoreMult: 1.12,
      };
    case 'Epic':
      return {
        archetype: 'Amethyst Blade Master',
        weaponName: 'Piercing Spirit Blades',
        hp: 118,
        speed: 294,
        damage: 30,
        fireRate: 0.3,
        projectiles: 2,
        pierce: 3,
        homing: 0.02,
        critChance: 0.18,
        dashCd: 1.85,
        xpMult: 1.12,
        scoreMult: 1.1,
      };
    case 'Rare':
      return {
        archetype: 'Storm Tactician',
        weaponName: 'Sapphire Spread Bolts',
        hp: 112,
        speed: 284,
        damage: 27,
        fireRate: 0.31,
        projectiles: 3,
        pierce: 1,
        homing: 0.03,
        critChance: 0.16,
        dashCd: 2.15,
        xpMult: 1.18,
        scoreMult: 1.12,
      };
    case 'Uncommon':
      return {
        archetype: 'Jade Wind Vanguard',
        weaponName: 'Rapid Jade Qi Needles',
        hp: 108,
        speed: 304,
        damage: 24,
        fireRate: 0.22,
        projectiles: 2,
        pierce: 1,
        homing: 0.03,
        critChance: 0.14,
        dashCd: 1.95,
        xpMult: 1.28,
        scoreMult: 1.18,
      };
    default:
      return {
        archetype: 'Iron Discipline Hero',
        weaponName: 'Swift Bronze Volley',
        hp: 112,
        speed: 314,
        damage: 24,
        fireRate: 0.24,
        projectiles: 2,
        pierce: 1,
        homing: 0.02,
        critChance: 0.15,
        dashCd: 1.8,
        xpMult: 1.35,
        scoreMult: 1.35,
      };
  }
}

/** 9 Stackable Mid-Run Relic Upgrades — each powered by a real 3D Badge! */
const RELIC_UPGRADES = [
  {
    id: 'orbit-blades',
    badgeId: 'spc-dragon-rider',
    title: 'Orbiting Dragon Blades',
    shortTag: '+2 Orbiting Blades',
    desc: 'Summons blazing golden dragon blades circling your emblem, shredding nearby foes.',
    apply: (s) => {
      s.orbitBlades = Math.min(8, s.orbitBlades + 2);
    },
  },
  {
    id: 'chain-lightning',
    badgeId: 'evt-gaming',
    title: 'Imperial Chain Lightning',
    shortTag: '4-Target Arc Zap',
    desc: 'Unleashes sapphire lightning arcs every 2s that leap across enemy formations.',
    apply: (s) => {
      s.lightningLevel += 1;
    },
  },
  {
    id: 'phoenix-trail',
    badgeId: 'leg-phoenix',
    title: 'Phoenix Flame Trail',
    shortTag: 'Burning Dash & Trail',
    desc: 'Leaves searing crimson-gold fire pools in your wake that incinerate pursuers.',
    apply: (s) => {
      s.phoenixLevel += 1;
    },
  },
  {
    id: 'multi-volley',
    badgeId: 'ach-strategist',
    title: 'Grand Strategist Volley',
    shortTag: '+1 Shot & +16% Speed',
    desc: 'Fires an extra Qi projectile per volley and accelerates attack tempo.',
    apply: (s) => {
      s.projectiles = Math.min(8, s.projectiles + 1);
      s.fireRate = Math.max(0.12, s.fireRate * 0.84);
    },
  },
  {
    id: 'aegis-shield',
    badgeId: 'rare-empire-guardian',
    title: 'Golden Aegis Barrier',
    shortTag: 'Auto-Regen Shield',
    desc: 'Generates a divine shield ring that blocks hits, destroys bullets, and blasts foes back.',
    apply: (s) => {
      s.aegisMax = Math.min(3, s.aegisMax + 1);
      s.aegisCharges = s.aegisMax;
      s.aegisTimer = 0;
    },
  },
  {
    id: 'yin-yang-vitality',
    badgeId: 'spc-balance-master',
    title: 'Yin-Yang Harmony',
    shortTag: '+35 HP, Heal & Magnet',
    desc: 'Boosts Max HP by +35, restores 45% health immediately, and expands XP Magnet.',
    apply: (s) => {
      s.maxHp += 35;
      s.hp = Math.min(s.maxHp, s.hp + Math.round(s.maxHp * 0.45));
      s.magnetRadius += 75;
    },
  },
  {
    id: 'chrono-nova',
    badgeId: 'leg-timeless',
    title: 'Timeless Chrono Nova',
    shortTag: 'AoE Freeze Pulse',
    desc: 'Emits a golden hourglass shockwave every 4s that chills enemies by 55% and damages them.',
    apply: (s) => {
      s.chronoLevel += 1;
    },
  },
  {
    id: 'sovereign-wrath',
    badgeId: 'rare-ultimate-emperor',
    title: 'Sovereign Wrath',
    shortTag: '+35% DMG & +16% Crit',
    desc: 'Empowers every strike with imperial crit fury and charges Dragon Ultimate faster.',
    apply: (s) => {
      s.damage = Math.round(s.damage * 1.35);
      s.critChance = Math.min(0.85, s.critChance + 0.16);
      s.furyMult += 0.3;
    },
  },
  {
    id: 'astral-laser',
    badgeId: 'evt-metaverse',
    title: 'Metaverse Astral Beam',
    shortTag: 'Rotating Holo-Laser',
    desc: 'Projects a sweeping amethyst-cyan energy beam slicing cleanly through swarms.',
    apply: (s) => {
      s.laserLevel += 1;
    },
  },
];

export default function ImperialArenaGame({
  equippedBadge,
  onSelectEquipBadge,
  onCompleteRun,
  onLiveMilestoneCheck,
  arenaStats = {},
  liveAchievements = [],
  claimedQuests = [],
  onClaimQuest,
  onNavigateAchievements,
  soundEnabled = true,
  onToggleSound,
  badgeProgress = {},
}) {
  const [selectedBadgeId, setSelectedBadgeId] = useState(
    equippedBadge?.id || 'leg-dragon'
  );
  const [difficultyId, setDifficultyId] = useState('normal');
  const [pickerFilter, setPickerFilter] = useState('Featured');
  const [phase, setPhase] = useState('lobby'); // 'lobby' | 'playing' | 'paused' | 'levelup' | 'gameover'
  const [draftChoices, setDraftChoices] = useState([]);
  const [runSummary, setRunSummary] = useState(null);
  const [liveAchieveToast, setLiveAchieveToast] = useState(null);
  const [hud, setHud] = useState({
    hp: 135,
    maxHp: 135,
    xp: 0,
    xpNext: 55,
    level: 1,
    wave: 1,
    score: 0,
    slain: 0,
    shrinesFound: 0,
    activeFinds: 0,
    combo: 0,
    maxCombo: 0,
    fury: 25,
    hasteLeft: 0,
    dashReady: 1,
    aegis: 0,
    boss: null,
    banner: '',
    relicIds: [],
  });

  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const phaseRef = useRef(phase);
  const soundRef = useRef(soundEnabled);
  const arenaStatsRef = useRef(arenaStats);
  const liveAchRef = useRef(liveAchievements);
  const announcedAchRef = useRef(new Set());
  const badgeImgCacheRef = useRef({});
  const keysRef = useRef({});
  const pointerRef = useRef({ active: false, x: ARENA_W / 2, y: ARENA_H / 2 });

  phaseRef.current = phase;
  soundRef.current = soundEnabled;
  arenaStatsRef.current = arenaStats;
  liveAchRef.current = liveAchievements;

  // Initialize already-completed achievements so we only toast NEW unlocks mid-battle
  useEffect(() => {
    liveAchievements.forEach((a) => {
      if (a.isComplete) announcedAchRef.current.add(a.id);
    });
  }, [liveAchievements]);

  const selectedBadge = useMemo(
    () => ALL_BADGES.find((b) => b.id === selectedBadgeId) || equippedBadge || ALL_BADGES[0],
    [selectedBadgeId, equippedBadge]
  );

  const activeDifficulty = useMemo(
    () => DIFFICULTIES.find((d) => d.id === difficultyId) || DIFFICULTIES[0],
    [difficultyId]
  );

  const champProfile = useMemo(() => getChampionProfile(selectedBadge), [selectedBadge]);
  const selectedFx = useMemo(() => getRarityFx(selectedBadge.rarity), [selectedBadge]);

  const pickerBadges = useMemo(() => {
    if (pickerFilter === 'Featured') {
      const featuredIds = [
        equippedBadge?.id,
        'leg-dragon',
        'rare-ultimate-emperor',
        'leg-phoenix',
        'rare-empire-guardian',
        'leg-celestial',
        'evt-metaverse',
        'evt-gaming',
        'spc-balance-master',
        'exc-ambassador',
        'exc-elite-club',
        'gen-5',
      ].filter(Boolean);
      return [...new Set(featuredIds)]
        .map((id) => ALL_BADGES.find((b) => b.id === id))
        .filter(Boolean);
    }
    if (pickerFilter === 'All') return ALL_BADGES;
    return ALL_BADGES.filter((b) => b.rarity === pickerFilter);
  }, [pickerFilter, equippedBadge]);

  const preloadBadgeImage = useCallback((badgeId) => {
    const src = PREMIUM_BADGE_ART[badgeId];
    if (!src) return null;
    if (badgeImgCacheRef.current[badgeId]) return badgeImgCacheRef.current[badgeId];
    const img = new Image();
    img.src = src;
    badgeImgCacheRef.current[badgeId] = img;
    return img;
  }, []);

  useEffect(() => {
    preloadBadgeImage(selectedBadge.id);
    RELIC_UPGRADES.forEach((u) => preloadBadgeImage(u.badgeId));
  }, [selectedBadge.id, preloadBadgeImage]);

  // Check if current live run progress just unlocked any achievement in real time!
  const checkLiveAchievementUnlocks = useCallback((g) => {
    const base = arenaStatsRef.current || {};
    const projected = {
      totalSlain: (base.totalSlain || 0) + g.slain,
      bossesSlain: (base.bossesSlain || 0) + g.bossesSlain,
      bestWave: Math.max(base.bestWave || 0, g.wave),
      maxCombo: Math.max(base.maxCombo || 0, g.maxCombo),
      relicsCollected: (base.relicsCollected || 0) + g.player.relicIds.length,
      shrinesFound: (base.shrinesFound || 0) + g.shrinesFound,
    };

    const checks = [
      { id: 'ach-first-blood', ok: projected.totalSlain >= 25, title: 'Vanguard of the Dynasty', reward: '+450 XP' },
      { id: 'ach-treasure-seeker', ok: projected.shrinesFound >= 3, title: 'Jade Shrine & Treasure Finder', reward: '+650 XP' },
      { id: 'ach-combo-master', ok: projected.maxCombo >= 20, title: 'Unstoppable Combo Master', reward: '+800 XP' },
      { id: 'ach-boss-slayer', ok: projected.bossesSlain >= 1, title: 'Dragon Warlord Vanquisher', reward: '+1,250 XP' },
      { id: 'ach-relic-drafter', ok: projected.relicsCollected >= 5, title: 'Imperial Relic Collector', reward: '+900 XP' },
      { id: 'ach-wave-immortal', ok: projected.bestWave >= 5, title: 'Wave 5 Immortal Sovereign', reward: '+1,500 XP' },
    ];

    for (const c of checks) {
      if (c.ok && !announcedAchRef.current.has(c.id)) {
        announcedAchRef.current.add(c.id);
        setLiveAchieveToast({ id: c.id, title: c.title, reward: c.reward });
        playUnlockFanfare(soundRef.current);
        onLiveMilestoneCheck?.(projected);
        setTimeout(() => {
          setLiveAchieveToast((prev) => (prev?.id === c.id ? null : prev));
        }, 3800);
        break;
      }
    }
  }, [onLiveMilestoneCheck]);

  const triggerUltimate = useCallback(() => {
    const g = engineRef.current;
    if (!g || phaseRef.current !== 'playing') return;
    if (g.player.fury < 100) return;

    g.player.fury = 0;
    g.ultimatesUsed += 1;
    g.shake = Math.max(g.shake, 22);
    g.ultFlash = 1.0;
    g.shockwaves.push({
      x: g.player.x,
      y: g.player.y,
      r: 20,
      maxR: 620,
      color: '#ffd86b',
      lineWidth: 10,
      alpha: 1,
    });
    g.shockwaves.push({
      x: g.player.x,
      y: g.player.y,
      r: 10,
      maxR: 480,
      color: '#ff5a2e',
      lineWidth: 6,
      alpha: 0.95,
    });

    g.enemyBullets.forEach((eb) => {
      g.particles.push({
        x: eb.x,
        y: eb.y,
        vx: (Math.random() - 0.5) * 140,
        vy: (Math.random() - 0.5) * 140,
        life: 0.35,
        maxLife: 0.35,
        size: 4,
        color: '#ffe082',
      });
    });
    g.enemyBullets = [];

    const blastDmg = Math.round(g.player.damage * 6.5 + g.wave * 34);
    g.enemies.forEach((en) => {
      const dmg = en.isBoss ? Math.round(blastDmg * 0.72) : blastDmg;
      en.hp -= dmg;
      en.hitFlash = 0.25;
      g.popups.push({
        x: en.x,
        y: en.y - en.r,
        text: `-${dmg}!`,
        color: '#ffe588',
        size: 18,
        life: 0.75,
      });
    });

    g.banner = 'DRAGON EMPEROR NOVA!';
    g.bannerTimer = 1.6;
    playArenaUltimate(soundRef.current);
  }, []);

  const triggerDash = useCallback(() => {
    const g = engineRef.current;
    if (!g || phaseRef.current !== 'playing') return;
    if (g.player.dashTimer > 0) return;

    let dx = 0;
    let dy = 0;
    const keys = keysRef.current;
    if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) dx += 1;

    if (dx === 0 && dy === 0) {
      dx = Math.cos(g.player.facing);
      dy = Math.sin(g.player.facing);
    } else {
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
    }

    const dist = 152;
    const startX = g.player.x;
    const startY = g.player.y;
    const endX = Math.max(34, Math.min(ARENA_W - 34, startX + dx * dist));
    const endY = Math.max(34, Math.min(ARENA_H - 34, startY + dy * dist));

    for (let i = 0; i < 5; i++) {
      const t = i / 5;
      g.afterimages.push({
        x: startX + (endX - startX) * t,
        y: startY + (endY - startY) * t,
        alpha: 0.55 - t * 0.08,
        life: 0.32,
      });
      if (g.player.phoenixLevel > 0) {
        g.firePools.push({
          x: startX + (endX - startX) * t,
          y: startY + (endY - startY) * t,
          r: 34 + g.player.phoenixLevel * 6,
          life: 2.8,
          maxLife: 2.8,
          dps: 32 + g.player.phoenixLevel * 18,
        });
      }
    }

    g.player.x = endX;
    g.player.y = endY;
    g.player.invuln = Math.max(g.player.invuln, 0.36);
    g.player.dashTimer = g.player.dashCd;
    g.shake = Math.max(g.shake, 5);

    g.shockwaves.push({
      x: endX,
      y: endY,
      r: 12,
      maxR: 98,
      color: g.fx.primary,
      lineWidth: 4,
      alpha: 0.9,
    });

    g.enemies.forEach((en) => {
      const d = Math.hypot(en.x - endX, en.y - endY);
      if (d < 108 && d > 0.1) {
        const push = en.isBoss ? 24 : 74;
        en.x += ((en.x - endX) / d) * push;
        en.y += ((en.y - endY) / d) * push;
        en.hp -= Math.round(g.player.damage * 0.65);
        en.hitFlash = 0.14;
      }
    });

    playArenaDash(soundRef.current);
  }, []);

  const finishRun = useCallback(
    (g) => {
      const mult = g.difficulty.rewardMult || 1;
      const earnedPoints = Math.max(
        90,
        Math.round((g.score * 0.24 + g.wave * 50 + g.shrinesFound * 35) * mult)
      );
      const earnedXp = Math.max(
        140,
        Math.round((g.score * 0.36 + g.slain * 9 + g.shrinesFound * 50) * mult)
      );
      const trialBoost =
        g.bossesSlain > 0 || g.wave >= 4 ? 50 : g.wave >= 2 ? 25 : 15;

      const prevBestScore = arenaStatsRef.current?.bestScore || 0;
      const summary = {
        score: Math.round(g.score),
        wave: g.wave,
        slain: g.slain,
        bossesSlain: g.bossesSlain,
        shrinesFound: g.shrinesFound,
        ultimatesUsed: g.ultimatesUsed,
        maxCombo: g.maxCombo,
        level: g.player.level,
        earnedPoints,
        earnedXp,
        trialBoost,
        difficultyLabel: g.difficulty.label,
        isNewBest: Math.round(g.score) > prevBestScore,
        relics: [...g.player.relicIds],
        badge: g.badge,
      };
      setRunSummary(summary);
      setPhase('gameover');
      onCompleteRun?.(summary);
    },
    [onCompleteRun]
  );

  const startNewRun = useCallback(() => {
    const profile = getChampionProfile(selectedBadge);
    const fx = getRarityFx(selectedBadge.rarity);
    const diff = activeDifficulty;
    preloadBadgeImage(selectedBadge.id);

    engineRef.current = {
      badge: selectedBadge,
      fx,
      difficulty: diff,
      time: 0,
      wave: 1,
      waveTimer: 0,
      waveDuration: 18,
      spawnTimer: 0.4,
      findSpawnTimer: 5.5, // First discoverable Jade Shrine / Treasure Chest spawns quickly!
      bossSpawnedThisWave: false,
      bossesSlain: 0,
      shrinesFound: 0,
      ultimatesUsed: 0,
      score: 0,
      slain: 0,
      combo: 0,
      comboTimer: 0,
      maxCombo: 0,
      lastComboTier: 0,
      shake: 0,
      ultFlash: 0,
      damageFlash: 0,
      banner: `WAVE 1 • ${selectedBadge.name.toUpperCase()} (${diff.label.toUpperCase()})`,
      bannerTimer: 2.1,
      targetId: null,
      player: {
        x: ARENA_W / 2,
        y: ARENA_H / 2,
        r: 25,
        facing: 0,
        tilt: 0,
        hp: profile.hp,
        maxHp: profile.hp,
        speed: profile.speed,
        damage: profile.damage,
        fireRate: profile.fireRate,
        fireTimer: 0,
        projectiles: profile.projectiles,
        pierce: profile.pierce,
        homing: profile.homing,
        critChance: profile.critChance,
        dashCd: profile.dashCd,
        dashTimer: 0,
        invuln: 0.85,
        hasteTimer: 0,
        xp: 0,
        xpNext: 55,
        level: 1,
        xpMult: profile.xpMult,
        scoreMult: profile.scoreMult * diff.rewardMult,
        fury: 30,
        furyMult: 1,
        magnetRadius: 125,
        orbitBlades: 0,
        orbitAngle: 0,
        lightningLevel: 0,
        lightningTimer: 0,
        phoenixLevel: 0,
        phoenixTimer: 0,
        aegisMax: 0,
        aegisCharges: 0,
        aegisTimer: 0,
        chronoLevel: 0,
        chronoTimer: 0,
        laserLevel: 0,
        laserAngle: 0,
        relicIds: [],
      },
      bullets: [],
      enemyBullets: [],
      enemies: [],
      finds: [], // Discoverable Jade HP Shrines, Imperial Treasure Chests & Dragon Fury Crystals!
      orbs: [],
      particles: [],
      popups: [],
      shockwaves: [],
      afterimages: [],
      lightningArcs: [],
      firePools: [],
    };

    setRunSummary(null);
    setDraftChoices([]);
    setPhase('playing');
    playChime(soundRef.current);
  }, [selectedBadge, activeDifficulty, preloadBadgeImage]);

  const handlePickRelic = useCallback(
    (relic) => {
      const g = engineRef.current;
      if (!g) return;
      relic.apply(g.player);
      g.player.relicIds.push(relic.badgeId);
      g.player.invuln = Math.max(g.player.invuln, 0.75);
      g.shockwaves.push({
        x: g.player.x,
        y: g.player.y,
        r: 18,
        maxR: 195,
        color: '#ffe082',
        lineWidth: 6,
        alpha: 0.95,
      });
      g.banner = `RELIC EQUIPPED: ${relic.title.toUpperCase()}`;
      g.bannerTimer = 1.6;
      checkLiveAchievementUnlocks(g);
      playUnlockFanfare(soundRef.current);
      setDraftChoices([]);
      setPhase('playing');
    },
    [checkLiveAchievementUnlocks]
  );

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (phaseRef.current === 'playing' || phaseRef.current === 'paused') {
          e.preventDefault();
        }
      }
      keysRef.current[e.code] = true;

      if (phaseRef.current === 'playing') {
        if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
          triggerDash();
        } else if (e.code === 'KeyE' || e.code === 'KeyQ') {
          triggerUltimate();
        } else if (e.code === 'KeyP' || e.code === 'Escape') {
          setPhase('paused');
        }
      } else if (phaseRef.current === 'paused') {
        if (e.code === 'KeyP' || e.code === 'Escape') {
          setPhase('playing');
        }
      }
    };
    const onKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [triggerDash, triggerUltimate]);

  // Main 60fps Game Loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let hudTick = 0;

    /** Spawns a discoverable Jade HP Shrine, Golden Treasure Chest, or Dragon Fury Crystal in the arena! */
    const spawnDiscoverableFind = (g) => {
      const p = g.player;
      const hpRatio = p.hp / p.maxHp;

      // Pick a dramatic spot at least 220px away from player so it feels like a real "FIND!" adventure
      let fx = 120 + Math.random() * (ARENA_W - 240);
      let fy = 95 + Math.random() * (ARENA_H - 190);
      for (let tries = 0; tries < 6; tries++) {
        if (Math.hypot(fx - p.x, fy - p.y) >= 220) break;
        fx = 120 + Math.random() * (ARENA_W - 240);
        fy = 95 + Math.random() * (ARENA_H - 190);
      }

      // Smart weighting: low HP prioritizes Jade Lotus HP Shrine!
      const roll = Math.random();
      let kind = 'chest';
      if (hpRatio < 0.65 || roll < 0.45) {
        kind = 'hp-shrine';
      } else if (roll < 0.78) {
        kind = 'chest';
      } else {
        kind = 'fury-crystal';
      }

      const meta =
        kind === 'hp-shrine'
          ? { label: 'JADE HP SHRINE', color: '#34d399', glow: 'rgba(52,211,153,0.75)' }
          : kind === 'chest'
          ? { label: 'IMPERIAL CHEST', color: '#ffd86b', glow: 'rgba(255,216,107,0.8)' }
          : { label: 'DRAGON CRYSTAL', color: '#f97316', glow: 'rgba(249,115,22,0.8)' };

      g.finds.push({
        id: Math.random(),
        kind,
        x: fx,
        y: fy,
        r: 22,
        life: 16,
        maxLife: 16,
        pulse: 0,
        ...meta,
      });

      g.shockwaves.push({
        x: fx,
        y: fy,
        r: 10,
        maxR: 90,
        color: meta.color,
        lineWidth: 3,
        alpha: 0.85,
      });

      g.banner = `FIND ${meta.label} IN THE ARENA!`;
      g.bannerTimer = 1.8;
      playChime(soundRef.current);
    };

    const spawnEnemy = (g, isBoss = false) => {
      const side = Math.floor(Math.random() * 4);
      let x = 0;
      let y = 0;
      const pad = 36;
      if (side === 0) {
        x = Math.random() * ARENA_W;
        y = -pad;
      } else if (side === 1) {
        x = ARENA_W + pad;
        y = Math.random() * ARENA_H;
      } else if (side === 2) {
        x = Math.random() * ARENA_W;
        y = ARENA_H + pad;
      } else {
        x = -pad;
        y = Math.random() * ARENA_H;
      }

      const w = g.wave;
      const dHp = g.difficulty.enemyHpMult;
      const dSpd = g.difficulty.enemySpdMult;

      if (isBoss) {
        const isEmpress = w % 6 === 0;
        const bossHp = Math.round((640 + w * 270) * dHp);
        g.enemies.push({
          id: Math.random(),
          type: isEmpress ? 'empress-boss' : 'dragon-boss',
          name: isEmpress ? 'Celestial Void Empress' : 'Shadow Warlord Dragon',
          isBoss: true,
          x: ARENA_W / 2,
          y: -55,
          r: 44,
          hp: bossHp,
          maxHp: bossHp,
          speed: (78 + w * 3) * dSpd,
          damage: 24,
          color: isEmpress ? '#d946ef' : '#ff3b30',
          accent: isEmpress ? '#38bdf8' : '#ffb703',
          shootTimer: 2.0,
          telegraph: 0,
          spin: 0,
          hitFlash: 0,
          slowTimer: 0,
          xpValue: 185,
          scoreValue: 900 + w * 220,
        });
        g.banner = isEmpress
          ? 'BOSS ARRIVES • CELESTIAL VOID EMPRESS'
          : 'BOSS ARRIVES • SHADOW WARLORD DRAGON';
        g.bannerTimer = 2.6;
        g.shake = 14;
        playArenaBossAlert(soundRef.current);
        return;
      }

      const roll = Math.random();
      let type = 'wisp';
      if (w >= 2 && roll > 0.72) type = 'lancer';
      if (w >= 3 && roll > 0.84) type = 'archer';
      if (w >= 2 && roll < 0.18) type = 'golem';

      const hpScale = (1 + (w - 1) * 0.28) * dHp;
      if (type === 'golem') {
        g.enemies.push({
          id: Math.random(),
          type,
          isBoss: false,
          x,
          y,
          r: 23,
          hp: Math.round(92 * hpScale),
          maxHp: Math.round(92 * hpScale),
          speed: (74 + w * 4) * dSpd,
          damage: 18,
          color: '#d97706',
          accent: '#fde68a',
          shootTimer: 99,
          telegraph: 0,
          spin: 0,
          hitFlash: 0,
          slowTimer: 0,
          xpValue: 26,
          scoreValue: 95,
        });
      } else if (type === 'archer') {
        g.enemies.push({
          id: Math.random(),
          type,
          isBoss: false,
          x,
          y,
          r: 17,
          hp: Math.round(46 * hpScale),
          maxHp: Math.round(46 * hpScale),
          speed: (96 + w * 4) * dSpd,
          damage: 14,
          color: '#a855f7',
          accent: '#f0abfc',
          shootTimer: 1.5 + Math.random() * 0.8,
          telegraph: 0,
          spin: 0,
          hitFlash: 0,
          slowTimer: 0,
          xpValue: 22,
          scoreValue: 80,
        });
      } else if (type === 'lancer') {
        g.enemies.push({
          id: Math.random(),
          type,
          isBoss: false,
          x,
          y,
          r: 15,
          hp: Math.round(38 * hpScale),
          maxHp: Math.round(38 * hpScale),
          speed: (156 + w * 7) * dSpd,
          damage: 13,
          color: '#ef4444',
          accent: '#fca5a5',
          shootTimer: 99,
          telegraph: 0,
          spin: 0,
          hitFlash: 0,
          slowTimer: 0,
          xpValue: 18,
          scoreValue: 70,
        });
      } else {
        g.enemies.push({
          id: Math.random(),
          type: 'wisp',
          isBoss: false,
          x,
          y,
          r: 15,
          hp: Math.round(32 * hpScale),
          maxHp: Math.round(32 * hpScale),
          speed: (112 + w * 6) * dSpd,
          damage: 11,
          color: '#f97316',
          accent: '#fed7aa',
          shootTimer: 99,
          telegraph: 0,
          spin: 0,
          hitFlash: 0,
          slowTimer: 0,
          xpValue: 14,
          scoreValue: 50,
        });
      }
    };

    const damagePlayer = (g, amount) => {
      const p = g.player;
      if (p.invuln > 0) return;

      if (p.aegisCharges > 0) {
        p.aegisCharges -= 1;
        p.invuln = 0.75;
        g.shake = Math.max(g.shake, 11);
        g.shockwaves.push({
          x: p.x,
          y: p.y,
          r: 24,
          maxR: 185,
          color: '#ffd86b',
          lineWidth: 6,
          alpha: 1,
        });
        g.enemyBullets = g.enemyBullets.filter(
          (eb) => Math.hypot(eb.x - p.x, eb.y - p.y) > 190
        );
        g.enemies.forEach((en) => {
          const d = Math.hypot(en.x - p.x, en.y - p.y);
          if (d < 185 && d > 0.1) {
            en.x += ((en.x - p.x) / d) * (en.isBoss ? 30 : 95);
            en.y += ((en.y - p.y) / d) * (en.isBoss ? 30 : 95);
            en.hp -= Math.round(p.damage * 1.3);
            en.hitFlash = 0.2;
          }
        });
        g.popups.push({
          x: p.x,
          y: p.y - 34,
          text: 'AEGIS BLOCK!',
          color: '#ffe588',
          size: 14,
          life: 0.75,
        });
        playArenaDash(soundRef.current);
        return;
      }

      p.hp = Math.max(0, p.hp - amount);
      p.invuln = 0.72;
      g.combo = 0;
      g.lastComboTier = 0;
      g.shake = Math.max(g.shake, 13);
      g.damageFlash = 0.65;
      g.popups.push({
        x: p.x,
        y: p.y - 32,
        text: `-${amount}`,
        color: '#ff5252',
        size: 16,
        life: 0.7,
      });
      playArenaDamage(soundRef.current);

      // If HP drops low and no HP shrine is currently on the field, accelerate spawning a findable Jade HP Shrine!
      if (p.hp > 0 && p.hp / p.maxHp < 0.48 && !g.finds.some((f) => f.kind === 'hp-shrine')) {
        g.findSpawnTimer = Math.min(g.findSpawnTimer, 1.5);
      }

      if (p.hp <= 0) {
        finishRun(g);
      }
    };

    const killEnemy = (g, en) => {
      g.slain += 1;
      g.combo += 1;
      g.comboTimer = 3.4;
      if (g.combo > g.maxCombo) g.maxCombo = g.combo;

      // Exciting Combo Tier Callouts
      if (g.combo >= 35 && g.lastComboTier < 35) {
        g.lastComboTier = 35;
        g.banner = '35x IMPERIAL GODLIKE!';
        g.bannerTimer = 1.4;
      } else if (g.combo >= 20 && g.lastComboTier < 20) {
        g.lastComboTier = 20;
        g.banner = '20x UNSTOPPABLE FURY!';
        g.bannerTimer = 1.4;
      } else if (g.combo >= 10 && g.lastComboTier < 10) {
        g.lastComboTier = 10;
        g.banner = '10x FIERCE STREAK!';
        g.bannerTimer = 1.2;
      }

      const comboBonus = 1 + Math.min(2.5, g.combo * 0.05);
      g.score += Math.round(en.scoreValue * comboBonus * g.player.scoreMult);
      g.player.fury = Math.min(
        100,
        g.player.fury + (en.isBoss ? 42 : 4.4) * g.player.furyMult
      );

      const pCount = en.isBoss ? 46 : 12;
      for (let i = 0; i < pCount; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 60 + Math.random() * (en.isBoss ? 320 : 165);
        g.particles.push({
          x: en.x,
          y: en.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.35 + Math.random() * 0.35,
          maxLife: 0.7,
          size: en.isBoss ? 5 + Math.random() * 4 : 3 + Math.random() * 2.5,
          color: i % 2 === 0 ? en.color : '#ffe082',
        });
      }

      if (en.isBoss) {
        g.bossesSlain += 1;
        g.shake = 24;
        g.ultFlash = 0.55;
        g.shockwaves.push({
          x: en.x,
          y: en.y,
          r: 20,
          maxR: 380,
          color: '#ffd86b',
          lineWidth: 9,
          alpha: 1,
        });
        g.banner = `${en.name.toUpperCase()} VANQUISHED!`;
        g.bannerTimer = 2.4;
        playUnlockFanfare(soundRef.current);

        // Spawn a Golden Treasure Chest right where the Boss fell!
        g.finds.push({
          id: Math.random(),
          kind: 'chest',
          x: Math.max(90, Math.min(ARENA_W - 90, en.x)),
          y: Math.max(90, Math.min(ARENA_H - 90, en.y)),
          r: 24,
          life: 20,
          maxLife: 20,
          pulse: 0,
          label: 'BOSS TREASURE',
          color: '#ffd86b',
          glow: 'rgba(255,216,107,0.9)',
        });

        for (let i = 0; i < 14; i++) {
          const ang = (Math.PI * 2 * i) / 14;
          g.orbs.push({
            x: en.x + Math.cos(ang) * 24,
            y: en.y + Math.sin(ang) * 24,
            vx: Math.cos(ang) * 145,
            vy: Math.sin(ang) * 145,
            value: 17,
            isGold: true,
            life: 16,
          });
        }
      } else {
        g.orbs.push({
          x: en.x,
          y: en.y,
          vx: (Math.random() - 0.5) * 60,
          vy: (Math.random() - 0.5) * 60,
          value: en.xpValue,
          isGold: en.type === 'golem' || Math.random() < 0.18,
          life: 15,
        });
      }

      checkLiveAchievementUnlocks(g);
    };

    const openLevelUpDraft = (g) => {
      const shuffled = [...RELIC_UPGRADES].sort(() => Math.random() - 0.5);
      const picks = shuffled.slice(0, 3).map((u) => ({
        ...u,
        badge: ALL_BADGES.find((b) => b.id === u.badgeId) || ALL_BADGES[0],
      }));
      setDraftChoices(picks);
      setPhase('levelup');
      playUnlockFanfare(soundRef.current);
    };

    const collectDiscoverableFind = (g, f) => {
      const p = g.player;
      g.shrinesFound += 1;
      g.shake = Math.max(g.shake, 9);
      g.shockwaves.push({
        x: f.x,
        y: f.y,
        r: 14,
        maxR: 210,
        color: f.color,
        lineWidth: 6,
        alpha: 0.95,
      });

      for (let i = 0; i < 24; i++) {
        const ang = (Math.PI * 2 * i) / 24;
        const spd = 90 + Math.random() * 140;
        g.particles.push({
          x: f.x,
          y: f.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.55,
          maxLife: 0.55,
          size: 4.5,
          color: i % 2 === 0 ? f.color : '#ffffff',
        });
      }

      if (f.kind === 'hp-shrine') {
        const heal = Math.round(p.maxHp * 0.38);
        p.hp = Math.min(p.maxHp, p.hp + heal);
        p.invuln = Math.max(p.invuln, 0.9);
        g.score += Math.round(220 * p.scoreMult);
        // Push enemies away gently on shrine discovery
        g.enemies.forEach((en) => {
          const d = Math.hypot(en.x - f.x, en.y - f.y);
          if (d < 190 && d > 0.1) {
            en.x += ((en.x - f.x) / d) * (en.isBoss ? 25 : 85);
            en.y += ((en.y - f.y) / d) * (en.isBoss ? 25 : 85);
          }
        });
        g.popups.push({
          x: f.x,
          y: f.y - 26,
          text: `SHRINE FOUND! +${heal} HP`,
          color: '#4ade80',
          size: 16,
          life: 1.05,
        });
      } else if (f.kind === 'chest') {
        const bonus = Math.round(450 * p.scoreMult);
        g.score += bonus;
        p.fury = Math.min(100, p.fury + 35);
        // Mega-Magnet Sweep: pull EVERY XP orb on the battlefield!
        g.orbs.forEach((orb) => {
          orb.megaPull = true;
        });
        g.popups.push({
          x: f.x,
          y: f.y - 26,
          text: `TREASURE! +${bonus} & MAGNET`,
          color: '#ffe588',
          size: 16,
          life: 1.15,
        });
      } else {
        // Dragon Soul Crystal: Fury Surge + 4.5s Haste!
        p.fury = Math.min(100, p.fury + 55);
        p.hasteTimer = 4.5;
        g.score += Math.round(280 * p.scoreMult);
        g.popups.push({
          x: f.x,
          y: f.y - 26,
          text: 'DRAGON HASTE +55% FURY!',
          color: '#fb923c',
          size: 16,
          life: 1.05,
        });
      }

      playUnlockFanfare(soundRef.current);
      checkLiveAchievementUnlocks(g);
    };

    const update = (dt) => {
      const g = engineRef.current;
      if (!g || phaseRef.current !== 'playing') return;

      const p = g.player;
      g.time += dt;
      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 38);
      if (g.ultFlash > 0) g.ultFlash = Math.max(0, g.ultFlash - dt * 2.2);
      if (g.damageFlash > 0) g.damageFlash = Math.max(0, g.damageFlash - dt * 2.4);
      if (g.bannerTimer > 0) g.bannerTimer = Math.max(0, g.bannerTimer - dt);
      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
      if (p.hasteTimer > 0) p.hasteTimer = Math.max(0, p.hasteTimer - dt);
      if (g.comboTimer > 0) {
        g.comboTimer -= dt;
        if (g.comboTimer <= 0) {
          g.combo = 0;
          g.lastComboTier = 0;
        }
      }

      p.fury = Math.min(100, p.fury + dt * 1.85 * p.furyMult);

      // Discoverable HP Shrine / Treasure Chest Spawner
      g.findSpawnTimer -= dt;
      if (g.findSpawnTimer <= 0 && g.finds.length < 2) {
        spawnDiscoverableFind(g);
        g.findSpawnTimer = 11.5 + Math.random() * 4.5;
      }

      // Update Discoverable Shrines & Chests
      for (let i = g.finds.length - 1; i >= 0; i--) {
        const f = g.finds[i];
        f.life -= dt;
        f.pulse += dt * 4.2;
        if (Math.hypot(p.x - f.x, p.y - f.y) < p.r + f.r + 12) {
          g.finds.splice(i, 1);
          collectDiscoverableFind(g, f);
          continue;
        }
        if (f.life <= 0) g.finds.splice(i, 1);
      }

      // Aegis shield regeneration
      if (p.aegisMax > 0 && p.aegisCharges < p.aegisMax) {
        p.aegisTimer += dt;
        if (p.aegisTimer >= 7.5) {
          p.aegisTimer = 0;
          p.aegisCharges += 1;
          g.shockwaves.push({
            x: p.x,
            y: p.y,
            r: 18,
            maxR: 62,
            color: '#ffe082',
            lineWidth: 3,
            alpha: 0.85,
          });
        }
      }

      // Wave progression
      g.waveTimer += dt;
      const isBossWave = g.wave % 3 === 0;
      const bossAlive = g.enemies.some((e) => e.isBoss);

      if (isBossWave && !g.bossSpawnedThisWave && g.waveTimer > 2.2) {
        g.bossSpawnedThisWave = true;
        spawnEnemy(g, true);
      }

      if (g.waveTimer >= g.waveDuration && (!isBossWave || (g.bossSpawnedThisWave && !bossAlive))) {
        g.wave += 1;
        g.waveTimer = 0;
        g.waveDuration = Math.min(28, 17 + g.wave * 1.5);
        g.bossSpawnedThisWave = false;
        g.score += Math.round(g.wave * 130 * p.scoreMult);
        g.banner = `WAVE ${g.wave} • IMPERIAL ONSLAUGHT`;
        g.bannerTimer = 2.0;
        checkLiveAchievementUnlocks(g);
        playChime(soundRef.current);
      }

      // Spawn enemies
      g.spawnTimer -= dt;
      const maxEnemies = Math.min(50, 12 + g.wave * 5);
      if (g.spawnTimer <= 0 && g.enemies.length < maxEnemies) {
        const batch = g.wave >= 4 ? 2 : 1;
        for (let b = 0; b < batch; b++) spawnEnemy(g, false);
        g.spawnTimer = Math.max(0.26, (1.16 - g.wave * 0.085) * g.difficulty.spawnMult);
      }

      // Player movement
      let mx = 0;
      let my = 0;
      const keys = keysRef.current;
      if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
      if (keys['KeyS'] || keys['ArrowDown']) my += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) mx += 1;

      if (mx === 0 && my === 0 && pointerRef.current.active) {
        const dx = pointerRef.current.x - p.x;
        const dy = pointerRef.current.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d > 10) {
          mx = dx / d;
          my = dy / d;
        }
      } else if (mx !== 0 || my !== 0) {
        const len = Math.hypot(mx, my);
        mx /= len;
        my /= len;
      }

      const speedMult = p.hasteTimer > 0 ? 1.32 : 1;
      p.x = Math.max(30, Math.min(ARENA_W - 30, p.x + mx * p.speed * speedMult * dt));
      p.y = Math.max(30, Math.min(ARENA_H - 30, p.y + my * p.speed * speedMult * dt));
      if (mx !== 0 || my !== 0) p.facing = Math.atan2(my, mx);
      p.tilt += (mx * 0.22 - p.tilt) * Math.min(1, dt * 12);

      // Phoenix Flame Trail
      if (p.phoenixLevel > 0 && (mx !== 0 || my !== 0)) {
        p.phoenixTimer += dt;
        if (p.phoenixTimer >= 0.22) {
          p.phoenixTimer = 0;
          g.firePools.push({
            x: p.x,
            y: p.y,
            r: 26 + p.phoenixLevel * 5,
            life: 2.3,
            maxLife: 2.3,
            dps: 26 + p.phoenixLevel * 15,
          });
        }
      }

      // Find nearest enemy for lock-on reticle & auto-fire
      let nearest = null;
      let minD = Infinity;
      for (const en of g.enemies) {
        const d = Math.hypot(en.x - p.x, en.y - p.y);
        if (d < minD) {
          minD = d;
          nearest = en;
        }
      }
      g.targetId = nearest ? nearest.id : null;

      p.fireTimer -= dt * (p.hasteTimer > 0 ? 1.45 : 1);
      if (p.fireTimer <= 0 && nearest) {
        const baseAng = Math.atan2(nearest.y - p.y, nearest.x - p.x);
        const count = p.projectiles;
        const spread = count === 1 ? 0 : Math.min(0.42, 0.14 * (count - 1));
        for (let i = 0; i < count; i++) {
          const offset = count === 1 ? 0 : -spread / 2 + (spread * i) / (count - 1);
          const ang = baseAng + offset;
          g.bullets.push({
            x: p.x + Math.cos(ang) * 20,
            y: p.y + Math.sin(ang) * 20,
            vx: Math.cos(ang) * 575,
            vy: Math.sin(ang) * 575,
            r: g.fx.tier >= 5 ? 7 : 6,
            damage: p.damage,
            pierce: p.pierce,
            homing: p.homing,
            color: g.fx.primary,
            core: g.fx.core,
            life: 1.5,
            hitIds: new Set(),
          });
        }
        p.fireTimer = p.fireRate;
        playArenaShoot(soundRef.current, g.fx.tier);
      }

      // Orbiting Dragon Blades
      if (p.orbitBlades > 0) {
        p.orbitAngle += dt * 3.9;
        const orbitR = 78;
        for (let i = 0; i < p.orbitBlades; i++) {
          const ang = p.orbitAngle + (Math.PI * 2 * i) / p.orbitBlades;
          const bx = p.x + Math.cos(ang) * orbitR;
          const by = p.y + Math.sin(ang) * orbitR;
          for (const en of g.enemies) {
            if (Math.hypot(en.x - bx, en.y - by) < en.r + 16) {
              en.hp -= p.damage * 2.1 * dt * 3.5;
              if (en.hitFlash <= 0) {
                en.hitFlash = 0.09;
                playArenaHit(soundRef.current, false);
              }
            }
          }
        }
      }

      // Chain Lightning Arc
      if (p.lightningLevel > 0) {
        p.lightningTimer += dt;
        const interval = Math.max(0.95, 2.2 - p.lightningLevel * 0.25);
        if (p.lightningTimer >= interval && g.enemies.length > 0) {
          p.lightningTimer = 0;
          const targets = [...g.enemies]
            .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
            .slice(0, 3 + p.lightningLevel);
          let prevX = p.x;
          let prevY = p.y;
          const arcDmg = Math.round(p.damage * (1.5 + p.lightningLevel * 0.45));
          targets.forEach((t) => {
            g.lightningArcs.push({ x1: prevX, y1: prevY, x2: t.x, y2: t.y, life: 0.24 });
            t.hp -= arcDmg;
            t.hitFlash = 0.16;
            g.popups.push({
              x: t.x,
              y: t.y - t.r,
              text: `${arcDmg}`,
              color: '#38bdf8',
              size: 14,
              life: 0.55,
            });
            prevX = t.x;
            prevY = t.y;
          });
          playArenaHit(soundRef.current, true);
        }
      }

      // Timeless Chrono Nova
      if (p.chronoLevel > 0) {
        p.chronoTimer += dt;
        const interval = Math.max(2.4, 4.3 - p.chronoLevel * 0.35);
        if (p.chronoTimer >= interval) {
          p.chronoTimer = 0;
          const radius = 195 + p.chronoLevel * 32;
          g.shockwaves.push({
            x: p.x,
            y: p.y,
            r: 20,
            maxR: radius,
            color: '#67e8f9',
            lineWidth: 5,
            alpha: 0.9,
          });
          const novaDmg = Math.round(p.damage * (1.2 + p.chronoLevel * 0.4));
          g.enemies.forEach((en) => {
            if (Math.hypot(en.x - p.x, en.y - p.y) < radius) {
              en.slowTimer = 2.6;
              en.hp -= novaDmg;
              en.hitFlash = 0.15;
            }
          });
          playChime(soundRef.current);
        }
      }

      // Metaverse Astral Beam
      if (p.laserLevel > 0) {
        p.laserAngle += dt * (1.5 + p.laserLevel * 0.25);
        const beamLen = 225 + p.laserLevel * 35;
        const bx = Math.cos(p.laserAngle);
        const by = Math.sin(p.laserAngle);
        g.enemies.forEach((en) => {
          const ex = en.x - p.x;
          const ey = en.y - p.y;
          const proj = ex * bx + ey * by;
          if (proj > 12 && proj < beamLen) {
            const perp = Math.abs(ex * -by + ey * bx);
            if (perp < en.r + 12) {
              en.hp -= p.damage * (1.5 + p.laserLevel * 0.55) * dt * 3;
              en.hitFlash = 0.08;
            }
          }
        });
      }

      // Fire Pools
      for (let i = g.firePools.length - 1; i >= 0; i--) {
        const fp = g.firePools[i];
        fp.life -= dt;
        if (fp.life <= 0) {
          g.firePools.splice(i, 1);
          continue;
        }
        for (const en of g.enemies) {
          if (Math.hypot(en.x - fp.x, en.y - fp.y) < fp.r + en.r * 0.6) {
            en.hp -= fp.dps * dt;
          }
        }
      }

      // Player Bullets
      for (let i = g.bullets.length - 1; i >= 0; i--) {
        const b = g.bullets[i];
        b.life -= dt;
        if (b.homing > 0 && g.enemies.length > 0) {
          let target = null;
          let minDist = 330;
          for (const en of g.enemies) {
            if (b.hitIds.has(en)) continue;
            const d = Math.hypot(en.x - b.x, en.y - b.y);
            if (d < minDist) {
              minDist = d;
              target = en;
            }
          }
          if (target) {
            const desired = Math.atan2(target.y - b.y, target.x - b.x);
            const spd = Math.hypot(b.vx, b.vy);
            const cur = Math.atan2(b.vy, b.vx);
            let diff = desired - cur;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            const nextAng = cur + diff * Math.min(1, b.homing * 14 * dt);
            b.vx = Math.cos(nextAng) * spd;
            b.vy = Math.sin(nextAng) * spd;
          }
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        let remove =
          b.life <= 0 || b.x < -40 || b.x > ARENA_W + 40 || b.y < -40 || b.y > ARENA_H + 40;
        if (!remove) {
          for (const en of g.enemies) {
            if (b.hitIds.has(en)) continue;
            if (Math.hypot(en.x - b.x, en.y - b.y) < en.r + b.r) {
              b.hitIds.add(en);
              const isCrit = Math.random() < p.critChance;
              const dmg = Math.round(b.damage * (isCrit ? 1.85 : 1));
              en.hp -= dmg;
              en.hitFlash = 0.12;
              g.popups.push({
                x: en.x + (Math.random() - 0.5) * 14,
                y: en.y - en.r - 4,
                text: isCrit ? `${dmg}!` : `${dmg}`,
                color: isCrit ? '#ffe57f' : '#ffffff',
                size: isCrit ? 17 : 12,
                life: isCrit ? 0.65 : 0.45,
              });
              for (let k = 0; k < (isCrit ? 6 : 3); k++) {
                const ang = Math.random() * Math.PI * 2;
                g.particles.push({
                  x: b.x,
                  y: b.y,
                  vx: Math.cos(ang) * (70 + Math.random() * 90),
                  vy: Math.sin(ang) * (70 + Math.random() * 90),
                  life: 0.25,
                  maxLife: 0.25,
                  size: isCrit ? 3.8 : 2.5,
                  color: isCrit ? '#ffe082' : b.color,
                });
              }
              if (isCrit) g.shake = Math.max(g.shake, 3.5);
              playArenaHit(soundRef.current, isCrit);

              b.pierce -= 1;
              if (b.pierce <= 0) {
                remove = true;
                break;
              }
            }
          }
        }
        if (remove) g.bullets.splice(i, 1);
      }

      // Enemy Bullets
      for (let i = g.enemyBullets.length - 1; i >= 0; i--) {
        const eb = g.enemyBullets[i];
        eb.x += eb.vx * dt;
        eb.y += eb.vy * dt;
        eb.life -= dt;
        if (
          eb.life <= 0 ||
          eb.x < -30 ||
          eb.x > ARENA_W + 30 ||
          eb.y < -30 ||
          eb.y > ARENA_H + 30
        ) {
          g.enemyBullets.splice(i, 1);
          continue;
        }
        if (Math.hypot(eb.x - p.x, eb.y - p.y) < p.r * 0.72 + eb.r) {
          g.enemyBullets.splice(i, 1);
          damagePlayer(g, eb.damage);
        }
      }

      // Enemies
      for (let i = g.enemies.length - 1; i >= 0; i--) {
        const en = g.enemies[i];
        if (en.hp <= 0) {
          killEnemy(g, en);
          g.enemies.splice(i, 1);
          continue;
        }
        if (en.hitFlash > 0) en.hitFlash = Math.max(0, en.hitFlash - dt);
        if (en.slowTimer > 0) en.slowTimer = Math.max(0, en.slowTimer - dt);
        en.spin += dt * (en.isBoss ? 1.8 : 2.8);

        const dx = p.x - en.x;
        const dy = p.y - en.y;
        const dist = Math.hypot(dx, dy) || 1;
        const slowFactor = en.slowTimer > 0 ? 0.45 : 1;

        if (en.type === 'archer' && dist < 240) {
          en.x += (dx / dist) * en.speed * 0.2 * slowFactor * dt;
          en.y += (dy / dist) * en.speed * 0.2 * slowFactor * dt;
        } else {
          en.x += (dx / dist) * en.speed * slowFactor * dt;
          en.y += (dy / dist) * en.speed * slowFactor * dt;
        }

        if (en.isBoss && en.y > 70) {
          en.x = Math.max(60, Math.min(ARENA_W - 60, en.x));
          en.y = Math.max(60, Math.min(ARENA_H - 60, en.y));
        }

        // Boss Telegraph & Attacks
        en.shootTimer -= dt;
        if (en.isBoss && en.shootTimer <= 0.75 && en.shootTimer > 0) {
          en.telegraph = 1 - en.shootTimer / 0.75;
        } else {
          en.telegraph = 0;
        }

        if (en.shootTimer <= 0) {
          if (en.isBoss) {
            const extra = g.difficulty.id === 'emperor' ? 4 : g.difficulty.id === 'hard' ? 2 : 0;
            const count = (en.type === 'empress-boss' ? 12 : 8) + extra;
            const base = en.spin;
            for (let k = 0; k < count; k++) {
              const ang = base + (Math.PI * 2 * k) / count;
              g.enemyBullets.push({
                x: en.x,
                y: en.y,
                vx: Math.cos(ang) * 220,
                vy: Math.sin(ang) * 220,
                r: 7,
                damage: 16,
                color: en.color,
                life: 4.5,
              });
            }
            en.shootTimer = g.difficulty.id === 'emperor' ? 1.75 : 2.1;
          } else if (en.type === 'archer') {
            const ang = Math.atan2(dy, dx);
            g.enemyBullets.push({
              x: en.x,
              y: en.y,
              vx: Math.cos(ang) * 240,
              vy: Math.sin(ang) * 240,
              r: 6,
              damage: 13,
              color: '#e879f9',
              life: 3.6,
            });
            en.shootTimer = 2.3;
          }
        }

        if (dist < p.r * 0.78 + en.r * 0.82) {
          damagePlayer(g, en.damage);
        }
      }

      // XP Orbs
      for (let i = g.orbs.length - 1; i >= 0; i--) {
        const orb = g.orbs[i];
        orb.life -= dt;
        orb.vx *= 0.92;
        orb.vy *= 0.92;
        orb.x += orb.vx * dt;
        orb.y += orb.vy * dt;

        const dx = p.x - orb.x;
        const dy = p.y - orb.y;
        const d = Math.hypot(dx, dy) || 1;
        if (orb.megaPull || d < p.magnetRadius) {
          const pull = orb.megaPull ? 680 : 430 + (1 - d / p.magnetRadius) * 380;
          orb.x += (dx / d) * pull * dt;
          orb.y += (dy / d) * pull * dt;
        }
        if (d < p.r + 12) {
          g.orbs.splice(i, 1);
          p.xp += Math.round(orb.value * p.xpMult);
          g.score += Math.round((orb.isGold ? 28 : 12) * p.scoreMult);
          playArenaOrb(soundRef.current, g.combo);

          if (p.xp >= p.xpNext) {
            p.xp -= p.xpNext;
            p.level += 1;
            p.xpNext = Math.round(p.xpNext * 1.32 + 25);
            p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.14));
            openLevelUpDraft(g);
            return;
          }
          continue;
        }
        if (orb.life <= 0) g.orbs.splice(i, 1);
      }

      // Visual FX Lifetimes
      for (let i = g.particles.length - 1; i >= 0; i--) {
        const pt = g.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        pt.life -= dt;
        if (pt.life <= 0) g.particles.splice(i, 1);
      }
      for (let i = g.popups.length - 1; i >= 0; i--) {
        const pop = g.popups[i];
        pop.y -= 42 * dt;
        pop.life -= dt;
        if (pop.life <= 0) g.popups.splice(i, 1);
      }
      for (let i = g.shockwaves.length - 1; i >= 0; i--) {
        const sw = g.shockwaves[i];
        sw.r += (sw.maxR - sw.r) * Math.min(1, dt * 8.5) + 90 * dt;
        sw.alpha -= dt * 1.85;
        if (sw.alpha <= 0 || sw.r >= sw.maxR) g.shockwaves.splice(i, 1);
      }
      for (let i = g.afterimages.length - 1; i >= 0; i--) {
        const ai = g.afterimages[i];
        ai.life -= dt;
        ai.alpha = Math.max(0, ai.life * 1.6);
        if (ai.life <= 0) g.afterimages.splice(i, 1);
      }
      for (let i = g.lightningArcs.length - 1; i >= 0; i--) {
        g.lightningArcs[i].life -= dt;
        if (g.lightningArcs[i].life <= 0) g.lightningArcs.splice(i, 1);
      }
    };

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const g = engineRef.current;

      ctx.save();
      const bgGrad = ctx.createRadialGradient(
        ARENA_W / 2,
        ARENA_H / 2,
        40,
        ARENA_W / 2,
        ARENA_H / 2,
        ARENA_W * 0.72
      );
      bgGrad.addColorStop(0, '#1e1410');
      bgGrad.addColorStop(0.55, '#120c0a');
      bgGrad.addColorStop(1, '#080504');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, ARENA_W, ARENA_H);

      if (g && g.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
      }

      // Courtyard Tile Grid
      ctx.strokeStyle = 'rgba(218, 168, 76, 0.055)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= ARENA_W; x += 65) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ARENA_H);
        ctx.stroke();
      }
      for (let y = 0; y <= ARENA_H; y += 65) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(ARENA_W, y);
        ctx.stroke();
      }

      // Carved Imperial Dragon Ring
      const t = g ? g.time : performance.now() * 0.001;
      ctx.save();
      ctx.translate(ARENA_W / 2, ARENA_H / 2);
      ctx.rotate(t * 0.08);
      ctx.strokeStyle = 'rgba(232, 180, 80, 0.13)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 155, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([12, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, 210, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      if (!g) {
        const img = badgeImgCacheRef.current[selectedBadge.id];
        const fx = selectedFx;
        const cx = ARENA_W / 2;
        const cy = ARENA_H / 2;
        const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 138);
        glow.addColorStop(0, fx.glowRgba);
        glow.addColorStop(0.55, fx.outerRgba);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, 138, 0, Math.PI * 2);
        ctx.fill();
        if (img && img.complete && img.naturalWidth > 0) {
          const floatY = Math.sin(t * 2.4) * 7;
          const aspect = img.naturalWidth / img.naturalHeight;
          const maxDim = 138;
          const dw = aspect >= 1 ? maxDim : maxDim * aspect;
          const dh = aspect >= 1 ? maxDim / aspect : maxDim;
          ctx.drawImage(img, cx - dw / 2, cy - dh / 2 + floatY, dw, dh);
        }
        ctx.restore();
        return;
      }

      const p = g.player;

      // Phoenix Fire Pools
      g.firePools.forEach((fp) => {
        const a = Math.min(1, fp.life / fp.maxLife);
        const grad = ctx.createRadialGradient(fp.x, fp.y, 4, fp.x, fp.y, fp.r);
        grad.addColorStop(0, `rgba(255, 224, 110, ${0.55 * a})`);
        grad.addColorStop(0.5, `rgba(255, 92, 28, ${0.42 * a})`);
        grad.addColorStop(1, 'rgba(180, 20, 10, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fp.x, fp.y, fp.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // DISCOVERABLE JADE HP SHRINES, IMPERIAL TREASURE CHESTS & DRAGON CRYSTALS!
      g.finds.forEach((f) => {
        ctx.save();
        const bob = Math.sin(f.pulse) * 4;
        const ringR = f.r + 12 + Math.sin(f.pulse * 1.5) * 6;

        // Luminous floor beacon
        const fg = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, ringR + 14);
        fg.addColorStop(0, f.glow);
        fg.addColorStop(0.55, 'rgba(0,0,0,0.08)');
        fg.addColorStop(1, 'transparent');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(f.x, f.y, ringR + 14, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing discovery ring
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.arc(f.x, f.y, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Core Emblem
        ctx.globalAlpha = 1;
        ctx.translate(f.x, f.y + bob);
        ctx.shadowBlur = 18;
        ctx.shadowColor = f.color;

        if (f.kind === 'hp-shrine') {
          // Jade Lotus Shrine (+ Cross)
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 17, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#a7f3d0';
          ctx.fillRect(-3.5, -9, 7, 18);
          ctx.fillRect(-9, -3.5, 18, 7);
        } else if (f.kind === 'chest') {
          // Imperial Golden Chest
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#ffd86b';
          ctx.lineWidth = 2.5;
          ctx.fillRect(-15, -11, 30, 22);
          ctx.strokeRect(-15, -11, 30, 22);
          ctx.fillStyle = '#ffd86b';
          ctx.fillRect(-15, -2, 30, 4);
          ctx.fillRect(-4, -5, 8, 9);
        } else {
          // Dragon Fury Crystal Diamond
          ctx.fillStyle = '#f97316';
          ctx.strokeStyle = '#fff3c4';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -17);
          ctx.lineTo(13, 0);
          ctx.lineTo(0, 17);
          ctx.lineTo(-13, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Crisp floating FIND label
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#000000';
        ctx.font = '800 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(f.label, 0, -24);
        ctx.restore();

        // Directional pointer near player so you always spot shrines/chests instantly!
        const d = Math.hypot(f.x - p.x, f.y - p.y);
        if (d > 140) {
          const ang = Math.atan2(f.y - p.y, f.x - p.x);
          const px = p.x + Math.cos(ang) * 58;
          const py = p.y + Math.sin(ang) * 58;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang);
          ctx.fillStyle = f.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = f.color;
          ctx.beginPath();
          ctx.moveTo(9, 0);
          ctx.lineTo(-5, -5);
          ctx.lineTo(-2, 0);
          ctx.lineTo(-5, 5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });

      // Shockwaves
      g.shockwaves.forEach((sw) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = sw.lineWidth;
        ctx.shadowBlur = 16;
        ctx.shadowColor = sw.color;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // XP Orbs
      g.orbs.forEach((orb) => {
        ctx.save();
        const col = orb.isGold ? '#ffd86b' : '#2ee69a';
        ctx.shadowBlur = 12;
        ctx.shadowColor = col;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.isGold ? 6.4 : 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(orb.x - 1.5, orb.y - 1.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Metaverse Astral Beam
      if (p.laserLevel > 0) {
        const beamLen = 225 + p.laserLevel * 35;
        const ex = p.x + Math.cos(p.laserAngle) * beamLen;
        const ey = p.y + Math.sin(p.laserAngle) * beamLen;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
        ctx.lineWidth = 14 + p.laserLevel * 2;
        ctx.shadowBlur = 22;
        ctx.shadowColor = '#c084fc';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.restore();
      }

      // Dash Afterimages
      const champImg = badgeImgCacheRef.current[g.badge.id];
      g.afterimages.forEach((ai) => {
        ctx.save();
        ctx.globalAlpha = ai.alpha * 0.55;
        if (champImg && champImg.complete && champImg.naturalWidth > 0) {
          const aspect = champImg.naturalWidth / champImg.naturalHeight;
          const sz = 62;
          const dw = aspect >= 1 ? sz : sz * aspect;
          const dh = aspect >= 1 ? sz / aspect : sz;
          ctx.drawImage(champImg, ai.x - dw / 2, ai.y - dh / 2, dw, dh);
        }
        ctx.restore();
      });

      // Player Rarity Aura
      ctx.save();
      const auraR = (p.hasteTimer > 0 ? 64 : 54) + Math.sin(t * 5.5) * 4;
      const auraGrad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, auraR);
      auraGrad.addColorStop(0, p.hasteTimer > 0 ? 'rgba(255,155,48,0.95)' : g.fx.glowRgba);
      auraGrad.addColorStop(0.55, g.fx.outerRgba);
      auraGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, auraR, 0, Math.PI * 2);
      ctx.fill();

      if (p.aegisCharges > 0) {
        ctx.strokeStyle = 'rgba(255, 224, 118, 0.85)';
        ctx.lineWidth = 2.5 + p.aegisCharges;
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#ffd55e';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 38, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Orbiting Dragon Blades
      if (p.orbitBlades > 0) {
        const orbitR = 78;
        for (let i = 0; i < p.orbitBlades; i++) {
          const ang = p.orbitAngle + (Math.PI * 2 * i) / p.orbitBlades;
          const bx = p.x + Math.cos(ang) * orbitR;
          const by = p.y + Math.sin(ang) * orbitR;
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(ang + Math.PI / 2);
          ctx.shadowBlur = 14;
          ctx.shadowColor = '#ffaa2b';
          ctx.fillStyle = '#ffe588';
          ctx.beginPath();
          ctx.moveTo(0, -14);
          ctx.lineTo(6, 4);
          ctx.lineTo(0, 12);
          ctx.lineTo(-6, 4);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      // Draw Player's REAL 3D Badge PNG
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.tilt);
      if (p.invuln > 0 && Math.floor(t * 18) % 2 === 0) ctx.globalAlpha = 0.65;
      if (champImg && champImg.complete && champImg.naturalWidth > 0) {
        const aspect = champImg.naturalWidth / champImg.naturalHeight;
        const maxDim = 68;
        const dw = aspect >= 1 ? maxDim : maxDim * aspect;
        const dh = aspect >= 1 ? maxDim / aspect : maxDim;
        ctx.shadowBlur = 18;
        ctx.shadowColor = g.fx.primary;
        ctx.drawImage(champImg, -dw / 2, -dh / 2, dw, dh);
      } else {
        ctx.fillStyle = g.fx.primary;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Micro HP bar below badge
      const hpRatio = Math.max(0, p.hp / p.maxHp);
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(p.x - 26, p.y + 34, 52, 5);
      ctx.fillStyle = hpRatio > 0.35 ? '#4ade80' : '#ef4444';
      ctx.fillRect(p.x - 26, p.y + 34, 52 * hpRatio, 5);

      // Enemies + Lock-On Reticle + Boss Telegraph
      g.enemies.forEach((en) => {
        ctx.save();
        ctx.translate(en.x, en.y);

        // Boss Attack Telegraph Warning Ring!
        if (en.isBoss && en.telegraph > 0) {
          ctx.save();
          ctx.strokeStyle = `rgba(255, 68, 68, ${0.4 + en.telegraph * 0.55})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, en.r + 36 * (1 - en.telegraph), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Subtle golden target lock-on brackets on nearest enemy
        if (en.id === g.targetId) {
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 216, 107, 0.52)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.arc(0, 0, en.r + 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        const col = en.hitFlash > 0 ? '#ffffff' : en.slowTimer > 0 ? '#67e8f9' : en.color;

        if (en.isBoss) {
          ctx.shadowBlur = 28;
          ctx.shadowColor = en.color;
          ctx.rotate(en.spin);
          ctx.strokeStyle = col;
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const a = (Math.PI * 2 * s) / 8;
            const rr = s % 2 === 0 ? en.r + 6 : en.r - 10;
            if (s === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
            else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
          }
          ctx.closePath();
          ctx.fillStyle = en.hitFlash > 0 ? 'rgba(255,255,255,0.9)' : 'rgba(24, 8, 12, 0.92)';
          ctx.fill();
          ctx.stroke();
          ctx.rotate(-en.spin * 2);
          ctx.fillStyle = en.accent;
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fill();
        } else if (en.type === 'golem') {
          ctx.rotate(en.spin * 0.4);
          ctx.shadowBlur = 12;
          ctx.shadowColor = col;
          ctx.fillStyle = '#24140b';
          ctx.strokeStyle = col;
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const a = (Math.PI * 2 * s) / 6;
            if (s === 0) ctx.moveTo(Math.cos(a) * en.r, Math.sin(a) * en.r);
            else ctx.lineTo(Math.cos(a) * en.r, Math.sin(a) * en.r);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (en.type === 'lancer') {
          ctx.rotate(Math.atan2(p.y - en.y, p.x - en.x));
          ctx.shadowBlur = 12;
          ctx.shadowColor = col;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(en.r + 4, 0);
          ctx.lineTo(-en.r, -en.r * 0.72);
          ctx.lineTo(-en.r * 0.45, 0);
          ctx.lineTo(-en.r, en.r * 0.72);
          ctx.closePath();
          ctx.fill();
        } else if (en.type === 'archer') {
          ctx.rotate(en.spin);
          ctx.shadowBlur = 14;
          ctx.shadowColor = col;
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.5;
          ctx.fillStyle = '#1e0b2b';
          ctx.beginPath();
          ctx.rect(-en.r * 0.78, -en.r * 0.78, en.r * 1.56, en.r * 1.56);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = en.accent;
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.shadowBlur = 14;
          ctx.shadowColor = col;
          const wg = ctx.createRadialGradient(0, 0, 2, 0, 0, en.r);
          wg.addColorStop(0, '#fff4d4');
          wg.addColorStop(0.45, col);
          wg.addColorStop(1, 'rgba(60, 10, 5, 0.2)');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.arc(0, 0, en.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (!en.isBoss && en.hp < en.maxHp) {
          ctx.fillStyle = 'rgba(0,0,0,0.65)';
          ctx.fillRect(en.x - 16, en.y - en.r - 9, 32, 3.5);
          ctx.fillStyle = '#ff6b4a';
          ctx.fillRect(en.x - 16, en.y - en.r - 9, 32 * Math.max(0, en.hp / en.maxHp), 3.5);
        }
      });

      // Chain Lightning
      g.lightningArcs.forEach((arc) => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, arc.life * 4.5);
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 16;
        ctx.shadowColor = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(arc.x1, arc.y1);
        ctx.lineTo((arc.x1 + arc.x2) / 2 + (Math.random() - 0.5) * 26, (arc.y1 + arc.y2) / 2 + (Math.random() - 0.5) * 26);
        ctx.lineTo(arc.x2, arc.y2);
        ctx.stroke();
        ctx.restore();
      });

      // Player Bullets
      g.bullets.forEach((b) => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(Math.atan2(b.vy, b.vx));
        ctx.shadowBlur = 14;
        ctx.shadowColor = b.color;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.r * 1.9, b.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = b.core;
        ctx.beginPath();
        ctx.ellipse(2, 0, b.r * 0.9, b.r * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Enemy Bullets
      g.enemyBullets.forEach((eb) => {
        ctx.save();
        ctx.shadowBlur = 14;
        ctx.shadowColor = eb.color;
        ctx.fillStyle = eb.color;
        ctx.beginPath();
        ctx.arc(eb.x, eb.y, eb.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff5f5';
        ctx.beginPath();
        ctx.arc(eb.x, eb.y, eb.r * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Particles
      g.particles.forEach((pt) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Popups
      g.popups.forEach((pop) => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, pop.life * 1.8);
        ctx.font = `700 ${pop.size}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      });

      if (g.ultFlash > 0) {
        ctx.fillStyle = `rgba(255, 224, 128, ${g.ultFlash * 0.35})`;
        ctx.fillRect(0, 0, ARENA_W, ARENA_H);
      }
      if (g.damageFlash > 0) {
        ctx.fillStyle = `rgba(220, 38, 38, ${g.damageFlash * 0.28})`;
        ctx.fillRect(0, 0, ARENA_W, ARENA_H);
      }

      ctx.restore();
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      update(dt);
      draw();

      hudTick += dt;
      if (hudTick >= 0.08 && engineRef.current) {
        hudTick = 0;
        const g = engineRef.current;
        const p = g.player;
        const boss = g.enemies.find((e) => e.isBoss);
        setHud({
          hp: Math.ceil(p.hp),
          maxHp: p.maxHp,
          xp: p.xp,
          xpNext: p.xpNext,
          level: p.level,
          wave: g.wave,
          score: Math.round(g.score),
          slain: g.slain,
          shrinesFound: g.shrinesFound,
          activeFinds: g.finds.length,
          combo: g.combo,
          maxCombo: g.maxCombo,
          fury: Math.min(100, Math.floor(p.fury)),
          hasteLeft: p.hasteTimer > 0 ? p.hasteTimer.toFixed(1) : 0,
          dashReady: p.dashTimer <= 0 ? 1 : Math.max(0, 1 - p.dashTimer / p.dashCd),
          aegis: p.aegisCharges,
          boss: boss ? { name: boss.name, hp: Math.max(0, Math.ceil(boss.hp)), maxHp: boss.maxHp } : null,
          banner: g.bannerTimer > 0 ? g.banner : '',
          relicIds: [...p.relicIds],
        });
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [selectedBadge, selectedFx, finishRun, checkLiveAchievementUnlocks]);

  const updateCanvasPointer = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    pointerRef.current.x = ((clientX - rect.left) / rect.width) * ARENA_W;
    pointerRef.current.y = ((clientY - rect.top) / rect.height) * ARENA_H;
  };

  const nextLockedBadge = useMemo(
    () => ALL_BADGES.find((b) => (badgeProgress[b.id] ?? 100) < 100),
    [badgeProgress]
  );

  // Claimable achievements right now
  const claimableAchievements = useMemo(
    () => liveAchievements.filter((a) => a.isComplete && !claimedQuests.includes(a.id)),
    [liveAchievements, claimedQuests]
  );

  // Top 3 active/claimable arena achievements for the live mission bar below the game
  const spotlightAchievements = useMemo(() => {
    const ready = liveAchievements.filter((a) => a.isComplete && !claimedQuests.includes(a.id));
    const inProg = liveAchievements
      .filter((a) => !a.isComplete)
      .sort((a, b) => b.pct - a.pct);
    return [...ready, ...inProg].slice(0, 3);
  }, [liveAchievements, claimedQuests]);

  return (
    <div className="space-y-4">
      {/* TOP HEADER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#e6a832]/15 text-[#ffd978] text-[11px] font-bold uppercase tracking-wider">
              <Flame size={13} weight="fill" /> Dragon Trials • Live Achievements
            </span>
            <span className="text-[11.5px] text-[#baa68a]">
              Find Jade HP Shrines &amp; Chests • Earn XP, Points &amp; Unlock Badges
            </span>
          </div>
          <h2 className="mt-1 font-serif-display text-[26px] sm:text-[32px] font-bold text-gold-bright leading-tight">
            Dragon Trials — Relic Arena
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3.5 py-2 rounded-xl bg-[#16100d]/90 text-right">
            <div className="text-[10px] uppercase tracking-wider text-[#a99476]">Best Score</div>
            <div className="text-[15px] font-bold text-[#ffd978] tabular-nums">
              {(arenaStats.bestScore || 0).toLocaleString()}
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#16100d]/90 text-right">
            <div className="text-[10px] uppercase tracking-wider text-[#a99476]">Best Wave</div>
            <div className="text-[15px] font-bold text-[#fff3d6] tabular-nums">
              Wave {Math.max(1, arenaStats.bestWave || 1)}
            </div>
          </div>
          <button
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute Combat SFX' : 'Enable Combat SFX'}
            className="w-10 h-10 rounded-xl bg-[#1a1310] hover:bg-[#261c17] text-[#f0cc7c] flex items-center justify-center transition-colors cursor-pointer"
          >
            {soundEnabled ? <SpeakerHigh size={18} weight="duotone" /> : <SpeakerSlash size={18} weight="duotone" />}
          </button>
        </div>
      </div>

      {/* MAIN GAME STAGE */}
      <div className="relative rounded-2xl overflow-hidden bg-[#090605] shadow-[0_20px_60px_rgba(0,0,0,0.82)]">
        {/* LIVE MID-BATTLE ACHIEVEMENT UNLOCKED TOAST */}
        {liveAchieveToast && (
          <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-xl bg-gradient-to-r from-[#2c1b0c]/95 via-[#432910]/95 to-[#2c1b0c]/95 border border-[#ffd86b]/70 shadow-[0_0_28px_rgba(255,204,72,0.55)] flex items-center gap-2.5 animate-bounce">
            <Trophy size={18} weight="fill" className="text-[#ffd86b]" />
            <div className="text-left">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#ffd86b]">
                Achievement Ready to Claim!
              </div>
              <div className="text-[12.5px] font-bold text-[#fff8e6]">
                {liveAchieveToast.title} ({liveAchieveToast.reward})
              </div>
            </div>
          </div>
        )}

        {/* LIVE COMBAT HUD OVERLAY */}
        {(phase === 'playing' || phase === 'paused' || phase === 'levelup') && (
          <>
            <div className="pointer-events-none absolute top-0 inset-x-0 z-20 p-3 sm:p-4 flex flex-wrap items-start justify-between gap-3">
              {/* Left: Champion HP, XP & Level */}
              <div className="flex items-center gap-3 bg-[#100b09]/82 backdrop-blur-md px-3.5 py-2 rounded-xl min-w-[235px]">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center">
                  <BadgeArtwork badge={selectedBadge} normalizeScale={true} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-[11.5px] font-bold">
                    <span className="text-[#fff3da] truncate">{selectedBadge.name}</span>
                    <span className="text-[#ffd86b] shrink-0">Lv.{hud.level}</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full rounded-full bg-black/70 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-150"
                      style={{
                        width: `${Math.max(0, Math.min(100, (hud.hp / hud.maxHp) * 100))}%`,
                        background:
                          hud.hp / hud.maxHp > 0.35
                            ? 'linear-gradient(90deg, #16a34a, #4ade80)'
                            : 'linear-gradient(90deg, #b91c1c, #f87171)',
                      }}
                    />
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-[10px] text-[#cbb698]">
                    <span className="inline-flex items-center gap-1">
                      <Heart size={10} weight="fill" className="text-[#f87171]" /> {hud.hp}/{hud.maxHp}
                    </span>
                    {hud.hasteLeft > 0 ? (
                      <span className="text-[#fb923c] font-bold">HASTE {hud.hasteLeft}s</span>
                    ) : hud.aegis > 0 ? (
                      <span className="text-[#ffe082] font-semibold">Aegis x{hud.aegis}</span>
                    ) : (
                      <span className="text-[#4ade80]">Found: {hud.shrinesFound}</span>
                    )}
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-black/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0ea5e9] via-[#38bdf8] to-[#a5f3fc] transition-all duration-150"
                      style={{ width: `${Math.min(100, (hud.xp / hud.xpNext) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Center: Wave, Score & Boss Bar */}
              <div className="flex flex-col items-center gap-1.5 mx-auto">
                <div className="px-4 py-1.5 rounded-full bg-[#120c09]/85 backdrop-blur-md flex items-center gap-3 text-[12px] font-bold">
                  <span className="text-[#ffd86b]">WAVE {hud.wave}</span>
                  <span className="text-[#7c6950]">•</span>
                  <span className="text-[#fff3da] tabular-nums">{hud.score.toLocaleString()} PTS</span>
                  {hud.combo >= 3 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#ff6b35]/25 text-[#ffb703] text-[11px] font-extrabold animate-pulse">
                      {hud.combo}x COMBO!
                    </span>
                  )}
                </div>

                {hud.boss && (
                  <div className="w-[260px] sm:w-[340px] bg-[#1a0909]/90 px-3 py-1.5 rounded-xl shadow-[0_0_24px_rgba(239,68,68,0.4)]">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#fca5a5]">
                      <span className="truncate">{hud.boss.name}</span>
                      <span className="tabular-nums">{hud.boss.hp} HP</span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-black/80 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#dc2626] via-[#f97316] to-[#fde047]"
                        style={{ width: `${(hud.boss.hp / hud.boss.maxHp) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {hud.banner && (
                  <div className="px-4 py-1 rounded-full bg-gradient-to-r from-transparent via-[#d4a44c]/30 to-transparent text-[#fff4ce] font-serif-display text-[13.5px] font-bold tracking-[0.08em] drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                    {hud.banner}
                  </div>
                )}
              </div>

              {/* Right: Slain & Pause */}
              <div className="pointer-events-auto flex items-center gap-2">
                <div className="hidden sm:block px-3 py-1.5 rounded-xl bg-[#100b09]/82 backdrop-blur-md text-[11.5px] font-semibold text-[#d9c7ad]">
                  Slain: <strong className="text-[#ffd86b] tabular-nums">{hud.slain}</strong>
                </div>
                <button
                  onClick={() => setPhase((prev) => (prev === 'paused' ? 'playing' : 'paused'))}
                  className="w-9 h-9 rounded-xl bg-[#140e0c]/90 hover:bg-[#241914] text-[#f5d588] flex items-center justify-center cursor-pointer"
                  title="Pause (P)"
                >
                  {phase === 'paused' ? <Play size={16} weight="fill" /> : <Pause size={16} weight="fill" />}
                </button>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="pointer-events-none absolute bottom-3 inset-x-3 sm:inset-x-4 z-20 flex flex-wrap items-end justify-between gap-2">
              <div className="flex items-center gap-1.5 bg-[#100b09]/78 backdrop-blur-md px-2.5 py-1.5 rounded-xl">
                <span className="text-[10px] uppercase tracking-wider text-[#b39d7f] font-semibold mr-1">
                  Relics
                </span>
                {hud.relicIds.length === 0 ? (
                  <span className="text-[11px] text-[#7a6955]">Level up or find chests!</span>
                ) : (
                  hud.relicIds.slice(-6).map((rid, idx) => {
                    const rb = ALL_BADGES.find((b) => b.id === rid);
                    return rb ? (
                      <div key={`${rid}-${idx}`} className="w-7 h-7" title={rb.name}>
                        <BadgeArtwork badge={rb} normalizeScale={false} />
                      </div>
                    ) : null;
                  })
                )}
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  onClick={triggerDash}
                  disabled={hud.dashReady < 1}
                  className={`px-3.5 py-2 rounded-xl text-[12px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    hud.dashReady >= 1
                      ? 'bg-[#221914]/92 text-[#ffe59e] hover:bg-[#33241a] shadow-[0_0_14px_rgba(240,185,72,0.3)]'
                      : 'bg-[#120d0b]/80 text-[#7d6c58]'
                  }`}
                >
                  <Lightning size={15} weight="fill" />
                  <span>Dash [SPACE]</span>
                </button>

                <button
                  onClick={triggerUltimate}
                  disabled={hud.fury < 100}
                  className={`relative overflow-hidden px-4 py-2 rounded-xl text-[12px] font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                    hud.fury >= 100
                      ? 'btn-gold-cta animate-pulse shadow-[0_0_24px_rgba(255,196,64,0.75)]'
                      : 'bg-[#140e0b]/88 text-[#9e896e]'
                  }`}
                >
                  <Flame size={15} weight="fill" />
                  <span>{hud.fury >= 100 ? 'DRAGON NOVA [E]!' : `Fury ${hud.fury}%`}</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* 60FPS HTML5 CANVAS */}
        <canvas
          ref={canvasRef}
          width={ARENA_W}
          height={ARENA_H}
          onContextMenu={(e) => {
            e.preventDefault();
            triggerUltimate();
          }}
          onMouseDown={(e) => {
            if (e.button === 0) {
              pointerRef.current.active = true;
              updateCanvasPointer(e);
            }
          }}
          onMouseMove={(e) => {
            if (pointerRef.current.active) updateCanvasPointer(e);
          }}
          onMouseUp={() => {
            pointerRef.current.active = false;
          }}
          onMouseLeave={() => {
            pointerRef.current.active = false;
          }}
          onTouchStart={(e) => {
            pointerRef.current.active = true;
            updateCanvasPointer(e);
          }}
          onTouchMove={(e) => {
            updateCanvasPointer(e);
          }}
          onTouchEnd={() => {
            pointerRef.current.active = false;
          }}
          className="block w-full aspect-[1040/600] select-none touch-none cursor-crosshair"
        />

        {/* ==================== LOBBY OVERLAY ==================== */}
        {phase === 'lobby' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-between p-4 sm:p-6 bg-gradient-to-b from-[#0b0706]/82 via-[#0b0706]/42 to-[#0b0706]/94 text-center">
            <div className="space-y-1">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
                style={{ background: `${selectedFx.outerRgba}`, color: selectedFx.core }}
              >
                <Sparkle size={12} weight="fill" />
                {selectedBadge.rarity} Champion • {champProfile.archetype}
              </span>
              <h3 className="font-serif-display text-[26px] sm:text-[34px] font-bold text-[#fff6df] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                {selectedBadge.name}
              </h3>
              <p className="text-[12px] sm:text-[13px] text-[#e7d3b0]">
                Weapon: <strong className="text-[#ffd86b]">{champProfile.weaponName}</strong> • HP {champProfile.hp} • DMG {champProfile.damage} • Crit {Math.round(champProfile.critChance * 100)}%
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 mt-auto">
              {/* 3 Launch-Ready Difficulty Tiers */}
              <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#130d0b]/90">
                {DIFFICULTIES.map((d) => {
                  const active = d.id === difficultyId;
                  return (
                    <button
                      key={d.id}
                      onClick={() => {
                        playSealClick(soundEnabled);
                        setDifficultyId(d.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-[11.5px] font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2a1d14] text-[#fff4de] shadow-[inset_0_0_0_1px_rgba(255,216,107,0.55)]'
                          : 'text-[#a89378] hover:text-[#f0dfc4]'
                      }`}
                    >
                      <span>{d.label}</span>
                      <span
                        className="ml-1.5 text-[10px] font-semibold"
                        style={{ color: active ? d.accent : '#8d7a62' }}
                      >
                        {d.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={startNewRun}
                className="btn-gold-cta inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-[15.5px] font-extrabold tracking-[0.03em] shadow-[0_0_32px_rgba(246,196,74,0.55)] cursor-pointer"
              >
                <Sword size={20} weight="fill" />
                <span>ENTER DRAGON TRIALS ({activeDifficulty.label.toUpperCase()})</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11.5px] text-[#cbb697]">
                <span><strong className="text-[#ffe4a0]">WASD / Drag</strong> Move</span>
                <span><strong className="text-[#ffe4a0]">SPACE</strong> Dash</span>
                <span><strong className="text-[#ffe4a0]">E / Right-Click</strong> Dragon Nova</span>
                <span className="text-[#4ade80]">Follow arrows to <strong>FIND HP Shrines &amp; Chests</strong>!</span>
                {nextLockedBadge && (
                  <span className="text-[#7dd3fc]">
                    Next unlock: <strong>{nextLockedBadge.name}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== PAUSE OVERLAY ==================== */}
        {phase === 'paused' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-black/72 backdrop-blur-sm">
            <h3 className="font-serif-display text-[32px] font-bold text-gold-bright">
              Trials Paused
            </h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPhase('playing')}
                className="btn-gold-cta inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[14px] font-bold cursor-pointer"
              >
                <Play size={16} weight="fill" /> Resume Battle
              </button>
              <button
                onClick={() => setPhase('lobby')}
                className="px-5 py-2.5 rounded-xl bg-[#1f1612] hover:bg-[#2d201a] text-[#e8d5b8] text-[14px] font-semibold cursor-pointer"
              >
                Change Badge
              </button>
            </div>
          </div>
        )}

        {/* ==================== LEVEL-UP RELIC DRAFT OVERLAY ==================== */}
        {phase === 'levelup' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 sm:p-6 bg-[#0a0605]/86 backdrop-blur-md">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#ffd86b]/20 text-[#ffe494] text-[11px] font-bold uppercase tracking-widest">
                <Crown size={13} weight="fill" /> Level {hud.level} Ascended!
              </span>
              <h3 className="mt-1 font-serif-display text-[24px] sm:text-[30px] font-bold text-gold-bright">
                Choose an Imperial Badge Blessing
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-[820px] w-full">
              {draftChoices.map((relic) => {
                const rfx = getRarityFx(relic.badge.rarity);
                return (
                  <button
                    key={relic.id}
                    onClick={() => handlePickRelic(relic)}
                    className="group relative flex flex-col items-center text-center p-4 rounded-2xl bg-[#17110e]/95 hover:bg-[#221813] transition-all duration-250 hover:-translate-y-1.5 cursor-pointer"
                    style={{
                      boxShadow: `0 12px 30px rgba(0,0,0,0.75), inset 0 1px 0 ${rfx.glowRgba}`,
                    }}
                  >
                    <div className="relative w-24 h-24 flex items-center justify-center overflow-visible">
                      <div
                        className="pointer-events-none absolute inset-0 rounded-full blur-xl opacity-65 group-hover:opacity-100 transition-opacity"
                        style={{
                          background: `radial-gradient(circle, ${rfx.glowRgba} 0%, transparent 72%)`,
                        }}
                      />
                      <div className="relative z-10 w-full h-full transition-transform duration-300 group-hover:scale-115">
                        <BadgeArtwork badge={relic.badge} />
                      </div>
                    </div>

                    <span
                      className="mt-2 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider"
                      style={{ background: rfx.outerRgba, color: rfx.core }}
                    >
                      {relic.shortTag}
                    </span>

                    <h4 className="mt-1.5 font-serif-display text-[16px] font-bold text-[#fff4de]">
                      {relic.title}
                    </h4>
                    <p className="mt-1 text-[11.5px] leading-snug text-[#c7b497]">
                      {relic.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== GAME OVER / REWARDS OVERLAY ==================== */}
        {phase === 'gameover' && runSummary && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-5 bg-[#0a0605]/88 backdrop-blur-md text-center">
            <div className="max-w-[580px] w-full space-y-3.5">
              <div>
                {runSummary.isNewBest && (
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#ffd86b]/25 text-[#ffe699] text-[11px] font-extrabold uppercase tracking-wider mb-1">
                    <Trophy size={13} weight="fill" /> New Dynasty Record!
                  </span>
                )}
                <h3 className="font-serif-display text-[28px] sm:text-[34px] font-bold text-gold-bright">
                  Imperial Trial Complete
                </h3>
                <p className="text-[12.5px] text-[#cbb697]">
                  <strong className="text-[#fff3da]">{runSummary.badge.name}</strong> ({runSummary.difficultyLabel}) • Wave {runSummary.wave}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="rounded-xl bg-[#18110e]/95 p-2.5">
                  <div className="text-[10px] uppercase text-[#a38e72]">Final Score</div>
                  <div className="text-[17px] font-bold text-[#ffd86b] tabular-nums">
                    {runSummary.score.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-xl bg-[#18110e]/95 p-2.5">
                  <div className="text-[10px] uppercase text-[#a38e72]">Foes Slain</div>
                  <div className="text-[17px] font-bold text-[#fff3da] tabular-nums">
                    {runSummary.slain}
                  </div>
                </div>
                <div className="rounded-xl bg-[#18110e]/95 p-2.5">
                  <div className="text-[10px] uppercase text-[#a38e72]">Shrines Found</div>
                  <div className="text-[17px] font-bold text-[#4ade80] tabular-nums">
                    {runSummary.shrinesFound}
                  </div>
                </div>
                <div className="rounded-xl bg-[#18110e]/95 p-2.5">
                  <div className="text-[10px] uppercase text-[#a38e72]">Max Combo</div>
                  <div className="text-[17px] font-bold text-[#fb923c] tabular-nums">
                    {runSummary.maxCombo}x
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-r from-[#24180f]/95 via-[#2e1e12]/95 to-[#24180f]/95 p-3 flex flex-wrap items-center justify-center gap-4 text-[12px]">
                <span className="text-[#ffe494] font-bold">
                  +{runSummary.earnedXp.toLocaleString()} Profile XP
                </span>
                <span className="text-[#4ade80] font-bold">
                  +{runSummary.earnedPoints.toLocaleString()} Empire Points
                </span>
                <span className="text-[#7dd3fc] font-bold">
                  +{runSummary.trialBoost}% Locked Badge Trial
                </span>
              </div>

              {/* Direct Achievement Claim Banner Right Inside Game Over! */}
              {claimableAchievements.length > 0 && (
                <div className="rounded-xl bg-[#261a0e]/95 border border-[#ffd86b]/40 p-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-left">
                    <Gift size={18} weight="fill" className="text-[#ffd86b] shrink-0" />
                    <span className="text-[12.5px] font-bold text-[#fff4de]">
                      {claimableAchievements.length} Achievement Reward{claimableAchievements.length > 1 ? 's' : ''} Unlocked!
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      claimableAchievements.forEach((a) => onClaimQuest?.(a));
                    }}
                    className="btn-gold-cta px-3.5 py-1.5 rounded-lg text-[12px] font-extrabold cursor-pointer"
                  >
                    Claim All Now
                  </button>
                </div>
              )}

              <div className="flex items-center justify-center gap-3 pt-1 flex-wrap">
                <button
                  onClick={startNewRun}
                  className="btn-gold-cta inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[14px] font-extrabold cursor-pointer"
                >
                  <ArrowClockwise size={17} weight="bold" /> Play Again
                </button>
                <button
                  onClick={() => setPhase('lobby')}
                  className="px-4 py-2.5 rounded-xl bg-[#1f1612] hover:bg-[#2d201a] text-[#efe0c8] text-[13.5px] font-semibold cursor-pointer"
                >
                  Switch Badge
                </button>
                {onNavigateAchievements && (
                  <button
                    onClick={onNavigateAchievements}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1a1410] hover:bg-[#261c15] text-[#ffd978] text-[13.5px] font-semibold cursor-pointer"
                  >
                    <Star size={15} weight="fill" /> Achievements
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LIVE CONNECTED ACHIEVEMENT MISSIONS STRIP */}
      <section className="imperial-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={18} weight="duotone" className="text-[#ffd86b]" />
            <h3 className="font-serif-display text-[17.5px] font-semibold text-[#f8e6c2]">
              Live Arena Achievements &amp; Rewards
            </h3>
            {claimableAchievements.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#ffd86b]/20 text-[#ffe699] text-[10.5px] font-bold">
                {claimableAchievements.length} Ready to Claim
              </span>
            )}
          </div>
          {onNavigateAchievements && (
            <button
              onClick={onNavigateAchievements}
              className="text-[12px] font-semibold text-[#e7c478] hover:text-[#fff1c7] cursor-pointer"
            >
              View All {liveAchievements.length} Achievements →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {spotlightAchievements.map((ach) => {
            const isClaimed = claimedQuests.includes(ach.id);
            return (
              <div
                key={ach.id}
                className="rounded-xl bg-[#140e0c]/90 p-3 flex items-center gap-3"
              >
                <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                  <BadgeArtwork badge={ach.badge} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12.5px] font-bold text-[#fff3da] truncate">
                      {ach.title}
                    </span>
                    <span className="text-[10.5px] font-bold text-[#ffd86b] shrink-0">
                      {ach.reward}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#a9967c] truncate">{ach.detail}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-[#241b16] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f1c462] to-[#fff0b3]"
                        style={{ width: `${ach.pct}%` }}
                      />
                    </div>
                    {ach.isComplete && !isClaimed ? (
                      <button
                        onClick={() => onClaimQuest?.(ach)}
                        className="btn-gold-cta px-2.5 py-0.5 rounded-md text-[10.5px] font-extrabold cursor-pointer shrink-0"
                      >
                        Claim
                      </button>
                    ) : (
                      <span className="text-[10.5px] text-[#cbb697] tabular-nums shrink-0">
                        {ach.progress}/{ach.target}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CHAMPION BADGE SELECTOR BAR (ALL 61 GENERATED 3D BADGES PLAYABLE!) */}
      <section className="imperial-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
          <div>
            <h3 className="font-serif-display text-[19px] font-semibold text-[#f8e6c2]">
              Select Your Playable Badge Champion
            </h3>
            <p className="text-[12px] text-[#b4a084]">
              Every rarity grants a distinct weapon &amp; combat style — pick any of your 61 3D badges to fight with!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {['Featured', 'Mythic', 'Legendary', 'Epic', 'Rare', 'Uncommon', 'Common', 'All'].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    playSealClick(soundEnabled);
                    setPickerFilter(tab);
                  }}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-semibold transition-all cursor-pointer ${
                    pickerFilter === tab
                      ? 'bg-gradient-to-b from-[#e6b34e] to-[#b5741d] text-[#1a0e05]'
                      : 'bg-[#1a1310] text-[#cbb79b] hover:text-[#fff3da] hover:bg-[#261c17]'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 max-h-[240px] overflow-y-auto pr-1">
          {pickerBadges.map((b) => {
            const isPicked = b.id === selectedBadge.id;
            const bfx = getRarityFx(b.rarity);
            return (
              <button
                key={b.id}
                onClick={() => {
                  playSealClick(soundEnabled);
                  setSelectedBadgeId(b.id);
                  if (phase === 'playing') setPhase('lobby');
                }}
                className={`group relative flex flex-col items-center p-1.5 rounded-xl transition-all cursor-pointer ${
                  isPicked ? 'bg-[#2a1e16]/90' : 'hover:bg-white/[0.03]'
                }`}
                style={
                  isPicked
                    ? { boxShadow: `0 0 18px ${bfx.outerRgba}, inset 0 0 0 1.5px ${bfx.primary}` }
                    : undefined
                }
                title={`${b.name} (${b.rarity})`}
              >
                {isPicked && (
                  <span className="absolute top-1 right-1 z-20 w-4 h-4 rounded-full bg-[#ffd86b] text-[#1a0e05] flex items-center justify-center">
                    <Check size={10} weight="bold" />
                  </span>
                )}
                <div className="relative w-14 h-14 flex items-center justify-center overflow-visible">
                  <div
                    className="pointer-events-none absolute inset-1 rounded-full blur-md opacity-45 group-hover:opacity-95 transition-opacity"
                    style={{ background: `radial-gradient(circle, ${bfx.glowRgba}, transparent 72%)` }}
                  />
                  <div className="relative z-10 w-full h-full transition-transform duration-200 group-hover:scale-115">
                    <BadgeArtwork badge={b} />
                  </div>
                </div>
                <span className="mt-1 text-[10.5px] leading-tight text-[#e8d9c0] line-clamp-1">
                  {b.name}
                </span>
              </button>
            );
          })}
        </div>

        {selectedBadge.id !== equippedBadge?.id && onSelectEquipBadge && (
          <div className="mt-3 pt-3 border-t border-[#d4a44c]/12 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[12px] text-[#cbb697]">
              Want <strong className="text-[#fff3da]">{selectedBadge.name}</strong> equipped on your Imperial Profile too?
            </span>
            <button
              onClick={() => onSelectEquipBadge(selectedBadge)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#241a13] hover:bg-[#332419] text-[#ffd978] text-[12px] font-semibold cursor-pointer"
            >
              <ShieldCheck size={15} weight="duotone" /> Equip to Profile
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
