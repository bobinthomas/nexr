import type { Cta, DomainSlug, Item } from "./types";

/**
 * Final homepage copy from Google Doc ("Final Content", tab=t.0).
 */
export const HOME_V2 = {
  hero: {
    eyebrow: "INDIA'S DEFENCE ELECTRO-OPTICS",
    headline: "Precision Electro-Optics. Built for India.",
    subline: "Global technology. Indian manufacturing. Advanced defence capabilities.",
    primaryCta: { label: "Explore Our Capabilities", href: "/manufacturing" } satisfies Cta,
    secondaryCta: { label: "Explore Our Capabilities", href: "/manufacturing" } satisfies Cta,
  },

  stats: [
    { value: 10000, suffix: "", display: "10,000", unit: " Sq. Ft.", label: "Designated Facility Area" },
    { display: "ISO Class 7/8", label: "Cleanroom Areas" },
    { display: "ESS", label: "Environmental Stress Screening" },
    { display: "AIT", label: "Assembly, Integration & Testing" },
  ],

  positioning: {
    headline: "Bringing Global Technology to India.",
    body: [
      "Strengthening India's defence electro-optics through manufacturing and localisation.",
    ],
    cta: { label: "Discover neXr", href: "/about" } satisfies Cta,
  },

  atmanirbhar: {
    headline: "Bringing Global Technology to India.",
    body: [
      "Strengthening India's defence electro-optics through manufacturing and localisation.",
    ],
  },

  capabilities: {
    headline: "From Technology to Precision.",
    intro: "Specialised capabilities across optical, mechanical and electronic systems.",
    items: [
      {
        number: "01",
        title: "OPTICAL ASSEMBLY",
        body: "Precision alignment and integration.",
      },
      {
        number: "02",
        title: "MECHANICAL MANUFACTURING",
        body: "Precision components and assemblies.",
      },
      {
        number: "03",
        title: "ELECTRONICS INTEGRATION",
        body: "Electronic subsystem integration.",
      },
      {
        number: "04",
        title: "AIT",
        body: "Assembly, integration and testing.",
      },
    ] satisfies Item[],
    cta: { label: "Explore Manufacturing", href: "/manufacturing" } satisfies Cta,
  },

  jointVision: {
    headline: "The Strength of Two. One Vision.",
    body: "A joint venture combining the strengths of netrX Systems and Rayonix.",
    parents: ["netrX Systems", "Rayonix"] as const,
    pillars: [
      { title: "GLOBAL TECHNOLOGY", body: "Access to international technologies." },
      { title: "INDIAN MANUFACTURING", body: "Advancing domestic capabilities." },
    ],
    cta: { label: "Explore Our Company", href: "/about" } satisfies Cta,
  },

  people: {
    headline: "Real People. Real Expertise.",
    body: "Leadership, technical specialists and defence advisors driving electro-optics innovation.",
    cta: { label: "Meet Our Leadership", href: "/people" } satisfies Cta,
  },

  requirements: {
    headline: "Manufacturing at Our Core.",
    intro: "Specialised capabilities for optical, mechanical and electronic systems.",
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
    headline: "Electro-Optics Across Defence Applications.",
    items: [
      { number: "01", slug: "weapon-mounted-eo", title: "Weapon-Mounted Electro-Optics", body: "Thermal and visible-spectrum sighting systems." },
      { number: "02", slug: "night-vision", title: "Night Vision", body: "Low-light observation technologies." },
      { number: "03", slug: "laser-systems", title: "Laser Systems", body: "Laser ranging and precision optical subsystems." },
      { number: "04", slug: "surveillance", title: "Surveillance Systems", body: "Fixed, mobile and long-range imaging solutions." },
      { number: "05", slug: "airborne-payloads", title: "Airborne EO/IR Payloads", body: "EO/IR camera modules and stabilised payloads." },
    ] satisfies (Item & { slug: DomainSlug })[],
    cta: { label: "Explore Products", href: "/products" } satisfies Cta,
  },

  ecosystem: {
    headline: "OUR TECHNOLOGY PARTNERS",
    body: "Collaborating with international technology companies to establish domestic manufacturing capabilities across advanced electro-optics, imaging and sensing technologies.",
    partners: ["KIRO", "XTEND", "FRENEL", "ORCA"] as const,
    cta: { label: "Explore Our Company", href: "/about" } satisfies Cta,
  },

  infrastructure: {
    headline: "Purpose-Built for Precision.",
    body: "Specialised facilities for manufacturing, assembly and testing.",
    listTitle: "Our Infrastructure at a Glance",
    highlights: [
      { label: "10,000 Sq. Ft. Designated Facility Area", highlight: 3 },
      { label: "ISO Class 7/8 Cleanroom Areas", highlight: 4 },
      { label: "ESS Environmental Stress Screening", highlight: 1 },
      { label: "AIT Assembly, Integration & Testing", highlight: 1 },
    ],
    cta: { label: "Explore Our Facility", href: "/infrastructure" } satisfies Cta,
  },

  execution: {
    headline: "BUILT RIGHT. NO SURPRISES. FULLY TRACEABLE.",
    stages: [
      { number: "01", title: "DEFINE", body: "Review of approved drawings, product specifications, design authority and acceptance criteria." },
      { number: "02", title: "INDUSTRIALISE", body: "Manufacturing feasibility, process planning, tooling and component procurement." },
      { number: "03", title: "BUILD", body: "Precision manufacturing, assembly and system integration." },
      { number: "04", title: "VERIFY", body: "Quality inspection, functional testing and performance validation." },
      { number: "05", title: "ACCEPT", body: "Configuration control, production documentation and release against agreed acceptance criteria." },
    ] satisfies Item[],
    closingLine: "IF IT DOESN'T PASS, IT DOESN'T SHIP.",
    cta: { label: "Explore Manufacturing", href: "/manufacturing" } satisfies Cta,
  },

  finalCta: {
    headline: "Shaping the Future of Electro-Optics.",
    body: "Global technology and Indian manufacturing for India's defence future.",
    primaryCta: { label: "Connect With neXr", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Explore Our Facility", href: "/infrastructure" } satisfies Cta,
  },
} as const;
