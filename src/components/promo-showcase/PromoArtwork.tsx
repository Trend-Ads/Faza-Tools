export function EquipmentTractorsBannerArt() {
  return (
    <svg
      viewBox="0 0 760 120"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="85%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
      </defs>
      {/* Sky */}
      <rect width="760" height="120" fill="url(#sunsetSky)" />
      {/* Sun glow */}
      <circle cx="390" cy="64" r="32" fill="#fffbeb" opacity="0.85" />
      <circle cx="390" cy="64" r="56" fill="#fef3c7" opacity="0.3" />
      {/* Distant dark tree silhouettes */}
      <path
        d="M0 92 Q40 50 90 85 Q140 42 200 84 Q270 55 330 88 L450 88 Q510 52 580 86 Q650 45 710 82 L760 72 V102 H0 Z"
        fill="#451a03"
        opacity="0.7"
      />
      {/* Grass field */}
      <rect y="94" width="760" height="26" fill="#4d7c0f" />
      <rect y="94" width="760" height="5" fill="#65a30d" />

      {/* Left Red Tractor with Front Loader */}
      <g transform="translate(150, 20)">
        {/* Loader arm & bucket */}
        <path d="M98 48 L144 68 L144 80 L118 80" stroke="#dc2626" strokeWidth="6" fill="none" />
        <path d="M138 66 H164 V84 H132 Z" fill="#b91c1c" />
        {/* Cab & hood */}
        <rect x="44" y="6" width="42" height="38" rx="4" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
        <rect x="50" y="12" width="30" height="22" fill="#7dd3fc" opacity="0.75" />
        <rect x="82" y="32" width="44" height="26" rx="4" fill="#dc2626" />
        {/* Rear rotary cutter */}
        <rect x="6" y="64" width="34" height="16" rx="2" fill="#b91c1c" />
        {/* Wheels */}
        <circle cx="62" cy="64" r="20" fill="#18181b" stroke="#dc2626" strokeWidth="4" />
        <circle cx="62" cy="64" r="8" fill="#dc2626" />
        <circle cx="114" cy="70" r="13" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
      </g>

      {/* Right Red Open-Station Tractor */}
      <g transform="translate(460, 24)">
        {/* Loader left */}
        <path d="M46 46 L14 66 L14 78 L36 78" stroke="#dc2626" strokeWidth="6" fill="none" />
        <path d="M4 64 H28 V80 H4 Z" fill="#b91c1c" />
        {/* ROPS bar & hood */}
        <path d="M104 40 V4 H122 V40" stroke="#18181b" strokeWidth="4" fill="none" />
        <rect x="44" y="30" width="52" height="26" rx="4" fill="#dc2626" />
        <rect x="92" y="38" width="34" height="22" rx="3" fill="#18181b" />
        {/* Rear cutter */}
        <rect x="132" y="62" width="36" height="16" rx="2" fill="#b91c1c" />
        {/* Wheels */}
        <circle cx="110" cy="62" r="20" fill="#18181b" stroke="#dc2626" strokeWidth="4" />
        <circle cx="110" cy="62" r="8" fill="#dc2626" />
        <circle cx="52" cy="68" r="13" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function CraftsmanPromoArtwork() {
  return (
    <svg viewBox="0 0 210 170" className="h-full w-full" aria-hidden="true">
      {/* Angle grinder bottom-left */}
      <g transform="translate(4, 72)">
        <ellipse cx="42" cy="82" rx="34" ry="8" fill="#18181b" />
        <path d="M10 64 C16 42 54 42 64 64 Z" fill="#27272a" />
        <rect x="52" y="42" width="68" height="20" rx="6" fill="#dc2626" />
        <rect x="86" y="44" width="32" height="16" rx="4" fill="#18181b" />
      </g>
      {/* Red Jigsaw right */}
      <g transform="translate(76, 6)">
        <path
          d="M28 24 C28 10 86 10 96 24 L106 86 L92 142 H22 L32 82 Z"
          fill="#ef4444"
          stroke="#18181b"
          strokeWidth="3"
        />
        <rect x="44" y="28" width="34" height="32" rx="10" fill="#18181b" />
        <rect x="18" y="132" width="84" height="16" rx="3" fill="#94a3b8" />
        <rect x="42" y="88" width="36" height="16" rx="2" fill="#18181b" />
        <text x="60" y="99" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="900">
          CRAFTSMAN
        </text>
      </g>
    </svg>
  );
}

export function StihlPromoArtwork() {
  return (
    <svg viewBox="0 0 210 170" className="h-full w-full" aria-hidden="true">
      {/* Green grass backdrop */}
      <path d="M20 170 C40 90 120 20 210 0 V170 Z" fill="#4d7c0f" opacity="0.45" />
      <path d="M40 170 L65 110 L82 170 M90 170 L118 96 L138 170 M150 170 L182 104 L204 170" stroke="#84cc16" strokeWidth="4" fill="none" opacity="0.6" />
      {/* Hedge shear blades */}
      <path d="M36 106 L82 110 L82 122 L34 116 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
      {/* Orange/White STIHL handheld shear body */}
      <path d="M74 96 C74 78 134 74 160 88 L174 116 L84 124 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M84 88 C94 74 134 72 152 86 L142 102 H88 Z" fill="#f97316" />
      <text x="122" y="95" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="900" fontStyle="italic">
        STIHL
      </text>
      {/* Orange gloved hand */}
      <path d="M150 78 L192 54 L208 82 L166 108 Z" fill="#ea580c" />
    </svg>
  );
}

export function KleinApparelArtwork() {
  return (
    <svg viewBox="0 0 210 170" className="h-full w-full" aria-hidden="true">
      {/* Black heated vest right */}
      <g transform="translate(88, 6)">
        <path d="M18 12 H42 L54 28 L66 12 H90 L106 146 H6 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
        <line x1="56" y1="28" x2="56" y2="146" stroke="#52525b" strokeWidth="2" />
        {/* Glowing orange heating coils */}
        <path
          d="M22 68 V116 M30 68 V116 M38 68 V116 M74 68 V116 M82 68 V116 M90 68 V116"
          stroke="#fb923c"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      {/* Hi-vis orange thermal balaclava bottom-left */}
      <g transform="translate(18, 66)">
        <path
          d="M22 44 C22 14 78 14 78 44 L86 98 H14 Z"
          fill="#f97316"
          stroke="#ea580c"
          strokeWidth="2"
        />
        <ellipse cx="50" cy="48" rx="18" ry="12" fill="#18181b" />
        <path d="M32 48 H68" stroke="#f97316" strokeWidth="3" />
      </g>
    </svg>
  );
}
