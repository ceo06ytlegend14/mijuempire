import React, { useId } from 'react';

const PALETTES = {
  bronze: {
    rimLight: '#F3C89B',
    rimMid: '#B87333',
    rimDark: '#5A3114',
    coreTop: '#3A1E10',
    coreBottom: '#160B06',
    accent: '#E8A568',
    glow: 'rgba(205, 133, 63, 0.45)',
  },
  silver: {
    rimLight: '#F8FBFF',
    rimMid: '#A8B6C8',
    rimDark: '#475466',
    coreTop: '#1E2734',
    coreBottom: '#0B1017',
    accent: '#D6E4F5',
    glow: 'rgba(176, 204, 238, 0.45)',
  },
  gold: {
    rimLight: '#FFF6C9',
    rimMid: '#E6B24A',
    rimDark: '#7C4B12',
    coreTop: '#351C0B',
    coreBottom: '#120804',
    accent: '#FFE084',
    glow: 'rgba(242, 186, 68, 0.55)',
  },
  amethyst: {
    rimLight: '#F2D8FF',
    rimMid: '#A66AE8',
    rimDark: '#3F1B6E',
    coreTop: '#26103D',
    coreBottom: '#0E0518',
    accent: '#D8A6FF',
    glow: 'rgba(176, 108, 255, 0.55)',
  },
  crimson: {
    rimLight: '#FFE7B3',
    rimMid: '#E88B2D',
    rimDark: '#7B1A0D',
    coreTop: '#4A0E0A',
    coreBottom: '#170403',
    accent: '#FF6B3D',
    glow: 'rgba(244, 92, 42, 0.65)',
  },
  jade: {
    rimLight: '#D8FFF0',
    rimMid: '#48B88E',
    rimDark: '#13543E',
    coreTop: '#0F3328',
    coreBottom: '#061510',
    accent: '#7FF2C4',
    glow: 'rgba(72, 212, 158, 0.5)',
  },
  phoenix: {
    rimLight: '#FFF0C2',
    rimMid: '#F07C3A',
    rimDark: '#821D12',
    coreTop: '#45110A',
    coreBottom: '#180504',
    accent: '#FFB347',
    glow: 'rgba(255, 134, 52, 0.6)',
  },
  sapphire: {
    rimLight: '#DCF2FF',
    rimMid: '#5BA4E6',
    rimDark: '#1A4478',
    coreTop: '#102646',
    coreBottom: '#071122',
    accent: '#8DD0FF',
    glow: 'rgba(92, 174, 248, 0.52)',
  },
};

function getPaletteKey(badge) {
  const id = badge?.id || '';
  if (id === 'gen-1' || id === 'rank-commoner' || id === 'rank-soldier') return 'bronze';
  if (id === 'gen-2' || id === 'rank-officer' || id === 'soc-friend' || id === 'act-active-member') return 'silver';
  if (id === 'gen-4' || id === 'leg-celestial' || id === 'evt-metaverse' || id === 'rare-celestial-achiever') return 'amethyst';
  if (
    id === 'gen-5' ||
    id === 'rank-emperor' ||
    id === 'rare-ultimate-emperor' ||
    id === 'leg-dragon' ||
    id === 'sea-chinese-new-year' ||
    id === 'ach-conqueror' ||
    id === 'p2rare-conqueror'
  ) {
    return 'crimson';
  }
  if (
    id === 'leg-phoenix' ||
    id === 'spc-festival-champion' ||
    id === 'sea-mid-autumn' ||
    id === 'evt-anniversary'
  ) {
    return 'phoenix';
  }
  if (
    id === 'spc-peacekeeper' ||
    id === 'spc-balance-master' ||
    id === 'spc-harmony-hero' ||
    id === 'sea-spring' ||
    id === 'soc-community-leader'
  ) {
    return 'jade';
  }
  if (
    id === 'ach-scholar' ||
    id === 'ach-innovator' ||
    id === 'p2rare-innovator' ||
    id === 'p2rare-explorer' ||
    id === 'evt-tech-expo' ||
    id === 'evt-global-summit' ||
    id === 'sea-winter-solstice'
  ) {
    return 'sapphire';
  }
  return 'gold';
}

