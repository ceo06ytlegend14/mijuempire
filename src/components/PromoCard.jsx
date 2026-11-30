import React from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { CardCornerOrnaments } from './ImperialIcons';

export default function PromoCard({ onExploreAll }) {
  return (
    <div className="imperial-card h-full rounded-2xl relative overflow-hidden flex flex-col justify-end min-h-[192px] p-5 text-center group">
      {/* Golden Dragon & Crimson Silk Artwork */}
      <img
        src="/assets/promo-dragon.jpg"
        alt="Golden Dragon Imperial Glory"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-right-top transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient scrim to make typography pop crisply */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,10,9,0.20) 0%, rgba(18,11,10,0.68) 54%, rgba(16,10,9,0.92) 100%)',
        }}
      />

      <CardCornerOrnaments />

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center mt-auto pt-10">
        <h3 className="font-serif-display text-[21px] sm:text-[23px] font-semibold text-[#fff5e2] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          Your Badge, Your Glory
        </h3>
        <p className="mt-1 text-[11.5px] font-medium text-[#d8c19a] tracking-wide drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)]">
          Collect • Achieve • Become Legendary
        </p>

        <button
          onClick={onExploreAll}
          className="btn-gold-cta mt-3.5 inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12.5px] font-semibold tracking-wide cursor-pointer"
        >
          <span>Explore All Badges</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
