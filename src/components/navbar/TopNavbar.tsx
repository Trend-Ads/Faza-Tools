import Link from "next/link";
import { FastShippingIcon, TruckShippingIcon } from "./NavIcons";

export function TopNavbar() {
  return (
    <div className="w-full bg-[#e3121b] text-white">
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-x-1 gap-y-1 px-2.5 py-[3px] lg:px-[3%]">
        <div className="flex flex-wrap items-center gap-x-8 sm:gap-x-12 gap-y-1">
          <Link
            href="/shipping-info"
            className="font-heading hidden sm:inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] leading-none font-bold uppercase tracking-[0.03em] text-white hover:underline"
          >
            <FastShippingIcon className="h-3.5 w-3.5 shrink-0" />
            <span>FAST SHIPPING &amp; PICKUP</span>
          </Link>
          <Link
            href="/free-shipping"
            className="font-heading inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] leading-none font-bold uppercase tracking-[0.03em] text-white hover:underline"
          >
            <TruckShippingIcon className="h-3.5 w-4 shrink-0" />
            <span>FREE SHIPPING OVER ₹16,999</span>
          </Link>
        </div>

        <div className="font-heading text-[10px] sm:text-[12px] leading-none font-bold uppercase tracking-[0.03em] text-white">
          SALES &bull; SERVICE &bull; RENTALS <span className="hidden sm:inline">SINCE 1948</span>
        </div>
      </div>
    </div>
  );
}
