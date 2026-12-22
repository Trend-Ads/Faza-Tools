import Image from "next/image";
import Link from "next/link";

function ShopNowButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="font-heading inline-flex items-center w-[123px] max-w-full justify-between rounded-full bg-[#d50019] px-3 py-1.5 text-[14px] leading-[18px] font-bold uppercase tracking-[0.04em] text-white shadow-sm transition-colors hover:bg-[#b50015]"
    >
      <span>SHOP NOW</span>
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
  );
}

export function HeroCenterBanners() {
  return (
    <div className="campaigns grid min-w-0 grid-cols-1 gap-2.5 lg:col-span-1 lg:col-start-2 lg:row-start-1">
      <div className="flex min-w-0 aspect-[1700/636] lg:max-xl:h-full min-h-[196px] w-full items-center rounded-[10px] bg-[#282525] bg-[url('/images/home/savings.avif')] bg-cover bg-center text-white max-sm:bg-[position:42%_center]">
        <div className="flex w-[42%] flex-col items-center gap-2 text-center max-sm:w-[54%] max-sm:rounded-r-lg max-sm:bg-black/40 max-sm:py-3">
          <Image src="/images/home/sale.svg" alt="Tis the Savings Flash Sale" width={225} height={105} className="mb-1 w-[64%]" />
          <h1 className="font-heading text-[clamp(19px,2.4vw,36px)] leading-none font-bold uppercase">Faza Member Savings</h1>
          <p className="mb-1 text-[clamp(13px,1.14vw,17px)] leading-tight">Get <strong className="font-heading xl:text-[20px]">12% OFF</strong> or more on select items</p>
          <ShopNowButton href="/member-savings" />
        </div>
      </div>
      <div className="grid gap-2.5 grid-cols-2">
        <div className="aspect-[840/500] w-full min-w-0 min-h-[184px] rounded-[10px] bg-[#008294] bg-[url('/images/home/makita.avif')] bg-cover bg-center p-[3.6%] text-white">
          <div className="mb-2 w-fit bg-[#e60012] px-2 font-sans text-[clamp(22px,2vw,32px)] leading-tight font-black italic tracking-tighter">Makita</div>
          <h2 className="font-heading text-[clamp(20px,2vw,30px)] leading-none font-bold uppercase">Free tool or battery</h2>
          <p className="mt-2 mb-3 max-w-[55%] text-[clamp(13px,1.14vw,17px)] leading-[1.29] font-normal">with purchase of select Makita LXT kits</p>
          <ShopNowButton href="/brands/makita/lxt" />
        </div>
        <div className="aspect-[840/500] w-full min-w-0 min-h-[184px] rounded-[10px] bg-[#061725] bg-[url('/images/home/bosch.avif')] bg-cover bg-center p-[3.6%] text-white">
          <Image src="/images/home/bosch-white.svg" alt="Bosch" width={146} height={38} className="mb-2 w-[38%]" />
          <h2 className="font-heading text-[clamp(20px,2vw,30px)] leading-none font-bold uppercase">Top-tier savings</h2>
          <p className="mt-2 mb-3 max-w-[56%] text-[clamp(13px,1.14vw,17px)] leading-[1.29] font-normal">Save &#8377;850&ndash;&#8377;5,000 on select Bosch orders of &#8377;8,500+</p>
          <ShopNowButton href="/brands/bosch" />
        </div>
      </div>
    </div>
  );
}
