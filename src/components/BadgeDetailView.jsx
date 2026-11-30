import React, { useMemo, useState } from 'react';
import {
  CaretLeft,
  CaretRight,
  Crosshair,
  ShareNetwork,
  ShieldCheck,
  Check,
  Sparkle,
  LockSimple,
  Sword,
} from './PhosphorIcons';
import {
  RubyDiamondIcon,
  FieryOrbIcon,
  GoldLockIcon,
  GoldCalendarIcon,
  CardCornerOrnaments,
} from './ImperialIcons';
import { ALL_BADGES, RARITY_STYLES } from '../data/badgesData';
import EmberParticles from './EmberParticles';
import BadgeArtwork from './BadgeArtwork';

const DRAGON_LEGEND_RELATED_IDS = [
  'spc-dragon-rider',
  'leg-phoenix',
  'leg-imperial',
  'rank-emperor',
  'rare-ultimate-emperor',
];

function buildUnlockRequirements(badge, progressPct = 100) {
  const ratio = Math.max(0, Math.min(1, progressPct / 100));
  if (badge.id === 'leg-dragon') {
    return [
      { label: 'Win 100 Dragon Battles', current: Math.round(100 * ratio), total: 100, tone: 'crimson' },
      { label: 'Collect 50 Dragon Scales', current: Math.round(50 * ratio), total: 50, tone: 'amber' },
      { label: 'Reach Imperial Rank 5', current: Math.max(1, Math.round(5 * ratio)), total: 5, tone: 'crimson' },
    ];
  }
  const xpVal = badge.xp ?? 250;
  const base = Math.max(10, Math.round(xpVal / 8));
  return [
    { label: `Complete ${base} ${badge.categoryTitle} Trials`, current: Math.round(base * ratio), total: base, tone: 'crimson' },
    { label: `Earn ${xpVal} Imperial XP`, current: Math.round(xpVal * ratio), total: xpVal, tone: 'amber' },
    { label: 'Verify Sovereign Standing in Realm', current: Math.max(1, Math.round(5 * ratio)), total: 5, tone: 'crimson' },
  ];
}

function getBadgeQuote(badge) {
  if (badge.id === 'leg-dragon') {
    return '“Master of the Dragon Realm, awarded to those who conquer the mythic beasts and rise as legends of the Empire.”';
  }
  return `“${badge.description}”`;
}

