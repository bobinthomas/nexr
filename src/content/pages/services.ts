import type { Cta } from "../types";

export const SERVICES_V2 = {
  meta: {
    title: "Manufacturing",
    description:
      "Specialised manufacturing capabilities for optical, mechanical and electronic systems supporting security and surveillance applications.",
  },
  hero: {
    eyebrow: "MANUFACTURING",
    headline: "Technology to Trusted Production.",
    lead: "Specialised manufacturing capabilities for optical, mechanical and electronic systems supporting security and surveillance applications.",
  },
  film: {
    label: "neXr film: technicians assembling optical modules in the lab",
  },
  stages: {
    eyebrow: "Precision Manufacturing",
    headline: "Precision Manufacturing. Purpose-Built for Electro-Optics.",
    items: [
      {
        code: "01. MECHANICAL MANUFACTURING",
        title: "Mechanical Manufacturing",
        body: "Precision CNC components and opto-mechanical assemblies.",
      },
      {
        code: "02. PRECISION OPTICAL ASSEMBLY",
        title: "Precision Optical Assembly",
        body: "Optical component assembly, alignment and integration.",
      },
      {
        code: "03. ELECTRONICS INTEGRATION",
        title: "Electronics Integration",
        body: "PCB, electronic component and wiring harness integration.",
      },
      {
        code: "04. ASSEMBLY, INTEGRATION & TESTING",
        title: "Assembly, Integration & Testing",
        body: "System integration, inspection and product-specific validation.",
      },
    ],
  },
  quality: {
    eyebrow: "Industrial Execution",
    headline: "A Structured Approach to Industrial Execution.",
    intro:
      "From design review and industrialisation to verified production release against agreed acceptance criteria.",
    cta: { label: "Explore Our Infrastructure", href: "/infrastructure" } satisfies Cta,
    steps: [
      {
        code: "01 · DEFINE",
        body: "Review of approved drawings, product specifications, design authority and acceptance criteria.",
      },
      {
        code: "02 · INDUSTRIALISE",
        body: "Manufacturing feasibility, process planning, tooling and component procurement.",
      },
      {
        code: "03 · BUILD",
        body: "Precision manufacturing, assembly and system integration.",
      },
      {
        code: "04 · VERIFY",
        body: "Quality inspection, functional testing and performance validation.",
      },
      {
        code: "05 · ACCEPT",
        body: "Configuration control, production documentation and release against agreed acceptance criteria.",
      },
    ],
  },
  engagement: {
    eyebrow: "Working With neXr",
    headline: "Working With neXr",
    items: [
      {
        code: "01",
        title: "Build-to-Print",
        body: "Manufacturing against customer-approved designs, drawings and technical specifications.",
      },
      {
        code: "02",
        title: "Contract Manufacturing",
        body: "Dedicated production capabilities for OEMs and platform developers.",
      },
      {
        code: "03",
        title: "Assembly, Integration & Testing",
        body: "Specialised AIT support for electro-optical systems and subsystems.",
      },
      {
        code: "04",
        title: "Technology Transfer & Localisation",
        body: "Establishing domestic manufacturing through knowledge transfer, industrialisation and progressive indigenisation.",
      },
    ],
  },
  closing: {
    headline: "Discuss Your Manufacturing Requirements.",
    body: "Connect with our engineering and manufacturing specialists to discuss your programme.",
    primaryCta: { label: "Connect With neXr", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Explore Our Infrastructure", href: "/infrastructure" } satisfies Cta,
  },
} as const;
