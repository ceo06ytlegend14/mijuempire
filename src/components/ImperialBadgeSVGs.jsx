import React, { createContext, useContext, useId } from 'react';

const FramelessContext = createContext(false);

/**
 * Custom MMORPG Vector SVG Collectible Badge System
 * - Every badge renders inside a generous padded viewBox (160x160 or 320x320) with preserveAspectRatio="xMidYMid meet"
 *   so crowns, flames, wings, and rims are NEVER clipped or cut off.
 * - Uses React useId() for every gradient/filter ID to eliminate duplicate-ID collisions across badges.
 */

const METAL_THEMES = {
  bronze: { rim1: '#F2C094', rim2: '#B86E38', rim3: '#5C2E11', core1: '#3D1E10', core2: '#140906', glow: '#D98542' },
  silver: { rim1: '#FFFFFF', rim2: '#B8C4D4', rim3: '#4D5868', core1: '#232B36', core2: '#0B0E14', glow: '#B8C8DE' },
  gold: { rim1: '#FFF7CE', rim2: '#EAB84E', rim3: '#8A5212', core1: '#38200A', core2: '#120A05', glow: '#F7C95A' },
  amethyst: { rim1: '#F7D2FF', rim2: '#B34DFF', rim3: '#4E128A', core1: '#2E0E4F', core2: '#0E061A', glow: '#C46BFF' },
  crimsonGold: { rim1: '#FFF4C2', rim2: '#F59E2D', rim3: '#9E240E', core1: '#69120B', core2: '#1A0605', glow: '#FF7824' },
  sapphire: { rim1: '#D8F5FF', rim2: '#4294FF', rim3: '#16378A', core1: '#102454', core2: '#070E24', glow: '#5CB4FF' },
  emerald: { rim1: '#D6FFE8', rim2: '#34C983', rim3: '#115938', core1: '#0D3322', core2: '#05140E', glow: '#4CE09B' },
  rose: { rim1: '#FFE0EC', rim2: '#F26699', rim3: '#8A1A48', core1: '#3D0F24', core2: '#14060C', glow: '#FF7EB0' },
};

function MedallionFrame({ uid, theme = 'gold', crowned = false, flames = false, laurel = false, frameless = false }) {
  const ctxFrameless = useContext(FramelessContext);
  if (frameless || ctxFrameless) return null;
  const t = METAL_THEMES[theme] || METAL_THEMES.gold;
  return (
    <g>
      {/* Optional crimson-gold outer flame aura (kept safely inside 160x160!) */}
      {flames && (
        <g opacity="0.95">
          <path
            d="M80 18 C96 24, 118 22, 124 44 C138 56, 144 76, 134 96 C138 116, 122 134, 102 136 C90 144, 70 144, 58 136 C38 134, 22 116, 26 96 C16 76, 22 56, 36 44 C42 22, 64 24, 80 18 Z"
            fill={`url(#flame-${uid})`}
          />
          <path
            d="M34 52 C20 62, 18 82, 28 96 C22 108, 30 124, 46 128"
            stroke="#FF9D36"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M126 52 C140 62, 142 82, 132 96 C138 108, 130 124, 114 128"
            stroke="#FF9D36"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </g>
      )}

      {/* Optional golden laurel wreath */}
      {laurel && (
        <g fill={`url(#rim-${uid})`} stroke="#4d2b07" strokeWidth="0.6">
          <path d="M36 116 C22 100, 20 74, 30 52 C28 66, 32 82, 42 96 C38 104, 42 112, 54 122 Z" />
          <path d="M124 116 C138 100, 140 74, 130 52 C132 66, 128 82, 118 96 C122 104, 118 112, 106 122 Z" />
        </g>
      )}

      {/* Outer metallic medallion bezel */}
      <circle
        cx="80"
        cy="82"
        r="52"
        fill={`url(#rim-${uid})`}
        stroke="#FFF4CC"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      {/* Recessed bevel groove */}
      <circle cx="80" cy="82" r="46" fill="#170E0A" />
      <circle cx="80" cy="82" r="43.5" fill={`url(#core-${uid})`} stroke={`url(#rim-${uid})`} strokeWidth="1.8" />

      {/* 4 cardinal imperial studs on rim */}
      <polygon points="80,26 84,31 80,36 76,31" fill="#FFF4C6" stroke="#7A4910" strokeWidth="0.8" />
      <polygon points="80,128 84,133 80,138 76,133" fill="#FFF4C6" stroke="#7A4910" strokeWidth="0.8" />
      <polygon points="24,82 29,86 34,82 29,78" fill="#FFF4C6" stroke="#7A4910" strokeWidth="0.8" />
      <polygon points="126,82 131,86 136,82 131,78" fill="#FFF4C6" stroke="#7A4910" strokeWidth="0.8" />

      {/* Top miniature imperial crown when crowned */}
      {crowned && (
        <g transform="translate(80, 24)">
          <path
            d="M-20 8 L-14 -7 L-6 1 L0 -12 L6 1 L14 -7 L20 8 Z"
            fill={`url(#gold-${uid})`}
            stroke="#FFF5C8"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="-14" cy="-9" r="2.2" fill="#FFF5CA" />
          <circle cx="0" cy="-14" r="2.8" fill="#FFF7D4" />
          <circle cx="14" cy="-9" r="2.2" fill="#FFF5CA" />
          <polygon points="0,-4 3,1 0,6 -3,1" fill="#E6282E" stroke="#FFE496" strokeWidth="0.6" />
          <rect x="-19" y="8" width="38" height="4.2" rx="2" fill={`url(#gold-${uid})`} />
        </g>
      )}
    </g>
  );
}

