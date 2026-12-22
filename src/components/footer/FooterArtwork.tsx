import type { SOCIAL_LINKS } from "./footerData";

export function NewsweekAwardBadge() {
  return (
    <div className="footer-award flex w-[86px] shrink-0 flex-col items-center overflow-hidden rounded-[2px] border border-[#d0d0d0] bg-white shadow-xs">
      <div className="w-full bg-[#d50019] px-1.5 py-2 text-center font-heading text-[10px] font-black uppercase leading-[1.08] tracking-wide text-white">
        AMERICA&apos;S
        <br />
        BEST
        <br />
        ONLINE
        <br />
        SHOPS
      </div>
      <div className="py-1 font-heading text-[13px] font-bold text-[#333]">2026</div>
      <div className="w-full bg-[#d50019] py-1 text-center font-serif text-[12px] font-bold text-white">
        Newsweek
      </div>
      <div className="py-1.5 text-center text-[8px] font-bold tracking-tight text-[#444]">
        statista <span className="inline-block h-1.5 w-1.5 bg-[#0076ce]" />
      </div>
    </div>
  );
}

export function Years75Badge() {
  return (
    <div className="footer-anniversary flex items-center gap-3">
      <div className="flex h-11 w-14 shrink-0 flex-col items-center justify-center rounded-md border-2 border-[#222] bg-white px-1 leading-none shadow-2xs">
        <span className="font-heading text-[20px] font-black italic text-[#d50019]">
          75
        </span>
        <span className="font-heading -mt-0.5 text-[7.5px] font-black uppercase tracking-wider text-[#111]">
          YEARS
        </span>
      </div>
      <div className="leading-tight">
        <div className="font-heading text-[14.5px] font-extrabold uppercase tracking-[0.015em] text-[#3a3a3a]">
          75 YEARS OF INDUSTRY EXPERIENCE
        </div>
        <div className="text-[12px] text-[#555555]">
          Family owned and operated since 1948
        </div>
      </div>
    </div>
  );
}

export function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#555] text-[10px] font-black text-white">
          f
        </span>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-[#555]" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="2.7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="11.5" cy="4.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "twitter":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#555] text-[9px] font-black text-white">
          𝕏
        </span>
      );
    case "linkedin":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#555] text-[9px] font-black text-white">
          in
        </span>
      );
    case "youtube":
      return (
        <span className="inline-flex h-3.5 w-4 items-center justify-center rounded-[3px] bg-[#555] text-[8px] font-bold text-white">
          ▶
        </span>
      );
    case "tiktok":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center text-[13px] font-black text-[#555]">
          ♪
        </span>
      );
  }
}

export function PaymentAndTrustBadges() {
  return (
    <div className="footer-payments flex flex-wrap items-center gap-2">
      {/* Mastercard */}
      <span className="inline-flex h-7 w-11 items-center justify-center rounded-[4px] border border-[#dcdcdc] bg-white">
        <span className="h-3.5 w-3.5 rounded-full bg-[#eb001b]" />
        <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#f79e1b]/90" />
      </span>
      {/* AMEX */}
      <span className="inline-flex h-7 w-11 items-center justify-center rounded-[4px] bg-[#2e77bc] text-[8.5px] font-black tracking-tight text-white">
        AMEX
      </span>
      {/* VISA */}
      <span className="inline-flex h-7 w-11 items-center justify-center rounded-[4px] border border-[#dcdcdc] bg-white text-[10px] font-black italic text-[#1a1f71]">
        VISA
      </span>
      {/* DISCOVER */}
      <span className="inline-flex h-7 w-12 items-center justify-center rounded-[4px] border border-[#dcdcdc] bg-white text-[7.5px] font-black tracking-tight text-[#222]">
        DISC<span className="text-[#f47216]">O</span>VER
      </span>
      {/* PayPal */}
      <span className="inline-flex h-7 w-11 items-center justify-center rounded-[4px] border border-[#dcdcdc] bg-white text-[8px] font-extrabold text-[#003087]">
        Pay<span className="text-[#0079c1]">Pal</span>
      </span>
      {/* Apple Pay */}
      <span className="inline-flex h-7 w-11 items-center justify-center rounded-[4px] border border-[#dcdcdc] bg-white text-[9.5px] font-bold text-[#111]">
        Pay
      </span>
      {/* Amazon Pay */}
      <span className="inline-flex h-7 w-11 items-center justify-center rounded-[4px] border border-[#dcdcdc] bg-white text-[11px] font-black text-[#111]">
        a
      </span>

      <span aria-hidden="true" className="mx-2 h-6 w-px bg-[#cfcfcf]" />

      {/* Partner / Security Badges */}
      <span className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-[10px] font-extrabold text-[#555]">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#c8102e] text-[8px] font-black text-[#c8102e]">
          A
        </span>
        AGC
      </span>
      <span className="inline-flex items-center gap-1 px-1.5 py-1 font-heading text-[12px] font-black italic text-[#003b73]">
        Sphere 1 <span className="text-[9px] font-bold not-italic text-[#555]">WHERE THE PROS GO</span>
      </span>
      <span className="inline-flex items-center rounded border border-[#1d4ed8]/30 bg-white px-1.5 py-0.5 text-[9px] font-black text-[#1e3a8a]">
        NAHB
      </span>
      <span className="inline-flex items-center rounded bg-[#005a8b] px-1.5 py-0.5 text-[8.5px] font-bold text-white">
        BBB
      </span>
      <span className="inline-flex items-center rounded border border-[#10b981]/50 bg-white px-1.5 py-0.5 text-[8px] font-bold text-[#047857]">
        SECURED BY SECTIGO
      </span>
    </div>
  );
}
