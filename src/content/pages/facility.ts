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
    headline: "Purpose-Built for Precision.",
    lead: "A dedicated electro-optical manufacturing facility in Mahape, Navi Mumbai, designed for precision assembly, system integration, testing and validation.",
  },
  glance: {
    eyebrow: "Infrastructure at a Glance",
    headline: "The Infrastructure Behind Our Capabilities.",
    items: [
      { metric: "10,000 Sq. Ft.", label: "Dedicated Manufacturing Facility" },
      { metric: "2,200 Sq. Ft.", label: "Reserved for Capacity Expansion" },
      { metric: "1,200 Sq. Ft.", label: "Controlled Cleanroom Area" },
      { metric: "ISO Class 7 & 8", label: "Cleanroom Infrastructure" },
      { metric: "In-House ESS", label: "Environmental Stress Screening Facility" },
    ],
  },
  cleanroom: {
    eyebrow: "Controlled Manufacturing Environments",
    headline: "Precision in a Controlled Environment.",
    body: "Dedicated cleanroom infrastructure for optical assembly, electronics integration and contamination-sensitive manufacturing processes.",
    items: [
      { code: "01 · CONTROLLED ACCESS", body: "Airlock and air-shower provisions for controlled entry." },
      { code: "02 · ESD-AWARE ENVIRONMENTS", body: "Dedicated work zones for sensitive electronic assemblies." },
      { code: "03 · CONTAMINATION MANAGEMENT", body: "Controlled environments for precision optical assembly." },
      { code: "04 · PROCESS REPEATABILITY", body: "Product-specific manufacturing and process controls." },
    ],
  },
  ait: {
    eyebrow: "Manufacturing & AIT Infrastructure",
    headline: "Infrastructure Designed for Execution.",
    body: "Specialised manufacturing environments supporting optical, mechanical and electronic assemblies across multiple electro-optical product architectures.",
    items: [
      { number: "01", title: "Precision Optical Assembly" },
      { number: "02", title: "Optomechanical Manufacturing" },
      { number: "03", title: "Electronics Integration" },
      { number: "04", title: "Optical Alignment & Calibration" },
      { number: "05", title: "System Assembly & Integration" },
    ],
  },
  testing: {
    eyebrow: "Environmental Testing & Validation",
    headline: "Engineered to Perform. Tested to Endure.",
    body: "Dedicated in-house infrastructure for Environmental Stress Screening (ESS), environmental testing and performance validation.",
    items: [
      { code: "01 · TEMPERATURE", body: "Exposure under specified temperature profiles." },
      { code: "02 · HUMIDITY", body: "Environmental endurance evaluation." },
      { code: "03 · THERMAL SHOCK", body: "Assessment under rapid temperature variations." },
      { code: "04 · VIBRATION & BUMP", body: "Mechanical robustness evaluation." },
      { code: "05 · RAIN", body: "Ingress-related evaluation." },
      { code: "06 · SALT SPRAY", body: "Corrosion-related environmental exposure." },
    ],
  },
  gallery: {
    eyebrow: "Facility Gallery",
    headline: "A Closer Look at Our Infrastructure.",
    items: [
      { caption: "Manufacturing Facility", image: "/images/facility/optical-table-wide.webp" },
      { caption: "Controlled Cleanrooms", image: "/images/facility/optical-assembly.webp" },
      { caption: "Optical Assembly Workstations", image: "/images/facility/test-kit.webp" },
      { caption: "Electronics Integration", image: "/images/facility/measuring-machine.webp" },
      { caption: "Testing & Validation Infrastructure", image: "/images/facility/ess-chamber.webp" },
    ],
  },
  closing: {
    headline: "Experience neXr. See Precision in Action.",
    body: "Meet our specialists, explore our manufacturing infrastructure and discuss your programme requirements.",
    primaryCta: { label: "Schedule a Facility Visit", href: "/partner" },
    secondaryCta: { label: "Connect With Us", href: "/partner" },
  },
} as const;
