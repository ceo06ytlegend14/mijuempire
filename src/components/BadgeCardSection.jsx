import React from 'react';
import { CaretRight } from './PhosphorIcons';
import { CategoryIcon, CardCornerOrnaments } from './ImperialIcons';
import BadgeTile from './BadgeTile';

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

      {/* Badge Grid — Full-fit, uniform optical sizing, zero hover box, rarity-tiered light & aggressive hover FX */}
      <div
        className={`relative z-10 grid ${gridColsClass} gap-x-2 gap-y-4 items-start`}
      >
        {category.badges.map((badge) => (
          <BadgeTile
            key={badge.id}
            badge={badge}
            onSelect={onSelectBadge}
            isEquipped={equippedBadgeId === badge.id}
            progressPct={badgeProgress[badge.id] ?? 100}
            badgeArtMode={badgeArtMode}
            size={isFiveCol ? 'md' : 'compact'}
          />
        ))}
      </div>
    </section>
  );
}
