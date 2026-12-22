export type ExploreTabId =
  | "featured"
  | "power-tools"
  | "hand-tools"
  | "outdoor-living"
  | "lawn-garden"
  | "storage-workspace"
  | "new-products";

export interface ExploreTab {
  id: ExploreTabId;
  label: string;
}

export type ExploreBrandId =
  | "dewalt"
  | "fein"
  | "metabo-hpt"
  | "bosch"
  | "milwaukee"
  | "makita"
  | "irwin"
  | "ego"
  | "flex"
  | "klein";

export interface ExploreProduct {
  id: string;
  tabIds: ExploreTabId[];
  brand: ExploreBrandId;
  badge?: "hot-deal" | "price-drop";
  title: string;
  sku: string;
  stockStatus: "In Stock" | "Available to Order";
  price: string;
  discountPercent?: string;
  cartNote?: string;
  imageSrc: string;
  href: string;
}

export const EXPLORE_TABS: ExploreTab[] = [
  { id: "featured", label: "FEATURED PRODUCTS" },
  { id: "power-tools", label: "POWER TOOLS" },
  { id: "hand-tools", label: "HAND TOOLS" },
  { id: "outdoor-living", label: "OUTDOOR LIVING" },
  { id: "lawn-garden", label: "LAWN & GARDEN" },
  { id: "storage-workspace", label: "STORAGE & WORKSPACE" },
  { id: "new-products", label: "NEW PRODUCTS" },
];

