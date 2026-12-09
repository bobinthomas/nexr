/**
 * About page (v2 design). Copy is the client's, word for word, from the Google Doc
 * "neXr - Website Shreni", Company section. Do not rewrite it.
 */
import type { Cta } from "../types";

export type Leader = {
  name: string;
  /** First part of the client's role line, e.g. "Founder" or "35+ Years of Experience". */
  role: string;
  organisation: "netrX Systems" | "Rayonix";
  bio: string;
};

export type Parent = { name: "netrX Systems" | "Rayonix"; focus: string; body: string };

export const ABOUT = {
  meta: {
    title: "About",
    description:
      "neXr Optronics is an Indian defence optronics company specialising in advanced electro-optical systems and precision manufacturing, established as a joint venture between netrX Systems and Rayonix.",
  },

  hero: {
    eyebrow: "About Us",
    headline: "Engineering India's Electro-Optical Future.",
    lead: "We are an Indian defence optronics company specialising in advanced electro-optical systems and precision manufacturing.",
    body: [
      "Established as a joint venture between netrX Systems and Rayonix, we bring together decades of domain expertise, global technology partnerships and specialised manufacturing capabilities.",
      "Our integrated capabilities span Build-to-Print manufacturing, assembly, integration, testing and technology localisation, enabling the industrialisation of advanced electro-optical systems in India.",
      "With precision at our core, we are committed to strengthening India's technological self-reliance in critical defence technologies.",
    ],
  },

  foundation: {
    eyebrow: "Our Foundation",
    headline: "Two Organisations. One Strategic Vision.",
    parents: [
      {
        name: "netrX Systems",
        focus: "Engineering & Manufacturing",
        body: "Specialised expertise in electro-optical engineering, precision manufacturing and the industrialisation of optical systems, backed by decades of technical experience.",
      },
      {
        name: "Rayonix",
        focus: "Defence Technology & Strategic Partnerships",
        body: "Defence deep-technology expertise encompassing advanced sensing technologies, integrated defence systems and international technology collaborations.",
      },
    ] satisfies [Parent, Parent],
    closing: "Together, we are establishing a specialised industrial ecosystem for advanced defence electro-optics in India.",
  },

  vision: {
    title: "Our Vision",
    body: "To establish India as a globally competitive manufacturing hub for advanced defence electro-optical technologies.",
  },

  mission: {
    title: "Our Mission",
    body: "To advance indigenous manufacturing capabilities through engineering excellence, strategic technology collaboration and progressive indigenisation.",
  },

  leadership: {
    eyebrow: "Our Leadership",
    headline: "Built on Expertise. Driven by Excellence.",
    intro:
      "Our leadership brings together decades of technical mastery, entrepreneurial excellence and industrial execution, united by a shared vision for India's electro-optical ecosystem.",
    groups: [
      {
        title: "Strategic & Business Leadership",
        leaders: [
          {
            name: "Ravi Janarthanan",
            role: "Founder",
            organisation: "Rayonix",
            bio: "Entrepreneur, defence technology innovator and investor focused on building technology-led businesses, strategic partnerships and indigenous defence capabilities.",
          },
          {
            name: "Amit Pande",
            role: "Co-Founder & Managing Director",
            organisation: "Rayonix",
            bio: "Defence industry leader with expertise in corporate strategy, business execution, strategic collaboration and the development of integrated defence capabilities.",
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
    headline: "Let's Build What's Next.",
    body: "From specialised manufacturing to strategic technology partnerships, let's explore what we can achieve together.",
    primaryCta: { label: "Connect With neXr", href: "/partner" } satisfies Cta,
    secondaryCta: { label: "Partner With Us", href: "/partner" } satisfies Cta,
  },
} as const;
