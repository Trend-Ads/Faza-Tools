import type { BrandTileId } from "./brandsData";

export function BrandTileArtwork({ id }: { id: BrandTileId }) {
  switch (id) {
    case "milwaukee":
      return (
        <div className="flex flex-col items-center">
          <span className="font-heading text-[25px] font-black italic leading-none tracking-tight text-white -rotate-6">
            Milwaukee
          </span>
          <svg viewBox="0 0 110 14" className="mt-0.5 h-3 w-[104px]" aria-hidden="true">
            <path d="M4 9 L104 2 L97 8 L66 7 L60 11 L54 8 L8 12 Z" fill="#ffffff" />
          </svg>
        </div>
      );
    case "bosch":
      return (
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 36 36" className="h-8 w-8 text-white" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="15.5" stroke="currentColor" strokeWidth="2.4" />
            <circle cx="18" cy="18" r="9.5" stroke="currentColor" strokeWidth="2" />
            <path d="M12.5 11.5V24.5M23.5 11.5V24.5M12.5 18H23.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <span className="font-heading text-[26px] font-black tracking-[0.04em] text-white">
            BOSCH
          </span>
        </div>
      );
    case "honda":
      return (
        <span className="font-serif text-[24px] font-black tracking-[0.08em] text-white">
          HONDA
        </span>
      );
    case "klein-tools":
      return (
        <div className="flex flex-col items-center leading-[0.88] text-[#111111]">
          <span className="font-serif text-[22px] font-black tracking-tight">KLEIN</span>
          <span className="font-serif text-[22px] font-black tracking-tight">TOOLS</span>
        </div>
      );
    case "toro":
      return (
        <div className="flex h-12 w-16 items-center justify-center rounded-[10px] bg-[#be1622] px-2 shadow-inner">
          <span className="font-serif text-[17px] font-black tracking-tight text-white">
            TORO
          </span>
        </div>
      );
    case "yeti":
      return (
        <span className="font-heading text-[38px] font-black leading-none tracking-[-0.02em] text-white">
          YETI
        </span>
      );
    case "dewalt":
      return (
        <div className="border-y-[3px] border-[#111111] px-1.5 py-0.5">
          <span className="font-heading block text-[28px] font-black leading-none tracking-tight text-[#111111]">
            DEWALT
          </span>
        </div>
      );
    case "ego":
      return (
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 120 34" className="h-9 w-auto" aria-hidden="true">
            <path d="M8 5 H40 L37 10 H5 Z" fill="#6cc24a" />
            <path d="M4 15 H36 L33 20 H1 Z" fill="#6cc24a" />
            <path d="M0 25 H32 L29 30 H-3 Z" fill="#6cc24a" />
            <text
              x="44"
              y="28"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.8"
              fontSize="29"
              fontWeight="900"
              fontStyle="italic"
              letterSpacing="1"
            >
              GO
            </text>
          </svg>
        </div>
      );
    case "metabo-hpt":
      return (
        <div className="flex items-center gap-1.5">
          <span className="font-heading text-[24px] font-extrabold lowercase tracking-tight text-white">
            metabo
          </span>
          <span className="-skew-x-[12deg] rounded-[2px] bg-white px-1.5 py-0.5 font-heading text-[13px] font-black italic leading-none text-[#006838]">
            HPT
          </span>
        </div>
      );
    case "flex":
      return (
        <span className="font-heading text-[38px] font-black leading-none tracking-[0.04em] text-white">
          FLEX
        </span>
      );
    case "jet":
      return (
        <div className="inline-flex items-center rounded-[5px] border-[3px] border-[#999999] bg-gradient-to-b from-[#f5f5f5] via-[#d9d9d9] to-[#a8a8a8] px-5 py-1 shadow-md">
          <span className="font-heading text-[26px] font-black italic leading-none tracking-wider text-[#1a1a1a]">
            JET
          </span>
        </div>
      );
    case "festool":
      return (
        <span className="font-heading text-[24px] font-black uppercase tracking-[0.06em] text-[#43b02a]">
          FESTOOL
        </span>
      );
    case "makita":
      return (
        <div className="bg-[#e60012] px-4 py-1">
          <span className="font-heading block text-[26px] font-black italic leading-none tracking-tight text-white">
            Makita
          </span>
        </div>
      );
    case "stihl":
      return (
        <span className="font-heading text-[31px] font-black italic tracking-[0.05em] text-white">
          STIHL
        </span>
      );
    case "fein":
      return (
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#e85c1b]">
            <span className="font-serif text-[12px] font-bold italic text-white">
              Fein
            </span>
          </div>
          <span className="font-heading text-[28px] font-black tracking-[0.04em] text-white">
            FEIN
          </span>
        </div>
      );
    case "skil":
      return (
        <span className="font-heading text-[36px] font-black italic leading-none tracking-wide text-white">
          SKIL
        </span>
      );
    case "ridgid":
      return (
        <div className="flex flex-col items-center">
          <span className="font-heading text-[28px] font-black leading-none tracking-[0.04em] text-white">
            RIDGID
          </span>
          <span className="mt-1 h-[3.5px] w-full bg-[#e10a1d]" />
        </div>
      );
    case "knaack":
      return (
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="font-heading text-[48px] font-black leading-none text-[#f26522] drop-shadow-[0_1px_0_#111]"
          >
            K
          </span>
          <span className="font-heading absolute bg-[#181818] px-1.5 py-[1px] text-[15px] font-black tracking-[0.04em] text-white ring-1 ring-[#f26522]">
            KNAACK
          </span>
        </div>
      );
  }
}
