import React, { useState, useEffect, useMemo } from 'react';
import { Sparkle } from './components/PhosphorIcons';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import HeroBanner from './components/HeroBanner';
import BadgeCardSection from './components/BadgeCardSection';
import PromoCard from './components/PromoCard';
import BadgeLibraryView from './components/BadgeLibraryView';
import BadgeDetailView from './components/BadgeDetailView';
import ShareCardModal from './components/ShareCardModal';
import ImperialArenaGame from './components/ImperialArenaGame';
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
import {
  DEFAULT_ARENA_STATS,
  buildLiveAchievements,
} from './data/achievementsData';
import {
  playChime,
  playEquipGong,
  playUnlockFanfare,
  playSealClick,
} from './utils/imperialAudio';

const STORAGE_KEY = 'empire-of-chinese-state-v4';

// 6 high-tier badges start In Progress so players can track, advance trials, and unlock them live!
const INITIAL_BADGE_PROGRESS = {
  'leg-celestial': 65,
  'leg-timeless': 78,
  'exc-vip': 40,
  'p2rare-pioneer': 85,
  'evt-metaverse': 55,
  'rare-celestial-achiever': 70,
};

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
  const [shareModalBadge, setShareModalBadge] = useState(null);

  const [detailBadge, setDetailBadge] = useState(
    () => ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0]
  );

  const [profile, setProfile] = useState({
    ...USER_PROFILE,
    ...(saved?.profile || {}),
  });
  const [equippedBadgeId, setEquippedBadgeId] = useState(
    saved?.equippedBadgeId || 'rank-emperor'
  );
  const [trackedBadges, setTrackedBadges] = useState(
    saved?.trackedBadges || ['leg-dragon', 'leg-celestial']
  );
  const [badgeProgress, setBadgeProgress] = useState(
    saved?.badgeProgress || INITIAL_BADGE_PROGRESS
  );
  const [claimedQuests, setClaimedQuests] = useState(
    saved?.claimedQuests || []
  );
  const [arenaStats, setArenaStats] = useState({
    ...DEFAULT_ARENA_STATS,
    ...(saved?.arenaStats || {}),
  });
  const [prefs, setPrefs] = useState({
    publicShowcase: true,
    unlockAlerts: true,
    emberEffects: true,
    soundEffects: true,
    badgeArtMode: 'raster',
    ...(saved?.prefs || {}),
  });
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
          badgeProgress,
          claimedQuests,
          arenaStats,
          prefs,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [profile, equippedBadgeId, trackedBadges, badgeProgress, claimedQuests, arenaStats, prefs]);

  const liveAchievements = useMemo(
    () =>
      buildLiveAchievements({
        arenaStats,
        profile,
        badgeProgress,
        allBadges: ALL_BADGES,
      }),
    [arenaStats, profile, badgeProgress]
  );

  const unclaimedAchievementsCount = useMemo(
    () =>
      liveAchievements.filter(
        (a) => a.isComplete && !claimedQuests.includes(a.id)
      ).length,
    [liveAchievements, claimedQuests]
  );

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const soundOn = prefs.soundEffects !== false;
  const equippedBadge =
    ALL_BADGES.find((b) => b.id === equippedBadgeId) || ALL_BADGES[0];
  const badgeArtMode = prefs.badgeArtMode || 'raster';

  const awardXpAndPoints = (xpGain, pointsGain, extraBadges = 0) => {
    setProfile((prev) => {
      let nextXp = (prev.xpCurrent ?? 0) + xpGain;
      let nextLevel = prev.level ?? 32;
      let nextTarget = prev.xpTarget ?? 5000;
      while (nextXp >= nextTarget) {
        nextXp -= nextTarget;
        nextLevel += 1;
        nextTarget += 1000;
      }
      const nextRaw = (prev.empirePointsRaw ?? 12540) + pointsGain;
      return {
        ...prev,
        level: nextLevel,
        xpCurrent: nextXp,
        xpTarget: nextTarget,
        totalBadges: (prev.totalBadges ?? 128) + extraBadges,
        empirePointsRaw: nextRaw,
        empirePoints: `${(nextRaw / 1000).toFixed(1)}K`,
      };
    });
  };

  const handleOpenBadgeDetail = (badge) => {
    if (!badge) return;
    playChime(soundOn);
    setDetailBadge(badge);
    setActiveTab('badge-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDragonLegendPage3 = () => {
    playChime(soundOn);
    const dragonLegend =
      ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0];
    setDetailBadge(dragonLegend);
    setActiveTab('badge-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEquipBadge = (badge) => {
    playEquipGong(soundOn);
    setEquippedBadgeId(badge.id);
    showToast(`Equipped “${badge.name}” as your Imperial Crest!`);
  };

  const handleAdvanceProgress = (badge) => {
    const current = badgeProgress[badge.id] ?? 100;
    if (current >= 100) return;

    const next = Math.min(100, current + 25);
    setBadgeProgress((prev) => ({ ...prev, [badge.id]: next }));

    if (next >= 100) {
      playUnlockFanfare(soundOn);
      const rewardXp = badge.xp ?? 650;
      awardXpAndPoints(rewardXp, Math.round(rewardXp * 0.4), 1);
      setNotifications((prev) => [
        {
          id: `unlock-${badge.id}-${Date.now()}`,
          title: `${badge.name} Unlocked!`,
          detail: `Completed all imperial trials (+${rewardXp} XP earned).`,
          time: 'Just now',
          unread: true,
          badgeImage: badge.image,
        },
        ...prev,
      ]);
      showToast(`Imperial Unlock! “${badge.name}” claimed (+${rewardXp} XP)!`);
    } else {
      playChime(soundOn);
      showToast(`Trial advanced! “${badge.name}” is now ${next}% complete.`);
    }
  };

  const handleToggleTrack = (badge) => {
    playSealClick(soundOn);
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

  const handleOpenShareCard = (badge) => {
    playChime(soundOn);
    setShareModalBadge(badge);
  };

  const handleCopyDecreeText = (badge) => {
    playSealClick(soundOn);
    const shareText = `Empire of Chinese — ${profile.name} unlocked the ${badge.rarity} “${badge.name}” badge (+${badge.xp ?? 250} XP)! Your Glory Lives Forever.`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast(`Copied “${badge.name}” Imperial Glory Decree to clipboard!`);
  };

  const handleClaimQuest = (quest) => {
    if (!quest || claimedQuests.includes(quest.id)) return;
    playUnlockFanfare(soundOn);
    setClaimedQuests((prev) => [...prev, quest.id]);
    awardXpAndPoints(quest.xp, quest.honor ?? 250, 0);

    // Apply bonus badge trial progress if linked to a locked badge!
    if (quest.boostBadgeId && quest.boostAmount > 0) {
      const targetBadge = ALL_BADGES.find((b) => b.id === quest.boostBadgeId);
      const current = badgeProgress[quest.boostBadgeId] ?? 100;
      if (targetBadge && current < 100) {
        const next = Math.min(100, current + quest.boostAmount);
        setBadgeProgress((prev) => ({ ...prev, [quest.boostBadgeId]: next }));
        if (next >= 100) {
          const bonusXp = targetBadge.xp ?? 650;
          awardXpAndPoints(bonusXp, Math.round(bonusXp * 0.4), 1);
          setNotifications((prev) => [
            {
              id: `ach-unlock-${targetBadge.id}-${Date.now()}`,
              title: `${targetBadge.name} Unlocked!`,
              detail: `Completed via Achievement “${quest.title}” (+${bonusXp} XP).`,
              time: 'Just now',
              unread: true,
              badgeImage: targetBadge.image,
            },
            ...prev,
          ]);
          showToast(
            `Claimed ${quest.reward} & UNLOCKED “${targetBadge.name}” (+${bonusXp} XP)!`
          );
          return;
        }
        showToast(
          `Claimed ${quest.reward} & +${quest.honor} Pts! “${targetBadge.name}” is now ${next}%!`
        );
        return;
      }
    }

    showToast(`Claimed ${quest.reward} & +${quest.honor} Empire Points!`);
  };

  const handleCompleteArenaRun = (summary) => {
    if (!summary) return;
    awardXpAndPoints(summary.earnedXp, summary.earnedPoints, 0);

    setArenaStats((prev) => ({
      totalSlain: (prev.totalSlain || 0) + (summary.slain || 0),
      bossesSlain: (prev.bossesSlain || 0) + (summary.bossesSlain || 0),
      bestWave: Math.max(prev.bestWave || 0, summary.wave || 1),
      bestScore: Math.max(prev.bestScore || 0, summary.score || 0),
      maxCombo: Math.max(prev.maxCombo || 0, summary.maxCombo || 0),
      relicsCollected: (prev.relicsCollected || 0) + (summary.relics?.length || 0),
      shrinesFound: (prev.shrinesFound || 0) + (summary.shrinesFound || 0),
      ultimatesUsed: (prev.ultimatesUsed || 0) + (summary.ultimatesUsed || 0),
      runsCompleted: (prev.runsCompleted || 0) + 1,
    }));

    // Advance the next locked/in-progress badge directly from Dragon Trials gameplay!
    const lockedBadge = ALL_BADGES.find((b) => (badgeProgress[b.id] ?? 100) < 100);
    if (lockedBadge && summary.trialBoost > 0) {
      const current = badgeProgress[lockedBadge.id] ?? 100;
      const next = Math.min(100, current + summary.trialBoost);
      setBadgeProgress((prev) => ({ ...prev, [lockedBadge.id]: next }));
      if (next >= 100) {
        playUnlockFanfare(soundOn);
        const rewardXp = lockedBadge.xp ?? 650;
        awardXpAndPoints(rewardXp, Math.round(rewardXp * 0.4), 1);
        setNotifications((prev) => [
          {
            id: `arena-unlock-${lockedBadge.id}-${Date.now()}`,
            title: `${lockedBadge.name} Unlocked in Arena!`,
            detail: `Earned in Dragon Trials (+${rewardXp} bonus XP).`,
            time: 'Just now',
            unread: true,
            badgeImage: lockedBadge.image,
          },
          ...prev,
        ]);
        showToast(`Dragon Trials Unlock! “${lockedBadge.name}” unlocked (+${rewardXp} XP)!`);
        return;
      }
      showToast(
        `Dragon Trials: +${summary.earnedPoints} Pts & “${lockedBadge.name}” now ${next}%!`
      );
      return;
    }

    showToast(
      `Dragon Trials Complete! +${summary.earnedXp} XP & +${summary.earnedPoints} Empire Points!`
    );
  };

  const handleUpdateProfile = (patch) => {
    playSealClick(soundOn);
    setProfile((prev) => ({ ...prev, ...patch }));
    showToast('Imperial Sovereign profile updated.');
  };

  const handleTogglePref = (key) => {
    const nextVal = !prefs[key];
    setPrefs((prev) => ({ ...prev, [key]: nextVal }));
    if (key === 'soundEffects') {
      if (nextVal) playChime(true);
    } else {
      playSealClick(soundOn);
    }
  };

  const handleSetArtMode = (mode) => {
    playSealClick(soundOn);
    setPrefs((prev) => ({ ...prev, badgeArtMode: mode }));
    showToast(
      mode === 'svg'
        ? 'Switched to Custom Vector SVGs!'
        : 'Switched to Painted 3D Badge Art!'
    );
  };

  const handleMarkAllRead = () => {
    playSealClick(soundOn);
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleToggleSidebar = () => {
    playSealClick(soundOn);
    if (window.innerWidth < 1024) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleSelectTab = (tab) => {
    playSealClick(soundOn);
    setActiveTab(tab);
  };

  const renderTopBar = (transparent, placeholder = 'Search badges, ranks...') => (
    <TopBar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onSelectBadge={handleOpenBadgeDetail}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      onNavigate={handleSelectTab}
      onToggleSidebar={handleToggleSidebar}
      transparent={transparent}
      profile={profile}
      badgeArtMode={badgeArtMode}
      soundEnabled={soundOn}
      onToggleSound={() => handleTogglePref('soundEffects')}
      searchPlaceholder={placeholder}
    />
  );

  return (
    <div className="min-h-screen flex bg-[#0c0908] text-[#f5ecd9] selection:bg-[#d4a44c]/35 selection:text-[#fff6dc]">
      {/* Persistent Imperial Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        profile={profile}
        unclaimedAchievementsCount={unclaimedAchievementsCount}
      />

      {/* Main Content Stage */}
      <div className="flex-1 min-w-0 flex flex-col">
        {activeTab === 'home' ? (
          /* ================= PAGE 1: HOME DASHBOARD ================= */
          <>
            <HeroBanner
              onExploreBadges={() => handleSelectTab('badges')}
              onPlayArena={() => handleSelectTab('arena')}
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
                    onViewAll={() => handleSelectTab('badges')}
                    equippedBadgeId={equippedBadgeId}
                    badgeProgress={badgeProgress}
                    badgeArtMode={badgeArtMode}
                  />
                ))}
                <PromoCard onExploreMore={() => handleSelectTab('badges')} />
              </div>

              <footer className="mt-7 pt-4 border-t border-[#d4a44c]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#8d7d67]">
                <span>
                  Empire of Chinese • Imperial Badge System (Page 1 of 3)
                </span>
                <span>
                  {profile.totalBadges ?? 128} Badges Unlocked •{' '}
                  {(profile.empirePointsRaw ?? 12540).toLocaleString()} Empire Points
                </span>
              </footer>
            </main>
          </>
        ) : activeTab === 'badges' ? (
          /* ================= PAGE 2: BADGE LIBRARY ================= */
          <BadgeLibraryView
            topBar={renderTopBar(true, 'Search badges, categories...')}
            onSelectBadge={handleOpenBadgeDetail}
            onBackToPage1={() => handleSelectTab('home')}
            onOpenPage3={handleOpenDragonLegendPage3}
            equippedBadgeId={equippedBadgeId}
            badgeProgress={badgeProgress}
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
            onNavigate={handleSelectTab}
            isEquipped={equippedBadgeId === detailBadge?.id}
            isTracked={trackedBadges.includes(detailBadge?.id)}
            badgeProgress={badgeProgress}
            onAdvanceProgress={handleAdvanceProgress}
            onEquip={handleEquipBadge}
            onToggleTrack={handleToggleTrack}
            onShare={handleOpenShareCard}
            showEmbers={prefs.emberEffects}
            badgeArtMode={badgeArtMode}
          />
        ) : (
          /* ================= SECONDARY IMPERIAL PAGES ================= */
          <>
            {renderTopBar(false)}
            <main className="flex-1 px-4 sm:px-6 lg:px-7 py-6 max-w-[1440px] w-full mx-auto">
              {activeTab === 'arena' && (
                <ImperialArenaGame
                  equippedBadge={equippedBadge}
                  onSelectEquipBadge={handleEquipBadge}
                  onCompleteRun={handleCompleteArenaRun}
                  arenaStats={arenaStats}
                  liveAchievements={liveAchievements}
                  claimedQuests={claimedQuests}
                  onClaimQuest={handleClaimQuest}
                  onNavigateAchievements={() => handleSelectTab('achievements')}
                  soundEnabled={soundOn}
                  onToggleSound={() => handleTogglePref('soundEffects')}
                  badgeProgress={badgeProgress}
                />
              )}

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
                  liveAchievements={liveAchievements}
                  arenaStats={arenaStats}
                  claimedQuests={claimedQuests}
                  onClaimQuest={handleClaimQuest}
                  onSelectBadge={handleOpenBadgeDetail}
                  onPlayArena={() => handleSelectTab('arena')}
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

      {/* Real Downloadable 1200x630 PNG Share Card Modal */}
      {shareModalBadge && (
        <ShareCardModal
          badge={shareModalBadge}
          profile={profile}
          earnedDate={
            shareModalBadge.id === 'leg-dragon'
              ? 'October 26, 2024'
              : shareModalBadge.earnedDate
          }
          onClose={() => setShareModalBadge(null)}
          onCopyText={handleCopyDecreeText}
        />
      )}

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
