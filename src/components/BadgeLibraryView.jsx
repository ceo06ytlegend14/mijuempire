import React, { useState, useMemo } from 'react';
import {
  CaretRight,
  CaretLeft,
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkle,
  LockSimple,
} from './PhosphorIcons';
import {
  CategoryIcon,
  CardCornerOrnaments,
  OrnamentalFlourish,
} from './ImperialIcons';
import {
  LIBRARY_PAGE2_CATEGORIES,
  BADGE_CATEGORIES,
  USER_PROFILE,
  RARITY_STYLES,
} from '../data/badgesData';
import EmberParticles from './EmberParticles';
import BadgeArtwork from './BadgeArtwork';

const FILTER_PILLS = [
  { id: 'all', label: 'All' },
  { id: 'legendary', label: 'Legendary' },
  { id: 'seasonal', label: 'Seasonal' },
  { id: 'event', label: 'Event' },
  { id: 'exclusive', label: 'Exclusive' },
  { id: 'rare', label: 'Rare' },
  { id: 'common', label: 'Common' },
  { id: 'special', label: 'Special' },
];

export default function BadgeLibraryView({
  topBar,
  onSelectBadge,
  onBackToPage1,
  onOpenPage3,
  equippedBadgeId,
  badgeProgress = {},
  searchQuery = '',
  showEmbers = true,
  badgeArtMode = 'raster',
  profile,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(2);
  const user = profile || USER_PROFILE;

  const pageSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let sourceCategories;
    if (currentPage === 2) {
      sourceCategories = LIBRARY_PAGE2_CATEGORIES;
    } else if (currentPage === 1) {
      sourceCategories = BADGE_CATEGORIES.slice(0, 5).map((cat) => ({
        ...cat,
        countLabel: `${cat.badges.length} / ${cat.badges.length}`,
      }));
    } else {
      sourceCategories = [
        ...BADGE_CATEGORIES.slice(5).map((cat) => ({
          ...cat,
          countLabel: `${cat.badges.length} / ${cat.badges.length}`,
        })),
        ...LIBRARY_PAGE2_CATEGORIES.slice(0, 3),
      ];
    }

    return sourceCategories
      .map((section) => {
        const matchesFilter =
          activeFilter === 'all' ||
          section.filterTag === activeFilter ||
          section.title.toLowerCase().includes(activeFilter) ||
          section.badges.some(
            (b) => b.rarity.toLowerCase() === activeFilter
          );

        if (!matchesFilter && activeFilter !== 'all') {
          const matchingBadges = section.badges.filter(
            (b) =>
              b.rarity.toLowerCase() === activeFilter ||
              b.categoryTitle.toLowerCase().includes(activeFilter)
          );
          if (matchingBadges.length === 0) return null;
          return { ...section, badges: matchingBadges };
        }

        const filteredBadges = q
          ? section.badges.filter(
              (b) =>
                b.name.toLowerCase().includes(q) ||
                b.rarity.toLowerCase().includes(q) ||
                section.title.toLowerCase().includes(q)
            )
          : section.badges;

        if (q && filteredBadges.length === 0) return null;
        return { ...section, badges: filteredBadges };
      })
      .filter(Boolean);
  }, [activeFilter, currentPage, searchQuery]);

  const handlePageChange = (page) => {
    if (page === 1) {
      onBackToPage1();
    } else if (page === 3) {
      onOpenPage3?.();
    } else {
      setCurrentPage(page);
    }
  };

  return (
    <div className="relative flex-1 flex flex-col min-w-0">
      {/* FULL-BLEED MOONLIT PALACE & CHERRY BLOSSOMS HERO */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/library-hero.jpg"
            alt="Moonlit Imperial Chinese Palace with Cherry Blossoms"
            className="w-full h-full object-cover object-[50%_26%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,12,0.58) 0%, rgba(12,10,12,0.18) 38%, rgba(12,9,8,0.68) 78%, #0c0908 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(18,12,10,0.48) 0%, rgba(10,8,8,0.12) 60%, rgba(8,6,6,0.52) 100%)',
            }}
          />
        </div>

        {showEmbers && <EmberParticles count={14} />}

        {topBar && <div className="relative z-30">{topBar}</div>}

        {/* Centered Title Block */}
        <div className="relative z-10 px-5 sm:px-8 pt-2 pb-7 text-center flex flex-col items-center">
          <div className="w-full flex justify-start mb-1">
            <button
              onClick={onBackToPage1}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#cbb99d] hover:text-[#f6d27a] transition-colors cursor-pointer"
            >
              <CaretLeft size={14} weight="bold" />
              <span>Page 2 of 3</span>
            </button>
          </div>

          <h2 className="font-serif-display text-[36px] sm:text-[46px] leading-[1.06] font-bold tracking-[0.015em] text-[#fff8e8] drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)]">
            Badge Library
          </h2>

          <p className="mt-1.5 text-[15px] sm:text-[17px] font-medium tracking-[0.08em] text-[#f4d799] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            Collect <span className="mx-1.5 text-[#f0ba52]">•</span> Achieve{' '}
            <span className="mx-1.5 text-[#f0ba52]">•</span> Conquer
          </p>

          <OrnamentalFlourish className="w-52 h-5 mt-1 opacity-95" />

          {/* 8 Filter Pills */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            {FILTER_PILLS.map((pill) => {
              const isActive = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setActiveFilter(pill.id)}
                  className={`px-4 py-[6px] rounded-full text-[12.5px] font-semibold tracking-[0.015em] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-b from-[#a81e1e] via-[#881414] to-[#630b0b] text-[#fff6e0] border border-[#efb956] shadow-[0_0_16px_rgba(220,152,48,0.45),inset_0_1px_0_rgba(255,232,168,0.5)]'
                      : 'bg-[#171210]/85 text-[#d7c6ab] border border-[#d4a44c]/25 hover:border-[#e6ba60]/60 hover:text-[#fff3d6] hover:bg-[#241b16]/90'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN 2-COLUMN BADGE LIBRARY GRID */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-7 pb-8 pt-1 max-w-[1440px] w-full mx-auto flex-1 flex flex-col">
        {pageSections.length === 0 ? (
          <div className="imperial-library-card rounded-2xl p-12 text-center my-4">
            <CardCornerOrnaments />
            <Sparkle size={36} weight="duotone" className="mx-auto text-[#e6ba60]" />
            <h3 className="mt-3 font-serif-display text-[22px] text-[#fff2d6]">
              No Badges Found in This Filter
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#b4a186]">
              Clear your search or switch back to &ldquo;All&rdquo; to explore the complete Imperial Treasury.
            </p>
            <button
              onClick={() => setActiveFilter('all')}
              className="mt-4 btn-gold-cta px-5 py-2 rounded-lg text-[13px] font-bold cursor-pointer"
            >
              Show All Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {pageSections.map((section) => (
              <section
                key={section.id}
                className="imperial-library-card rounded-[14px] px-4 sm:px-5 pt-3.5 pb-4 flex flex-col justify-between transition-all duration-300"
              >
                <CardCornerOrnaments />

                <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#d4a44c]/20">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 flex items-center justify-center shrink-0">
                      <CategoryIcon type={section.icon || section.iconType} className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif-display text-[17.5px] sm:text-[18.5px] font-semibold text-[#f9e6c0] tracking-[0.01em] truncate">
                      {section.title}
                    </h3>
                    {section.countLabel && (
                      <span className="ml-0.5 text-[12px] font-semibold text-[#d2b88f] tabular-nums">
                        {section.countLabel}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      if (section.badges[0]) onSelectBadge(section.badges[0]);
                    }}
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

                {/* 5-Column Unclipped Badge Row */}
                <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-2 gap-y-3.5 items-start">
                  {section.badges.map((badge) => {
                    const isEquipped = equippedBadgeId === badge.id;
                    const pct = badgeProgress[badge.id] ?? 100;
                    const isLocked = pct < 100;
                    const glowColor = (RARITY_STYLES[badge.rarity] || RARITY_STYLES.Rare).glow;

                    return (
                      <button
                        key={badge.id}
                        onClick={() => onSelectBadge(badge)}
                        style={{ '--badge-glow': glowColor }}
                        className="badge-tile group relative flex flex-col items-center text-center focus:outline-none cursor-pointer px-1 py-1 rounded-xl"
                        title={`${badge.name} — ${badge.rarity} (+${badge.xp ?? 250} XP)${isLocked ? ` • ${pct}% Complete` : ''}`}
                      >
                        {isEquipped && !isLocked && (
                          <span
                            className="absolute top-0 right-0.5 z-20 w-5 h-5 rounded-full bg-gradient-to-b from-[#ffe494] to-[#c78624] text-[#1a0d05] flex items-center justify-center shadow-[0_0_8px_rgba(246,198,84,0.85)]"
                            title="Currently Equipped"
                          >
                            <Check size={12} weight="bold" />
                          </span>
                        )}

                        {isLocked && (
                          <span
                            className="absolute top-0 right-0.5 z-20 w-5 h-5 rounded-full bg-[#1a120f]/95 border border-[#e5b85c]/60 text-[#f3cb72] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                            title={`In Progress — ${pct}%`}
                          >
                            <LockSimple size={11} weight="fill" />
                          </span>
                        )}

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

                        <span className={`mt-1.5 text-[11px] sm:text-[11.5px] leading-[1.24] font-medium transition-colors line-clamp-2 max-w-[94px] ${
                          isLocked
                            ? 'text-[#a89882] group-hover:text-[#f2dca8]'
                            : 'text-[#e4d5be] group-hover:text-[#fff5d8]'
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
            ))}

            {/* 6th Grid Card: "More Badges, Greater Glory" */}
            <section className="imperial-library-card relative rounded-[14px] overflow-hidden min-h-[214px] flex flex-col justify-between p-5 sm:p-6 group">
              <CardCornerOrnaments />

              <img
                src="/assets/library-promo.jpg"
                alt="Golden Imperial Palace Banners"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />

              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,10,8,0.48) 0%, rgba(16,10,8,0.18) 46%, rgba(12,8,6,0.92) 100%)',
                }}
              />

              <div className="relative z-10 flex flex-col items-center text-center pt-1">
                <h3 className="font-calligraphy text-[26px] sm:text-[30px] leading-tight text-gold-bright drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
                  More Badges, Greater Glory
                </h3>
                <p className="mt-1 text-[13px] sm:text-[13.5px] text-[#f2e2c7] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                  Keep exploring to unlock all achievements!
                </p>
              </div>

              <div className="relative z-10 flex justify-center pt-5">
                <button
                  onClick={onBackToPage1}
                  className="btn-gold-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13.5px] font-bold tracking-[0.02em] cursor-pointer"
                >
                  <ArrowLeft size={16} weight="bold" />
                  <span>Back to Page 1</span>
                  <ArrowRight size={16} weight="bold" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Bottom Pagination Bar: 1 | 2 | 3 | → */}
        <div className="mt-6 flex items-center justify-center">
          <nav
            aria-label="Badge Library Pagination"
            className="inline-flex items-center rounded-xl bg-[#140f0d]/95 border border-[#d4a44c]/30 overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
          >
            {[1, 2, 3].map((page) => {
              const isCurrent = currentPage === page;
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`min-w-[42px] h-[38px] px-3 text-[13.5px] font-semibold transition-all cursor-pointer border-r border-[#d4a44c]/20 ${
                    isCurrent
                      ? 'bg-gradient-to-b from-[#d8a445]/35 via-[#a66d1d]/35 to-[#6b410d]/35 text-[#ffe6a6] shadow-[inset_0_0_12px_rgba(240,192,82,0.3)]'
                      : 'text-[#baa78b] hover:text-[#fff3d6] hover:bg-[#d4a44c]/10'
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => onOpenPage3?.()}
              aria-label="Open Page 3 Badge Showcase"
              title="Open Page 3: Dragon Legend Showcase"
              className="min-w-[42px] h-[38px] px-3 text-[#d9bc88] hover:text-[#fff3d6] hover:bg-[#d4a44c]/15 transition-colors flex items-center justify-center cursor-pointer"
            >
              <ArrowRight size={16} weight="bold" />
            </button>
          </nav>
        </div>

        <footer className="mt-5 pt-4 border-t border-[#d4a44c]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#8d7d67]">
          <span>
            Empire of Chinese • Imperial Badge Library (Page 2 of 3)
          </span>
          <span>
            {user.totalBadges ?? 128} Badges Unlocked •{' '}
            {(user.empirePointsRaw ?? 12540).toLocaleString()} Empire Points
          </span>
        </footer>
      </div>
    </div>
  );
}
