import React, { useId } from 'react';

function GoldGradient({ id }) {
  return (
    <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFF6CC" />
      <stop offset="48%" stopColor="#ECC060" />
      <stop offset="100%" stopColor="#A66D20" />
    </linearGradient>
  );
}

export function PagodaIcon({ className = 'w-8 h-8' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 68 58"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`pag-${uid}`} />
      </defs>
      <path d="M34 4L36.8 10.5H31.2L34 4Z" fill={`url(#pag-${uid})`} />
      <path
        d="M18 19C23.5 16.8 27.5 13.5 34 10.5C40.5 13.5 44.5 16.8 50 19C46.8 21.2 44.5 21.4 43 21.4H25C23.5 21.4 21.2 21.2 18 19Z"
        fill={`url(#pag-${uid})`}
      />
      <rect x="25.5" y="22.5" width="17" height="5.5" rx="0.8" fill={`url(#pag-${uid})`} opacity="0.93" />
      <rect x="28.5" y="23.8" width="2.4" height="3" fill="#1b1109" />
      <rect x="32.8" y="23.8" width="2.4" height="3" fill="#1b1109" />
      <rect x="37.1" y="23.8" width="2.4" height="3" fill="#1b1109" />
      <path
        d="M11 32C18 29.8 23.5 27.8 34 26.8C44.5 27.8 50 29.8 57 32C52.8 34.8 49.5 35 47.5 35H20.5C18.5 35 15.2 34.8 11 32Z"
        fill={`url(#pag-${uid})`}
      />
      <rect x="20.5" y="36.2" width="27" height="8.5" rx="0.8" fill={`url(#pag-${uid})`} opacity="0.95" />
      <rect x="23.5" y="38.2" width="3.2" height="5.4" fill="#1b1109" />
      <rect x="29.2" y="38.2" width="3.2" height="5.4" fill="#1b1109" />
      <rect x="35.6" y="38.2" width="3.2" height="5.4" fill="#1b1109" />
      <rect x="41.3" y="38.2" width="3.2" height="5.4" fill="#1b1109" />
      <path d="M13 46H55L58.5 49.8H9.5L13 46Z" fill={`url(#pag-${uid})`} />
      <rect x="7.5" y="51" width="53" height="3" rx="1.5" fill={`url(#pag-${uid})`} opacity="0.88" />
    </svg>
  );
}

export function CrownIcon({ className = 'w-7 h-7' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 54 46"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`crn-${uid}`} />
      </defs>
      <path
        d="M7 16L16 25.5L27 10L38 25.5L47 16L42.2 35H11.8L7 16Z"
        fill={`url(#crn-${uid})`}
        stroke="#FFF4C6"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="13.5" r="2.7" fill="#FFF3C0" />
      <circle cx="27" cy="7.5" r="3.1" fill="#FFF6CE" />
      <circle cx="47" cy="13.5" r="2.7" fill="#FFF3C0" />
      <circle cx="17.5" cy="18.5" r="1.8" fill="#FFE69A" />
      <circle cx="36.5" cy="18.5" r="1.8" fill="#FFE69A" />
      <rect x="11.5" y="37" width="31" height="4.5" rx="2.2" fill={`url(#crn-${uid})`} />
    </svg>
  );
}

