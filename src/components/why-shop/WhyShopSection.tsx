const WHY_SHOP_PILLARS = [
  {
    id: "trusted",
    title: "TRUSTED SINCE 1948",
    description:
      "Family-owned and operated for over 75 years, delivering reliable tool sales, maintenance, and workshop support across every trade.",
    icon: "handshake",
  },
  {
    id: "authorized",
    title: "AUTHORIZED SALES & SERVICE",
    description:
      "Premier dealer & OEM-certified service center for over 1,300 brands — genuine tools, factory warranty claims, and authentic spare parts.",
    icon: "shield",
  },
  {
    id: "market-leader",
    title: "CERTIFIED REPAIR & CALIBRATION",
    description:
      "In-house repair technicians, NABL-traceable calibration, blade sharpening, and annual maintenance (AMC) keeping your fleet jobsite-ready.",
    icon: "trend",
  },
  {
    id: "shipping",
    title: "FAST SHIPPING & PICKUP",
    description:
      "FREE shipping on tool orders over ₹16,999 plus doorstep repair pickup, same-day dispatch, and flexible equipment rentals.",
    icon: "truck",
  },
  {
    id: "guidance",
    title: "EXPERT SALES & TECH SUPPORT",
    description:
      "Count on our product specialists and master technicians for tool selection, troubleshooting, and custom commercial fleet solutions.",
    icon: "headset",
  },
] as const;

function PillarIcon({ icon }: { icon: (typeof WHY_SHOP_PILLARS)[number]["icon"] }) {
  switch (icon) {
    case "handshake":
      return (
        <svg viewBox="0 0 36 28" fill="none" className="h-9 w-11 text-white" aria-hidden="true">
          <path
            d="M3 8H8V20H3V8ZM28 8H33V20H28V8Z"
            fill="currentColor"
          />
          <path
            d="M8 10L14 7L18 11L23 7L28 10V18L22 22L18 19L14 22L8 18V10Z"
            fill="currentColor"
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className="h-9 w-9 text-white" aria-hidden="true">
          <path d="M16 3L5 7.5V15.5C5 22.3 9.7 28.4 16 30C22.3 28.4 27 22.3 27 15.5V7.5L16 3ZM14.2 21.2L9.5 16.5L11.3 14.7L14.2 17.6L20.7 11.1L22.5 12.9L14.2 21.2Z" />
        </svg>
      );
    case "trend":
      return (
        <svg viewBox="0 0 36 28" fill="none" className="h-9 w-10 text-white" aria-hidden="true">
          <path
            d="M4 21L13 12L19 17L31 6M23 6H31V14"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "truck":
      return (
        <svg viewBox="0 0 40 28" fill="currentColor" className="h-9 w-11 text-white" aria-hidden="true">
          <path d="M2 8H10M0 13H9M3 18H10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 5H27V19H12V5Z" />
          <path d="M28 9H33.5L38 14V19H28V9Z" />
          <circle cx="17" cy="21" r="3" fill="#303030" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="32.5" cy="21" r="3" fill="#303030" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    case "headset":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-9 w-9 text-white" aria-hidden="true">
          <path
            d="M6 17V14C6 8.48 10.48 4 16 4C21.52 4 26 8.48 26 14V17"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="4" y="15" width="5" height="8" rx="2" fill="currentColor" />
          <rect x="23" y="15" width="5" height="8" rx="2" fill="currentColor" />
          <path d="M24 23C24 25.5 21 27 17.5 27H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="15.5" cy="27" r="1.8" fill="currentColor" />
        </svg>
      );
  }
}

export function WhyShopSection() {
  return (
    <section
      aria-label="Why Shop Faza Tools"
      className="w-full bg-[#1f1f1f] py-8 text-white"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        <h2 className="font-heading mb-5 text-center text-[25px] leading-[33px] font-bold uppercase tracking-[0.02em] text-white">
          WHY CHOOSE FAZA TOOLS FOR SALES &amp; SERVICES?
        </h2>

        <div className="mobile-rail benefits-grid grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_SHOP_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col items-center rounded-[8px] bg-[#313131] px-5 py-6 text-center"
            >
              <div className="mb-3 flex h-10 items-center justify-center">
                <PillarIcon icon={pillar.icon} />
              </div>

              <h3 className="font-heading text-[18px] font-bold uppercase tracking-[0.02em] text-white">
                {pillar.title}
              </h3>

              <p className="mt-2 text-[15px] leading-[19px] text-white/85">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
