import React, { useState, useEffect } from 'react';
import { Sparkle } from '@phosphor-icons/react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import HeroBanner from './components/HeroBanner';
import BadgeCardSection from './components/BadgeCardSection';
import PromoCard from './components/PromoCard';
import EmberParticles from './components/EmberParticles';
import BadgeLibraryView from './components/BadgeLibraryView';
import BadgeDetailView from './components/BadgeDetailView';
import {
  ProfileView,
  RankingsView,
  AchievementsView,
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
  const [explorerCategory, setExplorerCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailBadge, setDetailBadge] = useState(
    ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0]
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toast, setToast] = useState(null);

  const [profile, setProfile] = useState(saved?.profile || USER_PROFILE);
  const [equippedBadge, setEquippedBadge] = useState(saved?.equippedBadge || null);
  const [trackedBadges, setTrackedBadges] = useState(saved?.trackedBadges || []);
  const [claimedQuests, setClaimedQuests] = useState(saved?.claimedQuests || []);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [prefs, setPrefs] = useState(
    saved?.prefs || {
      embers: true,
      badgeGlow: true,
      publicProfile: true,
      decreesNotif: true,
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          profile,
          equippedBadge,
          trackedBadges,
          claimedQuests,
          prefs,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [profile, equippedBadge, trackedBadges, claimedQuests, prefs]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__empireToastTimer);
    window.__empireToastTimer = window.setTimeout(() => setToast(null), 3200);
  };

  const generationCat = BADGE_CATEGORIES.find((c) => c.id === 'generation');
  const rankCat = BADGE_CATEGORIES.find((c) => c.id === 'rank');
  const achievementCat = BADGE_CATEGORIES.find((c) => c.id === 'achievement');
  const activityCat = BADGE_CATEGORIES.find((c) => c.id === 'activity');
  const socialCat = BADGE_CATEGORIES.find((c) => c.id === 'social');
  const specialCat = BADGE_CATEGORIES.find((c) => c.id === 'special');
  const rareCat = BADGE_CATEGORIES.find((c) => c.id === 'rare');

  const handleOpenBadgeDetail = (badge) => {
    setDetailBadge(badge);
    setActiveTab('badge-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAllCategory = (categoryId) => {
    setExplorerCategory(categoryId);
    setActiveTab('badges');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleToggleEquip = (badge) => {
    setEquippedBadge((prev) => {
      const next = prev?.id === badge.id ? null : badge;
      showToast(
        next
          ? `Equipped "${badge.name}" on your Sovereign Profile`
          : `Unequipped "${badge.name}"`
      );
      return next;
    });
  };

  const handleToggleTrack = (badge) => {
    setTrackedBadges((prev) => {
      const exists = prev.includes(badge.id);
      const next = exists ? prev.filter((id) => id !== badge.id) : [...prev, badge.id];
      showToast(
        exists
          ? `Stopped tracking "${badge.name}"`
          : `Now tracking progress for "${badge.name}"`
      );
      return next;
    });
  };

  const handleShareBadge = (badge) => {
    const text = `Empire of Chinese — ${profile.name} (${profile.title}) showcased the ${badge.name} [${badge.rarity}] badge!`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(`Copied "${badge.name}" imperial proclamation to clipboard`);
  };

  const handleUpdateProfile = (updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
    showToast('Imperial profile decree saved');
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
        nextTarget = Math.round(nextTarget * 1.15);
      }
      const leveledUp = nextLevel > prev.level;
      showToast(
        leveledUp
          ? `Ascended to Lv. ${nextLevel}! (+${quest.xp.toLocaleString()} XP)`
          : `Claimed +${quest.xp.toLocaleString()} XP from "${quest.title}"`
      );
      return {
        ...prev,
        level: nextLevel,
        xpCurrent: nextXp,
        xpTarget: nextTarget,
      };
    });
  };

  const handleTogglePref = (key) => {
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
  };

  const isHeroTab =
    activeTab === 'home' || activeTab === 'badges' || activeTab === 'badge-detail';

  const topBarElement = (
    <TopBar
      transparent={isHeroTab}
      searchPlaceholder={
        activeTab === 'home' ? 'Search badges, ranks...' : 'Search badges...'
      }
      profile={profile}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onSelectBadge={handleOpenBadgeDetail}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      onNavigate={(tab) => {
        if (tab === 'badges') setExplorerCategory('all');
        setActiveTab(tab);
      }}
      onToggleSidebar={handleToggleSidebar}
    />
  );

  return (
    <div className="min-h-screen w-full bg-[#0b0807] text-[#f5efe6] flex relative overflow-x-hidden">
      {/* Ambient golden clouds & crimson silk atmospheric glow framing the dashboard edges */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 42% 28% at 15% 100%, rgba(235,164,62,0.30), transparent 68%), radial-gradient(ellipse 46% 30% at 86% 100%, rgba(196,34,26,0.34), transparent 70%), radial-gradient(ellipse 30% 18% at 52% 100%, rgba(212,118,36,0.18), transparent 72%)',
        }}
      />

      {/* Subtle floating golden imperial embers */}
      <EmberParticles enabled={prefs.embers} />

      {/* Left Imperial Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        profile={profile}
        collapsed={sidebarCollapsed}
        onSelectTab={(tab) => {
          if (tab === 'badges') setExplorerCategory('all');
          setActiveTab(tab);
        }}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Shell */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        {/* On non-hero tabs, render standard top bar */}
        {!isHeroTab && topBarElement}

        {/* Page 1 — Home Imperial Dashboard */}
        {activeTab === 'home' ? (
          <main className="flex-1 flex flex-col">
            <HeroBanner
              topBarSlot={topBarElement}
              profile={profile}
              onViewProfile={() => setActiveTab('profile')}
              equippedBadge={equippedBadge}
            />

            <div className="px-4 sm:px-6 lg:px-7 pt-3 pb-7 space-y-4">
              {/* Row 1: Generation Badges (46%) + Rank Badges (54%) */}
              <div className="grid grid-cols-1 xl:grid-cols-[46fr_54fr] gap-4">
                <BadgeCardSection
                  category={generationCat}
                  large
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
                <BadgeCardSection
                  category={rankCat}
                  large
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
              </div>

              {/* Row 2: Achievement + Activity + Social */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <BadgeCardSection
                  category={achievementCat}
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
                <BadgeCardSection
                  category={activityCat}
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
                <BadgeCardSection
                  category={socialCat}
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
              </div>

              {/* Row 3: Special + Rare & Exclusive + Promo CTA */}
              <div className="grid grid-cols-1 lg:grid-cols-[34fr_37fr_29fr] gap-4">
                <BadgeCardSection
                  category={specialCat}
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
                <BadgeCardSection
                  category={rareCat}
                  showGlow={prefs.badgeGlow}
                  onSelectBadge={handleOpenBadgeDetail}
                  onViewAll={handleViewAllCategory}
                  highlightQuery={searchQuery}
                />
                <PromoCard
                  onExploreAll={() => {
                    setExplorerCategory('all');
                    setActiveTab('badges');
                  }}
                />
              </div>
            </div>
          </main>
        ) : activeTab === 'badges' ? (
          /* Page 2 — Badge Library */
          <BadgeLibraryView
            key={explorerCategory}
            topBarSlot={topBarElement}
            initialCategory={explorerCategory}
            initialPage={2}
            searchQuery={searchQuery}
            showGlow={prefs.badgeGlow}
            onSelectBadge={handleOpenBadgeDetail}
            onGoHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPage3={() => {
              const dragon =
                ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0];
              handleOpenBadgeDetail(dragon);
            }}
          />
        ) : activeTab === 'badge-detail' ? (
          /* Page 3 — Monumental Badge Detail Showcase */
          <BadgeDetailView
            badge={detailBadge}
            topBarSlot={topBarElement}
            profile={profile}
            isTracked={trackedBadges.includes(detailBadge?.id)}
            isEquipped={equippedBadge?.id === detailBadge?.id}
            onToggleTrack={handleToggleTrack}
            onToggleEquip={handleToggleEquip}
            onShare={handleShareBadge}
            onSelectBadge={handleOpenBadgeDetail}
            onBackToLibrary={() => {
              setExplorerCategory('all');
              setActiveTab('badges');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewAchievements={() => setActiveTab('achievements')}
          />
        ) : (
          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
            {activeTab === 'profile' && (
              <ProfileView
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
                equippedBadge={equippedBadge}
                onSelectBadge={handleOpenBadgeDetail}
                onBackHome={() => setActiveTab('home')}
              />
            )}
            {activeTab === 'rankings' && (
              <RankingsView onBackHome={() => setActiveTab('home')} />
            )}
            {activeTab === 'achievements' && (
              <AchievementsView
                claimedQuests={claimedQuests}
                onClaimQuest={handleClaimQuest}
                onSelectBadge={handleOpenBadgeDetail}
                onBackHome={() => setActiveTab('home')}
              />
            )}
            {activeTab === 'community' && (
              <CommunityView onBackHome={() => setActiveTab('home')} />
            )}
            {activeTab === 'settings' && (
              <SettingsView
                prefs={prefs}
                onTogglePref={handleTogglePref}
                onBackHome={() => setActiveTab('home')}
              />
            )}
          </main>
        )}
      </div>

      {/* Imperial Toast Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1a120d]/95 border border-[#ebb95c]/65 text-[13px] font-medium text-[#fff4db] shadow-[0_12px_34px_rgba(0,0,0,0.85),0_0_20px_rgba(235,185,92,0.28)] backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-[#f5ca6d] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