function getMotifType(badge) {
  const id = badge?.id || '';
  if (id.startsWith('gen-')) return 'generation';
  if (
    id === 'leg-dragon' ||
    id === 'spc-dragon-rider' ||
    id === 'sea-dragon-boat' ||
    id === 'rare-dynasty-legend' ||
    id === 'evt-gaming'
  ) {
    return 'dragon';
  }
  if (
    id === 'leg-phoenix' ||
    id === 'spc-festival-champion' ||
    id === 'sea-mid-autumn' ||
    id === 'sea-chinese-new-year' ||
    id === 'spc-harmony-hero'
  ) {
    return 'phoenix';
  }
  if (
    id === 'rank-emperor' ||
    id === 'rare-ultimate-emperor' ||
    id === 'leg-imperial' ||
    id === 'rank-duke' ||
    id === 'exc-founder' ||
    id === 'exc-vip' ||
    id === 'exc-elite-club'
  ) {
    return 'emperor';
  }
  if (
    id.startsWith('rank-') ||
    id === 'ach-conqueror' ||
    id === 'p2rare-conqueror' ||
    id === 'rare-empire-guardian'
  ) {
    return 'martial';
  }
  if (id === 'spc-balance-master' || id === 'spc-peacekeeper' || id === 'sea-spring') {
    return 'harmony';
  }
  if (
    id === 'leg-celestial' ||
    id === 'leg-timeless' ||
    id === 'rare-celestial-achiever' ||
    id === 'rare-timeless-hero' ||
    id === 'evt-metaverse' ||
    id === 'sea-winter-solstice'
  ) {
    return 'celestial';
  }
  if (id.startsWith('soc-') || id === 'exc-partner' || id === 'exc-ambassador') {
    return 'dynasty-crest';
  }
  return 'imperial-seal';
}

