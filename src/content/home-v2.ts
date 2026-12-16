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
    { value: 10000, suffix: "", display: "10,000", unit: " Sq. Ft.", label: "Sq. Ft. designated cleanroom areas" },
    { display: "ISO 7 & 8", label: "Controlled cleanroom environments" },
    { display: "ESS & AIT", label: "Environmental Stress Screening & Assembly, Integration & Testing" },
  ],

  positioning: {
    headline: "Technology Is Only as Strong as the Ability to Build It",
    body: [
      "neXr is built around a strategic vision to strengthen India's indigenous competencies in electro-optical system engineering, custom development and precision manufacturing.",
    ],
    cta: { label: "Discover neXr", href: "/about" } satisfies Cta,
  },

  atmanirbhar: {
    headline: "Battle-Tested Global Optronics Now in India",
    body: [
      "neXr brings battle-tested electro-optical technologies to India, backed by experienced engineering teams and specialised manufacturing infrastructure. Progressive localisation remains central to its vision of advancing India's self-reliance in defence electro-optics.",
    ],
  },

  capabilities: {
    headline: "Precision Across Every Process",
    intro: "From approved specifications to precision-built systems, our capabilities bring every stage of electro-optics manufacturing together.",
    items: [
      {
        number: "01",
        title: "Research & Development",
        body: "Development and advancement of electro-optical technologies.",
      },
      {
        number: "02",
        title: "System Engineering",
        body: "Custom engineering aligned with specific operational requirements.",
      },
      {
        number: "03",
        title: "Mechanical Manufacturing",
        body: "Precision fabrication of mechanical components and assemblies.",
      },
      {
        number: "04",
        title: "Optical & Electronic Assembly",
        body: "Assembly and integration of optical and electronic subsystems.",
      },
      {
        number: "05",
        title: "Assembly, Integration & Testing",
        body: "System-level integration, environmental screening and performance validation.",
      },
    ] satisfies Item[],
    cta: { label: "Explore Our Capabilities", href: "/capabilities" } satisfies Cta,
  },

  jointVision: {
    headline: "A Joint Vision for Strategic Self-Reliance",
    body: "A strategic joint venture between netrX Systems and Rayonix, bringing together global technology expertise, specialised engineering and indigenous manufacturing capabilities advancing the Atmanirbhar Bharat vision in defence electro-optics.",
    parents: ["netrX Systems", "Rayonix"] as const,
    cta: { label: "Discover Our Foundation", href: "/about" } satisfies Cta,
  },

  requirements: {
    headline: "Manufacturing at Our Core.",
    intro: "Our manufacturing infrastructure is built around the demands of defence electro-optics. Precision, quality and industrial readiness underpin every engagement.",
    items: [
      {
        number: "01",
        title: "Indigenous Optronics.",
        keyword: "OPTRONICS.",
        body: "Advanced electro-optical systems backed by indigenous manufacturing and lifecycle support.",
      },
      {
        number: "02",
        title: "Precision Manufacturing.",
        keyword: "PRECISION.",
        body: "Specialised manufacturing, assembly and integration for OEMs and platform developers.",
      },
      {
        number: "03",
        title: "Technology Localisation.",
        keyword: "LOCALISATION.",
        body: "Enabling global technology owners to establish and scale manufacturing in India.",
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
    headline: "Engineered Around Your Requirements",
    body: "From application-specific electro-optical systems to specialised components and subsystems, neXr accommodates diverse engineering, development and manufacturing requirements.",
    primaryCta: { label: "Discuss Your Requirements", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Visit Our Facility", href: "/facility" } satisfies Cta,
  },
} as const;
