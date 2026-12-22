import type { FeaturedBrand } from "./navData";

export function BrandWordmark({ id }: { id: FeaturedBrand["id"] }) {
  switch (id) {
    case "milwaukee":
      return (
        <div className="inline-flex flex-col items-start">
          <span className="font-heading text-[24px] font-extrabold italic leading-none tracking-tight text-[#db011c]">
            Milwaukee
          </span>
          <svg viewBox="0 0 120 12" className="mt-0.5 h-2.5 w-[108px]" aria-hidden="true">
            <path d="M2 5 L112 2 L105 9 L78 6 L72 9 L66 6 L6 8 Z" fill="#db011c" />
          </svg>
        </div>
      );
    case "dewalt":
      return (
        <div className="inline-flex items-center bg-[#1a1a1a] px-3 py-1.5">
          <span className="font-heading text-[21px] font-black tracking-tight text-[#febd17]">
            DEWALT
          </span>
        </div>
      );
    case "makita":
      return (
        <div className="inline-flex items-center bg-[#d70018] px-3 py-1">
          <span className="font-heading text-[23px] font-extrabold italic tracking-tight text-white">
            Makita
          </span>
        </div>
      );
    case "ego":
      return (
        <div className="inline-flex items-center gap-1">
          <span className="font-heading text-[25px] font-black italic tracking-tighter text-[#53b829]">
            E
          </span>
          <span className="font-heading text-[25px] font-black italic tracking-tight text-[#222]">
            GO
          </span>
        </div>
      );
    case "honda":
      return (
        <div className="inline-flex items-center">
          <span className="font-heading text-[21px] font-black tracking-wider text-[#d50019]">
            HONDA
          </span>
        </div>
      );
    case "jet":
      return (
        <div className="inline-flex items-center rounded border-2 border-[#7b7b7b] bg-gradient-to-b from-[#f3f3f3] to-[#c7c7c7] px-3.5 py-0.5 shadow-inner">
          <span className="font-heading text-[21px] font-black italic tracking-tight text-[#cf1124]">
            JET
          </span>
        </div>
      );
  }
}
