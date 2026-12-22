"use client";

import { useStorefront } from "../Storefront";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  EXPLORE_PRODUCTS,
  EXPLORE_TABS,
  type ExploreTabId,
} from "./exploreData";
import { ExploreBrandPill } from "./ExploreProductArtwork";

export function ExploreProductsSection() {
  const { add, search, setSearch } = useStorefront();
  const [activeTab, setActiveTab] = useState<ExploreTabId>("featured");
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const visibleProducts = EXPLORE_PRODUCTS.filter(p => search
    ? [p.title, p.sku, p.brand].join(" ").toLowerCase().includes(search.toLowerCase())
    : p.tabIds.includes(activeTab)).slice(0, search ? undefined : 12);

  const handleAdd = (id: string) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <section
      id="products"
      aria-label="Explore Products"
      className="w-full bg-[#1f1f1f] py-8 text-white"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Header Bar + Interactive Filter Tabs */}
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#d50019] text-white">
              <svg viewBox="0 0 18 18" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
                <ellipse cx="9" cy="9" rx="3" ry="6.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2.5 9H15.5" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
            <h2 className="font-heading text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-white">
              EXPLORE PRODUCTS
            </h2>
          </div>

          <div className="hidden h-px flex-1 bg-white/15 xl:block" />

          <div
            role="tablist"
            aria-label="Explore product categories"
            className="mobile-rail flex flex-wrap items-center gap-2"
          >
            {EXPLORE_TABS.map((tab) => {
              const isActive = !search && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={!search && isActive}
                  onClick={() => { setSearch(""); setActiveTab(tab.id); }}
                  className={`font-heading rounded-full px-3.5 py-1.5 text-[14px] xl:text-[16px] leading-[20px] font-bold uppercase tracking-[0.03em] transition-colors ${
                    isActive
                      ? "bg-[#d50019] text-white shadow-xs"
                      : "bg-[#3a3a3a] text-white/95 hover:bg-[#4c4c4c]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {search && (
          <div role="status" className="mt-4 flex items-center justify-between gap-3">
            <p className="break-all">{visibleProducts.length} results for &ldquo;{search}&rdquo;</p>
            <button className="shrink-0 underline" onClick={() => setSearch("")}>Clear search</button>
          </div>
        )}
        <div className="mobile-rail products-grid mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => {
            const isAdded = Boolean(addedIds[product.id]);
            const isDiscounted = Boolean(product.badge);

            return (
              <article
                key={product.id}
                className="flex min-h-[184px] min-w-0 flex-col rounded-[8px] bg-white p-2 text-[#1a1a1a] shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Top Row: Brand Pill + Hot Deal / Price Drop */}
                <div className="flex items-center justify-between gap-2">
                  <ExploreBrandPill brand={product.brand} />

                  {product.badge === "hot-deal" && (
                    <span className="font-heading inline-flex items-center gap-1 text-[14px] leading-none font-bold uppercase tracking-[0.02em] text-[#d50019]">
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
                        <path
                          d="M8.5 4.2C9.5 5.6 10.5 6.8 10.5 8.5C10.5 9.9 9.4 11 8 11C6.6 11 5.5 9.9 5.5 8.5C5.5 7.4 6.2 6.4 7 5.8C7 6.8 7.6 7.3 8 7.3C8.5 7.3 8.8 6.4 8.5 4.2Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>HOT DEAL</span>
                    </span>
                  )}

                  {product.badge === "price-drop" && (
                    <span className="font-heading inline-flex items-center gap-1 text-[14px] leading-none font-bold uppercase tracking-[0.02em] text-[#2e7d32]">
                      <svg
                        viewBox="0 0 16 12"
                        fill="none"
                        className="h-3 w-3.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M1.5 2.5L6 7L9 4L14.5 9.5M11 9.5H14.5V6"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>PRICE DROP</span>
                    </span>
                  )}
                </div>

                {/* Product Title */}
                <Link
                  href={product.href}
                  className="my-1 block truncate text-[15px] leading-[18px] font-normal text-[#222222] hover:text-[#d50019] hover:underline"
                >
                  {product.title}
                </Link>

                {/* Bottom Split: Image Left + Details Right */}
                <div className="flex items-center gap-3">
                  <Link
                    href={product.href}
                    className="flex h-[84px] w-[88px] shrink-0 items-center justify-center"
                  >
                    <Image src={product.imageSrc} alt={product.title} width={88} height={82} unoptimized className="h-[82px] w-full object-contain" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] leading-5 text-[#737373]">
                      SKU# {product.sku}
                    </div>

                    <div className="mt-0.5 flex items-center gap-1 text-[13px] leading-5 font-normal text-[#2e7d32]">
                      <svg
                        viewBox="0 0 12 12"
                        fill="none"
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6.2L4.6 8.8L10 3.2"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{product.stockStatus}</span>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span
                          className={`font-heading text-[25px] font-bold leading-[21px] ${
                            isDiscounted ? "text-[#d50019]" : "text-[#1a1a1a]"
                          }`}
                        >
                          {product.price}
                        </span>

                        {product.discountPercent && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#2e7d32]">
                            <svg
                              viewBox="0 0 14 14"
                              fill="currentColor"
                              className="h-2.5 w-2.5"
                              aria-hidden="true"
                            >
                              <path d="M2 2.8C2 2.36 2.36 2 2.8 2H6.4L11.7 7.3C12 7.6 12 8.1 11.7 8.4L8.4 11.7C8.1 12 7.6 12 7.3 11.7L2 6.4V2.8Z" />
                            </svg>
                            <span>{product.discountPercent}</span>
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => { add(product); handleAdd(product.id); }}
                        className={`shrink-0 rounded-full border px-3 py-1 text-[13px] font-normal transition-colors ${
                          isAdded
                            ? "border-[#2e7d32] bg-[#2e7d32] text-white"
                            : "border-[#0076ce] text-[#0076ce] hover:bg-[#0076ce] hover:text-white"
                        }`}
                      >
                        {isAdded ? "✓ Added" : "+ Add"}
                      </button>
                    </div>

                    {product.cartNote && (
                      <div className="mt-1 text-[11px]">
                        <span className="font-bold text-[#d50019]">
                          {product.cartNote}
                        </span>{" "}
                        <span className="text-[#333]">applied in cart</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