function MedallionDefs({ uid, palette }) {
  return (
    <defs>
      <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={palette.rimLight} />
        <stop offset="45%" stopColor={palette.rimMid} />
        <stop offset="100%" stopColor={palette.rimDark} />
      </linearGradient>
      <linearGradient id={`${uid}-metal`} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#FFF8DC" />
        <stop offset="38%" stopColor={palette.rimLight} />
        <stop offset="72%" stopColor={palette.rimMid} />
        <stop offset="100%" stopColor={palette.rimDark} />
      </linearGradient>
      <radialGradient id={`${uid}-core`} cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor={palette.coreTop} />
        <stop offset="100%" stopColor={palette.coreBottom} />
      </radialGradient>
      <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={palette.accent} stopOpacity="0.48" />
        <stop offset="65%" stopColor={palette.rimMid} stopOpacity="0.14" />
        <stop offset="100%" stopColor={palette.rimDark} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function ImperialFrame({ uid, palette, variant = 'octagon' }) {
  return (
    <g>
      <circle cx="50" cy="50" r="49" fill={`url(#${uid}-aura)`} />
      {variant === 'octagon' ? (
        <>
          {/* Outer beveled imperial octagon */}
          <polygon
            points="31.5,3 68.5,3 97,31.5 97,68.5 68.5,97 31.5,97 3,68.5 3,31.5"
            fill={`url(#${uid}-rim)`}
            stroke={palette.rimLight}
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <polygon
            points="34.5,8.5 65.5,8.5 91.5,34.5 91.5,65.5 65.5,91.5 34.5,91.5 8.5,65.5 8.5,34.5"
            fill={`url(#${uid}-core)`}
            stroke={palette.rimMid}
            strokeWidth="1.4"
          />
          {/* Corner imperial rivets */}
          {[
            [34.5, 8.5],
            [65.5, 8.5],
            [91.5, 34.5],
            [91.5, 65.5],
            [65.5, 91.5],
            [34.5, 91.5],
            [8.5, 65.5],
            [8.5, 34.5],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.6" fill={palette.rimLight} opacity="0.88" />
          ))}
        </>
      ) : (
        <>
          {/* Circular imperial medallion */}
          <circle
            cx="50"
            cy="50"
            r="46"
            fill={`url(#${uid}-rim)`}
            stroke={palette.rimLight}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <circle
            cx="50"
            cy="50"
            r="39.5"
            fill={`url(#${uid}-core)`}
            stroke={palette.rimMid}
            strokeWidth="1.4"
          />
          {/* Cardinal cloud lugs */}
          <circle cx="50" cy="5.5" r="2.3" fill={palette.rimLight} />
          <circle cx="50" cy="94.5" r="2.3" fill={palette.rimLight} />
          <circle cx="5.5" cy="50" r="2.3" fill={palette.rimLight} />
          <circle cx="94.5" cy="50" r="2.3" fill={palette.rimLight} />
        </>
      )}
      {/* Inner etched rune ring */}
      <circle
        cx="50"
        cy="50"
        r="34.5"
        fill="none"
        stroke={palette.rimLight}
        strokeOpacity="0.28"
        strokeWidth="0.9"
        strokeDasharray="3 2.5"
      />
    </g>
  );
}

function DragonArtwork({ uid, palette }) {
  return (
    <g>
      {/* Flaming pearl at center-top */}
      <circle cx="50" cy="36" r="5.5" fill={palette.accent} opacity="0.92" />
      <circle cx="50" cy="36" r="3" fill="#FFFBE0" />
      <path
        d="M50 24C52 27.5 54 29 53 32C51.5 30 50.5 30 50 28C49.5 30 48.5 30 47 32C46 29 48 27.5 50 24Z"
        fill={palette.rimLight}
      />
      {/* Coiled Imperial Dragon Body */}
      <path
        d="M27 59C21 49 23 34 34 27C39 24 44 23 47 25C41 28 37 33 37 39C37 44 41 47 45 47C42 52 44 58 51 60C58 62 65 57 67 50C69 43 66 35 60 31C67 31 74 37 76 46C78 56 72 68 60 72C49 76 34 71 27 59Z"
        fill={`url(#${uid}-metal)`}
        stroke={palette.rimDark}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Dragon Head + Horns + Whiskers */}
      <path
        d="M35 28L28 21L33 25L31 18L36 24L41 22L38 28Z"
        fill={palette.rimLight}
      />
      <path
        d="M29 36C25 36 22 39 20 42C24 41 27 40 31 40Z"
        fill={palette.accent}
      />
      {/* Dorsal spines */}
      <path
        d="M65 34L71 31L68 37M72 42L79 41L74 46M73 53L80 55L73 57M66 64L71 69L63 67M49 71L50 78L44 72"
        fill={palette.rimLight}
        opacity="0.9"
      />
      {/* Claws */}
      <path
        d="M36 62L30 68M39 64L35 71M59 54L64 59"
        stroke={palette.rimLight}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
}

function PhoenixArtwork({ uid, palette }) {
  return (
    <g>
      {/* Solar halo behind phoenix */}
      <circle cx="50" cy="43" r="14" fill={palette.accent} opacity="0.22" />
      <circle cx="50" cy="43" r="10" fill="none" stroke={palette.rimLight} strokeOpacity="0.45" strokeWidth="1" />
      {/* Sweeping Fenghuang Wings */}
      <path
        d="M50 48C42 40 28 31 20 34C24 40 28 43 34 45C27 46 22 49 20 53C27 53 34 51 41 51Z"
        fill={`url(#${uid}-metal)`}
      />
      <path
        d="M50 48C58 40 72 31 80 34C76 40 72 43 66 45C73 46 78 49 80 53C73 53 66 51 59 51Z"
        fill={`url(#${uid}-metal)`}
      />
      {/* Crested Head & Body */}
      <path
        d="M50 23C53 27 54 31 52 36L54 54L50 61L46 54L48 36C46 31 47 27 50 23Z"
        fill={`url(#${uid}-metal)`}
        stroke={palette.rimDark}
        strokeWidth="0.7"
      />
      <path d="M50 23L46 18M50 23L50 17M50 23L54 18" stroke={palette.rimLight} strokeWidth="1.3" strokeLinecap="round" />
      {/* Three Flowing Tail Plumes */}
      <path
        d="M50 59C46 66 39 71 34 77C40 75 45 70 48 64M50 60C50 68 50 74 50 80C52 74 52 68 52 60M50 59C54 66 61 71 66 77C60 75 55 70 52 64"
        fill={palette.accent}
        stroke={palette.rimLight}
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </g>
  );
}

function EmperorArtwork({ uid, palette }) {
  return (
    <g>
      {/* Imperial 5-Peak Sovereign Crown */}
      <path
        d="M23 44L30 56H70L77 44L64 49L57 32L50 45L43 32L36 49L23 44Z"
        fill={`url(#${uid}-metal)`}
        stroke={palette.rimDark}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Central Dragon Pearl & Crown Jewels */}
      <circle cx="50" cy="26" r="3.5" fill={palette.accent} stroke="#FFF8D6" strokeWidth="1" />
      <circle cx="43" cy="30" r="2.1" fill="#FFF8D6" />
      <circle cx="57" cy="30" r="2.1" fill="#FFF8D6" />
      <circle cx="23" cy="42" r="2.2" fill={palette.rimLight} />
      <circle cx="77" cy="42" r="2.2" fill={palette.rimLight} />
      {/* Crown Band */}
      <rect x="29" y="57.5" width="42" height="6.5" rx="2.5" fill={`url(#${uid}-metal)`} />
      <circle cx="50" cy="60.8" r="2.2" fill={palette.accent} />
      {/* Imperial Jade Seal Base */}
      <path
        d="M34 67H66L69 73H31L34 67Z"
        fill={palette.rimMid}
        stroke={palette.rimLight}
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />
    </g>
  );
}

