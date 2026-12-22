import Image from "next/image";
import Link from "next/link";
import {
  CATEGORY_MEGA_MENUS,
  FEATURED_BRANDS,
  SHOP_ALL_CARDS,
  SIDEBAR_BRANDS,
} from "./navData";
import { ViewAllCircleArrow } from "./NavIcons";
import { BrandWordmark } from "./ProductArtwork";

interface MegaMenuProps {
  activeKey: string;
  onClose: () => void;
}

export function MegaMenu({ activeKey, onClose }: MegaMenuProps) {
  if (activeKey === "shop-all") {
    return (
      <div className="w-full border-t border-[#e5e5e5] bg-white shadow-[0_14px_32px_rgba(0,0,0,0.16)]">
        <div className="mx-auto max-w-[1536px] px-4 py-4 lg:px-[3%]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SHOP_ALL_CARDS.map((card) => {
              if (card.variant === "text-only") {
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    onClick={onClose}
                    className="group flex h-[128px] items-center justify-center rounded-[7px] bg-gradient-to-br from-[#2b2b2b] via-[#212121] to-[#171717] px-4 transition-all hover:brightness-115"
                  >
                    <span className="font-heading text-[24px] font-extrabold uppercase tracking-[0.02em] text-white transition-transform group-hover:scale-[1.03]">
                      {card.title}
                    </span>
                  </Link>
                );
              }

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  onClick={onClose}
                  className="group relative flex h-[128px] items-stretch justify-between overflow-hidden rounded-[7px] bg-gradient-to-br from-[#2c2c2c] via-[#1f1f1f] to-[#141414] p-3.5 transition-all hover:brightness-115"
                >
                  <span className="font-heading z-10 max-w-[54%] text-[17px] font-extrabold uppercase leading-[1.12] tracking-[0.01em] text-white">
                    {card.title}
                  </span>
                  <div className="ml-auto flex h-full w-[58%] items-end justify-end transition-transform duration-200 group-hover:scale-105">
                    <Image src={card.imageSrc} width={112} height={100} alt="" className="h-full w-full rounded-md bg-white object-contain" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (activeKey === "brands") {
    return (
      <div className="w-full border-t border-[#e5e5e5] bg-white shadow-[0_14px_32px_rgba(0,0,0,0.16)]">
        <div className="mx-auto flex max-w-[1536px] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-[3%]">
          <div className="grid flex-1 grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_BRANDS.map((brand) => (
              <div key={brand.id} className="flex flex-col">
                <Link
                  href={brand.href}
                  onClick={onClose}
                  className="mb-3 inline-flex min-h-[42px] items-center"
                >
                  <BrandWordmark id={brand.id} />
                </Link>
                <ul className="space-y-1">
                  {brand.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="text-[13.5px] leading-[1.5] text-[#2a2a2a] transition-colors hover:text-[#d50019] hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <aside className="flex w-full shrink-0 flex-col justify-between rounded-[8px] bg-[#efefef] p-5 lg:w-[260px]">
            <ul className="space-y-0.5">
              {SIDEBAR_BRANDS.map((brand) => (
                <li key={brand.label}>
                  <Link
                    href={brand.href}
                    onClick={onClose}
                    className="block py-[1.5px] text-[13.5px] leading-[1.45] text-[#2a2a2a] transition-colors hover:text-[#d50019] hover:underline"
                  >
                    {brand.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/brands"
              onClick={onClose}
              className="font-heading mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-[#0076ce] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#005fa8]"
            >
              <span>VIEW ALL</span>
              <ViewAllCircleArrow variant="white" />
            </Link>
          </aside>
        </div>
      </div>
    );
  }

  const categoryData = CATEGORY_MEGA_MENUS[activeKey];
  if (!categoryData) return null;

  return (
    <div className="w-full border-t border-[#e5e5e5] bg-white shadow-[0_14px_32px_rgba(0,0,0,0.16)]">
      <div className="mx-auto flex max-w-[1536px] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-[3%]">
        <div className="grid flex-1 grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {categoryData.groups.map((group) => (
            <div key={group.title} className="flex items-start gap-4">
              <div className="flex shrink-0 flex-col items-center gap-1.5">
                <Link
                  href={group.href}
                  onClick={onClose}
                  className="block transition-transform hover:scale-105"
                >
                  <Image src={group.imageSrc} width={120} height={90} alt={group.title} className="h-[90px] w-full object-contain" />
                </Link>
                <Link
                  href={group.href}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-[12px] font-bold text-[#222] transition-colors hover:text-[#d50019]"
                >
                  <span>View All</span>
                  <ViewAllCircleArrow variant="dark" />
                </Link>
              </div>

              <div className="min-w-0">
                <Link
                  href={group.href}
                  onClick={onClose}
                  className="font-heading mb-1 block text-[15px] font-extrabold uppercase leading-tight tracking-[0.01em] text-[#d50019] hover:underline"
                >
                  {group.title}
                </Link>
                <ul className="space-y-0.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="block text-[13.5px] leading-[1.48] text-[#2a2a2a] transition-colors hover:text-[#d50019] hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <aside className="flex w-full shrink-0 flex-col justify-between rounded-[8px] bg-[#efefef] p-5 lg:w-[260px]">
          <ul className="space-y-0.5">
            {categoryData.sidebarLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block py-[1.5px] text-[13.5px] leading-[1.45] text-[#2a2a2a] transition-colors hover:text-[#d50019] hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={categoryData.viewAllHref}
            onClick={onClose}
            className="font-heading mt-4 inline-flex w-fit items-center gap-3 rounded-full bg-[#0076ce] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#005fa8]"
          >
            <span>VIEW ALL</span>
            <ViewAllCircleArrow variant="white" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
