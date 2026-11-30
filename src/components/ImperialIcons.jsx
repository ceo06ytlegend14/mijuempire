import React from 'react';

const GoldDefs = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFF5C8" />
      <stop offset="48%" stopColor="#EBBF5E" />
      <stop offset="100%" stopColor="#A97024" />
    </linearGradient>
  </defs>
);

export function PagodaIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 64 52" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="pagodaGold" />
      {/* Spire */}
      <path d="M32 3L34.5 9H29.5L32 3Z" fill="url(#pagodaGold)" />
      {/* Top roof */}
      <path
        d="M17 17C22 15 26 12 32 9C38 12 42 15 47 17C44 19 42 19 41 19H23C22 19 20 19 17 17Z"
        fill="url(#pagodaGold)"
      />
      {/* Upper hall */}
      <rect x="24" y="20" width="16" height="5" rx="0.8" fill="url(#pagodaGold)" opacity="0.92" />
      <rect x="27" y="21.2" width="2.2" height="2.8" fill="#1b1109" />
      <rect x="31" y="21.2" width="2.2" height="2.8" fill="#1b1109" />
      <rect x="35" y="21.2" width="2.2" height="2.8" fill="#1b1109" />
      {/* Middle sweeping roof */}
      <path
        d="M10 29C17 27 22 25 32 24C42 25 47 27 54 29C50 31.8 47 32 45 32H19C17 32 14 31.8 10 29Z"
        fill="url(#pagodaGold)"
      />
      {/* Lower hall */}
      <rect x="19" y="33" width="26" height="8" rx="0.8" fill="url(#pagodaGold)" opacity="0.94" />
      <rect x="22" y="34.8" width="3" height="5.2" fill="#1b1109" />
      <rect x="27.5" y="34.8" width="3" height="5.2" fill="#1b1109" />
      <rect x="33.5" y="34.8" width="3" height="5.2" fill="#1b1109" />
      <rect x="39" y="34.8" width="3" height="5.2" fill="#1b1109" />
      {/* Base terrace */}
      <path d="M12 42.5H52L55 46H9L12 42.5Z" fill="url(#pagodaGold)" />
      <rect x="7" y="47" width="50" height="2.6" rx="1.3" fill="url(#pagodaGold)" opacity="0.85" />
    </svg>
  );
}

export function CrownIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="crownGold" />
      <path
        d="M5 13L13.5 22L24 8L34.5 22L43 13L38.5 31H9.5L5 13Z"
        fill="url(#crownGold)"
        stroke="#FFF4C6"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="11" r="2.4" fill="#FFF3C0" />
      <circle cx="24" cy="6" r="2.8" fill="#FFF3C0" />
      <circle cx="43" cy="11" r="2.4" fill="#FFF3C0" />
      <circle cx="15.5" cy="16" r="1.6" fill="#FFE69A" />
      <circle cx="32.5" cy="16" r="1.6" fill="#FFE69A" />
      <rect x="9.5" y="33" width="29" height="4" rx="2" fill="url(#crownGold)" />
    </svg>
  );
}

export function TrophyGoldIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="trophyGold" />
      <path
        d="M12 7H32V18C32 23.8 27.6 28.4 22 28.4C16.4 28.4 12 23.8 12 18V7Z"
        fill="url(#trophyGold)"
      />
      <path
        d="M12 10H6.5C6.5 16.2 9.2 20.5 13.5 21.5"
        stroke="url(#trophyGold)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M32 10H37.5C37.5 16.2 34.8 20.5 30.5 21.5"
        stroke="url(#trophyGold)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <rect x="19.5" y="28" width="5" height="6.5" fill="url(#trophyGold)" />
      <path d="M13 36.5C13 35.1 14.1 34 15.5 34H28.5C29.9 34 31 35.1 31 36.5V38.5H13V36.5Z" fill="url(#trophyGold)" />
    </svg>
  );
}

export function BoltGoldIcon({ className = 'w-6 h-7' }) {
  return (
    <svg viewBox="0 0 32 42" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="boltGold" />
      <path
        d="M19.5 3L5.5 22.5H15.5L12.5 39L26.5 19H16.5L19.5 3Z"
        fill="url(#boltGold)"
        stroke="#FFF4C2"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UsersGoldIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 46 38" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="usersGold" />
      {/* Left person */}
      <circle cx="11.5" cy="14" r="4.5" fill="url(#usersGold)" opacity="0.86" />
      <path d="M4 29C4 24.4 7.3 21 11.5 21C14 21 16.2 22.2 17.5 24" fill="url(#usersGold)" opacity="0.82" />
      {/* Right person */}
      <circle cx="34.5" cy="14" r="4.5" fill="url(#usersGold)" opacity="0.86" />
      <path d="M42 29C42 24.4 38.7 21 34.5 21C32 21 29.8 22.2 28.5 24" fill="url(#usersGold)" opacity="0.82" />
      {/* Center person */}
      <circle cx="23" cy="11.5" r="5.8" fill="url(#usersGold)" />
      <path d="M12.5 31.5C12.5 25.5 17.2 20.8 23 20.8C28.8 20.8 33.5 25.5 33.5 31.5H12.5Z" fill="url(#usersGold)" />
    </svg>
  );
}

