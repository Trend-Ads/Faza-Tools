export function HolidayTruckGraphic() {
  return (
    <svg viewBox="0 0 110 56" className="h-12 w-24 shrink-0" aria-hidden="true">
      {/* Truck body */}
      <path
        d="M12 10 H68 V40 H12 Z"
        fill="#f8fafc"
        stroke="#0d3b26"
        strokeWidth="1.5"
      />
      {/* Cab */}
      <path
        d="M68 18 H88 L98 28 V40 H68 Z"
        fill="#bae6fd"
        stroke="#0d3b26"
        strokeWidth="1.5"
      />
      <path d="M72 21 H85 L92 28 H72 Z" fill="#0f172a" opacity="0.75" />
      {/* Wheels */}
      <circle cx="28" cy="42" r="7" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
      <circle cx="82" cy="42" r="7" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
      {/* Text on truck */}
      <text
        x="40"
        y="21"
        textAnchor="middle"
        fill="#0d3b26"
        fontSize="7"
        fontWeight="900"
        fontStyle="italic"
      >
        GET IT BY THE
      </text>
      <text
        x="40"
        y="33"
        textAnchor="middle"
        fill="#d50019"
        fontSize="10"
        fontWeight="900"
        fontStyle="italic"
      >
        HOLIDAYS
      </text>
    </svg>
  );
}

export function DigitalCollectionCardsArtwork() {
  return (
    <div className="relative h-full w-full select-none overflow-hidden">
      {/* Three tilted festive knit-pattern cards */}
      {[
        {
          rotate: "-rotate-[14deg]",
          pos: "right-[132px] top-4",
          z: "z-10",
          scale: "scale-90",
        },
        {
          rotate: "rotate-[2deg]",
          pos: "right-[64px] top-1",
          z: "z-20",
          scale: "scale-100",
        },
        {
          rotate: "rotate-[16deg]",
          pos: "right-[-6px] top-5",
          z: "z-10",
          scale: "scale-90",
        },
      ].map((card, i) => (
        <div
          key={i}
          className={`absolute ${card.pos} ${card.rotate} ${card.z} ${card.scale} h-[126px] w-[96px] rounded-[5px] border border-white/25 bg-[#12263a] shadow-[0_10px_24px_rgba(0,0,0,0.55)] overflow-hidden`}
        >
          {/* Knit diamond header */}
          <div className="h-7 w-full bg-[repeating-linear-gradient(45deg,#e2e8f0_0px,#e2e8f0_4px,#1e3a5f_4px,#1e3a5f_8px)] opacity-90" />
          {/* Dark snowflake center */}
          <div className="flex h-[68px] flex-col items-center justify-center bg-[#0f1f30] px-1.5 text-center">
            <span className="font-heading text-[6px] font-bold tracking-widest text-sky-200">
              DIGITAL COLLECTION
            </span>
            <span className="font-heading text-[14px] font-black leading-none tracking-tight text-white">
              HOLIDAY
            </span>
            <span className="text-[9px] italic font-semibold text-sky-300 leading-none">
              Edition
            </span>
            <span className="mt-1 text-[5.5px] font-bold uppercase tracking-wider text-white/60">
              FAZA TOOLS
            </span>
          </div>
          {/* Knit footer */}
          <div className="h-7 w-full bg-[repeating-linear-gradient(-45deg,#e2e8f0_0px,#e2e8f0_4px,#1e3a5f_4px,#1e3a5f_8px)] opacity-90" />
        </div>
      ))}
    </div>
  );
}

export function HeroMainToolsArtwork() {
  return (
    <svg
      viewBox="0 0 360 230"
      className="h-full w-full drop-shadow-[0_18px_22px_rgba(0,0,0,0.65)]"
      aria-hidden="true"
    >
      {/* FLEX Grey/Black Polisher (left-angled) */}
      <g transform="translate(8, 28) rotate(-18 110 100)">
        {/* Polisher handle/body */}
        <rect x="75" y="72" width="145" height="36" rx="14" fill="#3f3f46" />
        <rect x="95" y="76" width="85" height="24" rx="8" fill="#52525b" />
        <rect x="175" y="78" width="52" height="24" rx="10" fill="#18181b" />
        {/* Head shroud */}
        <path d="M34 62 C34 42 98 42 98 62 L98 96 L34 96 Z" fill="#18181b" />
        <rect x="26" y="88" width="82" height="16" rx="6" fill="#27272a" />
        {/* Backing plate + grey foam pad */}
        <ellipse cx="67" cy="112" rx="46" ry="12" fill="#e4e4e7" />
        <ellipse cx="67" cy="122" rx="46" ry="13" fill="#71717a" />
        <ellipse cx="67" cy="126" rx="44" ry="10" fill="#52525b" />
        {/* FLEX label */}
        <text
          x="132"
          y="93"
          fill="#e4e4e7"
          fontSize="12"
          fontWeight="900"
          fontStyle="italic"
        >
          FLEX
        </text>
      </g>

      {/* DEWALT Yellow/Grey Router (right upright) */}
      <g transform="translate(175, 4)">
        {/* Base */}
        <rect x="20" y="186" width="130" height="26" rx="6" fill="#18181b" />
        <rect x="26" y="162" width="118" height="26" rx="4" fill="#a1a1aa" />
        {/* Lower silver collar */}
        <rect x="34" y="114" width="102" height="52" rx="8" fill="#d4d4d8" />
        <rect x="38" y="128" width="94" height="10" rx="2" fill="#71717a" />
        {/* Black middle ring + DEWALT badge */}
        <rect x="30" y="88" width="110" height="28" rx="4" fill="#18181b" />
        <rect x="52" y="94" width="66" height="16" rx="2" fill="#febd17" />
        <text
          x="85"
          y="106"
          textAnchor="middle"
          fill="#111111"
          fontSize="11"
          fontWeight="900"
        >
          DEWALT
        </text>
        {/* Top yellow motor housing */}
        <path
          d="M32 34 C32 14 48 6 85 6 C122 6 138 14 138 34 L138 88 L32 88 Z"
          fill="#febd17"
        />
        {/* Speed dial 7 6 5 */}
        <rect x="66" y="42" width="38" height="14" rx="3" fill="#18181b" />
        <text x="85" y="52" textAnchor="middle" fill="#f4f4f5" fontSize="9" fontWeight="700">
          7 6 5
        </text>
        {/* Top black vent */}
        <rect x="60" y="12" width="50" height="18" rx="3" fill="#18181b" />
        {/* Lock lever */}
        <rect x="20" y="138" width="20" height="22" rx="4" fill="#18181b" />
      </g>
    </svg>
  );
}

