"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatINR, useCart } from "../cart/CartContext";
import {
  TOP_CATEGORY_TILES,
  TOP_DEAL_PRODUCTS,
  type StoreProduct,
} from "./storefrontData";

function DealCard({ product }: { product: StoreProduct }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      imageSrc: product.imageSrc,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="relative flex flex-col justify-between rounded-[6px] border border-[#e5e7eb] bg-white p-3.5 shadow-2xs transition-shadow hover:shadow-md">
      <span className="absolute left-2.5 top-2.5 z-10 rounded-[3px] bg-[#d6001c] px-1.5 py-0.5 text-[11px] font-extrabold leading-none text-white">
        {product.discount}
      </span>

      <div className="flex h-[138px] items-center justify-center p-2">
        <Image
          src={product.imageSrc}
          alt={product.title}
          width={180}
          height={160}
          className="max-h-[126px] w-auto object-contain transition-transform duration-200 hover:scale-105"
        />
      </div>

      <div className="mt-2">
        <h3 className="line-clamp-2 min-h-[34px] text-[12.5px] font-semibold leading-snug text-[#1f2937]">
          {product.title}
        </h3>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[15px] font-extrabold text-[#d6001c]">
            {formatINR(product.price)}
          </span>
          <span className="text-[11.5px] text-neutral-400 line-through">
            {formatINR(product.mrp)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-[4px] border py-1.5 text-[12px] font-bold transition-colors ${
            justAdded
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-[#d6001c] bg-white text-[#d6001c] hover:bg-[#d6001c] hover:text-white"
          }`}
        >
          {justAdded ? (
            <>
              <span>&#10003;</span>
              <span>Added</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 18 18" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                <path
                  d="M2 3h1.8l1.6 7.8a.8.8 0 0 0 .8.6h7.2a.8.8 0 0 0 .8-.6l1.3-5.6H4.8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="7.2" cy="14.2" r="1.2" fill="currentColor" />
                <circle cx="13" cy="14.2" r="1.2" fill="currentColor" />
              </svg>
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function PromoAndDealsContent() {
  const [mobileDealIndex, setMobileDealIndex] = useState(0);

  return (
    <div className="flex min-w-0 flex-col gap-6 lg:gap-7">
      {/* Dual Brand Promo Banners (Makita + Bosch) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {/* Makita Card */}
        <Link
          href="#brands"
          className="group relative flex min-h-[164px] items-center justify-between overflow-hidden rounded-[6px] bg-gradient-to-r from-[#005e6f] via-[#007a8e] to-[#004452] p-5 text-white shadow-sm sm:min-h-[178px]"
        >
          <Image
            src="/images/home/makita.avif"
            alt=""
            fill
            unoptimized
            className="object-cover object-right opacity-85 transition-transform duration-300 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#004d5c]/95 via-[#00697a]/75 to-transparent"
          />
          <div className="relative z-10 max-w-[65%]">
            <span className="font-heading block text-[26px] font-black italic leading-none tracking-tight text-white">
              Makita
            </span>
            <p className="font-heading mt-1.5 text-[16px] font-extrabold uppercase leading-tight tracking-wide text-white sm:text-[18px]">
              PROFESSIONAL
              <br />
              POWER TOOLS
            </p>
            <p className="mt-1 text-[11.5px] leading-snug text-white/85">
              Trusted Performance for Professionals.
            </p>
            <span className="font-heading mt-3 inline-flex items-center gap-1 rounded-[3px] bg-[#d6001c] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              SHOP MAKITA <span>&rsaquo;</span>
            </span>
          </div>
        </Link>

        {/* Bosch Card */}
        <Link
          href="#brands"
          className="group relative flex min-h-[164px] items-center justify-between overflow-hidden rounded-[6px] bg-gradient-to-r from-[#06182c] via-[#0a2a4d] to-[#051424] p-5 text-white shadow-sm sm:min-h-[178px]"
        >
          <Image
            src="/images/home/bosch.avif"
            alt=""
            fill
            unoptimized
            className="object-cover object-right opacity-85 transition-transform duration-300 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#06182c]/95 via-[#0a2a4d]/75 to-transparent"
          />
          <div className="relative z-10 max-w-[65%]">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[10px] font-black leading-none">
                H
              </span>
              <span className="font-heading text-[22px] font-black leading-none tracking-wider text-white">
                BOSCH
              </span>
            </div>
            <p className="font-heading mt-1.5 text-[16px] font-extrabold uppercase leading-tight tracking-wide text-white sm:text-[18px]">
              POWER TOOLS
              <br />
              &amp; ACCESSORIES
            </p>
            <p className="mt-1 text-[11.5px] leading-snug text-white/85">
              German Engineering. Professional Results.
            </p>
            <span className="font-heading mt-3 inline-flex items-center gap-1 rounded-[3px] bg-[#d6001c] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              SHOP BOSCH <span>&rsaquo;</span>
            </span>
          </div>
        </Link>
      </div>

      {/* TODAY'S TOP DEALS */}
      <section id="top-deals" aria-label="Today's Top Deals">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-[0.015em] text-[#171717] sm:text-[22px]">
            TODAY&apos;S TOP DEALS
          </h2>
          <Link
            href="#explore-products"
            className="text-[12.5px] font-bold text-[#d6001c] hover:underline"
          >
            View All Deals &rsaquo;
          </Link>
        </div>

        {/* Mobile: 1-card interactive carousel with dots */}
        <div className="sm:hidden">
          <DealCard product={TOP_DEAL_PRODUCTS[mobileDealIndex]} />
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {TOP_DEAL_PRODUCTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Show deal ${idx + 1}: ${p.title}`}
                onClick={() => setMobileDealIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === mobileDealIndex ? "w-5 bg-[#d6001c]" : "w-2 bg-neutral-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet (3-col) & Desktop (4-col) */}
        <div className="hidden gap-3.5 sm:grid sm:grid-cols-3 lg:grid-cols-4">
          {TOP_DEAL_PRODUCTS.map((product, idx) => (
            <div key={product.id} className={idx === 3 ? "hidden lg:block" : "block"}>
              <DealCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* TOP CATEGORIES */}
      <section id="top-categories" aria-label="Top Categories">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-[0.015em] text-[#171717] sm:text-[22px]">
            TOP CATEGORIES
          </h2>
          <Link
            href="#explore-products"
            className="text-[12.5px] font-bold text-[#d6001c] hover:underline"
          >
            View All Categories &rsaquo;
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {TOP_CATEGORY_TILES.map((cat, idx) => {
            const visibility =
              idx >= 6
                ? "hidden lg:flex"
                : idx >= 4
                  ? "hidden sm:flex"
                  : "flex";
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={`${visibility} group flex-col overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white shadow-2xs transition-shadow hover:shadow-md`}
              >
                <div className="relative flex h-[108px] items-center justify-center bg-gradient-to-br from-[#2b2d30] via-[#1f2124] to-[#121315] p-3 sm:h-[116px]">
                  <Image
                    src={cat.imageSrc}
                    alt={cat.label}
                    width={160}
                    height={120}
                    className="max-h-[96px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 py-2 text-center">
                  <span className="text-[12.5px] font-bold text-[#1f2937] group-hover:text-[#d6001c]">
                    {cat.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
