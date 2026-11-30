import React, { useEffect } from 'react';
import {
  X,
  Check,
  Sparkle,
  CalendarBlank,
  ShieldCheck,
  Medal,
  ArrowSquareOut,
} from './PhosphorIcons';
import { RARITY_STYLES } from '../data/badgesData';
import BadgeArtwork from './BadgeArtwork';

export default function BadgeModal({
  badge,
  isEquipped,
  onEquip,
  onOpenShowcase,
  onClose,
  badgeArtMode = 'raster',
}) {
  useEffect(() => {
    if (!badge) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [badge, onClose]);

  if (!badge) return null;

  const rarityStyle = RARITY_STYLES[badge.rarity] || RARITY_STYLES.Rare;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/78 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="imperial-card relative w-full max-w-[460px] rounded-2xl overflow-hidden border border-[#d4a44c]/45 shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close badge details"
          className="absolute top-3.5 right-3.5 z-20 p-1.5 rounded-lg text-[#bfa98a] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={18} weight="bold" />
        </button>

        {/* Artwork Stage */}
        <div
          className="relative flex flex-col items-center pt-7 pb-5 px-6 text-center"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(212,164,76,0.22) 0%, rgba(28,20,16,0.92) 68%, rgba(16,12,10,1) 100%)',
          }}
        >
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${rarityStyle.pill}`}
          >
            <Sparkle size={13} weight="fill" />
            {badge.rarity}
          </span>

          <div className="relative mt-4 w-36 h-36 flex items-center justify-center overflow-visible">
            <div
              className="absolute inset-2 rounded-full blur-2xl opacity-75"
              style={{ background: rarityStyle.glow }}
            />
            <div className="relative z-10 w-full h-full">
              <BadgeArtwork badge={badge} mode={badgeArtMode} />
            </div>
          </div>

          <h3 className="mt-3 font-serif-display text-[24px] font-bold text-[#fff4de] leading-tight">
            {badge.name}
          </h3>
          <p className="mt-1 text-[12.5px] text-[#c7b08e]">
            {badge.categoryTitle}
          </p>
        </div>

        {/* Details & Actions */}
        <div className="px-6 py-5 bg-[#120e0d] border-t border-[#d4a44c]/18">
          <p className="text-[13.5px] leading-relaxed text-[#d9cbb5] text-center">
            {badge.description}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-[#1b1512] border border-[#d4a44c]/15 p-2.5 text-center">
              <div className="flex justify-center text-[#ebb95c]">
                <Medal size={17} weight="duotone" />
              </div>
              <div className="mt-1 text-[13px] font-bold text-[#fff3dc]">
                +{badge.xp ?? 250}
              </div>
              <div className="text-[10px] text-[#9b8a72]">Empire XP</div>
            </div>

            <div className="rounded-xl bg-[#1b1512] border border-[#d4a44c]/15 p-2.5 text-center">
              <div className="flex justify-center text-[#ebb95c]">
                <CalendarBlank size={17} weight="duotone" />
              </div>
              <div className="mt-1 text-[12px] font-bold text-[#fff3dc] truncate">
                {badge.earnedDate}
              </div>
              <div className="text-[10px] text-[#9b8a72]">Unlocked</div>
            </div>

            <div className="rounded-xl bg-[#1b1512] border border-[#d4a44c]/15 p-2.5 text-center">
              <div className="flex justify-center text-[#5eead4]">
                <ShieldCheck size={17} weight="duotone" />
              </div>
              <div className="mt-1 text-[12px] font-bold text-[#fff3dc]">
                Owned
              </div>
              <div className="text-[10px] text-[#9b8a72]">Verified</div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2.5">
            <button
              onClick={() => onEquip(badge)}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                isEquipped
                  ? 'bg-[#2a2118] border border-[#d4a44c]/45 text-[#f4cf77]'
                  : 'btn-gold-cta'
              }`}
            >
              <Check size={16} weight="bold" />
              <span>{isEquipped ? 'Equipped' : 'Equip'}</span>
            </button>
            {onOpenShowcase && (
              <button
                onClick={() => {
                  onClose();
                  onOpenShowcase(badge);
                }}
                className="inline-flex items-center gap-1.5 py-2.5 px-3.5 rounded-xl text-[12.5px] font-semibold text-[#f3ce77] bg-[#211813] border border-[#d4a44c]/35 hover:border-[#f0c56b] cursor-pointer"
              >
                <ArrowSquareOut size={15} weight="bold" />
                <span>Showcase</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
