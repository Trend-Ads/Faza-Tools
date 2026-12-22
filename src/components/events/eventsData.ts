export type EventCardId =
  | "painting"
  | "red-hot-deals"
  | "tough-deals"
  | "teal-deals"
  | "power-deals"
  | "stacked-savings"
  | "holiday-gift-guide"
  | "winter-essentials"
  | "ending-soon"
  | "member-savings";

export interface ShopByEventItem {
  id: EventCardId;
  photo: string;
  label: string;
  href: string;
  bgStyle: string;
}

export const SHOP_BY_EVENT_ITEMS: ShopByEventItem[] = [
  {
    id: "painting",
    photo: "/images/home/totm-261201-hp-event-tile.avif",
    label: "Trade of the Month: Painting",
    href: "/events/painting",
    bgStyle:
      "bg-gradient-to-b from-[#162033] via-[#1f2e47] to-[#4a5c78]",
  },
  {
    id: "red-hot-deals",
    photo: "/images/home/milwaukee-hp-260408-red-hot-products.avif",
    label: "Milwaukee Red Hot Deals",
    href: "/events/milwaukee-red-hot-deals",
    bgStyle:
      "bg-gradient-to-b from-[#4f0b0e] via-[#340608] to-[#1a0304]",
  },
  {
    id: "tough-deals",
    photo: "/images/home/251206-homepage-td-sbe-products.avif",
    label: "DEWALT Tough Deals",
    href: "/events/dewalt-tough-deals",
    bgStyle:
      "bg-[radial-gradient(circle_at_50%_62%,rgba(245,180,20,0.28),transparent_62%),linear-gradient(180deg,#161616_0%,#261e0c_65%,#121212_100%)]",
  },
  {
    id: "teal-deals",
    photo: "/images/home/251206-homepage-mtd-sbe-products.avif",
    label: "Makita Teal Deals",
    href: "/events/makita-teal-deals",
    bgStyle:
      "bg-gradient-to-b from-[#181a1c] via-[#212428] to-[#101113]",
  },
  {
    id: "power-deals",
    photo: "/images/home/251206-homepage-mpd-sbe-products.avif",
    label: "Metabo HPT Power Deals",
    href: "/events/metabo-power-deals",
    bgStyle:
      "bg-gradient-to-b from-[#1b1c1d] via-[#252729] to-[#121314]",
  },
  {
    id: "stacked-savings",
    photo: "/images/home/stacked-savings-261201-hp-event-tile.avif",
    label: "Stacked Savings",
    href: "/events/stacked-savings",
    bgStyle:
      "bg-gradient-to-b from-[#1c1e21] via-[#2a343d] to-[#5d7789]",
  },
  {
    id: "holiday-gift-guide",
    photo: "/images/home/hgg-261001-hp-event-tile.avif",
    label: "Holiday Gift Guide",
    href: "/gift-guide",
    bgStyle:
      "bg-gradient-to-b from-[#f3f6fa] via-[#e2e8f0] to-[#cbd5e1]",
  },
  {
    id: "winter-essentials",
    photo: "/images/home/winter-essentials-261019-hp-event-tile.avif",
    label: "Winter Essentials",
    href: "/events/winter-essentials",
    bgStyle:
      "bg-gradient-to-b from-[#0d1c2e] via-[#17304c] to-[#2e4f70]",
  },
  {
    id: "ending-soon",
    photo: "/images/home/ending-soon-261201-hp-event-tile.avif",
    label: "Ending Soon Deals",
    href: "/deals",
    bgStyle:
      "bg-[radial-gradient(circle_at_50%_28%,rgba(200,15,25,0.45),transparent_58%),linear-gradient(180deg,#300609_0%,#140405_70%,#0a0a0b_100%)]",
  },
  {
    id: "member-savings",
    photo: "/images/home/member-savings-261201-hp-event-tile.avif",
    label: "Member Savings",
    href: "/member-savings",
    bgStyle:
      "bg-gradient-to-b from-[#101723] via-[#182334] to-[#0b1018]",
  },
];
