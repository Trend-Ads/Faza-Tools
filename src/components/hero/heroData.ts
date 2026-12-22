export interface ShippingCutoff {
  date: string;
  method: string;
  highlighted?: boolean;
}

export interface QuickActionPill {
  id: string;
  label: string;
  href: string;
  icon: "gift-guide" | "gift-cards" | "member-savings" | "price-drops" | "bulk-buy";
}

export interface TrendingCategoryItem {
  id: string;
  label: string;
  views: string;
  href: string;
  artworkId: string;
  imageSrc?: string;
}

export interface TrendingProductItem {
  id: string;
  title: string;
  dollars: string;
  cents: string;
  discountBadge?: string;
  isOnSale?: boolean;
  href: string;
  artworkId: string;
}

export const SHIPPING_CUTOFFS: ShippingCutoff[] = [
  { date: "DEC 16TH", method: "GROUND" },
  { date: "DEC 18TH", method: "3-DAY" },
  { date: "DEC 21ST", method: "2-DAY" },
  { date: "DEC 22ND", method: "OVERNIGHT", highlighted: true },
];

export const QUICK_ACTION_PILLS: QuickActionPill[] = [
  { id: "gift-guide", label: "GIFT GUIDE", href: "/gift-guide", icon: "gift-guide" },
  { id: "gift-cards", label: "GIFT CARDS", href: "/gift-cards", icon: "gift-cards" },
  {
    id: "member-savings",
    label: "MEMBER SAVINGS",
    href: "/member-savings",
    icon: "member-savings",
  },
  { id: "price-drops", label: "PRICE DROPS", href: "/deals", icon: "price-drops" },
  { id: "bulk-buy", label: "BULK BUY", href: "/bulk-buy", icon: "bulk-buy" },
];

export const TRENDING_CATEGORIES: TrendingCategoryItem[] = [
  {
    id: "pressure-washers",
    label: "Pressure Washers",
    views: "32.4K",
    href: "/equipment/pumps/gas-washers",
    artworkId: "tc-pressure-washer",
  },
  {
    id: "knipex",
    label: "Knipex",
    views: "19.9K",
    href: "/brands/knipex",
    artworkId: "tc-knipex",
  },
  {
    id: "tool-boxes",
    label: "Tool Boxes",
    views: "13.6K",
    href: "/storage-workspace/tool-boxes",
    artworkId: "tc-tool-box",
    imageSrc: "/images/categories/tool-storage.png",
  },
  {
    id: "milwaukee",
    label: "Milwaukee",
    views: "12.6K",
    href: "/brands/milwaukee",
    artworkId: "tc-milwaukee",
    imageSrc: "/images/categories/power-tools.png",
  },
  {
    id: "combo-kits",
    label: "Combo Kits",
    views: "9.3K",
    href: "/tools/power-tools",
    artworkId: "tc-combo-kit",
    imageSrc: "/images/categories/combo-kits.png",
  },
  {
    id: "electrical-tools",
    label: "Electrical Tools",
    views: "9.1K",
    href: "/tools/electrical-tools",
    artworkId: "tc-electrical",
  },
  {
    id: "saws",
    label: "Saws",
    views: "8.8K",
    href: "/tools/power-tools/saws",
    artworkId: "tc-saws",
    imageSrc: "/images/categories/saws.png",
  },
  {
    id: "sockets",
    label: "Sockets & Socket Sets",
    views: "8.2K",
    href: "/tools/hand-tools/tool-sets",
    artworkId: "tc-sockets",
  },
  {
    id: "generators",
    label: "Generators",
    views: "7.3K",
    href: "/equipment/generators",
    artworkId: "tc-generator",
  },
  {
    id: "milwaukee-packout",
    label: "Milwaukee PACKOUT",
    views: "6.0K",
    href: "/storage-workspace/tool-boxes/packout",
    artworkId: "tc-packout",
  },
  {
    id: "snow-blowers",
    label: "Snow Blowers",
    views: "5.6K",
    href: "/lawn-garden/snow",
    artworkId: "tc-snow-blower",
  },
  {
    id: "ego-refurbished",
    label: "EGO Refurbished",
    views: "5.3K",
    href: "/brands/ego/refurbished",
    artworkId: "tc-ego",
  },
];

export const TRENDING_PRODUCTS: TrendingProductItem[] = [
  {
    id: "dewalt-flexvolt",
    title: "DEWALT FLEXVOLT 20V/60V MAX 9.0 Ah Battery & Fast Charger",
    dollars: "₹27,999",
    cents: "",
    href: "/products/dewalt-flexvolt-9ah",
    artworkId: "tp-dewalt-battery",
  },
  {
    id: "dewalt-jump-starter",
    title: "DEWALT 2000 Peak Amp Jump Starter and Professional Power...",
    dollars: "₹18,699",
    cents: "",
    href: "/products/dewalt-jump-starter",
    artworkId: "tp-dewalt-jump",
  },
  {
    id: "bosch-laser-kit",
    title: "Bosch 12V Max Green-Beam Cross-Line Laser Kit",
    dollars: "₹38,199",
    cents: "",
    href: "/products/bosch-12v-laser-kit",
    artworkId: "tp-bosch-laser",
  },
  {
    id: "metabo-drill-kit",
    title: "Metabo HPT 18V MultiVolt Driver Drill Cordless Kit",
    dollars: "₹8,499",
    cents: "",
    discountBadge: "45% Off",
    isOnSale: true,
    href: "/products/metabo-18v-drill",
    artworkId: "tp-metabo-drill",
  },
  {
    id: "makita-wheel-bag",
    title: "Makita Tool Bag with Wheels",
    dollars: "₹6,699",
    cents: "",
    discountBadge: "50% Off",
    isOnSale: true,
    href: "/products/makita-tool-bag-wheels",
    artworkId: "tp-makita-bag",
  },
  {
    id: "skil-recip-saw",
    title: "SKIL 20V Brushless Compact Reciprocating Saw Kit",
    dollars: "₹6,699",
    cents: "",
    discountBadge: "39% Off",
    isOnSale: true,
    href: "/products/skil-20v-recip-saw",
    artworkId: "tp-skil-saw",
  },
  {
    id: "milwaukee-impact",
    title: "Milwaukee M18 Brushless 1/2 in High Torque Impact Wrench wit...",
    dollars: "₹23,699",
    cents: "",
    href: "/products/milwaukee-m18-impact",
    artworkId: "tp-milwaukee-impact",
  },
];