function GenerationArtwork({ uid, palette, genNumber }) {
  const numerals = {
    'gen-1': 'I',
    'gen-2': 'II',
    'gen-3': 'III',
    'gen-4': 'IV',
    'gen-5': 'V+',
  };
  const label = numerals[genNumber] || 'I';

  return (
    <g>
      {/* Pagoda Roof Canopy */}
      <path
        d="M24 36C34 32 42 27 50 21C58 27 66 32 76 36C70 39 66 39 63 39H37C34 39 30 39 24 36Z"
        fill={`url(#${uid}-metal)`}
        stroke={palette.rimDark}
        strokeWidth="0.8"
      />
      <path d="M50 15L53 22H47L50 15Z" fill={palette.rimLight} />
      {/* Dynasty Pillar Plaque */}
      <rect
        x="32"
        y="40"
        width="36"
        height="26"
        rx="4"
        fill={palette.coreBottom}
        stroke={`url(#${uid}-metal)`}
        strokeWidth="2"
      />
      <text
        x="50"
        y="58.5"
        textAnchor="middle"
        fill={`url(#${uid}-metal)`}
        fontSize={label.length > 2 ? '16' : '18'}
        fontWeight="800"
        fontFamily="Cinzel, Georgia, serif"
        letterSpacing="0.5"
      >
        {label}
      </text>
      {/* Imperial Terrace */}
      <path d="M26 68H74L78 73H22L26 68Z" fill={`url(#${uid}-metal)`} />
    </g>
  );
}

function MartialArtwork({ uid, palette }) {
  return (
    <g>
      {/* Crossed Imperial Halberds / Blades */}
      <path
        d="M27 72L69 26L73 30L31 76Z"
        fill={`url(#${uid}-metal)`}
      />
      <path
        d="M73 72L31 26L27 30L69 76Z"
        fill={`url(#${uid}-metal)`}
      />
      {/* Central Imperial Shield */}
      <path
        d="M35 32H65V50C65 61 57.5 69 50 73C42.5 69 35 61 35 50V32Z"
        fill={palette.coreTop}
        stroke={`url(#${uid}-metal)`}
        strokeWidth="2.4"
      />
      <path
        d="M50 38L54 47L63 48L56 54L58 63L50 58L42 63L44 54L37 48L46 47L50 38Z"
        fill={`url(#${uid}-metal)`}
      />
    </g>
  );
}

function HarmonyArtwork({ uid, palette }) {
  return (
    <g>
      {/* Lotus Petals */}
      <path
        d="M50 24C56 32 58 41 50 52C42 41 44 32 50 24Z"
        fill={`url(#${uid}-metal)`}
      />
      <path
        d="M50 52C38 47 30 39 27 30C36 31 44 37 50 52Z"
        fill={`url(#${uid}-metal)`}
        opacity="0.9"
      />
      <path
        d="M50 52C62 47 70 39 73 30C64 31 56 37 50 52Z"
        fill={`url(#${uid}-metal)`}
        opacity="0.9"
      />
      {/* Taiji Harmony Core */}
      <circle cx="50" cy="60" r="11.5" fill={palette.coreBottom} stroke={`url(#${uid}-metal)`} strokeWidth="1.8" />
      <path
        d="M50 48.5A11.5 11.5 0 0 1 50 71.5A5.75 5.75 0 0 1 50 60A5.75 5.75 0 0 0 50 48.5Z"
        fill={`url(#${uid}-metal)`}
      />
      <circle cx="50" cy="54.2" r="1.8" fill={palette.coreBottom} />
      <circle cx="50" cy="65.8" r="1.8" fill={palette.rimLight} />
    </g>
  );
}

