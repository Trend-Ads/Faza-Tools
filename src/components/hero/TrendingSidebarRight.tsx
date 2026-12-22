"use client";

import { useStorefront } from "../Storefront";
import Link from "next/link";
import { useState } from "react";
import { ViewAllCircleArrow } from "../navbar/NavIcons";
import Image from "next/image";
import { TRENDING_PRODUCTS } from "./heroData";

export function TrendingSidebarRight() {
  return (
    <aside aria-label="Tool Crib" className="flex min-w-0 flex-col">
      {/* Top Tool Crib Pill Card */}
      <Link
        href="#services"
        className="mb-3 flex items-center justify-between rounded-[8px] border border-[#dcdcdc] bg-white px-3 py-2 shadow-2xs transition-colors hover:border-[#b5b5b5]"
      >
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 20 18" fill="none" className="h-4 w-4 text-[#444]" aria-hidden="true">
            <rect x="2" y="2.5" width="16" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 6.5H10M5 9.5H15M5 12.5H13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-heading text-[16px] font-black italic tracking-wider text-[#222]">
              Service centre
            </span>
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#555]">
              REPAIRS &amp; RENTALS
            </span>
          </div>
        </div>
        <ViewAllCircleArrow variant="dark" />
      </Link>


      <div className="hidden lg:flex lg:flex-1 lg:flex-col"><TrendingProducts /></div>
    </aside>
  );
}

export function TrendingProducts() {
  const { add } = useStorefront();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleQuickAdd = (id: string) => {
    const product = TRENDING_PRODUCTS.find(item => item.id === id);
    if (product) add({ ...product, price: product.dollars, imageSrc: "/images/home/" + id + ".jpg" });
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }));
    }, 1400);
  };

  return (
    <div className="trend-products flex flex-1 flex-col">
      {/* Trending Products Heading */}
      <div className="mb-2 flex items-center gap-1.5 px-0.5">
        <svg viewBox="0 0 18 14" fill="none" className="h-3.5 w-4 text-[#2e7d32]" aria-hidden="true">
          <path
            d="M1.5 11.5L6.5 6.5L10 9.5L16.5 2.5M12 2.5H16.5V7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 className="font-heading text-[16px] font-bold leading-none uppercase tracking-[0.02em] text-[#1a1a1a]">
          TRENDING PRODUCTS
        </h2>
      </div>

      {/* Product Rows */}
      <ul className="mobile-rail flex flex-1 flex-col justify-between">
        {TRENDING_PRODUCTS.map((product) => {
          const isAdded = Boolean(addedIds[product.id]);
          return (
            <li key={product.id} className="flex items-center gap-1.5 py-1">
              <Link href={product.href} className="shrink-0">
                <Image src={`/images/home/${product.id}.jpg`} width={54} height={54} alt={product.title} className="size-[clamp(38px,3.6vw,54px)] object-contain" />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  href={product.href}
                  className="line-clamp-2 text-[clamp(11px,0.81vw,12px)] leading-[1.33] text-[#262626] hover:text-[#d50019] hover:underline"
                >
                  {product.title}
                </Link>

                <div className="mt-1 flex flex-wrap items-center gap-1">
                  <span
                    className={`font-heading text-[16px] font-bold leading-[22px] ${
                      product.isOnSale ? "text-[#d50019]" : "text-[#1a1a1a]"
                    }`}
                  >
                    {product.dollars}
                    <sup className="ml-[1px] text-[12px] font-bold">{product.cents}</sup>
                  </span>

                  {product.discountBadge && (
                    <span className="inline-flex items-center gap-1 text-[13px] font-normal text-[#2e7d32]">
                      <svg
                        viewBox="0 0 14 14"
                        fill="currentColor"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <path d="M2 2.8C2 2.36 2.36 2 2.8 2H6.4L11.7 7.3C12 7.6 12 8.1 11.7 8.4L8.4 11.7C8.1 12 7.6 12 7.3 11.7L2 6.4V2.8Z" />
                      </svg>
                      <span>{product.discountBadge}</span>
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleQuickAdd(product.id)}
                aria-label={`Quick add ${product.title}`}
                title={isAdded ? "Added to cart" : "Quick add"}
                className={`inline-flex h-4 w-4 self-end mb-1 shrink-0 items-center justify-center rounded-full text-white transition-colors ${
                  isAdded
                    ? "bg-[#2e7d32]"
                    : "bg-[#0076ce] hover:bg-[#005ea6]"
                }`}
              >
                {isAdded ? (
                  <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M2.5 6.2L4.8 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M6 2.5V9.5M2.5 6H9.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
