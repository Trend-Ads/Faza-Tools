import Image from "next/image";

export function FastShippingIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="3.5"
        width="15"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M2.5 7.5H17.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.5 2V5M13.5 2V5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="5.5" y="10" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
      <rect x="8.9" y="10" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
      <rect x="12.3" y="10" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
      <rect x="5.5" y="13.2" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
      <rect x="8.9" y="13.2" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
    </svg>
  );
}

export function TruckShippingIcon({ className = "w-4 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 18" fill="currentColor" className={className} aria-hidden="true">
      <path d="M1.5 2.5C1.5 1.95 1.95 1.5 2.5 1.5H14.5C15.05 1.5 15.5 1.95 15.5 2.5V12.5H1.5V2.5Z" />
      <path d="M16.5 5.5H19.6C20.05 5.5 20.47 5.74 20.7 6.13L22.3 8.85C22.43 9.07 22.5 9.32 22.5 9.57V12.5H16.5V5.5Z" />
      <circle cx="6.2" cy="14" r="2.3" fill="#d50019" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18.5" cy="14" r="2.3" fill="#d50019" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CompanyBadgeIcon() {
  return (
    <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#d50019] p-[1.5px] ring-1 ring-[#d50019]/20 overflow-hidden">
      <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-white overflow-hidden">
        <Image
          src="/Faza-logo-bg.png"
          alt=""
          width={24}
          height={24}
          className="h-full w-full object-contain"
        />
      </span>
    </span>
  );
}

export function ToolCribBadgeIcon() {
  return (
    <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#d50019] text-[9px] font-extrabold italic tracking-tighter text-white">
      TC
    </span>
  );
}

export function CatalogsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.5 4.5C2.5 3.95 2.95 3.5 3.5 3.5H8.5C9.33 3.5 10 4.17 10 5V16C9.35 15.35 8.45 15 7.5 15H3.5C2.95 15 2.5 14.55 2.5 14V4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 4.5C17.5 3.95 17.05 3.5 16.5 3.5H11.5C10.67 3.5 10 4.17 10 5V16C10.65 15.35 11.55 15 12.5 15H16.5C17.05 15 17.5 14.55 17.5 14V4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M4.8 7H7.8M4.8 9.5H7.8M12.2 7H15.2M12.2 9.5H15.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function LocationPinIcon({ className = "w-3.5 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 1.75C5.55 1.75 2.75 4.55 2.75 8C2.75 12.5 9 18.25 9 18.25C9 18.25 15.25 12.5 15.25 8C15.25 4.55 12.45 1.75 9 1.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="9" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function HeadsetIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 11V9.5C3.5 5.91 6.41 3 10 3C13.59 3 16.5 5.91 16.5 9.5V11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="2.5" y="9.5" width="3" height="4.5" rx="1.2" fill="currentColor" />
      <rect x="14.5" y="9.5" width="3" height="4.5" rx="1.2" fill="currentColor" />
      <path
        d="M15.5 14C15.5 15.66 13.8 16.75 11.5 16.75H10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="9.8" cy="16.75" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function TrackOrderIcon({ className = "w-3.5 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 2.5H14.5V17.5L12.5 16L10.5 17.5L9 16L7.5 17.5L5.5 16L3.5 17.5V2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M6 6.5H12M6 9.5H12M6 12.5H9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function RequestQuoteIcon({ className = "w-3.5 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 2.5H11.5L14.5 5.5V17.5H4V2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M11 2.5V6H14.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.5 9.5H12M6.5 12.5H12M6.5 15H9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function SearchGlassIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <circle cx="9.5" cy="9.5" r="5.75" stroke="currentColor" strokeWidth="2.3" />
      <path d="M14 14L18.5 18.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function UserProfileIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="14" cy="9" r="4.8" />
      <path d="M4.5 23.5C4.5 18.8 8.75 15.5 14 15.5C19.25 15.5 23.5 18.8 23.5 23.5V24.5H4.5V23.5Z" />
    </svg>
  );
}

export function CartIcon({ className = "w-8 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 28" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2 3.5H6.2L8.9 16.4C9.1 17.3 9.9 18 10.8 18H24.6C25.5 18 26.3 17.4 26.5 16.5L28.7 7.5H8.5L7.8 4.2C7.6 3.5 7 3 6.2 3H2V3.5Z" />
      <circle cx="12" cy="22.5" r="2.1" />
      <circle cx="23.5" cy="22.5" r="2.1" />
    </svg>
  );
}

export function ShopAllGridIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9.5" y="1.5" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1.5" y="9.5" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function BrandsGlobeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="9" r="7" fill="#d50019" fillOpacity="0.14" stroke="#d50019" strokeWidth="1.4" />
      <ellipse cx="9" cy="9" rx="3.4" ry="7" stroke="#d50019" strokeWidth="1.2" />
      <path d="M2.3 9H15.7M3.5 5.7H14.5M3.5 12.3H14.5" stroke="#d50019" strokeWidth="1.1" />
    </svg>
  );
}

export function MemberSavingsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="7" cy="5.5" r="2.7" />
      <path d="M2 14.5C2 11.7 4.2 9.8 7 9.8C8.3 9.8 9.4 10.2 10.3 10.9L8.7 12.5L11.8 15.5H2V14.5Z" />
      <path d="M12.2 8.2L16.3 12.3L13.5 15.1L9.4 11L9.6 8.4L12.2 8.2Z" />
      <circle cx="11.3" cy="10.1" r="0.8" fill="#101b29" />
    </svg>
  );
}

export function DealsTagIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 4.2C3 3.54 3.54 3 4.2 3H8.6L15.1 9.5C15.5 9.9 15.5 10.55 15.1 10.95L10.95 15.1C10.55 15.5 9.9 15.5 9.5 15.1L3 8.6V4.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="6.2" cy="6.2" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function WhatsNewSparklesIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8.5 2L9.8 6.2L14 7.5L9.8 8.8L8.5 13L7.2 8.8L3 7.5L7.2 6.2L8.5 2Z" />
      <path d="M14 11.5L14.6 13.4L16.5 14L14.6 14.6L14 16.5L13.4 14.6L11.5 14L13.4 13.4L14 11.5Z" />
    </svg>
  );
}

export function DropdownTriangleIcon({ className = "w-2 h-1.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 6" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0.5 0.5H9.5L5 5.5L0.5 0.5Z" />
    </svg>
  );
}

export function ViewAllCircleArrow({
  variant = "dark",
}: {
  variant?: "dark" | "white";
}) {
  if (variant === "white") {
    return (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#0076ce]">
        <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
          <path
            d="M2.5 6H9.5M6.8 3.2L9.6 6L6.8 8.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#222] text-white">
      <svg viewBox="0 0 12 12" fill="none" className="h-2 w-2" aria-hidden="true">
        <path
          d="M2.5 6H9.5M6.8 3.2L9.6 6L6.8 8.8"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
