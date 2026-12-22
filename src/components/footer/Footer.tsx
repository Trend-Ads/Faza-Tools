"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type ReactNode, type FormEvent } from "react";
import { CatalogsIcon } from "../navbar/NavIcons";
import {
  AFFILIATED_LINKS,
  COMPANY_INFO_LINKS,
  CUSTOMER_CARE_LINKS,
  POLICIES_LINKS,
  RESOURCES_LINKS,
  SOCIAL_LINKS,
  type FooterLinkItem,
} from "./footerData";
import {
  NewsweekAwardBadge,
  PaymentAndTrustBadges,
  SocialIcon,
  Years75Badge,
} from "./FooterArtwork";

function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="footer-group">
      <h3 className="font-heading text-[20px] leading-[21px] font-bold text-[#444] lg:border-b lg:border-[#b5b5b5] lg:pb-1">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="flex min-h-[50px] w-full items-center justify-between text-left lg:hidden"
        >
          {title}
          <svg aria-hidden="true" viewBox="0 0 16 16" className={open ? "size-4 rotate-180" : "size-4"}>
            <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <span className="hidden items-center gap-1.5 lg:flex">
          {title === "FREE CATALOG" && <CatalogsIcon className="size-4" />}
          {title}
        </span>
      </h3>
      <div id={panelId} className={open ? "block" : "hidden lg:block"}>{children}</div>
    </div>
  );
}

