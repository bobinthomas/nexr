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
