export type ServiceCategory = "commercial" | "personal";
export type ServiceSegment = "sme" | "corporate" | "personal";
export type ServiceSize = "L" | "M" | "S";

export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  category: ServiceCategory;
  segment: ServiceSegment;
  size: ServiceSize;
  image: string;
  shortDescription: string;
  description: string;
  inclusions: string[];
  index: number;
};

const U = (id: string, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=${q}`;

export const services: Service[] = [
  {
    slug: "builders-and-building-contractors",
    title: "Builders & Building Contractors",
    eyebrow: "LIABILITY · SME",
    category: "commercial",
    segment: "sme",
    size: "L",
    image: U("photo-1504307651254-35680f356dfd"),
    shortDescription:
      "Practical cover for builders running sites, sub-contractors and crews.",
    description:
      "Whole-site protection for principal contractors, plus public and employers' liability that scales with the project. Written for the cadence of UK construction — fast renewal, fast claims.",
    inclusions: ["Public & employers' liability", "Tools, plant & contract works", "Job-by-job certificate issuance"],
    index: 1,
  },
  {
    slug: "self-employed-contractors",
    title: "Self-Employed Contractors & Sub-Contractors",
    eyebrow: "LIABILITY · SME",
    category: "commercial",
    segment: "sme",
    size: "S",
    image: U("photo-1521737711867-e3b97375f902"),
    shortDescription:
      "Cover for the day-rate trades — sole-trader simple, broker-grade.",
    description:
      "A direct policy for sole-trader contractors and sub-contractors. We handle the certificate paperwork principal contractors require so you keep moving.",
    inclusions: ["£1m–£10m public liability", "Tools cover", "Same-day certificates"],
    index: 2,
  },
  {
    slug: "professional-indemnity",
    title: "Professional Indemnity",
    eyebrow: "INDEMNITY · SME",
    category: "commercial",
    segment: "sme",
    size: "M",
    image: U("photo-1497366216548-37526070297c"),
    shortDescription:
      "Indemnity for architects, engineers, accountants, and consultancies.",
    description:
      "Defence costs and damages for advice, design and specification work. Programmes that scale with your fee income and hold up to client contract requirements.",
    inclusions: ["Defence costs included", "Run-off cover available", "Contract-specific endorsements"],
    index: 3,
  },
  {
    slug: "public-liability",
    title: "Public Liability for Small Businesses",
    eyebrow: "LIABILITY · SME",
    category: "commercial",
    segment: "sme",
    size: "S",
    image: U("photo-1497366811353-6870744d04b2"),
    shortDescription:
      "Standalone public liability written quickly and priced fairly.",
    description:
      "For shop-fronts, market traders, mobile services and side businesses. Clean cover with limits from £1m to £10m, no jargon, no upsell.",
    inclusions: ["£1m–£10m limits", "Optional product liability", "Online certificate access"],
    index: 4,
  },
  {
    slug: "retail-and-shops",
    title: "Retail & Shops",
    eyebrow: "PROPERTY · SME",
    category: "commercial",
    segment: "sme",
    size: "M",
    image: U("photo-1441986300917-64674bd600d8"),
    shortDescription:
      "Stock, premises, public liability and business-interruption cover.",
    description:
      "Shopkeepers' policies that cover the whole estate — from a single high-street unit to a small chain. Theft, glass, stock, BI — all in one schedule.",
    inclusions: ["Stock & glass", "Business interruption", "Public liability"],
    index: 5,
  },
  {
    slug: "tradespeople",
    title: "Tradespeople",
    eyebrow: "LIABILITY · SME",
    category: "commercial",
    segment: "sme",
    size: "M",
    image: U("photo-1581094794329-c8112a89af12"),
    shortDescription:
      "Cover designed around plumbers, electricians, roofers and joiners.",
    description:
      "Trade-specific policies that recognise the materials, methods and risks of each craft. We negotiate terms with insurers who actually understand your work.",
    inclusions: ["Tools in transit & overnight", "Public liability", "Optional van cover"],
    index: 6,
  },
  {
    slug: "corporate-insurance",
    title: "Corporate Insurance & Risk Management",
    eyebrow: "PROGRAMME · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "L",
    image: U("photo-1486406146926-c627a92ad1ab"),
    shortDescription:
      "Bespoke programmes negotiated across the UK market and Lloyd's.",
    description:
      "Whole-account programmes for mid-market and corporate clients. Risk audits, layered placements, captive arrangements — Lloyd's relationships and the patience to use them properly.",
    inclusions: ["Layered & quota-share placements", "Lloyd's market access", "Annual risk audit"],
    index: 7,
  },
  {
    slug: "corporate-manufacturing",
    title: "Corporate Manufacturing",
    eyebrow: "PROPERTY · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "M",
    image: U("photo-1565611684316-2d11b3e34e08"),
    shortDescription:
      "Property, plant, stock, and product liability for industrial operations.",
    description:
      "Cover engineered for live production environments. Property damage, machinery breakdown, BI, product recall — handled by brokers who walk the floor before they place the cover.",
    inclusions: ["Machinery breakdown", "Product recall", "BI with extended indemnity"],
    index: 8,
  },
  {
    slug: "corporate-retail",
    title: "Corporate Retail",
    eyebrow: "PORTFOLIO · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "S",
    image: U("photo-1481437156560-3205f6a55735"),
    shortDescription: "Multi-site retail programmes with a single point of contact.",
    description:
      "Estate-wide cover for chains and franchise operators. Schedule-based pricing, per-site adjustments, and a named broker who knows every location.",
    inclusions: ["Schedule-based premiums", "Per-site claims handling", "Quarterly reviews"],
    index: 9,
  },
  {
    slug: "corporate-logistics",
    title: "Corporate Logistics & Transport",
    eyebrow: "FLEET · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "S",
    image: U("photo-1553413077-190dd305871c"),
    shortDescription: "Goods in transit, fleet, and warehousing risk.",
    description:
      "From courier networks to long-haul logistics — fleet, GIT, marine cargo and warehousing under one strategic placement.",
    inclusions: ["Mixed fleet rating", "Goods in transit", "Warehouse contents"],
    index: 10,
  },
  {
    slug: "corporate-real-estate",
    title: "Corporate Real Estate & Property",
    eyebrow: "PORTFOLIO · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "M",
    image: U("photo-1545324418-cc1a3fa10c00"),
    shortDescription:
      "Portfolios, landlords, and property-owners cover.",
    description:
      "Whole-portfolio property programmes with a single renewal date. Empty-property risk, tenant default, and terrorism cover all addressed where they matter.",
    inclusions: ["Whole-portfolio schedules", "Empty property risk", "Loss of rent"],
    index: 11,
  },
  {
    slug: "corporate-financial-services",
    title: "Corporate Financial & Professional Services",
    eyebrow: "INDEMNITY · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "S",
    image: U("photo-1554224155-6726b3ff858f"),
    shortDescription:
      "Indemnity, D&O, and crime cover for regulated practices.",
    description:
      "Layered PI, D&O, crime and cyber for regulated firms. Carrier choice that maps to your regulator's expectations.",
    inclusions: ["PI · D&O · Crime", "Cyber & data", "Regulator-aligned wording"],
    index: 12,
  },
  {
    slug: "corporate-healthcare",
    title: "Corporate Healthcare & Life Sciences",
    eyebrow: "CLINICAL · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "S",
    image: U("photo-1538108149393-fbbd81895907"),
    shortDescription:
      "Clinical liability, medical malpractice, and sector-specific risk.",
    description:
      "Clinical and medical professional liability for clinics, groups and life-sciences companies. Trial-cover for research-active organisations.",
    inclusions: ["Medical malpractice", "Clinical trials cover", "Patient data protection"],
    index: 13,
  },
  {
    slug: "corporate-energy",
    title: "Corporate Energy & Utilities",
    eyebrow: "OPERATIONS · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "M",
    image: U("photo-1466611653911-95081537e5b7"),
    shortDescription:
      "Asset, liability, and operational protection for energy firms.",
    description:
      "Assets, public liability and operational risk for renewable, nuclear and traditional energy operators. Lloyd's specialty placements where the UK market won't write it.",
    inclusions: ["Asset & operational cover", "Specialty Lloyd's placements", "Project-stage policies"],
    index: 14,
  },
  {
    slug: "corporate-tech-and-media",
    title: "Corporate Technology & Media",
    eyebrow: "INDEMNITY · CORPORATE",
    category: "commercial",
    segment: "corporate",
    size: "S",
    image: U("photo-1518770660439-4636190af475"),
    shortDescription:
      "Cyber, IP, and professional indemnity for tech and creative firms.",
    description:
      "PI, tech-E&O, cyber, and media liability for product, agency and platform businesses. Underwriters who understand your contract stack.",
    inclusions: ["Cyber & data breach", "Tech E&O", "Media liability"],
    index: 15,
  },
  {
    slug: "motor-high-value",
    title: "Motor (High Value)",
    eyebrow: "MOTOR · PERSONAL",
    category: "personal",
    segment: "personal",
    size: "M",
    image: U("photo-1503376780353-7e6692767b70"),
    shortDescription:
      "Bespoke motor cover for prestige, classic and modified vehicles.",
    description:
      "Agreed-value motor for prestige, classic and collector vehicles. Track-day, salvage-retention and named-driver options that mainstream insurers don't write.",
    inclusions: ["Agreed value", "Salvage retention", "Track-day endorsements"],
    index: 16,
  },
  {
    slug: "home-high-value",
    title: "Home (High Value)",
    eyebrow: "PROPERTY · PERSONAL",
    category: "personal",
    segment: "personal",
    size: "M",
    image: U("photo-1564013799919-ab600027ffc6"),
    shortDescription:
      "High-net-worth household cover with no per-item limits.",
    description:
      "All-risks contents, fine art and jewellery, period properties and second homes. One named broker for the entire household — UK and overseas.",
    inclusions: ["All-risks worldwide", "Fine art & jewellery", "Second-home cover"],
    index: 17,
  },
  {
    slug: "travel",
    title: "Travel",
    eyebrow: "TRAVEL · PERSONAL",
    category: "personal",
    segment: "personal",
    size: "S",
    image: U("photo-1488646953014-85cb44e25828"),
    shortDescription: "Annual and trip-specific travel cover for individuals and families.",
    description:
      "Comprehensive cover including medical, cancellation, baggage and high-value items. Family policies and frequent-traveller annual programmes.",
    inclusions: ["Medical & repatriation", "Cancellation & curtailment", "High-value baggage"],
    index: 18,
  },
];

export function filterServices(opts: {
  category: ServiceCategory;
  query: string;
  segment?: "all" | "sme" | "corporate";
}) {
  const q = opts.query.trim().toLowerCase();
  return services.filter((s) => {
    if (s.category !== opts.category) return false;
    if (opts.segment && opts.segment !== "all" && s.segment !== opts.segment) return false;
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.eyebrow.toLowerCase().includes(q) ||
      s.shortDescription.toLowerCase().includes(q)
    );
  });
}

export function countByCategory(category: ServiceCategory) {
  return services.filter((s) => s.category === category).length;
}
