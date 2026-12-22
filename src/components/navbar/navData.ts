export type MegaMenuType = "shop-all" | "brands" | "category";

export interface NavCategoryLink {
  label: string;
  href: string;
}

export interface CategoryMegaGroup {
  title: string;
  href: string;
  imageSrc: string;
  links: NavCategoryLink[];
}

export interface CategoryMegaData {
  groups: CategoryMegaGroup[];
  sidebarLinks: NavCategoryLink[];
  viewAllHref: string;
}

export interface FeaturedBrand {
  id: "milwaukee" | "dewalt" | "makita" | "ego" | "honda" | "jet";
  name: string;
  href: string;
  links: NavCategoryLink[];
}

export interface ShopAllCard {
  title: string;
  href: string;
  imageSrc: string;
  variant?: "product" | "text-only" | "catalog";
}

export interface UtilityLinkItem {
  id: string;
  label: string;
  href: string;
  icon:
    | "company"
    | "tool-crib"
    | "catalogs"
    | "locations"
    | "service"
    | "track"
    | "quote";
}

export interface MainNavItem {
  id: string;
  label: string;
  href: string;
  kind: "shop-all" | "brands" | "pill" | "dropdown";
  pillStyle?: "navy" | "red" | "blue";
  pillIcon?: "member" | "deals" | "whats-new";
  megaMenuKey?: string;
}

export const UTILITY_LINKS: UtilityLinkItem[] = [
  { id: "our-company", label: "OUR COMPANY", href: "#about", icon: "company" },
  { id: "tool-crib", label: "TOOL CRIB", href: "#services", icon: "tool-crib" },
  { id: "catalogs", label: "CATALOGS", href: "/catalogs", icon: "catalogs" },
  {
    id: "store-locations",
    label: "STORE LOCATIONS",
    href: "/store-locations",
    icon: "locations",
  },
  {
    id: "customer-service",
    label: "CUSTOMER SERVICE",
    href: "/customer-service",
    icon: "service",
  },
  { id: "track-order", label: "TRACK ORDER", href: "/track-order", icon: "track" },
  { id: "request-quote", label: "REQUEST QUOTE", href: "#amc-fleet-care", icon: "quote" },
];

export const MAIN_NAV_ITEMS: MainNavItem[] = [
  {
    id: "shop-all",
    label: "SHOP ALL",
    href: "#categories",
    kind: "shop-all",
    megaMenuKey: "shop-all",
  },
  {
    id: "brands",
    label: "BRANDS",
    href: "#brands",
    kind: "brands",
    megaMenuKey: "brands",
  },
  {
    id: "member-savings",
    label: "MEMBER SAVINGS",
    href: "#deals",
    kind: "pill",
    pillStyle: "navy",
    pillIcon: "member",
  },
  {
    id: "deals",
    label: "DEALS",
    href: "#deals",
    kind: "pill",
    pillStyle: "red",
    pillIcon: "deals",
  },
  {
    id: "whats-new",
    label: "WHAT'S NEW",
    href: "#events",
    kind: "pill",
    pillStyle: "blue",
    pillIcon: "whats-new",
  },
  {
    id: "services",
    label: "SERVICES",
    href: "/#services",
    kind: "dropdown",
    megaMenuKey: "services",
  },
  {
    id: "all-tools",
    label: "ALL TOOLS",
    href: "#products",
    kind: "dropdown",
    megaMenuKey: "all-tools",
  },
  {
    id: "storage-workspace",
    label: "STORAGE & WORKSPACE",
    href: "/storage-workspace",
    kind: "dropdown",
    megaMenuKey: "storage-workspace",
  },
  {
    id: "lawn-garden",
    label: "LAWN & GARDEN",
    href: "/lawn-garden",
    kind: "dropdown",
    megaMenuKey: "lawn-garden",
  },
  {
    id: "material-handling",
    label: "MATERIAL & HANDLING",
    href: "/material-handling",
    kind: "dropdown",
    megaMenuKey: "material-handling",
  },
  {
    id: "ppe-safety",
    label: "PPE & SAFETY",
    href: "/ppe-safety",
    kind: "dropdown",
    megaMenuKey: "ppe-safety",
  },
  {
    id: "equipment",
    label: "EQUIPMENT",
    href: "/equipment",
    kind: "dropdown",
    megaMenuKey: "equipment",
  },
  {
    id: "automotive",
    label: "AUTOMOTIVE",
    href: "/automotive",
    kind: "dropdown",
    megaMenuKey: "automotive",
  },
  {
    id: "hardware",
    label: "HARDWARE",
    href: "/hardware",
    kind: "dropdown",
    megaMenuKey: "hardware",
  },
];

export const SHOP_ALL_CARDS: ShopAllCard[] = [
  { title: "TOOLS", href: "/tools", imageSrc: "/images/home/nav-tools-icon.jpg", variant: "product" },
  {
    title: "OUTDOOR LIVING",
    href: "/outdoor-living",
    imageSrc: "/images/home/nav-outdoor-living-icon.jpg",
    variant: "product",
  },
  {
    title: "LAWN & GARDEN",
    href: "/lawn-garden",
    imageSrc: "/images/home/nav-lawn-garden-icon.jpg",
    variant: "product",
  },
  {
    title: "APPAREL & WORKWEAR",
    href: "/apparel-workwear",
    imageSrc: "/images/home/nav-apparel-workwear-icon.jpg",
    variant: "product",
  },
  {
    title: "STORAGE & WORKSPACE",
    href: "/storage-workspace",
    imageSrc: "/images/home/nav-storage-workspace-icon.jpg",
    variant: "product",
  },
  {
    title: "HOME IMPROVEMENT",
    href: "/home-improvement",
    imageSrc: "/images/home/nav-home-improvement-icon.jpg",
    variant: "product",
  },
  {
    title: "PPE & SAFETY EQUIPMENT",
    href: "/ppe-safety",
    imageSrc: "/images/home/nav-ppe-safety-equipment-icon.jpg",
    variant: "product",
  },
  {
    title: "HEATING, COOLING & AIR QUALITY",
    href: "/heating-cooling",
    imageSrc: "/images/home/nav-heating-cooling-air-quality-icon.jpg",
    variant: "product",
  },
  {
    title: "EQUIPMENT",
    href: "/equipment",
    imageSrc: "/images/home/nav-equipment-icon.jpg",
    variant: "product",
  },
  {
    title: "HARDWARE",
    href: "/hardware",
    imageSrc: "/images/home/nav-hardware-icon.jpg",
    variant: "product",
  },
  {
    title: "AUTOMOTIVE",
    href: "/automotive",
    imageSrc: "/images/home/nav-automotive-icon.jpg",
    variant: "product",
  },
  {
    title: "CLEANING SUPPLIES",
    href: "/cleaning-supplies",
    imageSrc: "/images/home/nav-cleaning-supplies-icon.jpg",
    variant: "product",
  },
  {
    title: "MATERIAL & HANDLING",
    href: "/material-handling",
    imageSrc: "/images/home/nav-material-handling-icon.jpg",
    variant: "product",
  },
  {
    title: "SHOP DEALS",
    href: "#deals",
    imageSrc: "",
    variant: "text-only",
  },
  {
    title: "SHOP BRANDS",
    href: "#brands",
    imageSrc: "",
    variant: "text-only",
  },
  {
    title: "CATALOGS",
    href: "/catalogs",
    imageSrc: "/images/home/nav-catalog-icon.jpg",
    variant: "catalog",
  },
];

