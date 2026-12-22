"use client";

import Image from "next/image";
import { useEffect } from "react";
import { formatINR, useCart } from "./CartContext";

export function CartDrawer() {
  const { items, totalCount, subtotal, isOpen, closeCart, updateQty, removeItem } =
    useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[1px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-wide text-[#171717]">
              Your Cart
            </h2>
            <span className="rounded-full bg-[#d6001c] px-2 py-0.5 text-[11px] font-bold text-white">
              {totalCount}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          >
            &#10005;
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-neutral-500">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="mb-3 h-12 w-12 text-neutral-300"
                aria-hidden="true"
              >
                <path
                  d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 8H6.2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="9.5" cy="20" r="1.5" fill="currentColor" />
                <circle cx="17.5" cy="20" r="1.5" fill="currentColor" />
              </svg>
              <p className="font-semibold text-[#171717]">Your cart is empty</p>
              <p className="mt-1 text-sm">
                Add tools from Today&apos;s Top Deals or Trending Products to get started.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-3.5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded border border-neutral-200 bg-white p-1">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#1a1a1a]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[14px] font-bold text-[#d6001c]">
                      {formatINR(item.price)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="h-7 w-7 text-sm font-bold hover:bg-neutral-100"
                        >
                          −
                        </button>
                        <span className="min-w-[26px] text-center text-xs font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="h-7 w-7 text-sm font-bold hover:bg-neutral-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-xs font-semibold text-neutral-500 hover:text-[#d6001c]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-200 bg-neutral-50 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Subtotal (incl. GST)</span>
              <span className="text-[18px] font-extrabold text-[#171717]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              Free shipping across India &bull; No minimum order
            </p>
            <button
              type="button"
              className="font-heading mt-3 w-full rounded-[5px] bg-[#d6001c] py-2.5 text-[15px] font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#b50016]"
            >
              Proceed to Checkout &rsaquo;
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
