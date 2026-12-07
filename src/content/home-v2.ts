import type { Cta, DomainSlug, Item } from "./types";

/**
 * Updated homepage copy for /v2 from the client's Google Doc ("Nexr Website", Draft A).
 * Preserves src/content/home.ts untouched for v1 comparison.
 */
export const HOME_V2 = {
  hero: {
    headline: "Defence Optronics. Precision Engineered",
    subline: "Advanced electro-optical technologies and specialised Build-to-Print manufacturing.",
    primaryCta: { label: "Explore neXr", href: "/about" } satisfies Cta,
  },

  stats: [
    { value: 10000, suffix: "", display: "10,000 Sq. Ft.", unit: " Sq. Ft.", label: "Dedicated Manufacturing Facility" },
    { value: 65, suffix: "+", display: "65+ Years", unit: " Years", label: "Combined Technical Experience" },
    { display: "ISO Class 7 & 8", label: "Cleanroom Infrastructure" },
  ],

  positioning: {
    headline: "Vision. Engineered for Advantage",
    body: [
      "Modern defence is increasingly defined by the ability to sense and operate beyond the visible spectrum.",
      "At neXr Optronics, we bring together advanced electro-optical technologies and specialised engineering expertise to address the evolving demands of defence and security.",
    ],
    cta: { label: "Discover neXr", href: "/about" } satisfies Cta,
  },

  atmanirbhar: {
    headline: "SELF-RELIANCE IS A STRATEGIC IMPERATIVE.",
    body: [
      "A nation's technological strength is defined not only by its access to technology, but by its ability to manufacture and sustain it.",
      "Through global technology partnerships and progressive indigenisation, we are committed to building India's capabilities in critical defence electro-optics.",
    ],
  },

  capabilities: {
    headline: "PRECISION ACROSS EVERY PROCESS.",
    intro: "Bringing together three core engineering disciplines within an integrated electro-optical manufacturing ecosystem.",
    items: [
      {
        number: "01",
        title: "Mechanical Manufacturing",
        body: "Precision mechanical components and opto-mechanical assemblies.",
      },
      {
        number: "02",
        title: "Precision Optical Assembly",
        body: "Optical assembly, alignment, calibration and subsystem integration.",
      },
      {
        number: "03",
        title: "Electronics Integration",
        body: "Electronic subsystem integration, harness assembly and testing.",
      },
    ] satisfies Item[],
    cta: { label: "Explore Our Capabilities", href: "/capabilities" } satisfies Cta,
  },

  jointVision: {
    headline: "A Joint Vision",
    body: "A joint venture between netrX Systems and Rayonix, bringing together specialised electro-optical manufacturing, defence technology expertise and global technology partnerships.",
    parents: ["netrX Systems", "Rayonix"] as const,
    cta: { label: "Discover neXr", href: "/about" } satisfies Cta,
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
    headline: "PURPOSE-BUILT FOR PRECISION. EQUIPPED FOR PERFORMANCE.",
    body: "Our dedicated manufacturing facility in Mahape, Navi Mumbai, brings together specialised assembly environments and testing infrastructure.",
    listTitle: "Facility Highlights",
    highlights: [
      { label: "Controlled Cleanroom Infrastructure", highlight: 2 },
      { label: "Optical Assembly Areas", highlight: 2 },
      { label: "Mechanical & Electronics Integration", highlight: 5 },
      { label: "Environmental Stress Screening", highlight: 4 },
      { label: "Testing & Inspection Infrastructure", highlight: 5 },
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
    headline: "BUILDING THE NEXT CHAPTER IN DEFENCE ELECTRO-OPTICS.",
    primaryCta: { label: "Connect With neXr", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Partner With Us", href: "/partner" } satisfies Cta,
  },
} as const;
