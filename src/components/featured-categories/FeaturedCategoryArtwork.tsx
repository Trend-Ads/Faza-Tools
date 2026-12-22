export function FeaturedCategoryHeaderArt({ id }: { id: string }) {
  switch (id) {
    case "hdr-outdoor-living":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Folding chair right */}
          <path d="M138 30 H194 L188 76 H144 Z" fill="#b91c1c" stroke="#18181b" strokeWidth="3" />
          <path d="M144 76 L132 120 M188 76 L200 120 M144 108 L188 84 M188 108 L144 84" stroke="#27272a" strokeWidth="4" />
          {/* Soft red cooler + dark hard cooler left */}
          <rect x="44" y="62" width="84" height="58" rx="5" fill="#3f3f46" />
          <rect x="52" y="20" width="68" height="44" rx="5" fill="#dc2626" />
          <rect x="60" y="34" width="52" height="14" rx="2" fill="#18181b" />
        </svg>
      );
    case "hdr-home-improvement":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Security camera left */}
          <rect x="48" y="54" width="48" height="62" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="72" cy="76" r="10" fill="#18181b" />
          {/* Teal coffee maker / appliance */}
          <rect x="94" y="22" width="90" height="96" rx="10" fill="#008394" />
          <rect x="108" y="40" width="62" height="34" rx="4" fill="#0f172a" />
          <path d="M112 22 V10 H166 V22" stroke="#18181b" strokeWidth="6" fill="none" />
        </svg>
      );
    case "hdr-equipment":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Scissor lift back-right */}
          <rect x="128" y="76" width="68" height="38" rx="3" fill="#ea580c" />
          <path d="M138 76 L186 42 M186 76 L138 42" stroke="#3f3f46" strokeWidth="4" />
          <rect x="122" y="14" width="80" height="28" fill="none" stroke="#f97316" strokeWidth="3" />
          {/* Compact track loader left */}
          <rect x="52" y="36" width="64" height="58" rx="6" fill="#dc2626" />
          <rect x="44" y="88" width="84" height="24" rx="10" fill="#18181b" />
          <rect x="64" y="44" width="38" height="24" rx="2" fill="#1e293b" />
        </svg>
      );
    case "hdr-cleaning":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Red Milwaukee wet/dry vac */}
          <rect x="52" y="48" width="136" height="68" rx="6" fill="#dc2626" />
          <rect x="52" y="42" width="136" height="16" rx="4" fill="#18181b" />
          <rect x="96" y="70" width="48" height="14" rx="2" fill="#b91c1c" />
          {/* Handheld vac on top */}
          <path d="M76 40 L118 14 L162 22 L154 40 Z" fill="#f8fafc" stroke="#94a3b8" />
          <rect x="116" y="18" width="24" height="10" rx="2" fill="#f97316" />
        </svg>
      );
    case "hdr-outdoor-power":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Yellow pruning shears left */}
          <path d="M46 28 L88 64 L78 82 L38 42 Z" fill="#94a3b8" />
          <rect x="66" y="54" width="66" height="24" rx="6" fill="#febd17" />
          {/* Green & white EGO backpack battery/blower */}
          <rect x="118" y="22" width="76" height="90" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="128" y="26" width="56" height="36" rx="6" fill="#6cc24a" />
          <rect x="138" y="34" width="36" height="16" rx="3" fill="#18181b" />
        </svg>
      );
    case "hdr-apparel":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Hi-vis orange rain jacket */}
          <path d="M52 24 L84 14 H104 L136 24 L144 96 L124 98 L120 52 V112 H68 V52 L64 98 L44 96 Z" fill="#ea580c" />
          {/* Dark backpack right */}
          <rect x="134" y="36" width="58" height="78" rx="10" fill="#27272a" />
          <rect x="142" y="54" width="42" height="28" rx="4" fill="#3f3f46" />
        </svg>
      );
    case "hdr-hvac":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Black box heater left */}
          <rect x="44" y="20" width="84" height="86" rx="8" fill="#18181b" />
          <rect x="54" y="30" width="64" height="66" rx="4" fill="#27272a" stroke="#52525b" />
          {/* Yellow drum fan right */}
          <circle cx="164" cy="68" r="44" fill="#eab308" stroke="#18181b" strokeWidth="5" />
          <circle cx="164" cy="68" r="34" fill="#18181b" />
          <circle cx="164" cy="68" r="10" fill="#eab308" />
        </svg>
      );
    case "hdr-hardware":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Blue painter's tape stack */}
          <ellipse cx="78" cy="96" rx="34" ry="12" fill="#2563eb" />
          <ellipse cx="78" cy="74" rx="34" ry="12" fill="#3b82f6" />
          <ellipse cx="78" cy="52" rx="34" ry="12" fill="#60a5fa" />
          {/* Orange Kroil Penetrant can */}
          <rect x="122" y="18" width="76" height="96" rx="4" fill="#ea580c" />
          <rect x="130" y="30" width="60" height="30" rx="2" fill="#fed7aa" />
          <text x="160" y="50" textAnchor="middle" fill="#18181b" fontSize="13" fontWeight="900">
            KROIL
          </text>
        </svg>
      );
    case "hdr-material-handling":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Work platform / scaffolding left */}
          <rect x="44" y="42" width="84" height="10" rx="2" fill="#ea580c" />
          <path d="M52 52 V114 M120 52 V114 M52 72 H120" stroke="#18181b" strokeWidth="5" />
          {/* Multi-position aluminum ladder right */}
          <path d="M138 114 L162 18 H182 L202 114" stroke="#94a3b8" strokeWidth="6" fill="none" />
          <path d="M148 86 H194 M154 62 H188 M158 38 H184" stroke="#64748b" strokeWidth="4" />
        </svg>
      );
    case "hdr-automotive":
      return (
        <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true">
          {/* Red fuel transfer jug left */}
          <rect x="52" y="30" width="62" height="84" rx="8" fill="#dc2626" />
          <rect x="64" y="14" width="24" height="16" rx="3" fill="#dc2626" />
          <rect x="60" y="52" width="46" height="20" rx="2" fill="#f8fafc" opacity="0.85" />
          {/* Yellow/black jump starter / power station right */}
          <rect x="120" y="28" width="76" height="88" rx="8" fill="#18181b" />
          <rect x="128" y="38" width="60" height="44" rx="4" fill="#febd17" />
          <rect x="142" y="46" width="32" height="16" rx="2" fill="#0f172a" />
        </svg>
      );
    default:
      return null;
  }
}

