import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Share2,
  Clock,
  Check,
} from 'lucide-react';
import { ALL_BADGES } from '../data/badgesData';
import {
  CardCornerOrnaments,
  CrownIcon,
  ImperialAvatarCrown,
  TrophyGoldIcon,
  StarGoldIcon,
  UsersGoldIcon,
  RubyDiamondIcon,
  FieryOrbIcon,
  GoldLockIcon,
  GoldCalendarIcon,
} from './ImperialIcons';

function getBadgeDetails(badge, userLevel) {
  if (badge.id === 'leg-dragon') {
    return {
      displayRarity: 'Legendary',
      displayCategory: 'Legendary',
      unlockedLabel: 'Forever',
      tagline: 'The ultimate symbol of power and legacy.',
      lore: 'Claimed by only the greatest. The Dragon Legend badge represents unmatched strength, wisdom, and eternal glory in the Empire of Chinese.',
      timestamp: 'Nov 27, 2026 • 09:45 AM',
      requirements: [
        { icon: 'trophy', label: 'Reach Empire Level 50', current: userLevel, target: 50, text: `${userLevel} / 50` },
        { icon: 'star', label: 'Win 1000 Battles', current: 428, target: 1000, text: '428 / 1,000' },
        { icon: 'crown', label: 'Be Top 1 in Leaderboard (Season)', current: 0, target: 1, text: '0 / 1' },
      ],
      relatedIds: [
        'leg-phoenix',
        'leg-celestial',
        'leg-imperial',
        'leg-timeless',
        'spc-dragon-rider',
      ],
    };
  }

  const catShort = (badge.categoryTitle || 'Imperial').replace(' Badges', '');
  const reqLevel = badge.rarity === 'Mythic' ? 50 : badge.rarity === 'Legendary' ? 40 : 25;
  return {
    displayRarity: badge.rarity || 'Legendary',
    displayCategory: catShort,
    unlockedLabel: badge.earned ? 'Forever' : `${badge.progress || 75}%`,
    tagline: `An immortal emblem of ${catShort.toLowerCase()} mastery.`,
    lore:
      badge.description ||
      `Bestowed upon honored sovereigns who embody the spirit of ${badge.name} across the Empire of Chinese.`,
    timestamp: `${badge.earnedDate || 'Nov 27, 2026'} • 09:45 AM`,
    requirements: [
      {
        icon: 'trophy',
        label: `Reach Empire Level ${reqLevel}`,
        current: Math.min(userLevel, reqLevel),
        target: reqLevel,
        text: `${Math.min(userLevel, reqLevel)} / ${reqLevel}`,
      },
      {
        icon: 'star',
        label: badge.requirement || 'Complete Imperial Trials',
        current: badge.earned ? 100 : badge.progress || 72,
        target: 100,
        text: badge.earned ? '100 / 100' : `${badge.progress || 72} / 100`,
      },
      {
        icon: 'crown',
        label: `Earn +${(badge.xp || 500).toLocaleString()} Imperial XP`,
        current: badge.earned ? 1 : 0,
        target: 1,
        text: badge.earned ? '1 / 1' : '0 / 1',
      },
    ],
    relatedIds: null,
  };
}

