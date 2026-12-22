"use client";

import { useStorefront } from "../Storefront";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MegaMenu } from "./MegaMenu";
import {
  CATEGORY_MEGA_MENUS,
  MAIN_NAV_ITEMS,
  UTILITY_LINKS,
  type UtilityLinkItem,
} from "./navData";
import {
  BrandsGlobeIcon,
  CartIcon,
  CatalogsIcon,
  CompanyBadgeIcon,
  DealsTagIcon,
  DropdownTriangleIcon,
  HeadsetIcon,
  LocationPinIcon,
  MemberSavingsIcon,
  RequestQuoteIcon,
  SearchGlassIcon,
  ShopAllGridIcon,
  ToolCribBadgeIcon,
  TrackOrderIcon,
  UserProfileIcon,
  WhatsNewSparklesIcon,
} from "./NavIcons";

function renderUtilityIcon(icon: UtilityLinkItem["icon"]) {
  switch (icon) {
    case "company":
      return <CompanyBadgeIcon />;
    case "tool-crib":
      return <ToolCribBadgeIcon />;
    case "catalogs":
      return <CatalogsIcon className="h-4 w-4 text-[#444]" />;
    case "locations":
      return <LocationPinIcon className="h-4 w-3.5 text-[#444]" />;
    case "service":
      return <HeadsetIcon className="h-4 w-4 text-[#444]" />;
    case "track":
      return <TrackOrderIcon className="h-4 w-3.5 text-[#444]" />;
    case "quote":
      return <RequestQuoteIcon className="h-4 w-3.5 text-[#444]" />;
  }
}

