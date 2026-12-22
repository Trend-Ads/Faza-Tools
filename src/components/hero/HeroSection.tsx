import { SHOP_ALL_CARDS } from "../navbar/navData";
import Link from "next/link";
import Image from "next/image";
import { TopCategoriesSection } from "../categories/TopCategoriesSection";
import { FeaturedOffers } from "./FeaturedOffers";
import { HeroCenterBanners, MemberBanner } from "./HeroCenterBanners";
import { TopPromoStrip } from "./TopPromoStrip";
import { TrendingSidebarLeft } from "./TrendingSidebarLeft";
import { TrendingSidebarRight } from "./TrendingSidebarRight";

const departmentIcons = [
  "tc-power-tools", "featured-outdoor-living", "featured-outdoor-power-equipment",
  "featured-apparel-workwear", "tc-tool-storage", "featured-home-improvement",
  "tc-ppe-safety", "featured-heating-cooling", "featured-equipment", "featured-hardware",
  "featured-automotive", "featured-cleaning-supplies", "featured-material-handling",
].map((name) => `/images/home/${name}.avif`);

export function HeroSection() {
  return (
    <section
      aria-label="Featured promotions and trending tools"
      className="w-full bg-white pb-3 pt-1.5 lg:pb-6 lg:pt-3"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        <div className="lg:hidden"><TopPromoStrip /></div>

        <nav aria-label="Shop departments" className="mobile-rail mt-2.5 hidden gap-2.5 sm:flex lg:hidden">
          {SHOP_ALL_CARDS.slice(0, 13).map((item, index) => (
            <Link key={item.href} href={item.href} className="flex h-[30px] shrink-0 items-center gap-2 rounded-full border border-neutral-200 px-3 font-heading text-base font-bold">
              <Image src={departmentIcons[index] ?? item.imageSrc} width={24} height={24} alt="" className="size-6 object-contain" />
              {index === 0 ? "ALL TOOLS" : item.title}
            </Link>
          ))}
        </nav>
        <MemberBanner />
        <div className="storefront-grid">
          <div className="trend-stack">
            <TrendingSidebarLeft />
            <TrendingSidebarRight />
          </div>
          <div className="min-w-0">
            <HeroCenterBanners />
            <FeaturedOffers />
            <TopCategoriesSection />
          </div>
        </div>
      </div>
    </section>
  );
}