export function MakitaPromoArtwork() {
  return (
    <svg viewBox="0 0 210 155" className="h-full w-full" aria-hidden="true">
      {/* Makita 5.0Ah LXT Battery */}
      <g transform="translate(8, 72)">
        <rect x="4" y="16" width="84" height="54" rx="5" fill="#18181b" />
        <rect x="12" y="4" width="68" height="16" rx="3" fill="#27272a" />
        <rect x="34" y="0" width="24" height="8" rx="2" fill="#e4e4e7" />
        <text x="46" y="39" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900" fontStyle="italic">
          Makita
        </text>
        <text x="46" y="54" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="800">
          5.0Ah 18V
        </text>
      </g>

      {/* Teal Makita Cordless Drill held vertically */}
      <g transform="translate(96, 8)">
        {/* Chuck */}
        <rect x="4" y="42" width="22" height="16" rx="2" fill="#27272a" />
        {/* Drill head */}
        <rect x="24" y="34" width="56" height="30" rx="6" fill="#008c9e" />
        <rect x="32" y="40" width="38" height="18" rx="3" fill="#18181b" />
        {/* Handle */}
        <rect x="48" y="62" width="20" height="52" rx="5" fill="#18181b" />
        {/* Gloved hand */}
        <path d="M26 66 C26 56 64 56 68 72 L68 96 C54 102 32 98 26 86 Z" fill="#0f766e" />
        {/* Battery on bottom */}
        <rect x="34" y="110" width="54" height="28" rx="4" fill="#18181b" />
        <rect x="38" y="115" width="46" height="6" rx="1" fill="#008c9e" />
      </g>
    </svg>
  );
}

export function BoschPromoArtwork() {
  return (
    <svg viewBox="0 0 220 155" className="h-full w-full" aria-hidden="true">
      {/* Bosch Random Orbit Sander (left) */}
      <g transform="translate(4, 58)">
        <ellipse cx="44" cy="72" rx="36" ry="10" fill="#dc2626" />
        <ellipse cx="44" cy="66" rx="34" ry="9" fill="#18181b" />
        <path d="M18 62 C18 32 72 32 72 62 Z" fill="#0284c7" />
        <rect x="22" y="24" width="46" height="18" rx="8" fill="#1e293b" />
        {/* Dust tube */}
        <rect x="68" y="52" width="38" height="12" rx="4" fill="#27272a" />
        <text x="45" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="7" fontWeight="900">
          BOSCH
        </text>
      </g>

      {/* Bosch Colt Router (right) */}
      <g transform="translate(114, 14)">
        <ellipse cx="52" cy="122" rx="38" ry="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
        <rect x="28" y="78" width="48" height="42" rx="4" fill="#94a3b8" />
        <rect x="24" y="28" width="56" height="54" rx="8" fill="#0284c7" />
        <rect x="30" y="12" width="44" height="18" rx="5" fill="#1e293b" />
        <text x="52" y="56" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="900">
          BOSCH
        </text>
      </g>
    </svg>
  );
}

