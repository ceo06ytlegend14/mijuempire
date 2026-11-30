import React, { useEffect, useState, useRef } from 'react';

const IMPERIAL_PROVERBS = [
  { text: 'The Golden Dragon ascends through calm clouds.', bonus: 120, xp: 90 },
  { text: 'A single jade seal outweighs ten thousand armies.', bonus: 150, xp: 110 },
  { text: 'Fortunes gather where imperial lanterns burn bright.', bonus: 100, xp: 80 },
  { text: 'Heaven favors the sovereign who guards their dynasty.', bonus: 185, xp: 130 },
  { text: 'From crimson embers rises the timeless crest.', bonus: 220, xp: 160 },
  { text: 'Still waters reflect the brightest imperial moon.', bonus: 95, xp: 75 },
];

const KANJI_MARKS = ['福', '龍', '吉', '皇', '運', '耀'];

/**
 * Interactive floating Chinese Imperial Sky Lanterns drifting gently upward
 * near the screen edges. Clicking any lantern pops it for real Empire Points,
 * XP, a Chinese fortune proverb, and calls the live Dragon to catch the sparks!
 */
export default function SkyLanternsOverlay({
  enabled = true,
  festivalBurstId = 0,
  onCatchLantern,
}) {
  const [lanterns, setLanterns] = useState([]);
  const idCounter = useRef(1);

  const spawnLantern = (customLeft) => {
    const id = idCounter.current++;
    // Stay tastefully near the left/right edges so lanterns never obscure badges!
    const onRight = customLeft !== undefined ? customLeft > 50 : Math.random() > 0.35;
    const leftPct =
      customLeft !== undefined
        ? customLeft
        : onRight
        ? 82 + Math.random() * 13
        : 5 + Math.random() * 10;
    const duration = 14 + Math.random() * 7;
    const sway = (Math.random() - 0.5) * 36;
    const scale = 0.85 + Math.random() * 0.28;
    const mark = KANJI_MARKS[Math.floor(Math.random() * KANJI_MARKS.length)];
    const fortune = IMPERIAL_PROVERBS[Math.floor(Math.random() * IMPERIAL_PROVERBS.length)];

    setLanterns((prev) => {
      const next = [...prev.slice(-7), { id, leftPct, duration, sway, scale, mark, fortune }];
      return next;
    });

    setTimeout(() => {
      setLanterns((prev) => prev.filter((l) => l.id !== id));
    }, duration * 1000 + 400);
  };

  // Gentle ambient sky lantern every 16 seconds
  useEffect(() => {
    if (!enabled) {
      setLanterns([]);
      return;
    }
    const firstTimer = setTimeout(() => spawnLantern(88), 4500);
    const interval = setInterval(() => {
      spawnLantern();
    }, 16000);
    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, [enabled]);

  // Festival burst! Release 6 golden-crimson lanterns across the sky when user clicks "Release Lanterns"
  useEffect(() => {
    if (!festivalBurstId || !enabled) return;
    const spots = [12, 26, 44, 64, 79, 90];
    spots.forEach((pct, idx) => {
      setTimeout(() => spawnLantern(pct + (Math.random() - 0.5) * 4), idx * 240);
    });
  }, [festivalBurstId, enabled]);

  if (!enabled || lanterns.length === 0) return null;

  return (
    <div
      aria-hidden="false"
      className="fixed inset-0 z-[55] pointer-events-none overflow-hidden select-none"
    >
      {lanterns.map((l) => (
        <button
          key={l.id}
          type="button"
          title="Click Sky Lantern to claim Imperial Fortune!"
          onClick={(e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            const cx = rect.left + rect.width * 0.5;
            const cy = rect.top + rect.height * 0.5;
            setLanterns((prev) => prev.filter((item) => item.id !== l.id));
            onCatchLantern?.({ ...l.fortune, x: cx, y: cy, mark: l.mark });
          }}
          style={{
            left: `${l.leftPct}%`,
            animationDuration: `${l.duration}s`,
            '--lantern-sway': `${l.sway}px`,
            '--lantern-scale': l.scale,
          }}
          className="imperial-sky-lantern pointer-events-auto cursor-pointer group focus:outline-none"
        >
          {/* Warm outer candlelight halo */}
          <span className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,196,76,0.45)_0%,rgba(220,56,28,0.18)_48%,transparent_72%)] transition-transform duration-200 group-hover:scale-125" />

          {/* Silk Red-Gold Chinese Lantern Body */}
          <svg
            viewBox="0 0 56 84"
            className="relative w-12 h-[72px] transition-transform duration-200 group-hover:scale-115"
          >
            <defs>
              <radialGradient id={`lg-${l.id}`} cx="50%" cy="46%" r="54%">
                <stop offset="0%" stopColor="#fff4b8" />
                <stop offset="38%" stopColor="#ff9a2e" />
                <stop offset="78%" stopColor="#c81e1e" />
                <stop offset="100%" stopColor="#6f0b0b" />
              </radialGradient>
            </defs>

            {/* Top gold cap & ring */}
            <rect x="20" y="5" width="16" height="5" rx="2" fill="#f3c55e" />
            <circle cx="28" cy="3" r="2.2" fill="none" stroke="#f3c55e" strokeWidth="1.5" />

            {/* Glowing lantern shell */}
            <path
              d="M15 11 C7 19, 7 43, 17 55 L39 55 C49 43, 49 19, 41 11 Z"
              fill={`url(#lg-${l.id})`}
              stroke="#ffd878"
              strokeWidth="1.4"
            />
            {/* Silk vertical ribs */}
            <path
              d="M22 11 C17 24, 17 42, 22 55 M34 11 C39 24, 39 42, 34 55"
              fill="none"
              stroke="rgba(255,222,138,0.45)"
              strokeWidth="1"
            />
            {/* Imperial Calligraphy Mark */}
            <text
              x="28"
              y="38"
              textAnchor="middle"
              fill="#fff7db"
              fontSize="16"
              fontWeight="700"
              fontFamily="serif"
            >
              {l.mark}
            </text>

            {/* Bottom gold rim & crimson silk tassel */}
            <rect x="19" y="54" width="18" height="4.5" rx="2" fill="#f3c55e" />
            <line x1="28" y1="58.5" x2="28" y2="75" stroke="#ff5238" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="25" y1="62" x2="23.5" y2="73" stroke="#f3c55e" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="31" y1="62" x2="32.5" y2="73" stroke="#f3c55e" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      ))}
    </div>
  );
}
