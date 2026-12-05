import { CAPABILITIES } from "@/content/pages/capabilities";
import { ECOSYSTEM } from "@/content/pages/ecosystem";
import { FACILITY } from "@/content/pages/facility";

const all = JSON.stringify({ CAPABILITIES, ECOSYSTEM, FACILITY });

describe("inner copy stays within the client's claims", () => {
  it("does not say who owns the design", () => {
    expect(all).not.toMatch(/owns the design/i);
  });

  it("does not turn EO expertise into named facility areas", () => {
    const optical = FACILITY.highlights.find((h) => h.title === "Optical Assembly Areas")!;
    expect(optical.body).not.toMatch(/collimation|boresight/i);
  });

  it("states localisation as an aim, not a fact", () => {
    const loc = ECOSYSTEM.stages.items.find((s) => s.title === "PROGRESSIVE LOCALISATION")!;
    expect(loc.detail).toMatch(/\baim\b/i);
    const step = ECOSYSTEM.working.steps.find((s) => s.title === "BUILD AND LOCALISE")!;
    expect(step.body).toMatch(/\baim\b/i);
  });
});
