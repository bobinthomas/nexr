import { contrastRatio } from "@/lib/contrast";
import { tokens } from "@/lib/tokens";

describe("colour tokens", () => {
  it("text tokens pass AA on canvas and panel", () => {
    for (const fg of ["textPrimary", "textSecondary", "textMuted", "accentBright", "danger"] as const)
      for (const bg of ["canvas", "panel"] as const)
        expect(contrastRatio(tokens.colors[fg], tokens.colors[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it("white text passes AA on the accent fill", () => {
    expect(contrastRatio("#FFFFFF", tokens.colors.accent)).toBeGreaterThanOrEqual(4.5);
  });

  it("matches the WCAG formula", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 1);
  });
});
