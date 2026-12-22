export interface FeaturedSubcategoryItem {
  label: string;
  href: string;
  imageSrc: string;
}

export interface FeaturedCategoryGroup {
  id: string;
  title: string;
  href: string;
  subcategories: FeaturedSubcategoryItem[];
}

export const FEATURED_CATEGORIES: FeaturedCategoryGroup[] = [
  {
    id: "outdoor-living",
    title: "OUTDOOR LIVING",
    href: "/outdoor-living",
    subcategories: [
      { label: "Coolers & Drinkware", href: "/outdoor-living/coolers", imageSrc: "/images/home/fc-coolers-drinkware.avif" },
      { label: "Outdoor Cooking", href: "/outdoor-living/cooking", imageSrc: "/images/home/fc-outdoor-cooking.avif" },
      { label: "Sporting Goods", href: "/outdoor-living/sporting", imageSrc: "/images/home/fc-sporting-goods.avif" },
      { label: "Outdoor Repellents", href: "/outdoor-living/repellents", imageSrc: "/images/home/fc-outdoor-repellents.avif" },
      { label: "Outdoor Shelters", href: "/outdoor-living/shelters", imageSrc: "/images/home/fc-outdoor-shelters.avif" },
    ],
  },
  {
    id: "home-improvement",
    title: "HOME IMPROVEMENT",
    href: "/home-improvement",
    subcategories: [
      { label: "Lighting & Electrical", href: "/home-improvement/lighting", imageSrc: "/images/home/fc-lighting-electrical.avif" },
      { label: "Bathroom", href: "/home-improvement/bathroom", imageSrc: "/images/home/fc-bathroom.avif" },
      { label: "Door Hardware", href: "/home-improvement/door-hardware", imageSrc: "/images/home/fc-door-hardware.avif" },
      { label: "Kitchen", href: "/home-improvement/kitchen", imageSrc: "/images/home/fc-kitchen.avif" },
      { label: "Ceiling Fans", href: "/home-improvement/ceiling-fans", imageSrc: "/images/home/fc-ceiling-fans.avif" },
    ],
  },
  {
    id: "equipment",
    title: "EQUIPMENT",
    href: "/equipment",
    subcategories: [
      { label: "Parts & Attachments", href: "/equipment/parts", imageSrc: "/images/home/fc-equipment-parts-attachments.avif" },
      { label: "Aerial Lifts", href: "/equipment/aerial-lifts", imageSrc: "/images/home/fc-aerial-lifts.avif" },
      { label: "Skid Steer Loaders", href: "/equipment/skid-steer", imageSrc: "/images/home/fc-skid-steer-loaders.avif" },
      { label: "Snow Removal Equipment", href: "/equipment/snow-removal", imageSrc: "/images/home/fc-snow-removal-equipment.avif" },
      { label: "Compact Equipment", href: "/equipment/compact", imageSrc: "/images/home/fc-compact-equipment.avif" },
    ],
  },
  {
    id: "cleaning-supplies",
    title: "CLEANING SUPPLIES",
    href: "/cleaning-supplies",
    subcategories: [
      { label: "Vacuums", href: "/cleaning-supplies/vacuums", imageSrc: "/images/home/fc-vacuums.avif" },
      { label: "Cleaning Tools", href: "/cleaning-supplies/tools", imageSrc: "/images/home/fc-cleaning-accessories.avif" },
      { label: "Trash & Recycling", href: "/cleaning-supplies/trash", imageSrc: "/images/home/fc-trash-recycling.avif" },
      { label: "Floor Cleaning", href: "/cleaning-supplies/floor", imageSrc: "/images/home/fc-floor-cleaning.avif" },
      { label: "Accessories", href: "/cleaning-supplies/accessories", imageSrc: "/images/home/fc-cleaning-accessories.avif" },
    ],
  },
  {
    id: "outdoor-power-equipment",
    title: "OUTDOOR POWER EQUIPMENT",
    href: "/lawn-garden",
    subcategories: [
      { label: "Chainsaws", href: "/lawn-garden/chainsaws", imageSrc: "/images/home/fc-chainsaws.avif" },
      {
        label: "Lawn Mowers",
        href: "/lawn-garden/mowers",
        imageSrc: "/images/categories/lawn-mowers.png",
      },
      { label: "Trimmers & Edgers", href: "/lawn-garden/trimmers", imageSrc: "/images/home/fc-trimmers-edgers.avif" },
      { label: "Generators", href: "/equipment/generators", imageSrc: "/images/home/fc-generators.avif" },
      { label: "Leaf Blowers & Vacs", href: "/lawn-garden/blowers", imageSrc: "/images/home/fc-leaf-blowers-vacs.avif" },
    ],
  },
  {
    id: "apparel-workwear",
    title: "APPAREL & WORKWEAR",
    href: "/apparel-workwear",
    subcategories: [
      { label: "Apparel Accessories", href: "/apparel-workwear/accessories", imageSrc: "/images/home/fc-apparel-accessories.avif" },
      { label: "Heated Gear", href: "/apparel-workwear/heated-gear", imageSrc: "/images/home/fc-outerwear.avif" },
      { label: "Workwear", href: "/apparel-workwear/workwear", imageSrc: "/images/home/fc-workwear.avif" },
      { label: "Bottoms", href: "/apparel-workwear/bottoms", imageSrc: "/images/home/fc-bottoms.avif" },
      { label: "Outerwear", href: "/apparel-workwear/outerwear", imageSrc: "/images/home/fc-outerwear.avif" },
    ],
  },
  {
    id: "heating-cooling",
    title: "HEATING, COOLING & AIR QUALITY",
    href: "/heating-cooling",
    subcategories: [
      { label: "Dust Management", href: "/heating-cooling/dust", imageSrc: "/images/home/fc-dust-management.avif" },
      { label: "Heaters", href: "/heating-cooling/heaters", imageSrc: "/images/home/fc-heaters.avif" },
      { label: "Fans", href: "/heating-cooling/fans", imageSrc: "/images/home/fc-fans.avif" },
      { label: "Accessories", href: "/heating-cooling/accessories", imageSrc: "/images/home/fc-heating-cooling-accessories.avif" },
      { label: "Misters", href: "/heating-cooling/misters", imageSrc: "/images/home/fc-misters.avif" },
    ],
  },
  {
    id: "hardware",
    title: "HARDWARE",
    href: "/hardware",
    subcategories: [
      { label: "Nails", href: "/hardware/fasteners/nails", imageSrc: "/images/home/fc-nails.avif" },
      { label: "Paint Supplies", href: "/hardware/paint", imageSrc: "/images/home/fc-paint-supplies.avif" },
      { label: "Screws", href: "/hardware/fasteners/wood-screws", imageSrc: "/images/home/fc-screws.avif" },
      { label: "Anchors", href: "/hardware/fasteners/anchors", imageSrc: "/images/home/fc-anchors.avif" },
      { label: "Extension Cords", href: "/hardware/electrical/cords", imageSrc: "/images/home/fc-extension-cords.avif" },
    ],
  },
  {
    id: "material-handling",
    title: "MATERIAL & HANDLING",
    href: "/material-handling",
    subcategories: [
      {
        label: "Lifting",
        href: "/material-handling/lifting",
        imageSrc: "/images/deals/jet-puller.png",
      },
      { label: "Ladders & Scaffolding", href: "/material-handling/ladders", imageSrc: "/images/home/fc-ladders-scaffolding.avif" },
      { label: "Reels", href: "/material-handling/reels", imageSrc: "/images/home/fc-reels.avif" },
      { label: "Carts", href: "/material-handling/carts", imageSrc: "/images/home/fc-carts.avif" },
      { label: "Straps & Cargo Netting", href: "/material-handling/straps", imageSrc: "/images/home/fc-straps-cargo-netting.avif" },
    ],
  },
  {
    id: "automotive",
    title: "AUTOMOTIVE",
    href: "/automotive",
    subcategories: [
      { label: "Trailers & Towing", href: "/automotive/trailer", imageSrc: "/images/home/fc-trailers-towing.avif" },
      { label: "Shop Equipment", href: "/automotive/garage", imageSrc: "/images/home/fc-shop-equipment.avif" },
      {
        label: "Winches & Hoists",
        href: "/automotive/winches",
        imageSrc: "/images/deals/jet-puller.png",
      },
      { label: "Power Transfer", href: "/automotive/power-transfer", imageSrc: "/images/home/fc-power-transfer.avif" },
      { label: "Automotive Tires", href: "/automotive/tires", imageSrc: "/images/home/fc-automotive-tires.avif" },
    ],
  },
];
