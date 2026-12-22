"use client";

import { useStorefront } from "../Storefront";
import Image from "next/image";
import Link from "next/link";

function ShopNowButton({ href, brand }: { href: string; brand?: string }) {
  const { setSearch } = useStorefront();
  return (
    <Link
      href={href}
      aria-label={brand ? "Shop " + brand : "Shop member deals"}
      onClick={() => { if (brand) setSearch(brand); }}
      className="font-heading inline-flex items-center w-[123px] max-w-full justify-between rounded-full bg-[#d50019] px-3 py-1.5 text-[14px] leading-[18px] font-bold uppercase tracking-[0.04em] text-white shadow-sm transition-colors hover:bg-[#b50015]"
    >
      <span>SHOP NOW</span>
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#d50019]">
        <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
          <path
            d="M2.5 6H9.5M6.8 3.2L9.6 6L6.8 8.8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}

export function MemberBanner() {
  return (
      <div className="member-banner">
        <div className="member-offer">
          <span className="inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.16em] text-white/90"><span className="h-0.5 w-6 bg-red-500" />Professional power tools</span>
          <h1>Faza member<br />savings</h1>
          <p>Get <strong>12% off</strong> or more on select tools</p>
          <ShopNowButton href="#deals" />
        </div>
      </div>
  );
}

export function HeroCenterBanners() {
  return (
      <div className="brand-promos grid gap-3 sm:grid-cols-2">
        <div className="w-full min-w-0 min-h-[184px] rounded-[10px] bg-[#008294] bg-[url('/images/home/makita.avif')] bg-cover bg-center p-5 text-white">
          <div className="mb-2 w-fit bg-[#e60012] px-2 font-sans text-[clamp(22px,2vw,32px)] leading-tight font-black italic tracking-tighter">Makita</div>
          <h2 className="font-heading text-[clamp(20px,2vw,30px)] leading-none font-bold uppercase">Free tool or battery</h2>
          <p className="mt-2 mb-3 max-w-[55%] text-[clamp(13px,1.14vw,17px)] leading-[1.29] font-normal">with purchase of select Makita LXT kits</p>
          <ShopNowButton href="#products" brand="Makita" />
        </div>
        <div className="w-full min-w-0 min-h-[184px] rounded-[10px] bg-[#061725] bg-[url('/images/home/bosch.avif')] bg-cover bg-center p-5 text-white">
          <Image src="/images/home/bosch-white.svg" alt="Bosch" width={146} height={38} className="mb-2 w-[38%]" />
          <h2 className="font-heading text-[clamp(20px,2vw,30px)] leading-none font-bold uppercase">Bosch savings</h2>
          <p className="mt-2 mb-3 max-w-[56%] text-[clamp(13px,1.14vw,17px)] leading-[1.29] font-normal">Save &#8377;850&ndash;&#8377;5,000 on select Bosch orders of &#8377;8,500+</p>
          <ShopNowButton href="#products" brand="Bosch" />
        </div>
      </div>
  );
}
