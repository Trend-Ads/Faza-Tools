"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

const FOOTER_GROUPS = [
  {
    id: "shop",
    title: "Shop",
    links: [
      { label: "Power Tools", href: "#top-deals" },
      { label: "Hand Tools", href: "#top-categories" },
      { label: "Tool Accessories", href: "#explore-products" },
      { label: "Shop by Brand", href: "#brands" },
      { label: "Today's Top Deals", href: "#top-deals" },
    ],
  },
  {
    id: "support",
    title: "Support",
    links: [
      { label: "Service & Support", href: "#events" },
      { label: "Track Order", href: "/track-order" },
      { label: "Returns & Warranty", href: "/return-policy" },
      { label: "Shipping Information", href: "/shipping-policy" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    id: "about",
    title: "About",
    links: [
      { label: "Our Company", href: "/our-company" },
      { label: "Upcoming Events", href: "#events" },
      { label: "Store Locations", href: "/store-locations" },
      { label: "Careers", href: "/careers" },
      { label: "Request Quote", href: "/request-quote" },
    ],
  },
];

function AccordionColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#d4d6d9] lg:border-none">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-3 text-left text-[14px] font-bold text-[#171717] lg:hidden"
      >
        <span>{title}</span>
        <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      <h3 className="hidden text-[14px] font-bold text-[#171717] lg:mb-2.5 lg:block">
        {title}
      </h3>

      <ul className={`${open ? "block pb-3" : "hidden"} space-y-1.5 lg:block`}>
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[13px] text-neutral-600 transition-colors hover:text-[#d6001c]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="w-full border-t border-[#dcdee1] bg-[#f4f5f6] text-[#171717]">
      <div className="mx-auto max-w-[1440px] px-4 py-7 lg:px-6 lg:py-9">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr_300px] lg:gap-10">
          {/* Logo & Socials */}
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/Faza-logo-bg.png"
                alt="Faza Tools"
                width={40}
                height={38}
                className="h-9 w-auto object-contain"
              />
              <span className="font-heading text-[22px] font-black uppercase leading-none tracking-tight text-[#171717]">
                FAZA TOOLS<sup className="ml-0.5 text-[8px]">®</sup>
              </span>
            </Link>

            <div className="mt-4 hidden items-center gap-3.5 text-[#1f2937] lg:flex">
              {["YouTube", "Instagram", "Facebook", "LinkedIn"].map((name) => (
                <a
                  key={name}
                  href={`#${name.toLowerCase()}`}
                  aria-label={name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-[12px] font-bold transition-colors hover:border-[#d6001c] hover:text-[#d6001c]"
                >
                  {name === "YouTube" && "▶"}
                  {name === "Instagram" && "◎"}
                  {name === "Facebook" && "f"}
                  {name === "LinkedIn" && "in"}
                </a>
              ))}
            </div>
          </div>

          {/* 3 Link Columns (Accordion on Mobile/Tablet) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-6">
            {FOOTER_GROUPS.map((group) => (
              <AccordionColumn
                key={group.id}
                title={group.title}
                links={group.links}
              />
            ))}
          </div>

          {/* Subscribe Newsletter */}
          <div className="pt-1 lg:pt-0">
            <div className="mb-3 flex items-center justify-center gap-4 lg:hidden">
              {["YouTube", "Instagram", "Facebook", "LinkedIn"].map((name) => (
                <a
                  key={name}
                  href={`#${name.toLowerCase()}`}
                  aria-label={name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-[12px] font-bold text-[#1f2937] hover:text-[#d6001c]"
                >
                  {name === "YouTube" && "▶"}
                  {name === "Instagram" && "◎"}
                  {name === "Facebook" && "f"}
                  {name === "LinkedIn" && "in"}
                </a>
              ))}
            </div>

            <h3 className="text-[13.5px] font-bold text-[#171717]">
              Subscribe for Updates
            </h3>
            <form onSubmit={handleSubmit} className="mt-2 flex overflow-hidden rounded-[4px] border border-[#d1d5db] bg-white">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Enter your email address"
                className="h-10 min-w-0 flex-1 px-3 text-[13px] text-[#1a1a1a] placeholder:text-[#737373] outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-11 shrink-0 items-center justify-center bg-[#d6001c] text-white transition-colors hover:bg-[#b50016]"
              >
                {subscribed ? "✓" : "→"}
              </button>
            </form>
            {subscribed && (
              <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                Thanks for subscribing to Faza Tools!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#dcdee1] pt-4 text-center text-[11.5px] text-neutral-600 sm:flex-row sm:text-left">
          <p>&copy; 2025 FAZA TOOLS. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#d6001c] hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-[#d6001c] hover:underline">
              Terms of Use
            </Link>
            <Link href="/shipping-policy" className="hover:text-[#d6001c] hover:underline">
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
