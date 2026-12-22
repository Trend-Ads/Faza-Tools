export function CategoryFallbackArtwork({ id }: { id: string }) {
  switch (id) {
    case "ppe-safety":
      return (
        <svg viewBox="0 0 140 120" className="h-[118px] w-auto" aria-hidden="true">
          <defs>
            <linearGradient id="hardhatGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="50%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
          </defs>
          <path d="M26 78 C26 36 46 22 70 22 C94 22 114 36 114 78 Z" fill="url(#hardhatGrad)" />
          <path d="M58 23 C65 21 75 21 82 23 L84 68 H56 Z" fill="#27272a" opacity="0.7" />
          <ellipse cx="70" cy="80" rx="54" ry="12" fill="#18181b" stroke="#52525b" strokeWidth="2" />
          <path d="M36 92 L50 106 M104 92 L90 106" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "machine-tools":
      return (
        <svg viewBox="0 0 140 120" className="h-[120px] w-auto" aria-hidden="true">
          {/* Base */}
          <rect x="44" y="102" width="52" height="12" rx="2" fill="#3f3f46" />
          {/* Column */}
          <rect x="64" y="34" width="12" height="68" fill="#cbd5e1" stroke="#64748b" />
          {/* Worktable */}
          <rect x="42" y="68" width="56" height="8" rx="1.5" fill="#52525b" />
          {/* Motor Head */}
          <rect x="34" y="14" width="66" height="24" rx="4" fill="#18181b" />
          <rect x="34" y="24" width="66" height="5" fill="#dc2626" />
          {/* Chuck */}
          <rect x="50" y="38" width="10" height="16" fill="#94a3b8" />
          <path d="M84 30 L102 44" stroke="#18181b" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="102" cy="44" r="4" fill="#dc2626" />
        </svg>
      );
    case "grills":
      return (
        <svg viewBox="0 0 140 120" className="h-[120px] w-auto" aria-hidden="true">
          {/* Legs */}
          <path d="M52 74 L42 114 M88 74 L98 114 M70 74 V110" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <rect x="52" y="96" width="36" height="6" rx="2" fill="#cbd5e1" />
          {/* Kettle Bowl */}
          <path d="M32 50 H108 C108 78 90 86 70 86 C50 86 32 78 32 50 Z" fill="#18181b" />
          {/* Kettle Lid */}
          <path d="M30 50 C30 22 48 16 70 16 C92 16 110 22 110 50 Z" fill="#09090b" />
          <ellipse cx="56" cy="30" rx="14" ry="5" fill="#ffffff" opacity="0.18" />
          <rect x="62" y="10" width="16" height="6" rx="2" fill="#52525b" />
        </svg>
      );
    case "measuring-tools":
      return (
        <svg viewBox="0 0 140 120" className="h-[120px] w-auto" aria-hidden="true">
          <rect x="44" y="10" width="52" height="100" rx="7" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
          <rect x="46" y="12" width="48" height="24" rx="4" fill="#1d4ed8" />
          <rect x="50" y="34" width="40" height="44" rx="3" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="70" y="54" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="800">
            164&apos;
          </text>
          <text x="70" y="69" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700">
            6&quot; 13/32
          </text>
          <circle cx="70" cy="92" r="7" fill="#dc2626" />
        </svg>
      );
    case "ladders":
      return (
        <svg viewBox="0 0 140 120" className="h-[122px] w-auto" aria-hidden="true">
          {/* Back rails */}
          <path d="M84 22 L106 114" stroke="#ea580c" strokeWidth="6" strokeLinecap="round" />
          {/* Front A-frame rails */}
          <path d="M44 22 L28 114 M82 22 L92 114" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
          {/* Aluminum steps */}
          <rect x="38" y="42" width="46" height="6" rx="1" fill="#cbd5e1" />
          <rect x="34" y="66" width="52" height="6" rx="1" fill="#cbd5e1" />
          <rect x="30" y="90" width="58" height="6" rx="1" fill="#cbd5e1" />
          {/* Yellow top cap */}
          <path d="M40 14 H88 L92 24 H36 Z" fill="#facc15" />
        </svg>
      );
    case "generators":
      return (
        <svg viewBox="0 0 140 120" className="h-[116px] w-auto" aria-hidden="true">
          {/* Roll cage */}
          <rect x="20" y="18" width="100" height="82" rx="8" fill="none" stroke="#18181b" strokeWidth="6" />
          {/* Yellow tank/panel */}
          <rect x="26" y="24" width="88" height="16" rx="3" fill="#eab308" />
          <rect x="28" y="40" width="84" height="54" rx="2" fill="#27272a" />
          {/* Outlets & gauges */}
          <rect x="34" y="48" width="38" height="22" rx="2" fill="#eab308" />
          <circle cx="88" cy="64" r="14" fill="#18181b" stroke="#52525b" strokeWidth="2" />
          <circle cx="34" cy="100" r="10" fill="#18181b" stroke="#eab308" strokeWidth="2" />
        </svg>
      );
    case "electrical-tools":
      return (
        <svg viewBox="0 0 140 120" className="h-[120px] w-auto" aria-hidden="true">
          <rect x="40" y="10" width="60" height="100" rx="8" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
          <rect x="46" y="16" width="48" height="90" rx="5" fill="#18181b" />
          <rect x="51" y="22" width="38" height="26" rx="2" fill="#e2e8f0" />
          <text x="70" y="40" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900">
            600.0
          </text>
          <circle cx="70" cy="70" r="14" fill="#3f3f46" stroke="#71717a" strokeWidth="2" />
          <line x1="70" y1="70" x2="78" y2="60" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "jump-starters":
      return (
        <svg viewBox="0 0 140 120" className="h-[120px] w-auto" aria-hidden="true">
          <rect x="42" y="12" width="52" height="96" rx="10" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
          <rect x="52" y="24" width="32" height="46" rx="4" fill="#0f172a" stroke="#52525b" />
          <rect x="56" y="30" width="24" height="14" rx="2" fill="#e2e8f0" />
          <circle cx="68" cy="58" r="5" fill="#dc2626" />
          {/* Jumper clamp */}
          <path d="M94 58 L112 46 L116 66 Z" fill="#dc2626" />
          <path d="M42 78 L26 88" stroke="#18181b" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "inflators":
      return (
        <svg viewBox="0 0 140 120" className="h-[118px] w-auto" aria-hidden="true">
          <rect x="30" y="38" width="84" height="58" rx="8" fill="#008394" />
          <path d="M44 38 V22 H98 V38" fill="none" stroke="#18181b" strokeWidth="9" strokeLinecap="round" />
          <rect x="20" y="64" width="16" height="12" rx="2" fill="#18181b" />
          <rect x="46" y="48" width="44" height="22" rx="3" fill="#0f172a" />
          <rect x="64" y="76" width="38" height="12" rx="2" fill="#ffffff" opacity="0.2" />
        </svg>
      );
    default:
      return null;
  }
}
