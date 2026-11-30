import React from 'react';
import {
  House,
  UserCircle,
  Trophy,
  Star,
  Crown,
  UsersThree,
  GearSix,
  GameController,
  X,
} from './PhosphorIcons';
import {
  PagodaIcon,
  CrownIcon,
  CardCornerOrnaments,
  OrnamentalFlourish,
} from './ImperialIcons';
import { USER_PROFILE } from '../data/badgesData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'ancient-games', label: 'Ancient Games', icon: GameController, isNew: true },
  { id: 'profile', label: 'Profile', icon: UserCircle },
  { id: 'badges', label: 'Badges', icon: Trophy },
  { id: 'achievements', label: 'Achievements', icon: Star },
  { id: 'rankings', label: 'Rankings', icon: Crown },
  { id: 'community', label: 'Community', icon: UsersThree },
  { id: 'settings', label: 'Settings', icon: GearSix },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
  collapsed = false,
  profile,
  unclaimedAchievementsCount = 0,
}) {
  const user = profile || USER_PROFILE;
  const xpPct = Math.min(100, Math.round((user.xpCurrent / user.xpTarget) * 100));
  const useDragonBackdrop = activeTab === 'badges' || activeTab === 'badge-detail';

  const renderSidebar = (isCompact) => (
    <aside
      className={`sidebar-imperial-bg relative flex flex-col shrink-0 h-full min-h-screen select-none overflow-y-auto overflow-x-hidden transition-[width] duration-300 ${
        isCompact ? 'w-[78px]' : 'w-[214px]'
      }`}
    >
      {/* Top gilded Chinese corner filigree brackets */}
      <svg
        className="pointer-events-none absolute top-1.5 left-1.5 w-6 h-6 text-[#e4b65c]/45"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <path d="M1 14V5C1 2.8 2.8 1 5 1H14" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="5" cy="5" r="1.1" fill="currentColor" />
      </svg>
      <svg
        className="pointer-events-none absolute top-1.5 right-2 w-6 h-6 text-[#e4b65c]/45 rotate-90"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <path d="M1 14V5C1 2.8 2.8 1 5 1H14" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="5" cy="5" r="1.1" fill="currentColor" />
      </svg>

      {/* Brand Lockup */}
      <div
        className={`relative z-10 flex flex-col items-center text-center ${
          isCompact ? 'pt-5 pb-4 px-2' : 'pt-5 pb-4 px-4'
        }`}
      >
        {mobileOpen && (
          <button
            onClick={onCloseMobile}
            className="lg:hidden absolute top-3 right-3 p-1.5 rounded-lg text-[#e0c48e] hover:text-white hover:bg-white/10"
            aria-label="Close navigation"
          >
            <X size={16} weight="bold" />
          </button>
        )}

        <button
          onClick={() => {
            onSelectTab('home');
            onCloseMobile?.();
          }}
          className="group flex flex-col items-center focus:outline-none cursor-pointer"
        >
          <PagodaIcon
            className={`${
              isCompact ? 'w-11 h-10' : 'w-14 h-12'
            } drop-shadow-[0_0_14px_rgba(240,190,82,0.55)] transition-transform duration-300 group-hover:scale-105`}
          />
          {!isCompact && (
            <>
              <h1 className="mt-1.5 font-serif-display text-[23px] leading-[1.12] font-semibold tracking-tight text-gold-bright drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                Empire of
                <br />
                Chinese
              </h1>
              <span className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#bfa782]">
                Badge System
              </span>
              <OrnamentalFlourish className="w-36 h-4 mt-2 opacity-80" />
            </>
          )}
        </button>
      </div>

      {/* Navigation Links (Phosphor Duotone Icons) */}
      <nav
        className={`relative z-10 flex flex-col gap-1 mt-1 ${isCompact ? 'px-2' : 'px-0'}`}
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon, isNew }) => {
          const isActive =
            activeTab === id || (id === 'badges' && activeTab === 'badge-detail');
          return (
            <button
              key={id}
              title={isCompact ? label : undefined}
              onClick={() => {
                onSelectTab(id);
                onCloseMobile?.();
              }}
              className={`group relative flex items-center transition-all duration-200 cursor-pointer ${
                isCompact
                  ? 'justify-center py-2.5 rounded-xl'
                  : 'gap-3.5 pl-6 pr-4 py-2.5 text-left text-[14px] font-medium'
              } ${
                isActive
                  ? 'nav-item-active text-[#fff6e2] border-y border-[#e6ba60]/25'
                  : 'text-[#c5b59d] hover:text-[#fff2d6] hover:bg-[#d4a44c]/[0.08]'
              }`}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-1 bottom-1 w-[4px] rounded-r-full bg-gradient-to-b from-[#fff5c8] via-[#efb94e] to-[#b06d18] shadow-[0_0_16px_rgba(248,194,80,0.95)]"
                  aria-hidden="true"
                />
              )}

              <Icon
                size={20}
                weight={isActive ? 'fill' : 'duotone'}
                className={`shrink-0 transition-all ${
                  isActive
                    ? 'text-[#f8cf70] drop-shadow-[0_0_10px_rgba(248,207,112,0.75)] scale-105'
                    : isNew
                    ? 'text-[#ff9c40] group-hover:text-[#ffd56b]'
                    : 'text-[#b69c74] group-hover:text-[#ecc168]'
                }`}
              />

              {!isCompact && (
                <>
                  <span className="tracking-[0.015em] flex-1">{label}</span>
                  {isNew && !isActive && (
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#d9381e] to-[#e69a28] text-[#fff6de] shadow-[0_0_10px_rgba(235,120,38,0.5)]">
                      PLAY
                    </span>
                  )}
                  {id === 'achievements' && unclaimedAchievementsCount > 0 && !isActive && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-extrabold bg-[#ffd86b] text-[#1a0d05] flex items-center justify-center shadow-[0_0_10px_rgba(255,216,107,0.75)]">
                      {unclaimedAchievementsCount}
                    </span>
                  )}
                  {isActive && (
                    <span className="flex items-center gap-1 pr-1" aria-hidden="true">
                      <svg className="w-3 h-3 text-[#ffe7a3] drop-shadow-[0_0_6px_#ffd66b]" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z" />
                      </svg>
                      <span className="w-1 h-1 rounded-full bg-[#f5c768]/80" />
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Ambient Dragon / Pagoda Backdrop & Journey Card */}
      {!isCompact ? (
        <div className="relative mt-auto pt-8 flex flex-col justify-end">
          <div className="pointer-events-none relative h-48 -mb-11 overflow-hidden">
            <img
              src={
                useDragonBackdrop
                  ? '/assets/sidebar-dragon.jpg'
                  : '/assets/sidebar-pagoda.jpg'
              }
              alt=""
              className="w-full h-full object-cover object-center opacity-92 scale-105 transition-all duration-500"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #0b0807 0%, rgba(11,8,7,0.12) 24%, rgba(11,8,7,0.12) 72%, #0b0807 100%)',
              }}
            />
          </div>

          <div className="relative z-10 px-3 pb-4">
            <div
              onClick={() => {
                onSelectTab('profile');
                onCloseMobile?.();
              }}
              className="imperial-library-card rounded-xl px-3.5 py-4 text-center cursor-pointer group"
            >
              <CardCornerOrnaments />
              <div className="flex justify-center">
                <CrownIcon className="w-8 h-7 drop-shadow-[0_0_10px_rgba(240,188,72,0.6)] transition-transform duration-300 group-hover:scale-110" />
              </div>
              <p className="mt-1.5 text-[11.5px] font-medium text-[#d6c4a6] tracking-wide">
                Your Empire Journey
              </p>
              <p className="mt-0.5 text-[23px] font-bold tracking-tight text-gold-bright leading-tight">
                Lv. {user.level}
              </p>

              <div className="mt-2.5 h-[7px] w-full rounded-full bg-[#241b16] border border-[#d4a44c]/30 overflow-hidden p-[1px]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f1c462] to-[#fff0b3] shadow-[0_0_10px_rgba(245,196,86,0.8)] transition-all duration-700"
                  style={{ width: `${xpPct}%` }}
                />
              </div>

              <p className="mt-2 text-[11px] font-medium text-[#e0d2ba] tabular-nums">
                {user.xpCurrent.toLocaleString()} / {user.xpTarget.toLocaleString()} XP
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 mt-auto px-2 pb-4">
          <button
            onClick={() => onSelectTab('profile')}
            title={`Your Empire Journey — Lv. ${user.level} (${user.xpCurrent}/${user.xpTarget} XP)`}
            className="imperial-seal-btn w-full rounded-xl py-2.5 flex flex-col items-center cursor-pointer"
          >
            <CrownIcon className="w-6 h-5" />
            <span className="mt-1 text-[11px] font-bold text-gold-bright">
              Lv.{user.level}
            </span>
          </button>
        </div>
      )}
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex shrink-0 sticky top-0 h-screen">
        {renderSidebar(collapsed)}
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex h-full overflow-y-auto">
            {renderSidebar(false)}
          </div>
        </div>
      )}
    </>
  );
}
