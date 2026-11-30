import React, { useState, useRef, useEffect } from 'react';
import {
  MagnifyingGlass,
  Bell,
  CaretDown,
  Check,
  Sparkle,
  Flame,
  UserCircle,
  GearSix,
  ShieldCheck,
  SpeakerHigh,
  SpeakerSlash,
  X,
} from './PhosphorIcons';
import { ALL_BADGES, USER_PROFILE, RARITY_STYLES } from '../data/badgesData';
import { ImperialMenuIcon, CardCornerOrnaments } from './ImperialIcons';
import BadgeArtwork from './BadgeArtwork';

export default function TopBar({
  searchQuery,
  onSearchChange,
  onSelectBadge,
  notifications,
  onMarkAllRead,
  onNavigate,
  onToggleSidebar,
  transparent = false,
  profile,
  badgeArtMode = 'raster',
  soundEnabled = true,
  onToggleSound,
  dragonMode = 'play',
  dragonSkinSwatch,
  onCycleDragonMode,
  onSummonDragon,
  onOpenShrine,
  freeDailyAvailable = false,
  streakDays = 1,
  dailyAlertCount = 0,
  onOpenDailyHub,
  searchPlaceholder = 'Search badges, ranks...',
}) {
  const user = profile || USER_PROFILE;
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filteredBadges = searchQuery.trim()
    ? ALL_BADGES.filter(
        (b) =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.categoryTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.rarity.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchFocused(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`relative z-30 flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-7 py-3.5 ${
        transparent
          ? 'bg-gradient-to-b from-[#0b0807]/82 via-[#0b0807]/36 to-transparent'
          : 'bg-[#0e0b0a]/95 border-b border-[#d4a44c]/25'
      }`}
    >
      {/* Left: Imperial Seal Hamburger Menu + Ornate Gilded Search Bar */}
      <div className="flex items-center gap-3 flex-1 max-w-[560px]">
        <button
          onClick={onToggleSidebar}
          title="Toggle Imperial Menu"
          aria-label="Toggle Imperial Navigation"
          className="imperial-seal-btn relative shrink-0 w-[42px] h-[42px] rounded-xl flex items-center justify-center cursor-pointer group"
        >
          <span className="pointer-events-none absolute top-1 left-1 w-1 h-1 rounded-full bg-[#f4cc72]/80" />
          <span className="pointer-events-none absolute top-1 right-1 w-1 h-1 rounded-full bg-[#f4cc72]/80" />
          <span className="pointer-events-none absolute bottom-1 left-1 w-1 h-1 rounded-full bg-[#f4cc72]/80" />
          <span className="pointer-events-none absolute bottom-1 right-1 w-1 h-1 rounded-full bg-[#f4cc72]/80" />
          <ImperialMenuIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_6px_rgba(244,196,90,0.55)]" />
        </button>

        {/* Ornate Imperial Search Scroll Bar */}
        <div ref={searchRef} className="relative flex-1">
          <div
            className={`imperial-search-scroll relative flex items-center gap-2.5 h-[42px] rounded-full px-4 transition-all duration-200 ${
              searchFocused ? 'imperial-search-scroll-focus' : ''
            }`}
          >
            <span
              className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full bg-gradient-to-b from-transparent via-[#ecc062]/75 to-transparent"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full bg-gradient-to-b from-transparent via-[#ecc062]/75 to-transparent"
              aria-hidden="true"
            />

            <MagnifyingGlass
              size={18}
              weight="duotone"
              className={`shrink-0 transition-colors ${
                searchFocused
                  ? 'text-[#ffe191] drop-shadow-[0_0_6px_rgba(255,214,107,0.65)]'
                  : 'text-[#d9b263]'
              }`}
            />

            <span className="w-1.5 h-1.5 rotate-45 bg-[#d9a84e]/55 shrink-0" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-[13.5px] text-[#fff6e5] placeholder-[#a9987e] focus:outline-none tracking-[0.01em]"
            />

            {searchQuery ? (
              <button
                onClick={() => onSearchChange('')}
                className="p-1 rounded-full text-[#c7b290] hover:text-[#fff3d2] hover:bg-white/10 cursor-pointer"
                aria-label="Clear search"
              >
                <X size={14} weight="bold" />
              </button>
            ) : (
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full bg-[#241912] border border-[#d4a44c]/30 text-[10px] font-semibold tracking-wider text-[#cba96d] uppercase">
                61 Badges
              </span>
            )}
          </div>

          {/* Ornate Imperial Live Search Dropdown */}
          {searchFocused && searchQuery.trim() && (
            <div className="imperial-library-card absolute left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50">
              <CardCornerOrnaments />
              {filteredBadges.length > 0 ? (
                <div className="relative z-10 py-1.5">
                  <div className="px-4 py-1.5 text-[10.5px] uppercase tracking-[0.12em] text-[#cfa968] font-semibold flex items-center gap-1.5">
                    <Sparkle size={13} weight="fill" className="text-[#f2c665]" />
                    Imperial Treasury Matches
                  </div>
                  {filteredBadges.map((badge) => (
                    <button
                      key={badge.id}
                      onClick={() => {
                        onSelectBadge(badge);
                        setSearchFocused(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#d4a44c]/14 text-left transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 shrink-0">
                        <BadgeArtwork badge={badge} mode={badgeArtMode} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13.5px] font-semibold text-[#fff5e2] truncate">
                          {badge.name}
                        </div>
                        <div className="text-[11px] text-[#b4a186] truncate">
                          {badge.categoryTitle}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          RARITY_STYLES[badge.rarity]?.pill
                        }`}
                      >
                        {badge.rarity}
                      </span>
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setSearchFocused(false);
                      onNavigate('badges');
                    }}
                    className="w-full px-4 py-2.5 text-center text-[12px] font-semibold text-[#f3ca70] hover:bg-[#d4a44c]/12 border-t border-[#d4a44c]/20 cursor-pointer"
                  >
                    Open full Badge Library →
                  </button>
                </div>
              ) : (
                <div className="relative z-10 px-4 py-6 text-center text-[13px] text-[#aa977c]">
                  No imperial emblems matching “{searchQuery}”
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Daily Streak Hub + Live Dragon Controls + Sound Toggle + Bell + Profile */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {onOpenDailyHub && (
          <button
            data-dragon-control="true"
            onClick={onOpenDailyHub}
            title="7-Day Dynasty Check-In & Wheel of Destiny"
            className="relative flex items-center gap-1.5 px-3 h-[38px] rounded-full bg-gradient-to-b from-[#2b170e] to-[#170e0a] hover:from-[#3a1f12] hover:to-[#22130c] border border-[#e6b856]/45 text-[11.5px] font-bold text-[#ffe5a3] transition-all cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
          >
            <Flame size={15} weight="fill" className="text-[#ff9234] shrink-0" />
            <span className="hidden sm:inline">Day {streakDays}</span>
            {dailyAlertCount > 0 && (
              <span className="min-w-[17px] h-[17px] px-1 rounded-full bg-[#e02424] text-white text-[9.5px] font-extrabold flex items-center justify-center">
                {dailyAlertCount}
              </span>
            )}
          </button>
        )}

        {onCycleDragonMode && (
          <div
            data-dragon-control="true"
            className="flex items-center rounded-full bg-[#17100c]/90 border border-[#e3b254]/40 p-0.5 shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
          >
            <button
              onClick={onOpenShrine || onSummonDragon}
              title="Open Imperial Dragon Shrine & Switch Dragon Forms"
              className="relative flex items-center gap-1.5 pl-2.5 pr-2 py-1.5 rounded-full text-[11.5px] font-bold text-[#ffe6a3] hover:bg-[#e3b254]/20 transition-colors cursor-pointer"
            >
              {dragonSkinSwatch ? (
                <span
                  className="w-3.5 h-3.5 rounded-full ring-1 ring-white/40 shrink-0"
                  style={{ background: dragonSkinSwatch }}
                />
              ) : (
                <Flame
                  size={15}
                  weight="fill"
                  className={
                    dragonMode === 'off'
                      ? 'text-[#7c6d5a]'
                      : 'text-[#ff9234]'
                  }
                />
              )}
              <span className="hidden md:inline">Dragon</span>
              {freeDailyAvailable && (
                <span className="w-2 h-2 rounded-full bg-[#ff4d38] shrink-0" />
              )}
            </button>
            <button
              onClick={onCycleDragonMode}
              title="Switch Dragon Mode: Live Play → On Click → Off"
              className={`px-2.5 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                dragonMode === 'play'
                  ? 'bg-gradient-to-b from-[#f7cf68] to-[#c78624] text-[#1a0d05]'
                  : dragonMode === 'click'
                  ? 'bg-[#b91c1c]/85 text-[#fff2d2]'
                  : 'bg-[#2a201b] text-[#9b8a74]'
              }`}
            >
              {dragonMode === 'play' ? 'Live' : dragonMode === 'click' ? 'Click' : 'Off'}
            </button>
          </div>
        )}

        {onToggleSound && (
          <button
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute Imperial Sound Effects' : 'Enable Imperial Sound Effects'}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="imperial-seal-btn relative w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#f2d493] hover:text-[#fff3cc] cursor-pointer"
          >
            {soundEnabled ? (
              <SpeakerHigh size={19} weight="duotone" />
            ) : (
              <SpeakerSlash size={19} weight="duotone" className="text-[#8e7d68]" />
            )}
          </button>
        )}

        <div ref={notifRef} className="relative">
          <button
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            className="imperial-seal-btn relative w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#f2d493] hover:text-[#fff3cc] cursor-pointer"
            aria-label="Notifications"
          >
            <Bell size={20} weight="duotone" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-b from-[#ff3b3b] to-[#b51212] border border-[#ffd88a]/60 text-white text-[10px] font-bold flex items-center justify-center shadow-[0_0_10px_rgba(224,40,40,0.8)]">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="imperial-library-card absolute right-0 mt-2 w-80 rounded-2xl overflow-hidden z-50">
              <CardCornerOrnaments />
              <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#d4a44c]/25">
                <div className="flex items-center gap-1.5">
                  <Sparkle size={16} weight="fill" className="text-[#efc264]" />
                  <span className="text-[13px] font-semibold text-[#fff3da]">
                    Imperial Decrees
                  </span>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={onMarkAllRead}
                    className="flex items-center gap-1 text-[11px] text-[#e6ba60] hover:text-[#fff1bf] cursor-pointer"
                  >
                    <Check size={13} weight="bold" /> Mark all read
                  </button>
                )}
              </div>
              <div className="relative z-10 divide-y divide-white/[0.06]">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 transition-colors ${
                      n.unread ? 'bg-[#d4a44c]/[0.08]' : 'opacity-75'
                    }`}
                  >
                    <img
                      src={n.badgeImage}
                      alt=""
                      className="w-9 h-9 object-contain shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold text-[#fff4de] leading-snug">
                        {n.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[#b5a389] leading-snug">
                        {n.detail}
                      </p>
                      <span className="mt-1 inline-block text-[10px] text-[#8d7d67]">
                        {n.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div ref={profileRef} className="relative">
          <button
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-full bg-[#150f0d]/85 hover:bg-[#231813]/95 border border-[#d4a44c]/35 hover:border-[#f0c56b]/70 transition-all cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
          >
            <div className="w-8 h-8 rounded-full p-[1.5px] bg-gradient-to-b from-[#ffefc0] via-[#dca545] to-[#875818] shadow-[0_0_10px_rgba(230,180,74,0.4)]">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <div className="text-[13px] font-semibold text-[#fff5e4]">
                {user.name}
              </div>
              <div className="text-[10.5px] text-[#d6b274] font-medium">
                {user.shortRank}
              </div>
            </div>
            <CaretDown
              size={14}
              weight="bold"
              className={`text-[#d4b072] transition-transform duration-200 ${
                profileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {profileOpen && (
            <div className="imperial-library-card absolute right-0 mt-2 w-56 rounded-2xl py-1.5 z-50 overflow-hidden">
              <CardCornerOrnaments />
              <div className="relative z-10 px-4 py-2.5 border-b border-[#d4a44c]/20">
                <p className="text-[13.5px] font-semibold text-[#fff3dc]">
                  {user.name}
                </p>
                <p className="text-[11px] text-[#d8b36d]">{user.title}</p>
              </div>
              <div className="relative z-10 py-1">
                <button
                  onClick={() => {
                    onNavigate('profile');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-[12.5px] text-[#e6d7c0] hover:bg-[#d4a44c]/14 hover:text-white cursor-pointer"
                >
                  <UserCircle size={17} weight="duotone" className="text-[#ebb95c]" /> Sovereign Profile
                </button>
                <button
                  onClick={() => {
                    onNavigate('badges');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-[12.5px] text-[#e6d7c0] hover:bg-[#d4a44c]/14 hover:text-white cursor-pointer"
                >
                  <ShieldCheck size={17} weight="duotone" className="text-[#ebb95c]" /> Badge Library
                </button>
                <button
                  onClick={() => {
                    onNavigate('settings');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-[12.5px] text-[#e6d7c0] hover:bg-[#d4a44c]/14 hover:text-white cursor-pointer"
                >
                  <GearSix size={17} weight="duotone" className="text-[#ebb95c]" /> Realm Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
