import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  LayoutGrid,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  BADGE_CATEGORIES,
  LIBRARY_PAGE2_CATEGORIES,
  ALL_BADGES,
  RARITY_STYLES,
} from '../data/badgesData';
import {
  CategoryHeaderIcon,
  CardCornerOrnaments,
  DragonMiniIcon,
  CrownIcon,
  TrophyGoldIcon,
  BoltGoldIcon,
  UsersGoldIcon,
  StarGoldIcon,
  DiamondGoldIcon,
  OrnamentalFlourish,
} from './ImperialIcons';

const FILTER_TABS = [
  { id: 'all', label: 'All', icon: 'grid' },
  { id: 'generation', label: 'Generations', icon: 'dragon' },
  { id: 'rank', label: 'Ranks', icon: 'crown' },
  { id: 'achievement', label: 'Achievements', icon: 'trophy' },
  { id: 'activity', label: 'Activity', icon: 'bolt' },
  { id: 'social', label: 'Social', icon: 'users' },
  { id: 'special', label: 'Special', icon: 'star' },
  { id: 'legendary', label: 'Legendary', icon: 'diamond' },
];

function FilterPillIcon({ icon, active }) {
  if (icon === 'grid') {
    return (
      <LayoutGrid
        className={`w-3.5 h-3.5 ${active ? 'text-[#1c1208]' : 'text-[#e8bd62]'}`}
      />
    );
  }
  const cls = 'w-4 h-4 shrink-0';
  switch (icon) {
    case 'dragon':
      return <DragonMiniIcon className={cls} />;
    case 'crown':
      return <CrownIcon className={cls} />;
    case 'trophy':
      return <TrophyGoldIcon className={cls} />;
    case 'bolt':
      return <BoltGoldIcon className="w-3.5 h-4 shrink-0" />;
    case 'users':
      return <UsersGoldIcon className={cls} />;
    case 'star':
      return <StarGoldIcon className={cls} />;
    case 'diamond':
      return <DiamondGoldIcon className={cls} />;
    default:
      return null;
  }
}

