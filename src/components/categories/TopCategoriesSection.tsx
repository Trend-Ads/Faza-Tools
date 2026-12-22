import Image from "next/image";
import Link from "next/link";
import { ShopAllGridIcon } from "../navbar/NavIcons";
import { TOP_CATEGORIES } from "./categoriesData";

export function TopCategoriesSection() {
  return (
    <section
      aria-label="Top Categories"
      className="w-full bg-white pb-4 pt-2"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Centered Brand Tagline */}
        <div className="mb-4 text-center">
          <p className="font-heading text-[22px] sm:text-[30px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
            THE RIGHT TOOLS{" "}
            <span className="text-[#d50019]">
              DO IT.<sup className="text-[11px] font-bold">™</sup>
            </span>
          </p>
        </div>

        {/* Section Header */}
        <div className="catalog-heading mb-3.5 flex flex-wrap items-center gap-2 sm:gap-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <ShopAllGridIcon className="h-4 w-4 text-[#d50019]" />
            <h2 className="font-heading text-[16px] sm:text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
              TOP CATEGORIES
            </h2>
          </div>

          <div className="h-px flex-1 bg-[#e0e0e0]" />

          <Link
            href="/categories"
            className="font-heading inline-flex shrink-0 items-center max-sm:gap-1 max-sm:px-2 max-sm:text-[10px] gap-3 rounded-full bg-[#d50019] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.03em] text-white transition-colors hover:bg-[#b50015]"
          >
            <span>SHOP BY CATEGORY</span>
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

        {/* 8x2 Top Categories Grid */}
        <div className="mobile-rail categories-grid grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {TOP_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-[8px] bg-[#efefef] transition-shadow hover:shadow-md"
            >
              {/* Product Cutout PNG or Vector Fallback */}
              <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Image src={`/images/home/tc-${category.id}.avif`} alt="" fill unoptimized className="object-cover" />
              </div>

              {/* Translucent Dark Label Ribbon */}
              <div className="relative z-10 w-full bg-[#2a2a2a]/72 px-1.5 py-2.5 text-center backdrop-blur-[1px] transition-colors group-hover:bg-[#1a1a1a]/85">
                <span className="font-heading block truncate text-[clamp(14px,1.34vw,20px)] font-bold leading-none uppercase tracking-[0.01em] text-white">
                  {category.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
