import { SHOP_ALL_CARDS } from "../navbar/navData";
import Link from "next/link";
import Image from "next/image";
import { HeroCenterBanners } from "./HeroCenterBanners";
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
        <TopPromoStrip />

        <nav aria-label="Shop departments" className="mobile-rail mt-2.5 flex gap-2.5 lg:hidden">
          {SHOP_ALL_CARDS.slice(0, 13).map((item, index) => (
            <Link key={item.href} href={item.href} className="flex h-[30px] shrink-0 items-center gap-2 rounded-full border border-neutral-200 px-3 font-heading text-base font-bold">
              <Image src={departmentIcons[index] ?? item.imageSrc} width={24} height={24} alt="" className="size-6 object-contain" />
              {index === 0 ? "ALL TOOLS" : item.title}
            </Link>
          ))}
        </nav>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 lg:grid-cols-[19.3%_minmax(0,1fr)_19.3%]">
          <HeroCenterBanners />
          <TrendingSidebarRight />
          <TrendingSidebarLeft />
        </div>
        <Link
          href="/apparel-workwear"
          className="workwear-banner mt-2.5 flex min-h-28 items-center gap-4 overflow-hidden rounded-[10px] bg-linear-to-r from-[#232323] via-[#9c2020] to-[#eb101b] px-5 py-3 text-white lg:gap-8 lg:px-9"
        >
          <div className="shrink-0">
            <h2 className="font-heading text-2xl font-bold uppercase lg:text-3xl">Rep the brand</h2>
            <p className="text-sm font-semibold lg:text-base">Shop Faza workwear</p>
            <span className="mt-2 inline-block rounded-full bg-[#d50019] px-5 py-1 font-heading text-sm font-bold lg:hidden">SHOP NOW</span>
          </div>
          <div className="hidden gap-2.5 sm:flex">
            {["workwear", "outerwear", "bottoms", "apparel-accessories"].map((category) => (
              <Image key={category} src={`/images/home/fc-${category}.avif`} alt="" width={95} height={95} unoptimized className="size-[clamp(62px,6.3vw,95px)] rounded-[10px] bg-white object-contain p-1" />
            ))}
          </div>
          <span className="ml-auto font-heading text-xl font-black italic tracking-wider sm:text-3xl lg:text-5xl">FAZA TOOLS</span>
        </Link>
      </div>
    </section>
  );
}
