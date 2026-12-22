import type { ExploreBrandId } from "./exploreData";

export function ExploreBrandPill({ brand }: { brand: ExploreBrandId }) {
  switch (brand) {
    case "dewalt":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#febd17] px-2 py-0.5 font-heading text-[11px] font-black tracking-tight text-[#111]">
          DEWALT
        </span>
      );
    case "fein":
      return (
        <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#2f3c44] px-2 py-0.5 font-heading text-[11px] font-black tracking-wide text-white">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#e85c1b]" />
          FEIN
        </span>
      );
    case "metabo-hpt":
      return (
        <span className="inline-flex items-center gap-0.5 rounded-[3px] bg-[#007a44] px-2 py-0.5 font-heading text-[11px] font-extrabold lowercase text-white">
          metabo
          <span className="ml-0.5 rounded-[1px] bg-white px-0.5 text-[7px] font-black uppercase text-[#007a44]">
            HPT
          </span>
        </span>
      );
    case "bosch":
      return (
        <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#013e6b] px-2 py-0.5 font-heading text-[11px] font-black tracking-wider text-white">
          <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full border border-white text-[6px]">
            H
          </span>
          BOSCH
        </span>
      );
    case "milwaukee":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#cf0a1d] px-2 py-0.5 font-heading text-[11px] font-extrabold italic text-white">
          Milwaukee
        </span>
      );
    case "makita":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#008394] px-2 py-0.5 font-heading text-[11px] font-black italic text-white">
          Makita
        </span>
      );
    case "irwin":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#0b3b75] px-2 py-0.5 font-heading text-[11px] font-black tracking-wider text-white">
          IRWIN
        </span>
      );
    case "ego":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#2a2a2a] px-2 py-0.5 font-heading text-[11px] font-black italic text-[#6cc24a]">
          EGO
        </span>
      );
    case "flex":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#111111] px-2 py-0.5 font-heading text-[11px] font-black tracking-wider text-white">
          FLEX
        </span>
      );
    case "klein":
      return (
        <span className="inline-flex items-center rounded-[3px] bg-[#fdc500] px-2 py-0.5 font-heading text-[11px] font-black text-[#111]">
          KLEIN
        </span>
      );
  }
}
