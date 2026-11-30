import React from 'react';
import { Crown, Trophy, Star, ArrowRight, Flame, Sparkle } from './PhosphorIcons';
import { ImperialAvatarCrown } from './ImperialIcons';
import { USER_PROFILE } from '../data/badgesData';
import EmberParticles from './EmberParticles';

export default function HeroBanner({
  onExploreBadges,
  onSummonDragon,
  onOpenShrine,
  freeDailyAvailable = false,
  topBar,
  profile,
  showEmbers = true,
}) {
  const user = profile || USER_PROFILE;

  return (
    <section className="relative w-full overflow-hidden">
      {/* Imperial Palace Artwork */}
      <div className="absolute inset-0">
        <img
          src="/assets/hero-banner.jpg"
          alt="Imperial Chinese Palace"
          className="w-full h-full object-cover object-[66%_34%] scale-[1.01]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(12,9,8,0.86) 0%, rgba(12,9,8,0.62) 38%, rgba(12,9,8,0.22) 66%, rgba(12,9,8,0.34) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,8,7,0.72) 0%, rgba(10,8,7,0.2) 55%, rgba(10,8,7,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,9,8,0) 0%, rgba(12,9,8,0.65) 58%, #0c0908 100%)',
          }}
        />
      </div>

      {showEmbers && <EmberParticles count={14} />}

      {topBar && <div className="relative z-30">{topBar}</div>}

      {/* Hero Profile Content */}
      <div className="relative z-10 px-5 sm:px-8 pt-2 pb-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
        <div className="relative shrink-0 self-start sm:self-center">
          <div className="pointer-events-none absolute -top-[18px] left-1/2 -translate-x-1/2 z-20">
            <ImperialAvatarCrown className="w-[54px] h-[28px] drop-shadow-[0_3px_10px_rgba(244,192,70,0.85)]" />
          </div>

          <div className="avatar-gold-ring relative w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] rounded-full">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#1a1310] ring-1 ring-inset ring-black/60">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover object-top scale-[1.03]"
              />
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-[-10px] rounded-full opacity-50 blur-xl"
            style={{
              background:
                'radial-gradient(circle, rgba(242,186,74,0.45) 0%, rgba(186,44,44,0.22) 55%, transparent 72%)',
            }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="font-serif-display text-[32px] sm:text-[37px] leading-[1.08] font-bold tracking-[0.01em] text-[#fff8ea] drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]">
            {user.name}
          </h2>

          <p className="mt-1 flex items-center gap-1.5 text-[15px] sm:text-[16px] font-medium text-[#eed49f] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            <Crown size={18} weight="fill" className="text-[#f4c65c]" />
            <span>{user.title}</span>
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] sm:text-[14px]">
            <div className="flex items-center gap-1.5">
              <Trophy size={17} weight="duotone" className="text-[#f2c461]" />
              <span className="font-bold text-[#fff4de]">
                {user.totalBadges ?? 128}
              </span>
              <span className="text-[#c5b398]">Badges Collected</span>
            </div>

            <span className="hidden sm:inline-block h-4 w-[1px] bg-[#d4a44c]/35" />

            <div className="flex items-center gap-1.5">
              <Star size={17} weight="fill" className="text-[#f5c85c]" />
              <span className="font-bold text-[#fff4de]">
                {(user.empirePointsRaw ?? 12540).toLocaleString()}
              </span>
              <span className="text-[#c5b398]">Empire Points</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              onClick={onExploreBadges}
              className="btn-gold-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13.5px] font-bold tracking-[0.02em] cursor-pointer"
            >
              <span>Explore Badges</span>
              <ArrowRight size={16} weight="bold" />
            </button>

            {onOpenShrine && (
              <button
                data-dragon-control="true"
                onClick={onOpenShrine}
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13.5px] font-bold tracking-[0.02em] bg-gradient-to-b from-[#b91c1c] via-[#921313] to-[#630a0a] text-[#fff6df] hover:brightness-115 shadow-[0_6px_22px_rgba(185,28,28,0.45),inset_0_1px_0_rgba(255,214,140,0.45)] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkle size={16} weight="fill" className="text-[#ffd86b]" />
                <span>Dragon Shrine</span>
                {freeDailyAvailable && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-[#ffd86b] text-[#1a0d05]">
                    FREE
                  </span>
                )}
              </button>
            )}

            {onSummonDragon && (
              <button
                data-dragon-control="true"
                onClick={onSummonDragon}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13px] font-bold bg-[#19110d]/85 hover:bg-[#2a1b13] text-[#ffe5a3] ring-1 ring-[#f0c56b]/35 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Flame size={15} weight="fill" className="text-[#ff9c38]" />
                <span>Summon</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
