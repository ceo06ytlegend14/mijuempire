import React from 'react';
import { CaretRight, Check, LockSimple } from './PhosphorIcons';
import { CategoryIcon, CardCornerOrnaments } from './ImperialIcons';
import BadgeArtwork from './BadgeArtwork';
import { RARITY_STYLES } from '../data/badgesData';

export default function BadgeCardSection({
  category,
  onSelectBadge,
  onViewAll,
  equippedBadgeId,
  badgeProgress = {},
  badgeArtMode = 'raster',
}) {
  const isFiveCol = category.badges.length === 5;
  const gridColsClass = isFiveCol
    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6';

  return (
    <section className="imperial-card rounded-[14px] px-4 sm:px-5 pt-4 pb-5 flex flex-col justify-between transition-all duration-300">
      <CardCornerOrnaments />

      {/* Section Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#d4a44c]/18">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 flex items-center justify-center shrink-0">
            <CategoryIcon type={category.icon || category.iconType} className="w-6 h-6" />
          </div>
          <h3 className="font-serif-display text-[17.5px] sm:text-[18.5px] font-semibold text-[#f8e6c2] tracking-[0.01em] truncate">
            {category.title}
          </h3>
        </div>

        <button
          onClick={() => onViewAll(category)}
          className="group inline-flex items-center gap-0.5 text-[12px] font-medium text-[#b8a58a] hover:text-[#f2cb72] transition-colors shrink-0 cursor-pointer"
        >
          <span>View All</span>
          <CaretRight
            size={14}
            weight="bold"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>

      {/* Badge Grid — Generous unclipped containers for full Vector SVGs */}
      <div
        className={`relative z-10 grid ${gridColsClass} gap-x-2.5 gap-y-4 items-start`}
      >
        {category.badges.map((badge) => {
          const isEquipped = equippedBadgeId === badge.id;
          const pct = badgeProgress[badge.id] ?? 100;
          const isLocked = pct < 100;
          const glowColor = (RARITY_STYLES[badge.rarity] || RARITY_STYLES.Rare).glow;

          return (
            <button
              key={badge.id}
              onClick={() => onSelectBadge(badge)}
              style={{ '--badge-glow': glowColor }}
              className="badge-tile group relative flex flex-col items-center text-center focus:outline-none cursor-pointer px-1 py-1.5 rounded-xl"
              title={`${badge.name} — ${badge.rarity}${isLocked ? ` (${pct}% Complete)` : ''}`}
            >
              {isEquipped && !isLocked && (
                <span
                  className="absolute top-0.5 right-0.5 z-20 w-5 h-5 rounded-full bg-gradient-to-b from-[#ffe494] to-[#c78624] text-[#1a0d05] flex items-center justify-center shadow-[0_0_8px_rgba(246,198,84,0.85)]"
                  title="Currently Equipped"
                >
                  <Check size={12} weight="bold" />
                </span>
              )}

              {isLocked && (
                <span
                  className="absolute top-0.5 right-0.5 z-20 w-5 h-5 rounded-full bg-[#1a120f]/95 border border-[#e5b85c]/60 text-[#f3cb72] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                  title={`In Progress — ${pct}%`}
                >
                  <LockSimple size={11} weight="fill" />
                </span>
              )}

              {/* Unclipped Badge Artwork Container */}
              <div className="relative w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] flex items-center justify-center overflow-visible">
                <div
                  className="pointer-events-none absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 blur-lg scale-90 group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
                  }}
                />
                <div className="badge-art relative z-10 w-full h-full flex items-center justify-center">
                  <BadgeArtwork badge={badge} mode={badgeArtMode} locked={isLocked} />
                </div>
              </div>

              <span className={`mt-1.5 text-[11px] sm:text-[11.5px] leading-[1.25] font-medium transition-colors line-clamp-2 max-w-[94px] ${
                isLocked
                  ? 'text-[#a89882] group-hover:text-[#f2dca8]'
                  : 'text-[#e0d0b8] group-hover:text-[#fff3d2]'
              }`}>
                {badge.name}
              </span>

              {isLocked && (
                <div className="mt-1 w-14 h-[4px] rounded-full bg-[#241b16] border border-[#d4a44c]/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#b87118] to-[#ffd878]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