export const FEATURED_BRANDS: FeaturedBrand[] = [
  {
    id: "milwaukee",
    name: "Milwaukee",
    href: "/brands/milwaukee",
    links: [
      { label: "M18 Power Tools", href: "/brands/milwaukee/m18" },
      { label: "M12 Power Tools", href: "/brands/milwaukee/m12" },
      { label: "PACKOUT", href: "/brands/milwaukee/packout" },
      { label: "Battery Platforms", href: "/brands/milwaukee/batteries" },
      { label: "Refurbished", href: "/brands/milwaukee/refurbished" },
      { label: "View All", href: "/brands/milwaukee" },
    ],
  },
  {
    id: "dewalt",
    name: "DEWALT",
    href: "/brands/dewalt",
    links: [
      { label: "XR Power Tools", href: "/brands/dewalt/xr" },
      { label: "Atomic Compact Series", href: "/brands/dewalt/atomic" },
      { label: "Outdoor Power Equipment", href: "/brands/dewalt/outdoor" },
      { label: "Power Tool Accessories", href: "/brands/dewalt/accessories" },
      { label: "TOUGHSYSTEM 2.0", href: "/brands/dewalt/toughsystem" },
      { label: "View All", href: "/brands/dewalt" },
    ],
  },
  {
    id: "makita",
    name: "Makita",
    href: "/brands/makita",
    links: [
      { label: "CXT Power Tools", href: "/brands/makita/cxt" },
      { label: "LXT Power Tools", href: "/brands/makita/lxt" },
      { label: "XGT Power Tools", href: "/brands/makita/xgt" },
      { label: "Rule The Outdoors", href: "/brands/makita/outdoors" },
      { label: "MAKTRAK", href: "/brands/makita/maktrak" },
      { label: "View All", href: "/brands/makita" },
    ],
  },
  {
    id: "ego",
    name: "EGO",
    href: "/brands/ego",
    links: [
      { label: "Snow Blowers", href: "/brands/ego/snow-blowers" },
      { label: "Trimmers & Edgers", href: "/brands/ego/trimmers" },
      { label: "Leaf Blowers & Vacs", href: "/brands/ego/blowers" },
      { label: "Batteries", href: "/brands/ego/batteries" },
      { label: "Refurbished", href: "/brands/ego/refurbished" },
      { label: "View All", href: "/brands/ego" },
    ],
  },
  {
    id: "honda",
    name: "HONDA",
    href: "/brands/honda",
    links: [
      { label: "Generators", href: "/brands/honda/generators" },
      { label: "Lawn Mowers", href: "/brands/honda/mowers" },
      { label: "Equipment Accessories", href: "/brands/honda/accessories" },
      { label: "Pumps & Pump Parts", href: "/brands/honda/pumps" },
      { label: "Snow Blowers", href: "/brands/honda/snow-blowers" },
      { label: "View All", href: "/brands/honda" },
    ],
  },
  {
    id: "jet",
    name: "JET",
    href: "/brands/jet",
    links: [
      { label: "Table Saws", href: "/brands/jet/table-saws" },
      { label: "Bench Grinders", href: "/brands/jet/bench-grinders" },
      { label: "Replacement Parts", href: "/brands/jet/parts" },
      { label: "Dust Management", href: "/brands/jet/dust-management" },
      { label: "Lathe Machines", href: "/brands/jet/lathes" },
      { label: "View All", href: "/brands/jet" },
    ],
  },
];

export const SIDEBAR_BRANDS: NavCategoryLink[] = [
  { label: "Bosch Tools", href: "/brands/bosch" },
  { label: "CRAFTSMAN", href: "/brands/craftsman" },
  { label: "Fein", href: "/brands/fein" },
  { label: "Festool", href: "/brands/festool" },
  { label: "FLEX", href: "/brands/flex" },
  { label: "GEARWRENCH", href: "/brands/gearwrench" },
  { label: "Generac", href: "/brands/generac" },
  { label: "Genie", href: "/brands/genie" },
  { label: "Husqvarna", href: "/brands/husqvarna" },
  { label: "Klein Tools", href: "/brands/klein-tools" },
  { label: "Knaack", href: "/brands/knaack" },
  { label: "Laguna Tools", href: "/brands/laguna-tools" },
  { label: "Metabo HPT", href: "/brands/metabo-hpt" },
  { label: "Powermatic", href: "/brands/powermatic" },
  { label: "RIDGID Tools", href: "/brands/ridgid" },
  { label: "STIHL", href: "/brands/stihl" },
  { label: "Toro", href: "/brands/toro" },
  { label: "WEATHER GUARD", href: "/brands/weather-guard" },
];

