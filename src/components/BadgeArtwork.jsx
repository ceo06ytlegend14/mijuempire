import React from 'react';
import { CollectibleBadgeSVG, HeroPedestalBadgeSVG } from './ImperialBadgeSVGs';

/**
 * Dedicated ultra-crisp, full-silhouette transparent 3D renders
 * (used across Page 1, Page 2, Page 3 Pedestal, Related Badges, and Share Cards
 * so none of the 61 badges ever look cut off or haloed).
 */
export const PREMIUM_BADGE_ART = {
  // Page 1 Generation Badges (All 5 Upgraded!)
  'gen-1': '/assets/gen-1-hero-clean.png',
  'gen-2': '/assets/gen-2-hero-clean.png',
  'gen-3': '/assets/gen-3-hero-clean.png',
  'gen-4': '/assets/gen-4-hero-clean.png',
  'gen-5': '/assets/gen-5-hero-clean.png',

  // Page 1 Rank Badges (All 6 Upgraded!)
  'rank-commoner': '/assets/rank-commoner-hero-clean.png',
  'rank-soldier': '/assets/rank-soldier-hero-clean.png',
  'rank-officer': '/assets/rank-officer-hero-clean.png',
  'rank-general': '/assets/rank-general-hero-clean.png',
  'rank-duke': '/assets/rank-duke-hero-clean.png',
  'rank-emperor': '/assets/ultimate-emperor-hero-clean.png',

  // Page 1 Achievement Badges (All 5 Upgraded!)
  'ach-scholar': '/assets/ach-scholar-hero-clean.png',
  'ach-strategist': '/assets/ach-strategist-hero-clean.png',
  'ach-conqueror': '/assets/ach-conqueror-hero-clean.png',
  'ach-innovator': '/assets/ach-innovator-hero-clean.png',
  'ach-legend': '/assets/dragon-rider-hero-clean.png',

  // Page 2 Legendary Badges (All 5 Upgraded!)
  'leg-dragon': '/assets/dragon-legend-hero-clean.png',
  'leg-phoenix': '/assets/phoenix-legend-hero-clean.png',
  'leg-celestial': '/assets/celestial-legend-hero-clean.png',
  'leg-imperial': '/assets/imperial-legend-hero-clean.png',
  'leg-timeless': '/assets/timeless-hero-clean.png',

  // Page 2 Seasonal Badges (All 5 Upgraded!)
  'sea-spring': '/assets/sea-spring-hero-clean.png',
  'sea-mid-autumn': '/assets/sea-mid-autumn-hero-clean.png',
  'sea-dragon-boat': '/assets/dragon-rider-hero-clean.png',
  'sea-chinese-new-year': '/assets/sea-cny-hero-clean.png',
  'sea-winter-solstice': '/assets/sea-winter-hero-clean.png',

  // Page 1 Activity Badges (All 5 Upgraded!)
  'act-active-member': '/assets/act-active-member-hero-clean.png',
  'act-contributor': '/assets/act-contributor-hero-clean.png',
  'act-daily-player': '/assets/act-daily-player-hero-clean.png',
  'act-event-participant': '/assets/act-event-participant-hero-clean.png',
  'act-top-player': '/assets/act-top-player-hero-clean.png',

  // Page 1 Social Badges (All 5 Upgraded!)
  'soc-friend': '/assets/soc-friend-hero-clean.png',
  'soc-trusted': '/assets/soc-trusted-hero-clean.png',
  'soc-popular': '/assets/soc-popular-hero-clean.png',
  'soc-networker': '/assets/soc-networker-hero-clean.png',
  'soc-community-leader': '/assets/soc-community-leader-hero-clean.png',

  // Page 1 Special Badges (All 5 Upgraded!)
  'spc-festival-champion': '/assets/sea-cny-hero-clean.png',
  'spc-dragon-rider': '/assets/dragon-rider-hero-clean.png',
  'spc-peacekeeper': '/assets/sea-spring-hero-clean.png',
  'spc-balance-master': '/assets/spc-balance-master-hero-clean.png',
  'spc-harmony-hero': '/assets/spc-harmony-hero-hero-clean.png',

  // Page 2 Event Badges (All 5 Upgraded!)
  'evt-anniversary': '/assets/evt-anniversary-hero-clean.png',
  'evt-metaverse': '/assets/evt-metaverse-hero-clean.png',
  'evt-gaming': '/assets/evt-gaming-hero-clean.png',
  'evt-tech-expo': '/assets/evt-tech-expo-hero-clean.png',
  'evt-global-summit': '/assets/evt-global-summit-hero-clean.png',

  // Page 2 Exclusive Badges (All 5 Upgraded!)
  'exc-vip': '/assets/exc-vip-hero-clean.png',
  'exc-founder': '/assets/dynasty-pagoda-hero-clean.png',
  'exc-partner': '/assets/exc-partner-hero-clean.png',
  'exc-ambassador': '/assets/exc-ambassador-hero-clean.png',
  'exc-elite-club': '/assets/exc-elite-club-hero-clean.png',

  // Page 2 Rare Badges (All 5 Upgraded!)
  'p2rare-strategist': '/assets/ach-strategist-hero-clean.png',
  'p2rare-innovator': '/assets/ach-innovator-hero-clean.png',
  'p2rare-explorer': '/assets/p2rare-explorer-hero-clean.png',
  'p2rare-conqueror': '/assets/dragon-rider-hero-clean.png',
  'p2rare-pioneer': '/assets/p2rare-pioneer-hero-clean.png',

  // Page 1 Rare & Exclusive Badges (All 5 Upgraded!)
  'rare-empire-guardian': '/assets/empire-guardian-hero-clean.png',
  'rare-celestial-achiever': '/assets/celestial-legend-hero-clean.png',
  'rare-dynasty-legend': '/assets/dynasty-pagoda-hero-clean.png',
  'rare-timeless-hero': '/assets/timeless-hero-clean.png',
  'rare-ultimate-emperor': '/assets/ultimate-emperor-hero-clean.png',
};

