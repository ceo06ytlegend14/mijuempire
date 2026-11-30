import React, { useState } from 'react';
import { Check, LockSimple } from './PhosphorIcons';
import BadgeArtwork, { getRarityFx } from './BadgeArtwork';

const SPARK_SLOTS = [
  { left: '14%', bottom: '28%', sx: '-12px', size: 4, dur: '1.25s', delay: '0s' },
  { left: '82%', bottom: '32%', sx: '14px', size: 3.5, dur: '1.4s', delay: '0.18s' },
  { left: '34%', bottom: '22%', sx: '-6px', size: 4.5, dur: '1.15s', delay: '0.32s' },
  { left: '66%', bottom: '24%', sx: '8px', size: 4, dur: '1.35s', delay: '0.08s' },
  { left: '48%', bottom: '18%', sx: '2px', size: 5, dur: '1.2s', delay: '0.45s' },
  { left: '22%', bottom: '46%', sx: '-16px', size: 3.5, dur: '1.5s', delay: '0.26s' },
  { left: '76%', bottom: '48%', sx: '16px', size: 3.5, dur: '1.3s', delay: '0.52s' },
];

const SIZE_CLASSES = {
  // 5-col primary cards on Page 1 & Page 2 — large, clean, borderless full-fit!
  md: 'w-full max-w-[144px] h-[108px] sm:h-[118px]',
  // 6-col Rank card on Page 1 — fits tightly and uniformly!
  compact: 'w-full max-w-[116px] h-[96px] sm:h-[104px]',
  // Related Badges on Page 3
  sm: 'w-full max-w-[104px] h-[86px] sm:h-[94px]',
};

export default function BadgeTile({
  badge,
  onSelect,
  isEquipped = false,
  progressPct = 100,
  badgeArtMode = 'raster',
  size = 'md',
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isLocked = progressPct < 100;
  const fx = getRarityFx(badge.rarity);

  const fxVars = {
    '--fx-primary': fx.primary,
    '--fx-core': fx.core,
    '--fx-glow': fx.glowRgba,
    '--fx-outer': fx.outerRgba,
    '--fx-ray': fx.rayRgba,
    '--fx-ray-alt': fx.rayAltRgba,
    '--fx-text': fx.textHover,
    '--fx-idle-op': isLocked ? 0.14 : fx.idleOpacity,
    '--fx-hover-op': isLocked ? 0.65 : fx.hoverOpacity,
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: -ny * 12, y: nx * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const tierClasses = [
    'badge-tile group relative flex flex-col items-center text-center focus:outline-none cursor-pointer px-0.5 py-1',
    !isLocked && fx.hasIdleFloat ? 'badge-idle-float' : '',
    !isLocked && fx.tier >= 5 ? 'badge-tier-high' : '',
    !isLocked && fx.tier >= 6 ? 'badge-tier-mythic' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const activeSparks = SPARK_SLOTS.slice(0, isLocked ? 2 : fx.sparkCount);

  return (
    <button
      type="button"
      onClick={() => onSelect(badge)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={fxVars}
      className={tierClasses}
      title={`${badge.name} — ${badge.rarity} (+${badge.xp ?? 250} XP)${isLocked ? ` • ${progressPct}% Complete` : ''}`}
    >
      {/* Equipped Check Crest */}
      {isEquipped && !isLocked && (
        <span
          className="absolute top-0 right-0.5 z-30 w-5 h-5 rounded-full bg-gradient-to-b from-[#ffe494] to-[#c78624] text-[#1a0d05] flex items-center justify-center shadow-[0_0_10px_rgba(246,198,84,0.9)]"
          title="Currently Equipped"
        >
          <Check size={12} weight="bold" />
        </span>
      )}

      {/* Locked Indicator */}
      {isLocked && (
        <span
          className="absolute top-0 right-0.5 z-30 w-5 h-5 rounded-full bg-[#1a120f]/95 border border-[#e5b85c]/60 text-[#f3cb72] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
          title={`In Progress — ${progressPct}%`}
        >
          <LockSimple size={11} weight="fill" />
        </span>
      )}

      {/* Full-Fit Open Artwork Stage with Rarity-Level Volumetric Light Behind */}
      <div
        className={`relative ${SIZE_CLASSES[size] || SIZE_CLASSES.md} flex items-center justify-center overflow-visible`}
      >
        {/* 1. Primary Rotating Rarity God-Rays */}
        {fx.hasRays && <div className="badge-fx-rays" aria-hidden="true" />}

        {/* 2. Secondary Counter-Rotating Rays (Epic / Legendary / Mythic) */}
        {fx.hasDualRays && <div className="badge-fx-rays-alt" aria-hidden="true" />}

        {/* 3. Volumetric Rarity Core Aura */}
        <div className="badge-fx-core" aria-hidden="true" />

        {/* 4. Anamorphic Horizontal Light Flare (Rare+) */}
        {fx.hasFlare && <div className="badge-fx-flare" aria-hidden="true" />}

        {/* 5. Expanding Shockwave Pulse Ring(s) on Hover */}
        <div className="badge-fx-ring" aria-hidden="true" />
        {fx.tier >= 4 && <div className="badge-fx-ring badge-fx-ring-2" aria-hidden="true" />}

        {/* 6. Rising Energy Embers / Sparks Behind the Icon */}
        <div className="pointer-events-none absolute inset-0 overflow-visible z-[5]" aria-hidden="true">
          {activeSparks.map((sp, i) => (
            <span
              key={i}
              className="badge-fx-spark"
              style={{
                left: sp.left,
                bottom: sp.bottom,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                background: i % 2 === 0 ? fx.sparkColor : fx.primary,
                boxShadow: `0 0 ${sp.size * 3}px ${fx.primary}`,
                '--sx': sp.sx,
                '--sdur': sp.dur,
                '--sdelay': sp.delay,
              }}
            />
          ))}
        </div>

        {/* 7. Aggressive 3D Levitating & Tilting Badge Artwork */}
        <div className="badge-stage-motion relative z-10 w-full h-full flex items-center justify-center overflow-visible">
          <div
            className="badge-art w-full h-full flex items-center justify-center overflow-visible transition-transform duration-150 ease-out"
            style={
              tilt.x !== 0 || tilt.y !== 0
                ? { transform: `perspective(520px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }
                : undefined
            }
          >
            <BadgeArtwork badge={badge} mode={badgeArtMode} locked={isLocked} />
          </div>
        </div>
      </div>

      {/* Badge Name + Subtle Rarity Light Accent Line on Hover */}
      <span
        className={`badge-title-label mt-1.5 text-[11.5px] sm:text-[12px] leading-[1.24] font-semibold line-clamp-2 max-w-[116px] ${
          isLocked ? 'text-[#a89882]' : 'text-[#eadbc4]'
        }`}
      >
        {badge.name}
      </span>

      {/* Razor-thin Rarity Gleam Accent (only illuminates on hover, zero box!) */}
      <span
        aria-hidden="true"
        className="mt-1 h-[2px] w-0 group-hover:w-10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${fx.primary}, ${fx.core}, ${fx.primary}, transparent)`,
          boxShadow: `0 0 8px ${fx.glowRgba}`,
        }}
      />

      {/* Locked Progress Bar */}
      {isLocked && (
        <div className="mt-1 w-16 h-[4px] rounded-full bg-[#241b16] border border-[#d4a44c]/30 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#b87118] to-[#ffd878]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </button>
  );
}
