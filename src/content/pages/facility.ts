/**
 * Facility page. Drafted from the client's homepage copy for client review.
 * Rule: no facts beyond docs/content/nexr-homepage-copy.md; missing facts are ph().
 */
import { HOME } from "../home";
import type { FacilityImage } from "../facility-images";
import { ph, type Placeholder } from "../types";

const DETAIL = [
  "A designated controlled cleanroom of 1,200 sq. ft. for work where cleanliness affects optical performance.",
  "Dedicated assembly environments for the optical work inside each system.",
  "Where mechanical manufacturing and electronics integration bring subsystems together into complete systems.",
  "Environmental stress screening, part of verifying that each system performs as specified.",
  "Inspection and performance validation before documentation and approved product release.",
];

/** Photo per highlight. A placeholder where no supplied photo is known to show that area. */
const IMAGES: (FacilityImage | Placeholder)[] = [
  ph("Photo of the controlled cleanroom"),
  "optical-assembly",
  ph("Photo of the mechanical and electronics integration area"),
  "ess-chamber",
  "measuring-machine",
];

export const FACILITY = {
  meta: {
    title: "Facility",
    description: "Our dedicated manufacturing facility in Mahape, Navi Mumbai: controlled cleanroom, optical assembly, integration, environmental stress screening, testing and inspection.",
  },
  hero: {
    eyebrow: "Facility · Mahape, Navi Mumbai",
    title: HOME.facility.headline,
    intro: HOME.facility.body,
  },
  cleanroom: HOME.atAGlance.figures[1],
  highlights: HOME.facility.highlights.map((title, i) => ({ title, body: DETAIL[i], image: IMAGES[i] })),
  quality: {
    eyebrow: "Quality infrastructure",
    title: HOME.quality.closingLine,
    body: [
      "Inspection and performance validation are built into every programme, with environmental stress screening and testing and inspection infrastructure on site.",
      "Each unit moves to documentation and approved product release only once it has been verified.",
    ],
  },
  certifications: {
    eyebrow: "Certifications",
    items: [ph("Certifications held or in progress")],
  },
} as const;

export const FACILITY_V2 = {
  hero: {
    eyebrow: "OUR FACILITY",
    headline: "Built for Precision. Equipped for Performance.",
    lead: "A specialised manufacturing facility bringing defence electro-optics assembly, integration and testing together.",
    primaryCta: { label: "Explore Our Facility", href: "#infrastructure" },
    secondaryCta: { label: "Request a Visit", href: "/partner" },
  },
  overview: {
    eyebrow: "Facility Overview",
    headline: "Where Technology Takes Shape",
    body: "A dedicated manufacturing environment combining advanced infrastructure, specialist equipment and technical expertise to strengthen India's defence electro-optics capabilities.",
  },
  infrastructure: {
    eyebrow: "Infrastructure",
    headline: "Purpose-Built for Precision",
    items: [
      { metric: "10,000 Sq. Ft.", title: "Designated Cleanroom Areas", image: "/images/facility/optical-assembly.webp" },
      { metric: "ISO 7 & 8", title: "Controlled Cleanroom Environments", image: "/images/facility/optical-table-wide.webp" },
      { metric: "ESS", title: "Environmental Stress Screening Facility", image: "/images/facility/ess-chamber.webp" },
      { metric: "AIT", title: "Assembly, Integration & Testing Infrastructure", image: "/images/facility/measuring-machine.webp" },
    ],
    cta: { label: "Explore Our Infrastructure", href: "#capabilities" },
  },
  capabilities: {
    eyebrow: "Manufacturing Capabilities",
    headline: "Precision at Every Stage",
    items: [
      {
        number: "01",
        title: "Optical Assembly",
        body: "Optical integration, alignment and calibration.",
      },
      {
        number: "02",
        title: "Mechanical Manufacturing",
        body: "Precision components and opto-mechanical assembly.",
      },
      {
        number: "03",
        title: "Electronics Integration",
        body: "PCB, wiring harness and system integration.",
      },
    ],
    cta: { label: "Explore Our Capabilities", href: "/capabilities" },
  },
  testing: {
    eyebrow: "Testing & Validation",
    headline: "Engineered to Perform. Tested to Endure.",
    body: "Environmental testing capabilities covering temperature, humidity, thermal shock, vibration, rain and salt spray.",
    image: "/images/facility/test-kit.webp",
  },
  builtToPrint: {
    eyebrow: "Built to Print",
    headline: "From Approved Design to Precision Manufacturing",
    body: "Transforming approved specifications into precision-built systems through controlled assembly, integration, inspection and testing.",
  },
  closing: {
    eyebrow: "Facility Visit",
    headline: "Experience the Capability Behind the Technology",
    body: "Discover our infrastructure, manufacturing expertise and commitment to advancing defence electro-optics in India.",
    audiences: [
      { label: "For Defence Organisations", action: "Discuss Your Requirements", href: "/partner" },
      { label: "For Global Technology Companies", action: "Explore Manufacturing Partnerships", href: "/partner" },
    ],
    cta: { label: "Request a Facility Visit", href: "/partner" },
  },
} as const;
