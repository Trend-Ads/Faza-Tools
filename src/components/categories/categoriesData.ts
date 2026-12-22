export interface TopCategoryCard {
  id: string;
  title: string;
  href: string;
  imageSrc?: string;
  imageAlt: string;
}

export const TOP_CATEGORIES: TopCategoryCard[] = [
  {
    id: "power-tools",
    title: "POWER TOOLS",
    href: "/tools/power-tools",
    imageSrc: "/images/categories/power-tools.png",
    imageAlt: "Red cordless compact impact wrench",
  },
  {
    id: "hand-tools",
    title: "HAND TOOLS",
    href: "/tools/hand-tools",
    imageSrc: "/images/categories/hand-tools.png",
    imageAlt: "Insulated needle-nose pliers and wire cutters",
  },
  {
    id: "tool-accessories",
    title: "TOOL ACCESSORIES",
    href: "/tools/accessories",
    imageSrc: "/images/categories/tool-accessories.png",
    imageAlt: "Carbide-tipped circular saw blade",
  },
  {
    id: "combo-kits",
    title: "COMBO KITS",
    href: "/tools/power-tools",
    imageSrc: "/images/categories/combo-kits.png",
    imageAlt: "Cordless power tool combo kit",
  },
  {
    id: "tool-storage",
    title: "TOOL STORAGE",
    href: "/storage-workspace/tool-storage",
    imageSrc: "/images/categories/tool-storage.png",
    imageAlt: "Modular rolling stackable tool storage system",
  },
  {
    id: "saws",
    title: "SAWS",
    href: "/tools/power-tools/saws",
    imageSrc: "/images/categories/saws.png",
    imageAlt: "Sliding compound miter saw",
  },
  {
    id: "lawn-mowers",
    title: "LAWN MOWERS",
    href: "/lawn-garden/mowers",
    imageSrc: "/images/categories/lawn-mowers.png",
    imageAlt: "Cordless electric push lawn mower",
  },
  {
    id: "ppe-safety",
    title: "PPE & SAFETY",
    href: "/ppe-safety",
    imageAlt: "Full-brim construction safety hard hat",
  },
  {
    id: "machine-tools",
    title: "MACHINE TOOLS",
    href: "/tools/machine-tools",
    imageAlt: "Industrial benchtop drill press",
  },
  {
    id: "grills",
    title: "GRILLS",
    href: "/outdoor-living",
    imageAlt: "Black kettle charcoal grill",
  },
  {
    id: "measuring-tools",
    title: "MEASURING TOOLS",
    href: "/tools/measuring",
    imageAlt: "Digital laser distance measurer",
  },
  {
    id: "ladders",
    title: "LADDERS",
    href: "/material-handling/ladders",
    imageAlt: "Fiberglass step ladder",
  },
  {
    id: "generators",
    title: "GENERATORS",
    href: "/equipment/generators",
    imageAlt: "Portable open-frame inverter generator",
  },
  {
    id: "electrical-tools",
    title: "ELECTRICAL TOOLS",
    href: "/tools/electrical-tools",
    imageAlt: "Digital multimeter electrical tester",
  },
  {
    id: "jump-starters",
    title: "JUMP STARTERS",
    href: "/automotive/battery/jump-starters",
    imageAlt: "Portable lithium battery jump starter pack",
  },
  {
    id: "inflators",
    title: "INFLATORS",
    href: "/tools/air-tools/inflators",
    imageAlt: "Cordless portable tire inflator",
  },
];
