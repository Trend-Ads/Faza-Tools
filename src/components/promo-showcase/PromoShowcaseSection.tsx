import Link from "next/link";
import Image from "next/image";

export function PromoShowcaseSection() {
  return (
    <section
      aria-label="Equipment and Brand Promotions"
      className="w-full bg-white pb-8 pt-2"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        {/* Top Full-Width Equipment Banner */}
        <Link
          href="/equipment"
          className="group relative flex h-[112px] w-full items-center justify-between overflow-hidden rounded-[10px] bg-[#1f1f1f] shadow-sm"
        >
          {/* Center Tractors Panorama */}
          <div className="absolute inset-0">
            <Image src="/images/home/hpage-equipment-feature.avif" alt="" fill unoptimized className="object-cover object-center" />
          </div>

          {/* Left Slanted Red Block */}
          <div
            className="relative z-10 flex h-full w-[58%] sm:w-[34%] flex-col justify-center bg-[#d50019] pl-6 pr-10 text-white"
            style={{ clipPath: "polygon(0 0, 100% 0, 86% 100%, 0% 100%)" }}
          >
            <span className="font-heading text-[16px] sm:text-[20px] font-extrabold uppercase leading-none tracking-[0.02em]">
              EXPLORE TOP QUALITY
            </span>
            <span className="font-heading mt-0.5 text-[30px] sm:text-[40px] font-black uppercase leading-[0.92] tracking-tight">
              EQUIPMENT
            </span>
          </div>

          {/* Right Slanted Dark Charcoal CTA Block */}
          <div
            className="relative z-10 flex h-full w-[42%] sm:w-[27%] items-center justify-end bg-[#1d1d1d] pr-6 sm:pr-10 pl-10 text-white transition-colors group-hover:bg-[#2a2a2a]"
            style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)" }}
          >
            <span className="font-heading text-[18px] sm:text-[24px] font-extrabold uppercase tracking-[0.03em] transition-transform group-hover:translate-x-1">
              SHOP NOW &raquo;
            </span>
          </div>
        </Link>

        {/* Bottom 3-Column Brand Promo Cards */}
        <div className="promotions-grid mt-3.5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {/* Card 1: CRAFTSMAN */}
          <div className="relative flex min-h-[198px] items-center justify-between overflow-hidden rounded-[10px] bg-gradient-to-br from-[#dc0a16] to-[#9b0008] px-5 py-4 text-white shadow-sm">
            <div className="relative z-10 flex max-w-[58%] flex-col items-start">
              <div className="mb-2 inline-flex border-2 border-white px-2.5 py-0.5">
                <span className="font-heading text-[16px] font-black tracking-wider text-white leading-none">
                  CRAFTSMAN.
                </span>
              </div>
              <h3 className="font-heading text-[21px] font-extrabold uppercase leading-[1.08] tracking-tight">
                BUY ONE, GET ONE
              </h3>
              <p className="mt-1 mb-3 text-[12.5px] leading-snug text-white/95">
                with the purchase of CRAFTSMAN starter kit or combo kit
              </p>
              <Link
                href="/brands/craftsman"
                className="font-heading inline-flex items-center gap-3 rounded-full bg-[#141414] px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-black"
              >
                <span>SHOP NOW</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#141414]">
                  →
                </span>
              </Link>
            </div>

            <Image src="/images/home/craftsman-hp-261201-26b728.avif" alt="" fill unoptimized className="object-cover object-center" />
          </div>

          {/* Card 2: STIHL */}
          <div className="relative flex min-h-[198px] items-center justify-between overflow-hidden rounded-[10px] bg-gradient-to-r from-[#f2721b] via-[#f2721b] to-[#4d7c0f] px-5 py-4 text-white shadow-sm">
            <div className="relative z-10 flex max-w-[56%] flex-col items-start">
              <span className="font-heading mb-1 text-[26px] font-black italic leading-none tracking-wider text-white">
                STIHL
              </span>
              <h3 className="font-heading text-[21px] font-extrabold uppercase leading-[1.08] tracking-tight">
                HOLIDAY SAVINGS
              </h3>
              <p className="mt-1 mb-3 text-[12.5px] leading-snug text-white/95">
                Save up to 34% on select STIHL equipment
              </p>
              <Link
                href="/brands/stihl"
                className="font-heading inline-flex items-center gap-3 rounded-full bg-[#141414] px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-black"
              >
                <span>SHOP NOW</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#141414]">
                  →
                </span>
              </Link>
            </div>

            <Image src="/images/home/stihl-hp-261201-26b643.avif" alt="" fill unoptimized className="object-cover object-center" />
          </div>

          {/* Card 3: KLEIN TOOLS */}
          <div className="relative flex min-h-[198px] items-center justify-between overflow-hidden rounded-[10px] bg-gradient-to-br from-[#121212] via-[#191919] to-[#262626] px-5 py-4 text-white shadow-sm">
            <div className="relative z-10 flex max-w-[58%] flex-col items-start">
              <div className="mb-1.5 flex flex-col leading-[0.86] text-white">
                <span className="font-serif text-[20px] font-black tracking-tight">
                  KLEIN
                </span>
                <span className="font-serif text-[20px] font-black tracking-tight">
                  TOOLS
                </span>
              </div>
              <h3 className="font-heading text-[21px] font-extrabold uppercase leading-[1.08] tracking-tight">
                GET 20% OFF
              </h3>
              <p className="mt-1 mb-3 text-[12.5px] leading-snug text-white/90">
                select Klein Tools winter apparel with code:{" "}
                <strong className="font-extrabold text-white">KTWINTER</strong>
              </p>
              <Link
                href="/brands/klein-tools"
                className="font-heading inline-flex items-center gap-3 rounded-full bg-[#d50019] px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-[#b50015]"
              >
                <span>SHOP NOW</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#d50019]">
                  →
                </span>
              </Link>
            </div>

            <Image src="/images/home/klein-hp-261201-26b752.avif" alt="" fill unoptimized className="object-cover object-center" />
          </div>
        </div>
      </div>
    </section>
  );
}
