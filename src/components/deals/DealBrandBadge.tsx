import type { TopDealCardItem } from "./dealsData";

export function DealBrandBadge({ brand }: { brand: TopDealCardItem["brand"] }) {
  switch (brand) {
    case "ego":
      return (
        <div className="inline-flex items-baseline leading-none">
          <span className="font-heading text-[22px] font-black italic tracking-tighter text-white drop-shadow-xs">
            EGO
          </span>
        </div>
      );
    case "dewalt":
      return (
        <div className="inline-flex items-center border border-white/80 bg-[#febd17] px-2 py-0.5 shadow-xs">
          <span className="font-heading text-[14px] font-black tracking-tight text-[#141414]">
            DEWALT
          </span>
        </div>
      );
    case "milwaukee":
      return (
        <div className="inline-flex flex-col items-start leading-none">
          <span className="font-heading text-[17px] font-extrabold italic tracking-tight text-white">
            Milwaukee
          </span>
          <svg viewBox="0 0 90 9" className="h-2 w-[72px]" aria-hidden="true">
            <path d="M2 3.5 L86 1.5 L81 7 L58 4.8 L54 7 L49 4.8 L5 6.5 Z" fill="#ffffff" />
          </svg>
        </div>
      );
    case "metabo-hpt":
      return (
        <div className="inline-flex items-center gap-1 rounded-sm bg-[#036131]/70 px-1.5 py-0.5 ring-1 ring-white/25">
          <span className="font-heading text-[14px] font-extrabold lowercase tracking-tight text-white">
            metabo
          </span>
          <span className="bg-white px-1 py-[1px] font-heading text-[9px] font-black italic text-[#036131]">
            HPT
          </span>
        </div>
      );
    case "makita":
      return (
        <div className="inline-flex items-center bg-[#d50019] px-2 py-0.5 shadow-xs">
          <span className="font-heading text-[15px] font-black italic tracking-tight text-white">
            Makita
          </span>
        </div>
      );
    case "jet":
      return (
        <div className="inline-flex items-center rounded-[3px] border border-white/70 bg-gradient-to-b from-[#f3f3f3] to-[#c7c7c7] px-2.5 py-0.5 shadow-xs">
          <span className="font-heading text-[14px] font-black italic tracking-tight text-[#cf1124]">
            JET
          </span>
        </div>
      );
    case "wiha":
      return (
        <div className="inline-flex items-center gap-1">
          <span className="font-heading text-[21px] font-extrabold lowercase tracking-tight text-white">
            wiha
          </span>
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/80 text-[8px] font-bold text-white">
            W
          </span>
        </div>
      );
  }
}
