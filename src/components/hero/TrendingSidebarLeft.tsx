import Image from "next/image";
import Link from "next/link";
import { TRENDING_CATEGORIES } from "./heroData";

export function TrendingSidebarLeft() {
  return (
    <aside aria-label="Trending categories" className="flex min-w-0 flex-col lg:col-start-1 lg:row-start-1">
      <div className="mb-2 flex items-center gap-1.5 px-1">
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
          TRENDING CATEGORIES
        </h2>
      </div>

      <ul className="mobile-rail trend-categories flex gap-2 overflow-x-auto pb-2 max-md:[&>li]:shrink-0 max-md:[&>li]:rounded-md max-md:[&>li]:border max-md:[&>li]:border-neutral-200 md:flex-1 md:justify-between md:flex-col md:gap-0 md:divide-y md:divide-transparent md:overflow-visible md:pb-0">
        {TRENDING_CATEGORIES.map((category) => (
          <li key={category.id}>
            <Link
              href={category.href}
              className="group flex items-center justify-between gap-2 lg:max-xl:gap-1 rounded-[5px] px-0.5 py-1 lg:max-xl:py-0.5 transition-colors hover:bg-neutral-100"
            >
              <div className="flex min-w-0 items-center gap-2 lg:max-xl:gap-1">
                <Image src={`/images/home/trend-${category.id}.avif`} width={30} height={30} alt="" className="size-[30px] shrink-0 object-contain" />
                <span className="lg:max-xl:leading-[15px] text-[clamp(12px,0.94vw,14px)] leading-[17px] font-normal text-[#262626] group-hover:text-[#d50019]">
                  {category.label}
                </span>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 text-[13px] lg:max-xl:text-[12px] leading-none font-normal text-[#0076ce]">
                <svg viewBox="0 0 18 12" fill="none" className="h-3 w-3.5" aria-hidden="true">
                  <path
                    d="M1.2 6C2.8 3 5.7 1.5 9 1.5C12.3 1.5 15.2 3 16.8 6C15.2 9 12.3 10.5 9 10.5C5.7 10.5 2.8 9 1.2 6Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle cx="9" cy="6" r="2" fill="currentColor" />
                </svg>
                <span>{category.views}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
