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

  it("v2 light, silver and dark-slate tokens pass AA", () => {
    for (const fg of ["inkPrimary", "inkSecondary", "inkMuted", "accentInk"] as const)
      for (const bg of ["studioLight", "studioCard", "studioSilverBottom"] as const)
        expect(contrastRatio(tokens.colors[fg], tokens.colors[bg])).toBeGreaterThanOrEqual(4.5);

    expect(contrastRatio(tokens.colors.inkPrimary, tokens.colors.accentIce)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(tokens.colors.textPrimary, tokens.colors.slateDark)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(tokens.colors.textSecondary, tokens.colors.slateDark)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(tokens.colors.inkPrimary, tokens.colors.accentBright)).toBeGreaterThanOrEqual(4.5);
    for (const grad of ["gradMid", "gradEnd"] as const)
      expect(contrastRatio(tokens.colors[grad], tokens.colors.studioLight)).toBeGreaterThanOrEqual(3.0);
  });
});