function FooterColumnBlock({
  title,
  links,
}: {
  title: string;
  links: FooterLinkItem[];
}) {
  return (
    <FooterGroup title={title}>
      <ul className="mt-2 space-y-1.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[14px] text-[#3e3e3e] transition-colors hover:text-[#d50019] hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </FooterGroup>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [phone, setPhone] = useState("");
  const [smsSubscribed, setSmsSubscribed] = useState(false);

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmailSubscribed(true);
    setEmail("");
    setTimeout(() => setEmailSubscribed(false), 3000);
  };

  const handleSmsSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSmsSubscribed(true);
    setPhone("");
    setTimeout(() => setSmsSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-[#e0e0e0] bg-[#f1f1f1] text-[#3a3a3a]">
      <div className="mx-auto max-w-[1536px] px-4 pt-7 pb-4 lg:px-[3%]">
        {/* Upper Multi-Column Footer */}
        <div className="grid grid-cols-1 gap-4 lg:gap-8 lg:grid-cols-[330px_90px_1fr] xl:grid-cols-[360px_96px_1fr]">
          {/* Left Column: Brand Lockup + Email/SMS Sign Up + 75 Years */}
          <div className="footer-signup flex min-w-0 flex-col">
            {/* Brand Lockup */}
            <div className="hidden border-b border-[#b5b5b5] pb-2 lg:block">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/Faza-logo-bg.png"
                  alt="Faza Tools"
                  width={48}
                  height={46}
                  className="h-11 w-auto object-contain"
                />
                <div className="flex flex-col">
                  <span className="font-heading text-[28px] font-black italic leading-none tracking-tight text-[#1a1a1a]">
                    FAZA TOOLS<sup className="text-[10px]">®</sup>
                  </span>
                  <span className="font-heading mt-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.04em] text-[#d50019]">
                    BUILDING &bull; REMODELING &bull; WOODWORKING &bull; LANDSCAPING™
                  </span>
                </div>
              </div>
            </div>

            {/* Deals & Promotions Sign Up */}
            <div className="mt-3 flex items-center gap-1.5">
              <svg viewBox="0 0 18 18" fill="currentColor" className="h-4 w-4 text-[#444]" aria-hidden="true">
                <path d="M9 2C6.2 2 4.5 4 4.5 6.8V11L3 13V14H15V13L13.5 11V6.8C13.5 4 11.8 2 9 2ZM7.5 15C7.8 15.9 8.3 16.5 9 16.5C9.7 16.5 10.2 15.9 10.5 15H7.5Z" />
              </svg>
              <span className="font-heading text-[20px] leading-[21px] font-bold uppercase tracking-[0.015em] text-[#3a3a3a]">
                DEALS, PROMOTIONS, AND MORE!
              </span>
            </div>

            <p className="mt-1 text-[14px] leading-[1.4] text-[#4a4a4a]">
              Be the first to hear about our sales, deals, discounts, promotions, product
              releases, and more.
            </p>

            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} className="mt-3">
              <label
                htmlFor="footer-email"
                className="font-heading mb-1 block text-[20px] leading-[21px] font-bold uppercase text-[#444]"
              >
                EMAIL SIGN UP
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="h-[38px] min-w-0 flex-1 rounded-[4px] border border-[#dcdcdc] bg-white px-3 text-[13px] text-[#222] placeholder:text-[#888] outline-none focus:border-[#999]"
                />
                <button
                  type="submit"
                  className="font-heading h-[38px] shrink-0 rounded-[4px] bg-[#d50019] px-5 text-[16px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#b50015]"
                >
                  {emailSubscribed ? "JOINED ✓" : "SIGN UP"}
                </button>
              </div>
            </form>

            {/* SMS Form */}
            <form onSubmit={handleSmsSubmit} className="mt-3">
              <label
                htmlFor="footer-sms"
                className="font-heading mb-1 block text-[20px] leading-[21px] font-bold uppercase text-[#444]"
              >
                SMS SIGN UP
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-sms"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number..."
                  className="h-[38px] min-w-0 flex-1 rounded-[4px] border border-[#dcdcdc] bg-white px-3 text-[13px] text-[#222] placeholder:text-[#888] outline-none focus:border-[#999]"
                />
                <button
                  type="submit"
                  className="font-heading h-[38px] shrink-0 rounded-[4px] bg-[#d50019] px-5 text-[16px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#b50015]"
                >
                  {smsSubscribed ? "JOINED ✓" : "SIGN UP"}
                </button>
              </div>
            </form>

            {/* 75 Years Badge */}
            <div className="mt-5">
              <Years75Badge />
            </div>
          </div>

          {/* Award Ribbon Column */}
          <div className="flex lg:justify-center">
            <NewsweekAwardBadge />
          </div>

          {/* 4 Navigation Columns */}
          <div className="footer-links grid grid-cols-1 lg:grid-cols-4 lg:gap-6">
            {/* Col 1: Company Info + Resources */}
            <div className="flex flex-col justify-between gap-6">
              <FooterColumnBlock
                title="COMPANY INFORMATION"
                links={COMPANY_INFO_LINKS}
              />
              <FooterColumnBlock title="RESOURCES" links={RESOURCES_LINKS} />
            </div>

            {/* Col 2: Affiliated Websites + Policies */}
            <div className="flex flex-col justify-between gap-6">
              <FooterColumnBlock
                title="AFFILIATED WEBSITES"
                links={AFFILIATED_LINKS}
              />
              <FooterColumnBlock title="POLICIES" links={POLICIES_LINKS} />
            </div>

            {/* Col 3: Customer Care + Contact Us */}
            <div className="flex flex-col justify-between gap-6">
              <FooterColumnBlock
                title="CUSTOMER CARE"
                links={CUSTOMER_CARE_LINKS}
              />
              <FooterGroup title="CONTACT US">
                <div className="mt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-[14px] text-[#3e3e3e] transition-colors hover:text-[#d50019] hover:underline"
                  >
                    <svg viewBox="0 0 18 14" fill="none" className="h-3.5 w-4 text-[#555]" aria-hidden="true">
                      <rect x="1" y="1" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M1.5 2L9 8L16.5 2" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                    <span>Email Us</span>
                  </Link>
                </div>
              </FooterGroup>
            </div>

            {/* Col 4: Social Media + Free Catalog */}
            <div className="flex flex-col justify-between gap-6">
              <FooterGroup title="SOCIAL MEDIA">
                <ul className="mt-2 space-y-1.5">
                  {SOCIAL_LINKS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[14px] text-[#3e3e3e] transition-colors hover:text-[#d50019] hover:underline"
                      >
                        <SocialIcon id={item.id} />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </FooterGroup>

              <FooterGroup title="FREE CATALOG">
                <Link
                  href="/catalogs"
                  className="mt-2 block text-[14px] leading-snug text-[#3e3e3e] hover:text-[#d50019] hover:underline"
                >
                  Click here to request a free catalog.
                </Link>
              </FooterGroup>
            </div>
          </div>
        </div>

        {/* Payment Methods & Trust Badges + Tagline */}
        <div className="footer-badges mt-6 flex flex-wrap items-center justify-between gap-4 lg:border-t lg:border-[#bdbdbd] lg:pt-3.5">
          <PaymentAndTrustBadges />

          <div className="font-heading text-[20px] font-black uppercase tracking-[0.01em] text-[#d50019]">
            DO YOUR BEST WORK<sup className="text-[9px] font-bold">™</sup>
          </div>
        </div>
      </div>

      {/* Bottom Dark Legal Bar */}
      <div className="footer-legal w-full bg-[#4d4d4d] py-4 lg:bg-[#444444] lg:py-2.5 text-white">
        <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-4 px-4 lg:px-[3%]">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={scrollToTop}
              className="font-heading inline-flex items-center gap-1.5 rounded-[3px] bg-[#1e1e1e] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-black"
            >
              <span>^</span>
              <span>BACK TO TOP</span>
            </button>

            <Link
              href="/privacy-policy"
              className="text-[14px] font-semibold text-white/95 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-conditions"
              className="text-[14px] font-semibold text-white/95 hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/accessibility"
              className="text-[14px] font-semibold text-white/95 hover:underline"
            >
              Accessibility Statement
            </Link>
          </div>

          <div className="text-[12px] font-medium text-white/90">
            &copy; Copyright 2010 - 2026 Faza Tools. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