/* Sculpted Coiled Imperial Chinese Dragon Vector Emblem */
function ImperialDragonGlyph({ uid, metal = 'gold' }) {
  const fillUrl = metal === 'silver' ? `url(#rim-${uid})` : metal === 'bronze' ? `url(#rim-${uid})` : `url(#gold-${uid})`;
  return (
    <g>
      {/* Swirling clouds behind dragon */}
      <path
        d="M46 106 C42 98, 52 94, 58 98 C64 92, 74 96, 72 104 C82 102, 92 108, 86 115 C74 118, 52 116, 46 106 Z"
        fill={fillUrl}
        opacity="0.38"
      />
      {/* S-curved dragon torso */}
      <path
        d="M55 62 C68 48, 96 48, 102 64 C108 79, 88 86, 76 92 C66 97, 68 108, 82 110 C94 112, 104 104, 106 96 C112 108, 98 122, 80 120 C58 118, 50 102, 60 88 C68 77, 88 74, 88 66 C88 58, 72 57, 62 68 Z"
        fill={fillUrl}
        stroke="#4A2506"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Dorsal spine ridges */}
      <path
        d="M78 51 L83 45 L87 52 L94 48 L96 56 L104 56 L102 64 L109 68 L103 75"
        fill="none"
        stroke="#FFF4C2"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dragon head & snout facing left */}
      <path
        d="M54 62 C52 54, 62 49, 72 54 C74 58, 71 64, 64 66 L54 70 C50 71, 47 68, 49 64 L54 62 Z"
        fill={fillUrl}
        stroke="#4A2506"
        strokeWidth="1.1"
      />
      {/* Open roaring jaw */}
      <path d="M51 69 L63 68 L58 75 L49 74 Z" fill={fillUrl} stroke="#4A2506" strokeWidth="1" />
      {/* Antlers / horns */}
      <path d="M64 52 L72 42 M68 53 L78 46" stroke="#FFF2B8" strokeWidth="1.8" strokeLinecap="round" />
      {/* Flowing whiskers */}
      <path d="M49 65 C41 62, 39 56, 44 52" stroke="#FFF0B3" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M50 70 C42 74, 40 80, 46 84" stroke="#FFF0B3" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      {/* Glowing imperial eye */}
      <circle cx="59.5" cy="59.5" r="2.1" fill="#FFF9D4" />
      <circle cx="59.5" cy="59.5" r="0.9" fill="#C91D12" />
      {/* Belly scale highlight curves */}
      <path
        d="M84 62 C90 64, 92 68, 88 73 M76 79 C70 82, 66 87, 68 93 M72 103 C78 107, 86 108, 94 105"
        stroke="#FFF4C4"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.72"
      />
    </g>
  );
}

/* Soaring Golden-Crimson Imperial Phoenix */
function ImperialPhoenixGlyph({ uid }) {
  return (
    <g>
      {/* Left outstretched fiery wing */}
      <path
        d="M78 78 C62 66, 44 50, 38 44 C40 58, 44 68, 52 74 C40 72, 34 66, 36 58 C34 74, 44 86, 60 88 C48 92, 42 88, 42 82 C44 96, 58 100, 74 92 Z"
        fill={`url(#gold-${uid})`}
        stroke="#7D1C0B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Right outstretched fiery wing */}
      <path
        d="M82 78 C98 66, 116 50, 122 44 C120 58, 116 68, 108 74 C120 72, 126 66, 124 58 C126 74, 116 86, 100 88 C112 92, 118 88, 118 82 C116 96, 102 100, 86 92 Z"
        fill={`url(#gold-${uid})`}
        stroke="#7D1C0B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Tail plumes */}
      <path
        d="M80 90 C74 104, 68 114, 66 122 C74 116, 78 110, 80 104 C82 110, 86 116, 94 122 C92 114, 86 104, 80 90 Z"
        fill={`url(#flame-${uid})`}
        stroke="#FFE08C"
        strokeWidth="0.8"
      />
      {/* Body & crested head */}
      <path
        d="M80 56 C84 56, 86 61, 84 67 L87 82 C87 90, 84 95, 80 98 C76 95, 73 90, 73 82 L76 67 C74 61, 76 56, 80 56 Z"
        fill="#FFF3C0"
        stroke="#9A360D"
        strokeWidth="1"
      />
      {/* Crest feathers */}
      <path d="M80 56 L74 44 M80 56 L80 42 M80 56 L86 44" stroke="#FFE696" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="80" cy="61" r="1.4" fill="#B51B12" />
    </g>
  );
}