export function StarGoldIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 42 42" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="starGold" />
      <path
        d="M21 4L26.1 14.6L37.8 16.2L29.3 24.4L31.4 36L21 30.4L10.6 36L12.7 24.4L4.2 16.2L15.9 14.6L21 4Z"
        fill="url(#starGold)"
        stroke="#FFF4C2"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DiamondGoldIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 44 40" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="diamondGold" />
      <path
        d="M11 6H33L40 16L22 36L4 16L11 6Z"
        fill="url(#diamondGold)"
        stroke="#FFF4C8"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path d="M4 16H40M11 6L15 16L22 36M33 6L29 16L22 36M22 6L15 16M22 6L29 16" stroke="#3a230b" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function VerifiedCheckIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Verified">
      <circle cx="12" cy="12" r="10.5" fill="#1D9BF0" />
      <path
        d="M8 12.4L10.8 15.2L16.4 9.2"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PurpleDiamondIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 44 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="purpleGem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4B8FF" />
          <stop offset="45%" stopColor="#B84DFF" />
          <stop offset="100%" stopColor="#5D16B8" />
        </linearGradient>
      </defs>
      <path d="M11 6H33L40 16L22 36L4 16L11 6Z" fill="url(#purpleGem)" stroke="#F7D0FF" strokeWidth="1" strokeLinejoin="round" />
      <path d="M4 16H40M11 6L15 16L22 36M33 6L29 16L22 36M22 6L15 16M22 6L29 16" stroke="#2d0959" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}

export function BlueDiamondIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 44 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="blueGem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8F0FF" />
          <stop offset="45%" stopColor="#3B8BFF" />
          <stop offset="100%" stopColor="#1438B8" />
        </linearGradient>
      </defs>
      <path d="M11 6H33L40 16L22 36L4 16L11 6Z" fill="url(#blueGem)" stroke="#D4F6FF" strokeWidth="1" strokeLinejoin="round" />
      <path d="M4 16H40M11 6L15 16L22 36M33 6L29 16L22 36M22 6L15 16M22 6L29 16" stroke="#0b1d5e" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function SnowflakeIceIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="iceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6FBFF" />
          <stop offset="50%" stopColor="#6CD4FF" />
          <stop offset="100%" stopColor="#267BFF" />
        </linearGradient>
      </defs>
      <g stroke="url(#iceGrad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4V40M4 22H40M9.3 9.3L34.7 34.7M34.7 9.3L9.3 34.7" />
        <path d="M17 8L22 12L27 8M17 36L22 32L27 36M8 17L12 22L8 27M36 17L32 22L36 27" strokeWidth="1.9" />
      </g>
      <circle cx="22" cy="22" r="3" fill="#E6FBFF" />
    </svg>
  );
}

export function GiftGoldIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="giftGold" />
      <rect x="6" y="15" width="32" height="7" rx="1.8" fill="url(#giftGold)" />
      <rect x="9" y="23.5" width="26" height="15.5" rx="2" fill="url(#giftGold)" opacity="0.92" />
      <rect x="19.5" y="15" width="5" height="24" fill="#3a2209" opacity="0.55" />
      <path d="M22 15C22 15 15 15 13 11.2C11.5 8.5 14 6.5 16.5 7.8C19.5 9.2 22 15 22 15Z" stroke="url(#giftGold)" strokeWidth="2.6" fill="none" />
      <path d="M22 15C22 15 29 15 31 11.2C32.5 8.5 30 6.5 27.5 7.8C24.5 9.2 22 15 22 15Z" stroke="url(#giftGold)" strokeWidth="2.6" fill="none" />
    </svg>
  );
}

export function DragonMiniIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="dragonMiniGold" />
      <path
        d="M6 19C6 13.5 9.5 8 15 6.5C18.5 5.5 22 7 22.5 10C23 13 19.5 14.5 17 13.5C15 12.7 15.5 10.5 17.5 10.5M9 12L5.5 10.5M11.5 9L9 6.5M14 21C17.5 21 20.5 19 22 16"
        stroke="url(#dragonMiniGold)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13.5" cy="11.5" r="1.2" fill="#FFF3BD" />
    </svg>
  );
}

