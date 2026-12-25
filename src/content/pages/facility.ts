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
  meta: {
    title: "Infrastructure",
    description:
      "A dedicated industrial environment equipped for electro-optical assembly, integration and testing in Mahape, Navi Mumbai.",
  },
  hero: {
    eyebrow: "INFRASTRUCTURE",
    headline: "Purpose-Built Industrial Environment",
    lead: "A dedicated industrial environment equipped for electro-optical assembly, integration and testing.",
  },
  film: {
    label: "neXr film: the facility and technicians at work in the lab",
  },
  glance: {
    eyebrow: "Our Infrastructure at a Glance",
    headline: "Our Infrastructure at a Glance.",
    items: [
      { metric: "10,000 Sq. Ft.", label: "Designated Facility Area" },
      { metric: "ISO Class 7/8", label: "Cleanroom Areas" },
      { metric: "ESS", label: "Environmental Stress Screening" },
      { metric: "AIT", label: "Assembly, Integration & Testing" },
    ],
  },
  cleanroom: {
    eyebrow: "03. Controlled by Design.",
    headline: "Controlled by Design.",
    body: "Specialised electro-optical assemblies require controlled environmental conditions. Our designated ISO Class 7 and Class 8 cleanrooms provide dedicated environments for sensitive optical and electronic components.",
    items: [
      {
        code: "TEMPERATURE & HUMIDITY CONTROL",
        body: "Stable ambient conditions to support the dimensional stability of optical components and consistency of assembly operations.",
      },
      {
        code: "PARTICULATE & CONTAMINATION MANAGEMENT",
        body: "Controlled cleanroom environments to minimise exposure of sensitive optical surfaces and components to airborne contaminants.",
      },
      {
        code: "CONTROLLED ACCESS",
        body: "Airlock and air-shower entry systems supporting contamination management within designated cleanroom areas.",
      },
      {
        code: "ELECTROSTATIC DISCHARGE PROTECTION",
        body: "ESD-aware workstations and component handling environments for sensitive electronic assemblies.",
      },
    ],
  },
  ait: {
    eyebrow: "04. Dedicated Laboratories & Workspaces.",
    headline: "Dedicated Laboratories & Workspaces.",
    body: "Specialised technical workspaces accommodating the distinct environmental and equipment requirements of electro-optical assemblies.",
    items: [
      {
        number: "01",
        title: "Optical Laboratory",
        body: "Dedicated optical workbenches, alignment and calibration instrumentation within controlled assembly environments.",
      },
      {
        number: "02",
        title: "Mechanical Laboratory",
        body: "Designated workspaces for mechanical components, dimensional inspection and opto-mechanical assemblies.",
      },
      {
        number: "03",
        title: "Electronics Laboratory",
        body: "Dedicated electronics workstations incorporating electrostatic protection and inspection infrastructure.",
      },
      {
        number: "04",
        title: "Assembly & Integration Area",
        body: "Designated workspaces for system-level assembly, integration and functional evaluation.",
      },
    ],
  },
  testing: {
    eyebrow: "05. Infrastructure for Environmental Validation.",
    headline: "Infrastructure for Environmental Validation.",
    body: "Dedicated Environmental Stress Screening (ESS) and testing infrastructure to evaluate electro-optical assemblies under specified environmental and mechanical conditions.",
    items: [
      { code: "TEMPERATURE & HUMIDITY", body: "Evaluation under specified thermal and humidity conditions." },
      { code: "THERMAL SHOCK", body: "Evaluation of product integrity under rapid temperature transitions." },
      { code: "VIBRATION & BUMP", body: "Assessment of mechanical robustness under specified vibration and shock conditions." },
      { code: "RAIN TESTING", body: "Evaluation of enclosure integrity under controlled water exposure." },
      { code: "SALT SPRAY", body: "Assessment of resistance to corrosive environmental conditions." },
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
    headline: "Experience neXr.",
    body: "Visit our manufacturing facility in Mahape, Navi Mumbai, and engage with our technical team.",
    primaryCta: { label: "Schedule a Visit", href: "/partner" },
    secondaryCta: { label: "Connect With Us", href: "/partner" },
  },
} as const;
