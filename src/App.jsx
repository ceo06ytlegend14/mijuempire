import React, { useState, useEffect } from 'react';
import { Sparkle } from '@phosphor-icons/react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import HeroBanner from './components/HeroBanner';
import BadgeCardSection from './components/BadgeCardSection';
import PromoCard from './components/PromoCard';
import BadgeLibraryView from './components/BadgeLibraryView';
import BadgeDetailView from './components/BadgeDetailView';
import {
  ProfileView,
  AchievementsView,
  RankingsView,
  CommunityView,
  SettingsView,
} from './components/SubViews';
import {
  BADGE_CATEGORIES,
  ALL_BADGES,
  NOTIFICATIONS,
  USER_PROFILE,
} from './data/badgesData';

const STORAGE_KEY = 'empire-of-chinese-state-v2';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = loadSavedState();

  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [detailBadge, setDetailBadge] = useState(
    () =>
      ALL_BADGES.find((b) => b.id === 'leg-dragon') ||
      ALL_BADGES[0]
  );

  const [profile, setProfile] = useState(() => ({
    ...USER_PROFILE,
    ...(saved?.profile || {}),
    badgesCollected:
      saved?.profile?.badgesCollected ??
      saved?.profile?.totalBadges ??
      USER_PROFILE.badgesCollected,
    honorPoints:
      saved?.profile?.honorPoints ??
      saved?.profile?.empirePointsRaw ??
      USER_PROFILE.honorPoints,
  }));
  const [equippedBadgeId, setEquippedBadgeId] = useState(
    saved?.equippedBadgeId || 'rank-emperor'
  );
  const [trackedBadges, setTrackedBadges] = useState(
    saved?.trackedBadges || ['leg-dragon']
  );
  const [claimedQuests, setClaimedQuests] = useState(
    saved?.claimedQuests || []
  );
  const [prefs, setPrefs] = useState(() => ({
    publicShowcase: true,
    unlockAlerts: true,
    emberEffects: true,
    ...(saved?.prefs || {}),
    badgeArtMode: saved?.prefs?.badgeArtModeUserSet
      ? saved.prefs.badgeArtMode
      : 'raster',
  }));
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          profile,
          equippedBadgeId,
          trackedBadges,
          claimedQuests,
          prefs,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [profile, equippedBadgeId, trackedBadges, claimedQuests, prefs]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const equippedBadge =
    ALL_BADGES.find((b) => b.id === equippedBadgeId) || ALL_BADGES[0];
  const badgeArtMode = prefs.badgeArtMode || 'raster';

  const handleOpenBadgeDetail = (badge) => {
    if (!badge) return;
    setDetailBadge(badge);
    setActiveTab('badge-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDragonLegendPage3 = () => {
    const dragonLegend =
      ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0];
    setDetailBadge(dragonLegend);
    setActiveTab('badge-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEquipBadge = (badge) => {
    setEquippedBadgeId(badge.id);
    showToast(`Equipped “${badge.name}” as your Imperial Crest!`);
  };

  const handleToggleTrack = (badge) => {
    setTrackedBadges((prev) => {
      const exists = prev.includes(badge.id);
      showToast(
        exists
          ? `Removed “${badge.name}” from tracked decrees.`
          : `Tracking progress for “${badge.name}”!`
      );
      return exists ? prev.filter((id) => id !== badge.id) : [...prev, badge.id];
    });
  };

  const handleShareBadge = (badge) => {
    const shareText = `Empire of Chinese — ${profile.name} unlocked the ${badge.rarity} “${badge.name}” badge (+${badge.honor} Honor)!`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast(`Copied “${badge.name}” Imperial Glory Decree to clipboard!`);
  };

  const handleClaimQuest = (quest) => {
    if (claimedQuests.includes(quest.id)) return;
    setClaimedQuests((prev) => [...prev, quest.id]);
    setProfile((prev) => {
      let nextXp = prev.xpCurrent + quest.xp;
      let nextLevel = prev.level;
      let nextTarget = prev.xpTarget;
      while (nextXp >= nextTarget) {
        nextXp -= nextTarget;
        nextLevel += 1;
        nextTarget += 1000;
      }
      return {
        ...prev,
        level: nextLevel,
        xpCurrent: nextXp,
        xpTarget: nextTarget,
        honorPoints: prev.honorPoints + quest.honor,
      };
    });
    showToast(`Claimed ${quest.reward} & +${quest.honor} Honor Points!`);
  };

  const handleUpdateProfile = (patch) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    showToast('Imperial Sovereign profile updated.');
  };

  const handleTogglePref = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSetArtMode = (mode) => {
    setPrefs((prev) => ({
      ...prev,
      badgeArtMode: mode,
      badgeArtModeUserSet: true,
    }));
    showToast(
      mode === 'svg'
        ? 'Switched to Custom MMORPG Vector SVGs!'
        : 'Switched to Painted Badge Art!'
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const renderTopBar = (transparent, placeholder = 'Search badges, ranks...') => (
    <TopBar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onSelectBadge={handleOpenBadgeDetail}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      onNavigate={(tab) => setActiveTab(tab)}
      onToggleSidebar={handleToggleSidebar}
      transparent={transparent}
      profile={profile}
      badgeArtMode={badgeArtMode}
      searchPlaceholder={placeholder}
    />
  );

  return (
    <div className="min-h-screen flex bg-[#0c0908] text-[#f5ecd9] selection:bg-[#d4a44c]/35 selection:text-[#fff6dc]">
      {/* Persistent Imperial Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        profile={profile}
      />

      {/* Main Content Stage */}
      <div className="flex-1 min-w-0 flex flex-col">
        {activeTab === 'home' ? (
          /* ================= PAGE 1: HOME DASHBOARD ================= */
          <>
            <HeroBanner
              onExploreBadges={() => setActiveTab('badges')}
              topBar={renderTopBar(true, 'Search badges, ranks...')}
              profile={profile}
              showEmbers={prefs.emberEffects}
            />

            <main className="relative z-10 flex-1 px-4 sm:px-6 lg:px-7 pb-8 -mt-4 max-w-[1440px] w-full mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {BADGE_CATEGORIES.map((category) => (
                  <BadgeCardSection
                    key={category.id}
                    category={category}
                    onSelectBadge={handleOpenBadgeDetail}
                    onViewAll={() => setActiveTab('badges')}
                    equippedBadgeId={equippedBadgeId}
                    badgeArtMode={badgeArtMode}
                  />
                ))}
                <PromoCard onExploreMore={() => setActiveTab('badges')} />
              </div>

              <footer className="mt-7 pt-4 border-t border-[#d4a44c]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#8d7d67]">
                <span>
                  Empire of Chinese • Imperial Badge System (Page 1 of 3)
                </span>
                <span>
                  {profile.badgesCollected} Badges Unlocked •{' '}
                  {profile.honorPoints.toLocaleString()} Honor Points
                </span>
              </footer>
            </main>
          </>
        ) : activeTab === 'badges' ? (
          /* ================= PAGE 2: BADGE LIBRARY ================= */
          <BadgeLibraryView
            topBar={renderTopBar(true, 'Search badges, categories...')}
            onSelectBadge={handleOpenBadgeDetail}
            onBackToPage1={() => setActiveTab('home')}
            onOpenPage3={handleOpenDragonLegendPage3}
            equippedBadgeId={equippedBadgeId}
            searchQuery={searchQuery}
            showEmbers={prefs.emberEffects}
            badgeArtMode={badgeArtMode}
            profile={profile}
          />
        ) : activeTab === 'badge-detail' ? (
          /* ================= PAGE 3: BADGE DETAIL SHOWCASE ================= */
          <BadgeDetailView
            badge={detailBadge}
            topBar={renderTopBar(true, 'Search badges...')}
            onSelectBadge={handleOpenBadgeDetail}
            onNavigate={(tab) => setActiveTab(tab)}
            isEquipped={equippedBadgeId === detailBadge?.id}
            isTracked={trackedBadges.includes(detailBadge?.id)}
            onEquip={handleEquipBadge}
            onToggleTrack={handleToggleTrack}
            onShare={handleShareBadge}
            showEmbers={prefs.emberEffects}
            badgeArtMode={badgeArtMode}
          />
        ) : (
          /* ================= SECONDARY IMPERIAL PAGES ================= */
          <>
            {renderTopBar(false)}
            <main className="flex-1 px-4 sm:px-6 lg:px-7 py-6 max-w-[1440px] w-full mx-auto">
              {activeTab === 'profile' && (
                <ProfileView
                  profile={profile}
                  onUpdateProfile={handleUpdateProfile}
                  equippedBadge={equippedBadge}
                  onSelectBadge={handleOpenBadgeDetail}
                  badgeArtMode={badgeArtMode}
                />
              )}

              {activeTab === 'achievements' && (
                <AchievementsView
                  claimedQuests={claimedQuests}
                  onClaimQuest={handleClaimQuest}
                  onSelectBadge={handleOpenBadgeDetail}
                  badgeArtMode={badgeArtMode}
                />
              )}

              {activeTab === 'rankings' && <RankingsView profile={profile} />}

              {activeTab === 'community' && (
                <CommunityView
                  onSelectBadge={handleOpenBadgeDetail}
                  badgeArtMode={badgeArtMode}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  prefs={prefs}
                  onTogglePref={handleTogglePref}
                  onSetArtMode={handleSetArtMode}
                />
              )}
            </main>
          </>
        )}
      </div>

      {/* Imperial Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#1a1310]/95 border border-[#e6ba60]/60 shadow-[0_12px_32px_rgba(0,0,0,0.75)] flex items-center gap-2.5 text-[13px] font-medium text-[#fff4de]">
          <Sparkle size={18} weight="fill" className="text-[#f4cb6b] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
