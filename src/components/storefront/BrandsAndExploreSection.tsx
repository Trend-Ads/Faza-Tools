import Image from "next/image";
import Link from "next/link";
import { BRAND_CARDS, EXPLORE_TILES, type BrandCard } from "./storefrontData";

function BrandLogoTile({ brand }: { brand: BrandCard }) {
  switch (brand.id) {
    case "makita":
      return (
        <div className="flex h-[68px] w-full items-center justify-center rounded-[5px] bg-[#008394] px-3 transition-transform group-hover:scale-[1.03]">
          <span className="font-heading text-[26px] font-black italic tracking-tight text-white">
            Makita
          </span>
        </div>
      );
    case "bosch":
      return (
        <div className="flex h-[68px] w-full items-center justify-center gap-2 rounded-[5px] border border-[#e5e7eb] bg-white px-3 transition-transform group-hover:scale-[1.03]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#013e6b] text-[12px] font-black text-[#013e6b]">
            H
          </span>
          <span className="font-heading text-[24px] font-black tracking-wider text-[#d6001c]">
            BOSCH
          </span>
        </div>
      );
    case "dewalt":
      return (
        <div className="flex h-[68px] w-full items-center justify-center rounded-[5px] bg-[#febd17] px-3 transition-transform group-hover:scale-[1.03]">
          <span className="font-heading border-y-[3px] border-[#111] px-1 text-[24px] font-black leading-none tracking-tight text-[#111]">
            DEWALT
          </span>
        </div>
      );
    case "stanley":
      return (
        <div className="flex h-[68px] w-full items-center justify-center rounded-[5px] bg-[#ffcf00] px-3 transition-transform group-hover:scale-[1.03]">
          <span className="font-heading text-[24px] font-black tracking-tight text-[#111]">
            STANLEY<span className="text-[#111]">.</span>
          </span>
        </div>
      );
    case "hikoki":
      return (
        <div className="flex h-[68px] w-full items-center justify-center rounded-[5px] bg-[#009944] px-3 transition-transform group-hover:scale-[1.03]">
          <span className="font-heading text-[23px] font-black italic tracking-wide text-white">
            HiKOKI
          </span>
        </div>
      );
    case "metabo":
      return (
        <div className="flex h-[68px] w-full items-center justify-center rounded-[5px] bg-[#1d2f33] px-3 transition-transform group-hover:scale-[1.03]">
          <span className="font-heading text-[24px] font-extrabold lowercase tracking-tight text-white">
            metabo
          </span>
        </div>
      );
  }
}

export function BrandsAndExploreSection() {
  return (
    <>
      {/* SHOP BY BRAND */}
      <section id="brands" aria-label="Shop by Brand" className="w-full bg-white py-7 lg:py-8">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-[0.015em] text-[#171717] sm:text-[22px]">
              SHOP BY BRAND
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {BRAND_CARDS.map((brand) => (
              <Link
                key={brand.id}
                href={brand.href}
                aria-label={`Shop ${brand.name}`}
                className="group block"
              >
                <BrandLogoTile brand={brand} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE PRODUCTS (Dark Section) */}
      <section
        id="explore-products"
        aria-label="Explore Products"
        className="w-full bg-[#1b1d1f] py-7 text-white lg:py-8"
      >
        <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-[0.015em] text-white sm:text-[22px]">
              EXPLORE PRODUCTS
            </h2>
            <Link
              href="#top-deals"
              className="text-[12.5px] font-semibold text-white/90 hover:text-white hover:underline"
            >
              View All Products &rsaquo;
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-6">
            {EXPLORE_TILES.map((tile, idx) => (
              <Link
                key={tile.id}
                href={tile.href}
                className={`${
                  idx >= 3 ? "hidden lg:flex" : "flex"
                } group flex-col items-center justify-between rounded-[6px] bg-white p-3 text-center text-[#1a1a1a] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-4`}
              >
                <div className="flex h-[74px] w-full items-center justify-center sm:h-[96px]">
                  <Image
                    src={tile.imageSrc}
                    alt={tile.label}
                    width={120}
                    height={100}
                    className="max-h-[68px] w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:max-h-[90px]"
                  />
                </div>
                <span className="mt-2 text-[11.5px] font-bold leading-tight text-[#1f2937] group-hover:text-[#d6001c] sm:text-[13px]">
                  {tile.label}
                </span>
                <span className="mt-0.5 text-[14px] font-bold leading-none text-[#d6001c]">
                  &rsaquo;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
