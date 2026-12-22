import Image from "next/image";
import Link from "next/link";
import { ShopAllGridIcon, ViewAllCircleArrow } from "../navbar/NavIcons";

import { FEATURED_CATEGORIES } from "./featuredCategoriesData";

export function FeaturedCategoriesSection() {
  return (
    <section
      id="departments"
      aria-label="Featured Categories"
      className="w-full bg-white py-10"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Section Header */}
        <div className="catalog-heading mb-4 flex flex-wrap items-center gap-2 sm:gap-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <ShopAllGridIcon className="h-4 w-4 text-[#d50019]" />
            <h2 className="font-heading text-[16px] sm:text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
              FEATURED CATEGORIES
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

        {/* 5x2 Featured Category Columns */}
        <div className="featured-grid grid grid-cols-1 gap-x-3.5 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURED_CATEGORIES.map((group) => (
            <div key={group.id} className="flex flex-col">
              {/* Top Category Image Card */}
              <Link
                href={group.href}
                className="group relative flex h-[138px] flex-col justify-end overflow-hidden rounded-[8px] bg-[#efefef] transition-shadow hover:shadow-md"
              >
                <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image src={`/images/home/featured-${group.id}.avif`} alt="" fill unoptimized className="object-cover" />
                </div>

                <div className="relative z-10 w-full bg-[#2a2a2a]/78 px-2 py-2.5 text-center backdrop-blur-[1px] transition-colors group-hover:bg-[#1a1a1a]/88">
                  <span className="font-heading block truncate text-[clamp(16px,1.34vw,20px)] font-bold leading-none uppercase tracking-[0.015em] text-white">
                    {group.title}
                  </span>
                </div>
              </Link>

              {/* 5 Stacked Subcategory Pill Links */}
              <ul className="mt-2 flex flex-col gap-1.5">
                {group.subcategories.map((sub) => (
                  <li key={sub.label}>
                    <Link
                      href={sub.href}
                      className="group flex items-center justify-between gap-2 rounded-[6px] border border-[#e3e3e3] bg-white px-2.5 py-1.5 transition-all hover:border-[#c8c8c8] hover:shadow-2xs"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Image src={sub.imageSrc} alt="" width={28} height={28} unoptimized className="size-7 shrink-0 object-contain" />
                        <span className="truncate text-[14px] leading-[17px] font-normal text-[#222222] group-hover:text-[#d50019]">
                          {sub.label}
                        </span>
                      </div>

                      <ViewAllCircleArrow variant="dark" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