function CelestialArtwork({ uid, palette }) {
  return (
    <g>
      {/* Astrolabe Rings */}
      <circle cx="50" cy="50" r="22" fill="none" stroke={`url(#${uid}-metal)`} strokeWidth="1.8" />
      <ellipse cx="50" cy="50" rx="22" ry="9" transform="rotate(-28 50 50)" fill="none" stroke={palette.accent} strokeWidth="1.2" />
      <ellipse cx="50" cy="50" rx="22" ry="9" transform="rotate(28 50 50)" fill="none" stroke={palette.accent} strokeWidth="1.2" />
      {/* Eight-Point Celestial Star */}
      <path
        d="M50 24L54.5 44.5L75 50L54.5 55.5L50 76L45.5 55.5L25 50L45.5 44.5L50 24Z"
        fill={`url(#${uid}-metal)`}
      />
      <circle cx="50" cy="50" r="4" fill="#FFFBE6" />
    </g>
  );
}

function DynastyCrestArtwork({ uid, palette }) {
  return (
    <g>
      {/* Twin Cloud Scrolls & Imperial Knot */}
      <path
        d="M50 24L68 38L62 66L50 74L38 66L32 38L50 24Z"
        fill={palette.coreTop}
        stroke={`url(#${uid}-metal)`}
        strokeWidth="2.2"
      />
      <path
        d="M50 32L59 44L50 64L41 44L50 32Z"
        fill={`url(#${uid}-metal)`}
      />
      <circle cx="50" cy="45" r="4" fill={palette.coreBottom} stroke={palette.rimLight} strokeWidth="1.2" />
      <path
        d="M25 46C22 41 26 36 31 38M75 46C78 41 74 36 69 38"
        stroke={palette.accent}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  );
}

function ImperialSealArtwork({ uid, palette }) {
  return (
    <g>
      {/* Hexagonal Imperial Seal + Flame Crest */}
      <polygon
        points="50,24 70,35 70,61 50,74 30,61 30,35"
        fill={palette.coreTop}
        stroke={`url(#${uid}-metal)`}
        strokeWidth="2"
      />
      <path
        d="M50 31L55 43L67 45L58 53L60 65L50 59L40 65L42 53L33 45L45 43L50 31Z"
        fill={`url(#${uid}-metal)`}
      />
      <circle cx="50" cy="49" r="3.5" fill={palette.accent} />
    </g>
  );
}

export function BadgeEmblem({ badge, className = 'w-full h-full' }) {
  const uid = useId().replace(/:/g, '');
  const paletteKey = getPaletteKey(badge);
  const palette = PALETTES[paletteKey] || PALETTES.gold;
  const motif = getMotifType(badge);
  const isLocked = badge && badge.earned === false;

  const frameVariant =
    motif === 'generation' || motif === 'martial' || motif === 'imperial-seal'
      ? 'octagon'
      : 'circle';

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      overflow="visible"
      fill="none"
      className={`${className} ${isLocked ? 'opacity-55 saturate-50' : ''}`}
      role="img"
      aria-label={badge?.name || 'Imperial Badge'}
    >
      <MedallionDefs uid={uid} palette={palette} />
      <ImperialFrame uid={uid} palette={palette} variant={frameVariant} />

      {motif === 'generation' && (
        <GenerationArtwork uid={uid} palette={palette} genNumber={badge?.id} />
      )}
      {motif === 'dragon' && <DragonArtwork uid={uid} palette={palette} />}
      {motif === 'phoenix' && <PhoenixArtwork uid={uid} palette={palette} />}
      {motif === 'emperor' && <EmperorArtwork uid={uid} palette={palette} />}
      {motif === 'martial' && <MartialArtwork uid={uid} palette={palette} />}
      {motif === 'harmony' && <HarmonyArtwork uid={uid} palette={palette} />}
      {motif === 'celestial' && <CelestialArtwork uid={uid} palette={palette} />}
      {motif === 'dynasty-crest' && <DynastyCrestArtwork uid={uid} palette={palette} />}
      {motif === 'imperial-seal' && <ImperialSealArtwork uid={uid} palette={palette} />}
    </svg>
  );
}
