import React, { useState, useRef } from 'react';
import {
  X,
  Crown,
  Flame,
  Gift,
  Star,
  Sparkle,
  Check,
  CalendarBlank,
  ArrowClockwise,
} from './PhosphorIcons';
import { playSealClick } from '../utils/imperialAudio';

export const SEVEN_DAY_REWARDS = [
  { day: 1, title: 'Jade Welcome', reward: '+300 Pts', sub: '+200 XP', pts: 300, xp: 200 },
  { day: 2, title: 'Lantern Sky', reward: '+450 Pts', sub: 'Lantern Rain', pts: 450, xp: 250, lanterns: true },
  { day: 3, title: 'Seal Surge', reward: 'Badge +35%', sub: '+350 XP', pts: 200, xp: 350, badgeBoost: 35 },
  { day: 4, title: 'Imperial Gold', reward: '+700 Pts', sub: '+400 XP', pts: 700, xp: 400 },
  { day: 5, title: 'Dragon Favor', reward: '+1 Free Wish', sub: '+500 XP', pts: 300, xp: 500, freeWish: 1 },
  { day: 6, title: 'Dynasty Surge', reward: 'Badge +50%', sub: '+850 Pts', pts: 850, xp: 450, badgeBoost: 50 },
  {
    day: 7,
    title: 'Emperor Vault',
    reward: '+2,000 Pts',
    sub: '+1,200 XP & Free Wish',
    pts: 2000,
    xp: 1200,
    freeWish: 1,
    badgeBoost: 60,
    grand: true,
  },
];

const WHEEL_SEGMENTS = [
  { id: 'jackpot', label: '+1,500 Pts', short: '1,500', icon: '🐉', color: '#991b1b', accent: '#ffd86b', pts: 1500, xp: 500 },
  { id: 'badge40', label: 'Badge +40%', short: '+40%', icon: '✨', color: '#2b1c12', accent: '#c084fc', badgeBoost: 40, xp: 300 },
  { id: 'lanterns', label: 'Lantern Rain', short: 'Lanterns', icon: '🏮', color: '#7c2d12', accent: '#fb923c', pts: 250, xp: 200, lanterns: true },
  { id: 'xp600', label: '+600 XP', short: '600 XP', icon: '⚡', color: '#1b2621', accent: '#5eead4', xp: 600, pts: 150 },
  { id: 'pts500', label: '+500 Pts', short: '500 Pts', icon: '💎', color: '#231810', accent: '#60a5fa', pts: 500, xp: 180 },
  { id: 'wish', label: '+1 Free Wish', short: 'Wish', icon: '🔥', color: '#6b1414', accent: '#fde047', freeWish: 1, xp: 250 },
  { id: 'pts900', label: '+900 Pts', short: '900 Pts', icon: '👑', color: '#2b1f10', accent: '#f5c24c', pts: 900, xp: 320 },
  { id: 'badge25', label: 'Badge +25%', short: '+25%', icon: '🌟', color: '#1f1929', accent: '#e879f9', badgeBoost: 25, xp: 220 },
];

const EXTRA_SPIN_COST = 350;

/**
 * Daily Imperial Palace Hub:
 * 1) 7-Day Dynasty Check-In Calendar & Login Streak
 * 2) Interactive 8-Wedge Imperial Fortune Wheel of Destiny
 */
