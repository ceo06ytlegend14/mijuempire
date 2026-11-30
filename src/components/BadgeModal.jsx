import React, { useEffect } from 'react';
import {
  X,
  Sparkle as Sparkles,
  CheckCircle as CheckCircle2,
  LockSimple as Lock,
  Medal as Award,
  CalendarBlank as Calendar,
  ShieldCheck,
} from '@phosphor-icons/react';
import { RARITY_STYLES } from '../data/badgesData';
import { CardCornerOrnaments } from './ImperialIcons';
import { BadgeEmblem } from './ImperialBadgeArt';

export default function BadgeModal({ badge, onClose, isEquipped, onToggleEquip }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!badge) return null;

  const rarityStyle = RARITY_STYLES[badge.rarity] || RARITY_STYLES.Common;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
    >
      <div
        className="imperial-card relative w-full max-w-md rounded-2xl p-6 text-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <CardCornerOrnaments />

        {/* Ambient rarity aura */}
        <div
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-2xl opacity-50"
          style={{
            background: `radial-gradient(circle, ${rarityStyle.glow} 0%, transparent 70%)`,
          }}
        />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[#d6c7b2] hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Category + Rarity Pills */}
        <div className="relative z-10 flex items-center justify-center gap-2 mb-3">
          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#cbb99d]">
            {badge.categoryTitle}
          </span>
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${rarityStyle.pill}`}
          >
            {badge.rarity}
          </span>
        </div>

        {/* Enlarged Badge Emblem */}
        <div className="relative z-10 mx-auto my-3 w-32 h-32 flex items-center justify-center">
          <div
            className="pointer-events-none absolute inset-0 rounded-full opacity-75 animate-pulse-glow"
            style={{
              background: `radial-gradient(circle, ${rarityStyle.glow} 0%, transparent 72%)`,
            }}
          />
          <BadgeEmblem
            badge={badge}
            className="relative z-10 w-28 h-28 drop-shadow-[0_10px_22px_rgba(0,0,0,0.85)]"
          />
        </div>

        <h3
          id="badge-modal-title"
          className="relative z-10 font-serif-display text-[24px] font-bold text-gold-bright"
        >
          {badge.name}
        </h3>

        <p className="relative z-10 mt-2 text-[13.5px] leading-relaxed text-[#d9cbb6]">
          {badge.description}
        </p>

        {/* Info Grid */}
        <div className="relative z-10 mt-5 grid grid-cols-2 gap-2.5 text-left">
          <div className="rounded-xl bg-[#120d0b]/90 border border-[#d4a44c]/20 p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-[#a5947a]">
              <Sparkles className="w-3.5 h-3.5 text-[#efc364]" />
              XP Reward
            </div>
            <div className="mt-0.5 text-[15px] font-bold text-[#fff4dd]">
              +{badge.xp.toLocaleString()} XP
            </div>
          </div>

          <div className="rounded-xl bg-[#120d0b]/90 border border-[#d4a44c]/20 p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-[#a5947a]">
              {badge.earned ? (
                <Calendar className="w-3.5 h-3.5 text-[#efc364]" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-[#c78650]" />
              )}
              Status
            </div>
            <div className="mt-0.5 text-[13.5px] font-semibold text-[#fff4dd]">
              {badge.earned ? (
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {badge.earnedDate}
                </span>
              ) : (
                <span className="text-amber-300">{badge.progress}% Progress</span>
              )}
            </div>
          </div>
        </div>

        {/* Requirement Box */}
        <div className="relative z-10 mt-3 rounded-xl bg-[#120d0b]/85 border border-white/[0.08] p-3 text-left">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#b79d74]">
            <Award className="w-3.5 h-3.5 text-[#e6ba60]" /> Imperial Requirement
          </div>
          <p className="mt-1 text-[12.5px] text-[#dfd1bc]">{badge.requirement}</p>
          {!badge.earned && typeof badge.progress === 'number' && (
            <div className="mt-2.5 h-2 rounded-full bg-[#241b16] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f1c462] to-[#fff0b3]"
                style={{ width: `${badge.progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="relative z-10 mt-5 flex items-center justify-center gap-3">
          {badge.earned ? (
            <button
              onClick={() => onToggleEquip(badge)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                isEquipped
                  ? 'bg-emerald-950/90 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-900/90'
                  : 'btn-gold-cta'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {isEquipped ? 'Equipped on Profile ✓' : 'Equip on Hero Profile'}
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-[13px] font-medium text-[#f2e4ce] cursor-pointer"
            >
              Continue Imperial Journey
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
