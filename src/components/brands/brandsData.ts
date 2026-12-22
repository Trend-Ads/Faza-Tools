export type BrandTileId =
  | "milwaukee"
  | "bosch"
  | "honda"
  | "klein-tools"
  | "toro"
  | "yeti"
  | "dewalt"
  | "ego"
  | "metabo-hpt"
  | "flex"
  | "jet"
  | "festool"
  | "makita"
  | "stihl"
  | "fein"
  | "skil"
  | "ridgid"
  | "knaack";

export interface BrandTileItem {
  id: BrandTileId;
  name: string;
  href: string;
  bgClass: string;
}

export const BRAND_TILES: BrandTileItem[] = [
  { id: "milwaukee", name: "Milwaukee", href: "/brands/milwaukee", bgClass: "bg-[#cf0a1d]" },
  { id: "bosch", name: "Bosch", href: "/brands/bosch", bgClass: "bg-[#013e6b]" },
  { id: "honda", name: "Honda", href: "/brands/honda", bgClass: "bg-[#cc0000]" },
  { id: "klein-tools", name: "Klein Tools", href: "/brands/klein-tools", bgClass: "bg-[#fdc500]" },
  { id: "toro", name: "Toro", href: "/brands/toro", bgClass: "bg-[#242424]" },
  { id: "yeti", name: "YETI", href: "/brands/yeti", bgClass: "bg-[#145073]" },
  { id: "dewalt", name: "DEWALT", href: "/brands/dewalt", bgClass: "bg-[#febd17]" },
  { id: "ego", name: "EGO", href: "/brands/ego", bgClass: "bg-[#353535]" },
  { id: "metabo-hpt", name: "Metabo HPT", href: "/brands/metabo-hpt", bgClass: "bg-[#006838]" },
  { id: "flex", name: "FLEX", href: "/brands/flex", bgClass: "bg-[#000000]" },
  { id: "jet", name: "JET", href: "/brands/jet", bgClass: "bg-[#d41720]" },
  { id: "festool", name: "Festool", href: "/brands/festool", bgClass: "bg-[#171f28]" },
  { id: "makita", name: "Makita", href: "/brands/makita", bgClass: "bg-[#007c8e]" },
  { id: "stihl", name: "STIHL", href: "/brands/stihl", bgClass: "bg-[#f2721b]" },
  { id: "fein", name: "FEIN", href: "/brands/fein", bgClass: "bg-[#33414a]" },
  { id: "skil", name: "SKIL", href: "/brands/skil", bgClass: "bg-[#ed1c24]" },
  { id: "ridgid", name: "RIDGID", href: "/brands/ridgid", bgClass: "bg-[#000000]" },
  { id: "knaack", name: "KNAACK", href: "/brands/knaack", bgClass: "bg-[#aa7854]" },
];