/* Sculpted Emperor / Sovereign Multi-Spire Crown */
function ImperialCrownGlyph({ uid, grand = false, vip = false }) {
  return (
    <g>
      {grand && (
        <g opacity="0.55">
          <path d="M80 26 L84 62 L76 62 Z" fill="#FFF3BD" />
          <path d="M44 42 L68 68 L62 72 Z" fill="#FFD970" />
          <path d="M116 42 L92 68 L98 72 Z" fill="#FFD970" />
        </g>
      )}
      {/* Back spikes */}
      <path
        d="M44 96 L52 60 L66 78 L80 46 L94 78 L108 60 L116 96 Z"
        fill="#995D14"
        opacity="0.8"
      />
      {/* Front golden crown */}
      <path
        d="M38 66 L54 84 L80 48 L106 84 L122 66 L112 104 H48 L38 66 Z"
        fill={`url(#gold-${uid})`}
        stroke="#FFF5CA"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Top orbs */}
      <circle cx="38" cy="62" r="4" fill="#FFF4C2" />
      <circle cx="80" cy="44" r="5" fill="#FFF8D8" />
      <circle cx="122" cy="62" r="4" fill="#FFF4C2" />
      <circle cx="57" cy="56" r="2.8" fill="#FFE696" />
      <circle cx="103" cy="56" r="2.8" fill="#FFE696" />
      {/* Center crimson imperial gem */}
      {!vip ? (
        <polygon points="80,68 87,80 80,92 73,80" fill={`url(#ruby-${uid})`} stroke="#FFE8A3" strokeWidth="1.1" />
      ) : (
        <text
          x="80"
          y="93"
          textAnchor="middle"
          fill="#2D1606"
          fontWeight="800"
          fontSize="19"
          fontFamily="Cinzel, serif"
        >
          VIP
        </text>
      )}
      {/* Engraved base band */}
      <rect x="46" y="106" width="68" height="10" rx="5" fill={`url(#gold-${uid})`} stroke="#FFF4C6" strokeWidth="1" />
      <circle cx="62" cy="111" r="2.2" fill="#FFF7D4" />
      <circle cx="80" cy="111" r="2.6" fill="#E6282E" />
      <circle cx="98" cy="111" r="2.2" fill="#FFF7D4" />
    </g>
  );
}

/* Ornate Celestial Sphere / Astrolabe */
function CelestialOrbGlyph({ uid, starMode = false }) {
  return (
    <g>
      <circle cx="80" cy="82" r="32" fill={`url(#nebula-${uid})`} stroke="#FFE49C" strokeWidth="1.6" />
      <ellipse
        cx="80"
        cy="82"
        rx="44"
        ry="15"
        transform="rotate(-24 80 82)"
        fill="none"
        stroke={`url(#gold-${uid})`}
        strokeWidth="2.8"
      />
      <ellipse
        cx="80"
        cy="82"
        rx="38"
        ry="12"
        transform="rotate(28 80 82)"
        fill="none"
        stroke="#D8B4FF"
        strokeWidth="1.5"
        opacity="0.85"
      />
      {starMode ? (
        <path
          d="M80 46 L87 72 L114 82 L87 92 L80 118 L73 92 L46 82 L73 72 Z"
          fill={`url(#gold-${uid})`}
          stroke="#FFF8DC"
          strokeWidth="1"
        />
      ) : (
        <>
          <circle cx="71" cy="73" r="6" fill="#7CE4FF" opacity="0.65" />
          <path d="M92 66 L94 72 L100 74 L94 76 L92 82 L90 76 L84 74 L90 72 Z" fill="#FFF7D2" />
          <circle cx="64" cy="92" r="2.5" fill="#FFF2BA" />
        </>
      )}
    </g>
  );
}

/* Ornate Timeless Hourglass */
function HourglassGlyph({ uid }) {
  return (
    <g>
      {/* Golden top & bottom caps */}
      <rect x="52" y="44" width="56" height="8" rx="3" fill={`url(#gold-${uid})`} stroke="#FFF4C2" strokeWidth="1" />
      <rect x="52" y="112" width="56" height="8" rx="3" fill={`url(#gold-${uid})`} stroke="#FFF4C2" strokeWidth="1" />
      {/* Twin gilded pillars */}
      <rect x="56" y="52" width="4.5" height="60" fill={`url(#gold-${uid})`} />
      <rect x="99.5" y="52" width="4.5" height="60" fill={`url(#gold-${uid})`} />
      {/* Glass bulbs */}
      <path
        d="M64 52 H96 C96 68, 86 76, 80 82 C74 76, 64 68, 64 52 Z"
        fill="#24385A"
        stroke="#B8E2FF"
        strokeWidth="1.5"
      />
      <path
        d="M64 112 H96 C96 96, 86 88, 80 82 C74 88, 64 96, 64 112 Z"
        fill="#24385A"
        stroke="#B8E2FF"
        strokeWidth="1.5"
      />
      {/* Glowing golden sand */}
      <path d="M70 64 H90 C88 71, 83 76, 80 79 C77 76, 72 71, 70 64 Z" fill="#F7C552" />
      <path d="M67 110 H93 C90 100, 84 96, 80 94 C76 96, 70 100, 67 110 Z" fill="#FFDA72" />
      <line x1="80" y1="80" x2="80" y2="97" stroke="#FFF4C4" strokeWidth="2" strokeDasharray="3 2" />
    </g>
  );
}

