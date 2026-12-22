import Image from "next/image";
import Link from "next/link";
import { EventCardHeader } from "./EventCardArtwork";
import { SHOP_BY_EVENT_ITEMS } from "./eventsData";

export function ShopByEventSection() {
  return (
    <section
      id="events"
      aria-label="Shop by Event"
      className="w-full bg-white py-5"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Section Header */}
        <div className="catalog-heading mb-4 flex items-center gap-3.5">
          <div className="flex shrink-0 items-center gap-2">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-5 w-5 text-[#d50019]"
              aria-hidden="true"
            >
              <rect
                x="2.5"
                y="3.5"
                width="15"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path d="M2.5 7.5H17.5" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M6.5 2V5M13.5 2V5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <rect x="5.5" y="10" width="2.2" height="2.2" fill="currentColor" />
              <rect x="8.9" y="10" width="2.2" height="2.2" fill="currentColor" />
              <rect x="12.3" y="10" width="2.2" height="2.2" fill="currentColor" />
              <rect x="5.5" y="13.2" width="2.2" height="2.2" fill="currentColor" />
            </svg>
            <h2 className="font-heading text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
              SHOP BY EVENT
            </h2>
          </div>

          <div className="h-px flex-1 bg-[#e0e0e0]" />
        </div>

        {/* 5x2 Event Poster Grid */}
        <div className="mobile-rail events-grid grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {SHOP_BY_EVENT_ITEMS.map((event) => (
            <Link
              key={event.id}
              href={event.href}
              aria-label={event.label}
              className={`group relative flex h-[clamp(300px,24.5vw,370px)] flex-col justify-between overflow-hidden rounded-[10px] px-4 pt-4 pb-2 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md ${event.bgStyle}`}
            >
              <div className="relative z-10 min-h-[76px]">
                <EventCardHeader id={event.id} />
              </div>

              <Image src={event.photo} alt="" fill unoptimized loading="eager" className="object-cover object-bottom transition-transform duration-300 group-hover:scale-[1.03]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
