import React, { useState } from 'react';
import {
  ArrowLeft,
  Crown,
  Flame,
  Shield,
  Sparkles,
  CheckCircle2,
  Lock,
  Users,
  MessageSquare,
  Heart,
  Sliders,
  Bell,
  Eye,
} from 'lucide-react';
import {
  BADGE_CATEGORIES,
  ALL_BADGES,
  USER_PROFILE,
  LEADERBOARD,
  RARITY_STYLES,
} from '../data/badgesData';
import {
  CardCornerOrnaments,
  CategoryHeaderIcon,
  VerifiedCheckIcon,
} from './ImperialIcons';

export function BadgesExplorerView({
  initialCategory = 'all',
  searchQuery = '',
  onSelectBadge,
  onBackHome,
}) {
  const [selectedCat, setSelectedCat] = useState(initialCategory);
  const [selectedRarity, setSelectedRarity] = useState('All');

  const rarities = ['All', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];

  const filtered = ALL_BADGES.filter((b) => {
    const matchCat = selectedCat === 'all' || b.categoryId === selectedCat;
    const matchRarity = selectedRarity === 'All' || b.rarity === selectedRarity;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.categoryTitle.toLowerCase().includes(q) ||
      b.rarity.toLowerCase().includes(q);
    return matchCat && matchRarity && matchSearch;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d5be97] hover:text-[#ffe7a3] mb-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </button>
          <h2 className="font-serif-display text-[26px] font-bold text-gold-bright">
            Imperial Badges Treasury
          </h2>
          <p className="text-[13px] text-[#b4a38a]">
            Showing {filtered.length} of {ALL_BADGES.length} signature emblems across all 7 realms
          </p>
        </div>

        {/* Rarity filter */}
        <div className="flex flex-wrap gap-1.5">
          {rarities.map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRarity(r)}
              className={`px-3 py-1 rounded-full text-[11.5px] font-medium border transition-all cursor-pointer ${
                selectedRarity === r
                  ? 'bg-[#e6ba60]/20 border-[#f1c76c] text-[#fff4d6]'
                  : 'bg-[#16110f] border-white/10 text-[#b7a790] hover:border-[#d4a44c]/40'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCat('all')}
          className={`px-3.5 py-1.5 rounded-xl text-[12.5px] font-medium border transition-all cursor-pointer ${
            selectedCat === 'all'
              ? 'bg-gradient-to-r from-[#d4a042]/30 to-[#a0681e]/20 border-[#ebb95c] text-[#fff4db]'
              : 'bg-[#15100e] border-[#d4a44c]/20 text-[#bfb099] hover:border-[#d4a44c]/45'
          }`}
        >
          All Categories ({ALL_BADGES.length})
        </button>
        {BADGE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCat(cat.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[12.5px] font-medium border transition-all cursor-pointer ${
              selectedCat === cat.id
                ? 'bg-gradient-to-r from-[#d4a042]/30 to-[#a0681e]/20 border-[#ebb95c] text-[#fff4db]'
                : 'bg-[#15100e] border-[#d4a44c]/20 text-[#bfb099] hover:border-[#d4a44c]/45'
            }`}
          >
            <CategoryHeaderIcon type={cat.icon} className="w-4 h-4" />
            <span>{cat.title.replace(' Badges', '')}</span>
          </button>
        ))}
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3.5">
        {filtered.map((badge) => (
          <button
            key={badge.id}
            onClick={() => onSelectBadge(badge)}
            className="imperial-card badge-tile rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer group"
          >
            <CardCornerOrnaments />
            <div className="w-full flex items-center justify-between mb-1">
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                  RARITY_STYLES[badge.rarity]?.pill
                }`}
              >
                {badge.rarity}
              </span>
              {badge.earned ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-400/80" />
              )}
            </div>

            <div className="relative my-2 w-20 h-20 flex items-center justify-center">
              <img
                src={badge.image}
                alt={badge.name}
                className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)]"
              />
            </div>

            <h4 className="text-[13px] font-semibold text-[#fff4df] group-hover:text-[#ffe39b]">
              {badge.name}
            </h4>
            <p className="mt-0.5 text-[11px] text-[#a5947a]">
              +{badge.xp.toLocaleString()} XP
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProfileView({
  profile,
  onUpdateProfile,
  equippedBadge,
  onSelectBadge,
  onBackHome,
}) {
  const user = profile || USER_PROFILE;
  const [editing, setEditing] = useState(false);
  const [mottoDraft, setMottoDraft] = useState(user.motto);
  const [titleDraft, setTitleDraft] = useState(user.title);
  const showcaseBadges = ALL_BADGES.filter((b) => b.featured || b.rarity === 'Mythic').slice(0, 6);

  const saveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile?.({
      motto: mottoDraft.trim() || USER_PROFILE.motto,
      title: titleDraft.trim() || USER_PROFILE.title,
    });
    setEditing(false);
  };

  return (
    <div className="space-y-5">
      <button
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d5be97] hover:text-[#ffe7a3] cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sovereign Dossier */}
        <div className="imperial-card rounded-2xl p-6 text-center flex flex-col items-center">
          <CardCornerOrnaments />
          <div className="w-28 h-28 rounded-full p-1 avatar-gold-ring">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <h2 className="text-[26px] font-bold text-white">{user.name}</h2>
            <VerifiedCheckIcon className="w-5 h-5" />
          </div>

          {!editing ? (
            <>
              <p className="text-[14px] text-[#e7c98f] font-medium">{user.title}</p>
              <p className="mt-1 font-serif-display italic text-[13px] text-[#b8a58a]">
                “{user.motto}”
              </p>
              <button
                onClick={() => {
                  setMottoDraft(user.motto);
                  setTitleDraft(user.title);
                  setEditing(true);
                }}
                className="mt-3 px-3.5 py-1 rounded-full text-[11.5px] font-medium bg-[#1a1310] border border-[#d4a44c]/35 text-[#ecc168] hover:border-[#f8d78b] cursor-pointer"
              >
                Edit Title & Motto
              </button>
            </>
          ) : (
            <form onSubmit={saveProfile} className="mt-3 w-full space-y-2.5 text-left">
              <div>
                <label className="text-[10.5px] uppercase tracking-wider text-[#b69f78]">
                  Imperial Title
                </label>
                <input
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-[#120d0b] border border-[#d4a44c]/40 px-3 py-1.5 text-[13px] text-white focus:outline-none focus:border-[#f4cc72]"
                />
              </div>
              <div>
                <label className="text-[10.5px] uppercase tracking-wider text-[#b69f78]">
                  Motto
                </label>
                <input
                  value={mottoDraft}
                  onChange={(e) => setMottoDraft(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-[#120d0b] border border-[#d4a44c]/40 px-3 py-1.5 text-[13px] text-white focus:outline-none focus:border-[#f4cc72]"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="btn-gold-cta flex-1 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer"
                >
                  Save Decree
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-3.5 py-1.5 rounded-full text-[12px] bg-white/5 border border-white/10 text-[#cbb99d] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="mt-5 w-full space-y-2.5 text-left text-[13px] border-t border-[#d4a44c]/20 pt-4">
            <div className="flex justify-between">
              <span className="text-[#a5947a]">Imperial House</span>
              <span className="text-[#fff4dc] font-medium">{user.clan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#a5947a]">Current Level</span>
              <span className="text-[#fff4dc] font-semibold">
                Lv. {user.level} ({user.xpCurrent.toLocaleString()}/{user.xpTarget.toLocaleString()} XP)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#a5947a]">Dynasty Standing</span>
              <span className="text-[#f4c96b] font-semibold">{user.globalRank} Global</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#a5947a]">Active Streak</span>
              <span className="text-[#fff4dc] font-medium">{user.winStreak}</span>
            </div>
            {equippedBadge && (
              <div className="flex justify-between items-center pt-1">
                <span className="text-[#a5947a]">Equipped Emblem</span>
                <span className="inline-flex items-center gap-1.5 text-[#ffe191] font-semibold">
                  <img src={equippedBadge.image} alt="" className="w-5 h-5 object-contain" />
                  {equippedBadge.name}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Pinned Crown Showcase */}
        <div className="lg:col-span-2 imperial-card rounded-2xl p-6">
          <CardCornerOrnaments />
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-serif-display text-[20px] font-bold text-gold-bright">
                Imperial Crown Showcase
              </h3>
              <p className="text-[12.5px] text-[#b4a38a]">
                Click any emblem to inspect lore or equip it beside your sovereign name
              </p>
            </div>
            <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#e6ba60]/15 border border-[#e6ba60]/40 text-[#f3ca72]">
              {user.totalBadges} Total Collected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {showcaseBadges.map((b) => (
              <button
                key={b.id}
                onClick={() => onSelectBadge(b)}
                className="rounded-xl bg-[#130e0c]/90 hover:bg-[#1e1511] border border-[#d4a44c]/25 hover:border-[#f0c56c]/60 p-4 flex flex-col items-center text-center transition-all cursor-pointer"
              >
                <img src={b.image} alt={b.name} className="w-16 h-16 object-contain" />
                <div className="mt-2 text-[13px] font-semibold text-[#fff3dc]">{b.name}</div>
                <div className="text-[11px] text-[#b4a38a]">{b.rarity}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function RankingsView({ onBackHome }) {
  return (
    <div className="space-y-5">
      <div>
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d5be97] hover:text-[#ffe7a3] mb-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>
        <h2 className="font-serif-display text-[26px] font-bold text-gold-bright">
          Imperial Court Rankings
        </h2>
        <p className="text-[13px] text-[#b4a38a]">
          Season V Dynasty Leaderboard — updated live across all provinces
        </p>
      </div>

      <div className="imperial-card rounded-2xl overflow-hidden">
        <CardCornerOrnaments />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#d4a44c]/20 text-[11.5px] uppercase tracking-wider text-[#b69f78]">
                <th className="py-3.5 px-5">Rank</th>
                <th className="py-3.5 px-5">Sovereign</th>
                <th className="py-3.5 px-5">Generation</th>
                <th className="py-3.5 px-5">Level</th>
                <th className="py-3.5 px-5">Badges</th>
                <th className="py-3.5 px-5 text-right">Empire Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[13.5px]">
              {LEADERBOARD.map((row) => (
                <tr
                  key={row.rank}
                  className={
                    row.isCurrentUser
                      ? 'bg-[#d4a44c]/[0.12]'
                      : 'hover:bg-white/[0.03] transition-colors'
                  }
                >
                  <td className="py-3.5 px-5 font-bold">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-[12.5px] ${
                        row.rank === 1
                          ? 'bg-gradient-to-b from-[#fff0b4] to-[#c78b2a] text-[#1a1107]'
                          : row.rank === 2
                          ? 'bg-stone-300/20 text-stone-200 border border-stone-400/40'
                          : row.rank === 3
                          ? 'bg-amber-900/40 text-amber-300 border border-amber-500/40'
                          : 'text-[#b5a389]'
                      }`}
                    >
                      {row.rank}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      {row.avatar ? (
                        <img
                          src={row.avatar}
                          alt={row.name}
                          className="w-9 h-9 rounded-full object-cover ring-1 ring-[#e8bc60]"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-[#241a15] border border-[#d4a44c]/30 flex items-center justify-center text-[13px] font-bold text-[#e6ba60]">
                          {row.name[0]}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-[#fff5e2] flex items-center gap-1.5">
                          {row.name}
                          {row.isCurrentUser && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#e6ba60]/20 text-[#f6d07d]">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-[11.5px] text-[#a5947a]">{row.title}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-[#d7c6ab]">{row.generation}</td>
                  <td className="py-3.5 px-5 font-semibold text-[#fff2d9]">Lv. {row.level}</td>
                  <td className="py-3.5 px-5 text-[#e6ba60] font-semibold">{row.badges}</td>
                  <td className="py-3.5 px-5 text-right font-bold text-[#fff6e5]">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AchievementsView({
  onSelectBadge,
  onBackHome,
  claimedQuests = [],
  onClaimQuest,
}) {
  const milestones = [
    { id: 'q1', title: 'Daily Imperial Check-In', desc: 'Honor the Golden Dragon Court today to gain instant XP', progress: 100, xp: 450, badge: ALL_BADGES.find((b) => b.id === 'act-daily-player') },
    { id: 'q2', title: 'Dynasty Completionist', desc: 'Collect at least 1 Mythic badge in 3 categories', progress: 100, xp: 1500, badge: ALL_BADGES.find((b) => b.id === 'gen-5') },
    { id: 'q3', title: 'Path to Timeless Hero', desc: 'Reach 15,000 Empire Points & 150 Total Badges', progress: 82, xp: 1750, badge: ALL_BADGES.find((b) => b.id === 'rare-timeless-hero') },
    { id: 'q4', title: 'Lantern Festival Champion', desc: 'Defend your annual Festival title across all six houses', progress: 100, xp: 750, badge: ALL_BADGES.find((b) => b.id === 'spc-festival-champion') },
  ];

  return (
    <div className="space-y-5">
      <div>
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d5be97] hover:text-[#ffe7a3] mb-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>
        <h2 className="font-serif-display text-[26px] font-bold text-gold-bright">
          Imperial Achievements & Quests
        </h2>
        <p className="text-[13px] text-[#b4a38a]">
          Claim completed imperial decrees to advance your Empire Journey XP live
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {milestones.map((m) => {
          const isClaimed = claimedQuests.includes(m.id);
          const canClaim = m.progress >= 100 && !isClaimed;
          return (
            <div
              key={m.id}
              className="imperial-card rounded-2xl p-5 flex items-center gap-4"
            >
              <CardCornerOrnaments />
              {m.badge && (
                <button
                  onClick={() => onSelectBadge(m.badge)}
                  className="shrink-0 cursor-pointer hover:scale-105 transition-transform"
                >
                  <img
                    src={m.badge.image}
                    alt={m.badge.name}
                    className="w-16 h-16 object-contain"
                  />
                </button>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[15px] text-[#fff4de] truncate">
                    {m.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#f0c569] shrink-0">
                    +{m.xp.toLocaleString()} XP
                  </span>
                </div>
                <p className="text-[12px] text-[#b4a38a] mt-0.5">{m.desc}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <div className="flex-1 h-2 rounded-full bg-[#241b16] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f1c462] to-[#fff0b3]"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#e6d5bc] tabular-nums">
                    {m.progress}%
                  </span>
                </div>
                <div className="mt-3">
                  {canClaim ? (
                    <button
                      onClick={() => onClaimQuest?.(m)}
                      className="btn-gold-cta px-4 py-1.5 rounded-full text-[11.5px] font-semibold cursor-pointer"
                    >
                      Claim +{m.xp.toLocaleString()} XP
                    </button>
                  ) : isClaimed ? (
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Reward Claimed
                    </span>
                  ) : (
                    <span className="text-[11.5px] text-[#9b8c76]">In Progress</span>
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

export function CommunityView({ onBackHome }) {
  const [liked, setLiked] = useState({});
  const posts = [
    {
      id: 'p1',
      author: 'Mei-Ling',
      role: 'Grand Empress Consort',
      time: '18m ago',
      body: 'Congratulations to Emperor Tian on unlocking the Mythic Ultimate Emperor regalia! The Golden Dragon Court celebrates tonight.',
      likes: 84,
      comments: 19,
      badge: '/assets/badges/rare-ultimate-emperor.png',
    },
    {
      id: 'p2',
      author: 'Shen Wu',
      role: 'Supreme Duke of Jade',
      time: '2h ago',
      body: 'Our 4th Generation House has completed the Lunar Lantern Festival trial. Seeking allies for the upcoming Celestial Achiever summit!',
      likes: 52,
      comments: 11,
      badge: '/assets/badges/spc-festival-champion.png',
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d5be97] hover:text-[#ffe7a3] mb-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>
        <h2 className="font-serif-display text-[26px] font-bold text-gold-bright">
          Imperial Community Hall
        </h2>
        <p className="text-[13px] text-[#b4a38a]">
          Guild proclamations, honors, and diplomatic alliances
        </p>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="imperial-card rounded-2xl p-5">
            <CardCornerOrnaments />
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#fff4de]">{post.author}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#e6ba60]/15 text-[#f0c569]">
                    {post.role}
                  </span>
                </div>
                <span className="text-[11px] text-[#8d7d67]">{post.time}</span>
              </div>
              <img src={post.badge} alt="" className="w-11 h-11 object-contain" />
            </div>
            <p className="mt-3 text-[13.5px] text-[#dfd1bc] leading-relaxed">{post.body}</p>
            <div className="mt-4 flex items-center gap-5 text-[12.5px] text-[#b4a38a]">
              <button
                onClick={() => setLiked((p) => ({ ...p, [post.id]: !p[post.id] }))}
                className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  liked[post.id] ? 'text-rose-400' : 'hover:text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked[post.id] ? 'fill-rose-400' : ''}`} />
                {post.likes + (liked[post.id] ? 1 : 0)}
              </button>
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4" />
                {post.comments} Replies
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SettingsView({ prefs, onTogglePref, onBackHome }) {
  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-[#d5be97] hover:text-[#ffe7a3] mb-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>
        <h2 className="font-serif-display text-[26px] font-bold text-gold-bright">
          Imperial Settings
        </h2>
        <p className="text-[13px] text-[#b4a38a]">
          Customize your sovereign showcase and live visual effects
        </p>
      </div>

      <div className="imperial-card rounded-2xl p-6 space-y-5">
        <CardCornerOrnaments />
        {[
          { key: 'embers', icon: Flame, title: 'Ambient Golden Embers', desc: 'Floating imperial golden sparks drifting softly across the realm.' },
          { key: 'badgeGlow', icon: Sparkles, title: 'Mythic Aura Animations', desc: 'Display radiant golden and crimson ember glows on pinnacle badges.' },
          { key: 'publicProfile', icon: Eye, title: 'Public Sovereign Profile', desc: 'Allow citizens across the Empire to inspect your badge treasury.' },
          { key: 'decreesNotif', icon: Bell, title: 'Imperial Decree Alerts', desc: 'Receive instant alerts for rank ascensions and guild honors.' },
        ].map(({ key, icon: Icon, title, desc }) => (
          <div key={key} className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Icon className="w-5 h-5 text-[#e8bc60] mt-0.5 shrink-0" />
              <div>
                <div className="text-[14px] font-semibold text-[#fff4de]">{title}</div>
                <div className="text-[12px] text-[#a5947a]">{desc}</div>
              </div>
            </div>
            <button
              onClick={() => onTogglePref(key)}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                prefs[key] ? 'bg-[#dba442]' : 'bg-[#2c231e]'
              }`}
              aria-pressed={prefs[key]}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-[#fff8e8] shadow transition-transform ${
                  prefs[key] ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