/* Specific Icon Glyph Switcher for All 61 Collectible Badges */
function BadgeCoreArtwork({ badgeId, uid, frameless = false }) {
  switch (badgeId) {
    /* Generation Badges (1st–5th+) */
    case 'gen-1':
      return (
        <>
          <MedallionFrame uid={uid} theme="bronze" />
          <ImperialDragonGlyph uid={uid} metal="bronze" />
        </>
      );
    case 'gen-2':
      return (
        <>
          <MedallionFrame uid={uid} theme="silver" />
          <ImperialDragonGlyph uid={uid} metal="silver" />
        </>
      );
    case 'gen-3':
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );
    case 'gen-4':
      return (
        <>
          <MedallionFrame uid={uid} theme="amethyst" />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );
    case 'gen-5':
      return (
        <>
          <MedallionFrame uid={uid} theme="crimsonGold" crowned flames />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );

    /* Rank Badges (Commoner -> Emperor) */
    case 'rank-commoner':
      return (
        <g>
          <path d="M80 34 L126 86 C104 94, 56 94, 34 86 Z" fill="#2A2F38" stroke={`url(#gold-${uid})`} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M52 88 L56 112 C68 118, 92 118, 104 112 L108 88" fill="#1C2027" stroke={`url(#gold-${uid})`} strokeWidth="2" />
          <circle cx="80" cy="34" r="5" fill={`url(#gold-${uid})`} />
          <path d="M44 82 C64 88, 96 88, 116 82" stroke="#EAB84E" strokeWidth="2.2" fill="none" />
        </g>
      );
    case 'rank-soldier':
      return (
        <g>
          <circle cx="80" cy="82" r="44" fill="#1F242C" stroke={`url(#rim-${uid})`} strokeWidth="2.5" />
          <g stroke={`url(#rim-${uid})`} strokeWidth="5.5" strokeLinecap="round">
            <line x1="48" y1="50" x2="112" y2="114" />
            <line x1="112" y1="50" x2="48" y2="114" />
          </g>
          <path d="M44 102 L58 116 M116 102 L102 116" stroke={`url(#gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
          <circle cx="80" cy="82" r="10" fill={`url(#gold-${uid})`} stroke="#FFF4C2" strokeWidth="1.2" />
        </g>
      );
    case 'rank-officer':
      return (
        <g>
          <path d="M80 34 C56 38, 44 58, 44 82 L40 114 L58 106 L64 88 H96 L102 106 L120 114 L116 82 C116 58, 104 38, 80 34 Z" fill={`url(#gold-${uid})`} stroke="#FFF3C0" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M80 28 V84" stroke="#FFF7D4" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M56 72 C68 66, 92 66, 104 72" stroke="#6B3C0A" strokeWidth="2.2" fill="none" />
          <polygon points="80,22 85,30 80,38 75,30" fill="#E6282E" stroke="#FFE599" strokeWidth="1" />
        </g>
      );
    case 'rank-general':
      return (
        <g>
          <path d="M80 34 C54 38, 44 56, 44 84 L48 114 H112 L116 84 C116 56, 106 38, 80 34 Z" fill={`url(#ruby-${uid})`} stroke={`url(#gold-${uid})`} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M44 76 H116 M46 98 H114" stroke={`url(#gold-${uid})`} strokeWidth="4" />
          <path d="M62 114 V92 C62 84, 98 84, 98 92 V114" fill="#180909" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
          <circle cx="80" cy="30" r="6" fill={`url(#gold-${uid})`} stroke="#FFF5C8" strokeWidth="1.2" />
          <polygon points="80,54 87,64 80,74 73,64" fill={`url(#gold-${uid})`} />
        </g>
      );
    case 'rank-duke':
      return <ImperialCrownGlyph uid={uid} />;
    case 'rank-emperor':
      return (
        <>
          <MedallionFrame uid={uid} theme="crimsonGold" flames />
          <ImperialCrownGlyph uid={uid} grand />
        </>
      );

    /* Legendary Page 2 Badges */
    case 'leg-dragon':
      if (frameless) {
        return (
          <g transform="translate(80, 82) scale(1.48) translate(-80, -82)">
            {/* Blazing Dragon Pearl */}
            <circle cx="54" cy="96" r="11" fill={`url(#ruby-${uid})`} stroke="#FFE89E" strokeWidth="1.8" />
            <circle cx="51" cy="92.5" r="3.4" fill="#FFF9DC" opacity="0.88" />
            {/* Majestic Coiled Imperial Dragon */}
            <ImperialDragonGlyph uid={uid} metal="gold" />
          </g>
        );
      }
      return (
        <>
          <MedallionFrame uid={uid} theme="crimsonGold" flames frameless={frameless} />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );
    case 'leg-phoenix':
      return (
        <>
          <MedallionFrame uid={uid} theme="crimsonGold" flames frameless={frameless} />
          <g transform={frameless ? 'translate(80, 82) scale(1.36) translate(-80, -82)' : undefined}>
            <ImperialPhoenixGlyph uid={uid} />
          </g>
        </>
      );
    case 'leg-celestial':
      return (
        <>
          <MedallionFrame uid={uid} theme="amethyst" laurel frameless={frameless} />
          <g transform={frameless ? 'translate(80, 82) scale(1.38) translate(-80, -82)' : undefined}>
            <CelestialOrbGlyph uid={uid} />
          </g>
        </>
      );
    case 'leg-imperial':
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" laurel frameless={frameless} />
          <g transform={frameless ? 'translate(80, 82) scale(1.32) translate(-80, -82)' : undefined}>
            <ImperialCrownGlyph uid={uid} grand />
          </g>
        </>
      );
    case 'leg-timeless':
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" flames frameless={frameless} />
          <g transform={frameless ? 'translate(80, 82) scale(1.36) translate(-80, -82)' : undefined}>
            <HourglassGlyph uid={uid} />
          </g>
        </>
      );

    /* Seasonal Badges */
    case 'sea-spring':
    case 'spc-peacekeeper':
      return (
        <g>
          <MedallionFrame uid={uid} theme="rose" />
          {/* Multi-layered blooming lotus */}
          <path d="M80 42 C92 58, 94 82, 80 100 C66 82, 68 58, 80 42 Z" fill="#FF9BC4" stroke="#FFF0F7" strokeWidth="1.2" />
          <path d="M80 100 C58 92, 46 72, 52 54 C64 62, 74 78, 80 100 Z" fill="#F05E96" stroke="#FFD6E8" strokeWidth="1" />
          <path d="M80 100 C102 92, 114 72, 108 54 C96 62, 86 78, 80 100 Z" fill="#F05E96" stroke="#FFD6E8" strokeWidth="1" />
          <path d="M80 102 C50 104, 38 88, 42 74 C54 82, 68 92, 80 102 Z" fill="#D43B76" />
          <path d="M80 102 C110 104, 122 88, 118 74 C106 82, 92 92, 80 102 Z" fill="#D43B76" />
          <ellipse cx="80" cy="105" rx="22" ry="6" fill={`url(#gold-${uid})`} />
        </g>
      );
    case 'sea-mid-autumn':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <circle cx="80" cy="74" r="24" fill={`url(#gold-${uid})`} stroke="#FFF8DC" strokeWidth="1.4" />
          <path d="M46 94 C50 82, 64 82, 70 88 C78 80, 96 82, 100 92 C110 92, 114 102, 104 106 H50 C42 106, 40 96, 46 94 Z" fill="#3B4F78" stroke="#D2E4FF" strokeWidth="1.4" />
        </g>
      );
    case 'sea-dragon-boat':
    case 'spc-dragon-rider':
    case 'ach-legend':
    case 'p2rare-conqueror':
      return (
        <>
          <MedallionFrame uid={uid} theme="crimsonGold" flames={badgeId === 'ach-legend'} />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );
    case 'sea-chinese-new-year':
    case 'spc-festival-champion':
      return (
        <g>
          <MedallionFrame uid={uid} theme="crimsonGold" />
          {/* Crimson Imperial Lantern */}
          <rect x="68" y="46" width="24" height="7" rx="2" fill={`url(#gold-${uid})`} />
          <ellipse cx="80" cy="80" rx="30" ry="25" fill={`url(#ruby-${uid})`} stroke="#FFCE66" strokeWidth="1.8" />
          <ellipse cx="80" cy="80" rx="17" ry="25" fill="none" stroke="#FFCE66" strokeWidth="1.4" opacity="0.8" />
          <line x1="80" y1="55" x2="80" y2="105" stroke="#FFCE66" strokeWidth="1.4" opacity="0.8" />
          <rect x="68" y="104" width="24" height="7" rx="2" fill={`url(#gold-${uid})`} />
          <line x1="80" y1="111" x2="80" y2="124" stroke="#FFCE66" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
    case 'sea-winter-solstice':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <g stroke="#E4FAFF" strokeWidth="4" strokeLinecap="round">
            <line x1="80" y1="46" x2="80" y2="118" />
            <line x1="44" y1="82" x2="116" y2="82" />
            <line x1="55" y1="57" x2="105" y2="107" />
            <line x1="105" y1="57" x2="55" y2="107" />
          </g>
          <circle cx="80" cy="82" r="8" fill="#7CE4FF" stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    /* Special & Rare Emblems */
    case 'spc-balance-master':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <circle cx="80" cy="82" r="34" fill="#FFF7E2" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
          <path d="M80 48 A34 34 0 0 1 80 116 A17 17 0 0 1 80 82 A17 17 0 0 0 80 48 Z" fill="#14100E" />
          <circle cx="80" cy="65" r="5.5" fill="#14100E" />
          <circle cx="80" cy="99" r="5.5" fill="#FFF7E2" />
        </g>
      );
    case 'spc-harmony-hero':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          {/* Chinese Endless Golden Pan-Chang Knot */}
          <g transform="translate(80,82) rotate(45)" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="5.5" strokeLinejoin="round">
            <rect x="-22" y="-22" width="44" height="44" rx="6" />
            <rect x="-10" y="-10" width="20" height="20" rx="3" />
            <line x1="-22" y1="0" x2="22" y2="0" />
            <line x1="0" y1="-22" x2="0" y2="22" />
          </g>
        </g>
      );
    case 'rare-empire-guardian':
      return (
        <>
          <MedallionFrame uid={uid} theme="amethyst" flames />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );
    case 'rare-celestial-achiever':
      return (
        <>
          <MedallionFrame uid={uid} theme="amethyst" />
          <CelestialOrbGlyph uid={uid} starMode />
        </>
      );
    case 'rare-dynasty-legend':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <path d="M52 72 L80 54 L108 72 Z" fill={`url(#gold-${uid})`} />
          <rect x="60" y="72" width="40" height="10" fill="#D99B34" />
          <path d="M44 92 L80 78 L116 92 Z" fill={`url(#gold-${uid})`} />
          <rect x="54" y="92" width="52" height="14" fill="#B87A1E" />
          <rect x="46" y="106" width="68" height="6" rx="2" fill={`url(#gold-${uid})`} />
        </g>
      );
    case 'rare-timeless-hero':
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" />
          <HourglassGlyph uid={uid} />
        </>
      );
    case 'rare-ultimate-emperor':
      return (
        <>
          <MedallionFrame uid={uid} theme="crimsonGold" flames laurel />
          <ImperialCrownGlyph uid={uid} grand />
        </>
      );

    /* Event Badges */
    case 'evt-anniversary':
      return (
        <g>
          <MedallionFrame uid={uid} theme="crimsonGold" laurel />
          <text
            x="80"
            y="101"
            textAnchor="middle"
            fill={`url(#gold-${uid})`}
            stroke="#FFF6CE"
            strokeWidth="1"
            fontSize="54"
            fontWeight="800"
            fontFamily="Cinzel, serif"
          >
            5
          </text>
        </g>
      );
    case 'evt-metaverse':
      return (
        <g>
          <MedallionFrame uid={uid} theme="amethyst" laurel />
          <polygon points="80,44 96,74 88,112 72,112 64,74" fill="#9E62FF" stroke="#EED6FF" strokeWidth="1.5" />
          <polygon points="56,64 68,84 62,110 50,104" fill="#5CC4FF" stroke="#D8F4FF" strokeWidth="1.2" />
          <polygon points="104,64 110,104 98,110 92,84" fill="#5CC4FF" stroke="#D8F4FF" strokeWidth="1.2" />
        </g>
      );
    case 'evt-gaming':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" laurel />
          <path d="M52 72 C52 64, 62 62, 80 62 C98 62, 108 64, 108 72 L113 94 C114 102, 104 106, 98 98 L91 90 H69 L62 98 C56 106, 46 102, 47 94 Z" fill="#92B8FF" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M62 76 V86 M57 81 H67" stroke="#182C66" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="95" cy="77" r="3" fill="#182C66" />
          <circle cx="101" cy="83" r="3" fill="#182C66" />
        </g>
      );
    case 'evt-tech-expo':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <rect x="56" y="58" width="48" height="48" rx="6" fill="#1C469E" stroke={`url(#gold-${uid})`} strokeWidth="3" />
          <rect x="68" y="70" width="24" height="24" rx="3" fill={`url(#gold-${uid})`} />
          <rect x="74" y="76" width="12" height="12" rx="1.5" fill="#122B66" />
          <g stroke={`url(#gold-${uid})`} strokeWidth="2.6" strokeLinecap="round">
            <line x1="68" y1="48" x2="68" y2="56" /><line x1="80" y1="48" x2="80" y2="56" /><line x1="92" y1="48" x2="92" y2="56" />
            <line x1="68" y1="108" x2="68" y2="116" /><line x1="80" y1="108" x2="80" y2="116" /><line x1="92" y1="108" x2="92" y2="116" />
          </g>
        </g>
      );
    case 'evt-global-summit':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" laurel />
          <circle cx="80" cy="82" r="30" fill="#1F5CC4" stroke={`url(#gold-${uid})`} strokeWidth="2.4" />
          <ellipse cx="80" cy="82" rx="14" ry="30" fill="none" stroke="#FFE296" strokeWidth="1.6" />
          <line x1="50" y1="82" x2="110" y2="82" stroke="#FFE296" strokeWidth="1.6" />
          <path d="M55 68 H105 M55 96 H105" stroke="#FFE296" strokeWidth="1.3" opacity="0.85" />
        </g>
      );

    /* Exclusive Badges */
    case 'exc-vip':
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" />
          <ImperialCrownGlyph uid={uid} vip />
        </>
      );
    case 'exc-founder':
      return (
        <g>
          <MedallionFrame uid={uid} theme="crimsonGold" flames />
          <polygon points="80,46 110,68 98,108 62,108 50,68" fill={`url(#ruby-${uid})`} stroke="#FFE296" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="80,58 96,72 90,96 70,96 64,72" fill="#FF6666" opacity="0.55" />
        </g>
      );
    case 'exc-partner':
    case 'act-contributor':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <path d="M48 82 L64 68 L80 78 L96 68 L112 82 L94 102 C88 108, 72 108, 66 102 Z" fill={`url(#gold-${uid})`} stroke="#4A2806" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M68 84 L80 94 M74 79 L86 89 M80 74 L92 84" stroke="#4A2806" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'exc-ambassador':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          {/* Winged Golden Star */}
          <path d="M38 66 C48 68, 58 76, 66 86 C54 88, 44 82, 38 66 Z" fill={`url(#gold-${uid})`} />
          <path d="M122 66 C112 68, 102 76, 94 86 C106 88, 116 82, 122 66 Z" fill={`url(#gold-${uid})`} />
          <path d="M80 50 L87 71 L109 73 L92 86 L97 108 L80 96 L63 108 L68 86 L51 73 L73 71 Z" fill={`url(#gold-${uid})`} stroke="#FFF6D2" strokeWidth="1.3" />
        </g>
      );
    case 'exc-elite-club':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <polygon points="80,44 108,82 80,120 52,82" fill="#3B8BFF" stroke={`url(#gold-${uid})`} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="80,58 95,82 80,106 65,82" fill="#9EE6FF" opacity="0.65" />
        </g>
      );

    /* Achievement, Activity, Social & Rare P2 Emblems */
    case 'ach-scholar':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <rect x="56" y="54" width="48" height="56" rx="4" fill="#1D54BA" stroke={`url(#gold-${uid})`} strokeWidth="3" />
          <rect x="50" y="50" width="60" height="9" rx="4" fill={`url(#gold-${uid})`} />
          <rect x="50" y="105" width="60" height="9" rx="4" fill={`url(#gold-${uid})`} />
          <path d="M70 72 H90 M80 68 V96 M70 84 H90" stroke="#FFF4C2" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 'ach-strategist':
    case 'p2rare-strategist':
      return (
        <g>
          <MedallionFrame uid={uid} theme="emerald" />
          <circle cx="80" cy="82" r="28" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
          <line x1="54" y1="56" x2="106" y2="108" stroke="#E4EEFA" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="106" y1="56" x2="54" y2="108" stroke="#E4EEFA" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="80" cy="82" r="8" fill={`url(#gold-${uid})`} />
        </g>
      );
    case 'ach-conqueror':
      return (
        <g>
          <MedallionFrame uid={uid} theme="crimsonGold" />
          <path d="M80 48 L108 60 V84 C108 100, 94 112, 80 118 C66 112, 52 100, 52 84 V60 Z" fill={`url(#ruby-${uid})`} stroke={`url(#gold-${uid})`} strokeWidth="3" />
          <line x1="60" y1="64" x2="100" y2="102" stroke="#FFF4C6" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="100" y1="64" x2="60" y2="102" stroke="#FFF4C6" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );
    case 'ach-innovator':
    case 'p2rare-innovator':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <circle cx="80" cy="74" r="21" fill={`url(#gold-${uid})`} stroke="#FFF7D4" strokeWidth="1.6" />
          <rect x="70" y="94" width="20" height="14" rx="4" fill="#B8C4D4" stroke="#4D5868" strokeWidth="1.4" />
          <path d="M80 62 V84 M73 73 H87" stroke="#4A2706" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 'p2rare-explorer':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <path d="M52 60 C62 56, 74 58, 80 64 C86 58, 98 56, 108 60 V104 C98 100, 86 102, 80 108 C74 102, 62 100, 52 104 Z" fill={`url(#gold-${uid})`} stroke="#4A2706" strokeWidth="1.8" />
          <line x1="80" y1="64" x2="80" y2="108" stroke="#4A2706" strokeWidth="2" />
        </g>
      );
    case 'p2rare-pioneer':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <path d="M80 48 L108 60 V84 C108 100, 94 112, 80 118 C66 112, 52 100, 52 84 V60 Z" fill="#2260D4" stroke={`url(#gold-${uid})`} strokeWidth="3.2" />
          <path d="M80 60 L92 98 L80 90 L68 98 Z" fill={`url(#gold-${uid})`} />
        </g>
      );
    case 'act-active-member':
      return (
        <g>
          <MedallionFrame uid={uid} theme="silver" />
          <line x1="54" y1="56" x2="106" y2="108" stroke={`url(#rim-${uid})`} strokeWidth="6" strokeLinecap="round" />
          <line x1="106" y1="56" x2="54" y2="108" stroke={`url(#rim-${uid})`} strokeWidth="6" strokeLinecap="round" />
          <path d="M52 98 L64 110 M108 98 L96 110" stroke={`url(#gold-${uid})`} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'act-daily-player':
      return (
        <g>
          <MedallionFrame uid={uid} theme="crimsonGold" />
          <rect x="54" y="54" width="52" height="56" rx="7" fill="#FFF7EA" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
          <rect x="54" y="54" width="52" height="16" rx="5" fill="#C92020" />
          <text x="80" y="99" textAnchor="middle" fill="#1C1410" fontSize="34" fontWeight="800" fontFamily="Inter, sans-serif">
            7
          </text>
        </g>
      );
    case 'act-event-participant':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <path d="M60 54 H100 V76 C100 88, 91 96, 80 96 C69 96, 60 88, 60 76 Z" fill={`url(#gold-${uid})`} stroke="#FFF4C4" strokeWidth="1.4" />
          <rect x="75" y="96" width="10" height="12" fill={`url(#gold-${uid})`} />
          <rect x="64" y="108" width="32" height="7" rx="3" fill={`url(#gold-${uid})`} />
        </g>
      );
    case 'act-top-player':
      return (
        <g>
          <MedallionFrame uid={uid} theme="gold" />
          <path d="M80 44 L91 69 L118 72 L97 90 L103 116 L80 102 L57 116 L63 90 L42 72 L69 69 Z" fill={`url(#gold-${uid})`} stroke="#FFF8DC" strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      );
    case 'soc-friend':
      return (
        <g>
          <MedallionFrame uid={uid} theme="amethyst" />
          <circle cx="68" cy="70" r="11" fill="#A878FF" />
          <path d="M50 104 C50 90, 58 84, 68 84 C78 84, 86 90, 86 104 Z" fill="#7D4CE0" />
          <circle cx="94" cy="74" r="9.5" fill={`url(#gold-${uid})`} />
          <path d="M78 104 C78 92, 85 87, 94 87 C103 87, 110 92, 110 104 Z" fill="#D89B38" />
        </g>
      );
    case 'soc-trusted':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <path d="M80 48 L106 58 V82 C106 98, 94 110, 80 116 C66 110, 54 98, 54 82 V58 Z" fill="#1F62D9" stroke={`url(#gold-${uid})`} strokeWidth="3" />
          <path d="M68 82 L77 91 L95 71" stroke="#FFF4C2" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    case 'soc-popular':
      return (
        <g>
          <MedallionFrame uid={uid} theme="crimsonGold" />
          <path d="M80 110 C56 94, 48 80, 48 68 C48 57, 57 50, 66 50 C73 50, 78 54, 80 60 C82 54, 87 50, 94 50 C103 50, 112 57, 112 68 C112 80, 104 94, 80 110 Z" fill={`url(#ruby-${uid})`} stroke="#FFE296" strokeWidth="2.2" />
          <path d="M80 68 L83 77 L92 80 L83 83 L80 92 L77 83 L68 80 L77 77 Z" fill="#FFF7D6" />
        </g>
      );
    case 'soc-networker':
      return (
        <g>
          <MedallionFrame uid={uid} theme="sapphire" />
          <g stroke="#7CD8FF" strokeWidth="2.4">
            <line x1="80" y1="82" x2="80" y2="54" /><line x1="80" y1="82" x2="104" y2="68" />
            <line x1="80" y1="82" x2="104" y2="96" /><line x1="80" y1="82" x2="80" y2="110" />
            <line x1="80" y1="82" x2="56" y2="96" /><line x1="80" y1="82" x2="56" y2="68" />
          </g>
          <circle cx="80" cy="82" r="9" fill={`url(#gold-${uid})`} />
          <circle cx="80" cy="54" r="5" fill="#7CD8FF" /><circle cx="104" cy="68" r="5" fill="#7CD8FF" />
          <circle cx="104" cy="96" r="5" fill="#7CD8FF" /><circle cx="80" cy="110" r="5" fill="#7CD8FF" />
          <circle cx="56" cy="96" r="5" fill="#7CD8FF" /><circle cx="56" cy="68" r="5" fill="#7CD8FF" />
        </g>
      );
    case 'soc-community-leader':
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" />
          <ImperialCrownGlyph uid={uid} />
        </>
      );
    default:
      return (
        <>
          <MedallionFrame uid={uid} theme="gold" />
          <ImperialDragonGlyph uid={uid} metal="gold" />
        </>
      );
  }
}

