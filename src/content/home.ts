/**
 * Homepage copy, word for word from the client's Google Doc "Nexr Website".
 * Source export: docs/content/nexr-homepage-copy.md. Do not rewrite.
 */
import type { Cta, DomainSlug, Figure, Item } from "./types";

export const PROCESS_STAGES: Item[] = [
  { number: "01", title: "DEFINE", body: "Specifications, drawings and acceptance criteria." },
  { number: "02", title: "INDUSTRIALISE", body: "Process planning, tooling and component procurement." },
  { number: "03", title: "BUILD", body: "Precision assembly and system integration." },
  { number: "04", title: "VERIFY", body: "Inspection and performance validation." },
  { number: "05", title: "ACCEPT", body: "Documentation and approved product release." },
];

export const HOME = {
  hero: {
    headline: "ADVANCED ELECTRO-OPTIC SYSTEMS",
    subline: "Build-to-Print Manufacturing. Global Technology. Made in India.",
    body: [
      "Specialised electro-optic manufacturing, precision assembly, integration and testing for mission-critical defence applications.",
      "From approved specifications to precision-built systems, we deliver reliable manufacturing solutions.",
    ],
    cta: { label: "Discover NEXR", href: "/about" } satisfies Cta,
  },

  whoWeAre: {
    number: "01",
    eyebrow: "WHO WE ARE",
    headline: "THE STRENGTH OF TWO. THE EXPERTISE OF ONE.",
    subhead: "International Technology Access Meets Indian Industrial Execution.",
    body: [
      "NEXR Optronics brings together international technology access, specialised electro-optic expertise and Indian manufacturing capabilities.",
      "A joint venture between NetrX Systems and Rayonix, we focus on transforming approved technology specifications into locally manufactured electro-optic systems and subsystems.",
    ],
    cta: { label: "About NEXR", href: "/about" } satisfies Cta,
  },

  atAGlance: {
    number: "02",
    title: "NEXR — At a Glance",
    figures: [
      { value: 65, suffix: "+", display: "65+", label: "Years of Experience", body: "Combined EO and defence manufacturing experience across technical leadership" },
      { value: 1200, display: "1,200", label: "Sq. Ft. Cleanroom Area", body: "Designated controlled cleanroom infrastructure" },
      { value: 3, display: "3", label: "Core Manufacturing Capabilities", body: "Mechanical manufacturing, precision optical assembly and electronics integration" },
      { value: 5, display: "5", label: "Build-to-Print Stages", body: "Define, Industrialise, Build, Verify and Accept" },
    ] satisfies Figure[],
  },

  capabilities: {
    number: "03",
    eyebrow: "OUR CORE CAPABILITIES",
    headline: "END-TO-END ELECTRO-OPTIC MANUFACTURING.",
    intro: "From technology specifications to finished systems, our capabilities cover the complete manufacturing and integration process.",
    items: [
      { number: "01", title: "ASSEMBLY, INTEGRATION & TESTING", body: "Specialised assembly and integration of optical, mechanical and electronic subsystems, supported by defined testing processes." },
      { number: "02", title: "SPECIALIST EO EXPERTISE", body: "Dedicated expertise across optical assembly, collimation, boresight alignment, lens integration and calibration." },
      { number: "03", title: "BUILD-TO-PRINT MANUFACTURING", body: "Manufacturing against approved drawings, specifications and defined acceptance criteria." },
      { number: "04", title: "PRECISION MANUFACTURING", body: "Mechanical manufacturing, optical assembly and electronics integration for specialised electro-optic systems." },
    ] satisfies Item[],
    cta: { label: "Explore Our Capabilities", href: "/capabilities" } satisfies Cta,
  },

  productDomains: {
    number: "04",
    eyebrow: "OUR PRODUCT DOMAINS",
    headline: "ADVANCED EO TECHNOLOGIES. MULTIPLE APPLICATIONS.",
    intro: "A focused portfolio of electro-optic technologies for defence, surveillance and unmanned platforms.",
    items: [
      { number: "01", slug: "weapon-mounted-eo", title: "WEAPON-MOUNTED EO", body: "Thermal and visible-spectrum sighting systems." },
      { number: "02", slug: "night-vision", title: "NIGHT VISION", body: "Low-light observation systems." },
      { number: "03", slug: "laser-systems", title: "LASER SYSTEMS", body: "Rangefinding and precision optical subsystems." },
      { number: "04", slug: "surveillance", title: "SURVEILLANCE", body: "Fixed, mobile and long-range imaging systems." },
      { number: "05", slug: "airborne-payloads", title: "AIRBORNE PAYLOADS", body: "EO/IR modules and stabilised camera systems." },
    ] satisfies (Item & { slug: DomainSlug })[],
    cta: { label: "Explore Our Product Domains", href: "/product-domains" } satisfies Cta,
  },

  ecosystem: {
    number: "05",
    eyebrow: "TECHNOLOGY ECOSYSTEM",
    headline: "GLOBAL TECHNOLOGY. INDIAN INDUSTRIAL EXECUTION.",
    intro: "Connecting international technology owners with India's manufacturing potential.",
    body: "Through strategic partnerships and technology transfer, we aim to develop local assembly, production and progressive localisation capabilities.",
    stages: [
      { title: "GLOBAL ACCESS", body: "Access to specialised international electro-optic technologies." },
      { title: "TECHNOLOGY TRANSFER", body: "Building technical knowledge and manufacturing expertise." },
      { title: "INDIAN MANUFACTURING", body: "Developing domestic production and integration capabilities." },
      { title: "PROGRESSIVE LOCALISATION", body: "Strengthening India's self-reliance in critical defence technologies." },
    ] satisfies Item[],
    cta: { label: "Explore Our Technology Ecosystem", href: "/technology-ecosystem" } satisfies Cta,
  },

  facility: {
    number: "06",
    eyebrow: "FACILITY & INFRASTRUCTURE",
    headline: "PURPOSE-BUILT FOR PRECISION. EQUIPPED FOR PERFORMANCE.",
    body: "Our dedicated manufacturing facility in Mahape, Navi Mumbai, brings together specialised assembly environments and testing infrastructure.",
    listTitle: "FACILITY HIGHLIGHTS",
    highlights: [
      "Controlled Cleanroom Infrastructure",
      "Optical Assembly Areas",
      "Mechanical & Electronics Integration",
      "Environmental Stress Screening",
      "Testing & Inspection Infrastructure",
    ],
    cta: { label: "Explore Our Facility", href: "/facility" } satisfies Cta,
  },

  quality: {
    number: "07",
    eyebrow: "QUALITY & PROCESS",
    headline: "BUILT RIGHT. NO SURPRISES. FULLY TRACEABLE.",
    intro: "A structured manufacturing process from approved specifications to customer acceptance.",
    stages: PROCESS_STAGES,
    closingLine: "IF IT DOESN'T PASS, IT DOESN'T SHIP.",
  },

  finalCta: {
    headline: "HAVE A PRODUCT. A PLATFORM. OR A MANUFACTURING REQUIREMENT?",
    body: "Let's explore how NEXR can support your programme through specialised electro-optic manufacturing and integration capabilities.",
    cta: { label: "Partner With Us", href: "/partner" } satisfies Cta,
  },
} as const;