/**
 * Optical visual-mass normalization computed from exact PNG bounding & pixel fill.
 * Ensures wide horizontal emblems (like Empire Guardian, Balance Master, Strategist)
 * and narrow crests match the exact commanding visual scale of circular medallions.
 */
export const ART_OPTICAL_SCALE = {
  '/assets/ach-conqueror-hero-clean.png': 0.95,
  '/assets/ach-innovator-hero-clean.png': 0.96,
  '/assets/ach-scholar-hero-clean.png': 0.96,
  '/assets/ach-strategist-hero-clean.png': 1.28,
  '/assets/act-active-member-hero-clean.png': 1.26,
  '/assets/act-contributor-hero-clean.png': 0.94,
  '/assets/act-daily-player-hero-clean.png': 0.94,
  '/assets/act-event-participant-hero-clean.png': 0.95,
  '/assets/act-top-player-hero-clean.png': 0.96,
  '/assets/celestial-legend-hero-clean.png': 0.94,
  '/assets/dragon-rider-hero-clean.png': 0.95,
  '/assets/dynasty-pagoda-hero-clean.png': 0.94,
  '/assets/empire-guardian-hero-clean.png': 1.28,
  '/assets/evt-anniversary-hero-clean.png': 1.16,
  '/assets/evt-gaming-hero-clean.png': 1.22,
  '/assets/evt-global-summit-hero-clean.png': 1.22,
  '/assets/evt-metaverse-hero-clean.png': 1.04,
  '/assets/evt-tech-expo-hero-clean.png': 0.94,
  '/assets/exc-ambassador-hero-clean.png': 0.95,
  '/assets/exc-elite-club-hero-clean.png': 1.26,
  '/assets/exc-partner-hero-clean.png': 0.94,
  '/assets/exc-vip-hero-clean.png': 1.10,
  '/assets/gen-1-hero-clean.png': 1.06,
  '/assets/gen-2-hero-clean.png': 0.94,
  '/assets/gen-3-hero-clean.png': 0.94,
  '/assets/gen-4-hero-clean.png': 0.96,
  '/assets/gen-5-hero-clean.png': 0.95,
  '/assets/imperial-legend-hero-clean.png': 1.28,
  '/assets/p2rare-explorer-hero-clean.png': 0.96,
  '/assets/p2rare-pioneer-hero-clean.png': 1.28,
  '/assets/phoenix-legend-hero-clean.png': 1.06,
  '/assets/rank-commoner-hero-clean.png': 1.06,
  '/assets/rank-duke-hero-clean.png': 1.08,
  '/assets/rank-general-hero-clean.png': 1.06,
  '/assets/rank-officer-hero-clean.png': 1.26,
  '/assets/rank-soldier-hero-clean.png': 1.06,
  '/assets/sea-cny-hero-clean.png': 1.14,
  '/assets/sea-mid-autumn-hero-clean.png': 0.94,
  '/assets/sea-winter-hero-clean.png': 1.24,
  '/assets/soc-community-leader-hero-clean.png': 0.94,
  '/assets/soc-friend-hero-clean.png': 1.18,
  '/assets/soc-networker-hero-clean.png': 0.95,
  '/assets/soc-popular-hero-clean.png': 1.28,
  '/assets/spc-balance-master-hero-clean.png': 1.28,
  '/assets/spc-harmony-hero-hero-clean.png': 1.08,
  '/assets/timeless-hero-clean.png': 0.98,
  '/assets/ultimate-emperor-hero-clean.png': 1.18,
};

