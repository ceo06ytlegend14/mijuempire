import React from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { CardCornerOrnaments } from './ImperialIcons';

export default function PromoCard({ onExploreMore }) {
  return (
    <section className="imperial-card relative rounded-[14px] overflow-hidden min-h-[214px] flex flex-col justify-between p-5 sm:p-6 group">
      <CardCornerOrnaments />

      <img
        src="/assets/promo-dragon.jpg"
        alt="Golden Imperial Dragon"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,10,8,0.42) 0%, rgba(16,10,8,0.16) 44%, rgba(12,8,6,0.92) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center pt-1">
        <h3 className="font-calligraphy text-[26px] sm:text-[29px] leading-tight text-gold-bright drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
          Your Badge, Your Glory
        </h3>
        <p className="mt-1 text-[13px] sm:text-[13.5px] text-[#f0dec0] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
          Unlock achievements to build your legacy!
        </p>
      </div>

      <div className="relative z-10 flex justify-center pt-5">
        <button
          onClick={onExploreMore}
          className="btn-gold-cta inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-[13.5px] font-bold tracking-[0.02em] cursor-pointer"
        >
          <span>Explore More</span>
          <ArrowRight size={16} weight="bold" />
        </button>
      </div>
    </section>
  );
}