export default function BadgeDetailView({
  badge,
  topBarSlot,
  profile,
  isTracked,
  isEquipped,
  onToggleTrack,
  onToggleEquip,
  onShare,
  onSelectBadge,
  onBackToLibrary,
  onViewAchievements,
}) {
  const activeBadge =
    badge || ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0];

  const currentIdx = ALL_BADGES.findIndex((b) => b.id === activeBadge.id);
  const handlePrev = () => {
    const prevIdx = (currentIdx - 1 + ALL_BADGES.length) % ALL_BADGES.length;
    onSelectBadge(ALL_BADGES[prevIdx]);
  };
  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % ALL_BADGES.length;
    onSelectBadge(ALL_BADGES[nextIdx]);
  };

  const details = getBadgeDetails(activeBadge, profile?.level || 32);

  const relatedBadges = details.relatedIds
    ? details.relatedIds
        .map((id) => ALL_BADGES.find((b) => b.id === id))
        .filter(Boolean)
    : ALL_BADGES.filter(
        (b) =>
          b.id !== activeBadge.id &&
          (b.categoryId === activeBadge.categoryId || b.rarity === activeBadge.rarity)
      ).slice(0, 5);

  const isDragonHero = activeBadge.id === 'leg-dragon';

  return (
    <main className="relative flex-1 flex flex-col min-h-screen overflow-hidden">
      {/* Full-Bleed Scenic Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {isDragonHero ? (
          /* Unified seamless Page 3 artwork + mathematically locked SVG golden calligraphy inside the blank pedestal plaque */
          <svg
            viewBox="0 0 1264 842"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block"
            aria-label="Dragon Legend Imperial Pedestal Showcase"
          >
            <defs>
              <linearGradient id="plaqueTextGold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF8D8" />
                <stop offset="52%" stopColor="#F3CA6E" />
                <stop offset="100%" stopColor="#C88D32" />
              </linearGradient>
              <filter id="plaqueTextGlow" x="-20%" y="-40%" width="140%" height="180%">
                <feDropShadow dx="0" dy="2" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.95" />
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F5B841" floodOpacity="0.45" />
              </filter>
            </defs>
            <image
              href="/assets/page3-dragon-stage.jpg"
              x="0"
              y="0"
              width="1264"
              height="842"
              preserveAspectRatio="none"
            />
            <text
              x="474"
              y="539"
              textAnchor="middle"
              dominantBaseline="central"
              fill="url(#plaqueTextGold)"
              filter="url(#plaqueTextGlow)"
              style={{
                fontFamily: "'Kaushan Script', 'Playfair Display', Georgia, serif",
                fontSize: '34px',
                letterSpacing: '0.5px',
              }}
            >
              Dragon Legend
            </text>
          </svg>
        ) : (
          <img
            src="/assets/detail-stage-bg.jpg"
            alt="Imperial Palace Mountain Vista"
            className="w-full h-full object-cover object-center"
          />
        )}
        {/* Subtle edge darkening so TopBar & bottom cards read crisply without dulling the dragon */}
        <div
          className="absolute inset-0"
          style={{
            background: isDragonHero
              ? 'linear-gradient(180deg, rgba(10,6,7,0.42) 0%, rgba(10,6,7,0.04) 22%, rgba(10,6,7,0.06) 72%, rgba(10,6,7,0.72) 100%)'
              : 'linear-gradient(180deg, rgba(10,7,8,0.52) 0%, rgba(12,8,9,0.22) 26%, rgba(12,8,9,0.42) 72%, rgba(10,7,7,0.90) 100%)',
          }}
        />
      </div>

      {/* Seamless Floating Imperial TopBar */}
      {topBarSlot && <div className="relative z-30">{topBarSlot}</div>}

      {/* Breadcrumb Row */}
      <div className="relative z-20 px-4 sm:px-6 lg:px-7 pt-0.5 pb-1 flex items-center gap-2 text-[13px] font-medium">
        <button
          onClick={onBackToLibrary}
          className="inline-flex items-center gap-1.5 text-[#ebd8b8] hover:text-[#ffe49e] transition-colors cursor-pointer drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]"
        >
          <ArrowLeft className="w-4 h-4 text-[#ebb95c]" />
          <span>Badge Library</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#b59f80]" />
        <span className="text-[#fff6e5] font-semibold drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
          {activeBadge.name}
        </span>
      </div>

      {/* Main Middle Stage: Left Pedestal Showcase + Right Imperial Dossier Card */}
      <div className="relative z-10 flex-1 px-4 sm:px-6 lg:px-7 py-2 grid grid-cols-1 xl:grid-cols-[1.12fr_0.88fr] gap-5 items-center">
        {/* Left Pedestal Zone */}
        <div className="relative flex flex-col items-center justify-end min-h-[380px] sm:min-h-[470px] xl:min-h-[520px] select-none">
          {/* Left Carousel Arrow (<) */}
          <button
            onClick={handlePrev}
            aria-label="Previous badge"
            className="imperial-seal-btn absolute left-1 sm:left-3 top-[45%] -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center text-[#f4d07d] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Carousel Arrow (>) */}
          <button
            onClick={handleNext}
            aria-label="Next badge"
            className="imperial-seal-btn absolute right-1 sm:right-3 top-[45%] -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center text-[#f4d07d] hover:text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {isDragonHero ? (
            /* Unified stage artwork + locked SVG plaque text already centered cleanly behind left column */
            <div className="w-full h-full min-h-[380px] sm:min-h-[470px] xl:min-h-[520px]" />
          ) : (
            /* Dynamic Pedestal Showcase for all other 60 badges when cycling < > or clicking any badge */
            <div className="relative flex flex-col items-center justify-center w-full">
              {/* Rotating sunburst + radiant glow behind badge */}
              <div className="pointer-events-none absolute top-[2%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full imperial-sunburst opacity-75" />
              <div
                className="pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full blur-2xl opacity-75 animate-pulse-glow"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,180,62,0.52) 0%, rgba(220,56,22,0.28) 50%, transparent 74%)',
                }}
              />

              {/* Orbital 3D energy ring */}
              <div
                className="pointer-events-none absolute top-[34%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] sm:w-[440px] sm:h-[440px] z-10"
                style={{ perspective: '750px' }}
              >
                <div className="relative w-full h-full rounded-full border-2 border-[#ffe088]/65 shadow-[0_0_26px_rgba(255,184,56,0.7),inset_0_0_22px_rgba(255,104,28,0.38)] pedestal-energy-orbit">
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#fff9db] shadow-[0_0_16px_5px_#ffd25e]" />
                </div>
              </div>

              {/* Crowned Medallion Floating Above Pedestal */}
              <div className="relative z-20 -mb-14 sm:-mb-16 animate-float-majestic">
                <div className="relative w-[290px] h-[290px] sm:w-[345px] sm:h-[345px] flex items-center justify-center">
                  <div className="absolute inset-4 rounded-full p-[7px] avatar-gold-ring">
                    <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#3d140c]/95 via-[#180a08]/95 to-[#2f1109]/95 flex items-center justify-center p-8 shadow-[inset_0_0_46px_rgba(255,134,36,0.52)]">
                      <img
                        src={activeBadge.image}
                        alt={activeBadge.name}
                        className="relative z-10 w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)]"
                      />
                    </div>
                  </div>
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 drop-shadow-[0_6px_18px_rgba(255,184,54,0.95)]">
                    <ImperialAvatarCrown className="w-[82px] h-[64px]" />
                  </div>
                </div>
              </div>

              {/* 3D Golden Pedestal Base + Plaque */}
              <div className="relative z-10 w-full max-w-[490px] flex flex-col items-center">
                <img
                  src="/assets/detail-pedestal.png"
                  alt="Imperial Golden Pedestal"
                  className="w-full h-auto object-contain drop-shadow-[0_20px_36px_rgba(0,0,0,0.95)]"
                />
                <div className="plaque-shimmer relative -mt-[78px] sm:-mt-[92px] z-20 px-9 sm:px-12 py-2.5 rounded-lg bg-gradient-to-b from-[#1e0f0b]/96 via-[#100807]/98 to-[#200f09]/96 border-[1.5px] border-[#f2c96c]/90 shadow-[0_10px_28px_rgba(0,0,0,0.94),0_0_22px_rgba(242,184,72,0.38)] overflow-hidden">
                  <span className="pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rotate-45 bg-[#1b0f0a] border border-[#f6d075]" />
                  <span className="pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rotate-45 bg-[#1b0f0a] border border-[#f6d075]" />
                  <span className="relative z-10 font-calligraphy text-[24px] sm:text-[29px] leading-none text-gold-bright drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)] whitespace-nowrap">
                    {activeBadge.name}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Translucent Imperial Dossier Card (exact match to screenshot) */}
        <div
          className="relative rounded-2xl p-5 sm:p-6 overflow-hidden border border-[#d8a750]/45 shadow-[0_16px_44px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,232,168,0.18)] backdrop-blur-md"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,14,12,0.80) 0%, rgba(16,10,9,0.88) 100%)',
          }}
        >
          <CardCornerOrnaments />

          {/* Top Rarity Pill */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#5a140d]/92 via-[#8c2712]/85 to-[#4b120b]/92 border border-[#f29b4b]/75 text-[12.5px] font-semibold text-[#ffe8bd] shadow-[0_0_18px_rgba(238,110,36,0.42)]">
              <FieryOrbIcon className="w-4 h-4" />
              <span>{details.displayRarity}</span>
            </span>
          </div>

          {/* Serif Title + Clickable Golden Crown (also toggles Equip!) */}
          <div className="relative z-10 mt-3 flex items-center gap-3 flex-wrap">
            <h1 className="font-serif-display text-[34px] sm:text-[42px] font-bold leading-none text-[#fff7e8] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              {activeBadge.name}
            </h1>
            <button
              onClick={() => activeBadge.earned && onToggleEquip(activeBadge)}
              title={isEquipped ? 'Equipped on Profile (click to unequip)' : 'Click crown to equip on Hero Profile'}
              className="cursor-pointer transition-transform hover:scale-110"
            >
              <CrownIcon className="w-9 h-8 drop-shadow-[0_0_12px_rgba(244,192,76,0.72)]" />
            </button>
          </div>

          <p className="relative z-10 mt-1.5 font-serif-display italic text-[15px] text-[#e8cf9f]">
            {details.tagline}
          </p>

          <p className="relative z-10 mt-2.5 text-[13.5px] leading-relaxed text-[#e0d3bf]">
            {details.lore}
          </p>

          {/* 3 Rounded Pill Metadata Boxes */}
          <div className="relative z-10 mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-full bg-[#150e0c]/88 border border-[#d4a44c]/35 px-3 py-2 flex items-center justify-center gap-2.5">
              <RubyDiamondIcon className="w-6 h-6 shrink-0" />
              <div className="leading-tight min-w-0">
                <div className="text-[10.5px] text-[#b4a186]">Rarity</div>
                <div className="text-[12.5px] font-semibold text-[#fff4df] truncate">
                  {details.displayRarity}
                </div>
              </div>
            </div>

            <div className="rounded-full bg-[#150e0c]/88 border border-[#d4a44c]/35 px-3 py-2 flex items-center justify-center gap-2.5">
              <StarGoldIcon className="w-6 h-6 shrink-0" />
              <div className="leading-tight min-w-0">
                <div className="text-[10.5px] text-[#b4a186]">Category</div>
                <div className="text-[12.5px] font-semibold text-[#fff4df] truncate">
                  {details.displayCategory}
                </div>
              </div>
            </div>

            <div className="rounded-full bg-[#150e0c]/88 border border-[#d4a44c]/35 px-3 py-2 flex items-center justify-center gap-2.5">
              <GoldCalendarIcon className="w-6 h-6 shrink-0" />
              <div className="leading-tight min-w-0">
                <div className="text-[10.5px] text-[#b4a186]">Unlocked</div>
                <div className="text-[12.5px] font-semibold text-[#fff4df] truncate">
                  {details.unlockedLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Unlock Requirements Sub-Panel */}
          <div className="relative z-10 mt-4 rounded-xl bg-[#110c0a]/85 border border-[#d4a44c]/30 p-3.5 sm:p-4">
            <div className="flex items-center gap-2 mb-2.5">
              <GoldLockIcon className="w-4 h-4 shrink-0" />
              <h3 className="text-[14px] font-semibold text-[#fff3dc]">
                Unlock Requirements
              </h3>
            </div>

            <div className="space-y-2.5">
              {details.requirements.map((req, idx) => {
                const pct = Math.min(100, Math.round((req.current / req.target) * 100));
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-[minmax(0,1.25fr)_1fr_auto] items-center gap-3 text-[12.5px]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {req.icon === 'trophy' && (
                        <TrophyGoldIcon className="w-4 h-4 shrink-0" />
                      )}
                      {req.icon === 'star' && (
                        <StarGoldIcon className="w-4 h-4 shrink-0" />
                      )}
                      {req.icon === 'crown' && (
                        <CrownIcon className="w-4 h-3.5 shrink-0" />
                      )}
                      <span className="text-[#e7dac4] truncate">{req.label}</span>
                    </div>

                    <div className="h-[7px] rounded-full bg-[#241c17] border border-[#d4a44c]/20 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f1c462] to-[#fff0b3] shadow-[0_0_8px_rgba(244,196,86,0.7)] transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <span className="text-[12px] font-semibold text-[#e6d7be] tabular-nums min-w-[64px] text-right">
                      {req.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Buttons: Track Progress + Share */}
          <div className="relative z-10 mt-4 flex items-center gap-3">
            <button
              onClick={() => onToggleTrack(activeBadge)}
              className={`flex-1 py-2.5 px-5 rounded-full text-[13.5px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isTracked
                  ? 'bg-gradient-to-b from-[#2f4b28] to-[#1a2f17] border border-emerald-400/70 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.28)]'
                  : 'btn-gold-cta'
              }`}
            >
              {isTracked ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.6]" />
                  <span>Tracking Progress</span>
                </>
              ) : (
                <>
                  <CrownIcon className="w-5 h-4" />
                  <span>Track Progress</span>
                </>
              )}
            </button>

            <button
              onClick={() => onShare(activeBadge)}
              className="px-5 py-2.5 rounded-full bg-[#18110e]/90 hover:bg-[#281b15] border border-[#d4a44c]/45 hover:border-[#f6d383] text-[13px] font-semibold text-[#f5e7ce] inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#ebb95c]" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Showcase Row: Related Badges + Achievement Preview */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-7 pb-5 pt-1 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-4">
        {/* Bottom-Left: Related Badges */}
        <div className="imperial-library-card rounded-2xl px-4 sm:px-5 py-3.5 flex flex-col justify-between overflow-hidden">
          <CardCornerOrnaments />

          <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2.5">
              <UsersGoldIcon className="w-6 h-5" />
              <h3 className="text-[15px] font-semibold text-[#fff5e2]">
                Related Badges
              </h3>
            </div>
            <button
              onClick={onBackToLibrary}
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#d8c4a4] hover:text-[#ffe49e] cursor-pointer group"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-3 sm:grid-cols-5 gap-2 items-end">
            {relatedBadges.map((rb) => (
              <button
                key={rb.id}
                onClick={() => onSelectBadge(rb)}
                className="badge-tile group flex flex-col items-center text-center py-0.5 cursor-pointer focus:outline-none"
              >
                <div className="w-[62px] h-[62px] sm:w-[70px] sm:h-[70px] flex items-center justify-center">
                  <img
                    src={rb.image}
                    alt={rb.name}
                    className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.82)]"
                  />
                </div>
                <span className="mt-1 text-[11px] leading-[1.2] font-medium text-[#e4d8c4] group-hover:text-[#fff3d2]">
                  {rb.shortLabel.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom-Right: Achievement Preview */}
        <div className="imperial-library-card rounded-2xl relative overflow-hidden px-4 sm:px-5 py-3.5 flex flex-col justify-between min-h-[158px]">
          <img
            src="/assets/detail-achievement-bg.jpg"
            alt="Golden Sunset Imperial Pagodas"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,11,9,0.92) 0%, rgba(16,11,9,0.78) 54%, rgba(16,11,9,0.22) 100%)',
            }}
          />
          <CardCornerOrnaments />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <TrophyGoldIcon className="w-5 h-5" />
              <h3 className="text-[15px] font-semibold text-[#fff5e2]">
                Achievement Preview
              </h3>
            </div>
            <button
              onClick={onViewAchievements}
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#e4d0b0] hover:text-[#ffe49e] cursor-pointer group"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Content Row */}
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 my-auto">
            <div className="flex items-center gap-3.5">
              <div className="relative w-[82px] h-[82px] shrink-0 rounded-full p-[2px] bg-gradient-to-b from-[#ffebaa]/80 via-[#d88e2e]/50 to-[#702612]/60 shadow-[0_0_24px_rgba(244,162,48,0.55)] overflow-hidden flex items-center justify-center">
                <img
                  src={
                    isDragonHero
                      ? '/assets/dragon-achievement-circle.png'
                      : activeBadge.image
                  }
                  alt={activeBadge.name}
                  className={`w-full h-full ${
                    isDragonHero ? 'object-cover rounded-full' : 'object-contain p-1.5'
                  }`}
                />
              </div>

              <div className="leading-snug">
                <h4 className="text-[15.5px] font-bold text-[#fff6e4]">
                  {activeBadge.name} Achieved!
                </h4>
                <p className="mt-0.5 text-[12px] text-[#dfd1bc]">
                  You have unlocked the {activeBadge.name} badge.
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-[#cab89d]">
                  <Clock className="w-3.5 h-3.5 text-[#e6ba60]" />
                  <span>{details.timestamp}</span>
                </p>
              </div>
            </div>

            {/* Right-side Golden Calligraphic Motto */}
            <div className="hidden sm:block text-right pr-1 transform -rotate-[5deg] select-none shrink-0">
              <span className="font-calligraphy text-[26px] lg:text-[29px] leading-[1.05] text-gold-bright drop-shadow-[0_3px_14px_rgba(0,0,0,0.98)] block">
                Your Glory
                <br />
                Lives Forever
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
