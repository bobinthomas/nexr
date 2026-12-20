import type { Cta } from "../types";

export type Leader = {
  name: string;
  role: string;
  organisation?: string;
  tagline?: string;
  bio: string;
  image?: string;
};

export type Parent = { name: "netrX Systems" | "Rayonix"; focus: string; body: string };

export const ABOUT = {
  meta: {
    title: "Company",
    description:
      "As intelligent sensing and autonomous systems redefine the defence, safety and security landscape, neXr Optronics specialises in Build-to-Print manufacturing of advanced electro-optical systems and subsystems.",
  },

  hero: {
    eyebrow: "Who We Are",
    headline: "Electro-Optics for the AI Era.",
    lead: "As intelligent sensing and autonomous systems redefine the defence, safety and security landscape, electro-optics remains fundamental to how these systems perceive the physical world.",
    body: [
      "neXr Optronics was established to strengthen India's industrial capability in this evolving domain. Specialising in Build-to-Print manufacturing of advanced electro-optical systems and subsystems, we serve OEMs, platform developers and product owners.",
    ],
  },

  foundation: {
    eyebrow: "Our Foundation",
    headline: "Two Organisations. One Shared Vision.",
    intro: "neXr Optronics brings together the complementary strengths of netrX Systems and Rayonix.",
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

  storytelling: {
    label: "03 / Capability in Practice",
    frames: [
      {
        index: "01",
        tag: "PRECISION INFRASTRUCTURE",
        title: "Controlled Optical Environments",
        caption: "Controlled optical assembly environments engineered for sub-micron alignment and repeatability.",
        image: "/images/v2/products/surveillance-day-night.webp",
      },
      {
        index: "02",
        tag: "SYSTEM INTEGRATION",
        title: "Unified Electro-Optical Builds",
        caption: "Optical, mechanical and electronic subsystems unified into mission-ready architectures.",
        image: "/images/v2/products/payloads-daylight.webp",
      },
      {
        index: "03",
        tag: "ENVIRONMENTAL VALIDATION",
        title: "In-House Stress Screening",
        caption: "In-house stress screening and qualification verifying performance under extreme conditions.",
        image: "/images/v2/products/surveillance-thermal.webp",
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
        image: "/images/v2/products/tactical-weapon-mounted.webp",
      },
      {
        index: "02",
        title: "Night Vision Optics",
        aspect: "aspect-[16/10]",
        widthClass: "w-[84vw] sm:w-[56vw] lg:w-[38vw]",
        image: "/images/v2/products/tactical-nv-binoculars.webp",
      },
      {
        index: "03",
        title: "Surveillance & Multispectral",
        aspect: "aspect-[3/4]",
        widthClass: "w-[76vw] sm:w-[42vw] lg:w-[26vw]",
        image: "/images/v2/products/surveillance-multispectral.webp",
      },
      {
        index: "04",
        title: "Airborne EO/IR Payloads",
        aspect: "aspect-[5/4]",
        widthClass: "w-[82vw] sm:w-[50vw] lg:w-[34vw]",
        image: "/images/v2/products/payloads-eo-ir.webp",
      },
    ],
  },

  principles: {
    eyebrow: "Commitment to Excellence",
    headline: "Commitment to Excellence.",
    intro: "The principles guiding every programme, partnership and precision build.",
    items: [
      { title: "Technical Integrity", body: "Engineering discipline and accountability in every undertaking." },
      { title: "Customer Centricity", body: "Customer requirements at the centre of every engagement." },
      { title: "Operational Excellence", body: "A commitment to quality, consistency and reliability." },
      { title: "Progressive Indigenisation", body: "Long-term development of domestic industrial capabilities and specialist expertise." },
    ],
  },

  leadershipTeaser: {
    headline: "Leadership With an Industry Perspective.",
    body: "Our leadership brings together decades of experience in electro-optical engineering, industrial manufacturing and defence strategy, with a shared commitment to advancing India's indigenous capabilities.",
    cta: { label: "Meet Our Leadership", href: "/people" } satisfies Cta,
  },

  leadership: {
    eyebrow: "PEOPLE",
    headline: "Real People. Real Expertise.",
    intro:
      "The leadership and specialists behind neXr, bringing together strategic vision, technical knowledge and experience in security and surveillance electro-optics.",
    groups: [
      {
        title: "Strategic & Business Leadership",
        subtitle: "Driving the Vision Forward.",
        leaders: [
          {
            name: "Ravi Janarthanan",
            role: "Founder",
            organisation: "Rayonix",
            bio: "35+ years of entrepreneurial experience, with a focus on defence technology innovation, strategic investments, technology-led enterprises and advancing indigenous defence capabilities.",
            image: "/images/v2/people/ravi-janarthanan.webp",
          },
          {
            name: "Amit Pande",
            role: "Co-Founder & Managing Director",
            organisation: "Rayonix",
            bio: "30+ years of experience in the defence industry, with expertise in corporate strategy, business execution, strategic partnerships and the development of integrated defence capabilities.",
            image: "/images/v2/people/amit-pande.webp",
          },
          {
            name: "Sagar Mehta",
            role: "15+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Entrepreneur and international business leader with expertise in commercial strategy, global market development, strategic partnerships and institutional business development.",
            image: "/images/v2/people/sagar-mehta.webp",
          },
          {
            name: "Amar Kothari",
            role: "15+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Entrepreneur and business leader specialising in financial strategy, supply-chain management, production management and industrial operations.",
            image: "/images/v2/people/amar-kothari.webp",
          },
        ] satisfies Leader[],
      },
      {
        title: "Technical & Engineering Leadership",
        subtitle: "Expertise Behind Every Capability.",
        leaders: [
          {
            name: "Manoj Gaur",
            role: "35+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Veteran electro-optics professional with extensive expertise in precision optics, product engineering, manufacturing, qualification and the complete lifecycle of advanced electro-optical systems.",
            image: "/images/v2/people/manoj-gaur.webp",
          },
          {
            name: "Sunil Verma",
            role: "30+ Years of Experience",
            organisation: "netrX Systems",
            bio: "Electro-optics specialist with extensive experience in opto-mechanical engineering, assembly, integration and testing infrastructure, product qualification and industrialisation.",
            image: "/images/v2/people/sunil-verma.webp",
          },
        ] satisfies Leader[],
      },
      {
        title: "Advisors & Mentors",
        subtitle: "Guided by Experience.",
        leaders: [
          {
            name: "Lt. Gen. A. K. Choudhary",
            role: "PVSM, AVSM**, SM, VSM (Retd.) · Mentor & Chief Advisor",
            bio: "Leadership That Guides the Future",
            image: "/images/v2/people/ak-choudhary.webp",
          },
          {
            name: "Col. Arney Chitkara",
            role: "(Retd.) · Strategic Advisor",
            bio: "Strategic Insight. Stronger Direction.",
            image: "/images/v2/people/arney-chitkara.webp",
          },
        ] satisfies Leader[],
      },
    ],
    closing: {
      headline: "Connect With Our Team.",
      body: "Engage with our leadership and specialists across defence electro-optics manufacturing and partnerships.",
      cta: { label: "Contact Us", href: "/partner" } satisfies Cta,
    },
  },

  cta: {
    headline: "Leadership With an Industry Perspective.",
    body: "Our leadership brings together decades of experience in electro-optical engineering, industrial manufacturing and defence strategy, with a shared commitment to advancing India's indigenous capabilities.",
    primaryCta: { label: "Meet Our Leadership", href: "/people" } satisfies Cta,
    secondaryCta: { label: "Contact Us", href: "/partner" } satisfies Cta,
  },
} as const;
