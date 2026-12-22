export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  bgImage: string;
  rightAccentClass: string;
}

export interface SidebarCategory {
  id: string;
  label: string;
  href: string;
  icon:
    | "drill"
    | "saw"
    | "grinder"
    | "sander"
    | "fasten"
    | "cordless"
    | "welding"
    | "cleaning"
    | "measuring"
    | "accessories";
}

export interface StoreProduct {
  id: string;
  title: string;
  price: number;
  mrp: number;
  discount: string;
  imageSrc: string;
  href: string;
}

export interface TopCategoryTile {
  id: string;
  label: string;
  imageSrc: string;
  href: string;
}

export interface BrandCard {
  id: "makita" | "bosch" | "dewalt" | "stanley" | "hikoki" | "metabo";
  name: string;
  href: string;
}

export interface ExploreTile {
  id: string;
  label: string;
  imageSrc: string;
  href: string;
}

export interface UpcomingEvent {
  id: string;
  badge: string;
  badgeVariant: "red" | "dark";
  title: string;
  description: string;
  date: string;
  location: string;
  imageSrc: string;
}

export interface ServiceBenefit {
  id: string;
  title: string;
  subtitle: string;
  icon: "shipping" | "genuine" | "service" | "returns" | "expert";
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "member-savings",
    eyebrow: "PROFESSIONAL POWER TOOLS",
    titleLine1: "FAZA",
    titleLine2: "MEMBER",
    titleLine3: "SAVINGS",
    subtitle: "Exclusive prices, early deals and more for FAZA members.",
    ctaLabel: "SHOP NOW",
    href: "#top-deals",
    bgImage: "/images/home/savings.avif",
    rightAccentClass: "from-[#141414] via-[#141414]/88 to-[#141414]/20",
  },
  {
    id: "makita-pro",
    eyebrow: "MAKITA LXT & XGT SERIES",
    titleLine1: "BUILT FOR",
    titleLine2: "HEAVY-DUTY",
    titleLine3: "JOBSITES",
    subtitle: "Save up to 25% on cordless drills, saws, and combo kits.",
    ctaLabel: "SHOP MAKITA",
    href: "#brands",
    bgImage: "/images/home/makita.avif",
    rightAccentClass: "from-[#062f37] via-[#062f37]/85 to-[#062f37]/25",
  },
  {
    id: "bosch-pro",
    eyebrow: "GERMAN ENGINEERING",
    titleLine1: "PRECISION",
    titleLine2: "POWER &",
    titleLine3: "ACCURACY",
    subtitle: "Discover Bosch rotary hammers, grinders, and laser levels.",
    ctaLabel: "SHOP BOSCH",
    href: "#brands",
    bgImage: "/images/home/bosch.avif",
    rightAccentClass: "from-[#05182e] via-[#05182e]/85 to-[#05182e]/25",
  },
];

export const TRENDING_SIDEBAR_CATEGORIES: SidebarCategory[] = [
  { id: "drilling", label: "Drilling Tools", href: "#top-categories", icon: "drill" },
  { id: "cutting", label: "Cutting Tools", href: "#top-categories", icon: "saw" },
  { id: "grinding", label: "Grinding Tools", href: "#top-categories", icon: "grinder" },
  { id: "sanding", label: "Sanding & Polishing", href: "#top-categories", icon: "sander" },
  { id: "fastening", label: "Fastening Tools", href: "#top-categories", icon: "fasten" },
  { id: "cordless", label: "Cordless Tools", href: "#top-categories", icon: "cordless" },
  { id: "welding", label: "Welding & Fabrication", href: "#top-categories", icon: "welding" },
  { id: "cleaning", label: "Cleaning Tools", href: "#top-categories", icon: "cleaning" },
  { id: "measuring", label: "Measuring Tools", href: "#top-categories", icon: "measuring" },
  { id: "accessories", label: "Tool Accessories", href: "#top-categories", icon: "accessories" },
];

export const TRENDING_SIDEBAR_PRODUCTS: StoreProduct[] = [
  {
    id: "tp-makita-drill",
    title: "Makita 18V Cordless Drill Driver",
    price: 13990,
    mrp: 16490,
    discount: "-15%",
    imageSrc: "/images/home/product-kc18dexqbm.jpg",
    href: "#top-deals",
  },
  {
    id: "tp-bosch-grinder",
    title: 'Bosch Angle Grinder 4" 670W',
    price: 3490,
    mrp: 4150,
    discount: "-16%",
    imageSrc: "/images/home/product-xcs06zk.jpg",
    href: "#top-deals",
  },
  {
    id: "tp-dewalt-hammer",
    title: "DEWALT Rotary Hammer 26mm",
    price: 17990,
    mrp: 20990,
    discount: "-14%",
    imageSrc: "/images/deals/dewalt-impact.png",
    href: "#top-deals",
  },
  {
    id: "tp-makita-saw",
    title: "Makita Circular Saw 165mm",
    price: 8990,
    mrp: 10690,
    discount: "-16%",
    imageSrc: "/images/deals/makita-saw-kit.png",
    href: "#top-deals",
  },
  {
    id: "tp-bosch-jigsaw",
    title: "Bosch Jig Saw 650W",
    price: 5990,
    mrp: 7190,
    discount: "-17%",
    imageSrc: "/images/home/product-300fcb22.jpg",
    href: "#top-deals",
  },
];

