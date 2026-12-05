export type FacilityImage = "ess-chamber" | "optical-assembly" | "testing-inspection" | "mechanical-integration" | "cleanroom";

/** Cropped from the client's facility collage by scripts/crop-facility.mjs. */
export const FACILITY_IMAGES: Record<FacilityImage, { src: string; width: number; height: number; alt: string }> = {
  "ess-chamber": { src: "/images/facility/ess-chamber.webp", width: 875, height: 1562, alt: "Environmental test chamber at the NEXR facility" },
  "optical-assembly": { src: "/images/facility/optical-assembly.webp", width: 909, height: 828, alt: "Stereo microscope and optical inspection instrument on an optical table" },
  "testing-inspection": { src: "/images/facility/testing-inspection.webp", width: 862, height: 828, alt: "Portable test kit and microscope on an inspection bench" },
  "mechanical-integration": { src: "/images/facility/mechanical-integration.webp", width: 761, height: 729, alt: "CNC vision measuring machine in the integration area" },
  cleanroom: { src: "/images/facility/cleanroom.webp", width: 1009, height: 729, alt: "Optical table in the controlled assembly room" },
};

/** Facility highlights in the client's order, each with the photo that shows it. */
export const HIGHLIGHT_IMAGES: FacilityImage[] = ["cleanroom", "optical-assembly", "mechanical-integration", "ess-chamber", "testing-inspection"];
