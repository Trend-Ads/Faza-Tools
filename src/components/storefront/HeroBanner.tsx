"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "./storefrontData";

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Promotion"
      className="relative w-full overflow-hidden bg-[#141414] text-white"
    >
      <div className="relative mx-auto min-h-[270px] max-w-[1440px] sm:min-h-[310px] lg:min-h-[385px]">
        {/* Background Photo */}
        <Image
          src={slide.bgImage}
          alt={`${slide.titleLine1} ${slide.titleLine2} ${slide.titleLine3}`}
          fill
          priority
          unoptimized
          className="object-cover object-right sm:object-center"
        />

        {/* Smooth Dark Workshop Gradient Scrim */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-r ${slide.rightAccentClass}`}
        />

        {/* Copy Overlay */}
        <div className="relative z-10 flex min-h-[270px] flex-col justify-center px-5 py-8 sm:min-h-[310px] sm:px-8 lg:min-h-[385px] lg:max-w-[560px] lg:px-10">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-neutral-300 sm:text-[13px] lg:text-[15px]">
            {slide.eyebrow}
          </p>

          <h1 className="font-heading mt-1.5 text-[38px] font-black uppercase leading-[0.94] tracking-[-0.01em] text-white sm:text-[48px] lg:text-[62px]">
            {slide.titleLine1}
            <br />
            {slide.titleLine2}
            <br />
            {slide.titleLine3}
          </h1>

          <p className="mt-3 max-w-[340px] text-[13px] leading-snug text-neutral-200 sm:text-[14.5px] lg:text-[16px]">
            {slide.subtitle}
          </p>

          <div className="mt-5">
            <Link
              href={slide.href}
              className="font-heading inline-flex items-center gap-2 rounded-[4px] bg-[#d6001c] px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white shadow-md transition-colors hover:bg-[#b50016] sm:text-[14px]"
            >
              <span>{slide.ctaLabel}</span>
              <span aria-hidden="true" className="text-[16px] leading-none">
                &rsaquo;
              </span>
            </Link>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div
          aria-label="Slide pagination"
          className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
        >
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${item.titleLine1} ${item.titleLine2}`}
                aria-current={isActive}
                className={`h-2.5 rounded-full transition-all ${
                  isActive
                    ? "w-6 bg-[#d6001c]"
                    : "w-2.5 bg-white/55 hover:bg-white/85"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