export const TOP_DEAL_PRODUCTS: StoreProduct[] = [
  {
    id: "deal-dewalt-drill",
    title: "DEWALT 13mm Impact Drill 710W",
    price: 6490,
    mrp: 8690,
    discount: "-25%",
    imageSrc: "/images/deals/dewalt-impact.png",
    href: "#top-deals",
  },
  {
    id: "deal-bosch-rotary",
    title: "Bosch Professional Rotary Drill 650W",
    price: 4790,
    mrp: 5990,
    discount: "-20%",
    imageSrc: "/images/home/product-300fcb22.jpg",
    href: "#top-deals",
  },
  {
    id: "deal-makita-saw",
    title: "Makita Circular Saw 185mm 1400W",
    price: 9490,
    mrp: 11590,
    discount: "-18%",
    imageSrc: "/images/deals/makita-saw-kit.png",
    href: "#top-deals",
  },
  {
    id: "deal-bosch-grinder",
    title: 'Bosch Angle Grinder 4" 900W',
    price: 4190,
    mrp: 4990,
    discount: "-16%",
    imageSrc: "/images/home/product-dcw210b.jpg",
    href: "#top-deals",
  },
];

export const TOP_CATEGORY_TILES: TopCategoryTile[] = [
  {
    id: "cat-drilling",
    label: "Drilling Tools",
    imageSrc: "/images/categories/power-tools.png",
    href: "#explore-products",
  },
  {
    id: "cat-cutting",
    label: "Cutting Tools",
    imageSrc: "/images/categories/saws.png",
    href: "#explore-products",
  },
  {
    id: "cat-grinding",
    label: "Grinding Tools",
    imageSrc: "/images/home/nav-tools-power-tools.jpg",
    href: "#explore-products",
  },
  {
    id: "cat-sanding",
    label: "Sanding & Polishing",
    imageSrc: "/images/home/product-dcw210b.jpg",
    href: "#explore-products",
  },
  {
    id: "cat-cordless",
    label: "Cordless Tools",
    imageSrc: "/images/categories/combo-kits.png",
    href: "#explore-products",
  },
  {
    id: "cat-welding",
    label: "Welding & Fabrication",
    imageSrc: "/images/home/nav-tools-machine-tools.jpg",
    href: "#explore-products",
  },
  {
    id: "cat-measuring",
    label: "Measuring Tools",
    imageSrc: "/images/home/nav-tools-measuring-marking-tools.jpg",
    href: "#explore-products",
  },
  {
    id: "cat-accessories",
    label: "Tool Accessories",
    imageSrc: "/images/categories/tool-accessories.png",
    href: "#explore-products",
  },
];

export const BRAND_CARDS: BrandCard[] = [
  { id: "makita", name: "Makita", href: "#top-deals" },
  { id: "bosch", name: "BOSCH", href: "#top-deals" },
  { id: "dewalt", name: "DEWALT", href: "#top-deals" },
  { id: "stanley", name: "STANLEY.", href: "#top-deals" },
  { id: "hikoki", name: "HiKOKI", href: "#top-deals" },
  { id: "metabo", name: "metabo", href: "#top-deals" },
];

export const EXPLORE_TILES: ExploreTile[] = [
  {
    id: "exp-drills",
    label: "Drills & Drivers",
    imageSrc: "/images/home/product-kc18dexqbm.jpg",
    href: "#top-deals",
  },
  {
    id: "exp-grinders",
    label: "Angle Grinders",
    imageSrc: "/images/home/product-xcs06zk.jpg",
    href: "#top-deals",
  },
  {
    id: "exp-saws",
    label: "Saws",
    imageSrc: "/images/categories/saws.png",
    href: "#top-deals",
  },
  {
    id: "exp-hammers",
    label: "Rotary Hammers",
    imageSrc: "/images/home/product-an924.jpg",
    href: "#top-deals",
  },
  {
    id: "exp-sanders",
    label: "Sanders",
    imageSrc: "/images/home/product-dcw210b.jpg",
    href: "#top-deals",
  },
  {
    id: "exp-kits",
    label: "Tool Kits",
    imageSrc: "/images/home/product-1840316.jpg",
    href: "#top-deals",
  },
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "evt-demo-day",
    badge: "LIVE DEMO",
    badgeVariant: "red",
    title: "Professional Tool Demo Day",
    description: "Hands-on experience with leading power tools.",
    date: "Sat, 15 Feb 2025",
    location: "Mumbai",
    imageSrc: "/images/home/totm-261201-hp-event-tile.avif",
  },
  {
    id: "evt-workshop",
    badge: "TRAINING",
    badgeVariant: "dark",
    title: "Power Tool Application Workshop",
    description: "Learn best practices, safety and pro tips from experts.",
    date: "Sat, 22 Feb 2025",
    location: "Delhi",
    imageSrc: "/images/home/hpage-equipment-feature.avif",
  },
];

export const SERVICE_BENEFITS: ServiceBenefit[] = [
  {
    id: "ben-shipping",
    title: "Free Shipping",
    subtitle: "Across India",
    icon: "shipping",
  },
  {
    id: "ben-genuine",
    title: "Genuine Products",
    subtitle: "100% Authentic",
    icon: "genuine",
  },
  {
    id: "ben-service",
    title: "Service & Support",
    subtitle: "Pan-India Network",
    icon: "service",
  },
  {
    id: "ben-returns",
    title: "Easy Returns",
    subtitle: "Hassle-Free",
    icon: "returns",
  },
  {
    id: "ben-expert",
    title: "Expert Assistance",
    subtitle: "Tool Selection & Use",
    icon: "expert",
  },
];
