import React from 'react';
import { ArrowRight, Flame, Sparkle } from './PhosphorIcons';

export default function PromoCard({
  onExploreMore,
  onOpenShrine,
  onReleaseLanterns,
  freeDailyAvailable = false,
}) {
  return (
    <section className="imperial-card relative rounded-[16px] overflow-hidden min-h-[210px] flex flex-col justify-between p-5 sm:p-6 group">
      <img
        src="/assets/promo-dragon.jpg"
        alt="Golden Imperial Dragon"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,10,8,0.42) 0%, rgba(16,10,8,0.18) 44%, rgba(12,8,6,0.92) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center pt-1">
        <h3 className="font-calligraphy text-[26px] sm:text-[29px] leading-tight text-gold-bright drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
          Imperial Dragon Shrine
        </h3>
        <p className="mt-1 text-[13px] sm:text-[13.5px] text-[#f0dec0] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
          Draw Relic Wishes, switch Dragon Elemental Forms &amp; release Sky Lanterns!
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-5">
        {onOpenShrine && (
          <button
            data-dragon-control="true"
            onClick={onOpenShrine}
            className="btn-gold-cta relative inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-[13px] font-bold tracking-[0.02em] cursor-pointer"
          >
            <Flame size={15} weight="fill" />
            <span>Dragon Shrine</span>
            {freeDailyAvailable && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-[#991b1b] text-[#fff4d4]">
                FREE
              </span>
            )}
          </button>
        )}

        {onReleaseLanterns && (
          <button
            data-dragon-control="true"
            onClick={onReleaseLanterns}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[12.5px] font-bold bg-[#1a110d]/85 hover:bg-[#2c1a12] text-[#ffe5a3] ring-1 ring-[#f0c56b]/35 transition-colors cursor-pointer"
          >
            <Sparkle size={14} weight="fill" className="text-[#ff9c38]" />
            <span>Sky Lanterns</span>
          </button>
        )}

        <button
          onClick={onExploreMore}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[12.5px] font-bold bg-black/50 hover:bg-black/70 text-[#f3e1be] transition-colors cursor-pointer"
        >
          <span>Library</span>
          <ArrowRight size={14} weight="bold" />
        </button>
      </div>
    </section>
  );
}