export function TrophyGoldIcon({ className = 'w-7 h-7' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 48"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`trp-${uid}`} />
      </defs>
      <path
        d="M14 8H34V19.5C34 25.6 29.5 30.4 24 30.4C18.5 30.4 14 25.6 14 19.5V8Z"
        fill={`url(#trp-${uid})`}
      />
      <path
        d="M14 11H8C8 17.5 10.8 22 15.2 23"
        stroke={`url(#trp-${uid})`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M34 11H40C40 17.5 37.2 22 32.8 23"
        stroke={`url(#trp-${uid})`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="21.5" y="30" width="5" height="6.8" fill={`url(#trp-${uid})`} />
      <path
        d="M14.5 39C14.5 37.5 15.7 36.4 17.2 36.4H30.8C32.3 36.4 33.5 37.5 33.5 39V41.2H14.5V39Z"
        fill={`url(#trp-${uid})`}
      />
    </svg>
  );
}

export function BoltGoldIcon({ className = 'w-6 h-7' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 38 46"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`blt-${uid}`} />
      </defs>
      <path
        d="M22.5 4L7.5 24.5H18L15 42L30.5 21H20L22.5 4Z"
        fill={`url(#blt-${uid})`}
        stroke="#FFF4C2"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UsersGoldIcon({ className = 'w-7 h-7' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 50 42"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`usr-${uid}`} />
      </defs>
      <circle cx="13" cy="15.5" r="4.8" fill={`url(#usr-${uid})`} opacity="0.86" />
      <path d="M5 31.5C5 26.6 8.5 23 13 23C15.6 23 17.8 24.2 19.2 26.2" fill={`url(#usr-${uid})`} opacity="0.82" />
      <circle cx="37" cy="15.5" r="4.8" fill={`url(#usr-${uid})`} opacity="0.86" />
      <path d="M45 31.5C45 26.6 41.5 23 37 23C34.4 23 32.2 24.2 30.8 26.2" fill={`url(#usr-${uid})`} opacity="0.82" />
      <circle cx="25" cy="13" r="6" fill={`url(#usr-${uid})`} />
      <path d="M14 34.5C14 28.2 18.9 23.2 25 23.2C31.1 23.2 36 28.2 36 34.5H14Z" fill={`url(#usr-${uid})`} />
    </svg>
  );
}

export function StarGoldIcon({ className = 'w-7 h-7' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 46 46"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`str-${uid}`} />
      </defs>
      <path
        d="M23 5L28.4 16.2L40.8 17.9L31.8 26.6L34 39L23 33.1L12 39L14.2 26.6L5.2 17.9L17.6 16.2L23 5Z"
        fill={`url(#str-${uid})`}
        stroke="#FFF4C2"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DiamondGoldIcon({ className = 'w-7 h-7' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 44"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`dmd-${uid}`} />
      </defs>
      <path
        d="M12.5 7H35.5L43 17.5L24 38.5L5 17.5L12.5 7Z"
        fill={`url(#dmd-${uid})`}
        stroke="#FFF4C8"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M5 17.5H43M12.5 7L16.8 17.5L24 38.5M35.5 7L31.2 17.5L24 38.5M24 7L16.8 17.5M24 7L31.2 17.5"
        stroke="#3a230b"
        strokeWidth="1.1"
        opacity="0.5"
      />
    </svg>
  );
}

export function PurpleDiamondIcon({ className = 'w-8 h-8' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 44"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`pgem-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5BDFF" />
          <stop offset="46%" stopColor="#B84DFF" />
          <stop offset="100%" stopColor="#5A14B5" />
        </linearGradient>
      </defs>
      <path
        d="M12.5 7H35.5L43 17.5L24 38.5L5 17.5L12.5 7Z"
        fill={`url(#pgem-${uid})`}
        stroke="#F7D0FF"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M5 17.5H43M12.5 7L16.8 17.5L24 38.5M35.5 7L31.2 17.5L24 38.5M24 7L16.8 17.5M24 7L31.2 17.5"
        stroke="#2d0959"
        strokeWidth="1.1"
        opacity="0.55"
      />
    </svg>
  );
}

export function BlueDiamondIcon({ className = 'w-8 h-8' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 44"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bgem-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8F2FF" />
          <stop offset="46%" stopColor="#3B8BFF" />
          <stop offset="100%" stopColor="#1438B8" />
        </linearGradient>
      </defs>
      <path
        d="M12.5 7H35.5L43 17.5L24 38.5L5 17.5L12.5 7Z"
        fill={`url(#bgem-${uid})`}
        stroke="#D4F6FF"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M5 17.5H43M12.5 7L16.8 17.5L24 38.5M35.5 7L31.2 17.5L24 38.5M24 7L16.8 17.5M24 7L31.2 17.5"
        stroke="#0b1d5e"
        strokeWidth="1.1"
        opacity="0.5"
      />
    </svg>
  );
}

export function RubyDiamondIcon({ className = 'w-6 h-6' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 44"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`rgem-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB0B0" />
          <stop offset="44%" stopColor="#E6262E" />
          <stop offset="100%" stopColor="#6E0710" />
        </linearGradient>
      </defs>
      <path
        d="M12.5 7H35.5L43 17.5L24 38.5L5 17.5L12.5 7Z"
        fill={`url(#rgem-${uid})`}
        stroke="#FFC9C9"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M5 17.5H43M12.5 7L16.8 17.5L24 38.5M35.5 7L31.2 17.5L24 38.5M24 7L16.8 17.5M24 7L31.2 17.5"
        stroke="#3c0408"
        strokeWidth="1.1"
        opacity="0.55"
      />
    </svg>
  );
}

export function SnowflakeIceIcon({ className = 'w-8 h-8' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 48"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ice-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6FBFF" />
          <stop offset="50%" stopColor="#6CD4FF" />
          <stop offset="100%" stopColor="#267BFF" />
        </linearGradient>
      </defs>
      <g stroke={`url(#ice-${uid})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 5V43M5 24H43M10.5 10.5L37.5 37.5M37.5 10.5L10.5 37.5" />
        <path d="M18.5 9.5L24 14L29.5 9.5M18.5 38.5L24 34L29.5 38.5M9.5 18.5L14 24L9.5 29.5M38.5 18.5L34 24L38.5 29.5" strokeWidth="2" />
      </g>
      <circle cx="24" cy="24" r="3.2" fill="#E6FBFF" />
    </svg>
  );
}

export function GiftGoldIcon({ className = 'w-8 h-8' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 48 48"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`gft-${uid}`} />
      </defs>
      <rect x="7" y="17" width="34" height="7.5" rx="2" fill={`url(#gft-${uid})`} />
      <rect x="10" y="26" width="28" height="16" rx="2.2" fill={`url(#gft-${uid})`} opacity="0.93" />
      <rect x="21.5" y="17" width="5" height="25" fill="#3a2209" opacity="0.55" />
      <path d="M24 17C24 17 16.5 17 14.5 13C13 10.2 15.6 8 18.2 9.4C21.3 10.8 24 17 24 17Z" stroke={`url(#gft-${uid})`} strokeWidth="2.6" fill="none" />
      <path d="M24 17C24 17 31.5 17 33.5 13C35 10.2 32.4 8 29.8 9.4C26.7 10.8 24 17 24 17Z" stroke={`url(#gft-${uid})`} strokeWidth="2.6" fill="none" />
    </svg>
  );
}

export function DragonMiniIcon({ className = 'w-4 h-4' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 32 32"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`drg-${uid}`} />
      </defs>
      <path
        d="M7 22C7 15.5 11 9.5 17 7.8C20.8 6.8 24.5 8.5 25 11.8C25.5 15 21.8 16.8 19 15.6C16.8 14.8 17.4 12.2 19.6 12.2M10.5 13.8L6.5 12M13.2 10.5L10.5 7.5M16 24C20 24 23.2 21.8 24.8 18.5"
        stroke={`url(#drg-${uid})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="13.2" r="1.4" fill="#FFF3BD" />
    </svg>
  );
}

export function FieryOrbIcon({ className = 'w-5 h-5' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 32 32"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`forb-${uid}`} cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF7C8" />
          <stop offset="45%" stopColor="#FF9B24" />
          <stop offset="100%" stopColor="#B81C12" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="11.5" fill={`url(#forb-${uid})`} stroke="#FFD87A" strokeWidth="1.3" />
      <path d="M16 7.5L18.4 13.6L24.5 16L18.4 18.4L16 24.5L13.6 18.4L7.5 16L13.6 13.6L16 7.5Z" fill="#FFF7D6" />
    </svg>
  );
}

export function GoldLockIcon({ className = 'w-5 h-5' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 32 34"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`lck-${uid}`} />
      </defs>
      <path d="M10 15V11C10 7.7 12.7 5 16 5C19.3 5 22 7.7 22 11V15" stroke={`url(#lck-${uid})`} strokeWidth="2.8" strokeLinecap="round" />
      <rect x="6" y="15" width="20" height="14.5" rx="3.2" fill={`url(#lck-${uid})`} />
      <circle cx="16" cy="20.8" r="2.1" fill="#231407" />
      <rect x="14.9" y="21.8" width="2.2" height="4" rx="1" fill="#231407" />
    </svg>
  );
}

export function GoldCalendarIcon({ className = 'w-6 h-6' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 34 34"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`cal-${uid}`} />
      </defs>
      <rect x="5" y="7.5" width="24" height="21" rx="3.2" fill={`url(#cal-${uid})`} />
      <rect x="5" y="7.5" width="24" height="6.5" rx="2.6" fill="#B5741E" />
      <rect x="10.2" y="4.2" width="2.8" height="6" rx="1.4" fill="#FFF3C2" />
      <rect x="21" y="4.2" width="2.8" height="6" rx="1.4" fill="#FFF3C2" />
      <rect x="9.5" y="17.2" width="3.2" height="2.8" rx="0.6" fill="#291708" />
      <rect x="15.4" y="17.2" width="3.2" height="2.8" rx="0.6" fill="#291708" />
      <rect x="21.3" y="17.2" width="3.2" height="2.8" rx="0.6" fill="#291708" />
      <rect x="9.5" y="22" width="3.2" height="2.8" rx="0.6" fill="#291708" />
      <rect x="15.4" y="22" width="3.2" height="2.8" rx="0.6" fill="#291708" />
    </svg>
  );
}

export function VerifiedCheckIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 26 26" preserveAspectRatio="xMidYMid meet" fill="none" className={className} aria-label="Verified">
      <circle cx="13" cy="13" r="11" fill="#1D9BF0" />
      <path d="M8.5 13.4L11.5 16.4L17.6 9.9" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ImperialMenuIcon({ className = 'w-5 h-5' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 32 28"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`mnu-${uid}`} />
      </defs>
      <path d="M4 6L6.8 4.2H25.2L28 6L25.2 7.8H6.8L4 6Z" fill={`url(#mnu-${uid})`} />
      <path d="M3 14L5.8 12.2H12L16 9.8L20 12.2H26.2L29 14L26.2 15.8H20L16 18.2L12 15.8H5.8L3 14Z" fill={`url(#mnu-${uid})`} />
      <circle cx="16" cy="14" r="1.4" fill="#2b1707" />
      <path d="M4 22L6.8 20.2H25.2L28 22L25.2 23.8H6.8L4 22Z" fill={`url(#mnu-${uid})`} />
    </svg>
  );
}

export function OrnamentalFlourish({ className = 'w-44 h-5' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 208 24"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={`flr-${uid}`} />
      </defs>
      <path d="M8 12H82C90 12 95 5 104 5C113 5 118 12 126 12H200" stroke={`url(#flr-${uid})`} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M88 12C94 12 98 18 104 18C110 18 114 12 120 12" stroke={`url(#flr-${uid})`} strokeWidth="1.2" opacity="0.88" />
      <path d="M104 7.5L108 11.5L104 15.5L100 11.5L104 7.5Z" fill="#FFF2B8" />
      <circle cx="8" cy="12" r="2.2" fill="#E6BA60" />
      <circle cx="200" cy="12" r="2.2" fill="#E6BA60" />
    </svg>
  );
}

export function ImperialAvatarCrown({ className = 'w-14 h-11' }) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 70 56"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`icg-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8D6" />
          <stop offset="40%" stopColor="#F5C963" />
          <stop offset="78%" stopColor="#C9892A" />
          <stop offset="100%" stopColor="#8A5212" />
        </linearGradient>
        <radialGradient id={`icr-${uid}`} cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FF7B7B" />
          <stop offset="55%" stopColor="#C91D1D" />
          <stop offset="100%" stopColor="#5C0808" />
        </radialGradient>
      </defs>
      <path d="M18 29L23 15L31 27L35 10L39 27L47 15L52 29H18Z" fill="#A46B1E" opacity="0.85" />
      <path
        d="M9 20L20 31L35 11L50 31L61 20L55 42H15L9 20Z"
        fill={`url(#icg-${uid})`}
        stroke="#FFF4C2"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="17.2" r="3.2" fill="#FFF4C6" />
      <circle cx="35" cy="8.2" r="3.8" fill="#FFF7D4" />
      <circle cx="61" cy="17.2" r="3.2" fill="#FFF4C6" />
      <circle cx="22.5" cy="13.8" r="2.2" fill="#FFE69A" />
      <circle cx="47.5" cy="13.8" r="2.2" fill="#FFE69A" />
      <path d="M35 24L39.6 30.5L35 37L30.4 30.5L35 24Z" fill={`url(#icr-${uid})`} stroke="#FFE8A3" strokeWidth="1" />
      <rect x="14" y="43.5" width="42" height="6" rx="3" fill={`url(#icg-${uid})`} stroke="#FFF2BD" strokeWidth="0.9" />
      <circle cx="24" cy="46.5" r="1.5" fill="#FFF5CE" />
      <circle cx="35" cy="46.5" r="1.8" fill="#FF6B5A" />
      <circle cx="46" cy="46.5" r="1.5" fill="#FFF5CE" />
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

export const CategoryIcon = CategoryHeaderIcon;

/* Ornate gilded Chinese cloud-scroll (ruyi) corner ornaments for cards */
export function CardCornerOrnaments() {
  const cornerSvg = (posClass) => (
    <svg
      className={`pointer-events-none absolute w-10 h-10 text-[#e4b65c]/60 ${posClass}`}
      viewBox="0 0 46 46"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 23V9C2 5.1 5.1 2 9 2H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 18V10.5C6 8 8 6 10.5 6H18" stroke="currentColor" strokeWidth="1" opacity="0.72" />
      <path d="M9.5 15C9.5 12.2 11.7 10 14.5 10C16.2 10 17.5 11.2 17.5 12.8C17.5 14.1 16.5 15 15.2 15" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" opacity="0.58" />
      <circle cx="10.2" cy="10.2" r="1.3" fill="currentColor" opacity="0.85" />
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
