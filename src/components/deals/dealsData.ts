export interface TopDealCardItem {
  id: string;
  brand: "ego" | "dewalt" | "milwaukee" | "metabo-hpt" | "makita" | "jet" | "wiha";
  headline: string;
  subtext: string;
  boldWord?: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  gradientClass: string;
}

export const TOP_DEALS: TopDealCardItem[] = [
  {
    id: "ego-save",
    brand: "ego",
    headline: "SIGN IN AND SAVE",
    subtext: "Get up to ₹25,000 OFF select EGO equipment",
    imageSrc: "/images/deals/ego-mower.png",
    imageAlt: "EGO cordless electric push lawn mower",
    href: "/brands/ego",
    gradientClass:
      "bg-gradient-to-b from-[#74c627] via-[#51891e] to-[#263f12]",
  },
  {
    id: "dewalt-perk",
    brand: "dewalt",
    headline: "CHOOSE YOUR PERK",
    subtext: "with the purchase of select DEWALT bare tools",
    imageSrc: "/images/deals/dewalt-impact.png",
    imageAlt: "DEWALT cordless high-torque impact wrench",
    href: "/brands/dewalt",
    gradientClass:
      "bg-gradient-to-b from-[#fcbd05] via-[#bd8700] to-[#6a4800]",
  },
  {
    id: "milwaukee-battery",
    brand: "milwaukee",
    headline: "GET A FREE BATTERY",
    subtext: "with select Milwaukee bare tool or kit",
    imageSrc: "/images/deals/milwaukee-battery.png",
    imageAlt: "Milwaukee M18 5.0Ah lithium-ion battery pack",
    href: "/brands/milwaukee",
    gradientClass:
      "bg-gradient-to-b from-[#db011c] via-[#9e0013] to-[#4f0009]",
  },
  {
    id: "metabo-power",
    brand: "metabo-hpt",
    headline: "UNLOCK MORE POWER",
    subtext: "Claim a FREE battery with select Metabo HPT nailers",
    boldWord: "FREE",
    imageSrc: "/images/deals/metabo-nailer.png",
    imageAlt: "Metabo HPT cordless framing nailer",
    href: "/brands/metabo-hpt",
    gradientClass:
      "bg-gradient-to-b from-[#06944b] via-[#036131] to-[#013219]",
  },
  {
    id: "makita-power",
    brand: "makita",
    headline: "POWER ON US",
    subtext: "Get a FREE battery with select Makita LXT saws",
    boldWord: "FREE",
    imageSrc: "/images/deals/makita-saw-kit.png",
    imageAlt: "Makita cordless circular saw, tool bag, and battery charger kit",
    href: "/brands/makita",
    gradientClass:
      "bg-gradient-to-b from-[#008d9e] via-[#005f6b] to-[#002d34]",
  },
  {
    id: "jet-puller",
    brand: "jet",
    headline: "SAVE ₹5,000",
    subtext: "on select JET mini pullers",
    imageSrc: "/images/deals/jet-puller.png",
    imageAlt: "JET manual lever chain hoist mini puller",
    href: "/brands/jet",
    gradientClass:
      "bg-gradient-to-b from-[#cf1219] via-[#940a10] to-[#4f0407]",
  },
  {
    id: "wiha-off",
    brand: "wiha",
    headline: "GET 12%-31% OFF",
    subtext: "select Wiha items",
    imageSrc: "/images/deals/wiha-tool-case.png",
    imageAlt: "Wiha insulated screwdriver and pliers hard tool case set",
    href: "/brands/wiha",
    gradientClass:
      "bg-gradient-to-b from-[#a3a6aa] via-[#65686b] to-[#2e3032]",
  },
];