function LibraryCategoryCard({
  category,
  onSelectBadge,
  onInspectCategory,
  highlightQuery = '',
  showGlow = true,
}) {
  const query = highlightQuery.trim().toLowerCase();
  const countText =
    category.countLabel || `${category.badges.length} / ${category.badges.length}`;

  return (
    <div className="imperial-library-card h-full rounded-2xl px-4 sm:px-5 pt-4 pb-4 flex flex-col justify-between overflow-hidden">
      <CardCornerOrnaments />

      {/* Warm bottom ambient reflection */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 50% 100%, rgba(236,156,52,0.22), transparent 72%)',
        }}
      />

      {/* Card Header */}
      <div className="relative z-10 flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 flex items-center justify-center drop-shadow-[0_0_10px_rgba(240,185,84,0.35)]">
            <CategoryHeaderIcon type={category.icon} className="w-8 h-8" />
          </div>
          <div className="min-w-0 leading-tight">
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#fff5e2] tracking-tight truncate">
              {category.title}
            </h3>
            <p className="text-[11.5px] text-[#b4a38a] truncate mt-0.5">
              {category.subtitle}
            </p>
          </div>
        </div>

        <button
          onClick={() => onInspectCategory?.(category.id)}
          className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#e6d6bc] hover:text-[#ffe49e] transition-colors pt-1 cursor-pointer group tabular-nums"
        >
          <span>{countText}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#e4ba62] transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* 5 Badges Row */}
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
              <div className="relative flex items-center justify-center w-[72px] h-[72px] sm:w-[82px] sm:h-[82px]">
                {showGlow && badge.radiance === 'fire' && (
                  <span className="pointer-events-none absolute -inset-2 rounded-full badge-radiance-fire animate-pulse-glow" />
                )}
                {showGlow && badge.radiance === 'gold' && (
                  <span className="pointer-events-none absolute -inset-2 rounded-full badge-radiance-gold animate-pulse-glow" />
                )}
                {showGlow && badge.radiance === 'purple' && (
                  <span className="pointer-events-none absolute -inset-2 rounded-full badge-radiance-purple" />
                )}
                <img
                  src={badge.image}
                  alt={badge.name}
                  loading="lazy"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.82)]"
                />
              </div>

              <span className="mt-1.5 text-[11px] sm:text-[11.5px] leading-[1.22] font-medium text-[#e5d9c6] group-hover:text-[#fff3d2] transition-colors">
                {badge.shortLabel.map((line, i) => (
                  <span key={i} className="block">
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

export default function BadgeLibraryView({
  topBarSlot,
  initialCategory = 'all',
  initialPage = 2,
  searchQuery = '',
  showGlow = true,
  onSelectBadge,
  onGoHome,
  onOpenPage3,
}) {
  const [activeFilter, setActiveFilter] = useState(initialCategory);
  const [page, setPage] = useState(initialPage);
  const [archiveRarity, setArchiveRarity] = useState('All');

  const handleSelectFilter = (filterId) => {
    setActiveFilter(filterId);
    if (filterId === 'all' && page === 3) {
      setPage(2);
    }
  };

  // Determine which category cards to show when a specific category filter pill is active
  const getFilteredCategories = () => {
    if (activeFilter === 'all') return null;
    const allCats = [...BADGE_CATEGORIES, ...LIBRARY_PAGE2_CATEGORIES];
    if (activeFilter === 'legendary') {
      return allCats.filter(
        (c) => c.id === 'legendary' || c.id === 'rare' || c.id === 'rare-p2'
      );
    }
    return allCats.filter(
      (c) => c.id === activeFilter || c.filterTag === activeFilter
    );
  };

  const filteredCategories = getFilteredCategories();

  // Page 3 unified archive badges
  const archiveBadges = ALL_BADGES.filter((b) => {
    const matchRarity = archiveRarity === 'All' || b.rarity === archiveRarity;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.categoryTitle.toLowerCase().includes(q) ||
      b.rarity.toLowerCase().includes(q);
    return matchRarity && matchQ;
  });

  return (
    <main className="flex-1 flex flex-col">
      {/* Seamless Moonlit Palace + Sakura Hero Banner extending behind TopBar */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/library-hero.jpg"
            alt="Moonlit Imperial Palace and Cherry Blossoms"
            className="w-full h-full object-cover object-[56%_36%] scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(13,9,10,0.88) 0%, rgba(16,10,12,0.58) 32%, rgba(14,9,11,0.12) 56%, rgba(16,10,12,0.55) 82%, rgba(14,9,10,0.86) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,8,8,0.56) 0%, rgba(11,8,8,0.08) 28%, rgba(11,8,7,0.35) 75%, rgba(11,8,7,0.98) 100%)',
            }}
          />
        </div>

        {/* Floating Transparent TopBar */}
        {topBarSlot && <div className="relative z-30">{topBarSlot}</div>}

        {/* Hero Title & Subtitle + Right Quote */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-7 pt-4 pb-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-display text-[36px] sm:text-[44px] font-bold leading-none text-gold-bright drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)] tracking-tight">
                Badge Library
              </h2>
              <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] text-[#e8d9c0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                Discover all badges and unlock your legacy
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <p className="font-serif-display italic font-semibold text-[18px] sm:text-[20px] text-gold-bright drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] tracking-wide">
                “Collect • Achieve • Conquer”
              </p>
              <OrnamentalFlourish className="w-44 h-3.5 mt-0.5 opacity-90" />
            </div>
          </div>

          {/* Horizontal Category Filter Pill Strip */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12.5px] font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'btn-gold-cta px-5'
                      : 'bg-[#140f0d]/85 hover:bg-[#221712]/95 border border-[#d4a44c]/30 hover:border-[#f0c56b]/65 text-[#efe2cb] shadow-[0_4px_14px_rgba(0,0,0,0.45)]'
                  }`}
                >
                  <FilterPillIcon icon={tab.icon} active={isActive} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <div className="px-4 sm:px-6 lg:px-7 pt-2 pb-6 flex-1 flex flex-col justify-between gap-5">
        {/* Case A: Specific Category Filter Active */}
        {filteredCategories ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {filteredCategories.map((cat) => (
              <LibraryCategoryCard
                key={cat.id}
                category={cat}
                showGlow={showGlow}
                highlightQuery={searchQuery}
                onSelectBadge={onSelectBadge}
                onInspectCategory={() => setActiveFilter('all')}
              />
            ))}
          </div>
        ) : page === 2 ? (
          /* Case B: Page 2 — Exact 2-Column × 3-Row Showcase matching screenshot */
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {LIBRARY_PAGE2_CATEGORIES.map((cat) => (
              <LibraryCategoryCard
                key={cat.id}
                category={cat}
                showGlow={showGlow}
                highlightQuery={searchQuery}
                onSelectBadge={onSelectBadge}
                onInspectCategory={(id) => {
                  if (id === 'legendary') setActiveFilter('legendary');
                  else if (id === 'seasonal') setActiveFilter('special');
                  else if (id === 'event') setActiveFilter('activity');
                  else if (id === 'exclusive') setActiveFilter('rank');
                  else setPage(3);
                }}
              />
            ))}

            {/* Bottom-Right Promo Card: "More Badges, Greater Glory" */}
            <div className="imperial-library-card h-full rounded-2xl relative overflow-hidden min-h-[212px] p-6 flex flex-col items-center justify-center text-center group">
              <img
                src="/assets/library-promo.jpg"
                alt="Golden Dragon and Imperial Pagodas"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Scrim preserving right-side golden dragon & bottom pagodas while keeping center text razor-sharp */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(16,9,10,0.72) 0%, rgba(18,10,10,0.58) 54%, rgba(16,9,10,0.18) 100%)',
                }}
              />

              <CardCornerOrnaments />

              <div className="relative z-10 flex flex-col items-center md:items-start md:self-start md:ml-8 text-center md:text-left">
                <div className="transform -rotate-[5deg] select-none">
                  <h3 className="font-calligraphy text-[32px] sm:text-[36px] leading-[1.06] text-gold-bright drop-shadow-[0_4px_16px_rgba(0,0,0,0.98)]">
                    More Badges,
                    <br />
                    Greater Glory
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] sm:text-[13px] font-medium text-[#f2e4ce] drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)]">
                  Continue your journey in the Empire
                </p>

                <button
                  onClick={() => onGoHome?.()}
                  className="btn-gold-cta mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12.5px] font-bold tracking-wide cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5 stroke-[2.6]" />
                  <span>Back to Page 1</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                </button>
              </div>
            </div>
          </div>
        ) : page === 1 ? (
          /* Case C: Page 1 inside Badge Library (7 core categories + jump to Page 2 card) */
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {BADGE_CATEGORIES.map((cat) => (
              <LibraryCategoryCard
                key={cat.id}
                category={cat}
                showGlow={showGlow}
                highlightQuery={searchQuery}
                onSelectBadge={onSelectBadge}
                onInspectCategory={(id) => setActiveFilter(id)}
              />
            ))}
            <div className="imperial-library-card h-full rounded-2xl relative overflow-hidden min-h-[200px] p-6 flex flex-col items-center justify-center text-center group">
              <img
                src="/assets/promo-dragon.jpg"
                alt=""
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-right-top opacity-85"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100a09]/92 via-[#120b0a]/55 to-transparent" />
              <CardCornerOrnaments />
              <div className="relative z-10">
                <h3 className="font-calligraphy text-[30px] text-gold-bright">
                  Explore Elite Vault
                </h3>
                <p className="mt-1 text-[12.5px] text-[#e5d5bc]">
                  View Legendary, Seasonal, Event & Exclusive badges on Page 2
                </p>
                <button
                  onClick={() => setPage(2)}
                  className="btn-gold-cta mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12.5px] font-bold cursor-pointer"
                >
                  <span>Continue to Page 2</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Case D: Page 3 — Complete Unified 61-Badge Archive with Rarity Filter */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] text-[#cbb99d]">
                Full Imperial Vault —{' '}
                <span className="text-[#ffe49e] font-semibold">
                  {archiveBadges.length}
                </span>{' '}
                of {ALL_BADGES.length} badges across all 12 realms
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'].map(
                  (r) => (
                    <button
                      key={r}
                      onClick={() => setArchiveRarity(r)}
                      className={`px-3 py-1 rounded-full text-[11.5px] font-medium border transition-all cursor-pointer ${
                        archiveRarity === r
                          ? 'bg-[#e6ba60]/20 border-[#f1c76c] text-[#fff4d6]'
                          : 'bg-[#15100e] border-white/10 text-[#b7a790] hover:border-[#d4a44c]/40'
                      }`}
                    >
                      {r}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3.5">
              {archiveBadges.map((badge) => (
                <button
                  key={badge.id}
                  onClick={() => onSelectBadge(badge)}
                  className="imperial-card badge-tile rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer group"
                >
                  <CardCornerOrnaments />
                  <div className="w-full flex items-center justify-between mb-1">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        RARITY_STYLES[badge.rarity]?.pill
                      }`}
                    >
                      {badge.rarity}
                    </span>
                    {badge.earned ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-amber-400/80" />
                    )}
                  </div>
                  <div className="relative my-2 w-20 h-20 flex items-center justify-center">
                    <img
                      src={badge.image}
                      alt={badge.name}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)]"
                    />
                  </div>
                  <h4 className="text-[13px] font-semibold text-[#fff4df] group-hover:text-[#ffe39b]">
                    {badge.name}
                  </h4>
                  <p className="mt-0.5 text-[11px] text-[#a5947a]">
                    +{badge.xp.toLocaleString()} XP
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Centered Pagination Bar (1 | 2 | 3 | →) */}
        <div className="flex justify-center pt-1 pb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#130e0c]/92 border border-[#d4a44c]/35 shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-md">
            {[1, 2, 3].map((num) => {
              const isCurrent = activeFilter === 'all' && page === num;
              return (
                <button
                  key={num}
                  onClick={() => {
                    if (num === 3 && onOpenPage3) {
                      onOpenPage3();
                      return;
                    }
                    setActiveFilter('all');
                    setPage(num);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-8 h-8 rounded-full text-[13px] font-bold transition-all cursor-pointer flex items-center justify-center ${
                    isCurrent
                      ? 'btn-gold-cta scale-105'
                      : 'text-[#d8c7ac] hover:text-white hover:bg-white/[0.08]'
                  }`}
                  aria-label={`Page ${num}`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {num}
                </button>
              );
            })}
            <button
              onClick={() => {
                if (page === 2 && onOpenPage3) {
                  onOpenPage3();
                  return;
                }
                setActiveFilter('all');
                setPage((prev) => (prev >= 2 ? 1 : prev + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-8 h-8 rounded-full text-[#e4c488] hover:text-white hover:bg-white/[0.08] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next page"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