export function SubcategoryMiniThumb({ thumbId }: { thumbId: string }) {
  const renderThumb = () => {
    switch (thumbId) {
      case "sub-tumbler":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="9" y="6" width="10" height="17" rx="2" fill="#dc2626" />
            <rect x="8" y="4" width="12" height="3" rx="1" fill="#18181b" />
          </svg>
        );
      case "sub-grill":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="7" width="16" height="14" rx="2" fill="#94a3b8" />
            <rect x="9" y="10" width="10" height="5" fill="#1e293b" />
          </svg>
        );
      case "sub-tent":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M4 21 L14 7 L24 21 Z" fill="#dc2626" />
            <path d="M10 21 L14 13 L18 21 Z" fill="#18181b" />
          </svg>
        );
      case "sub-torch":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="4" y="12" width="16" height="4" rx="1" fill="#eab308" />
            <circle cx="22" cy="14" r="3" fill="#18181b" />
          </svg>
        );
      case "sub-canopy":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M4 13 L14 7 L24 13 Z" fill="#facc15" />
            <path d="M6 13 V22 M22 13 V22 M14 13 V22" stroke="#18181b" strokeWidth="1.8" />
          </svg>
        );
      case "sub-light":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="9" y="8" width="10" height="7" rx="2" fill="#18181b" />
            <path d="M9 12 L4 8 M19 12 L24 8 M14 15 V22" stroke="#475569" strokeWidth="2" />
          </svg>
        );
      case "sub-faucet":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M10 20 V11 C10 7 18 7 18 11 V13" stroke="#94a3b8" strokeWidth="3" fill="none" />
            <rect x="6" y="19" width="16" height="3" fill="#64748b" />
          </svg>
        );
      case "sub-knob":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="14" r="8" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
            <circle cx="14" cy="14" r="4" fill="#94a3b8" />
          </svg>
        );
      case "sub-mug":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="8" y="7" width="10" height="15" rx="2" fill="#334155" />
            <path d="M18 10 H21 V17 H18" stroke="#334155" strokeWidth="2" fill="none" />
          </svg>
        );
      case "sub-ceiling-fan":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M4 14 H24 M8 9 L20 19 M20 9 L8 19" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy="14" r="3" fill="#facc15" />
          </svg>
        );
      case "sub-attachments":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="10" width="16" height="8" rx="2" fill="#dc2626" />
            <circle cx="10" cy="14" r="2.5" fill="#18181b" />
            <circle cx="18" cy="14" r="2.5" fill="#18181b" />
          </svg>
        );
      case "sub-lift":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="8" y="19" width="12" height="4" fill="#0284c7" />
            <path d="M10 19 L18 12 M18 19 L10 12" stroke="#0369a1" strokeWidth="2" />
            <rect x="8" y="6" width="12" height="6" fill="none" stroke="#0284c7" strokeWidth="1.8" />
          </svg>
        );
      case "sub-skid-steer":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="9" y="8" width="12" height="10" rx="2" fill="#f4f4f5" stroke="#334155" />
            <rect x="5" y="17" width="18" height="5" rx="2" fill="#18181b" />
          </svg>
        );
      case "sub-plow":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M4 17 L18 11 L23 19 L8 22 Z" fill="#dc2626" />
          </svg>
        );
      case "sub-spreader":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="10" y="9" width="8" height="7" fill="#65a30d" />
            <path d="M14 9 L20 5" stroke="#18181b" strokeWidth="2" />
            <circle cx="14" cy="19" r="3" fill="#18181b" />
          </svg>
        );
      case "sub-vacuum":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="8" y="8" width="12" height="13" rx="3" fill="#0284c7" />
            <rect x="9" y="6" width="10" height="4" fill="#18181b" />
          </svg>
        );
      case "sub-clean-tool":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="12" width="16" height="7" rx="2" fill="#18181b" />
            <rect x="9" y="10" width="10" height="3" fill="#f97316" />
          </svg>
        );
      case "sub-trash":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="9" y="8" width="10" height="14" rx="1.5" fill="#d6d3d1" stroke="#78716c" />
            <rect x="8" y="6" width="12" height="3" fill="#57534e" />
          </svg>
        );
      case "sub-floor":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M14 5 V19" stroke="#52525b" strokeWidth="2.5" />
            <ellipse cx="14" cy="21" rx="7" ry="3" fill="#d97706" />
          </svg>
        );
      case "sub-hose-kit":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="14" r="7" fill="none" stroke="#18181b" strokeWidth="3.5" />
            <rect x="16" y="16" width="6" height="4" fill="#dc2626" />
          </svg>
        );
      case "sub-chainsaw":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="11" width="10" height="7" rx="2" fill="#f97316" />
            <rect x="16" y="13" width="9" height="3" rx="1.5" fill="#94a3b8" />
          </svg>
        );
      case "sub-trimmer":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M6 10 L21 19" stroke="#dc2626" strokeWidth="2.5" />
            <circle cx="21" cy="19" r="3" fill="#18181b" />
          </svg>
        );
      case "sub-generator":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="8" width="16" height="12" rx="2" fill="#dc2626" />
            <rect x="10" y="11" width="8" height="6" fill="#18181b" />
          </svg>
        );
      case "sub-blower":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="11" width="10" height="6" rx="2" fill="#eab308" />
            <rect x="16" y="13" width="8" height="3" fill="#18181b" />
          </svg>
        );
      case "sub-neck-gaiter":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M8 8 H20 L18 21 H10 Z" fill="#52525b" />
          </svg>
        );
      case "sub-heated-vest":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M8 6 H20 L22 22 H6 Z" fill="#18181b" />
            <rect x="11" y="11" width="6" height="4" fill="#f97316" />
          </svg>
        );
      case "sub-boots":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M9 6 H15 V17 H20 V22 H9 Z" fill="#78350f" />
          </svg>
        );
      case "sub-pants":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M9 6 H19 V22 H15 V13 H13 V22 H9 Z" fill="#1e293b" />
          </svg>
        );
      case "sub-jacket":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M8 8 L14 6 L20 8 L22 21 H6 Z" fill="#27272a" />
          </svg>
        );
      case "sub-extractor":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="8" y="8" width="12" height="14" rx="2" fill="#e2e8f0" stroke="#64748b" />
            <rect x="10" y="10" width="8" height="4" fill="#16a34a" />
          </svg>
        );
      case "sub-heater":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="7" y="8" width="14" height="13" rx="2" fill="#eab308" />
            <rect x="10" y="11" width="8" height="7" fill="#18181b" />
          </svg>
        );
      case "sub-fan":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="14" r="7" fill="#dc2626" stroke="#18181b" strokeWidth="2" />
            <circle cx="14" cy="14" r="2.5" fill="#18181b" />
          </svg>
        );
      case "sub-filter":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="8" y="6" width="12" height="16" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M10 10 H18 M10 14 H18 M10 18 H18" stroke="#cbd5e1" strokeWidth="1.5" />
          </svg>
        );
      case "sub-mister":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="10" r="5" fill="#52525b" />
            <rect x="10" y="16" width="8" height="6" rx="1" fill="#0284c7" />
          </svg>
        );
      case "sub-nails":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M6 12 H22 M6 16 H22" stroke="#64748b" strokeWidth="2.5" />
            <path d="M8 10 L18 18" stroke="#dc2626" strokeWidth="2" />
          </svg>
        );
      case "sub-paint":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="8" y="12" width="12" height="9" rx="2" fill="#2563eb" />
            <rect x="11" y="7" width="6" height="5" fill="#94a3b8" />
          </svg>
        );
      case "sub-screw":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M6 14 H22" stroke="#ca8a04" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="5" y="11" width="3" height="6" fill="#ca8a04" />
          </svg>
        );
      case "sub-anchor-box":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="7" y="9" width="14" height="10" rx="1.5" fill="#d4d4d8" stroke="#52525b" />
          </svg>
        );
      case "sub-cord":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="14" r="6" fill="none" stroke="#84cc16" strokeWidth="4" />
          </svg>
        );
      case "sub-lifting":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="7" y="12" width="14" height="7" rx="2" fill="#eab308" />
            <circle cx="14" cy="10" r="3" fill="#18181b" />
          </svg>
        );
      case "sub-ladder":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M9 22 L13 6 H16 L20 22" stroke="#ea580c" strokeWidth="2.2" fill="none" />
            <path d="M11 16 H18 M12 11 H17" stroke="#94a3b8" strokeWidth="1.8" />
          </svg>
        );
      case "sub-reel":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="14" r="7" fill="#b91c1c" />
            <circle cx="14" cy="14" r="3" fill="#18181b" />
          </svg>
        );
      case "sub-cart":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="7" y="9" width="14" height="8" rx="1" fill="#3f3f46" />
            <circle cx="10" cy="20" r="2.2" fill="#18181b" />
            <circle cx="18" cy="20" r="2.2" fill="#18181b" />
          </svg>
        );
      case "sub-straps":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <path d="M6 18 L22 10" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
            <rect x="12" y="12" width="4" height="4" fill="#94a3b8" />
          </svg>
        );
      case "sub-trailer":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="6" y="11" width="14" height="6" fill="#27272a" />
            <circle cx="13" cy="18" r="2.5" fill="#18181b" />
          </svg>
        );
      case "sub-cabinet":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="9" y="6" width="10" height="16" rx="1.5" fill="#f97316" />
          </svg>
        );
      case "sub-power-transfer":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="7" y="11" width="14" height="7" rx="1.5" fill="#dc2626" />
            <circle cx="18" cy="14" r="2" fill="#18181b" />
          </svg>
        );
      case "sub-tire":
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <circle cx="14" cy="14" r="8" fill="#18181b" />
            <circle cx="14" cy="14" r="4" fill="#cbd5e1" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 28 28" className="h-6 w-6">
            <rect x="7" y="7" width="14" height="14" rx="3" fill="#e5e7eb" />
          </svg>
        );
    }
  };
  return <div className="flex h-6 w-6 shrink-0 items-center justify-center">{renderThumb()}</div>;
}
