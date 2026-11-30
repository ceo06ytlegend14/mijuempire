import React, { useState } from 'react';
import {
  X,
  Flame,
  Sparkle,
  Gift,
  Star,
  Check,
  LockSimple,
  Crown,
} from './PhosphorIcons';
import { DRAGON_SKINS } from './ImperialDragonOverlay';
import { ALL_BADGES } from '../data/badgesData';
import BadgeArtwork from './BadgeArtwork';

const WISH_COST = 500;
const SKIN_UNLOCK_COST = 1200;

/**
 * Imperial Dragon Wish Shrine & Elemental Dragon Forms Modal.
 * - Summon Daily Blessings or spend Empire Points for cinematic Dragon Wishes
 *   that advance/unlock locked badges, award Empire Points/XP, or grant rare Dragon Skins.
 * - Live-switch your flying 3D Dragon between Imperial Gold, Celestial Jade,
 *   Crimson Phoenix, and Starlight Amethyst!
 */
export default function DragonShrineModal({
  onClose,
  profile,
  activeSkin = 'gold',
  unlockedSkins = ['gold', 'jade'],
  onSelectSkin,
  onUnlockSkin,
  freeDailyAvailable = true,
  freeWishTokens = 0,
  onPerformWish,
  onReleaseLanterns,
  badgeProgress = {},
  badgeArtMode = 'raster',
}) {
  const [tab, setTab] = useState('wish'); // 'wish' | 'skins'
  const [drawing, setDrawing] = useState(false);
  const [lastReward, setLastReward] = useState(null);

  const empirePoints = profile?.empirePointsRaw ?? 12540;
  const lockedBadges = ALL_BADGES.filter((b) => (badgeProgress[b.id] ?? 100) < 100);

  const handleWish = (isFree) => {
    if (drawing) return;
    if (!isFree && empirePoints < WISH_COST) return;

    setDrawing(true);
    setLastReward(null);

    // 950ms dramatic Dragon Shrine charge-up while live Dragon swoops over the modal!
    setTimeout(() => {
      const reward = onPerformWish?.(isFree);
      setLastReward(reward || null);
      setDrawing(false);
    }, 950);
  };

  return (
    <div
      data-dragon-control="true"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="imperial-library-card relative w-full max-w-[680px] rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.92)] ring-1 ring-[#e6ba60]/35"
      >
        {/* Top Glowing Header */}
        <div className="relative px-6 pt-5 pb-4 bg-gradient-to-r from-[#21130d] via-[#2b170e] to-[#1a100c] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#ffd86b] via-[#d98422] to-[#8c1812] flex items-center justify-center shadow-[0_0_24px_rgba(245,180,62,0.5)]">
              <Flame size={24} weight="fill" className="text-[#fff8e0]" />
            </div>
            <div>
              <h2 className="font-serif-display text-[22px] font-bold text-[#fff4de] leading-tight">
                Imperial Dragon Shrine
              </h2>
              <p className="text-[12px] text-[#cbb38e]">
                Draw Relic Wishes, switch live Dragon Elemental Forms &amp; release Sky Lanterns
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#ebd5ad] hover:text-white cursor-pointer"
            aria-label="Close Shrine"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Navigation Tabs + Live Empire Points Balance */}
        <div className="px-6 py-3 bg-[#120c0a] flex items-center justify-between flex-wrap gap-2.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTab('wish')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold transition-all cursor-pointer ${
                tab === 'wish'
                  ? 'btn-gold-cta'
                  : 'bg-[#1c1410] text-[#cbb695] hover:text-white'
              }`}
            >
              <Gift size={15} weight="fill" /> Relic Wish Shrine
            </button>
            <button
              onClick={() => setTab('skins')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold transition-all cursor-pointer ${
                tab === 'skins'
                  ? 'btn-gold-cta'
                  : 'bg-[#1c1410] text-[#cbb695] hover:text-white'
              }`}
            >
              <Crown size={15} weight="fill" /> Dragon Forms ({unlockedSkins.length}/4)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onReleaseLanterns?.();
                onClose?.();
              }}
              className="px-3 py-1.5 rounded-lg text-[11.5px] font-bold bg-[#8c1812]/80 hover:bg-[#b5221a] text-[#fff2d6] cursor-pointer"
            >
              🏮 Release Sky Lanterns
            </button>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1d1511] text-[12.5px] font-bold text-[#ffd86b]">
              <Star size={15} weight="fill" />
              <span>{empirePoints.toLocaleString()} Pts</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 bg-[#0e0a08]">
          {tab === 'wish' ? (
            <div className="space-y-5">
              {/* Central Altar Reveal Stage */}
              <div className="relative rounded-2xl p-6 min-h-[225px] flex flex-col items-center justify-center text-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(240,174,64,0.18)_0%,rgba(130,24,18,0.12)_48%,rgba(14,10,8,0.95)_85%)]">
                {drawing ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-24 h-24 rounded-full bg-[radial-gradient(circle,#fff6cf_0%,#f3b63d_45%,rgba(220,54,24,0)_74%)] animate-ping" />
                    <p className="font-serif-display text-[20px] font-bold text-[#ffe6a3] tracking-wide">
                      Summoning the Imperial Dragon Seal...
                    </p>
                    <p className="text-[12px] text-[#cbb48f]">
                      Channeling dynasty fortune from the Nine Heavens
                    </p>
                  </div>
                ) : lastReward ? (
                  <div className="flex flex-col items-center">
                    <span className="px-3 py-0.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-widest bg-[#ffd86b]/20 text-[#ffe08a] mb-2">
                      {lastReward.rarityLabel || 'Imperial Blessing'}
                    </span>

                    {lastReward.badge ? (
                      <div className="w-24 h-24 my-1">
                        <BadgeArtwork badge={lastReward.badge} mode={badgeArtMode} />
                      </div>
                    ) : lastReward.skinSwatch ? (
                      <div
                        className="w-20 h-20 my-2 rounded-full ring-2 ring-[#fff1ba] shadow-[0_0_32px_rgba(255,206,86,0.65)]"
                        style={{ background: lastReward.skinSwatch }}
                      />
                    ) : (
                      <div className="w-16 h-16 my-2 rounded-full bg-gradient-to-br from-[#fff0b3] via-[#f2b53b] to-[#a65412] flex items-center justify-center shadow-[0_0_30px_rgba(255,204,80,0.6)]">
                        <Sparkle size={32} weight="fill" className="text-[#1a0d05]" />
                      </div>
                    )}

                    <h3 className="font-serif-display text-[22px] font-bold text-[#fff6df] mt-1">
                      {lastReward.title}
                    </h3>
                    <p className="text-[13px] text-[#d9c39f] mt-1 max-w-md">
                      {lastReward.detail}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-b from-[#332014] to-[#170e09] ring-1 ring-[#f2c45e]/45 flex items-center justify-center shadow-[0_0_36px_rgba(242,188,76,0.28)] mb-3">
                      <Sparkle size={36} weight="duotone" className="text-[#ffd86b]" />
                    </div>
                    <h3 className="font-serif-display text-[21px] font-bold text-[#fff4dc]">
                      Awaken the Dragon Fortune Seal
                    </h3>
                    <p className="text-[12.5px] text-[#bfa989] mt-1 max-w-md">
                      Every wish calls the live Dragon to bestow locked Badge Trial boosts
                      ({lockedBadges.length} seals still in progress), rare Dragon Forms, or
                      massive Empire Point jackpots!
                    </p>
                  </div>
                )}
              </div>

              {/* Wish Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  disabled={drawing || (!freeDailyAvailable && freeWishTokens <= 0)}
                  onClick={() => handleWish(true)}
                  className={`py-3.5 px-4 rounded-xl font-bold text-[13.5px] flex items-center justify-center gap-2 transition-all ${
                    (freeDailyAvailable || freeWishTokens > 0) && !drawing
                      ? 'btn-gold-cta cursor-pointer'
                      : 'bg-[#1c1511] text-[#7c6d59] cursor-not-allowed'
                  }`}
                >
                  <Gift size={18} weight="fill" />
                  <span>
                    {freeDailyAvailable
                      ? 'Free Daily Imperial Blessing'
                      : freeWishTokens > 0
                      ? `Use Free Wish Token (${freeWishTokens} Left)`
                      : 'Daily Blessing Claimed'}
                  </span>
                </button>

                <button
                  disabled={drawing || empirePoints < WISH_COST}
                  onClick={() => handleWish(false)}
                  className={`py-3.5 px-4 rounded-xl font-bold text-[13.5px] flex items-center justify-center gap-2 transition-all ${
                    empirePoints >= WISH_COST && !drawing
                      ? 'bg-gradient-to-b from-[#c7201a] via-[#981412] to-[#690b0a] text-[#fff6df] hover:brightness-115 shadow-[0_6px_22px_rgba(185,28,28,0.45)] cursor-pointer'
                      : 'bg-[#1c1511] text-[#7c6d59] cursor-not-allowed'
                  }`}
                >
                  <Flame size={18} weight="fill" className="text-[#ffd86b]" />
                  <span>Dragon Wish ({WISH_COST} Pts)</span>
                </button>
              </div>
            </div>
          ) : (
            /* TAB 2: 4 LIVE ELEMENTAL DRAGON SKINS */
            <div className="space-y-3.5">
              <p className="text-[12.5px] text-[#bfa989]">
                Transform the living 3D Chinese Dragon flying across your entire website instantly:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.values(DRAGON_SKINS).map((skin) => {
                  const isUnlocked = unlockedSkins.includes(skin.id);
                  const isEquipped = activeSkin === skin.id;

                  return (
                    <div
                      key={skin.id}
                      className={`rounded-xl p-4 flex items-center gap-3.5 transition-all ${
                        isEquipped
                          ? 'bg-[#221710] ring-1 ring-[#ffd86b]/70 shadow-[0_0_24px_rgba(255,216,107,0.18)]'
                          : 'bg-[#17100c] hover:bg-[#1e1510]'
                      }`}
                    >
                      <div
                        className="w-14 h-14 rounded-full shrink-0 shadow-[0_0_20px_rgba(0,0,0,0.6)] ring-2 ring-white/25"
                        style={{ background: skin.swatch }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif-display text-[16px] font-bold text-[#fff4dd] truncate">
                          {skin.name}
                        </h4>
                        <p className="text-[11px] text-[#b49d7e] leading-snug">
                          {skin.subtitle}
                        </p>

                        <div className="mt-2.5">
                          {isEquipped ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5eead4]">
                              <Check size={13} weight="bold" /> Active Over UI
                            </span>
                          ) : isUnlocked ? (
                            <button
                              onClick={() => onSelectSkin?.(skin.id)}
                              className="btn-gold-cta px-3 py-1 rounded-md text-[11px] font-extrabold cursor-pointer"
                            >
                              Transform Dragon
                            </button>
                          ) : (
                            <button
                              disabled={empirePoints < SKIN_UNLOCK_COST}
                              onClick={() => onUnlockSkin?.(skin.id, SKIN_UNLOCK_COST)}
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-bold ${
                                empirePoints >= SKIN_UNLOCK_COST
                                  ? 'bg-[#8c1812] hover:bg-[#b5221a] text-[#fff2d2] cursor-pointer'
                                  : 'bg-[#251c17] text-[#7d6d5a] cursor-not-allowed'
                              }`}
                            >
                              <LockSimple size={12} weight="bold" /> Unlock ({SKIN_UNLOCK_COST} Pts)
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