/**
 * 6-Tier Rarity Lighting & Energy FX Profiles
 * Scales aura intensity, ray power, shockwave rings, embers, and rim glow
 * directly from Common (Level 1) up to Mythic (Level 6).
 */
export const RARITY_FX = {
  Common: {
    tier: 1,
    primary: '#d8b482',
    secondary: '#9a7042',
    core: '#fff0d4',
    glowRgba: 'rgba(216, 176, 118, 0.72)',
    outerRgba: 'rgba(154, 112, 66, 0.34)',
    rayRgba: 'rgba(232, 194, 134, 0.34)',
    rayAltRgba: 'rgba(182, 134, 72, 0.16)',
    sparkColor: '#ffe7be',
    textHover: '#f7e5c6',
    idleOpacity: 0.22,
    hoverOpacity: 0.82,
    hasRays: false,
    hasDualRays: false,
    hasFlare: false,
    hasIdleFloat: false,
    sparkCount: 2,
  },
  Uncommon: {
    tier: 2,
    primary: '#34d399',
    secondary: '#059669',
    core: '#d1fae5',
    glowRgba: 'rgba(52, 211, 153, 0.78)',
    outerRgba: 'rgba(16, 185, 129, 0.38)',
    rayRgba: 'rgba(52, 211, 153, 0.44)',
    rayAltRgba: 'rgba(167, 243, 208, 0.24)',
    sparkColor: '#6ee7b7',
    textHover: '#a7f3d0',
    idleOpacity: 0.34,
    hoverOpacity: 0.92,
    hasRays: true,
    hasDualRays: false,
    hasFlare: false,
    hasIdleFloat: false,
    sparkCount: 3,
  },
  Rare: {
    tier: 3,
    primary: '#38bdf8',
    secondary: '#2563eb',
    core: '#e0f2fe',
    glowRgba: 'rgba(56, 189, 248, 0.85)',
    outerRgba: 'rgba(37, 99, 235, 0.44)',
    rayRgba: 'rgba(56, 189, 248, 0.52)',
    rayAltRgba: 'rgba(125, 211, 252, 0.28)',
    sparkColor: '#7dd3fc',
    textHover: '#bae6fd',
    idleOpacity: 0.42,
    hoverOpacity: 0.96,
    hasRays: true,
    hasDualRays: false,
    hasFlare: true,
    hasIdleFloat: false,
    sparkCount: 4,
  },
  Epic: {
    tier: 4,
    primary: '#c084fc',
    secondary: '#7e22ce',
    core: '#f3e8ff',
    glowRgba: 'rgba(192, 132, 252, 0.88)',
    outerRgba: 'rgba(147, 51, 234, 0.48)',
    rayRgba: 'rgba(192, 132, 252, 0.56)',
    rayAltRgba: 'rgba(232, 121, 249, 0.34)',
    sparkColor: '#e9d5ff',
    textHover: '#f3d8ff',
    idleOpacity: 0.52,
    hoverOpacity: 1,
    hasRays: true,
    hasDualRays: true,
    hasFlare: true,
    hasIdleFloat: false,
    sparkCount: 5,
  },
  Legendary: {
    tier: 5,
    primary: '#ffd55e',
    secondary: '#ea580c',
    core: '#fff9d6',
    glowRgba: 'rgba(255, 206, 72, 0.95)',
    outerRgba: 'rgba(234, 118, 22, 0.54)',
    rayRgba: 'rgba(255, 222, 112, 0.64)',
    rayAltRgba: 'rgba(255, 140, 32, 0.42)',
    sparkColor: '#ffe896',
    textHover: '#fff3c2',
    idleOpacity: 0.64,
    hoverOpacity: 1,
    hasRays: true,
    hasDualRays: true,
    hasFlare: true,
    hasIdleFloat: true,
    sparkCount: 6,
  },
  Mythic: {
    tier: 6,
    primary: '#ff6b35',
    secondary: '#d946ef',
    core: '#fff4c4',
    glowRgba: 'rgba(255, 112, 48, 0.98)',
    outerRgba: 'rgba(217, 70, 239, 0.58)',
    rayRgba: 'rgba(255, 212, 92, 0.72)',
    rayAltRgba: 'rgba(255, 68, 56, 0.52)',
    sparkColor: '#ffd466',
    textHover: '#ffe6b8',
    idleOpacity: 0.74,
    hoverOpacity: 1,
    hasRays: true,
    hasDualRays: true,
    hasFlare: true,
    hasIdleFloat: true,
    sparkCount: 7,
  },
};

