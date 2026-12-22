"use client";

import Image from "next/image";
import Link from "next/link";
import { formatINR, useCart } from "../cart/CartContext";
import {
  TRENDING_SIDEBAR_CATEGORIES,
  TRENDING_SIDEBAR_PRODUCTS,
  type SidebarCategory,
} from "./storefrontData";

function SidebarCatIcon({ icon }: { icon: SidebarCategory["icon"] }) {
  switch (icon) {
    case "drill":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <path d="M3 6h9l2-1.5h2.5v5H14L12 8H8v7H5.5V8H3V6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "saw":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10" cy="10" r="2" fill="currentColor" />
        </svg>
      );
    case "grinder":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <rect x="7" y="7" width="10" height="5" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="5.5" cy="11.5" r="3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "sander":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <rect x="3" y="12" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6 12V8a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "fasten":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <path d="M4 13l5-5 4 4-5 5-4-4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M11 6l3-3 3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "cordless":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <path d="M11 2 5.5 11h4L9 18l5.5-9h-4L11 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "welding":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <path d="M5 15V7a5 5 0 0 1 10 0v8l-5 2.5L5 15Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="7" y="8" width="6" height="3" rx="0.5" fill="currentColor" />
        </svg>
      );
    case "cleaning":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <rect x="5" y="7" width="10" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "measuring":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <rect x="3" y="5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 5v3M10 5v4M13 5v3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "accessories":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-neutral-700" aria-hidden="true">
          <rect x="4" y="4" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="11" y="4" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="4" y="11" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="11" y="11" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function StoreSidebar() {
  const { addItem, openCart } = useCart();

  return (
    <aside className="hidden flex-col gap-5 lg:flex">
      {/* Trending Categories */}
      <div className="overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white shadow-2xs">
        <div className="bg-[#d6001c] px-4 py-2.5">
          <h2 className="font-heading text-[14.5px] font-extrabold uppercase tracking-[0.04em] text-white">
            TRENDING CATEGORIES
          </h2>
        </div>
        <ul className="divide-y divide-[#f0f0f0]">
          {TRENDING_SIDEBAR_CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <Link
                href={cat.href}
                className="group flex items-center justify-between px-3.5 py-2.5 text-[13px] font-medium text-[#1f2937] transition-colors hover:bg-neutral-50 hover:text-[#d6001c]"
              >
                <span className="flex items-center gap-2.5">
                  <SidebarCatIcon icon={cat.icon} />
                  <span>{cat.label}</span>
                </span>
                <span className="text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#d6001c]">
                  &rsaquo;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Trending Products */}
      <div className="overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white shadow-2xs">
        <div className="bg-[#d6001c] px-4 py-2.5">
          <h2 className="font-heading text-[14.5px] font-extrabold uppercase tracking-[0.04em] text-white">
            TRENDING PRODUCTS
          </h2>
        </div>
        <ul className="divide-y divide-[#f0f0f0]">
          {TRENDING_SIDEBAR_PRODUCTS.map((product) => (
            <li key={product.id} className="px-3 py-2.5">
              <button
                type="button"
                onClick={() => {
                  addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    imageSrc: product.imageSrc,
                  });
                  openCart();
                }}
                className="group flex w-full items-center gap-2.5 text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-neutral-100 bg-white p-0.5">
                  <Image
                    src={product.imageSrc}
                    alt={product.title}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[12px] font-semibold leading-snug text-[#1f2937] group-hover:text-[#d6001c]">
                    {product.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                    <span className="text-[12.5px] font-extrabold text-[#d6001c]">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-[10.5px] text-neutral-400 line-through">
                      {formatINR(product.mrp)}
                    </span>
                    <span className="text-[10.5px] font-bold text-[#d6001c]">
                      {product.discount}
                    </span>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <Link
          href="#top-deals"
          className="flex items-center justify-center gap-1 border-t border-[#efefef] py-2.5 text-[12px] font-bold text-[#1f2937] transition-colors hover:bg-neutral-50 hover:text-[#d6001c]"
        >
          <span>View All Trending</span>
          <span>&rsaquo;</span>
        </Link>
      </div>
    </aside>
  );
}
