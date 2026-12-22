import { TrendingProducts } from "../hero/TrendingSidebarRight";
import Image from "next/image";
import Link from "next/link";
import { DealBrandBadge } from "./DealBrandBadge";
import { TOP_DEALS } from "./dealsData";

function renderSubtext(text: string, boldWord?: string) {
  if (!boldWord || !text.includes(boldWord)) {
    return text;
  }
  const parts = text.split(boldWord);
  return (
    <>
      {parts[0]}
      <strong className="font-extrabold text-white">{boldWord}</strong>
      {parts.slice(1).join(boldWord)}
    </>
  );
}

export function TopDealsSection() {
  return (
    <section
      id="offers"
      aria-label="Brand promotions"
      className="w-full bg-white pb-8 pt-2"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Section Header */}
        <div className="catalog-heading mb-3.5 flex flex-wrap items-center gap-2 sm:gap-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-5 w-5 text-[#d50019]"
              aria-hidden="true"
            >
              <path
                d="M3 4.2C3 3.54 3.54 3 4.2 3H8.6L15.1 9.5C15.5 9.9 15.5 10.55 15.1 10.95L10.95 15.1C10.55 15.5 9.9 15.5 9.5 15.1L3 8.6V4.2Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <circle cx="6.2" cy="6.2" r="1.1" fill="currentColor" />
            </svg>
            <h2 className="font-heading text-[16px] sm:text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
              BRAND PROMOTIONS
            </h2>
          </div>

          <div className="h-px flex-1 bg-[#e0e0e0]" />

          <Link
            href="#deals"
            className="font-heading inline-flex shrink-0 items-center max-sm:gap-1 max-sm:px-2 max-sm:text-[10px] gap-3 rounded-full bg-[#d50019] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.03em] text-white transition-colors hover:bg-[#b50015]"
          >
            <span>SHOP ALL DEALS</span>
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

        {/* 7 Vertical Deal Cards */}
        <div className="mobile-rail deals-grid grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {TOP_DEALS.map((deal) => (
            <Link
              key={deal.id}
              href={deal.href}
              className={`group relative flex min-h-[245px] aspect-[388/570] w-full flex-col justify-between overflow-hidden rounded-[10px] p-2.5 text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md ${deal.gradientClass}`}
            >
              {/* Brand Logo Top Left */}
              <div className="relative z-10 min-h-[28px]">
                <DealBrandBadge brand={deal.brand} />
              </div>

              {/* Background-Removed High-Res Product PNG */}
              <Image src={`/images/home/${deal.id}.avif`} alt={deal.imageAlt} fill unoptimized className="object-cover object-top transition-transform duration-300 group-hover:scale-105" />

              {/* Deal Copy + Bottom-Right Arrow */}
              <div className="relative z-10 min-h-[40%] pb-5">
                <h3 className="font-heading text-[clamp(16px,1.47vw,22px)] font-bold uppercase leading-none tracking-normal text-white">
                  {deal.headline}
                </h3>
                <p className="mt-1 text-[clamp(13px,1.07vw,16px)] leading-[1.25] text-white/95">
                  {renderSubtext(deal.subtext, deal.boldWord)}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="absolute right-2.5 bottom-2.5 z-10 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-white/85 text-[#181818] transition-transform group-hover:translate-x-0.5"
              >
                <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5">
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
          ))}
        </div>

        {/* Bottom Dark Trust / Value Prop Bar with Slanted Red Center */}
        <div className="mt-3 lg:hidden"><TrendingProducts /></div>
        <div className="deal-benefits mt-2.5 overflow-hidden rounded-[10px] bg-[#222222] text-white shadow-sm">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-[1fr_1fr_1.45fr_1fr_1fr]">
            {/* Item 1 */}
            <div className="flex items-center justify-center gap-2.5 px-4 py-3.5 lg:justify-start lg:pl-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7 shrink-0 text-[#e31b23]"
                aria-hidden="true"
              >
                <path
                  d="M6.5 3L10 10.5M17.5 3L14 10.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="14.5" r="5.5" fill="currentColor" />
                <circle cx="12" cy="14.5" r="2.2" fill="#222222" />
              </svg>
              <span className="font-heading text-[clamp(13px,1.2vw,18px)] font-bold uppercase leading-none tracking-[0.02em] text-white">
                OVER 75 YEARS OF
                <br />
                INDUSTRY EXPERIENCE
              </span>
            </div>

            {/* Item 2 */}
            <div className="flex items-center justify-center gap-2.5 px-4 py-3.5 lg:justify-start">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 shrink-0 text-[#e31b23]"
                aria-hidden="true"
              >
                <path d="M3 18H21V20H3V18ZM4 16L2.5 7.5L8 11.5L12 5L16 11.5L21.5 7.5L20 16H4Z" />
              </svg>
              <span className="font-heading text-[clamp(13px,1.2vw,18px)] font-bold uppercase leading-none tracking-[0.02em] text-white">
                AUTHORIZED SALES
                <br />
                &amp; SERVICE CENTER
              </span>
            </div>

            {/* Center Red Slanted Banner */}
            <div className="relative flex items-center justify-center bg-[#d50019] px-6 py-3.5 text-center lg:-skew-x-[16deg]">
              <div className="font-heading text-[14.5px] xl:text-[15.5px] font-extrabold uppercase leading-[1.2] tracking-[0.02em] text-white lg:skew-x-[16deg]">
                FAZA TOOLS: YOUR TRUSTED PARTNER FOR
                <br />
                TOOL SALES, REPAIRS &amp; RENTALS
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-center justify-center gap-2.5 px-4 py-3.5 lg:justify-end">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 shrink-0 text-[#e31b23]"
                aria-hidden="true"
              >
                <path d="M12 2.5C8.4 2.5 5.5 5.4 5.5 9C5.5 11.4 6.8 13.5 8.8 14.6V17C8.8 17.6 9.2 18 9.8 18H14.2C14.8 18 15.2 17.6 15.2 17V14.6C17.2 13.5 18.5 11.4 18.5 9C18.5 5.4 15.6 2.5 12 2.5ZM9.8 19.5H14.2V21H9.8V19.5Z" />
              </svg>
              <span className="font-heading text-[clamp(13px,1.2vw,18px)] font-bold uppercase leading-none tracking-[0.02em] text-white">
                CERTIFIED REPAIR
                <br />
                &amp; CALIBRATION LAB
              </span>
            </div>

            {/* Item 5 */}
            <div className="flex items-center justify-center gap-2.5 px-4 py-3.5 lg:justify-end lg:pr-6">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 shrink-0 text-[#e31b23]"
                aria-hidden="true"
              >
                <path d="M12 3L2 8.5V20H6V11.5H18V20H22V8.5L12 3ZM8 13.5H16V15.5H8V13.5ZM8 17H16V19H8V17Z" />
              </svg>
              <span className="font-heading text-[clamp(13px,1.2vw,18px)] font-bold uppercase leading-none tracking-[0.02em] text-white">
                HUGE STOCK LEVELS
                <br />
                AND VAST SELECTIONS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
