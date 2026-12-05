// @vitest-environment jsdom
import { isMotionViewport, prefersReducedMotion } from "@/lib/motion";

const stubMatchMedia = (matches: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({ matches, media: query, addEventListener() {}, removeEventListener() {} }));

afterEach(() => vi.unstubAllGlobals());

describe("motion helpers", () => {
  it("prefersReducedMotion reads the media query", () => {
    stubMatchMedia(true);
    expect(prefersReducedMotion()).toBe(true);
    stubMatchMedia(false);
    expect(prefersReducedMotion()).toBe(false);
  });

  it("isMotionViewport is false below 768px", () => {
    vi.stubGlobal("innerWidth", 767);
    expect(isMotionViewport()).toBe(false);
    vi.stubGlobal("innerWidth", 768);
    expect(isMotionViewport()).toBe(true);
  });
});