export function TrendingCategoryThumb({ artworkId }: { artworkId: string }) {
  const renderIcon = () => {
    switch (artworkId) {
      case "tc-pressure-washer":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="4" y="10" width="14" height="9" rx="2" fill="#eab308" />
            <path d="M18 12 L25 5" stroke="#334155" strokeWidth="2" />
            <circle cx="8" cy="20" r="2.5" fill="#18181b" />
          </svg>
        );
      case "tc-knipex":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <path d="M4 16 L18 10 L24 7" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            <path d="M4 12 L18 12 L24 15" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case "tc-tool-box":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="4" y="7" width="20" height="12" rx="2" fill="#52525b" />
            <rect x="4" y="5" width="20" height="4" rx="1" fill="#18181b" />
            <rect x="11" y="11" width="6" height="3" fill="#e4e4e7" />
          </svg>
        );
      case "tc-milwaukee":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="4" y="8" width="20" height="11" rx="2" fill="#18181b" />
            <rect x="7" y="5" width="14" height="4" rx="1" fill="#dc2626" />
          </svg>
        );
      case "tc-combo-kit":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="4" y="10" width="20" height="10" rx="2" fill="#0d9488" />
            <rect x="8" y="6" width="12" height="5" rx="1" fill="#18181b" />
          </svg>
        );
      case "tc-electrical":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <path d="M6 19 L14 7 L20 13" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="20" cy="13" r="3" fill="#dc2626" />
          </svg>
        );
      case "tc-saws":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <circle cx="14" cy="12" r="7" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <path d="M8 10 A7 7 0 0 1 20 10 Z" fill="#18181b" />
          </svg>
        );
      case "tc-sockets":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="4" y="6" width="20" height="12" rx="1.5" fill="#e4e4e7" stroke="#94a3b8" />
            <rect x="6" y="13" width="16" height="4" fill="#ea580c" />
          </svg>
        );
      case "tc-generator":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="5" y="7" width="18" height="12" rx="2" fill="#18181b" />
            <rect x="8" y="9" width="8" height="8" fill="#ea580c" />
          </svg>
        );
      case "tc-packout":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="6" y="5" width="16" height="14" rx="2" fill="#dc2626" />
            <rect x="9" y="8" width="10" height="3" fill="#18181b" />
            <circle cx="8" cy="20" r="2" fill="#18181b" />
            <circle cx="20" cy="20" r="2" fill="#18181b" />
          </svg>
        );
      case "tc-snow-blower":
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="6" y="9" width="11" height="9" rx="2" fill="#dc2626" />
            <path d="M17 12 L24 6" stroke="#18181b" strokeWidth="2.5" />
            <circle cx="13" cy="19" r="3" fill="#18181b" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 28 24" className="h-5 w-6">
            <rect x="5" y="7" width="18" height="10" rx="2" fill="#16a34a" />
            <circle cx="14" cy="12" r="3" fill="#18181b" />
          </svg>
        );
    }
  };
  return <div className="flex h-6 w-7 shrink-0 items-center justify-center">{renderIcon()}</div>;
}

export function TrendingProductThumb({ artworkId }: { artworkId: string }) {
  const renderProduct = () => {
    switch (artworkId) {
      case "tp-dewalt-battery":
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="6" y="20" width="24" height="18" rx="3" fill="#18181b" />
            <rect x="8" y="24" width="20" height="5" fill="#febd17" />
            <rect x="28" y="14" width="22" height="24" rx="3" fill="#febd17" />
            <rect x="31" y="18" width="16" height="8" rx="1" fill="#18181b" />
          </svg>
        );
      case "tp-dewalt-jump":
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="10" y="8" width="36" height="32" rx="5" fill="#febd17" />
            <rect x="15" y="15" width="26" height="20" rx="3" fill="#18181b" />
            <circle cx="28" cy="25" r="5" fill="#febd17" />
          </svg>
        );
      case "tp-bosch-laser":
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="6" y="10" width="26" height="22" rx="2" fill="#0284c7" />
            <rect x="34" y="14" width="16" height="22" rx="3" fill="#1e293b" />
            <circle cx="42" cy="22" r="4" fill="#22c55e" />
          </svg>
        );
      case "tp-metabo-drill":
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="10" y="12" width="28" height="10" rx="2" fill="#0f766e" />
            <rect x="20" y="22" width="8" height="16" fill="#18181b" />
            <rect x="14" y="36" width="20" height="6" rx="1" fill="#0f766e" />
          </svg>
        );
      case "tp-makita-bag":
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="8" y="16" width="40" height="22" rx="4" fill="#008394" />
            <rect x="14" y="22" width="28" height="10" rx="2" fill="#18181b" />
            <circle cx="14" cy="40" r="3.5" fill="#18181b" />
            <circle cx="42" cy="40" r="3.5" fill="#18181b" />
          </svg>
        );
      case "tp-skil-saw":
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="8" y="18" width="28" height="12" rx="3" fill="#dc2626" />
            <rect x="36" y="21" width="14" height="5" rx="1" fill="#cbd5e1" />
            <rect x="16" y="30" width="12" height="8" rx="1" fill="#18181b" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 56 48" className="h-11 w-12">
            <rect x="12" y="10" width="28" height="12" rx="3" fill="#dc2626" />
            <rect x="6" y="13" width="8" height="6" fill="#71717a" />
            <rect x="22" y="22" width="8" height="14" fill="#18181b" />
            <rect x="16" y="35" width="20" height="7" rx="1" fill="#dc2626" />
          </svg>
        );
    }
  };
  return <div className="flex h-12 w-12 shrink-0 items-center justify-center">{renderProduct()}</div>;
}