export function OrnamentalFlourish({ className = 'w-44 h-4' }) {
  return (
    <svg viewBox="0 0 200 18" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="flourishGold" />
      <path
        d="M6 9H78C86 9 91 3 100 3C109 3 114 9 122 9H194"
        stroke="url(#flourishGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M84 9C90 9 94 14 100 14C106 14 110 9 116 9"
        stroke="url(#flourishGold)"
        strokeWidth="1.1"
        opacity="0.85"
      />
      <path d="M100 5L103.5 8.5L100 12L96.5 8.5L100 5Z" fill="#FFF2B8" />
      <circle cx="6" cy="9" r="2" fill="#E6BA60" />
      <circle cx="194" cy="9" r="2" fill="#E6BA60" />
    </svg>
  );
}

export function CategoryHeaderIcon({ type, className = 'w-7 h-7' }) {
  switch (type) {
    case 'pagoda':
      return <PagodaIcon className={className} />;
    case 'crown':
      return <CrownIcon className={className} />;
    case 'trophy':
      return <TrophyGoldIcon className={className} />;
    case 'bolt':
      return <BoltGoldIcon className={className} />;
    case 'users':
      return <UsersGoldIcon className={className} />;
    case 'star':
      return <StarGoldIcon className={className} />;
    case 'diamond':
      return <DiamondGoldIcon className={className} />;
    case 'purple-diamond':
      return <PurpleDiamondIcon className={className} />;
    case 'blue-diamond':
      return <BlueDiamondIcon className={className} />;
    case 'snowflake':
      return <SnowflakeIceIcon className={className} />;
    case 'gift':
      return <GiftGoldIcon className={className} />;
    default:
      return <StarGoldIcon className={className} />;
  }
}

/* Sculpted Gilded Imperial Seal Hamburger Menu Icon */
export function ImperialMenuIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 28 24" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="menuBarGold" />
      {/* Top imperial bar with tapered ends */}
      <path d="M3 4.5L5.5 3H22.5L25 4.5L22.5 6H5.5L3 4.5Z" fill="url(#menuBarGold)" />
      {/* Center scepter bar with diamond imperial seal */}
      <path d="M2 12L4.5 10.5H10.5L14 8.5L17.5 10.5H23.5L26 12L23.5 13.5H17.5L14 15.5L10.5 13.5H4.5L2 12Z" fill="url(#menuBarGold)" />
      <circle cx="14" cy="12" r="1.3" fill="#2b1707" />
      {/* Bottom imperial bar with tapered ends */}
      <path d="M3 19.5L5.5 18H22.5L25 19.5L22.5 21H5.5L3 19.5Z" fill="url(#menuBarGold)" />
    </svg>
  );
}

/* Crimson Ruby Faceted Diamond Icon (Page 3 Rarity Pill) */
export function RubyDiamondIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 44 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rubyGemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB0B0" />
          <stop offset="42%" stopColor="#E6262E" />
          <stop offset="100%" stopColor="#6E0710" />
        </linearGradient>
      </defs>
      <path d="M11 6H33L40 16L22 36L4 16L11 6Z" fill="url(#rubyGemGrad)" stroke="#FFC9C9" strokeWidth="1" strokeLinejoin="round" />
      <path d="M4 16H40M11 6L15 16L22 36M33 6L29 16L22 36M22 6L15 16M22 6L29 16" stroke="#3c0408" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}

/* Fiery Orb Emblem Icon (Page 3 Legendary Pill) */
export function FieryOrbIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="fieryOrb" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF7C8" />
          <stop offset="45%" stopColor="#FF9B24" />
          <stop offset="100%" stopColor="#B81C12" />
        </radialGradient>
      </defs>
      <circle cx="14" cy="14" r="10.5" fill="url(#fieryOrb)" stroke="#FFD87A" strokeWidth="1.2" />
      <path d="M14 6.5L16.2 11.8L21.5 14L16.2 16.2L14 21.5L11.8 16.2L6.5 14L11.8 11.8L14 6.5Z" fill="#FFF7D6" />
    </svg>
  );
}

/* Golden Padlock Icon */
export function GoldLockIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 28 30" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="lockGold" />
      <path d="M8.5 13V9.5C8.5 6.4 11 4 14 4C17 4 19.5 6.4 19.5 9.5V13" stroke="url(#lockGold)" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="5" y="13" width="18" height="13.5" rx="3" fill="url(#lockGold)" />
      <circle cx="14" cy="18.5" r="2" fill="#231407" />
      <rect x="13" y="19.5" width="2" height="3.8" rx="1" fill="#231407" />
    </svg>
  );
}

