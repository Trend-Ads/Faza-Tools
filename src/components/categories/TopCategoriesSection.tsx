"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShopAllGridIcon } from "../navbar/NavIcons";
import { TOP_CATEGORIES } from "./categoriesData";

export function TopCategoriesSection() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section
      id="categories"
      aria-label="Top Categories"
      className="w-full bg-white pb-4 pt-2"
    >
      <div className="mx-auto w-full">
        {/* Section Header */}
        <div className="catalog-heading mb-3.5 flex flex-wrap items-center gap-2 sm:gap-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <ShopAllGridIcon className="h-4 w-4 text-[#d50019]" />
            <h2 className="font-heading text-[16px] sm:text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
              TOP CATEGORIES
            </h2>
          </div>

          <div className="h-px flex-1 bg-[#e0e0e0]" />

          <button type="button" aria-expanded={expanded} aria-controls="category-list" onClick={() => setExpanded(!expanded)} className="shrink-0 text-sm font-bold text-[#ce0019]">
            {expanded ? "Show fewer" : "View all"}
          </button>
        </div>

        {/* 8x2 Top Categories Grid */}
        <div id="category-list" className="mobile-rail categories-grid grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-4">
          {TOP_CATEGORIES.slice(0, expanded ? undefined : 8).map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group relative flex h-36 lg:h-[clamp(132px,11vw,168px)] flex-col justify-end overflow-hidden rounded-[8px] bg-[#efefef] transition-shadow hover:shadow-md"
            >
              {/* Product Cutout PNG or Vector Fallback */}
              <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Image src={`/images/home/tc-${category.id}.avif`} alt="" fill unoptimized className="object-contain" />
              </div>

              {/* Translucent Dark Label Ribbon */}
              <div className="relative z-10 w-full bg-black/75 px-1.5 py-2.5 text-center backdrop-blur-[1px] transition-colors group-hover:bg-[#1a1a1a]/85">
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
