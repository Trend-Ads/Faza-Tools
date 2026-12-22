import Link from "next/link";
import Image from "next/image";
import { QUICK_ACTION_PILLS, SHIPPING_CUTOFFS, type QuickActionPill } from "./heroData";

function QuickPillIcon({ icon }: { icon: QuickActionPill["icon"] }) {
  switch (icon) {
    case "gift-guide":
      return (
        <svg viewBox="0 0 18 18" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="2.5" y="7" width="13" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2" y="4.5" width="14" height="3" rx="0.8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9 4.5V15.5M9 4.5C7.2 4.5 6 3.5 6 2.5C6 1.7 7.4 1.5 9 4.5ZM9 4.5C10.8 4.5 12 3.5 12 2.5C12 1.7 10.6 1.5 9 4.5Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "gift-cards":
      return (
        <svg viewBox="0 0 18 18" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="2" y="4" width="14" height="10" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 8.5H16M6.5 4V14" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "member-savings":
      return (
        <svg viewBox="0 0 18 18" fill="currentColor" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="7" cy="5.5" r="2.6" />
          <path d="M2 14.5C2 11.7 4.2 9.8 7 9.8C8.3 9.8 9.4 10.2 10.3 10.9L8.7 12.5L11.8 15.5H2V14.5Z" />
          <path d="M12.2 8.2L16.3 12.3L13.5 15.1L9.4 11L9.6 8.4L12.2 8.2Z" />
        </svg>
      );
    case "price-drops":
      return (
        <svg viewBox="0 0 18 18" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="9" cy="9" r="7" fill="currentColor" />
          <path
            d="M9 5.5V12.5M6.2 9.7L9 12.5L11.8 9.7"
            stroke="#0c2238"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bulk-buy":
      return (
        <svg viewBox="0 0 18 18" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M3 10.5L9 7.5L15 10.5V15L9 17.5L3 15V10.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M6 5L9 3.5L12 5V8.5L9 10L6 8.5V5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function TopPromoStrip() {
  return (
    <div className="promo-strip grid grid-cols-1 gap-2.5 lg:grid-cols-[1.2fr_1fr]">
      {/* Left: Holiday Shipping Cutoff + 5 Quick Action Pills */}
      <div className="flex flex-col justify-between min-w-0 gap-1">
        {/* Green Tartan Shipping Cutoff Card */}
        <div
          className="flex flex-1 items-center rounded-[10px] bg-[#0b3b24] bg-[url('/images/home/shipping.avif')] bg-cover p-3 text-white">
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <Image src="/images/home/truck.svg" width={150} height={62} alt="Get it by the holidays" className="w-32 sm:w-1/5" />

            <div className="flex-1">
              <p className="font-heading mb-1.5 text-[12px] xl:text-[16px] leading-none font-bold uppercase tracking-[0.03em] text-white/95">
                ORDER IN-STOCK ITEMS BY THE FOLLOWING DATES FOR DELIVERY BY DECEMBER 25TH:
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:gap-3">
                {SHIPPING_CUTOFFS.map((tier) => (
                  <div
                    key={tier.date}
                    className={`flex flex-col items-center justify-center rounded-[9px] px-1 py-2 xl:py-3 text-center transition-transform ${
                      tier.highlighted
                        ? "bg-gradient-to-b from-white via-[#f3f9ff] to-[#cfe7ff] shadow-[0_2px_10px_rgba(0,0,0,0.28)] ring-1 ring-white"
                        : "bg-stone-400/70 backdrop-blur-[1px]"
                    }`}
                  >
                    <span
                      className={`font-heading text-[15px] xl:text-[22px] font-bold leading-none ${
                        tier.highlighted ? "text-[#141414]" : "text-[#111]/75"
                      }`}
                    >
                      {tier.date}
                    </span>
                    <span
                      className={`font-heading text-[11.5px] xl:text-[17px] leading-none font-bold uppercase tracking-[0.03em] ${
                        tier.highlighted ? "text-[#d50019]" : "text-[#111]/70"
                      }`}
                    >
                      {tier.method}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5 Dark Navy Quick Action Pills */}
        <div className="quick-links grid grid-cols-2 gap-1 max-sm:[&>a:last-child]:col-span-2 sm:grid-cols-[1fr_1fr_1.16fr_1fr_1fr]">
          {QUICK_ACTION_PILLS.map((pill) => (
            <Link
              key={pill.id}
              href={pill.href}
              className="font-heading inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0b2036] px-1 py-2.5 leading-none text-[clamp(11px,1.06vw,16px)] font-bold uppercase tracking-normal text-white transition-colors hover:bg-[#143456]"
            >
              <QuickPillIcon icon={pill.icon} />
              <span className="truncate">{pill.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Right: Digital Collection Holiday Edition */}
      <Link
        href="/digital-collection"
        className="relative flex min-h-[135px] items-center overflow-hidden rounded-[10px] bg-[#091524] bg-[url('/images/home/holiday.avif')] bg-cover bg-center px-4 py-3 max-sm:before:absolute max-sm:before:inset-0 max-sm:before:bg-linear-to-r max-sm:before:from-[#091524] max-sm:before:via-[#091524]/75 max-sm:before:to-transparent text-white lg:min-h-[clamp(140px,10.7vw,166px)]"
      >
        <div className="relative z-10 max-w-[55%] sm:max-w-[46%] space-y-1">
          <Image src="/images/home/collection.svg" width={120} height={52} className="max-xl:w-[96px]" alt="Digital Collection Holiday Edition" />
          <div className="font-heading pt-1 text-[17px] xl:text-[22px] leading-none font-bold uppercase tracking-wide text-white">
            CLAIM DROP #9 NOW
          </div>
          <p className="text-[13px] xl:text-[15px] leading-[19px] text-white/90">
            Get a <span className="font-heading font-bold xl:text-[17px] text-white">NEW HOLIDAY ACCOUNT BUNDLE</span>{" "}
            every day from now until Christmas!
          </p>
        </div>
      </Link>
    </div>
  );
}