export function CollectibleBadgeSVG({ badgeId, frameless = false, className = 'w-full h-full' }) {
  const uid = useId().replace(/:/g, '');
  // Pick theme gradients used by MedallionFrame
  let themeKey = 'gold';
  if (badgeId === 'gen-1') themeKey = 'bronze';
  else if (badgeId === 'gen-2' || badgeId === 'rank-soldier' || badgeId === 'act-active-member') themeKey = 'silver';
  else if (['gen-4', 'leg-celestial', 'rare-empire-guardian', 'rare-celestial-achiever', 'evt-metaverse', 'soc-friend'].includes(badgeId)) themeKey = 'amethyst';
  else if (['gen-5', 'rank-emperor', 'leg-dragon', 'leg-phoenix', 'ach-legend', 'ach-conqueror', 'spc-festival-champion', 'sea-chinese-new-year', 'sea-dragon-boat', 'spc-dragon-rider', 'p2rare-conqueror', 'rare-ultimate-emperor', 'evt-anniversary', 'exc-founder', 'act-daily-player', 'soc-popular'].includes(badgeId)) themeKey = 'crimsonGold';
  else if (['sea-winter-solstice', 'ach-scholar', 'ach-innovator', 'p2rare-innovator', 'p2rare-pioneer', 'evt-gaming', 'evt-tech-expo', 'exc-elite-club', 'soc-trusted', 'soc-networker'].includes(badgeId)) themeKey = 'sapphire';
  else if (['ach-strategist', 'p2rare-strategist'].includes(badgeId)) themeKey = 'emerald';
  else if (['sea-spring', 'spc-peacekeeper'].includes(badgeId)) themeKey = 'rose';

  const t = METAL_THEMES[themeKey];
  const isSpecialSelfScaled = frameless && ['leg-dragon', 'leg-phoenix', 'leg-celestial', 'leg-imperial', 'leg-timeless'].includes(badgeId);

  return (
    <FramelessContext.Provider value={frameless}>
      <svg
        viewBox="0 0 160 160"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        className={className}
        overflow="visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={t.rim1} />
            <stop offset="48%" stopColor={t.rim2} />
            <stop offset="100%" stopColor={t.rim3} />
          </linearGradient>
          <radialGradient id={`core-${uid}`} cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor={t.core1} />
            <stop offset="100%" stopColor={t.core2} />
          </radialGradient>
          <linearGradient id={`gold-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF8D2" />
            <stop offset="46%" stopColor="#F2C15A" />
            <stop offset="100%" stopColor="#9C6014" />
          </linearGradient>
          <radialGradient id={`flame-${uid}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFEA92" />
            <stop offset="48%" stopColor="#FF7A1C" />
            <stop offset="100%" stopColor="#9E140B" />
          </radialGradient>
          <radialGradient id={`ruby-${uid}`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FF8E8E" />
            <stop offset="48%" stopColor="#D61E24" />
            <stop offset="100%" stopColor="#5C070B" />
          </radialGradient>
          <radialGradient id={`nebula-${uid}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#72E6FF" />
            <stop offset="48%" stopColor="#7A32E6" />
            <stop offset="100%" stopColor="#1E0942" />
          </radialGradient>
        </defs>
        <g transform={frameless && !isSpecialSelfScaled ? 'translate(80, 82) scale(1.38) translate(-80, -82)' : undefined}>
          <BadgeCoreArtwork badgeId={badgeId} uid={uid} frameless={frameless} />
        </g>
      </svg>
    </FramelessContext.Provider>
  );
}

/**
 * Clean Unobstructed High-Detail Showcase Badge for Page 3 Pedestal.
 * Strips all outer circular rims & fake crowns — displays ONLY the crisp sculpted
 * collectible emblem floating in front of Page 3's volumetric divine light effects!
 */
export function HeroPedestalBadgeSVG({ badgeId, className = 'w-full h-full' }) {
  return <CollectibleBadgeSVG badgeId={badgeId} frameless={true} className={className} />;
}