export const CATEGORY_MEGA_MENUS: Record<string, CategoryMegaData> = {
  "all-tools": {
    viewAllHref: "/tools",
    groups: [
      {
        title: "POWER TOOLS",
        href: "/tools/power-tools",
        imageSrc: "/images/home/nav-tools-power-tools.jpg",
        links: [
          { label: "Drills", href: "/tools/power-tools/drills" },
          { label: "Grinders", href: "/tools/power-tools/grinders" },
          { label: "Routers", href: "/tools/power-tools/routers" },
          { label: "Sanders", href: "/tools/power-tools/sanders" },
          { label: "Saws", href: "/tools/power-tools/saws" },
        ],
      },
      {
        title: "HAND TOOLS",
        href: "/tools/hand-tools",
        imageSrc: "/images/home/nav-tools-hand-tools.jpg",
        links: [
          { label: "Clamps", href: "/tools/hand-tools/clamps" },
          { label: "Pliers", href: "/tools/hand-tools/pliers" },
          { label: "Screwdrivers", href: "/tools/hand-tools/screwdrivers" },
          { label: "Tool Sets", href: "/tools/hand-tools/tool-sets" },
          { label: "Wrenches", href: "/tools/hand-tools/wrenches" },
        ],
      },
      {
        title: "TOOL ACCESSORIES",
        href: "/tools/accessories",
        imageSrc: "/images/home/nav-tools-tool-accessories.jpg",
        links: [
          {
            label: "Air Tool & Compressor Accessories",
            href: "/tools/accessories/air-tool",
          },
          { label: "Concrete Accessories", href: "/tools/accessories/concrete" },
          { label: "Hand Tool Accessories", href: "/tools/accessories/hand-tool" },
          { label: "Machine Tool Accessories", href: "/tools/accessories/machine-tool" },
          { label: "Power Tool Accessories", href: "/tools/accessories/power-tool" },
        ],
      },
      {
        title: "AIR TOOLS & COMPRESSORS",
        href: "/tools/air-tools",
        imageSrc: "/images/home/nav-tools-air-tools-compressors.jpg",
        links: [
          { label: "Air Compressors", href: "/tools/air-tools/compressors" },
          { label: "Air Hammers", href: "/tools/air-tools/hammers" },
          { label: "Air Nailers", href: "/tools/air-tools/nailers" },
          { label: "Air Tools", href: "/tools/air-tools/tools" },
          { label: "Inflators", href: "/tools/air-tools/inflators" },
        ],
      },
      {
        title: "MACHINE TOOLS",
        href: "/tools/machine-tools",
        imageSrc: "/images/home/nav-tools-machine-tools.jpg",
        links: [
          { label: "CNC Machines", href: "/tools/machine-tools/cnc" },
          { label: "Drill Presses", href: "/tools/machine-tools/drill-presses" },
          { label: "Jointers", href: "/tools/machine-tools/jointers" },
          { label: "Milling Machines", href: "/tools/machine-tools/milling" },
          { label: "Air Tools", href: "/tools/machine-tools/air-tools" },
        ],
      },
      {
        title: "MEASURING & MARKING TOOLS",
        href: "/tools/measuring",
        imageSrc: "/images/home/nav-tools-measuring-marking-tools.jpg",
        links: [
          { label: "Laser Levels", href: "/tools/measuring/laser-levels" },
          { label: "Levels", href: "/tools/measuring/levels" },
          { label: "Marking Tools", href: "/tools/measuring/marking" },
          { label: "Measuring Tools", href: "/tools/measuring/measuring" },
          { label: "Temperature Meters", href: "/tools/measuring/temp-meters" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Buffers", href: "/tools/buffers" },
      { label: "Chisels", href: "/tools/chisels" },
      { label: "Concrete Mixers", href: "/tools/concrete-mixers" },
      { label: "Concrete Tools", href: "/tools/concrete-tools" },
      { label: "Drywall Tools", href: "/tools/drywall-tools" },
      { label: "Electrical Supplies", href: "/tools/electrical-supplies" },
      { label: "Electrical Tools", href: "/tools/electrical-tools" },
      { label: "Grease Guns", href: "/tools/grease-guns" },
      { label: "Impact Wrenches", href: "/tools/impact-wrenches" },
      { label: "Planers", href: "/tools/planers" },
      { label: "Plumbing Tools", href: "/tools/plumbing-tools" },
      { label: "Staplers", href: "/tools/staplers" },
      { label: "Tweezers", href: "/tools/tweezers" },
      { label: "Wire Brushes", href: "/tools/wire-brushes" },
    ],
  },

  "storage-workspace": {
    viewAllHref: "/storage-workspace",
    groups: [
      {
        title: "SHELVING & RACKING",
        href: "/storage-workspace/shelving",
        imageSrc: "/images/home/nav-storage-workspace-shelving-racking.jpg",
        links: [
          { label: "Shelving & Racking Parts", href: "/storage-workspace/shelving/parts" },
          { label: "Storage Racks", href: "/storage-workspace/shelving/racks" },
          { label: "Storage Shelves", href: "/storage-workspace/shelving/shelves" },
        ],
      },
      {
        title: "STORAGE",
        href: "/storage-workspace/storage",
        imageSrc: "/images/home/nav-storage-workspace-storage.jpg",
        links: [
          { label: "Hard Cases", href: "/storage-workspace/storage/hard-cases" },
          { label: "Safes", href: "/storage-workspace/storage/safes" },
          { label: "Storage Cabinets", href: "/storage-workspace/storage/cabinets" },
        ],
      },
      {
        title: "TOOL BAGS, BACKPACKS & TOTES",
        href: "/storage-workspace/bags",
        imageSrc: "/images/home/nav-storage-workspace-tool-bags-backpacks-totes.jpg",
        links: [
          { label: "Buckets & Accessories", href: "/storage-workspace/bags/buckets" },
          { label: "Tool Backpacks", href: "/storage-workspace/bags/backpacks" },
          { label: "Tool Bags", href: "/storage-workspace/bags/tool-bags" },
          { label: "Tool Totes", href: "/storage-workspace/bags/totes" },
        ],
      },
      {
        title: "TOOL BOXES",
        href: "/storage-workspace/tool-boxes",
        imageSrc: "/images/home/nav-storage-workspace-tool-boxes.jpg",
        links: [
          {
            label: "DEWALT TOUGHSYSTEM 2.0",
            href: "/storage-workspace/tool-boxes/toughsystem",
          },
          { label: "FLEX Stack Pack", href: "/storage-workspace/tool-boxes/stack-pack" },
          { label: "Klein Tools MODbox", href: "/storage-workspace/tool-boxes/modbox" },
          { label: "Makita MAKTRAK", href: "/storage-workspace/tool-boxes/maktrak" },
          { label: "Milwaukee PACKOUT", href: "/storage-workspace/tool-boxes/packout" },
        ],
      },
      {
        title: "TOOL STORAGE",
        href: "/storage-workspace/tool-storage",
        imageSrc: "/images/home/nav-storage-workspace-tool-storage.jpg",
        links: [
          { label: "Jobsite Boxes", href: "/storage-workspace/tool-storage/jobsite-boxes" },
          {
            label: "Rolling Tool Boxes",
            href: "/storage-workspace/tool-storage/rolling-boxes",
          },
          { label: "Tool Cases", href: "/storage-workspace/tool-storage/tool-cases" },
          {
            label: "Tool Chests & Cabinets",
            href: "/storage-workspace/tool-storage/chests-cabinets",
          },
          {
            label: "Wall Mounted Tool Storage",
            href: "/storage-workspace/tool-storage/wall-mounted",
          },
        ],
      },
      {
        title: "WORKSPACE",
        href: "/storage-workspace/workspace",
        imageSrc: "/images/home/nav-storage-workspace-workspace.jpg",
        links: [
          { label: "Jobsite Radios", href: "/storage-workspace/workspace/radios" },
          {
            label: "Shop Refrigerators",
            href: "/storage-workspace/workspace/refrigerators",
          },
          { label: "Shop Stools", href: "/storage-workspace/workspace/stools" },
          { label: "Tool Balancers", href: "/storage-workspace/workspace/balancers" },
          { label: "Two-Way Radios", href: "/storage-workspace/workspace/two-way-radios" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Jobsite Lighting", href: "/storage-workspace/jobsite-lighting" },
      { label: "Mobile Workbenches", href: "/storage-workspace/mobile-workbenches" },
      { label: "Rolling Tool Cabinets", href: "/storage-workspace/rolling-cabinets" },
      { label: "Rolling Tool Chests", href: "/storage-workspace/rolling-chests" },
      { label: "Sawhorses", href: "/storage-workspace/sawhorses" },
      { label: "Tool Aprons", href: "/storage-workspace/tool-aprons" },
      { label: "Tool Belts", href: "/storage-workspace/tool-belts" },
      { label: "Tool Belt Accessories", href: "/storage-workspace/tool-belt-accessories" },
      { label: "Tool Cabinets", href: "/storage-workspace/tool-cabinets" },
      { label: "Tool Chests", href: "/storage-workspace/tool-chests" },
      { label: "Tool Pouches", href: "/storage-workspace/tool-pouches" },
      { label: "Tool Suspenders", href: "/storage-workspace/tool-suspenders" },
      { label: "Tool Vests", href: "/storage-workspace/tool-vests" },
      { label: "Workbench Accessories", href: "/storage-workspace/workbench-accessories" },
    ],
  },

  "lawn-garden": {
    viewAllHref: "/lawn-garden",
    groups: [
      {
        title: "LAWN MOWERS",
        href: "/lawn-garden/mowers",
        imageSrc: "/images/home/tc-lawn-mowers.avif",
        links: [
          { label: "Push Mowers", href: "/lawn-garden/mowers/push" },
          { label: "Self-Propelled Mowers", href: "/lawn-garden/mowers/self-propelled" },
          { label: "Zero-Turn Mowers", href: "/lawn-garden/mowers/zero-turn" },
          { label: "Robotic Mowers", href: "/lawn-garden/mowers/robotic" },
          { label: "Mower Blades & Parts", href: "/lawn-garden/mowers/parts" },
        ],
      },
      {
        title: "TRIMMERS & BLOWERS",
        href: "/lawn-garden/trimmers-blowers",
        imageSrc: "/images/home/fc-leaf-blowers-vacs.avif",
        links: [
          { label: "String Trimmers", href: "/lawn-garden/trimmers" },
          { label: "Leaf Blowers", href: "/lawn-garden/blowers" },
          { label: "Hedge Trimmers", href: "/lawn-garden/hedge-trimmers" },
          { label: "Lawn Edgers", href: "/lawn-garden/edgers" },
          { label: "Brush Cutters", href: "/lawn-garden/brush-cutters" },
        ],
      },
      {
        title: "CHAINSAWS & POLE SAWS",
        href: "/lawn-garden/chainsaws",
        imageSrc: "/images/home/fc-chainsaws.avif",
        links: [
          { label: "Battery Chainsaws", href: "/lawn-garden/chainsaws/battery" },
          { label: "Gas Chainsaws", href: "/lawn-garden/chainsaws/gas" },
          { label: "Pole Saws", href: "/lawn-garden/chainsaws/pole-saws" },
          { label: "Chains & Bars", href: "/lawn-garden/chainsaws/chains-bars" },
          { label: "Log Splitters", href: "/lawn-garden/chainsaws/log-splitters" },
        ],
      },
      {
        title: "SNOW & ICE REMOVAL",
        href: "/lawn-garden/snow",
        imageSrc: "/images/home/nav-lawn-garden-snow-removal.jpg",
        links: [
          { label: "Single-Stage Snow Blowers", href: "/lawn-garden/snow/single-stage" },
          { label: "Two-Stage Snow Blowers", href: "/lawn-garden/snow/two-stage" },
          { label: "Snow Shovels", href: "/lawn-garden/snow/shovels" },
          { label: "Ice Scrapers", href: "/lawn-garden/snow/ice-scrapers" },
          { label: "Salt Spreaders", href: "/lawn-garden/snow/spreaders" },
        ],
      },
      {
        title: "GARDENING & LANDSCAPING",
        href: "/lawn-garden/gardening",
        imageSrc: "/images/home/nav-lawn-garden-lawn-garden-tools.jpg",
        links: [
          { label: "Cultivators & Tillers", href: "/lawn-garden/gardening/tillers" },
          { label: "Pruners & Loppers", href: "/lawn-garden/gardening/pruners" },
          { label: "Shovels & Rakes", href: "/lawn-garden/gardening/shovels" },
          { label: "Wheelbarrows", href: "/lawn-garden/gardening/wheelbarrows" },
          { label: "Sprayers", href: "/lawn-garden/gardening/sprayers" },
        ],
      },
      {
        title: "OUTDOOR POWER BATTERIES",
        href: "/lawn-garden/batteries",
        imageSrc: "/images/home/nav-lawn-garden-outdoor-power-equipment-accessories.jpg",
        links: [
          { label: "EGO 56V Batteries", href: "/lawn-garden/batteries/ego" },
          { label: "DEWALT FLEXVOLT", href: "/lawn-garden/batteries/dewalt" },
          { label: "Milwaukee M18", href: "/lawn-garden/batteries/milwaukee" },
          { label: "Makita 40V XGT", href: "/lawn-garden/batteries/makita" },
          { label: "Chargers & Inverters", href: "/lawn-garden/batteries/chargers" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Aerators & Dethatchers", href: "/lawn-garden/aerators" },
      { label: "Augers & Post Hole Diggers", href: "/lawn-garden/augers" },
      { label: "Axes & Mauls", href: "/lawn-garden/axes" },
      { label: "Chippers & Shredders", href: "/lawn-garden/chippers" },
      { label: "Garden Hoses", href: "/lawn-garden/hoses" },
      { label: "Hose Reels", href: "/lawn-garden/hose-reels" },
      { label: "Lawn Rollers", href: "/lawn-garden/rollers" },
      { label: "Pressure Washers", href: "/lawn-garden/pressure-washers" },
      { label: "Spreaders", href: "/lawn-garden/spreaders" },
      { label: "Stump Grinders", href: "/lawn-garden/stump-grinders" },
      { label: "Trash Cans & Bags", href: "/lawn-garden/trash" },
      { label: "Watering Cans & Nozzles", href: "/lawn-garden/watering" },
    ],
  },

  "material-handling": {
    viewAllHref: "/material-handling",
    groups: [
      {
        title: "CARTS",
        href: "/material-handling/carts",
        imageSrc: "/images/home/nav-material-handling-carts.jpg",
        links: [
          { label: "Drum Carts", href: "/material-handling/carts/drum" },
          { label: "Drywall Carts", href: "/material-handling/carts/drywall" },
          { label: "Hand Trucks", href: "/material-handling/carts/hand-trucks" },
          { label: "Platform Trucks", href: "/material-handling/carts/platform" },
          { label: "Utility Carts", href: "/material-handling/carts/utility" },
        ],
      },
      {
        title: "LADDERS",
        href: "/material-handling/ladders",
        imageSrc: "/images/home/nav-material-handling-ladders.jpg",
        links: [
          { label: "Attic Ladders", href: "/material-handling/ladders/attic" },
          { label: "Extension Ladders", href: "/material-handling/ladders/extension" },
          { label: "Fire Escape Ladders", href: "/material-handling/ladders/fire-escape" },
          { label: "Step Ladders", href: "/material-handling/ladders/step" },
          { label: "Step Stools", href: "/material-handling/ladders/step-stools" },
        ],
      },
      {
        title: "LIFTING",
        href: "/material-handling/lifting",
        imageSrc: "/images/home/nav-material-handling-lifting.jpg",
        links: [
          { label: "Cylinders", href: "/material-handling/lifting/cylinders" },
          { label: "Engine Stands", href: "/material-handling/lifting/engine-stands" },
          { label: "Lifting Straps", href: "/material-handling/lifting/straps" },
          { label: "Pallet Jacks", href: "/material-handling/lifting/pallet-jacks" },
          { label: "Suction Cups", href: "/material-handling/lifting/suction-cups" },
        ],
      },
      {
        title: "REELS",
        href: "/material-handling/reels",
        imageSrc: "/images/home/nav-material-handling-reels.jpg",
        links: [
          { label: "Air Hose Reels", href: "/material-handling/reels/air-hose" },
          { label: "Hydraulic Hose Reels", href: "/material-handling/reels/hydraulic" },
          {
            label: "Pressure Washer Reels",
            href: "/material-handling/reels/pressure-washer",
          },
          {
            label: "Static Discharge Cable Reels",
            href: "/material-handling/reels/static-discharge",
          },
          { label: "Welding Reels", href: "/material-handling/reels/welding" },
        ],
      },
      {
        title: "RIGGING",
        href: "/material-handling/rigging",
        imageSrc: "/images/home/nav-material-handling-rigging.jpg",
        links: [
          { label: "Beam Clamps", href: "/material-handling/rigging/beam-clamps" },
          { label: "Cable Pullers", href: "/material-handling/rigging/cable-pullers" },
          { label: "General Rigging", href: "/material-handling/rigging/general" },
          { label: "Trolleys", href: "/material-handling/rigging/trolleys" },
        ],
      },
      {
        title: "SCAFFOLDING",
        href: "/material-handling/scaffolding",
        imageSrc: "/images/home/nav-material-handling-scaffolding.jpg",
        links: [
          { label: "Cross Braces", href: "/material-handling/scaffolding/cross-braces" },
          {
            label: "Pump Jack Components",
            href: "/material-handling/scaffolding/pump-jack",
          },
          {
            label: "Scaffolding Accessories",
            href: "/material-handling/scaffolding/accessories",
          },
          { label: "Scaffolding Kits", href: "/material-handling/scaffolding/kits" },
          { label: "Scaffolding Planks", href: "/material-handling/scaffolding/planks" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Cabinet Lifts", href: "/material-handling/cabinet-lifts" },
      { label: "Chains & Ropes", href: "/material-handling/chains-ropes" },
      { label: "Hand Carts", href: "/material-handling/hand-carts" },
      { label: "Ladder Accessories", href: "/material-handling/ladder-accessories" },
      { label: "Ladders & Scaffolding", href: "/material-handling/ladders-scaffolding" },
      { label: "Lever & Chain Hoists", href: "/material-handling/hoists" },
      { label: "Lifting Slings", href: "/material-handling/slings" },
      { label: "Material Lifts", href: "/material-handling/material-lifts" },
      {
        label: "Multi-Position Ladders",
        href: "/material-handling/multi-position-ladders",
      },
      { label: "Parking Lifts", href: "/material-handling/parking-lifts" },
      { label: "Pipe Stands", href: "/material-handling/pipe-stands" },
      { label: "Roller Stands", href: "/material-handling/roller-stands" },
      { label: "Rolling Ladders", href: "/material-handling/rolling-ladders" },
      { label: "Vehicle Lifts", href: "/material-handling/vehicle-lifts" },
    ],
  },

  "ppe-safety": {
    viewAllHref: "/ppe-safety",
    groups: [
      {
        title: "HEAD & FACE PROTECTION",
        href: "/ppe-safety/head-face",
        imageSrc: "/images/home/tc-ppe-safety.avif",
        links: [
          { label: "Hard Hats", href: "/ppe-safety/hard-hats" },
          { label: "Safety Helmets", href: "/ppe-safety/safety-helmets" },
          { label: "Face Shields", href: "/ppe-safety/face-shields" },
          { label: "Welding Helmets", href: "/ppe-safety/welding-helmets" },
          { label: "Sun Shades & Liners", href: "/ppe-safety/liners" },
        ],
      },
      {
        title: "HIGH-VISIBILITY APPAREL",
        href: "/ppe-safety/hi-vis",
        imageSrc: "/images/home/nav-safety-traffic-safety.jpg",
        links: [
          { label: "Safety Vests", href: "/ppe-safety/vests" },
          { label: "Hi-Vis Shirts", href: "/ppe-safety/shirts" },
          { label: "Hi-Vis Jackets", href: "/ppe-safety/jackets" },
          { label: "Rain Gear", href: "/ppe-safety/rain-gear" },
          { label: "FR Clothing", href: "/ppe-safety/fr-clothing" },
        ],
      },
      {
        title: "EYE & HEARING PROTECTION",
        href: "/ppe-safety/eye-hearing",
        imageSrc: "/images/home/nav-safety-personal-protective-equipment.jpg",
        links: [
          { label: "Safety Glasses", href: "/ppe-safety/safety-glasses" },
          { label: "Safety Goggles", href: "/ppe-safety/goggles" },
          { label: "Ear Plugs", href: "/ppe-safety/ear-plugs" },
          { label: "Ear Muffs", href: "/ppe-safety/ear-muffs" },
          { label: "Bluetooth Hearing Protection", href: "/ppe-safety/bluetooth-ear" },
        ],
      },
      {
        title: "HAND & GLOVE PROTECTION",
        href: "/ppe-safety/gloves",
        imageSrc: "/images/home/nav-safety-safety-equipment.jpg",
        links: [
          { label: "Cut-Resistant Gloves", href: "/ppe-safety/gloves/cut-resistant" },
          { label: "Leather Work Gloves", href: "/ppe-safety/gloves/leather" },
          { label: "Impact Gloves", href: "/ppe-safety/gloves/impact" },
          { label: "Disposable Gloves", href: "/ppe-safety/gloves/disposable" },
          { label: "Cold Weather Gloves", href: "/ppe-safety/gloves/insulated" },
        ],
      },
      {
        title: "FALL PROTECTION",
        href: "/ppe-safety/fall-protection",
        imageSrc: "/images/home/nav-safety-fall-protection-equipment.jpg",
        links: [
          { label: "Safety Harnesses", href: "/ppe-safety/fall/harnesses" },
          { label: "Lanyards & Lifelines", href: "/ppe-safety/fall/lanyards" },
          { label: "Anchor Points", href: "/ppe-safety/fall/anchors" },
          { label: "Tool Tethers", href: "/ppe-safety/fall/tethers" },
          { label: "Fall Protection Kits", href: "/ppe-safety/fall/kits" },
        ],
      },
      {
        title: "RESPIRATORY & FIRST AID",
        href: "/ppe-safety/respiratory",
        imageSrc: "/images/home/nav-ppe-safety-equipment-icon.jpg",
        links: [
          { label: "Disposable Respirators", href: "/ppe-safety/respiratory/n95" },
          { label: "Half-Mask Respirators", href: "/ppe-safety/respiratory/half-mask" },
          { label: "Filters & Cartridges", href: "/ppe-safety/respiratory/filters" },
          { label: "First Aid Kits", href: "/ppe-safety/first-aid/kits" },
          { label: "Eye Wash Stations", href: "/ppe-safety/first-aid/eye-wash" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Aprons & Sleeves", href: "/ppe-safety/aprons" },
      { label: "Back Support Belts", href: "/ppe-safety/back-support" },
      { label: "Barricades & Cones", href: "/ppe-safety/barricades" },
      { label: "Cooling Gear", href: "/ppe-safety/cooling-gear" },
      { label: "Fire Extinguishers", href: "/ppe-safety/fire-extinguishers" },
      { label: "Gas Detectors", href: "/ppe-safety/gas-detectors" },
      { label: "Knee Pads", href: "/ppe-safety/knee-pads" },
      { label: "Lockout / Tagout", href: "/ppe-safety/lockout-tagout" },
      { label: "Safety Boots", href: "/ppe-safety/safety-boots" },
      { label: "Safety Signs", href: "/ppe-safety/safety-signs" },
      { label: "Spill Kits", href: "/ppe-safety/spill-kits" },
      { label: "Traffic Safety", href: "/ppe-safety/traffic-safety" },
    ],
  },

  equipment: {
    viewAllHref: "/equipment",
    groups: [
      {
        title: "GENERATORS & POWER",
        href: "/equipment/generators",
        imageSrc: "/images/home/tc-generators.avif",
        links: [
          { label: "Inverter Generators", href: "/equipment/generators/inverter" },
          { label: "Portable Generators", href: "/equipment/generators/portable" },
          { label: "Standby Generators", href: "/equipment/generators/standby" },
          { label: "Power Stations", href: "/equipment/generators/power-stations" },
          { label: "Transfer Switches", href: "/equipment/generators/transfer-switches" },
        ],
      },
      {
        title: "AERIAL LIFTS",
        href: "/equipment/aerial-lifts",
        imageSrc: "/images/home/nav-equipment-aerial-lifts.jpg",
        links: [
          { label: "Scissor Lifts", href: "/equipment/aerial-lifts/scissor" },
          { label: "Boom Lifts", href: "/equipment/aerial-lifts/boom" },
          { label: "Vertical Mast Lifts", href: "/equipment/aerial-lifts/vertical-mast" },
          { label: "Telehandlers", href: "/equipment/aerial-lifts/telehandlers" },
          { label: "Lift Parts", href: "/equipment/aerial-lifts/parts" },
        ],
      },
      {
        title: "CONCRETE & MASONRY",
        href: "/equipment/concrete",
        imageSrc: "/images/home/nav-equipment-heavy-equipment.jpg",
        links: [
          { label: "Plate Compactors", href: "/equipment/concrete/compactors" },
          { label: "Power Trowels", href: "/equipment/concrete/trowels" },
          { label: "Concrete Saws", href: "/equipment/concrete/saws" },
          { label: "Concrete Vibrators", href: "/equipment/concrete/vibrators" },
          { label: "Rebar Cutters & Benders", href: "/equipment/concrete/rebar" },
        ],
      },
      {
        title: "WELDING EQUIPMENT",
        href: "/equipment/welding",
        imageSrc: "/images/home/nav-tools-power-tools.jpg",
        links: [
          { label: "MIG Welders", href: "/equipment/welding/mig" },
          { label: "TIG Welders", href: "/equipment/welding/tig" },
          { label: "Stick Welders", href: "/equipment/welding/stick" },
          { label: "Plasma Cutters", href: "/equipment/welding/plasma" },
          { label: "Welding Carts & Wire", href: "/equipment/welding/accessories" },
        ],
      },
      {
        title: "PUMPS & PRESSURE WASHERS",
        href: "/equipment/pumps",
        imageSrc: "/images/home/trend-pressure-washers.avif",
        links: [
          { label: "Trash Pumps", href: "/equipment/pumps/trash" },
          { label: "Submersible Pumps", href: "/equipment/pumps/submersible" },
          { label: "Gas Pressure Washers", href: "/equipment/pumps/gas-washers" },
          {
            label: "Electric Pressure Washers",
            href: "/equipment/pumps/electric-washers",
          },
          { label: "Surface Cleaners", href: "/equipment/pumps/surface-cleaners" },
        ],
      },
      {
        title: "HEATING & COOLING",
        href: "/equipment/hvac",
        imageSrc: "/images/home/fc-heaters.avif",
        links: [
          { label: "Jobsite Heaters", href: "/equipment/hvac/heaters" },
          { label: "Shop Fans", href: "/equipment/hvac/fans" },
          { label: "Dehumidifiers", href: "/equipment/hvac/dehumidifiers" },
          { label: "Air Scrubbers", href: "/equipment/hvac/air-scrubbers" },
          { label: "Misting Fans", href: "/equipment/hvac/misting-fans" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Air Compressors", href: "/equipment/air-compressors" },
      { label: "Augers", href: "/equipment/augers" },
      { label: "Compaction Equipment", href: "/equipment/compaction" },
      { label: "Dust Extractors", href: "/equipment/dust-extractors" },
      { label: "Floor Care Equipment", href: "/equipment/floor-care" },
      { label: "Fuel Tanks & Transfer", href: "/equipment/fuel-transfer" },
      { label: "Jobsite Trailers", href: "/equipment/trailers" },
      { label: "Light Towers", href: "/equipment/light-towers" },
      { label: "Paint Sprayers", href: "/equipment/paint-sprayers" },
      { label: "Pipe Threaders", href: "/equipment/pipe-threaders" },
      { label: "Sandblasters", href: "/equipment/sandblasters" },
      { label: "Trenchers", href: "/equipment/trenchers" },
    ],
  },

  automotive: {
    viewAllHref: "/automotive",
    groups: [
      {
        title: "DIAGNOSTICS & TESTING",
        href: "/automotive/diagnostics",
        imageSrc: "/images/home/nav-automotive-icon.jpg",
        links: [
          { label: "OBD2 Scanners", href: "/automotive/diagnostics/obd2" },
          { label: "Battery Testers", href: "/automotive/diagnostics/battery" },
          { label: "Multimeters", href: "/automotive/diagnostics/multimeters" },
          { label: "Compression Testers", href: "/automotive/diagnostics/compression" },
          { label: "Inspection Cameras", href: "/automotive/diagnostics/cameras" },
        ],
      },
      {
        title: "JACKS & SHOP LIFTS",
        href: "/automotive/jacks-lifts",
        imageSrc: "/images/home/nav-automotive-shop-equipment.jpg",
        links: [
          { label: "Floor Jacks", href: "/automotive/jacks/floor-jacks" },
          { label: "Jack Stands", href: "/automotive/jacks/jack-stands" },
          { label: "Bottle Jacks", href: "/automotive/jacks/bottle-jacks" },
          { label: "Two-Post Lifts", href: "/automotive/lifts/two-post" },
          { label: "Motorcycle Lifts", href: "/automotive/lifts/motorcycle" },
        ],
      },
      {
        title: "IMPACT & TORQUE TOOLS",
        href: "/automotive/impact-torque",
        imageSrc: "/images/home/milwaukee-impact.jpg",
        links: [
          { label: "Cordless Impact Wrenches", href: "/automotive/impact/cordless" },
          { label: "Air Impact Wrenches", href: "/automotive/impact/air" },
          { label: "Torque Wrenches", href: "/automotive/torque-wrenches" },
          { label: "Impact Sockets", href: "/automotive/impact-sockets" },
          { label: "Ratchets", href: "/automotive/ratchets" },
        ],
      },
      {
        title: "BATTERY & CHARGING",
        href: "/automotive/battery",
        imageSrc: "/images/home/tc-jump-starters.avif",
        links: [
          { label: "Jump Starters", href: "/automotive/battery/jump-starters" },
          { label: "Battery Chargers", href: "/automotive/battery/chargers" },
          { label: "Trickle Maintainers", href: "/automotive/battery/maintainers" },
          { label: "Booster Cables", href: "/automotive/battery/cables" },
          { label: "Power Inverters", href: "/automotive/battery/inverters" },
        ],
      },
      {
        title: "LUBRICATION & FLUIDS",
        href: "/automotive/lubrication",
        imageSrc: "/images/home/nav-automotive-fuel-transfer.jpg",
        links: [
          { label: "Grease Guns", href: "/automotive/lubrication/grease-guns" },
          { label: "Oil Drain Pans", href: "/automotive/lubrication/drain-pans" },
          { label: "Fluid Extractors", href: "/automotive/lubrication/extractors" },
          { label: "Funnel Sets", href: "/automotive/lubrication/funnels" },
          { label: "Shop Lubricants", href: "/automotive/lubrication/lubricants" },
        ],
      },
      {
        title: "GARAGE & CREEPERS",
        href: "/automotive/garage",
        imageSrc: "/images/home/nav-automotive-shop-equipment.jpg",
        links: [
          { label: "Mechanic Creepers", href: "/automotive/garage/creepers" },
          { label: "Rolling Shop Seats", href: "/automotive/garage/seats" },
          { label: "Fender Covers", href: "/automotive/garage/fender-covers" },
          { label: "Magnetic Parts Trays", href: "/automotive/garage/parts-trays" },
          { label: "Wheel Dollies", href: "/automotive/garage/wheel-dollies" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Auto Body Tools", href: "/automotive/auto-body" },
      { label: "Brake Service Tools", href: "/automotive/brake-tools" },
      { label: "Engine Hoists", href: "/automotive/engine-hoists" },
      { label: "Exhaust & Muffler Tools", href: "/automotive/exhaust" },
      { label: "Hose Pinchers", href: "/automotive/hose-pinchers" },
      { label: "Pullers & Bearing Splitters", href: "/automotive/pullers" },
      { label: "Shop Presses", href: "/automotive/shop-presses" },
      { label: "Spark Plug Tools", href: "/automotive/spark-plugs" },
      { label: "Tire Changers & Balancers", href: "/automotive/tire-service" },
      { label: "Tie Downs & Cargo Straps", href: "/automotive/tie-downs" },
      { label: "Trailer Accessories", href: "/automotive/trailer" },
      { label: "Transmission Jacks", href: "/automotive/transmission-jacks" },
    ],
  },

  hardware: {
    viewAllHref: "/hardware",
    groups: [
      {
        title: "FASTENERS & ANCHORS",
        href: "/hardware/fasteners",
        imageSrc: "/images/home/nav-hardware-anchors.avif",
        links: [
          { label: "Wood & Deck Screws", href: "/hardware/fasteners/wood-screws" },
          { label: "Concrete Anchors", href: "/hardware/fasteners/anchors" },
          { label: "Bolts & Nuts", href: "/hardware/fasteners/bolts" },
          { label: "Nailer Nails & Staples", href: "/hardware/fasteners/nails" },
          { label: "Assortment Kits", href: "/hardware/fasteners/kits" },
        ],
      },
      {
        title: "ELECTRICAL & CORDING",
        href: "/hardware/electrical",
        imageSrc: "/images/home/fc-extension-cords.avif",
        links: [
          { label: "Extension Cords", href: "/hardware/electrical/cords" },
          { label: "GFCI Adapters", href: "/hardware/electrical/gfci" },
          { label: "Plugs & Connectors", href: "/hardware/electrical/plugs" },
          { label: "Power Strips", href: "/hardware/electrical/power-strips" },
          { label: "Wire & Conduit", href: "/hardware/electrical/wire" },
        ],
      },
      {
        title: "ADHESIVES & LUBRICANTS",
        href: "/hardware/adhesives",
        imageSrc: "/images/home/nav-hardware-adhesives.avif",
        links: [
          { label: "Penetrating Oils & Sprays", href: "/hardware/adhesives/sprays" },
          { label: "Construction Adhesives", href: "/hardware/adhesives/construction" },
          { label: "Caulks & Sealants", href: "/hardware/adhesives/sealants" },
          { label: "Epoxies & Glues", href: "/hardware/adhesives/epoxies" },
          { label: "Tapes & Threadlockers", href: "/hardware/adhesives/tapes" },
        ],
      },
      {
        title: "DOOR & CABINET HARDWARE",
        href: "/hardware/door-cabinet",
        imageSrc: "/images/home/fc-door-hardware.avif",
        links: [
          { label: "Padlocks & Hasps", href: "/hardware/door/padlocks" },
          { label: "Door Hinges", href: "/hardware/door/hinges" },
          { label: "Deadbolts & Handles", href: "/hardware/door/locks" },
          { label: "Drawer Slides", href: "/hardware/cabinet/slides" },
          { label: "Hooks & Brackets", href: "/hardware/brackets" },
        ],
      },
      {
        title: "PLUMBING & FITTINGS",
        href: "/hardware/plumbing",
        imageSrc: "/images/home/fc-bathroom.avif",
        links: [
          { label: "Brass Fittings", href: "/hardware/plumbing/brass" },
          { label: "PEX Tubing & Rings", href: "/hardware/plumbing/pex" },
          { label: "Valves & Shutoffs", href: "/hardware/plumbing/valves" },
          { label: "Thread Seal Tapes", href: "/hardware/plumbing/seal-tapes" },
          { label: "Drain Snakes", href: "/hardware/plumbing/drain-snakes" },
        ],
      },
      {
        title: "CHAINS, ROPE & CASTERS",
        href: "/hardware/chains-casters",
        imageSrc: "/images/home/nav-material-handling-rigging.jpg",
        links: [
          { label: "Swivel Casters", href: "/hardware/casters/swivel" },
          { label: "Steel Chains", href: "/hardware/chains/steel" },
          { label: "Bungee Cords & Tarps", href: "/hardware/bungees-tarps" },
          { label: "Poly & Nylon Rope", href: "/hardware/rope" },
          { label: "Turnbuckles & Shackles", href: "/hardware/shackles" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Abrasives & Sandpaper", href: "/hardware/abrasives" },
      { label: "Cable Ties", href: "/hardware/cable-ties" },
      { label: "Corner Braces", href: "/hardware/corner-braces" },
      { label: "Drywall Anchors", href: "/hardware/drywall-anchors" },
      { label: "Garage Door Hardware", href: "/hardware/garage-door" },
      { label: "Gate Latches", href: "/hardware/gate-latches" },
      { label: "Keychains & Tags", href: "/hardware/keychains" },
      { label: "Picture Hangers", href: "/hardware/picture-hangers" },
      { label: "Rivets", href: "/hardware/rivets" },
      { label: "Threaded Rod", href: "/hardware/threaded-rod" },
      { label: "Washers & Shims", href: "/hardware/washers" },
      { label: "Weatherstripping", href: "/hardware/weatherstripping" },
    ],
  },

  services: {
    viewAllHref: "/#services",
    groups: [
      {
        title: "TOOL REPAIR & OVERHAUL",
        href: "/#services",
        imageSrc: "/images/home/nav-tools-power-tools.jpg",
        links: [
          { label: "Cordless & Corded Drills", href: "/#services" },
          { label: "Grinders, Saws & Sanders", href: "/#services" },
          { label: "Armature & Stator Rewinding", href: "/#services" },
          { label: "Battery Pack Diagnostics", href: "/#services" },
          { label: "Pneumatic Nailer Rebuild", href: "/#services" },
        ],
      },
      {
        title: "CALIBRATION & TESTING",
        href: "/#services",
        imageSrc: "/images/home/nav-tools-measuring-marking-tools.jpg",
        links: [
          { label: "Torque Wrench Calibration", href: "/#services" },
          { label: "Laser Level Alignment", href: "/#services" },
          { label: "Multimeter Calibration", href: "/#services" },
          { label: "NABL Traceable Certificates", href: "/#services" },
          { label: "Electrical Safety Testing", href: "/#services" },
        ],
      },
      {
        title: "SHARPENING & RE-TIPPING",
        href: "/#services",
        imageSrc: "/images/home/nav-tools-tool-accessories.jpg",
        links: [
          { label: "Carbide Saw Blade Sharpening", href: "/#services" },
          { label: "Planer & Jointer Knives", href: "/#services" },
          { label: "Router Bit Honing", href: "/#services" },
          { label: "Diamond Core Re-Tipping", href: "/#services" },
          { label: "Blade Balancing", href: "/#services" },
        ],
      },
      {
        title: "TOOL & EQUIPMENT RENTALS",
        href: "/#services",
        imageSrc: "/images/home/nav-equipment-aerial-lifts.jpg",
        links: [
          { label: "Rotary Hammers & Breakers", href: "/#services" },
          { label: "Generators & Air Compressors", href: "/#services" },
          { label: "Scissor Lifts & Scaffolding", href: "/#services" },
          { label: "Concrete & Compaction Gear", href: "/#services" },
          { label: "Monthly Fleet Hire", href: "/#services" },
        ],
      },
      {
        title: "PREVENTIVE MAINTENANCE (AMC)",
        href: "/#services",
        imageSrc: "/images/home/nav-equipment-heavy-equipment.jpg",
        links: [
          { label: "Factory & Workshop AMC", href: "/#services" },
          { label: "On-Site Jobsite Servicing", href: "/#services" },
          { label: "Fleet Asset Tagging", href: "/#services" },
          { label: "Priority Loaner Pool", href: "/#services" },
          { label: "Quarterly Audits", href: "/#services" },
        ],
      },
      {
        title: "AUTHORIZED WARRANTY & PARTS",
        href: "/#services",
        imageSrc: "/images/home/nav-tools-air-tools-compressors.jpg",
        links: [
          { label: "OEM Warranty Claims", href: "/#services" },
          { label: "Genuine Carbon Brushes & Gears", href: "/#services" },
          { label: "PPE & Harness Inspection", href: "/#services" },
          { label: "Hoist & Rigging Load Tests", href: "/#services" },
          { label: "Doorstep Pickup & Drop", href: "/#services" },
        ],
      },
    ],
    sidebarLinks: [
      { label: "Book Doorstep Pickup", href: "/#services" },
      { label: "Track Repair Ticket", href: "/track-order" },
      { label: "Milwaukee Authorized Service", href: "/#services" },
      { label: "DEWALT Authorized Service", href: "/#services" },
      { label: "Makita Authorized Service", href: "/#services" },
      { label: "Bosch Authorized Service", href: "/#services" },
      { label: "Request Fleet AMC Quote", href: "#amc-fleet-care" },
      { label: "Workshop Locations", href: "/store-locations" },
    ],
  },
};