export default function BadgeDetailView({
  badge,
  topBar,
  onSelectBadge,
  onNavigate,
  isEquipped,
  isTracked,
  badgeProgress = {},
  onAdvanceProgress,
  onEquip,
  onToggleTrack,
  onShare,
  showEmbers = true,
  badgeArtMode = 'raster',
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeBadge =
    badge ||
    ALL_BADGES.find((b) => b.id === 'leg-dragon') ||
    ALL_BADGES[0];

  const activeIndex = useMemo(
    () => Math.max(0, ALL_BADGES.findIndex((b) => b.id === activeBadge.id)),
    [activeBadge.id]
  );

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + ALL_BADGES.length) % ALL_BADGES.length;
    onSelectBadge(ALL_BADGES[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % ALL_BADGES.length;
    onSelectBadge(ALL_BADGES[nextIdx]);
  };

  const relatedBadges = useMemo(() => {
    if (activeBadge.id === 'leg-dragon') {
      return DRAGON_LEGEND_RELATED_IDS.map((id) =>
        ALL_BADGES.find((b) => b.id === id)
      ).filter(Boolean);
    }
    const sameCat = ALL_BADGES.filter(
      (b) => b.categoryId === activeBadge.categoryId && b.id !== activeBadge.id
    );
    const others = ALL_BADGES.filter(
      (b) => b.categoryId !== activeBadge.categoryId && b.id !== activeBadge.id
    );
    return [...sameCat, ...others].slice(0, 5);
  }, [activeBadge]);

  const activeProgress = badgeProgress[activeBadge.id] ?? 100;
  const isLocked = activeProgress < 100;

  const requirements = useMemo(
    () => buildUnlockRequirements(activeBadge, activeProgress),
    [activeBadge, activeProgress]
  );

  const categoryChipLabel =
    activeBadge.id === 'leg-dragon'
      ? 'Achievement'
      : activeBadge.categoryTitle.replace(' Badges', '').replace(' Titles', '');

  const earnedLabel =
    activeBadge.id === 'leg-dragon'
      ? 'October 26, 2024'
      : activeBadge.earnedDate;

  const rarityStyle = RARITY_STYLES[activeBadge.rarity] || RARITY_STYLES.Legendary;

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: -ny * 6, y: nx * 8 });
  };

  return (
    <div className="relative flex-1 flex flex-col min-w-0 min-h-screen overflow-hidden bg-[#0a0706]">
      {/* FULL-BLEED SCENIC IMPERIAL PALACE & SKY DRAGON BACKDROP (Never clips foreground badge!) */}
      <div className="pointer-events-none fixed lg:absolute inset-0 z-0 overflow-hidden">
        <img
          src="/assets/detail-stage-bg.jpg"
          alt="Imperial Mountain Palace and Sky Dragon"
          className="w-full h-full object-cover object-[42%_28%] scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,7,6,0.52) 0%, rgba(10,7,6,0.12) 26%, rgba(10,7,6,0.22) 64%, rgba(9,6,5,0.92) 96%, #090605 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 56% at 32% 48%, rgba(255,196,86,0.14) 0%, transparent 62%)',
          }}
        />
      </div>

      {showEmbers && <EmberParticles count={16} />}

      {/* TopBar */}
      {topBar && <div className="relative z-30">{topBar}</div>}

      {/* Main Page 3 Showcase Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-between px-4 sm:px-6 lg:px-7 pb-5 pt-0.5 max-w-[1440px] w-full mx-auto">
        {/* Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-[12.5px] sm:text-[13px] font-medium text-[#d5c3a8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            <button
              onClick={() => onNavigate('badges')}
              className="inline-flex items-center gap-1 hover:text-[#ffe191] transition-colors cursor-pointer"
            >
              <CaretLeft size={14} weight="bold" />
              <span>Badge Library</span>
            </button>
            <span className="text-[#8e7a5e]">/</span>
            <span className="text-[#fff5de] font-semibold">
              {activeBadge.name}
            </span>
          </div>

          <span className="text-[11.5px] font-semibold text-[#cbb48c] bg-[#16100d]/80 border border-[#d4a44c]/30 px-2.5 py-0.5 rounded-full">
            Badge {activeIndex + 1} of {ALL_BADGES.length} • Page 3 of 3
          </span>
        </div>

        {/* HERO SPLIT STAGE: Left Self-Contained Pedestal Showcase + Right Imperial Dossier Card */}
        <div className="flex-1 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-6 lg:gap-5 py-1">
          {/* LEFT SHOWCASE COLUMN: Never-Clipped Custom Vector Badge + Tiered Golden Pedestal + Locked Nameplate */}
          <div
            className="relative flex-1 w-full flex items-center justify-center min-h-[380px] sm:min-h-[430px] lg:min-h-[470px]"
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            {/* Left Carousel Arrow */}
            <button
              onClick={handlePrev}
              aria-label="Previous badge"
              title="Previous Badge"
              className="imperial-seal-btn absolute left-0 sm:left-2 top-[44%] -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center text-[#f5d896] hover:text-white cursor-pointer"
            >
              <CaretLeft size={20} weight="bold" />
            </button>

            {/* Right Carousel Arrow */}
            <button
              onClick={handleNext}
              aria-label="Next badge"
              title="Next Badge"
              className="imperial-seal-btn absolute right-0 sm:right-2 top-[44%] -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center text-[#f5d896] hover:text-white cursor-pointer"
            >
              <CaretRight size={20} weight="bold" />
            </button>

            {/* UNIFIED SELF-CONTAINED PEDESTAL + CLEAN BADGE + IMPRESSIVE DIVINE EFFECTS */}
            <div className="relative flex flex-col items-center justify-center w-full max-w-[460px] px-8 sm:px-4 select-none">
              {/* Multi-Layer Cinematic Divine Energy Behind the Badge Icon (Zero Circles / Zero Fake Crown) */}
              <div
                className="pointer-events-none absolute top-[35%] left-1/2 w-[440px] h-[440px] sm:w-[540px] sm:h-[540px] divine-rays-primary mix-blend-screen"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-[35%] left-1/2 w-[390px] h-[390px] sm:w-[470px] sm:h-[470px] divine-rays-secondary mix-blend-screen"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-[35%] left-1/2 w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] divine-aura-core"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-[35%] left-1/2 w-[300px] sm:w-[370px] h-[5px] divine-flare-beam mix-blend-screen"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-[35%] left-1/2 w-[240px] sm:w-[300px] h-[240px] sm:h-[300px] -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-55"
                style={{
                  background: `radial-gradient(circle, ${rarityStyle.glow} 0%, transparent 72%)`,
                }}
                aria-hidden="true"
              />

              {/* Rising Golden & Crimson Celestial Sparks Behind the Icon */}
              <div
                className="pointer-events-none absolute top-[12%] left-1/2 -translate-x-1/2 w-[280px] sm:w-[340px] h-[260px] z-10 overflow-visible"
                aria-hidden="true"
              >
                {[
                  { left: '16%', top: '68%', size: 5, dur: '3.1s', delay: '0s', color: '#ffe596' },
                  { left: '28%', top: '76%', size: 4, dur: '3.7s', delay: '0.8s', color: '#ff9d3b' },
                  { left: '42%', top: '62%', size: 6, dur: '2.9s', delay: '1.4s', color: '#fff3c4' },
                  { left: '58%', top: '74%', size: 4, dur: '3.5s', delay: '0.4s', color: '#ff7b2e' },
                  { left: '72%', top: '66%', size: 5, dur: '3.2s', delay: '1.9s', color: '#ffe596' },
                  { left: '84%', top: '72%', size: 4, dur: '3.9s', delay: '1.1s', color: '#ffd166' },
                  { left: '22%', top: '48%', size: 3.5, dur: '2.7s', delay: '2.1s', color: '#fff7d6' },
                  { left: '78%', top: '52%', size: 3.5, dur: '3.0s', delay: '0.6s', color: '#ffa940' },
                ].map((s, idx) => (
                  <span
                    key={idx}
                    className="divine-spark absolute rounded-full"
                    style={{
                      left: s.left,
                      top: s.top,
                      width: `${s.size}px`,
                      height: `${s.size}px`,
                      background: s.color,
                      boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
                      '--spark-dur': s.dur,
                      '--spark-delay': s.delay,
                    }}
                  />
                ))}
              </div>

              {/* Clean, Bold, Unobstructed Badge Icon with Interactive 3D Tilt & Levitation */}
              <div
                className="relative z-20 w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] xl:w-[340px] xl:h-[340px] flex items-center justify-center overflow-visible transition-transform duration-200 ease-out"
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                <div className="hero-badge-float w-full h-full flex items-center justify-center overflow-visible drop-shadow-[0_0_28px_rgba(255,196,74,0.55)]">
                  <BadgeArtwork
                    badge={activeBadge}
                    mode={badgeArtMode}
                    hero={true}
                    locked={isLocked}
                  />
                </div>
              </div>

              {/* Golden Light Pool Cast onto Pedestal Surface */}
              <div
                className="pointer-events-none relative z-15 w-[220px] sm:w-[270px] h-[28px] -mt-[34px] mb-[6px] blur-lg opacity-80"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(255,224,126,0.75) 0%, rgba(255,142,36,0.35) 55%, transparent 80%)',
                }}
                aria-hidden="true"
              />

              {/* Transparent 3D Tiered Golden Pedestal with Crimson Ribbons */}
              <div className="relative z-10 w-[320px] sm:w-[390px] xl:w-[430px] -mt-[42px] sm:-mt-[50px] xl:-mt-[56px] pointer-events-none">
                <img
                  src="/assets/detail-pedestal.png"
                  alt="Imperial Golden Pedestal"
                  className="w-full h-auto object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.92)]"
                />
              </div>

              {/* Ornate Gilded Lacquer Nameplate Plaque — Locked to Pedestal Front */}
              <div className="relative z-30 -mt-[78px] sm:-mt-[92px] xl:-mt-[100px] px-1">
                <div className="plaque-shimmer relative min-w-[218px] sm:min-w-[258px] px-6 py-2.5 rounded-lg bg-gradient-to-b from-[#231712] via-[#130c09] to-[#0c0705] border-2 border-[#e9bd62] shadow-[0_10px_28px_rgba(0,0,0,0.92),inset_0_0_0_1.5px_rgba(122,74,18,0.85),0_0_24px_rgba(244,192,78,0.35)] text-center overflow-hidden">
                  {/* Corner Gold Rivets */}
                  <span className="pointer-events-none absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#ffe8a3] shadow-[0_0_4px_#ffd466]" />
                  <span className="pointer-events-none absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ffe8a3] shadow-[0_0_4px_#ffd466]" />
                  <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#ffe8a3] shadow-[0_0_4px_#ffd466]" />
                  <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ffe8a3] shadow-[0_0_4px_#ffd466]" />

                  <div className="font-serif-display text-[20px] sm:text-[23px] font-bold tracking-[0.04em] text-gold-bright drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] leading-tight whitespace-nowrap">
                    {activeBadge.name}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: IMPERIAL DOSSIER CARD */}
          <aside className="imperial-library-card relative w-full lg:w-[445px] xl:w-[475px] shrink-0 rounded-[16px] px-5 sm:px-6 py-5">
            <CardCornerOrnaments />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-serif-display text-[32px] sm:text-[37px] leading-[1.06] font-bold text-[#fff8e8] drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]">
                  {activeBadge.name}
                </h2>
                <span className="shrink-0 mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#241913] border border-[#e3b558]/40 text-[11px] font-bold text-[#f7d37c]">
                  <Sparkle size={13} weight="fill" className="text-[#f7c852]" />
                  +{activeBadge.xp ?? 250} XP
                </span>
              </div>

              {/* Status Pills Row */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gradient-to-b from-[#6e1515]/90 to-[#420b0b]/95 border border-[#e38664]/50 text-[12px] font-semibold text-[#ffe8cc] shadow-[inset_0_1px_0_rgba(255,212,170,0.28)]">
                  <RubyDiamondIcon className="w-4 h-4" />
                  <span>{activeBadge.rarity}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#241b16]/90 border border-[#d4a44c]/30 text-[12px] font-semibold text-[#ede0c9]">
                  <FieryOrbIcon className="w-4 h-4" />
                  <span>{categoryChipLabel}</span>
                </span>

                {isLocked ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#241612]/95 border border-[#f59e0b]/55 text-[12px] font-semibold text-[#ffd685]">
                    <LockSimple size={14} weight="fill" className="text-[#f5b442]" />
                    <span>In Progress • {activeProgress}%</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#2a1f16]/95 border border-[#e5b85c]/45 text-[12px] font-semibold text-[#ffe4a0]">
                    <GoldLockIcon className="w-4 h-4" />
                    <span>Unlocked</span>
                  </span>
                )}
              </div>

              {/* Earned Date or Progression Status */}
              <div className="mt-3 flex items-center gap-2 text-[13px] text-[#cbb89b]">
                <GoldCalendarIcon className="w-4 h-4 shrink-0" />
                {isLocked ? (
                  <span>
                    Status:{' '}
                    <strong className="font-semibold text-[#ffd98a]">
                      {100 - activeProgress}% remaining to unlock
                    </strong>
                  </span>
                ) : (
                  <span>
                    Earned:{' '}
                    <strong className="font-semibold text-[#fff3da]">
                      {earnedLabel}
                    </strong>
                  </span>
                )}
              </div>

              {/* Lore Quote */}
              <p className="mt-3.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#e8dac3]">
                {getBadgeQuote(activeBadge)}
              </p>

              {/* Unlock Requirements */}
              <div className="mt-4 pt-3.5 border-t border-[#d4a44c]/22">
                <h3 className="font-serif-display text-[17.5px] font-semibold text-[#f8e6c2] mb-3">
                  Unlock Requirements
                </h3>

                <div className="space-y-3">
                  {requirements.map((req) => {
                    const pct = Math.min(100, Math.round((req.current / req.total) * 100));
                    return (
                      <div key={req.label}>
                        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                          <span className="text-[#e6d6bc] font-medium">
                            {req.label}
                          </span>
                          <span className="text-[#f4dca8] font-semibold tabular-nums">
                            {req.current} / {req.total}
                          </span>
                        </div>
                        <div className="h-[8px] w-full rounded-full bg-[#241a15] border border-[#d4a44c]/25 overflow-hidden p-[1px]">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${
                              req.tone === 'amber'
                                ? 'bg-gradient-to-r from-[#b87118] via-[#eab34a] to-[#ffe699] shadow-[0_0_10px_rgba(245,194,80,0.65)]'
                                : 'bg-gradient-to-r from-[#8f1616] via-[#d94624] to-[#f7ba54] shadow-[0_0_10px_rgba(224,90,40,0.6)]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons Row (Phosphor Duotone/Bold Icons) */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <button
                  onClick={() => onToggleTrack(activeBadge)}
                  className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-lg text-[12px] sm:text-[12.5px] font-semibold transition-all cursor-pointer ${
                    isTracked
                      ? 'bg-[#2c1f14] border border-[#f0c568] text-[#ffe8a8] shadow-[0_0_14px_rgba(240,192,80,0.3)]'
                      : 'imperial-seal-btn text-[#efe0c6] hover:text-[#fff6df]'
                  }`}
                >
                  <Crosshair size={16} weight="duotone" className="text-[#f0c568] shrink-0" />
                  <span className="truncate">
                    {isTracked ? 'Tracking' : 'Track Progress'}
                  </span>
                </button>

                <button
                  onClick={() => onShare(activeBadge)}
                  className="imperial-seal-btn inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-lg text-[12px] sm:text-[12.5px] font-semibold text-[#efe0c6] hover:text-[#fff6df] cursor-pointer"
                >
                  <ShareNetwork size={16} weight="duotone" className="text-[#f0c568] shrink-0" />
                  <span>Share</span>
                </button>

                {isLocked ? (
                  <button
                    onClick={() => onAdvanceProgress?.(activeBadge)}
                    className="btn-gold-cta inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-lg text-[12px] sm:text-[12.5px] font-bold cursor-pointer"
                  >
                    <Sword size={16} weight="bold" className="shrink-0" />
                    <span className="truncate">
                      {activeProgress >= 75 ? 'Unlock Now!' : 'Advance +25%'}
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={() => onEquip(activeBadge)}
                    className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-lg text-[12px] sm:text-[12.5px] font-bold transition-all cursor-pointer ${
                      isEquipped
                        ? 'bg-[#2a1f16] border border-[#f1c668] text-[#ffe7a1]'
                        : 'btn-gold-cta'
                    }`}
                  >
                    {isEquipped ? (
                      <Check size={16} weight="bold" className="shrink-0" />
                    ) : (
                      <ShieldCheck size={16} weight="bold" className="shrink-0" />
                    )}
                    <span>{isEquipped ? 'Equipped' : 'Equip'}</span>
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* BOTTOM DUAL CARDS: Related Badges + Achievement Preview */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Related Badges */}
          <section className="imperial-library-card rounded-[14px] px-4 sm:px-5 py-3.5">
            <CardCornerOrnaments />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif-display text-[18px] font-semibold text-[#f8e6c2]">
                  Related Badges
                </h3>
                <button
                  onClick={() => onNavigate('badges')}
                  className="text-[11.5px] font-medium text-[#cbb48c] hover:text-[#ffe399] cursor-pointer"
                >
                  Explore All →
                </button>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {relatedBadges.map((rel) => {
                  const glowColor = (RARITY_STYLES[rel.rarity] || RARITY_STYLES.Rare).glow;
                  return (
                    <button
                      key={rel.id}
                      onClick={() => onSelectBadge(rel)}
                      style={{ '--badge-glow': glowColor }}
                      className="badge-tile group flex flex-col items-center text-center px-1 py-1.5 rounded-xl cursor-pointer"
                    >
                      <div className="relative w-[70px] h-[70px] sm:w-[76px] sm:h-[76px] flex items-center justify-center overflow-visible">
                        <div
                          className="pointer-events-none absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 blur-lg scale-90 group-hover:scale-110"
                          style={{
                            background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
                          }}
                        />
                        <div className="badge-art relative z-10 w-full h-full flex items-center justify-center">
                          <BadgeArtwork badge={rel} mode={badgeArtMode} />
                        </div>
                      </div>
                      <span className="mt-1.5 text-[11px] leading-tight font-medium text-[#e4d5be] group-hover:text-[#fff5d8] line-clamp-2">
                        {rel.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Achievement Preview */}
          <section className="imperial-library-card relative rounded-[14px] overflow-hidden px-5 py-3.5 flex flex-col justify-between min-h-[146px]">
            <CardCornerOrnaments />

            <img
              src="/assets/detail-achievement-bg.jpg"
              alt="Moonlit Misty Mountain Palace"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(16,12,10,0.86) 0%, rgba(18,13,11,0.58) 54%, rgba(16,12,10,0.88) 100%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between mb-1.5">
              <h3 className="font-serif-display text-[18px] font-semibold text-[#f8e6c2]">
                Achievement Preview
              </h3>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 my-auto py-1">
              {/* Clean Un-circled Emblem Preview with Radiant Golden Glow Behind */}
              <div className="relative w-[82px] h-[82px] shrink-0 flex items-center justify-center overflow-visible">
                <div
                  className="pointer-events-none absolute inset-[-6px] blur-lg opacity-75"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,204,84,0.58) 0%, rgba(224,78,24,0.22) 55%, transparent 76%)',
                  }}
                />
                <div className="relative z-10 w-full h-full flex items-center justify-center overflow-visible">
                  <BadgeArtwork badge={activeBadge} mode={badgeArtMode} hero={true} />
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left min-w-0">
                <h4 className="font-calligraphy text-[23px] sm:text-[26px] leading-tight text-gold-bright drop-shadow-[0_2px_10px_rgba(0,0,0,0.92)]">
                  Your Glory Lives Forever
                </h4>
                <p className="mt-0.5 text-[12.5px] text-[#e7d6ba] drop-shadow-[0_1px_6px_rgba(0,0,0,0.92)]">
                  Share your accomplishment with the empire!
                </p>
              </div>

              <button
                onClick={() => onShare(activeBadge)}
                className="btn-gold-cta shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[12.5px] font-bold cursor-pointer"
              >
                <ShareNetwork size={15} weight="bold" />
                <span>Share Achievement</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
