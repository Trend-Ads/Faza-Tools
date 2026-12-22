import Link from "next/link";

const shortcuts = [
  ["Shop tools", "#categories", "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
  ["Book repair", "#power-tool-repair", "M21 6a6 6 0 0 1-8 7L5 21l-3-3 8-8a6 6 0 0 1 7-8l-4 4 4 4z"],
  ["Tool rentals", "#equipment-rentals", "M3 5h18v16H3z M7 3v5 M17 3v5 M3 11h18 M8 16h3"],
  ["Price drops", "#deals", "M3 3h9l10 10-9 9L3 12z M7 7h1v1H7z"],
  ["AMC & bulk", "#amc-fleet-care", "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10"],
];

export function TopPromoStrip() {
  return (
    <nav aria-label="Shopping and services" className="mobile-rail flex gap-2 lg:grid lg:grid-cols-5">
      {shortcuts.map(([label, href, path]) => (
        <Link key={href} href={href} className="flex items-center justify-center gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-4 py-2 font-heading text-[15px] font-bold uppercase text-neutral-800 transition-colors hover:border-red-300 hover:bg-red-50">
          <svg viewBox="0 0 24 24" className="size-4 text-[#d50019]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
          {label}
        </Link>
      ))}
    </nav>
  );
}
