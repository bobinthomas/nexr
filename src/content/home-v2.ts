import type { Cta, DomainSlug, Item } from "./types";

/**
 * Updated homepage copy for /v2 from the client's Google Doc ("Nexr Website", Draft A).
 * Preserves src/content/home.ts untouched for v1 comparison.
 */
export const HOME_V2 = {
  hero: {
    eyebrow: "ADVANCING INDIA'S DEFENCE ELECTRO-OPTICS",
    headline: "A New Frontier in Defence Optronics.",
    subline: "Battle-tested technologies. Customer-led engineering. Indigenous manufacturing.",
    primaryCta: { label: "Explore Our Facility", href: "/facility" } satisfies Cta,
    secondaryCta: { label: "Discover Our Capabilities", href: "/capabilities" } satisfies Cta,
  },

  stats: [
    { value: 10000, suffix: "", display: "10,000 Sq. Ft.", unit: " Sq. Ft.", label: "Designated Cleanroom Areas" },
    { display: "ISO 7 & 8", label: "Controlled Cleanroom Environments" },
    { display: "ESS & AIT", label: "Environmental Stress Screening & Integration" },
  ],

  positioning: {
    headline: "Technology Is Only as Strong as the Ability to Build It",
    body: [
      "neXr is built around a strategic vision to translate proven global electro-optical technologies into indigenous technological capabilities, advancing India's position in defence electro-optics.",
    ],
    cta: { label: "Discover neXr", href: "/about" } satisfies Cta,
  },

  atmanirbhar: {
    headline: "Bringing the World's Best Technology Closer to Home",
    body: [
      "Our purpose is to advance India's self-reliance in defence electro-optics through global technology partnerships, precision manufacturing and progressive localisation.",
    ],
  },

  capabilities: {
    headline: "From Technology to Trusted Manufacturing",
    intro: "From approved specifications to precision-built systems, our capabilities bring every stage of electro-optics manufacturing together.",
    items: [
      {
        number: "01",
        title: "Precision Optical Assembly",
        body: "Optical assembly, alignment, calibration and subsystem integration.",
      },
      {
        number: "02",
        title: "Mechanical Manufacturing",
        body: "Precision mechanical components and opto-mechanical assemblies.",
      },
      {
        number: "03",
        title: "Electronics Integration",
        body: "Electronic subsystem integration, harness assembly and testing.",
      },
      {
        number: "04",
        title: "Assembly, Integration & Testing",
        body: "Full-system assembly, functional integration and environmental verification.",
      },
      {
        number: "05",
        title: "Build-to-Print Manufacturing",
        body: "Manufacturing against defined product specifications and quality controls.",
      },
    ] satisfies Item[],
    cta: { label: "Explore Our Capabilities", href: "/capabilities" } satisfies Cta,
  },

  jointVision: {
    headline: "A Joint Vision. A National Ambition.",
    body: "A strategic joint venture between netrX Systems and Rayonix, bringing together global technology expertise, specialised engineering and indigenous manufacturing capabilities to advance India's defence electro-optics ecosystem.",
    parents: ["netrX Systems", "Rayonix"] as const,
    cta: { label: "Discover Our Foundation", href: "/about" } satisfies Cta,
  },

  requirements: {
    headline: "Built Around Your Requirements",
    intro: "Flexible engagement models across manufacturing, technology localisation and lifecycle support.",
    items: [
      {
        number: "01",
        title: "Build-to-Print Manufacturing",
        keyword: "EXECUTE.",
        body: "Manufacturing against defined product specifications.",
      },
      {
        number: "02",
        title: "Technology Transfer & Indigenisation",
        keyword: "ESTABLISH.",
        body: "Enabling domestic production through technology collaboration.",
      },
      {
        number: "03",
        title: "Repair & Lifecycle Support",
        keyword: "SUSTAIN.",
        body: "Supporting long-term product reliability and serviceability.",
      },
    ],
    closingHeadline: "LET'S DISCUSS YOUR REQUIREMENTS.",
    primaryCta: { label: "Connect With neXr", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Partner With Us", href: "/partner" } satisfies Cta,
  },

  domains: {
    headline: "Built Around Your Requirements",
    items: [
      { number: "01", slug: "weapon-mounted-eo", title: "Weapon-Mounted EO", body: "Thermal and visible-spectrum sighting systems." },
      { number: "02", slug: "night-vision", title: "Night Vision", body: "Low-light observation systems." },
      { number: "03", slug: "laser-systems", title: "Laser Systems", body: "Rangefinding and precision optical subsystems." },
      { number: "04", slug: "surveillance", title: "Surveillance", body: "Fixed, mobile and long-range imaging systems." },
      { number: "05", slug: "airborne-payloads", title: "Airborne Payloads", body: "EO/IR modules and stabilised camera systems." },
    ] satisfies (Item & { slug: DomainSlug })[],
    cta: { label: "Explore Our Product Domains", href: "/product-domains" } satisfies Cta,
  },

  ecosystem: {
    headline: "OUR TECHNOLOGY PARTNERS",
    body: "Collaborating with international technology companies to establish domestic manufacturing capabilities across advanced electro-optics, imaging and sensing technologies.",
    partners: ["KIRO", "XTEND", "FRENEL", "ORCA"] as const,
    cta: { label: "Explore Our Technology Ecosystem", href: "/technology-ecosystem" } satisfies Cta,
  },

  infrastructure: {
    headline: "Purpose-Built for Precision",
    body: "A dedicated manufacturing environment designed to bring optical assembly, electronics integration and environmental testing under one roof.",
    listTitle: "Infrastructure at a Glance",
    highlights: [
      { label: "10,000 Sq. Ft. designated cleanroom areas", highlight: 3 },
      { label: "ISO 7 & 8 controlled cleanroom environments", highlight: 4 },
      { label: "ESS Environmental Stress Screening facility", highlight: 1 },
      { label: "AIT Assembly, Integration & Testing infrastructure", highlight: 1 },
    ],
    cta: { label: "Explore Our Facility", href: "/facility" } satisfies Cta,
  },

  execution: {
    headline: "BUILT RIGHT. NO SURPRISES. FULLY TRACEABLE.",
    stages: [
      { number: "01", title: "DEFINE", body: "Specifications, drawings and acceptance criteria." },
      { number: "02", title: "INDUSTRIALISE", body: "Process planning, tooling and component procurement." },
      { number: "03", title: "BUILD", body: "Precision assembly and system integration." },
      { number: "04", title: "VERIFY", body: "Inspection and performance validation." },
      { number: "05", title: "ACCEPT", body: "Documentation and approved product release." },
    ] satisfies Item[],
    closingLine: "IF IT DOESN'T PASS, IT DOESN'T SHIP.",
    cta: { label: "Explore Our Capabilities", href: "/capabilities" } satisfies Cta,
  },

  finalCta: {
    headline: "Built on Expertise. Driven by Purpose. Ready for What’s Next.",
    body: "At neXr, we are building more than manufacturing infrastructure. We are building India's capability to manufacture and advance mission-critical electro-optics.",
    primaryCta: { label: "Discuss Your Requirement", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Partner With Us", href: "/partner" } satisfies Cta,
  },
} as const;
