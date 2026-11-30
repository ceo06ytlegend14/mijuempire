/**
 * Unified Live Achievement Definitions — Directly Connected to Dragon Trials Gameplay,
 * Treasure/Shrine Finds, Boss Kills, Combos, Empire Points & Badge Mastery.
 */

export const DEFAULT_ARENA_STATS = {
  totalSlain: 0,
  bossesSlain: 0,
  bestWave: 0,
  bestScore: 0,
  maxCombo: 0,
  relicsCollected: 0,
  shrinesFound: 0,
  ultimatesUsed: 0,
  runsCompleted: 0,
};

export function buildLiveAchievements({
  arenaStats = DEFAULT_ARENA_STATS,
  profile = {},
  badgeProgress = {},
  allBadges = [],
}) {
  const stats = { ...DEFAULT_ARENA_STATS, ...arenaStats };
  const unlockedBadgesCount = allBadges.filter(
    (b) => (badgeProgress[b.id] ?? 100) >= 100
  ).length;
  const empirePoints = profile.empirePointsRaw ?? 12540;

  const findBadge = (id, fallbackIdx = 0) =>
    allBadges.find((b) => b.id === id) || allBadges[fallbackIdx];

  const definitions = [
    {
      id: 'ach-first-blood',
      category: 'Arena Combat',
      title: 'Vanguard of the Dynasty',
      detail: 'Slay 25 enemies in Dragon Trials Arena',
      progress: stats.totalSlain,
      target: 25,
      reward: '+450 XP',
      xp: 450,
      honor: 180,
      badge: findBadge('rank-soldier', 1),
      boostBadgeId: 'evt-metaverse',
      boostAmount: 25,
    },
    {
      id: 'ach-treasure-seeker',
      category: 'Discovery & Finds',
      title: 'Jade Shrine & Treasure Finder',
      detail: 'Find 3 Jade HP Shrines or Golden Treasure Chests in battle',
      progress: stats.shrinesFound,
      target: 3,
      reward: '+650 XP',
      xp: 650,
      honor: 260,
      badge: findBadge('p2rare-explorer', 5),
      boostBadgeId: 'p2rare-pioneer',
      boostAmount: 25,
    },
    {
      id: 'ach-combo-master',
      category: 'Arena Combat',
      title: 'Unstoppable Combo Master',
      detail: 'Reach a 20x Kill Combo in a single Dragon Trials run',
      progress: stats.maxCombo,
      target: 20,
      reward: '+800 XP',
      xp: 800,
      honor: 320,
      badge: findBadge('ach-conqueror', 3),
      boostBadgeId: 'rare-celestial-achiever',
      boostAmount: 30,
    },
    {
      id: 'ach-boss-slayer',
      category: 'Boss Conquest',
      title: 'Dragon Warlord Vanquisher',
      detail: 'Defeat 1 Boss (Shadow Warlord Dragon or Void Empress)',
      progress: stats.bossesSlain,
      target: 1,
      reward: '+1,250 XP',
      xp: 1250,
      honor: 480,
      badge: findBadge('leg-dragon', 0),
      boostBadgeId: 'leg-celestial',
      boostAmount: 35,
    },
    {
      id: 'ach-relic-drafter',
      category: 'Relic Mastery',
      title: 'Imperial Relic Collector',
      detail: 'Draft 5 Badge Relics during Dragon Trials battles',
      progress: stats.relicsCollected,
      target: 5,
      reward: '+900 XP',
      xp: 900,
      honor: 340,
      badge: findBadge('ach-strategist', 2),
      boostBadgeId: 'exc-vip',
      boostAmount: 30,
    },
    {
      id: 'ach-wave-immortal',
      category: 'Survival',
      title: 'Wave 5 Immortal Sovereign',
      detail: 'Survive to Wave 5 in Dragon Trials Arena',
      progress: stats.bestWave,
      target: 5,
      reward: '+1,500 XP',
      xp: 1500,
      honor: 600,
      badge: findBadge('leg-timeless', 4),
      boostBadgeId: 'leg-timeless',
      boostAmount: 35,
    },
    {
      id: 'ach-honor-15k',
      category: 'Empire Prestige',
      title: 'Supreme Honor Sovereign',
      detail: 'Accumulate 15,000 total Empire Points across battles & decrees',
      progress: empirePoints,
      target: 15000,
      reward: '+2,000 XP',
      xp: 2000,
      honor: 750,
      badge: findBadge('rare-celestial-achiever', 6),
      boostBadgeId: 'leg-celestial',
      boostAmount: 40,
    },
    {
      id: 'ach-collector-61',
      category: 'Dynasty Collection',
      title: 'Grand Collector of the 61 Seals',
      detail: 'Unlock all 61 Imperial Badges across the Treasury',
      progress: unlockedBadgesCount,
      target: allBadges.length || 61,
      reward: '+2,500 XP',
      xp: 2500,
      honor: 1000,
      badge: findBadge('rare-ultimate-emperor', 0),
      boostBadgeId: null,
      boostAmount: 0,
    },
  ];

  return definitions.map((d) => {
    const clamped = Math.min(d.target, Math.max(0, d.progress));
    const pct = d.target > 0 ? Math.min(100, Math.round((clamped / d.target) * 100)) : 100;
    return {
      ...d,
      progress: clamped,
      rawProgress: d.progress,
      pct,
      isComplete: clamped >= d.target,
    };
  });
}
