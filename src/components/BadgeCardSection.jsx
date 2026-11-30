import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CategoryHeaderIcon, CardCornerOrnaments } from './ImperialIcons';

export default function BadgeCardSection({
  category,
  onSelectBadge,
  onViewAll,
  large = false,
  highlightQuery = '',
  showGlow = true,
}) {
  const query = highlightQuery.trim().toLowerCase();

  return (
    <div className="imperial-card h-full rounded-2xl px-4 sm:px-5 pt-4 pb-4 flex flex-col justify-between overflow-hidden">
      <CardCornerOrnaments />

      {/* Subtle warm bottom rim glow inside cards (brightest under Generation / Rank pinnacle emblems) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{
          background: large
            ? 'radial-gradient(ellipse 60% 85% at 84% 100%, rgba(242,158,48,0.34), transparent 68%), radial-gradient(ellipse 50% 60% at 18% 100%, rgba(196,120,34,0.16), transparent 65%)'
            : 'radial-gradient(ellipse 65% 75% at 78% 100%, rgba(218,136,42,0.18), transparent 68%)',
        }}
      />

      {/* Header Row */}
      <div className="relative z-10 flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="shrink-0 flex items-center justify-center">
            <CategoryHeaderIcon
              type={category.icon}
              className={large ? 'w-9 h-8' : 'w-7 h-7'}
            />
          </div>
          <div className="min-w-0 leading-tight">
            <h3
              className={`font-semibold text-[#fff5e2] tracking-tight truncate ${
                large ? 'text-[16px] sm:text-[17px]' : 'text-[14.5px] sm:text-[15.5px]'
              }`}
            >
              {category.title}
            </h3>
            <p className="text-[11px] sm:text-[11.5px] text-[#b4a38a] truncate mt-0.5">
              {category.subtitle}
            </p>
          </div>
        </div>

        <button
          onClick={() => onViewAll(category.id)}
          className="shrink-0 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#d6c2a2] hover:text-[#ffe49e] transition-colors pt-1 cursor-pointer group"
        >
          <span>View All</span>
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Badges Row */}
      <div
        className={`relative z-10 grid items-end gap-1.5 sm:gap-2 ${
          category.badges.length === 6
            ? 'grid-cols-3 sm:grid-cols-6'
            : 'grid-cols-3 sm:grid-cols-5'
        }`}
      >
        {category.badges.map((badge) => {
          const isMatch =
            query &&
            (badge.name.toLowerCase().includes(query) ||
              badge.rarity.toLowerCase().includes(query));
          const isDimmed = query && !isMatch;

          return (
            <button
              key={badge.id}
              onClick={() =>
                onSelectBadge({
                  ...badge,
                  categoryId: category.id,
                  categoryTitle: category.title,
                })
              }
              className={`badge-tile group relative flex flex-col items-center text-center focus:outline-none cursor-pointer py-1 rounded-xl ${
                isDimmed ? 'opacity-30' : 'opacity-100'
              } ${
                isMatch
                  ? 'ring-1 ring-[#f2c665]/80 bg-[#f2c665]/10 shadow-[0_0_18px_rgba(242,198,101,0.3)]'
                  : ''
              }`}
            >
              {/* Emblem Container */}
              <div
                className={`relative flex items-center justify-center ${
                  large
                    ? badge.featured
                      ? 'w-[82px] h-[82px] sm:w-[96px] sm:h-[96px]'
                      : 'w-[72px] h-[72px] sm:w-[84px] sm:h-[84px]'
                    : badge.featured
                    ? 'w-[66px] h-[66px] sm:w-[74px] sm:h-[74px]'
                    : 'w-[60px] h-[60px] sm:w-[68px] sm:h-[68px]'
                }`}
              >
                {/* Ambient aura for special/pinnacle badges */}
                {showGlow && badge.radiance === 'fire' && (
                  <span
                    className="pointer-events-none absolute -inset-2.5 rounded-full badge-radiance-fire animate-pulse-glow"
                    aria-hidden="true"
                  />
                )}
                {showGlow && badge.radiance === 'gold' && (
                  <span
                    className="pointer-events-none absolute -inset-2.5 rounded-full badge-radiance-gold animate-pulse-glow"
                    aria-hidden="true"
                  />
                )}
                {showGlow && badge.radiance === 'purple' && (
                  <span
                    className="pointer-events-none absolute -inset-2 rounded-full badge-radiance-purple"
                    aria-hidden="true"
                  />
                )}

                <img
                  src={badge.image}
                  alt={badge.name}
                  loading="lazy"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.75)]"
                />
              </div>

              {/* Badge Label */}
              <span
                className={`mt-1.5 text-[11px] sm:text-[11.5px] leading-[1.22] font-medium tracking-[0.01em] transition-colors ${
                  badge.featured
                    ? 'text-[#fff4d8] group-hover:text-[#ffe394]'
                    : 'text-[#e3d7c4] group-hover:text-[#fff3d4]'
                }`}
              >
                {badge.shortLabel.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
