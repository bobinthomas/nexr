import type { Cta } from "../types";

export type Leader = {
  name: string;
  role: string;
  organisation?: string;
  tagline?: string;
  bio: string;
};

export type Parent = { name: "netrX Systems" | "Rayonix"; focus: string; body: string };

export const ABOUT = {
  meta: {
    title: "Company",
    description:
      "neXr Optronics brings together global technology access and Indian manufacturing expertise to advance precision electro-optics.",
  },

  hero: {
    eyebrow: "COMPANY",
    headline: "Building India's Security & Surveillance Electro-Optics Capabilities.",
    lead: "neXr Optronics brings together global technology access and Indian manufacturing expertise to advance precision electro-optics.",
    body: [
      "To bring world-class electro-optics technologies to India, manufacture them locally and strengthen domestic capabilities through progressive localisation.",
    ],
  },

  foundation: {
    eyebrow: "The Strength of Two",
    headline: "The Strength of Two.",
    intro: "A joint venture between netrX Systems and Rayonix, combining complementary strengths.",
    parents: [
      {
        name: "netrX Systems",
        focus: "Defence-Market Experience & Strategic Partnerships",
        body: "Defence-market experience, global technology relationships and strategic partnerships.",
      },
      {
        name: "Rayonix",
        focus: "Electro-Optics Expertise & Manufacturing",
        body: "Specialised electro-optics expertise, manufacturing capabilities and assembly, integration and testing.",
      },
    ] satisfies [Parent, Parent],
    closing: "A joint venture between netrX Systems and Rayonix, combining complementary strengths.",
  },

  vision: {
    title: "Our Purpose",
    body: "To bring world-class electro-optics technologies to India, manufacture them locally and strengthen domestic capabilities through progressive localisation.",
  },

  mission: {
    title: "Our Approach",
    body: "Global Technology Partnerships · Indian Manufacturing · Precision Assembly & Integration · Progressive Localisation.",
    items: [
      "Global Technology Partnerships",
      "Indian Manufacturing",
      "Precision Assembly & Integration",
      "Progressive Localisation",
    ],
    cta: { label: "Explore Our Manufacturing Capabilities", href: "/manufacturing" } satisfies Cta,
  },

  storytelling: {
    label: "03 / Capability in Practice",
    frames: [
      {
        index: "01",
        tag: "PRECISION INFRASTRUCTURE",
        title: "Controlled Optical Environments",
        caption: "Controlled optical assembly environments engineered for sub-micron alignment and repeatability.",
        image: "/images/facility/optical-table-wide.webp",
      },
      {
        index: "02",
        tag: "SYSTEM INTEGRATION",
        title: "Unified Electro-Optical Builds",
        caption: "Optical, mechanical and electronic subsystems unified into mission-ready architectures.",
        image: "/images/facility/optical-assembly.webp",
      },
      {
        index: "03",
        tag: "ENVIRONMENTAL VALIDATION",
        title: "In-House Stress Screening",
        caption: "In-house stress screening and qualification verifying performance under extreme conditions.",
        image: "/images/facility/ess-chamber.webp",
      },
    ],
  },

  gallery: {
    label: "04 / Infrastructure & Systems",
    headline: "Built Around Precision.",
    cards: [
      {
        index: "01",
        title: "Tactical Electro-Optics",
        aspect: "aspect-[4/5]",
        widthClass: "w-[78vw] sm:w-[44vw] lg:w-[28vw]",
        image: "/images/v2/product-1.webp",
      },
      {
        index: "02",
        title: "Optical Metrology",
        aspect: "aspect-[16/10]",
        widthClass: "w-[84vw] sm:w-[56vw] lg:w-[38vw]",
        image: "/images/facility/measuring-machine.webp",
      },
      {
        index: "03",
        title: "Surveillance & Multispectral",
        aspect: "aspect-[3/4]",
        widthClass: "w-[76vw] sm:w-[42vw] lg:w-[26vw]",
        image: "/images/v2/product-3.webp",
      },
      {
        index: "04",
        title: "Qualification & Test Kits",
        aspect: "aspect-[5/4]",
        widthClass: "w-[82vw] sm:w-[50vw] lg:w-[34vw]",
        image: "/images/facility/test-kit.webp",
      },
    ],
  },

  principles: {
    eyebrow: "Our Principles",
    headline: "Real Infrastructure. Real People.",
    intro: "We believe capability is demonstrated through infrastructure, expertise and execution.",
    items: [
      { title: "Technical Excellence", body: "Precision without compromise." },
      { title: "Industrial Ownership", body: "Building enduring capabilities within India." },
      { title: "Integrity", body: "Accountability in every engagement." },
      { title: "Collaboration", body: "Shared expertise. Collective progress." },
    ],
  },

  leadership: {
    eyebrow: "PEOPLE",
    headline: "Real People. Real Expertise.",
    intro:
      "The leadership and specialists behind neXr, bringing together strategic vision, technical knowledge and experience in security and surveillance electro-optics.",
    groups: [
      {
        title: "01. Strategic Leadership",
        subtitle: "Driving the Vision Forward.",
        leaders: [
          {
            name: "Sagar Mehta",
            role: "Founder & CEO – netrX Systems",
            organisation: "netrX Systems",
            bio: "Vision That Moves Forward",
          },
          {
            name: "Amar Kothari",
            role: "Co-Founder & CFO – netrX Systems",
            organisation: "netrX Systems",
            bio: "Strategy Meets Stability",
          },
          {
            name: "Ravi Janarthanan",
            role: "Founder – Rayonix",
            organisation: "Rayonix",
            bio: "Partnerships That Create Possibilities",
          },
          {
            name: "Amit Pande",
            role: "Co-Founder & Managing Director – Rayonix",
            organisation: "Rayonix",
            bio: "Turning Vision Into Action",
          },
        ] satisfies Leader[],
      },
      {
        title: "02. Technical Leadership",
        subtitle: "Expertise Behind Every Capability.",
        leaders: [
          {
            name: "Manoj Gaur",
            role: "35+ Years | Ordnance Group, Dehradun",
            bio: "Precision Built on Experience",
          },
          {
            name: "Sunil Verma",
            role: "30+ Years | BEL | Alpha Systems | Reliance Defence",
            bio: "Expertise in Every Detail",
          },
        ] satisfies Leader[],
      },
      {
        title: "03. Advisors & Mentors",
        subtitle: "Guided by Experience.",
        leaders: [
          {
            name: "Lt. Gen. A. K. Choudhary",
            role: "PVSM, AVSM**, SM, VSM (Retd.) · Mentor & Chief Advisor",
            bio: "Leadership That Guides the Future",
          },
          {
            name: "Col. Arney Chitkara",
            role: "(Retd.) · Strategic Advisor",
            bio: "Strategic Insight. Stronger Direction.",
          },
        ] satisfies Leader[],
      },
    ],
    closing: {
      headline: "Experience That Drives Progress.",
      body: "A collective commitment to advancing India's security and surveillance electro-optics ecosystem.",
      cta: { label: "Connect With Our Team", href: "/partner" } satisfies Cta,
    },
  },

  cta: {
    headline: "Experience That Drives Progress.",
    body: "A collective commitment to advancing India's security and surveillance electro-optics ecosystem.",
    primaryCta: { label: "Explore Our Manufacturing Capabilities", href: "/manufacturing" } satisfies Cta,
    secondaryCta: { label: "Connect With Our Team", href: "/partner" } satisfies Cta,
  },
} as const;