/* Golden Calendar Icon */
export function GoldCalendarIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 30 30" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="calGold" />
      <rect x="4" y="6.5" width="22" height="19.5" rx="3" fill="url(#calGold)" />
      <rect x="4" y="6.5" width="22" height="6" rx="2.5" fill="#B5741E" />
      <rect x="9" y="3.5" width="2.6" height="5.5" rx="1.3" fill="#FFF3C2" />
      <rect x="18.4" y="3.5" width="2.6" height="5.5" rx="1.3" fill="#FFF3C2" />
      <rect x="8.5" y="15.5" width="3" height="2.6" rx="0.6" fill="#291708" />
      <rect x="13.5" y="15.5" width="3" height="2.6" rx="0.6" fill="#291708" />
      <rect x="18.5" y="15.5" width="3" height="2.6" rx="0.6" fill="#291708" />
      <rect x="8.5" y="20" width="3" height="2.6" rx="0.6" fill="#291708" />
      <rect x="13.5" y="20" width="3" height="2.6" rx="0.6" fill="#291708" />
    </svg>
  );
}

/* Sculpted 3D-style Imperial Avatar Crown with Crimson Jewel */
export function ImperialAvatarCrown({ className = 'w-14 h-11' }) {
  return (
    <svg viewBox="0 0 64 50" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="impCrownGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8D6" />
          <stop offset="40%" stopColor="#F5C963" />
          <stop offset="78%" stopColor="#C9892A" />
          <stop offset="100%" stopColor="#8A5212" />
        </linearGradient>
        <radialGradient id="impCrownRuby" cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FF7B7B" />
          <stop offset="55%" stopColor="#C91D1D" />
          <stop offset="100%" stopColor="#5C0808" />
        </radialGradient>
      </defs>
      {/* Back tines */}
      <path
        d="M15 26L20 12L28 24L32 7L36 24L44 12L49 26H15Z"
        fill="#A46B1E"
        opacity="0.85"
      />
      {/* Main crown silhouette */}
      <path
        d="M7 17L18 28L32 8L46 28L57 17L51 39H13L7 17Z"
        fill="url(#impCrownGold)"
        stroke="#FFF4C2"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      {/* Tip pearls */}
      <circle cx="7" cy="14.5" r="3" fill="#FFF4C6" />
      <circle cx="32" cy="5.5" r="3.6" fill="#FFF7D4" />
      <circle cx="57" cy="14.5" r="3" fill="#FFF4C6" />
      <circle cx="20" cy="11" r="2.1" fill="#FFE69A" />
      <circle cx="44" cy="11" r="2.1" fill="#FFE69A" />
      {/* Center imperial ruby */}
      <path d="M32 21L36.5 27.5L32 34L27.5 27.5L32 21Z" fill="url(#impCrownRuby)" stroke="#FFE8A3" strokeWidth="0.9" />
      {/* Base band */}
      <rect x="12" y="40" width="40" height="5.5" rx="2.75" fill="url(#impCrownGold)" stroke="#FFF2BD" strokeWidth="0.8" />
      <circle cx="22" cy="42.7" r="1.4" fill="#FFF5CE" />
      <circle cx="32" cy="42.7" r="1.6" fill="#FF6B5A" />
      <circle cx="42" cy="42.7" r="1.4" fill="#FFF5CE" />
    </svg>
  );
}

/* Ornate gilded Chinese cloud-scroll (ruyi) corner ornaments for cards */
export function CardCornerOrnaments() {
  const cornerSvg = (posClass) => (
    <svg
      className={`pointer-events-none absolute w-10 h-10 text-[#e4b65c]/60 ${posClass}`}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer gilded frame elbow */}
      <path
        d="M1 22V8C1 4.1 4.1 1 8 1H22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Inner Chinese cloud-scroll filigree */}
      <path
        d="M5 17V9.5C5 7 7 5 9.5 5H17"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.72"
      />
      <path
        d="M8.5 14C8.5 11.2 10.7 9 13.5 9C15.2 9 16.5 10.2 16.5 11.8C16.5 13.1 15.5 14 14.2 14"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.58"
      />
      <circle cx="9.2" cy="9.2" r="1.3" fill="currentColor" opacity="0.85" />
    </svg>
  );

  return (
    <>
      {cornerSvg('top-0 left-0')}
      {cornerSvg('top-0 right-0 rotate-90')}
      {cornerSvg('bottom-0 left-0 -rotate-90')}
      {cornerSvg('bottom-0 right-0 rotate-180')}
    </>
  );
}
