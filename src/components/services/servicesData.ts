export interface ServiceOffering {
  id: string;
  title: string;
  badge: string;
  startingPrice: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  ctaLabel: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "power-tool-repair",
    title: "POWER TOOL REPAIR & OVERHAUL",
    badge: "24–48 HR TURNAROUND",
    startingPrice: "From ₹499 inspection",
    description:
      "Complete diagnostics, armature & stator rewinding, gearbox rebuilds, switch replacement, and battery pack servicing using 100% genuine OEM spares.",
    highlights: [
      "Drills, Grinders, Saws & Nailers",
      "90-Day Service Warranty",
      "Doorstep Pickup Available",
    ],
    imageSrc: "/images/home/nav-tools-power-tools.jpg",
    ctaLabel: "Book Repair",
  },
  {
    id: "calibration-testing",
    title: "CALIBRATION & PRECISION TESTING",
    badge: "NABL TRACEABLE",
    startingPrice: "From ₹899 / unit",
    description:
      "Certified calibration and alignment for digital torque wrenches, cross-line rotary lasers, multimeters, and clamp meters with traceable certificates.",
    highlights: [
      "Torque Wrenches & Drivers",
      "Laser Levels & Optical Transits",
      "Audit-Ready Calibration Certificate",
    ],
    imageSrc: "/images/home/nav-tools-measuring-marking-tools.jpg",
    ctaLabel: "Schedule Calibration",
  },
  {
    id: "sharpening-retipping",
    title: "BLADE & BIT SHARPENING",
    badge: "SAME-DAY SERVICE",
    startingPrice: "From ₹249 / blade",
    description:
      "CNC precision grinding for carbide circular saw blades, dado sets, planer & jointer knives, router bits, and diamond core-bit re-tipping.",
    highlights: [
      "Carbide Tipped & Steel Blades",
      "Zero-Runout Balancing",
      "Bulk Workshop Pickup",
    ],
    imageSrc: "/images/home/tc-tool-accessories.avif",
    ctaLabel: "Book Sharpening",
  },
  {
    id: "equipment-rentals",
    title: "TOOL & EQUIPMENT RENTALS",
    badge: "DAILY / MONTHLY",
    startingPrice: "From ₹650 / day",
    description:
      "Jobsite-ready rotary hammers, inverter generators, air compressors, scissor lifts, plate compactors, and concrete mixers maintained by our techs.",
    highlights: [
      "Flexible Daily, Weekly & Monthly Plans",
      "Pre-Inspected Fleet",
      "On-Site Delivery & Operator Support",
    ],
    imageSrc: "/images/home/nav-equipment-aerial-lifts.jpg",
    ctaLabel: "Request Rental",
  },
  {
    id: "amc-fleet-care",
    title: "PREVENTIVE MAINTENANCE (AMC)",
    badge: "ON-SITE SLA",
    startingPrice: "Custom Fleet Plans",
    description:
      "Annual Maintenance Contracts for contractors, factories, and infrastructure sites — scheduled preventive servicing, tool tagging, and priority loaners.",
    highlights: [
      "Quarterly On-Site Checkups",
      "Priority Loaner Tool Pool",
      "Consolidated GST Billing",
    ],
    imageSrc: "/images/home/nav-equipment-heavy-equipment.jpg",
    ctaLabel: "Request AMC Quote",
  },
  {
    id: "authorized-warranty",
    title: "AUTHORIZED WARRANTY & SPARES",
    badge: "OEM CERTIFIED",
    startingPrice: "Zero-Hassle Claims",
    description:
      "Official warranty service center and genuine spare parts desk for Milwaukee, DEWALT, Makita, Bosch, Metabo HPT, STIHL, and Honda Power.",
    highlights: [
      "Warranty Claim Processing",
      "OEM Carbon Brushes, Chucks & Seals",
      "Safety & Load Testing",
    ],
    imageSrc: "/images/home/nav-tools-air-tools-compressors.jpg",
    ctaLabel: "Start Warranty Claim",
  },
];