export const EXPLORE_PRODUCTS: ExploreProduct[] = [
  {
    id: "dewalt-dce154b",
    tabIds: ["featured", "power-tools"],
    brand: "dewalt",
    title: "DEWALT 20V MAX XR 1-1/4 Inch Copper Tubing...",
    sku: "DCE154B",
    stockStatus: "In Stock",
    price: "₹18,599",
    imageSrc: "/images/home/product-dce154b.jpg",
    href: "/products/dewalt-dce154b",
  },
  {
    id: "fein-versamag",
    tabIds: ["featured", "hand-tools", "storage-workspace"],
    brand: "fein",
    badge: "hot-deal",
    title: "Fein VersaMAG System 4 Inch Portable Magnetic...",
    sku: "90701004020K",
    stockStatus: "In Stock",
    price: "₹46,699",
    discountPercent: "35% Off",
    imageSrc: "/images/home/product-90701004020k.jpg",
    href: "/products/fein-versamag",
  },
  {
    id: "metabo-kc18dexqbm",
    tabIds: ["featured", "power-tools", "new-products"],
    brand: "metabo-hpt",
    badge: "price-drop",
    title: "Metabo HPT 18V Cordless Brushless Driver Drill ...",
    sku: "KC18DEXQBM",
    stockStatus: "In Stock",
    price: "₹10,999",
    discountPercent: "41% Off",
    imageSrc: "/images/home/product-kc18dexqbm.jpg",
    href: "/products/metabo-kc18dexqbm",
  },
  {
    id: "bosch-flexiclick",
    tabIds: ["featured", "power-tools"],
    brand: "bosch",
    badge: "hot-deal",
    title: "Bosch 12V Max EC Flexiclick 5 In 1 Drill/Driver Kit",
    sku: "GSR12V-300FCB22",
    stockStatus: "In Stock",
    price: "₹15,199",
    discountPercent: "35% Off",
    imageSrc: "/images/home/product-300fcb22.jpg",
    href: "/products/bosch-flexiclick",
  },
  {
    id: "milwaukee-m12-2pk",
    tabIds: ["featured", "power-tools", "new-products"],
    brand: "milwaukee",
    badge: "hot-deal",
    title: "Milwaukee M12 REDLITHIUM XC4.0 Battery Two...",
    sku: "48-11-2442",
    stockStatus: "Available to Order",
    price: "₹6,699",
    discountPercent: "47% Off",
    imageSrc: "/images/home/product-2442.jpg",
    href: "/products/milwaukee-48-11-2442",
  },
  {
    id: "makita-an924",
    tabIds: ["featured", "power-tools"],
    brand: "makita",
    badge: "price-drop",
    title: "Makita 21 Full Round Head 3-1/2in Framing Nailer",
    sku: "AN924",
    stockStatus: "In Stock",
    price: "₹16,899",
    discountPercent: "33% Off",
    imageSrc: "/images/home/product-an924.jpg",
    href: "/products/makita-an924",
  },
  {
    id: "makita-xcs06zk",
    tabIds: ["featured", "power-tools", "new-products"],
    brand: "makita",
    title: "Makita 18V LXT Lithium-Ion Brushless Cordless...",
    sku: "XCS06ZK",
    stockStatus: "Available to Order",
    price: "₹1,24,899",
    imageSrc: "/images/home/product-xcs06zk.jpg",
    href: "/products/makita-xcs06zk",
  },
  {
    id: "bosch-gtc400c",
    tabIds: ["featured", "new-products"],
    brand: "bosch",
    title: "Bosch 12V Max Connected Thermal Camera",
    sku: "GTC400C",
    stockStatus: "In Stock",
    price: "₹1,24,499",
    cartNote: "+ ₹39,599 OFF",
    imageSrc: "/images/home/product-gtc400c.jpg",
    href: "/products/bosch-gtc400c",
  },
  {
    id: "dewalt-dcw210b",
    tabIds: ["featured", "power-tools"],
    brand: "dewalt",
    badge: "hot-deal",
    title: "DEWALT 20 V MAX Brushless 5-in Random Orbit...",
    sku: "DCW210B",
    stockStatus: "In Stock",
    price: "₹8,399",
    discountPercent: "45% Off",
    imageSrc: "/images/home/product-dcw210b.jpg",
    href: "/products/dewalt-dcw210b",
  },
  {
    id: "metabo-n3804ab3m",
    tabIds: ["featured", "power-tools"],
    brand: "metabo-hpt",
    badge: "price-drop",
    title: "Metabo HPT 1/4 In. Narrow Crown Finish Stapler",
    sku: "N3804AB3M",
    stockStatus: "In Stock",
    price: "₹6,699",
    discountPercent: "39% Off",
    imageSrc: "/images/home/product-n3804ab3m.jpg",
    href: "/products/metabo-n3804ab3m",
  },
  {
    id: "milwaukee-2955-20",
    tabIds: ["featured", "outdoor-living", "storage-workspace", "new-products"],
    brand: "milwaukee",
    badge: "hot-deal",
    title: "Milwaukee M12 Bluetooth Jobsite Speaker with...",
    sku: "2955-20",
    stockStatus: "In Stock",
    price: "₹8,399",
    discountPercent: "34% Off",
    imageSrc: "/images/home/product-20.jpg",
    href: "/products/milwaukee-2955-20",
  },
  {
    id: "irwin-1840316",
    tabIds: ["featured", "hand-tools"],
    brand: "irwin",
    badge: "price-drop",
    title: "Irwin Impact Drill/Drive Set 19 Pc.",
    sku: "1840316",
    stockStatus: "In Stock",
    price: "₹2,119",
    discountPercent: "33% Off",
    imageSrc: "/images/home/product-1840316.jpg",
    href: "/products/irwin-1840316",
  },
  // Extra products for specific category tabs
  {
    id: "dewalt-impact-tab",
    tabIds: ["power-tools", "new-products"],
    brand: "dewalt",
    badge: "hot-deal",
    title: "DEWALT 20V MAX XR 1/2 In. High Torque Impact...",
    sku: "DCF900B",
    stockStatus: "In Stock",
    price: "₹21,999",
    discountPercent: "28% Off",
    imageSrc: "/images/deals/dewalt-impact.png",
    href: "/products/dewalt-dcf900b",
  },
  {
    id: "milwaukee-stubby-tab",
    tabIds: ["power-tools", "new-products"],
    brand: "milwaukee",
    badge: "price-drop",
    title: "Milwaukee M18 FUEL 1/2 In. Compact Impact...",
    sku: "2855-20",
    stockStatus: "In Stock",
    price: "₹17,499",
    discountPercent: "30% Off",
    imageSrc: "/images/categories/power-tools.png",
    href: "/products/milwaukee-2855-20",
  },
  {
    id: "dewalt-miter-tab",
    tabIds: ["power-tools"],
    brand: "dewalt",
    title: "DEWALT 12 In. Double Bevel Sliding Compound...",
    sku: "DWS779",
    stockStatus: "In Stock",
    price: "₹49,999",
    imageSrc: "/images/categories/saws.png",
    href: "/products/dewalt-dws779",
  },
  {
    id: "klein-pliers-tab",
    tabIds: ["hand-tools", "new-products"],
    brand: "klein",
    badge: "price-drop",
    title: "Klein Tools Insulated Pliers & Cutters 2-Piece Set",
    sku: "D213-9NE-INS",
    stockStatus: "In Stock",
    price: "₹5,499",
    discountPercent: "25% Off",
    imageSrc: "/images/categories/hand-tools.png",
    href: "/products/klein-pliers-set",
  },
  {
    id: "wiha-case-tab",
    tabIds: ["hand-tools", "storage-workspace"],
    brand: "irwin",
    badge: "hot-deal",
    title: "Wiha Insulated Screwdriver & Pliers Master Set",
    sku: "32998",
    stockStatus: "In Stock",
    price: "₹19,999",
    discountPercent: "31% Off",
    imageSrc: "/images/deals/wiha-tool-case.png",
    href: "/products/wiha-32998",
  },
  {
    id: "ego-mower-tab",
    tabIds: ["outdoor-living", "lawn-garden", "new-products"],
    brand: "ego",
    badge: "hot-deal",
    title: "EGO POWER+ 21 In. Self-Propelled Lawn Mower Kit",
    sku: "LM2135SP",
    stockStatus: "In Stock",
    price: "₹54,999",
    discountPercent: "22% Off",
    imageSrc: "/images/deals/ego-mower.png",
    href: "/products/ego-lm2135sp",
  },
  {
    id: "flex-stack-tab",
    tabIds: ["storage-workspace", "new-products"],
    brand: "flex",
    badge: "price-drop",
    title: "FLEX STACK PACK 3-Piece Rolling Tool Storage...",
    sku: "FS1101-3",
    stockStatus: "In Stock",
    price: "₹24,499",
    discountPercent: "26% Off",
    imageSrc: "/images/categories/tool-storage.png",
    href: "/products/flex-stack-pack",
  },
  {
    id: "dewalt-combo-tab",
    tabIds: ["power-tools", "storage-workspace"],
    brand: "dewalt",
    badge: "hot-deal",
    title: "DEWALT 20V MAX XR Jigsaw & Router Combo Kit",
    sku: "DCK299M2",
    stockStatus: "In Stock",
    price: "₹32,999",
    discountPercent: "29% Off",
    imageSrc: "/images/categories/combo-kits.png",
    href: "/products/dewalt-combo",
  },
];
