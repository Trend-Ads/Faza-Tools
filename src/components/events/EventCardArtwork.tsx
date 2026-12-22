import type { EventCardId } from "./eventsData";

export function EventCardHeader({ id }: { id: EventCardId }) {
  switch (id) {
    case "painting":
      return (
        <div className="flex flex-col items-center text-white">
          <span className="font-heading text-[13px] font-extrabold uppercase tracking-[0.04em] text-white/95">
            TRADE OF THE MONTH:
          </span>
          <span className="font-heading text-[34px] font-black uppercase leading-[0.92] tracking-tight text-white/90">
            PAINTING
          </span>
        </div>
      );
    case "red-hot-deals":
      return (
        <div className="flex flex-col items-center text-white">
          <span className="font-heading text-[16px] font-black italic leading-none text-white">
            Milwaukee
          </span>
          <span className="font-heading mt-0.5 inline-flex items-center gap-1 text-[23px] font-black uppercase leading-[0.94] tracking-tight text-white">
            RED HOT
            <svg viewBox="0 0 16 18" fill="currentColor" className="h-5 w-4 text-white" aria-hidden="true">
              <path d="M9.2 1C11 4.2 13.5 6.4 13.5 10.2C13.5 13.6 11 16.5 8 16.5C5 16.5 2.5 13.8 2.5 10.4C2.5 7.8 4 5.5 5.8 4.2C5.6 6.4 6.8 7.5 7.8 7.5C8.8 7.5 9.6 5.5 9.2 1Z" />
            </svg>
          </span>
          <span className="font-heading text-[26px] font-black uppercase leading-[0.92] tracking-tight text-white">
            DEALS
          </span>
          <span className="font-heading mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide text-white">
            SHOP NOW
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[#4f0b0e]">
              →
            </span>
          </span>
        </div>
      );
    case "tough-deals":
      return (
        <div className="mx-auto inline-flex flex-col items-center rounded-[5px] border border-[#febd17]/50 bg-[#111]/90 px-4 py-1.5 shadow-md">
          <span className="bg-[#febd17] px-2 py-[1px] font-heading text-[14px] font-black tracking-tight text-[#111]">
            DEWALT
          </span>
          <span className="font-heading mt-0.5 text-[15px] font-extrabold uppercase tracking-wide text-white">
            TOUGH DEALS
          </span>
        </div>
      );
    case "teal-deals":
      return (
        <div className="flex flex-col items-center">
          <span className="bg-[#d50019] px-2.5 py-[1px] font-heading text-[13px] font-black italic text-white">
            Makita
          </span>
          <div className="mt-1 -skew-x-[12deg] bg-[#d50019] px-4 py-0.5 shadow">
            <span className="font-heading block text-[22px] font-black uppercase leading-none tracking-tight text-white">
              TEAL
            </span>
          </div>
          <div className="-mt-0.5 -skew-x-[12deg] bg-[#d50019] px-3 py-0.5 shadow">
            <span className="font-heading block text-[17px] font-black uppercase leading-none tracking-tight text-white">
              DEALS
            </span>
          </div>
        </div>
      );
    case "power-deals":
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#007a44] px-2 py-0.5 font-heading text-[12px] font-extrabold lowercase text-white">
            metabo
            <span className="bg-white px-0.5 text-[8px] font-black uppercase text-[#007a44]">
              HPT
            </span>
          </span>
          <span className="font-heading mt-1 -skew-x-[10deg] text-[22px] font-black uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]">
            POWER
          </span>
          <span className="font-heading -skew-x-[10deg] text-[22px] font-black uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]">
            DEALS
          </span>
        </div>
      );
    case "stacked-savings":
      return (
        <div className="flex flex-col items-center leading-[0.88]">
          <span className="font-heading text-[26px] font-black uppercase tracking-tight text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            STACKED
          </span>
          <span className="font-heading text-[26px] font-black uppercase tracking-tight text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            SAVINGS
          </span>
        </div>
      );
    case "holiday-gift-guide":
      return (
        <div className="flex flex-col items-center leading-none">
          <div className="flex items-center gap-1.5">
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-[#b91c1c]" aria-hidden="true">
              <rect x="3" y="8.5" width="14" height="9" rx="1" fill="#14532d" />
              <rect x="2" y="5.5" width="16" height="3.5" rx="0.8" fill="#b91c1c" />
              <rect x="8.8" y="5.5" width="2.4" height="12" fill="#dc2626" />
              <path d="M10 5.5C8 5.5 6.5 4.2 6.8 3C7.1 1.8 9.2 2.5 10 5.5ZM10 5.5C12 5.5 13.5 4.2 13.2 3C12.9 1.8 10.8 2.5 10 5.5Z" stroke="#b91c1c" strokeWidth="1.4" />
            </svg>
            <span className="font-heading text-[26px] font-black tracking-tight text-[#b91c1c]">
              Holiday
            </span>
          </div>
          <span className="font-heading text-[24px] font-black tracking-tight text-[#14532d]">
            Gift Guide
          </span>
        </div>
      );
    case "winter-essentials":
      return (
        <div className="flex flex-col items-center leading-[0.9]">
          <span className="font-heading text-[24px] font-black italic uppercase tracking-tight text-white drop-shadow-[0_2px_6px_rgba(56,189,248,0.65)]">
            WINTER
          </span>
          <span className="font-heading text-[22px] font-black italic uppercase tracking-tight text-sky-100 drop-shadow-[0_2px_6px_rgba(56,189,248,0.65)]">
            ESSENTIALS
          </span>
        </div>
      );
    case "ending-soon":
      return (
        <div className="flex items-center justify-center gap-2 text-white">
          <svg viewBox="0 0 36 36" className="h-9 w-9 text-[#ef4444]" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="2.6" />
            <path d="M17 6H23M20 6V9M20 20L25 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M2 15H9M4 20H10M2 25H8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col items-start leading-[0.9]">
            <span className="font-heading text-[21px] font-black italic uppercase tracking-tight text-white">
              ENDING
            </span>
            <span className="font-heading text-[24px] font-black italic uppercase tracking-tight text-white">
              SOON
            </span>
          </div>
        </div>
      );
    case "member-savings":
      return (
        <div className="mx-auto inline-flex flex-col items-center rounded-[5px] border-2 border-white/85 px-4 py-1.5">
          <span className="font-heading -mt-3 bg-[#101723] px-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
            MEMBER
          </span>
          <span className="font-heading text-[22px] font-black uppercase leading-none tracking-tight text-white">
            SAVINGS
          </span>
        </div>
      );
  }
}
