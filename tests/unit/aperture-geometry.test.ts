import { bladeTransform } from "@/components/visuals/aperture-geometry";

describe("bladeTransform", () => {
  it("closed blades meet at the centre", () => {
    for (let i = 0; i < 8; i++) expect(bladeTransform(i, 8, 0).translate).toBe(0);
  });

  it("open blades clear the opening", () => {
    expect(bladeTransform(0, 8, 1).translate).toBeGreaterThanOrEqual(100);
  });

  it("blades are evenly spaced", () => {
    expect(bladeTransform(1, 8, 0.5).rotate - bladeTransform(0, 8, 0.5).rotate).toBe(45);
  });

  it("openness is clamped", () => {
    expect(bladeTransform(3, 8, 1.5)).toEqual(bladeTransform(3, 8, 1));
    expect(bladeTransform(3, 8, -1)).toEqual(bladeTransform(3, 8, 0));
  });
});
