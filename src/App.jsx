import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Sparkle } from './components/PhosphorIcons';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import HeroBanner from './components/HeroBanner';
import BadgeCardSection from './components/BadgeCardSection';
import PromoCard from './components/PromoCard';
import BadgeLibraryView from './components/BadgeLibraryView';
import BadgeDetailView from './components/BadgeDetailView';
import ShareCardModal from './components/ShareCardModal';
import ImperialDragonOverlay, { DRAGON_SKINS } from './components/ImperialDragonOverlay';
import DragonShrineModal from './components/DragonShrineModal';
import SkyLanternsOverlay from './components/SkyLanternsOverlay';
import DailyRetentionModal from './components/DailyRetentionModal';
import DailyDecreesStrip from './components/DailyDecreesStrip';
import AncientGamesHub from './components/AncientGamesHub';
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
  playChime,
  playEquipGong,
  playUnlockFanfare,
  playSealClick,
} from './utils/imperialAudio';

const RARITY_DRAGON_COLORS = {
  Mythic: '#ff6448',
  Legendary: '#ffd86b',
  Epic: '#c78cff',
  Rare: '#6ec4ff',
  Uncommon: '#5eead4',
  Common: '#f3d28c',
};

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
  const [dragonSummons, setDragonSummons] = useState(
    saved?.dragonSummons || 1
  );
  const [dragonSkin, setDragonSkin] = useState(saved?.dragonSkin || 'gold');
  const [unlockedDragonSkins, setUnlockedDragonSkins] = useState(
    saved?.unlockedDragonSkins || ['gold', 'jade']
  );
  const [lastDailyBlessingDate, setLastDailyBlessingDate] = useState(
    saved?.lastDailyBlessingDate || ''
  );
  const [freeWishTokens, setFreeWishTokens] = useState(
    saved?.freeWishTokens || 0
  );
  const [ancientWins, setAncientWins] = useState(saved?.ancientWins || 0);

  // Daily Login Streak, Check-In, Fortune Wheel & Auto-Resetting Daily Decrees
  const todayKey = new Date().toISOString().slice(0, 10);
  const [dailyState, setDailyState] = useState(() => {
    const d = saved?.dailyState;
    if (d && d.date === todayKey) return d;
    // Preserve consecutive login streak across days!
    const prevDate = d?.lastCheckInDate;
    let nextStreak = d?.streakDays || 0;
    if (prevDate) {
      const diffDays = Math.round(
        (new Date(todayKey).getTime() - new Date(prevDate).getTime()) / 86400000
      );
      if (diffDays > 1) nextStreak = 0; // Streak reset if missed a full day
    }
    return {
      date: todayKey,
      streakDays: nextStreak,
      lastCheckInDate: prevDate || '',
      checkedInToday: prevDate === todayKey,
      freeSpins: 1,
      lanternsToday: 0,
      badgesViewedToday: 0,
      wishesToday: 0,
      claimedDecrees: [],
    };
  });

  const [dailyModalTab, setDailyModalTab] = useState(null); // null | 'checkin' | 'wheel'
  const [shrineOpen, setShrineOpen] = useState(false);
  const [lanternBurstId, setLanternBurstId] = useState(0);
  const [dragonEvent, setDragonEvent] = useState(null);
  const [prefs, setPrefs] = useState({
    publicShowcase: true,
    unlockAlerts: true,
    emberEffects: true,
    soundEffects: true,
    badgeArtMode: 'raster',
    dragonMode: 'play',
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
          dragonSummons,
          dragonSkin,
          unlockedDragonSkins,
          lastDailyBlessingDate,
          freeWishTokens,
          ancientWins,
          dailyState,
          prefs,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    profile,
    equippedBadgeId,
    trackedBadges,
    badgeProgress,
    claimedQuests,
    dragonSummons,
    dragonSkin,
    unlockedDragonSkins,
    lastDailyBlessingDate,
    freeWishTokens,
    ancientWins,
    dailyState,
    prefs,
  ]);

  const freeDailyAvailable = lastDailyBlessingDate !== todayKey;

  const dailyDecrees = useMemo(
    () => [
      {
        id: 'decree-checkin',
        title: 'Claim Daily Tribute',
        progress: dailyState.checkedInToday ? 1 : 0,
        target: 1,
        rewardLabel: '+250 Pts & +1 Spin',
        pts: 250,
        xp: 180,
        bonusSpin: 1,
      },
      {
        id: 'decree-lanterns',
        title: 'Catch 2 Sky Lanterns',
        progress: Math.min(2, dailyState.lanternsToday || 0),
        target: 2,
        rewardLabel: '+350 Pts & +250 XP',
        pts: 350,
        xp: 250,
      },
      {
        id: 'decree-explore',
        title: 'Inspect 3 Badges or Wish',
        progress: Math.min(
          3,
          (dailyState.badgesViewedToday || 0) + (dailyState.wishesToday || 0) * 3
        ),
        target: 3,
        rewardLabel: '+450 Pts & Badge +20%',
        pts: 450,
        xp: 300,
        badgeBoost: 20,
      },
    ],
    [dailyState]
  );

  const dailyAlertCount =
    (dailyState.checkedInToday ? 0 : 1) +
    (dailyState.freeSpins > 0 ? 1 : 0) +
    dailyDecrees.filter(
      (q) => q.progress >= q.target && !(dailyState.claimedDecrees || []).includes(q.id)
    ).length;

  const unclaimedAchievementsCount = useMemo(() => {
    const unlockedCount = ALL_BADGES.filter(
      (b) => (badgeProgress[b.id] ?? 100) >= 100
    ).length;
    const readyIds = [];
    if (dragonSummons >= 5) readyIds.push('quest-dragon-spirit');
    if (unlockedCount >= 55) readyIds.push('quest-dynasty-61');
    if ((profile.empirePointsRaw ?? 12540) >= 15000) readyIds.push('quest-honor-15k');
    readyIds.push('quest-lunar-4');
    return readyIds.filter((id) => !claimedQuests.includes(id)).length;
  }, [dragonSummons, badgeProgress, profile.empirePointsRaw, claimedQuests]);

  const dragonMode = prefs.dragonMode || 'play';

  const triggerDragon = useCallback((type, opts = {}) => {
    setDragonEvent({
      id: Date.now() + Math.random(),
      type,
      ...opts,
    });
  }, []);

  const handleDragonInteract = useCallback(() => {
    setDragonSummons((n) => n + 1);
  }, []);

  const handleSummonDragon = () => {
    if (dragonMode === 'off') {
      setPrefs((prev) => ({ ...prev, dragonMode: 'play' }));
    }
    setDragonSummons((n) => n + 1);
    triggerDragon('intro', {
      x: window.innerWidth * 0.52,
      y: window.innerHeight * 0.42,
      color: '#ffd86b',
    });
    showToast('Imperial Golden Dragon summoned across the Palace!');
  };

  const handleCycleDragonMode = () => {
    const order = ['play', 'click', 'off'];
    const next = order[(order.indexOf(dragonMode) + 1) % order.length];
    setPrefs((prev) => ({ ...prev, dragonMode: next }));
    playSealClick(soundOn);
    if (next === 'play') {
      showToast('Dragon Mode: LIVE PLAY — roaming & playing over your UI!');
    } else if (next === 'click') {
      showToast('Dragon Mode: ON CLICK — swoops in as a live intro when you click!');
    } else {
      showToast('Dragon Overlay paused.');
    }
  };

  const handleSelectDragonSkin = (skinId) => {
    const meta = DRAGON_SKINS[skinId];
    if (!meta) return;
    setDragonSkin(skinId);
    if (dragonMode === 'off') {
      setPrefs((prev) => ({ ...prev, dragonMode: 'play' }));
    }
    playEquipGong(soundOn);
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.44,
      color: meta.ringColor,
    });
    showToast(`Dragon transformed into ${meta.name}!`);
  };

  const handleUnlockDragonSkin = (skinId, cost) => {
    const meta = DRAGON_SKINS[skinId];
    if (!meta || unlockedDragonSkins.includes(skinId)) return;
    if ((profile.empirePointsRaw ?? 0) < cost) return;
    awardXpAndPoints(250, -cost, 0);
    setUnlockedDragonSkins((prev) => [...prev, skinId]);
    setDragonSkin(skinId);
    playUnlockFanfare(soundOn);
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.44,
      color: meta.ringColor,
    });
    showToast(`Unlocked & Equipped ${meta.name} Dragon Form!`);
  };

  const handleReleaseLanterns = () => {
    playChime(soundOn);
    if (!prefs.emberEffects) {
      setPrefs((prev) => ({ ...prev, emberEffects: true }));
    }
    setLanternBurstId((n) => n + 1);
    triggerDragon('intro', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.4,
      color: DRAGON_SKINS[dragonSkin]?.ringColor || '#ffd86b',
    });
    showToast('Imperial Sky Lanterns released! Click drifting lanterns for Empire Points!');
  };

  const handleCatchLantern = (lantern) => {
    playUnlockFanfare(soundOn);
    awardXpAndPoints(lantern.xp || 100, lantern.bonus || 120, 0);
    setDragonSummons((n) => n + 1);
    setDailyState((prev) => ({
      ...prev,
      lanternsToday: (prev.lanternsToday || 0) + 1,
    }));
    triggerDragon('click', {
      x: lantern.x,
      y: lantern.y,
      color: '#ff9c38',
    });
    showToast(`🏮 “${lantern.text}” (+${lantern.bonus} Pts, +${lantern.xp} XP)`);
  };

  /** Helper: Boost the next locked/in-progress badge and unlock it if reaching 100% */
  const boostNextLockedBadge = (amount) => {
    const locked = ALL_BADGES.find((b) => (badgeProgress[b.id] ?? 100) < 100);
    if (!locked || !amount) return null;
    const current = badgeProgress[locked.id] ?? 100;
    const next = Math.min(100, current + amount);
    setBadgeProgress((prev) => ({ ...prev, [locked.id]: next }));
    if (next >= 100) {
      const bonusXp = locked.xp ?? 650;
      awardXpAndPoints(bonusXp, 300, 1);
      return { badge: locked, unlocked: true, next, bonusXp };
    }
    return { badge: locked, unlocked: false, next };
  };

  const handleClaimDailyCheckIn = (dayReward) => {
    if (dailyState.checkedInToday || !dayReward) return;
    playUnlockFanfare(soundOn);
    awardXpAndPoints(dayReward.xp || 200, dayReward.pts || 300, 0);
    if (dayReward.freeWish) {
      setFreeWishTokens((n) => n + dayReward.freeWish);
    }
    if (dayReward.lanterns) {
      setLanternBurstId((n) => n + 1);
    }
    const boostRes = dayReward.badgeBoost
      ? boostNextLockedBadge(dayReward.badgeBoost)
      : null;

    setDailyState((prev) => ({
      ...prev,
      streakDays: (prev.streakDays || 0) + 1,
      lastCheckInDate: todayKey,
      checkedInToday: true,
    }));

    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.44,
      color: '#ffd86b',
    });

    if (boostRes?.unlocked) {
      showToast(
        `Day ${dayReward.day} Tribute Claimed & UNLOCKED “${boostRes.badge.name}”!`
      );
    } else if (boostRes) {
      showToast(
        `Day ${dayReward.day} Tribute! ${dayReward.reward} & “${boostRes.badge.name}” now ${boostRes.next}%!`
      );
    } else {
      showToast(`Day ${dayReward.day} Dynasty Tribute Claimed: ${dayReward.reward} (${dayReward.sub})!`);
    }
  };

  const handleSpinWheelResult = (segment, costPts) => {
    if (!segment) return null;
    if (costPts === 0) {
      setDailyState((prev) => ({
        ...prev,
        freeSpins: Math.max(0, (prev.freeSpins || 0) - 1),
      }));
    } else {
      awardXpAndPoints(0, -costPts, 0);
    }

    awardXpAndPoints(segment.xp || 150, segment.pts || 0, 0);
    if (segment.freeWish) {
      setFreeWishTokens((n) => n + segment.freeWish);
    }
    if (segment.lanterns) {
      setLanternBurstId((n) => n + 1);
    }
    const boostRes = segment.badgeBoost
      ? boostNextLockedBadge(segment.badgeBoost)
      : null;

    playUnlockFanfare(soundOn);
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.46,
      color: segment.accent || '#ffd86b',
    });

    if (boostRes?.unlocked) {
      return {
        icon: segment.icon,
        title: `Unlocked “${boostRes.badge.name}”!`,
        detail: `Wheel of Destiny completed all trials for ${boostRes.badge.name} (+${boostRes.bonusXp} XP)!`,
      };
    }
    if (boostRes) {
      return {
        icon: segment.icon,
        title: `${boostRes.badge.name} +${segment.badgeBoost}%!`,
        detail: `Progress surged to ${boostRes.next}% (+${segment.xp} XP)!`,
      };
    }
    return {
      icon: segment.icon,
      title: segment.label,
      detail: segment.lanterns
        ? 'Released 6 Sky Lanterns across the Palace +250 Pts & +200 XP!'
        : segment.freeWish
        ? 'Added +1 Free Dragon Shrine Wish Token & +250 XP!'
        : `Credited directly to your Sovereign Account (+${segment.xp} XP)!`,
    };
  };

  const handleClaimDailyDecree = (decree) => {
    if (!decree || (dailyState.claimedDecrees || []).includes(decree.id)) return;
    playUnlockFanfare(soundOn);
    awardXpAndPoints(decree.xp || 200, decree.pts || 250, 0);
    if (decree.badgeBoost) boostNextLockedBadge(decree.badgeBoost);

    setDailyState((prev) => ({
      ...prev,
      freeSpins: (prev.freeSpins || 0) + (decree.bonusSpin || 0),
      claimedDecrees: [...(prev.claimedDecrees || []), decree.id],
    }));

    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.44,
      color: '#ffd86b',
    });
    showToast(`Daily Decree Complete: ${decree.rewardLabel}!`);
  };

  const handleWinAncientGame = (result) => {
    if (!result) return;
    setAncientWins((n) => n + 1);

    const levelGain = result.levelGain || 1;
    // Guarantee +levelGain Sovereign Levels + bonus XP & Empire Points on every Ancient Game victory!
    setProfile((prev) => {
      const nextLevel = (prev.level ?? 32) + levelGain;
      const nextTarget = (prev.xpTarget ?? 5000) + levelGain * 500;
      const nextXp = Math.min(nextTarget - 100, (prev.xpCurrent ?? 0) + (result.xp || 300));
      const nextRaw = (prev.empirePointsRaw ?? 12540) + (result.pts || 400);
      return {
        ...prev,
        level: nextLevel,
        xpCurrent: nextXp,
        xpTarget: nextTarget,
        empirePointsRaw: nextRaw,
        empirePoints: `${(nextRaw / 1000).toFixed(1)}K`,
      };
    });

    const boostRes = result.badgeBoost ? boostNextLockedBadge(result.badgeBoost) : null;
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.44,
      color: DRAGON_SKINS[dragonSkin]?.ringColor || '#ffd86b',
    });

    if (boostRes?.unlocked) {
      showToast(
        `LEVEL UP (+${levelGain})! ${result.game} Victory: +${result.pts} Pts & UNLOCKED “${boostRes.badge.name}”!`
      );
    } else if (boostRes) {
      showToast(
        `LEVEL UP (+${levelGain})! ${result.game}: +${result.pts} Pts & “${boostRes.badge.name}” now ${boostRes.next}%!`
      );
    } else {
      showToast(`LEVEL UP (+${levelGain})! ${result.game} Victory: +${result.pts} Empire Points!`);
    }
  };

  const handlePerformWish = (isFree) => {
    if (isFree) {
      if (freeDailyAvailable) {
        setLastDailyBlessingDate(todayKey);
      } else if (freeWishTokens > 0) {
        setFreeWishTokens((n) => Math.max(0, n - 1));
      }
    } else {
      awardXpAndPoints(0, -500, 0);
    }

    setDailyState((prev) => ({
      ...prev,
      wishesToday: (prev.wishesToday || 0) + 1,
    }));

    setDragonSummons((n) => n + 1);
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.46,
      color: DRAGON_SKINS[dragonSkin]?.ringColor || '#ffd86b',
    });

    const lockedSkins = Object.keys(DRAGON_SKINS).filter(
      (id) => !unlockedDragonSkins.includes(id)
    );
    const lockedBadges = ALL_BADGES.filter(
      (b) => (badgeProgress[b.id] ?? 100) < 100
    );

    const roll = Math.random();

    // 1. Rare Elemental Dragon Skin Unlock (22% chance if any locked skins remain!)
    if (lockedSkins.length > 0 && roll < 0.22) {
      const wonSkinId = lockedSkins[Math.floor(Math.random() * lockedSkins.length)];
      const meta = DRAGON_SKINS[wonSkinId];
      setUnlockedDragonSkins((prev) => [...prev, wonSkinId]);
      setDragonSkin(wonSkinId);
      awardXpAndPoints(450, 200, 0);
      playUnlockFanfare(soundOn);
      return {
        rarityLabel: 'MYTHIC DRAGON FORM',
        title: `${meta.name} Awakened!`,
        detail: `Unlocked & transformed your live flying Dragon into ${meta.subtitle} (+450 XP)!`,
        skinSwatch: meta.swatch,
      };
    }

    // 2. Locked Badge Trial Boost / Instant Unlock (55% chance if locked badges remain!)
    if (lockedBadges.length > 0 && roll < 0.78) {
      const target = lockedBadges[Math.floor(Math.random() * lockedBadges.length)];
      const current = badgeProgress[target.id] ?? 100;
      const boost = 35 + Math.floor(Math.random() * 25);
      const next = Math.min(100, current + boost);
      setBadgeProgress((prev) => ({ ...prev, [target.id]: next }));

      if (next >= 100) {
        const bonusXp = target.xp ?? 650;
        awardXpAndPoints(bonusXp, 350, 1);
        playUnlockFanfare(soundOn);
        return {
          rarityLabel: 'LEGENDARY BADGE UNLOCKED',
          title: `${target.name} Claimed!`,
          detail: `Your Dragon Wish completed all trials for “${target.name}” (+${bonusXp} XP & +350 Pts)!`,
          badge: target,
        };
      }

      awardXpAndPoints(280, 180, 0);
      playChime(soundOn);
      return {
        rarityLabel: 'IMPERIAL SEAL BOOST',
        title: `${target.name} +${boost}%`,
        detail: `Dragon energy surged into “${target.name}” (now ${next}% complete) +280 XP & +180 Pts!`,
        badge: target,
      };
    }

    // 3. Imperial Dynasty Treasury Jackpot!
    const jackpotPts = 750 + Math.floor(Math.random() * 650);
    const jackpotXp = 500 + Math.floor(Math.random() * 400);
    awardXpAndPoints(jackpotXp, jackpotPts, 0);
    playUnlockFanfare(soundOn);
    return {
      rarityLabel: 'SOVEREIGN TREASURY JACKPOT',
      title: `+${jackpotPts.toLocaleString()} Empire Points!`,
      detail: `The Golden Dragon opened the Imperial Vault and bestowed +${jackpotXp} Journey XP!`,
    };
  };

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
    const canonicalBadge = ALL_BADGES.find((b) => b.id === badge.id) || badge;
    playChime(soundOn);
    setDetailBadge(canonicalBadge);
    setActiveTab('badge-detail');
    setDailyState((prev) => ({
      ...prev,
      badgesViewedToday: (prev.badgesViewedToday || 0) + 1,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerDragon('intro', {
      x: window.innerWidth * 0.42,
      y: window.innerHeight * 0.46,
      color: RARITY_DRAGON_COLORS[canonicalBadge.rarity] || '#ffd86b',
    });
  };

  const handleOpenDragonLegendPage3 = () => {
    playChime(soundOn);
    const dragonLegend =
      ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0];
    setDetailBadge(dragonLegend);
    setActiveTab('badge-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerDragon('intro', {
      x: window.innerWidth * 0.42,
      y: window.innerHeight * 0.46,
      color: '#ffd86b',
    });
  };

  const handleEquipBadge = (badge) => {
    playEquipGong(soundOn);
    setEquippedBadgeId(badge.id);
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.45,
      y: window.innerHeight * 0.45,
      color: RARITY_DRAGON_COLORS[badge.rarity] || '#ffd86b',
    });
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
      triggerDragon('celebrate', {
        x: window.innerWidth * 0.45,
        y: window.innerHeight * 0.44,
        color: RARITY_DRAGON_COLORS[badge.rarity] || '#ffd86b',
      });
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
    triggerDragon('celebrate', {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.44,
      color: '#ffd86b',
    });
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
      dragonMode={dragonMode}
      dragonSkinSwatch={DRAGON_SKINS[dragonSkin]?.swatch}
      onCycleDragonMode={handleCycleDragonMode}
      onSummonDragon={handleSummonDragon}
      onOpenShrine={() => {
        playChime(soundOn);
        setShrineOpen(true);
      }}
      freeDailyAvailable={freeDailyAvailable || freeWishTokens > 0}
      streakDays={Math.max(1, dailyState.streakDays || 1)}
      dailyAlertCount={dailyAlertCount}
      onOpenDailyHub={() => {
        playChime(soundOn);
        setDailyModalTab(dailyState.checkedInToday ? 'wheel' : 'checkin');
      }}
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
              onSummonDragon={handleSummonDragon}
              onOpenShrine={() => {
                playChime(soundOn);
                setShrineOpen(true);
              }}
              freeDailyAvailable={freeDailyAvailable}
              topBar={renderTopBar(true, 'Search badges, ranks...')}
              profile={profile}
              showEmbers={prefs.emberEffects}
            />

            <main className="relative z-10 flex-1 px-4 sm:px-6 lg:px-7 pb-8 -mt-4 max-w-[1440px] w-full mx-auto">
              {/* Compact Daily Streak, 3 Auto-Tracking Decrees & Quick Check-In / Wheel Strip */}
              <DailyDecreesStrip
                streakDays={Math.max(1, dailyState.streakDays || 1)}
                checkedInToday={dailyState.checkedInToday}
                freeSpins={dailyState.freeSpins || 0}
                dailyDecrees={dailyDecrees}
                claimedDecreeIds={dailyState.claimedDecrees || []}
                onClaimDecree={handleClaimDailyDecree}
                onOpenCheckIn={() => {
                  playChime(soundOn);
                  setDailyModalTab('checkin');
                }}
                onOpenWheel={() => {
                  playChime(soundOn);
                  setDailyModalTab('wheel');
                }}
              />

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
                <PromoCard
                  onExploreMore={() => handleSelectTab('badges')}
                  onOpenShrine={() => {
                    playChime(soundOn);
                    setShrineOpen(true);
                  }}
                  onReleaseLanterns={handleReleaseLanterns}
                  freeDailyAvailable={freeDailyAvailable}
                />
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
              {activeTab === 'ancient-games' && (
                <AncientGamesHub
                  profile={profile}
                  soundEnabled={soundOn}
                  badgeArtMode={badgeArtMode}
                  ancientWins={ancientWins}
                  onWinAncientGame={handleWinAncientGame}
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
                  claimedQuests={claimedQuests}
                  onClaimQuest={handleClaimQuest}
                  onSelectBadge={handleOpenBadgeDetail}
                  onSummonDragon={handleSummonDragon}
                  dragonSummons={dragonSummons}
                  profile={profile}
                  badgeProgress={badgeProgress}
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

      {/* Imperial Dragon Wish Shrine & Live Dragon Forms Modal */}
      {shrineOpen && (
        <DragonShrineModal
          onClose={() => setShrineOpen(false)}
          profile={profile}
          activeSkin={dragonSkin}
          unlockedSkins={unlockedDragonSkins}
          onSelectSkin={handleSelectDragonSkin}
          onUnlockSkin={handleUnlockDragonSkin}
          freeDailyAvailable={freeDailyAvailable}
          freeWishTokens={freeWishTokens}
          onPerformWish={handlePerformWish}
          onReleaseLanterns={handleReleaseLanterns}
          badgeProgress={badgeProgress}
          badgeArtMode={badgeArtMode}
        />
      )}

      {/* 7-Day Dynasty Check-In & Interactive Wheel of Destiny Modal */}
      {dailyModalTab && (
        <DailyRetentionModal
          initialTab={dailyModalTab}
          onClose={() => setDailyModalTab(null)}
          profile={profile}
          streakDays={Math.max(1, dailyState.streakDays || 1)}
          checkedInToday={dailyState.checkedInToday}
          onClaimDailyCheckIn={handleClaimDailyCheckIn}
          freeSpins={dailyState.freeSpins || 0}
          onSpinWheelResult={handleSpinWheelResult}
          soundEnabled={soundOn}
        />
      )}

      {/* Interactive Drifting Imperial Sky Lanterns (Click to Catch Blessings!) */}
      <SkyLanternsOverlay
        enabled={prefs.emberEffects !== false}
        festivalBurstId={lanternBurstId}
        onCatchLantern={handleCatchLantern}
      />

      {/* Live Interactive 3D-Painted Chinese Imperial Dragon Flying Over the Web UI */}
      <ImperialDragonOverlay
        mode={dragonMode}
        skin={dragonSkin}
        triggerEvent={dragonEvent}
        soundEnabled={soundOn}
        onDragonInteract={handleDragonInteract}
      />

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
