export type FacilityImage = "ess-chamber" | "optical-assembly" | "test-kit" | "measuring-machine" | "optical-table-wide";

/**
 * Cropped from the client's facility collage by scripts/crop-facility.mjs.
 * Names say what each photo shows. None of the supplied photos is known to show
 * the cleanroom or the integration area; ask the client before pairing them.
 */
export const FACILITY_IMAGES: Record<FacilityImage, { src: string; width: number; height: number; alt: string }> = {
  "ess-chamber": { src: "/images/facility/ess-chamber.webp", width: 875, height: 1562, alt: "Environmental test chamber at the NEXR facility" },
  "optical-assembly": { src: "/images/facility/optical-assembly.webp", width: 909, height: 828, alt: "Stereo microscope and optical inspection instrument on an optical table" },
  "test-kit": { src: "/images/facility/test-kit.webp", width: 862, height: 828, alt: "Portable test kit and microscope on an inspection bench" },
  "measuring-machine": { src: "/images/facility/measuring-machine.webp", width: 761, height: 729, alt: "CNC vision measuring machine at the NEXR facility" },
  "optical-table-wide": { src: "/images/facility/optical-table-wide.webp", width: 1009, height: 729, alt: "Wide view of the optical table" },
};

/** Homepage mosaic: photos with the facility highlight (1-based, client order) each one illustrates. */
export const MOSAIC: { image: FacilityImage; highlight: number }[] = [
  { image: "optical-assembly", highlight: 2 },
  { image: "ess-chamber", highlight: 4 },
  { image: "measuring-machine", highlight: 5 },
  { image: "test-kit", highlight: 5 },
];
