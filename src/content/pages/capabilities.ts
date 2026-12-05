/**
 * Capabilities page. Drafted from the client's homepage copy for client review.
 * Rule: no facts beyond docs/content/nexr-homepage-copy.md; missing facts are ph().
 */
import { HOME } from "../home";

export const CAPABILITIES = {
  meta: {
    title: "Capabilities",
    description: "Assembly, integration and testing, specialist EO expertise, build-to-print and precision manufacturing for electro-optic systems.",
  },
  hero: { eyebrow: "Capabilities", title: HOME.capabilities.headline, intro: HOME.capabilities.intro },
  items: [
    {
      ...HOME.capabilities.items[0],
      detail: "Optical, mechanical and electronic subsystems are assembled and integrated into complete systems, then checked against defined testing processes.",
      list: ["Optical subsystems", "Mechanical subsystems", "Electronic subsystems", "Defined testing processes"],
    },
    {
      ...HOME.capabilities.items[1],
      detail: "This is the work that makes an electro-optic system perform as designed: aligning, collimating and calibrating its optics.",
      list: ["Optical assembly", "Collimation", "Boresight alignment", "Lens integration", "Calibration"],
    },
    {
      ...HOME.capabilities.items[2],
      detail: "We build what the customer has approved, against their drawings, specifications and acceptance criteria.",
      list: ["Approved drawings", "Specifications", "Defined acceptance criteria"],
    },
    {
      ...HOME.capabilities.items[3],
      detail: "Mechanical manufacturing, optical assembly and electronics integration come together in one dedicated facility for specialised electro-optic systems.",
      list: ["Mechanical manufacturing", "Optical assembly", "Electronics integration"],
    },
  ],
  model: {
    eyebrow: "The build-to-print model",
    title: "FROM APPROVED SPECIFICATIONS TO PRECISION-BUILT SYSTEMS.",
    body: [
      "From approved specifications to precision-built systems, we deliver reliable manufacturing solutions.",
      "The customer owns the design. We take it through five defined stages, from definition to acceptance, so every unit is built to the approved specification and stays fully traceable.",
    ],
  },
  process: {
    eyebrow: HOME.quality.eyebrow,
    title: HOME.quality.headline,
    intro: HOME.quality.intro,
    stages: HOME.quality.stages,
    closingLine: HOME.quality.closingLine,
  },
} as const;
