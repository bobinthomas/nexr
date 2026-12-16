import type { Cta } from "../types";

export const SERVICES_V2 = {
  meta: {
    title: "Services",
    description:
      "Specialised manufacturing and industrial support across the electro-optical product lifecycle, from precision manufacturing and technology localisation to long-term sustenance.",
  },
  hero: {
    eyebrow: "OUR SERVICES",
    headline: "From Technology to Trusted Production",
    lead: "Specialised manufacturing and industrial support across the electro-optical product lifecycle, from precision manufacturing and technology localisation to long-term sustenance.",
  },
  engagement: {
    eyebrow: "Our Engagement Models",
    headline: "Built Around Your Requirements.",
    items: [
      {
        code: "01 · EXECUTE",
        title: "Build-to-Print Manufacturing",
        body: "Precision manufacturing, assembly, integration and testing against approved product designs, technical specifications and defined acceptance criteria.",
      },
      {
        code: "02 · ESTABLISH",
        title: "Technology Transfer & Indigenisation",
        body: "Structured technology transfer, manufacturing process localisation and progressive indigenisation of advanced electro-optical technologies.",
      },
      {
        code: "03 · SUSTAIN",
        title: "Repair & Lifecycle Support",
        body: "Specialised repair, refurbishment, calibration and technical support for long-term product reliability and serviceability.",
      },
    ],
  },
  stages: {
    eyebrow: "OUR SERVICES",
    headline: "Precision at Every Stage",
    items: [
      {
        code: "01. BUILT-TO-PRINT MANUFACTURING",
        body: "Manufacturing to approved designs, drawings and specifications.",
      },
      {
        code: "02. PRECISION OPTICAL ASSEMBLY",
        body: "Optical assembly, lens integration, alignment and calibration.",
      },
      {
        code: "03. MECHANICAL MANUFACTURING",
        body: "Precision components and opto-mechanical assembly.",
      },
      {
        code: "04. ELECTRONICS INTEGRATION",
        body: "PCB integration, wiring harnesses and electronic subsystems.",
      },
      {
        code: "05. ASSEMBLY, INTEGRATION & TESTING",
        body: "System integration, inspection and performance validation.",
      },
    ],
  },
  quality: {
    eyebrow: "Quality & Execution",
    headline: "From Specification to Acceptance.",
    intro:
      "A structured Build-to-Print manufacturing framework governed by technical specifications, quality controls and defined acceptance criteria.",
    steps: [
      {
        code: "01 · DEFINE",
        body: "Design authority, approved drawings, product specifications and acceptance criteria.",
      },
      {
        code: "02 · INDUSTRIALISE",
        body: "Tooling, component procurement and production readiness.",
      },
      {
        code: "03 · BUILD",
        body: "Precision manufacturing, optical alignment, mechanical assembly and electronics integration.",
      },
      {
        code: "04 · VERIFY",
        body: "Quality inspection, performance validation and environmental testing.",
      },
      {
        code: "05 · ACCEPT",
        body: "Production records, configuration control, traceability and documentation release.",
      },
    ],
  },
  closing: {
    headline: "Your Technology. Our Manufacturing Expertise.",
    body: "Engage with us across precision manufacturing, technology localisation and long-term industrial partnerships.",
    primaryCta: { label: "Discuss Your Requirements", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Schedule a Facility Visit", href: "/facility" } satisfies Cta,
  },
} as const;