export function MainNavbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileKey, setExpandedMobileKey] = useState<string | null>(null);
  const { count, show, setSearch, searchQuery, setSearchQuery } = useStorefront();
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleOpenMenu = (menuKey: string) => {
    clearCloseTimer();
    setActiveMenu(menuKey);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 110);
  };

  const handleImmediateClose = () => {
    clearCloseTimer();
    setActiveMenu(null);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearCloseTimer();
    };
  }, []);

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSearch(searchQuery.trim());
    setMobileMenuOpen(false);
    requestAnimationFrame(() => document.getElementById("products")?.scrollIntoView());
  };

  return (
    <div
      ref={navContainerRef}
      className="relative w-full border-b border-[#e2e2e2] bg-white"
      onMouseLeave={handleScheduleClose}
      onMouseEnter={clearCloseTimer}
    >
      <div className="mx-auto max-w-[1536px] px-2.5 lg:px-[3%]">
        {/* Upper Header: Logo + Utility Links + Search + Account/Cart */}
        <div className="flex items-center justify-between gap-2.5 lg:gap-4 pt-1.5 pb-1">
          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-7 items-center justify-center text-[#222] hover:bg-neutral-100 lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              {mobileMenuOpen ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>

          {/* Faza Tools Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center justify-center py-0.5 lg:w-[16%]"
            aria-label="Faza Tools Home"
          >
            <Image
              src="/Faza-logo-bg.png"
              alt="Faza Tools"
              width={838}
              height={793}
              priority
              className="h-[54px] w-auto object-contain sm:h-[62px] lg:h-[74px]"
            />
          </Link>

          {/* Right Side: Utility Row (top) + Search / Account / Cart (bottom) */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            {/* Utility Links Row */}
            <nav
              aria-label="Utility links"
              className="hidden lg:flex items-center justify-end gap-4"
            >
              {UTILITY_LINKS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="font-heading inline-flex items-center gap-1.5 whitespace-nowrap text-[clamp(12px,0.94vw,14px)] leading-none font-bold uppercase tracking-[0.015em] text-[#222222] transition-colors hover:text-[#d50019]"
                >
                  {renderUtilityIcon(item.icon)}
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Search + Account + Cart Row */}
            <div className="flex items-center justify-end gap-2.5 lg:gap-4 xl:gap-7">
              {/* Desktop Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                className="flex h-[40px] flex-1 min-w-0 max-w-[700px] lg:mx-auto items-center overflow-hidden rounded-[6px] border border-[#cfcfcf] bg-white focus-within:border-[#888]"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tools, brands or SKU"
                  aria-label="Search products"
                  className="h-full min-w-0 w-full px-2 lg:px-3.5 text-[16px] text-[#222] placeholder:text-[#737373] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="flex h-full items-center justify-center px-3 text-[#d50019] transition-colors hover:bg-neutral-50"
                >
                  <SearchGlassIcon className="h-[19px] w-[19px]" />
                </button>
              </form>

              {/* Account & Cart */}
              <div className="flex shrink-0 items-center gap-5 xl:gap-6">
                <div className="hidden lg:flex items-center gap-2">
                  <UserProfileIcon className="h-[26px] w-[26px] shrink-0 text-[#555555]" />
                  <div className="hidden sm:flex flex-col leading-tight">
                    <span className="font-heading text-[17.6px] leading-[20.8px] font-bold text-[#333333]">
                      Welcome,
                    </span>
                    <div className="text-[12px] leading-[20.8px] text-[#555555] whitespace-nowrap">
                      <Link href="/sign-in" className="hover:text-[#d50019] hover:underline">
                        Sign In
                      </Link>
                      <span className="mx-1 text-[#999]">|</span>
                      <Link
                        href="/register"
                        className="hover:text-[#d50019] hover:underline"
                      >
                        New Account
                      </Link>
                    </div>
                  </div>
                </div>

                <button
                  type="button" onClick={show}
                  className="group relative flex items-center gap-2"
                  aria-label={`My Cart, ${count} items`}
                >
                  <CartIcon className="h-[26px] w-[28px] shrink-0 text-[#555555] transition-colors group-hover:text-[#d50019]" />
                  <span className="absolute -right-1 -top-1 rounded bg-[#d50019] px-1 font-heading text-xs font-bold text-white lg:hidden">{count}</span>
                  <div className="hidden lg:flex flex-col leading-tight">
                    <span className="font-heading text-[17.6px] leading-[20.8px] font-bold text-[#333333] group-hover:text-[#d50019]">
                      My Cart
                    </span>
                    <span className="text-[12px] leading-[20.8px] text-[#555555] whitespace-nowrap">
                      {count} item(s)
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>


        {/* Lower Navigation Row (Desktop) */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:flex items-center justify-between gap-0.5 py-1 lg:max-xl:[&_a]:px-[1px] lg:max-xl:[&_a]:gap-0.5 xl:[&_a]:px-[min(0.13vw,2px)] [&_a]:text-[clamp(11px,1.06vw,16px)] [&_a]:tracking-normal [&_a]:leading-none [&_a]:font-bold"
        >
          {MAIN_NAV_ITEMS.filter(item => !["member-savings", "whats-new"].includes(item.id)).map((item) => {
            const isHovered = item.megaMenuKey && activeMenu === item.megaMenuKey;
            const showDividerAfter = item.id === "whats-new";

            if (item.kind === "shop-all") {
              return (
                <div key={item.id} className="flex items-center">
                  <Link
                    href={item.href}
                    onMouseEnter={() => handleOpenMenu("shop-all")}
                    onFocus={() => handleOpenMenu("shop-all")}
                    onClick={handleImmediateClose}
                    className={`font-heading inline-flex items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-[4px] px-1 xl:px-1.5 2xl:px-2 py-1.5 text-[11px] xl:text-[12.5px] 2xl:text-[14px] font-extrabold uppercase tracking-[0.01em] transition-colors ${
                      isHovered
                        ? "bg-[#ececec] text-[#1a1a1a]"
                        : "text-[#1a1a1a] hover:bg-[#ececec]"
                    }`}
                  >
                    <ShopAllGridIcon className="h-3 w-3 xl:h-3.5 xl:w-3.5 text-[#d50019]" />
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            }

            if (item.kind === "brands") {
              return (
                <div key={item.id} className="flex items-center">
                  <Link
                    href={item.href}
                    onMouseEnter={() => handleOpenMenu("brands")}
                    onFocus={() => handleOpenMenu("brands")}
                    onClick={handleImmediateClose}
                    className={`font-heading inline-flex items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-[4px] px-1 xl:px-1.5 2xl:px-2 py-1.5 text-[11px] xl:text-[12.5px] 2xl:text-[14px] font-extrabold uppercase tracking-[0.01em] transition-colors ${
                      isHovered
                        ? "bg-[#ececec] text-[#1a1a1a] ring-1 ring-[#dfdfdf]"
                        : "text-[#1a1a1a] hover:bg-[#ececec]"
                    }`}
                  >
                    <BrandsGlobeIcon className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            }

            if (item.kind === "pill") {
              const pillClasses =
                item.pillStyle === "navy"
                  ? "bg-[#101b29] hover:bg-[#1a2c42] text-white"
                  : item.pillStyle === "red"
                    ? "bg-[#d50019] hover:bg-[#b80015] text-white"
                    : "bg-[#0076ce] hover:bg-[#0062ad] text-white";

              return (
                <div key={item.id} className="flex items-center">
                  <Link
                    href={item.href}
                    onMouseEnter={handleImmediateClose}
                    className={`font-heading inline-flex items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-[4px] px-1.5 xl:px-2 2xl:px-2.5 py-[4px] xl:py-[5px] text-[10.5px] xl:text-[12px] 2xl:text-[13px] font-extrabold uppercase tracking-[0.02em] transition-colors ${pillClasses}`}
                  >
                    {item.pillIcon === "member" && (
                      <MemberSavingsIcon className="h-3 w-3 xl:h-3.5 xl:w-3.5 shrink-0" />
                    )}
                    {item.pillIcon === "deals" && (
                      <DealsTagIcon className="h-3 w-3 xl:h-3.5 xl:w-3.5 shrink-0" />
                    )}
                    {item.pillIcon === "whats-new" && (
                      <WhatsNewSparklesIcon className="h-3 w-3 xl:h-3.5 xl:w-3.5 shrink-0" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                  {showDividerAfter && (
                    <span
                      aria-hidden="true"
                      className="ml-1 xl:ml-1.5 mr-0.5 xl:mr-1 h-5 xl:h-6 w-px bg-[#e0e0e0]"
                    />
                  )}
                </div>
              );
            }

            return (
              <div key={item.id} className="flex items-center">
                <Link
                  href={item.href}
                  onMouseEnter={() =>
                    item.megaMenuKey && handleOpenMenu(item.megaMenuKey)
                  }
                  onFocus={() =>
                    item.megaMenuKey && handleOpenMenu(item.megaMenuKey)
                  }
                  onClick={handleImmediateClose}
                  className={`font-heading inline-flex items-center gap-0.5 xl:gap-1 whitespace-nowrap rounded-[4px] px-1 xl:px-1.5 2xl:px-2 py-1.5 text-[10.5px] xl:text-[12px] 2xl:text-[13.5px] font-extrabold uppercase tracking-[0.005em] transition-colors ${
                    isHovered
                      ? "bg-[#ececec] text-[#1a1a1a]"
                      : "text-[#1a1a1a] hover:bg-[#ececec]"
                  } `}
                >
                  <span>{item.label}</span>
                  <DropdownTriangleIcon className="h-[4px] w-[7px] xl:h-[5px] xl:w-[8px] text-[#f5a623]" />
                </Link>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Hover Mega Menu Panel (Desktop) */}
      {activeMenu && (
        <div
          className="absolute left-0 right-0 top-full z-50 hidden lg:block"
          onMouseEnter={clearCloseTimer}
          onMouseLeave={handleScheduleClose}
        >
          <MegaMenu activeKey={activeMenu} onClose={handleImmediateClose} />
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-100px)] overflow-y-auto overscroll-contain border-t border-[#e5e5e5] bg-white px-4 py-3 lg:hidden">
          <div className="mb-3 flex flex-wrap gap-2">
            {MAIN_NAV_ITEMS.filter((i) => i.kind === "pill").map((pill) => {
              const pillClasses =
                pill.pillStyle === "navy"
                  ? "bg-[#101b29] text-white"
                  : pill.pillStyle === "red"
                    ? "bg-[#d50019] text-white"
                    : "bg-[#0076ce] text-white";
              return (
                <Link
                  key={pill.id}
                  href={pill.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-heading inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[12px] font-extrabold uppercase ${pillClasses}`}
                >
                  <span>{pill.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="divide-y divide-[#efefef]">
            {MAIN_NAV_ITEMS.filter((i) => i.kind !== "pill").map((item) => {
              const hasCategoryMenu =
                item.megaMenuKey && Boolean(CATEGORY_MEGA_MENUS[item.megaMenuKey]);
              const isExpanded = expandedMobileKey === item.id;
              const catData = item.megaMenuKey
                ? CATEGORY_MEGA_MENUS[item.megaMenuKey]
                : undefined;

              return (
                <div key={item.id} className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-heading text-[14px] font-extrabold uppercase text-[#1a1a1a]"
                    >
                      {item.label}
                    </Link>
                    {hasCategoryMenu && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileKey(isExpanded ? null : item.id)
                        }
                        className="rounded px-2 py-1 text-xs font-semibold text-[#555] hover:bg-neutral-100"
                      >
                        {isExpanded ? "−" : "+"}
                      </button>
                    )}
                  </div>
                  {isExpanded && catData && (
                    <div className="mt-2 grid grid-cols-2 gap-3 pl-2">
                      {catData.groups.map((grp) => (
                        <div key={grp.title}>
                          <Link
                            href={grp.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="font-heading text-[12px] font-extrabold uppercase text-[#d50019]"
                          >
                            {grp.title}
                          </Link>
                          <ul className="mt-1 space-y-0.5">
                            {grp.links.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="text-[12px] text-[#333]"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#efefef] pt-3">
            {UTILITY_LINKS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-heading inline-flex items-center gap-1.5 py-1 text-[clamp(12px,0.94vw,14px)] leading-none font-bold uppercase text-[#333]"
              >
                {renderUtilityIcon(item.icon)}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
