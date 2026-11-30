import React, { useState, useEffect } from 'react';
import {
  Flame,
  Gift,
  Sparkle,
  Check,
  CalendarBlank,
  ArrowClockwise,
} from './PhosphorIcons';

function getTimeUntilMidnight() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  const diff = Math.max(0, next.getTime() - now.getTime());
  const hrs = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${hrs}h ${String(mins).padStart(2, '0')}m`;
}

/**
 * Sleek borderless Daily Engagement Ribbon on Page 1.
 * Shows your live Login Streak, countdown to midnight reset, 3 auto-tracking
 * Daily Imperial Decrees with 1-click rewards, and direct launch to the
 * 7-Day Check-In & Wheel of Destiny!
 */
export default function DailyDecreesStrip({
  streakDays = 1,
  checkedInToday = false,
  freeSpins = 1,
  dailyDecrees = [],
  claimedDecreeIds = [],
  onClaimDecree,
  onOpenCheckIn,
  onOpenWheel,
}) {
  const [resetLabel, setResetLabel] = useState(getTimeUntilMidnight);

  useEffect(() => {
    const id = setInterval(() => setResetLabel(getTimeUntilMidnight()), 60000);
    return () => clearInterval(id);
  }, []);

  const doneCount = dailyDecrees.filter((d) => claimedDecreeIds.includes(d.id)).length;

  return (
    <section className="imperial-card rounded-[16px] p-4 sm:px-5 sm:py-4 mb-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        {/* Left: Streak & Daily Reset Info */}
        <div className="flex items-center justify-between lg:justify-start gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ffd86b] via-[#d98422] to-[#991b1b] flex items-center justify-center shrink-0">
              <Flame size={19} weight="fill" className="text-[#fff8e0]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-display text-[16px] font-bold text-[#fff4de] leading-tight">
                  Daily Imperial Decrees
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#b91c1c]/85 text-[#ffe6a3]">
                  Day {streakDays} Streak
                </span>
              </div>
              <p className="text-[11px] text-[#a99476]">
                {doneCount}/{dailyDecrees.length} completed today • Resets in {resetLabel}
              </p>
            </div>
          </div>

          {/* Mobile/Tablet Quick Open Buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              data-dragon-control="true"
              onClick={onOpenCheckIn}
              className="btn-gold-cta inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold cursor-pointer"
            >
              <CalendarBlank size={14} weight="fill" />
              {checkedInToday ? '7-Day' : 'Check-In'}
            </button>
            <button
              data-dragon-control="true"
              onClick={onOpenWheel}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-bold bg-[#8c1812] text-[#fff4d6] cursor-pointer"
            >
              <ArrowClockwise size={14} weight="bold" />
              Spin{freeSpins > 0 ? ` (${freeSpins})` : ''}
            </button>
          </div>
        </div>

        {/* Middle: 3 Bite-Sized Auto-Tracking Daily Quests */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {dailyDecrees.map((q) => {
            const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
            const isComplete = q.progress >= q.target;
            const isClaimed = claimedDecreeIds.includes(q.id);

            return (
              <div
                key={q.id}
                className="rounded-xl px-3 py-2 bg-[#16100d] flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[11.5px] font-semibold text-[#f3e3c6] truncate">
                    {q.title}
                  </span>
                  <span className="text-[10.5px] font-bold text-[#ffd86b] shrink-0">
                    {q.rewardLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[#291f19] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#b87b24] via-[#f4c65c] to-[#fff1b8] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {isClaimed ? (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#5eead4] shrink-0">
                      <Check size={11} weight="bold" /> Done
                    </span>
                  ) : isComplete ? (
                    <button
                      onClick={() => onClaimDecree?.(q)}
                      className="btn-gold-cta px-2 py-0.5 rounded text-[10px] font-extrabold cursor-pointer shrink-0"
                    >
                      Claim
                    </button>
                  ) : (
                    <span className="text-[10px] text-[#a48f73] tabular-nums shrink-0">
                      {q.progress}/{q.target}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right (Desktop): Quick Check-In & Spin Wheel Buttons */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            data-dragon-control="true"
            onClick={onOpenCheckIn}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-extrabold transition-all cursor-pointer ${
              !checkedInToday
                ? 'btn-gold-cta'
                : 'bg-[#1c1410] hover:bg-[#271b15] text-[#f0d9ad]'
            }`}
          >
            <Gift size={15} weight="fill" />
            <span>{checkedInToday ? 'Check-In' : 'Claim Day'}</span>
            {!checkedInToday && (
              <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
            )}
          </button>

          <button
            data-dragon-control="true"
            onClick={onOpenWheel}
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-bold bg-gradient-to-b from-[#b91c1c] via-[#921313] to-[#630a0a] text-[#fff6df] hover:brightness-115 cursor-pointer"
          >
            <Sparkle size={15} weight="fill" className="text-[#ffd86b]" />
            <span>Wheel</span>
            {freeSpins > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[9.5px] font-extrabold bg-[#ffd86b] text-[#1a0d05]">
                {freeSpins}
              </span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