export default function DailyRetentionModal({
  initialTab = 'checkin', // 'checkin' | 'wheel'
  onClose,
  profile,
  streakDays = 1,
  checkedInToday = false,
  onClaimDailyCheckIn,
  freeSpins = 1,
  onSpinWheelResult,
  soundEnabled = true,
}) {
  const [tab, setTab] = useState(initialTab);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState(null);
  const angleRef = useRef(0);

  const empirePoints = profile?.empirePointsRaw ?? 12540;
  // Determine which day slot (1..7) is active today
  const activeDaySlot = checkedInToday
    ? ((streakDays - 1) % 7) + 1
    : (streakDays % 7) + 1;

  const handleSpin = (useFree) => {
    if (spinning) return;
    if (useFree && freeSpins <= 0) return;
    if (!useFree && empirePoints < EXTRA_SPIN_COST) return;

    setSpinning(true);
    setSpinResult(null);

    const winIndex = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const segAngle = 360 / WHEEL_SEGMENTS.length; // 45 deg
    // Pointer is at top (0 deg / 12 o'clock). Segment i center is at i*45 + 22.5 deg clockwise from top.
    // Rotate clockwise so winning wedge center lands directly under top pointer!
    const targetMod = (360 - (winIndex * segAngle + segAngle * 0.5)) % 360;
    const currentMod = ((angleRef.current % 360) + 360) % 360;
    const delta = ((targetMod - currentMod) + 360) % 360;
    const jitter = (Math.random() - 0.5) * 18;
    const nextAngle = angleRef.current + 360 * 5 + delta + jitter;

    angleRef.current = nextAngle;
    setWheelAngle(nextAngle);

    // Subtle rhythmic wheel click ticks during deceleration
    const tickTimes = [120, 260, 430, 630, 870, 1160, 1520, 1980, 2550, 3150];
    tickTimes.forEach((ms) => {
      setTimeout(() => playSealClick(soundEnabled), ms);
    });

    setTimeout(() => {
      const won = WHEEL_SEGMENTS[winIndex];
      const rewardSummary = onSpinWheelResult?.(won, useFree ? 0 : EXTRA_SPIN_COST);
      setSpinResult(rewardSummary || won);
      setSpinning(false);
    }, 3650);
  };

  // Build crisp SVG wheel wedges
  const renderWheelSVG = () => {
    const segAngle = 360 / WHEEL_SEGMENTS.length;
    const cx = 150;
    const cy = 150;
    const r = 136;

    return (
      <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)]">
        {/* Outer gold imperial rim */}
        <circle cx={cx} cy={cy} r="146" fill="#24150c" stroke="#f0c360" strokeWidth="4" />
        <circle cx={cx} cy={cy} r="139" fill="none" stroke="rgba(255,232,165,0.45)" strokeWidth="1.2" />

        {WHEEL_SEGMENTS.map((seg, i) => {
          const startDeg = i * segAngle - 90;
          const endDeg = (i + 1) * segAngle - 90;
          const midDeg = startDeg + segAngle / 2;
          const sr = (startDeg * Math.PI) / 180;
          const er = (endDeg * Math.PI) / 180;
          const mr = (midDeg * Math.PI) / 180;

          const x1 = cx + r * Math.cos(sr);
          const y1 = cy + r * Math.sin(sr);
          const x2 = cx + r * Math.cos(er);
          const y2 = cy + r * Math.sin(er);

          const iconX = cx + 96 * Math.cos(mr);
          const iconY = cy + 96 * Math.sin(mr);
          const txtX = cx + 64 * Math.cos(mr);
          const txtY = cy + 64 * Math.sin(mr);

          return (
            <g key={seg.id}>
              <path
                d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                fill={seg.color}
                stroke="#e8b856"
                strokeWidth="1.4"
              />
              <text
                x={iconX}
                y={iconY}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="20"
                transform={`rotate(${midDeg + 90}, ${iconX}, ${iconY})`}
              >
                {seg.icon}
              </text>
              <text
                x={txtX}
                y={txtY}
                textAnchor="middle"
                dominantBaseline="central"
                fill={seg.accent}
                fontSize="10.5"
                fontWeight="800"
                transform={`rotate(${midDeg + 90}, ${txtX}, ${txtY})`}
              >
                {seg.short}
              </text>
            </g>
          );
        })}

        {/* Gold rim studs */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const a = (idx * 22.5 * Math.PI) / 180;
          return (
            <circle
              key={idx}
              cx={cx + 142.5 * Math.cos(a)}
              cy={cy + 142.5 * Math.sin(a)}
              r="2.4"
              fill="#fff1b8"
            />
          );
        })}

        {/* Center Dragon Seal Hub */}
        <circle cx={cx} cy={cy} r="28" fill="#1b100a" stroke="#ffd86b" strokeWidth="3.5" />
        <circle cx={cx} cy={cy} r="20" fill="#991b1b" />
        <text
          x={cx}
          y={cy + 1}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fff4cc"
          fontSize="18"
          fontWeight="700"
          fontFamily="serif"
        >
          龍
        </text>
      </svg>
    );
  };

  return (
    <div
      data-dragon-control="true"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="imperial-library-card relative w-full max-w-[760px] rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.92)] ring-1 ring-[#e6ba60]/35"
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-4 bg-gradient-to-r from-[#23140c] via-[#2f180e] to-[#1a100c] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#ffe28a] via-[#e29c2d] to-[#9b1b12] flex items-center justify-center shadow-[0_0_24px_rgba(245,180,62,0.5)]">
              <CalendarBlank size={23} weight="fill" className="text-[#fff8e0]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif-display text-[22px] font-bold text-[#fff4de] leading-tight">
                  Daily Dynasty Rewards
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#b91c1c]/85 text-[#ffe69e]">
                  <Flame size={12} weight="fill" /> Day {streakDays} Streak
                </span>
              </div>
              <p className="text-[12px] text-[#cbb38e]">
                Return every day to build your Emperor Streak, claim Tribute &amp; spin the Wheel of Destiny
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-[#ebd5ad] hover:text-white cursor-pointer"
            aria-label="Close Daily Rewards"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="px-6 py-3 bg-[#120c0a] flex items-center justify-between flex-wrap gap-2 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTab('checkin')}
              className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12.5px] font-bold transition-all cursor-pointer ${
                tab === 'checkin'
                  ? 'btn-gold-cta'
                  : 'bg-[#1c1410] text-[#cbb695] hover:text-white'
              }`}
            >
              <CalendarBlank size={15} weight="fill" /> 7-Day Check-In
              {!checkedInToday && (
                <span className="w-2 h-2 rounded-full bg-[#ff4d38]" />
              )}
            </button>
            <button
              onClick={() => setTab('wheel')}
              className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12.5px] font-bold transition-all cursor-pointer ${
                tab === 'wheel'
                  ? 'btn-gold-cta'
                  : 'bg-[#1c1410] text-[#cbb695] hover:text-white'
              }`}
            >
              <ArrowClockwise size={15} weight="bold" /> Wheel of Destiny
              {freeSpins > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-[#991b1b] text-[#fff4d4]">
                  {freeSpins} FREE
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1d1511] text-[12.5px] font-bold text-[#ffd86b]">
            <Star size={15} weight="fill" />
            <span>{empirePoints.toLocaleString()} Pts</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 bg-[#0e0a08]">
          {tab === 'checkin' ? (
            <div className="space-y-5">
              {/* 7-Day Imperial Tribute Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SEVEN_DAY_REWARDS.map((item) => {
                  const isPast =
                    item.day < activeDaySlot ||
                    (item.day === activeDaySlot && checkedInToday);
                  const isTodayReady = item.day === activeDaySlot && !checkedInToday;

                  return (
                    <div
                      key={item.day}
                      className={`relative rounded-xl p-3.5 flex flex-col justify-between transition-all ${
                        item.grand ? 'col-span-2' : ''
                      } ${
                        isTodayReady
                          ? 'bg-gradient-to-b from-[#362210] to-[#1d120a] ring-2 ring-[#ffd86b] shadow-[0_0_26px_rgba(255,216,107,0.28)]'
                          : isPast
                          ? 'bg-[#15110e] opacity-75'
                          : 'bg-[#18110d]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[10.5px] font-extrabold uppercase tracking-wider ${
                            isTodayReady ? 'text-[#ffd86b]' : 'text-[#a89274]'
                          }`}
                        >
                          Day {item.day}
                        </span>
                        {isPast ? (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#5eead4]">
                            <Check size={12} weight="bold" /> Claimed
                          </span>
                        ) : isTodayReady ? (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-[#ffd86b] text-[#1a0d05]">
                            TODAY
                          </span>
                        ) : item.grand ? (
                          <Crown size={14} weight="fill" className="text-[#ffd86b]" />
                        ) : null}
                      </div>

                      <div className="mt-2">
                        <div className="font-serif-display text-[15px] font-bold text-[#fff4dd]">
                          {item.reward}
                        </div>
                        <div className="text-[11px] text-[#bda685]">{item.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Claim CTA */}
              <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                <p className="text-[12.5px] text-[#bfa988]">
                  {checkedInToday
                    ? 'Today’s Dynasty Tribute is secured! Return tomorrow to advance your streak.'
                    : `Day ${activeDaySlot} Imperial Tribute is waiting — claim now to ignite your streak!`}
                </p>

                {!checkedInToday ? (
                  <button
                    onClick={() => onClaimDailyCheckIn?.(SEVEN_DAY_REWARDS[activeDaySlot - 1])}
                    className="btn-gold-cta inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[13.5px] font-extrabold cursor-pointer"
                  >
                    <Gift size={18} weight="fill" />
                    <span>Claim Day {activeDaySlot} Tribute</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setTab('wheel')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold bg-[#8c1812] hover:bg-[#b5221a] text-[#fff4d8] cursor-pointer"
                  >
                    <Sparkle size={16} weight="fill" className="text-[#ffd86b]" />
                    <span>Spin Wheel of Destiny →</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* TAB 2: INTERACTIVE 8-WEDGE IMPERIAL WHEEL OF DESTINY */
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Wheel Stage */}
              <div className="relative w-[264px] h-[264px] sm:w-[290px] sm:h-[290px] shrink-0">
                {/* Top Golden Pointer Arrow */}
                <div className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-20">
                  <svg width="28" height="32" viewBox="0 0 28 32">
                    <path
                      d="M14 30 L2 6 Q14 0 26 6 Z"
                      fill="#ffd86b"
                      stroke="#5e2a06"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                <div
                  className="w-full h-full will-change-transform"
                  style={{
                    transform: `rotate(${wheelAngle}deg)`,
                    transition: spinning
                      ? 'transform 3.6s cubic-bezier(0.12, 0.86, 0.14, 1)'
                      : 'none',
                  }}
                >
                  {renderWheelSVG()}
                </div>
              </div>

              {/* Controls & Result Dossier */}
              <div className="flex-1 w-full space-y-4 text-center md:text-left">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#e6ba60]">
                    Dynasty Fortune Dial
                  </span>
                  <h3 className="font-serif-display text-[23px] font-bold text-[#fff5df] mt-0.5">
                    Wheel of Imperial Destiny
                  </h3>
                  <p className="text-[12.5px] text-[#bfa989] mt-1">
                    Spin daily for massive Empire Point jackpots, locked Badge boosts, Free
                    Dragon Wishes, or a Sky Lantern festival wave!
                  </p>
                </div>

                {spinResult && (
                  <div className="rounded-xl p-3.5 bg-gradient-to-r from-[#2c1a0e] to-[#1a110b] ring-1 ring-[#ffd86b]/55">
                    <div className="text-[10.5px] font-extrabold uppercase tracking-widest text-[#ffd86b]">
                      Wheel Blessing Won!
                    </div>
                    <div className="font-serif-display text-[19px] font-bold text-[#fff6df] mt-0.5">
                      {spinResult.icon ? `${spinResult.icon} ` : ''}
                      {spinResult.title || spinResult.label}
                    </div>
                    {spinResult.detail && (
                      <p className="text-[12px] text-[#d4bfa0] mt-0.5">{spinResult.detail}</p>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row md:flex-col gap-2.5">
                  <button
                    disabled={spinning || freeSpins <= 0}
                    onClick={() => handleSpin(true)}
                    className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-[13.5px] flex items-center justify-center gap-2 transition-all ${
                      freeSpins > 0 && !spinning
                        ? 'btn-gold-cta cursor-pointer'
                        : 'bg-[#1c1511] text-[#7a6b58] cursor-not-allowed'
                    }`}
                  >
                    <Sparkle size={17} weight="fill" />
                    <span>
                      {spinning
                        ? 'Spinning Destiny...'
                        : freeSpins > 0
                        ? `Free Daily Spin (${freeSpins} Left)`
                        : 'Free Spin Used — Come Back Tomorrow!'}
                    </span>
                  </button>

                  <button
                    disabled={spinning || empirePoints < EXTRA_SPIN_COST}
                    onClick={() => handleSpin(false)}
                    className={`w-full py-3 px-5 rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 transition-all ${
                      empirePoints >= EXTRA_SPIN_COST && !spinning
                        ? 'bg-gradient-to-b from-[#b91c1c] via-[#921313] to-[#630a0a] text-[#fff6df] hover:brightness-115 cursor-pointer'
                        : 'bg-[#1c1511] text-[#7a6b58] cursor-not-allowed'
                    }`}
                  >
                    <Flame size={16} weight="fill" className="text-[#ffd86b]" />
                    <span>Spin Again ({EXTRA_SPIN_COST} Pts)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
