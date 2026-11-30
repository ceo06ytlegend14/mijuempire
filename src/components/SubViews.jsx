import React, { useState } from 'react';
import {
  Crown,
  Trophy,
  Star,
  Flame,
  UsersThree,
  GearSix,
  ShieldCheck,
  Sparkle,
  Check,
  PencilSimple,
  Gift,
  PaintBrush,
  SpeakerHigh,
  Sword,
} from './PhosphorIcons';
import {
  ALL_BADGES,
  LEADERBOARD,
  RARITY_STYLES,
} from '../data/badgesData';
import BadgeArtwork from './BadgeArtwork';
import BadgeTile from './BadgeTile';

export function ProfileView({
  profile,
  onUpdateProfile,
  equippedBadge,
  onSelectBadge,
  badgeArtMode = 'svg',
}) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftTitle, setDraftTitle] = useState(profile.title);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile({
      name: draftName.trim() || profile.name,
      title: draftTitle.trim() || profile.title,
    });
    setEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <div className="space-y-5">
      <div className="imperial-card rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="avatar-gold-ring w-28 h-28 rounded-full shrink-0">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-full h-full rounded-full object-cover object-top"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#d4a44c]/15 border border-[#d4a44c]/35 text-[11px] font-semibold text-[#f3ca70]">
            <Crown size={14} weight="fill" /> Level {profile.level} Sovereign
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="mt-3 space-y-2.5 max-w-md">
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Sovereign Name"
                className="w-full px-3.5 py-2 rounded-lg bg-[#140f0d] border border-[#d4a44c]/40 text-[#fff4de] text-[14px] focus:outline-none focus:border-[#f0c56b]"
              />
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Imperial Title"
                className="w-full px-3.5 py-2 rounded-lg bg-[#140f0d] border border-[#d4a44c]/40 text-[#eed49f] text-[13px] focus:outline-none focus:border-[#f0c56b]"
              />
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="btn-gold-cta px-4 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer"
                >
                  Save Decree
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-3.5 py-1.5 rounded-lg text-[12.5px] text-[#cbb89b] bg-white/5 hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <h2 className="font-serif-display text-[30px] font-bold text-[#fff4de]">
                  {profile.name}
                </h2>
                <button
                  onClick={() => {
                    setDraftName(profile.name);
                    setDraftTitle(profile.title);
                    setEditing(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-medium text-[#e0c48e] bg-[#211915] border border-[#d4a44c]/25 hover:border-[#e6ba60]/60 cursor-pointer"
                >
                  <PencilSimple size={13} weight="bold" /> Edit Title
                </button>
                {savedNotice && (
                  <span className="inline-flex items-center gap-1 text-[11.5px] text-[#5eead4]">
                    <Check size={14} weight="bold" /> Saved
                  </span>
                )}
              </div>
              <p className="text-[15px] text-[#e7ca91]">{profile.title}</p>
              <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-4 text-[13px]">
                <span className="px-3.5 py-1.5 rounded-xl bg-[#1a1411] border border-[#d4a44c]/20 text-[#efe0c8]">
                  <strong className="text-[#f5cd73]">{profile.totalBadges ?? 128}</strong> Badges
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#1a1411] border border-[#d4a44c]/20 text-[#efe0c8]">
                  <strong className="text-[#f5cd73]">{(profile.empirePointsRaw ?? 12540).toLocaleString()}</strong> Empire Pts
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#1a1411] border border-[#d4a44c]/20 text-[#efe0c8]">
                  <strong className="text-[#f5cd73]">{profile.globalRank || '#1'}</strong> Realm Rank
                </span>
              </div>
            </>
          )}
        </div>

        {equippedBadge && (
          <div
            onClick={() => onSelectBadge(equippedBadge)}
            className="shrink-0 rounded-2xl bg-[#191310] border border-[#d4a44c]/30 p-4 text-center cursor-pointer hover:border-[#f0c56b]/70 transition-all"
          >
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#c7a461] font-semibold">
              Equipped Crest
            </span>
            <div className="w-24 h-24 mx-auto mt-2">
              <BadgeArtwork badge={equippedBadge} mode={badgeArtMode} />
            </div>
            <p className="mt-1.5 text-[13px] font-semibold text-[#fff3da]">
              {equippedBadge.name}
            </p>
          </div>
        )}
      </div>

      <div className="imperial-card rounded-2xl p-5">
        <h3 className="font-serif-display text-[19px] font-semibold text-[#f8e6c2] mb-4">
          Featured Mythic &amp; Legendary Emblems
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {ALL_BADGES.filter(
            (b) => b.rarity === 'Mythic' || b.rarity === 'Legendary'
          )
            .slice(0, 6)
            .map((badge) => (
              <BadgeTile
                key={badge.id}
                badge={badge}
                onSelect={onSelectBadge}
                badgeArtMode={badgeArtMode}
                size="compact"
              />
            ))}
        </div>
      </div>
    </div>
  );
}

export function AchievementsView({
  claimedQuests,
  onClaimQuest,
  onSelectBadge,
  onSummonDragon,
  dragonSummons = 0,
  profile,
  badgeProgress = {},
  badgeArtMode = 'raster',
}) {
  const unlockedBadgesCount = ALL_BADGES.filter(
    (b) => (badgeProgress[b.id] ?? 100) >= 100
  ).length;
  const empirePoints = profile?.empirePointsRaw ?? 12540;

  const milestones = [
    {
      id: 'quest-dragon-spirit',
      category: 'Imperial Dragon',
      title: 'Awakener of the Golden Dragon',
      detail: 'Summon or interact with the live Imperial Dragon 5 times across the dashboard',
      progress: Math.min(5, dragonSummons),
      target: 5,
      reward: '+800 XP',
      xp: 800,
      honor: 300,
      boostBadgeId: 'leg-celestial',
      boostAmount: 35,
      badge: ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0],
    },
    {
      id: 'quest-dynasty-61',
      category: 'Imperial Collection',
      title: 'Grand Collector of the Dynasty',
      detail: 'Collect Imperial Badges across Pages 1 & 2 (55+ Seals unlocked)',
      progress: Math.min(55, unlockedBadgesCount),
      target: 55,
      reward: '+1,500 XP',
      xp: 1500,
      honor: 350,
      boostBadgeId: 'leg-timeless',
      boostAmount: 25,
      badge: ALL_BADGES.find((b) => b.id === 'leg-timeless') || ALL_BADGES[1],
    },
    {
      id: 'quest-honor-15k',
      category: 'Dynasty Prestige',
      title: 'Supreme Honor Sovereign',
      detail: 'Reach 15,000 total Imperial Empire Points',
      progress: Math.min(15000, empirePoints),
      target: 15000,
      reward: '+2,000 XP',
      xp: 2000,
      honor: 500,
      boostBadgeId: 'exc-vip',
      boostAmount: 40,
      badge: ALL_BADGES.find((b) => b.id === 'p2leg-celestial') || ALL_BADGES[14],
    },
    {
      id: 'quest-lunar-4',
      category: 'Festival Court',
      title: 'Festival Guardian',
      detail: 'Unlock all 4 Lunar & Imperial Event badges',
      progress: 4,
      target: 4,
      reward: '+850 XP',
      xp: 850,
      honor: 220,
      boostBadgeId: 'evt-metaverse',
      boostAmount: 35,
      badge: ALL_BADGES.find((b) => b.id === 'evt-newyear') || ALL_BADGES[18],
    },
  ].map((m) => {
    const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
    return { ...m, pct, isComplete: m.progress >= m.target };
  });

  const readyCount = milestones.filter(
    (m) => m.isComplete && !claimedQuests.includes(m.id)
  ).length;

  return (
    <div className="space-y-4">
      <div className="imperial-card rounded-2xl p-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-serif-display text-[26px] font-bold text-[#fff4de]">
            Imperial Achievements
          </h2>
          <p className="text-[13px] text-[#bfa98a]">
            Claim dynasty decrees to earn Empire Points, Journey XP, and advance locked badges
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1b1411]">
            <Star size={17} weight="fill" className="text-[#f4c65c]" />
            <span className="text-[13px] font-semibold text-[#fff3da]">
              {claimedQuests.length} / {milestones.length} Claimed
            </span>
          </div>

          {readyCount > 0 && (
            <button
              onClick={() =>
                milestones
                  .filter((m) => m.isComplete && !claimedQuests.includes(m.id))
                  .forEach((m) => onClaimQuest(m))
              }
              className="btn-gold-cta inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12.5px] font-extrabold cursor-pointer"
            >
              <Gift size={15} weight="fill" /> Claim All ({readyCount})
            </button>
          )}

          {onSummonDragon && (
            <button
              data-dragon-control="true"
              onClick={onSummonDragon}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12.5px] font-bold bg-gradient-to-b from-[#b91c1c] via-[#921313] to-[#630a0a] text-[#fff6df] hover:brightness-115 cursor-pointer"
            >
              <Flame size={15} weight="fill" className="text-[#ffd86b]" /> Summon Dragon
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {milestones.map((m) => {
          const isClaimed = claimedQuests.includes(m.id);
          const boostBadge = m.boostBadgeId
            ? ALL_BADGES.find((b) => b.id === m.boostBadgeId)
            : null;

          return (
            <div
              key={m.id}
              className="imperial-card rounded-2xl p-4 sm:p-5 flex items-center gap-4"
            >
              <button
                onClick={() => onSelectBadge(m.badge)}
                className="w-20 h-20 shrink-0 cursor-pointer transition-transform hover:scale-110"
              >
                <BadgeArtwork badge={m.badge} mode={badgeArtMode} />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#d9b266]">
                      {m.category}
                    </span>
                    <h3 className="font-serif-display text-[17px] font-semibold text-[#fff3da] truncate">
                      {m.title}
                    </h3>
                  </div>
                  <span className="text-[11.5px] font-bold text-[#ffd86b] shrink-0 text-right">
                    {m.reward}
                    <span className="block text-[10px] text-[#4ade80]">+{m.honor} Pts</span>
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] text-[#b4a186]">{m.detail}</p>
                {boostBadge && m.boostAmount > 0 && (
                  <p className="mt-0.5 text-[11px] text-[#7dd3fc]">
                    Bonus: +{m.boostAmount}% progress toward <strong>{boostBadge.name}</strong>
                  </p>
                )}
                <div className="mt-2.5 h-2 rounded-full bg-[#241b16] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f1c462] to-[#fff0b3] transition-all duration-300"
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#cbb89b]">
                  <span className="tabular-nums">
                    {m.progress.toLocaleString()} / {m.target.toLocaleString()} ({m.pct}%)
                  </span>
                  {m.isComplete && !isClaimed ? (
                    <button
                      onClick={() => onClaimQuest(m)}
                      className="btn-gold-cta inline-flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-extrabold cursor-pointer"
                    >
                      <Gift size={13} weight="bold" /> Claim Reward
                    </button>
                  ) : isClaimed ? (
                    <span className="inline-flex items-center gap-1 text-[#5eead4] font-semibold">
                      <Check size={13} weight="bold" /> Claimed
                    </span>
                  ) : (
                    <span className="text-[#a08d72]">In Progress</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RankingsView({ profile }) {
  const rows = LEADERBOARD.map((row) =>
    row.isCurrentUser
      ? {
          ...row,
          name: profile.name,
          title: profile.title,
          level: profile.level ?? 32,
          badges: profile.totalBadges ?? 128,
          points: profile.empirePoints || `${((profile.empirePointsRaw ?? 12540) / 1000).toFixed(1)}K`,
        }
      : row
  );

  return (
    <div className="imperial-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-[#d4a44c]/20 flex items-center justify-between">
        <div>
          <h2 className="font-serif-display text-[25px] font-bold text-[#fff4de]">
            Imperial Rankings
          </h2>
          <p className="text-[12.5px] text-[#bfa98a]">
            Top sovereigns of the Empire of Chinese by Empire Points
          </p>
        </div>
        <Trophy size={28} weight="duotone" className="text-[#f0c05a]" />
      </div>

      <div className="divide-y divide-[#d4a44c]/12">
        {rows.map((row) => (
          <div
            key={row.rank}
            className={`flex items-center gap-4 px-5 py-3.5 transition-colors ${
              row.isCurrentUser ? 'bg-[#d4a44c]/12' : 'hover:bg-white/[0.02]'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-serif-display font-bold text-[15px] shrink-0 ${
                row.rank === 1
                  ? 'bg-gradient-to-b from-[#ffe494] to-[#c48322] text-[#1a0d05]'
                  : row.rank === 2
                  ? 'bg-gradient-to-b from-[#e6ecf5] to-[#8793a6] text-[#151820]'
                  : row.rank === 3
                  ? 'bg-gradient-to-b from-[#f0b484] to-[#9b5524] text-[#1a0d05]'
                  : 'bg-[#211915] text-[#cbb89b] border border-[#d4a44c]/20'
              }`}
            >
              {row.rank}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[14.5px] text-[#fff4de] truncate">
                  {row.name}
                </span>
                {row.isCurrentUser && (
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#d4a44c]/25 text-[#ffe191] border border-[#d4a44c]/45">
                    You
                  </span>
                )}
              </div>
              <p className="text-[12px] text-[#b4a186] truncate">
                {row.title} • Lv. {row.level}
              </p>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[14px] font-bold text-[#f5cd73] tabular-nums">
                {row.points} pts
              </div>
              <div className="text-[11px] text-[#a7957c]">
                {row.badges} Badges
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CommunityView({ onSelectBadge, badgeArtMode = 'svg' }) {
  const [endorsed, setEndorsed] = useState({});
  const posts = [
    {
      id: 'p1',
      author: 'Empress Mei-Ling',
      role: 'Celestial Guardian',
      time: '12m ago',
      message:
        'Just unlocked Dragon Legend! The golden mountain pedestal showcase looks incredible.',
      badge: ALL_BADGES.find((b) => b.id === 'leg-dragon') || ALL_BADGES[0],
      baseCount: 42,
    },
    {
      id: 'p2',
      author: 'General Zhao Wu',
      role: 'Dragon Vanguard',
      time: '1h ago',
      message:
        'Forming a Jade Court expedition for the Lunar Festival Event badges tonight at 8 PM.',
      badge: ALL_BADGES.find((b) => b.id === 'lunar-festival') || ALL_BADGES[40],
      baseCount: 28,
    },
    {
      id: 'p3',
      author: 'Lady Lin Shu',
      role: 'Jade Strategist',
      time: '3h ago',
      message:
        'Happy to mentor new nobles working toward their Gen 3 Empire & Mentor badges!',
      badge: ALL_BADGES.find((b) => b.id === 'mentor') || ALL_BADGES[30],
      baseCount: 19,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="imperial-card rounded-2xl p-5 flex items-center justify-between">
        <div>
          <h2 className="font-serif-display text-[25px] font-bold text-[#fff4de]">
            Imperial Court &amp; Community
          </h2>
          <p className="text-[13px] text-[#bfa98a]">
            Recent badge unlocks, expeditions, and decrees across the realm
          </p>
        </div>
        <UsersThree size={28} weight="duotone" className="text-[#f0c05a]" />
      </div>

      <div className="space-y-3">
        {posts.map((post) => {
          const isLiked = !!endorsed[post.id];
          return (
            <div
              key={post.id}
              className="imperial-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <button
                onClick={() => onSelectBadge(post.badge)}
                className="w-20 h-20 shrink-0 cursor-pointer hover:scale-105 transition-transform self-start"
              >
                <BadgeArtwork badge={post.badge} mode={badgeArtMode} />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[14.5px] text-[#fff4de]">
                    {post.author}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#d4a44c]/15 text-[#f0ca72] border border-[#d4a44c]/30">
                    {post.role}
                  </span>
                  <span className="text-[11px] text-[#8d7d67]">{post.time}</span>
                </div>
                <p className="mt-1.5 text-[13.5px] text-[#dfd0b8] leading-relaxed">
                  {post.message}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <button
                    onClick={() =>
                      setEndorsed((prev) => ({
                        ...prev,
                        [post.id]: !prev[post.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                      isLiked
                        ? 'bg-[#d4a44c]/25 border-[#f0c56b] text-[#ffe5a0]'
                        : 'bg-[#1a1411] border-[#d4a44c]/20 text-[#cbb89b] hover:border-[#d4a44c]/50'
                    }`}
                  >
                    <Flame size={14} weight="fill" className="text-[#f59e0b]" />
                    <span>Salute ({post.baseCount + (isLiked ? 1 : 0)})</span>
                  </button>
                  <button
                    onClick={() => onSelectBadge(post.badge)}
                    className="text-[11.5px] text-[#e6ba60] hover:underline cursor-pointer"
                  >
                    Inspect {post.badge.name} →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SettingsView({ prefs, onTogglePref, onSetArtMode }) {
  const toggleItems = [
    {
      key: 'publicShowcase',
      label: 'Public Sovereign Showcase',
      desc: 'Allow other members to inspect your equipped crest and honor rank',
      icon: ShieldCheck,
    },
    {
      key: 'unlockAlerts',
      label: 'Imperial Decree Alerts',
      desc: 'Receive live notifications when seasonal or mythic badges unlock',
      icon: Sparkle,
    },
    {
      key: 'emberEffects',
      label: 'Golden Ember Glow Effects',
      desc: 'Display floating lantern embers and radiant hover auras',
      icon: Flame,
    },
    {
      key: 'soundEffects',
      label: 'Imperial Sound Effects',
      desc: 'Play bronze chimes, equip gongs, and pentatonic unlock fanfares',
      icon: SpeakerHigh,
    },
  ];

  return (
    <div className="imperial-card rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-[#d4a44c]/20 pb-4">
        <div>
          <h2 className="font-serif-display text-[25px] font-bold text-[#fff4de]">
            Realm Settings
          </h2>
          <p className="text-[13px] text-[#bfa98a]">
            Customize badge rendering style and Imperial Badge System preferences
          </p>
        </div>
        <GearSix size={26} weight="duotone" className="text-[#f0c05a]" />
      </div>

      {/* Badge Artwork Style Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#191310] border border-[#d4a44c]/25">
        <div className="flex items-start gap-3">
          <PaintBrush size={20} weight="duotone" className="text-[#f0c05a] mt-0.5 shrink-0" />
          <div>
            <div className="text-[14px] font-semibold text-[#fff4de]">
              Collectible Badge Art Engine
            </div>
            <div className="text-[12px] text-[#aa977c]">
              Bespoke hand-crafted MMORPG Vector SVGs (dragons, emperors, phoenixes) or painted illustrations
            </div>
          </div>
        </div>
        <div className="inline-flex rounded-lg bg-[#110c0a] border border-[#d4a44c]/30 p-1 shrink-0">
          <button
            onClick={() => onSetArtMode('raster')}
            className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-all cursor-pointer ${
              (prefs.badgeArtMode || 'raster') === 'raster'
                ? 'bg-gradient-to-b from-[#f3cf78] to-[#b5731a] text-[#1a0d05]'
                : 'text-[#c7b497] hover:text-white'
            }`}
          >
            Painted 3D Art
          </button>
          <button
            onClick={() => onSetArtMode('svg')}
            className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-all cursor-pointer ${
              prefs.badgeArtMode === 'svg'
                ? 'bg-gradient-to-b from-[#f3cf78] to-[#b5731a] text-[#1a0d05]'
                : 'text-[#c7b497] hover:text-white'
            }`}
          >
            Vector SVGs
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {toggleItems.map(({ key, label, desc, icon: Icon }) => {
          const on = !!prefs[key];
          return (
            <div
              key={key}
              className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#191310] border border-[#d4a44c]/18"
            >
              <div className="flex items-start gap-3">
                <Icon size={20} weight="duotone" className="text-[#ebb95c] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[14px] font-semibold text-[#fff4de]">
                    {label}
                  </div>
                  <div className="text-[12px] text-[#aa977c]">{desc}</div>
                </div>
              </div>
              <button
                onClick={() => onTogglePref(key)}
                className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  on
                    ? 'bg-gradient-to-r from-[#c48322] to-[#f4cb70]'
                    : 'bg-[#2c2420] border border-white/10'
                }`}
                aria-pressed={on}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-[#120d0b] shadow transition-transform ${
                    on ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
