export const QUOTE_URL =
  "https://alliedinsurance.schemeserve.com/GetQuote/questions.aspx?SchemeId=7148&NewClient=true";

export type CleanerType = {
  slug: string;
  title: string;
  eyebrow: string;
  short: string;
  long: string;
  image: string;
  size: "L" | "M" | "S";
};

const U = (id: string, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=${q}`;

export const cleanerTypes: CleanerType[] = [
  {
    slug: "carpet",
    title: "Carpet & Upholstery",
    eyebrow: "TREATMENT RISK",
    short: "Hot-water extraction, dry-clean, stain treatments — fully insured.",
    long: "Treatment-risk cover for shrinkage, discolouration and bleed during deep-clean work. Tools, vans and chemicals included.",
    image: U("photo-1558317374-067fb5f30001"),
    size: "L",
  },
  {
    slug: "window",
    title: "Window Cleaning",
    eyebrow: "AT HEIGHT",
    short: "Reach-and-wash, ladder, and abseil specialists, all heights.",
    long: "Liability cover at height with named-perils for water damage, glass breakage and ingress. Working-at-height endorsements as standard.",
    image: U("photo-1581578731548-c64695cc6952"),
    size: "M",
  },
  {
    slug: "domestic",
    title: "Domestic Cleaning",
    eyebrow: "KEYHOLDER",
    short: "Per-visit and contract domestic cleaning across the UK.",
    long: "Keyholder cover and failure-to-secure included as standard. Cover for accidental damage to client property.",
    image: U("photo-1581578731548-c64695cc6952"),
    size: "M",
  },
  {
    slug: "contract",
    title: "Contract Cleaning",
    eyebrow: "MULTI-SITE",
    short: "Whole-account cover for cleaning contractors with crews and vans.",
    long: "Built for contract cleaners running multiple sites and crews. Employers' liability, fleet, and contract-works extensions.",
    image: U("photo-1556909114-f6e7ad7d3136"),
    size: "L",
  },
  {
    slug: "end-of-tenancy",
    title: "End-of-Tenancy",
    eyebrow: "DEEP CLEAN",
    short: "Deep-clean specialists, deposit-return turnarounds.",
    long: "Cover for the high-stakes end-of-tenancy specialism, including damage to fixtures and treatment-risk for carpets and ovens.",
    image: U("photo-1527515637462-cff94eecc1ac"),
    size: "S",
  },
  {
    slug: "office",
    title: "Office & Commercial",
    eyebrow: "OUT-OF-HOURS",
    short: "Evening and overnight commercial cleaning teams.",
    long: "Out-of-hours commercial cover with keyholder, alarm-failure and lone-worker protection.",
    image: U("photo-1497366216548-37526070297c"),
    size: "S",
  },
  {
    slug: "oven",
    title: "Oven Cleaning",
    eyebrow: "CHEMICAL",
    short: "Domestic and commercial oven specialists.",
    long: "Treatment-risk cover for caustic chemicals, dip-tank and on-site dismantles. Property damage and product liability.",
    image: U("photo-1556909190-eccf4a8bf97a"),
    size: "S",
  },
  {
    slug: "driveway",
    title: "Driveway & Pressure",
    eyebrow: "PRESSURE WASH",
    short: "Pressure-wash, soft-wash and driveway treatment specialists.",
    long: "Cover for water-ingress claims, surface damage and chemical run-off. Bowser and equipment cover included.",
    image: U("photo-1558618666-fcd25c85cd64"),
    size: "S",
  },
  {
    slug: "industrial",
    title: "Industrial & Site",
    eyebrow: "INDUSTRIAL",
    short: "Plant rooms, factories, and post-construction site cleans.",
    long: "Industrial-grade cover for heavy machinery, confined-space and post-construction site work. Bespoke programmes.",
    image: U("photo-1565611684316-2d11b3e34e08"),
    size: "M",
  },
];

export const inclusions = [
  {
    label: "Public liability",
    body: "£1m, £2m, £5m and £10m limits — including damage to the item being worked on.",
  },
  {
    label: "Treatment risk",
    body: "Cover for damage caused by cleaning agents, methods, or accidental application.",
  },
  {
    label: "Keyholder cover",
    body: "Failure to secure, lost keys, lock replacement — included as standard.",
  },
  {
    label: "Employers' liability",
    body: "Up to £10m for crews of any size. Optional sub-contractor extensions.",
  },
  {
    label: "Tools & equipment",
    body: "Cover for plant, machines, and stock — in transit, on site, and overnight.",
  },
  {
    label: "Same-day documents",
    body: "Schedules and certificates issued instantly — quote, pay, and you're covered.",
  },
];

export const stats = [
  { value: "120", suffix: "+", label: "Starting premium per year" },
  { value: "20", suffix: "+", label: "Years of cleaner specialism" },
  { value: "9", suffix: "", label: "Cleaning specialisms covered" },
  { value: "1", suffix: " day", label: "From quote to documents" },
];
