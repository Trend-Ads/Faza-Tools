export interface FooterLinkItem {
  label: string;
  href: string;
}

export const COMPANY_INFO_LINKS: FooterLinkItem[] = [
  { label: "About Faza Tools", href: "/our-company" },
  { label: "Faza Tools History", href: "/history" },
  { label: "Career Opportunities", href: "/careers" },
  { label: "Press Releases", href: "/press" },
  { label: "Store Locations", href: "/store-locations" },
];

export const RESOURCES_LINKS: FooterLinkItem[] = [
  { label: "Affiliate Program", href: "/affiliate" },
  { label: "Buying Guides", href: "/buying-guides" },
  { label: "Site Maps", href: "/sitemap" },
];

export const AFFILIATED_LINKS: FooterLinkItem[] = [
  { label: "Tool Repair & Overhaul", href: "/#services" },
  { label: "Calibration & Testing", href: "/#services" },
  { label: "Blade & Bit Sharpening", href: "/#services" },
  { label: "Equipment Rentals", href: "/#services" },
  { label: "Annual Maintenance (AMC)", href: "/#services" },
];

export const POLICIES_LINKS: FooterLinkItem[] = [
  { label: "Return Policy", href: "/return-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Transparency in Coverage", href: "/transparency" },
  { label: "COVID-19 Response", href: "/safety-response" },
];

export const CUSTOMER_CARE_LINKS: FooterLinkItem[] = [
  { label: "Customer Service", href: "/customer-service" },
  { label: "Log In", href: "/sign-in" },
  { label: "Order Status", href: "/track-order" },
  { label: "Request Quote", href: "/request-quote" },
  { label: "FAQs", href: "/faqs" },
];

export const SOCIAL_LINKS: {
  id: "facebook" | "instagram" | "twitter" | "linkedin" | "youtube" | "tiktok";
  label: string;
  href: string;
}[] = [
  { id: "facebook", label: "Facebook", href: "https://facebook.com" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com" },
  { id: "twitter", label: "Twitter", href: "https://x.com" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  { id: "youtube", label: "YouTube", href: "https://youtube.com" },
  { id: "tiktok", label: "TikTok", href: "https://tiktok.com" },
];
