import React from 'react';
import { CollectibleBadgeSVG, HeroPedestalBadgeSVG } from './ImperialBadgeSVGs';

/**
 * Renders a collectible badge using our bespoke hand-crafted MMORPG Vector SVGs by default
 * (dragons, emperors, phoenixes, generation emblems, etc.), with an optional toggle
 * in Settings to compare against painted raster artwork.
 */
export default function BadgeArtwork({
  badge,
  mode = 'raster',
  hero = false,
  className = 'w-full h-full',
}) {
  if (!badge) return null;

  if (mode === 'svg') {
    if (hero) {
      return (
        <HeroPedestalBadgeSVG
          badgeId={badge.id}
          className={`${className} drop-shadow-[0_14px_28px_rgba(0,0,0,0.88)]`}
        />
      );
    }
    return (
      <CollectibleBadgeSVG
        badgeId={badge.id}
        className={`${className} drop-shadow-[0_6px_12px_rgba(0,0,0,0.78)]`}
      />
    );
  }

  return (
    <img
      src={badge.image}
      alt={badge.name}
      loading="lazy"
      className={`${className} object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.78)]`}
    />
  );
}
