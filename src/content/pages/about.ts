/**
 * Company / About page (v2/v3 design). Copy from Google Doc tab "Company" (t.ps8ws3yhts6o).
 */
import type { Cta } from "../types";

export type Leader = {
  name: string;
  role: string;
  organisation?: "netrX Systems" | "Rayonix";
  bio: string;
};

export type Parent = { name: "netrX Systems" | "Rayonix"; focus: string; body: string };

export const ABOUT = {
  meta: {
    title: "Company",
    description:
      "neXr is an Indian defence optronics company specialising in advanced electro-optical systems, precision engineering and manufacturing.",
  },

  hero: {
    eyebrow: "Who We Are",
    headline: "Engineering India's Electro-Optical Future.",
    lead: "neXr is an Indian defence optronics company specialising in advanced electro-optical systems, precision engineering and manufacturing.",
    body: [
      "Our capabilities extend across product engineering, specialised manufacturing, system integration and the industrialisation of critical defence technologies.",
    ],
  },

  foundation: {
    eyebrow: "Our Foundation",
    headline: "Two Organisations. One Strategic Vision.",
    parents: [
      {
        name: "netrX Systems",
        focus: "Electro-Optical Engineering & Manufacturing",
        body: "Domain expertise in electro-optical engineering, precision manufacturing and system industrialisation.",
      },
      {
        name: "Rayonix",
        focus: "Defence Technology & Strategy",
        body: "Defence domain expertise, international technology partnerships and strategic market access.",
      },
    ] satisfies [Parent, Parent],
    closing: "neXr Optronics brings together the complementary strengths of netrX Systems and Rayonix.",
  },

  vision: {
    title: "Our Vision",
    body: "A globally recognised Indian enterprise at the forefront of defence optronics and advanced electro-optical manufacturing.",
  },

  mission: {
    title: "Our Purpose",
    body: "Advancing India's technological sovereignty in critical electro-optical systems through indigenous engineering and specialised manufacturing.",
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
    eyebrow: "Leadership",
    headline: "Experience That Shapes Capability.",
    intro: "An intersection of defence expertise, engineering excellence and industrial leadership.",
    groups: [
      {
        title: "Strategic & Business Leadership",
        leaders: [
          {
            name: "Ravi Janarthanan",
            role: "Founder",
            organisation: "Rayonix",
            bio: "35+ years of entrepreneurial experience, with a focus on defence technology innovation, strategic investments, technology-led enterprises and advancing indigenous defence capabilities.",
          },
          {
            name: "Amit Pande",
            role: "Co-Founder & Managing Director",
            organisation: "Rayonix",
            bio: "30+ years of experience in the defence industry, with expertise in corporate strategy, business execution, strategic partnerships and the development of integrated defence capabilities.",
          },
          {
            name: "Sagar Mehta",
            role: "15+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Entrepreneur and international business leader with expertise in commercial strategy, global market development, strategic partnerships and institutional business development.",
          },
          {
            name: "Amar Kothari",
            role: "15+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Entrepreneur and business leader specialising in financial strategy, supply-chain management, production management and industrial operations.",
          },
        ] satisfies Leader[],
      },
      {
        title: "Technical & Engineering Leadership",
        leaders: [
          {
            name: "Manoj Gaur",
            role: "35+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Veteran electro-optics professional with extensive expertise in precision optics, product engineering, manufacturing, qualification and the complete lifecycle of advanced electro-optical systems.",
          },
          {
            name: "Sunil Verma",
            role: "30+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Electro-optics specialist with extensive experience in opto-mechanical engineering, assembly, integration and testing infrastructure, product qualification and industrialisation.",
          },
        ] satisfies Leader[],
      },
    ],
  },

  cta: {
    headline: "Built on Expertise. Driven by Possibility.",
    body: "Explore our engagement models across products, manufacturing and technology partnerships.",
    primaryCta: { label: "Explore Engagement Models", href: "/v3" } satisfies Cta,
    secondaryCta: { label: "Connect With Us", href: "/partner" } satisfies Cta,
  },
} as const;
