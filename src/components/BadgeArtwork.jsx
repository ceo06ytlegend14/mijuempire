import React from 'react';
import { CollectibleBadgeSVG, HeroPedestalBadgeSVG } from './ImperialBadgeSVGs';

/**
 * Dedicated ultra-crisp, full-silhouette transparent 3D renders
 * (used across Page 1, Page 2, Page 3 Pedestal, Related Badges, and Share Cards
 * so none of the flagship badges ever look cut off or haloed).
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

export default function BadgeArtwork({
  badge,
  mode = 'raster',
  hero = false,
  locked = false,
  className = 'w-full h-full',
}) {
  if (!badge) return null;

  const lockedClasses = locked ? 'opacity-65 saturate-[0.35] brightness-[0.82]' : '';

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

  return (
    <img
      src={imgSrc}
      alt={badge.name}
      loading={hero ? 'eager' : 'lazy'}
      className={`${className} object-contain transition-all duration-500 ${lockedClasses} ${
        hero
          ? 'drop-shadow-[0_16px_30px_rgba(0,0,0,0.85)]'
          : 'drop-shadow-[0_6px_12px_rgba(0,0,0,0.78)]'
      }`}
    />
  );
}
