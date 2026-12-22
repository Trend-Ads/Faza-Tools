"use client";

import { useStorefront } from "../Storefront";
import Link from "next/link";
import { BrandsGlobeIcon } from "../navbar/NavIcons";
import { BRAND_TILES } from "./brandsData";
import { BrandTileArtwork } from "./BrandTileArtwork";

export function ShopByBrandSection() {
  const { setSearch } = useStorefront();
  return (
    <section
      id="brands"
      aria-label="Shop by Brand"
      className="w-full bg-white pb-12 pt-2"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Section Header */}
        <div className="catalog-heading mb-3.5 flex flex-wrap items-center gap-2 sm:gap-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <BrandsGlobeIcon className="h-[18px] w-[18px]" />
            <h2 className="font-heading text-[16px] sm:text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
              SHOP BY BRAND
            </h2>
          </div>

          <div className="h-px flex-1 bg-[#e0e0e0]" />

          <Link
            href="#products"
            className="font-heading inline-flex shrink-0 items-center max-sm:gap-1 max-sm:px-2 max-sm:text-[10px] gap-3 rounded-full bg-[#d50019] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.03em] text-white transition-colors hover:bg-[#b50015]"
          >
            <span>SHOP ALL BRANDS</span>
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
        </div>

        {/* 6x3 Brand Tile Grid */}
        <div className="mobile-rail brands-grid grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {BRAND_TILES.map((brand) => (
            <Link
              key={brand.id}
              href="#products"
              onClick={() => setSearch(brand.name)}
              aria-label={`Shop ${brand.name}`}
              className={`group flex h-[clamp(65px,5.6vw,85px)] items-center justify-center rounded-[8px] px-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.bgClass}`}
            >
              <div className="transition-transform duration-200 group-hover:scale-105">
                <BrandTileArtwork id={brand.id} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
