import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ImperialAvatarCrown,
  TrophyGoldIcon,
  StarGoldIcon,
  UsersGoldIcon,
  VerifiedCheckIcon,
} from './ImperialIcons';
import { USER_PROFILE } from '../data/badgesData';

export default function HeroBanner({
  topBarSlot,
  onViewProfile,
  equippedBadge,
  profile,
}) {
  const user = profile || USER_PROFILE;

  return (
    <section className="relative w-full overflow-hidden">
      {/* Full-bleed Imperial Palace + Golden Dragon Background extending seamlessly behind TopBar */}
      <div className="absolute inset-0">
        <img
          src="/assets/hero-banner.jpg"
          alt="Imperial Chinese Palace and Golden Dragon"
          className="w-full h-full object-cover object-[54%_38%] scale-[1.03]"
        />
        {/* Left & Right readability scrims preserving palace & dragon brilliance in center-right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(14,7,7,0.88) 0%, rgba(18,9,8,0.66) 27%, rgba(16,9,8,0.12) 52%, rgba(18,9,8,0.28) 74%, rgba(16,8,8,0.80) 100%)',
          }}
        />
        {/* Top subtle sky darkening + bottom smooth blend into obsidian dashboard */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,7,7,0.58) 0%, rgba(10,7,7,0.08) 28%, transparent 72%, rgba(11,8,7,0.96) 100%)',
          }}
        />
      </div>

      {/* Seamless Floating Top Bar overlaid right on the sky & dragon */}
      {topBarSlot && <div className="relative z-30">{topBarSlot}</div>}

      {/* Hero Foreground Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-5 sm:px-7 lg:px-8 pt-2 pb-6 sm:pt-3 sm:pb-7 min-h-[212px]">
        {/* Left Side: Ornate Double-Ring Avatar + Profile Details + Inline Stats */}
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
          {/* Glowing Celestial Gold Ring Avatar with Sculpted Imperial Crown */}
          <div className="relative shrink-0 group">
            {/* Warm golden halo */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-full opacity-80 animate-pulse-glow"
              style={{
                background:
                  'radial-gradient(circle, rgba(250,192,76,0.48) 0%, rgba(208,98,26,0.20) 52%, transparent 72%)',
              }}
            />

            {/* Outer delicate celestial wire halo */}
            <div className="pointer-events-none absolute -inset-[7px] rounded-full border border-[#ffe49e]/35 shadow-[0_0_16px_rgba(248,196,84,0.35)]" />

            {/* Main sculpted gold bezel */}
            <div className="relative w-[138px] h-[138px] sm:w-[150px] sm:h-[150px] rounded-full p-[5px] avatar-gold-ring">
              <div className="w-full h-full rounded-full p-[3px] bg-[#170f08] ring-1 ring-[#fff2bd]/70 overflow-hidden">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* 4-point celestial star flares on the gold rim */}
              <svg
                className="pointer-events-none absolute -top-2.5 left-6 w-6 h-6 text-[#fff7d2] drop-shadow-[0_0_8px_#ffd86b]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
              </svg>
              <svg
                className="pointer-events-none absolute top-4 -right-2.5 w-5 h-5 text-[#ffeaa8] drop-shadow-[0_0_8px_#ffc94c]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
              </svg>
              <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2 h-2 rotate-45 bg-[#ffe9a4] shadow-[0_0_10px_#ffbe40]" />
            </div>

            {/* Sculpted Imperial Crown with Ruby anchored at bottom center */}
            <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 drop-shadow-[0_6px_14px_rgba(245,176,48,0.88)]">
              <ImperialAvatarCrown className="w-[54px] h-[42px]" />
            </div>
          </div>

          {/* Name, Title, Motto & Stats */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
              <h2 className="text-[33px] sm:text-[38px] font-bold tracking-tight text-white leading-none drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
                {user.name}
              </h2>
              {user.verified && (
                <VerifiedCheckIcon className="w-[22px] h-[22px] drop-shadow-[0_0_8px_rgba(29,155,240,0.65)]" />
              )}
              {equippedBadge && (
                <span
                  title={`Equipped Emblem: ${equippedBadge.name}`}
                  className="inline-flex items-center gap-1.5 ml-0.5 px-2.5 py-0.5 rounded-full bg-[#1a120d]/90 border border-[#e6ba60]/55 text-[11px] font-medium text-[#f7d88a] shadow-[0_0_14px_rgba(230,186,96,0.25)]"
                >
                  <img
                    src={equippedBadge.image}
                    alt=""
                    className="w-4 h-4 object-contain"
                  />
                  {equippedBadge.name}
                </span>
              )}
            </div>

            <p className="mt-1 text-[15.5px] font-medium text-[#f4e8d4] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              {user.title}
            </p>
            <p className="mt-0.5 font-serif-display italic text-[13.5px] text-[#e6c996] tracking-wide drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
              “{user.motto}”
            </p>

            {/* 3 Inline Hero Stats */}
            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2.5">
              {/* Total Badges */}
              <div className="flex items-center gap-2">
                <TrophyGoldIcon className="w-6 h-6 shrink-0 drop-shadow-[0_0_8px_rgba(240,188,72,0.55)]" />
                <div className="leading-tight text-left">
                  <div className="text-[16.5px] font-bold text-[#fff8ea] tabular-nums">
                    {user.totalBadges}
                  </div>
                  <div className="text-[11px] text-[#cabaa1]">Total Badges</div>
                </div>
              </div>

              {/* Current Level */}
              <div className="flex items-center gap-2">
                <StarGoldIcon className="w-6 h-6 shrink-0 drop-shadow-[0_0_8px_rgba(240,188,72,0.55)]" />
                <div className="leading-tight text-left">
                  <div className="text-[16.5px] font-bold text-[#fff8ea] tabular-nums">
                    Lv. {user.level}
                  </div>
                  <div className="text-[11px] text-[#cabaa1]">Current Level</div>
                </div>
              </div>

              {/* Empire Points */}
              <div className="flex items-center gap-2">
                <UsersGoldIcon className="w-6 h-5 shrink-0 drop-shadow-[0_0_8px_rgba(240,188,72,0.55)]" />
                <div className="leading-tight text-left">
                  <div className="text-[16.5px] font-bold text-[#fff8ea] tabular-nums">
                    {user.empirePoints}
                  </div>
                  <div className="text-[11px] text-[#cabaa1]">Empire Points</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Tilted Brush-Calligraphy Emblem Callout + View Profile CTA */}
        <div className="flex flex-col items-center md:items-end justify-center text-center md:text-right md:pr-1 mt-1 md:mt-4">
          <div className="transform md:-rotate-[6deg] select-none">
            <h3 className="font-calligraphy text-[33px] sm:text-[39px] leading-[1.08] text-gold-bright drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] tracking-normal px-1">
              Empire of Chinese
            </h3>
            <p className="mt-1 text-[13px] sm:text-[13.5px] font-medium text-[#f2e5ce] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)]">
              One Empire. Countless Achievements.
            </p>
          </div>

          <button
            onClick={onViewProfile}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#17110e]/85 hover:bg-[#2c1e15]/95 border border-[#e3b55c]/55 hover:border-[#fae09a] text-[13px] font-medium text-[#fff4de] shadow-[0_6px_22px_rgba(0,0,0,0.7),0_0_16px_rgba(224,168,66,0.2)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>View Profile</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#f3ca70]" />
          </button>
        </div>
      </div>
    </section>
  );
}