export function getRarityFx(rarity) {
  return RARITY_FX[rarity] || RARITY_FX.Rare;
}

export default function BadgeArtwork({
  badge,
  mode = 'raster',
  hero = false,
  locked = false,
  normalizeScale = true,
  className = 'w-full h-full',
}) {
  if (!badge) return null;

  const lockedClasses = locked ? 'opacity-65 saturate-[0.32] brightness-[0.80]' : '';

  if (mode === 'svg') {
    if (hero) {
      return (
        <HeroPedestalBadgeSVG
          badgeId={badge.id}
          className={`${className} ${lockedClasses} drop-shadow-[0_14px_28px_rgba(0,0,0,0.88)]`}
        />
      );
    }
    return (
      <CollectibleBadgeSVG
        badgeId={badge.id}
        className={`${className} ${lockedClasses} drop-shadow-[0_6px_12px_rgba(0,0,0,0.78)]`}
      />
    );
  }

  const imgSrc = PREMIUM_BADGE_ART[badge.id] || badge.image;
  const rawScale = ART_OPTICAL_SCALE[imgSrc] || 1;
  // Slightly gentler optical boost on colossal Page 3 hero so pedestal stays balanced
  const opticalScale = !normalizeScale
    ? 1
    : hero
    ? 1 + (rawScale - 1) * 0.65
    : rawScale;

  return (
    <img
      src={imgSrc}
      alt={badge.name}
      loading={hero ? 'eager' : 'lazy'}
      draggable={false}
      style={
        opticalScale !== 1
          ? { transform: `scale(${opticalScale})` }
          : undefined
      }
      className={`${className} object-contain select-none transition-all duration-300 ${lockedClasses} ${
        hero
          ? 'drop-shadow-[0_16px_30px_rgba(0,0,0,0.85)]'
          : 'drop-shadow-[0_8px_14px_rgba(0,0,0,0.82)]'
      }`}
    />
  );
}
