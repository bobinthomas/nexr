import { test, expect } from "@playwright/test";
import { motionReady, pinRange } from "./motion-helpers";

const SIZES = [
  [1024, 700],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1536, 730],
  [1920, 1080],
] as const;
const HEADER = 72;

test.skip(({ isMobile }) => isMobile, "desktop window sizes");

for (const [w, h] of SIZES) {
  test.describe(`${w}x${h}`, () => {
    test.use({ viewport: { width: w, height: h } });

    test("hero button stays on screen while the hero is held", async ({ page }) => {
      await page.goto("/");
      await motionReady(page);
      const [start, end] = await pinRange(page, "hero");
      for (const y of [start, start + (end - start) / 2, end]) {
        await page.evaluate((y) => window.scrollTo(0, y), y);
        await page.waitForTimeout(400);
        const box = (await page.getByRole("link", { name: "Discover NEXR" }).boundingBox())!;
        expect(box.y + box.height, `button bottom at scrollY ${y}`).toBeLessThanOrEqual(h);
        expect(box.y).toBeGreaterThanOrEqual(HEADER);
      }
    });

    test("every product domain card is fully seen while the rail runs", async ({ page }) => {
      await page.goto("/");
      await motionReady(page);
      const [start, end] = await pinRange(page, "product-domains");
      const seen = new Set<number>();
      for (let i = 0; i <= 8; i++) {
        await page.evaluate((y) => window.scrollTo(0, y), start + ((end - start) * i) / 8);
        await page.waitForTimeout(350);
        const boxes = await page.locator("#product-domains [data-domain-card]").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
        boxes.forEach((b, idx) => {
          const onScreenX = b.right > 0 && b.left < w;
          if (onScreenX) {
            expect(b.bottom, `card ${idx + 1} bottom`).toBeLessThanOrEqual(h);
            expect(b.top, `card ${idx + 1} top`).toBeGreaterThanOrEqual(HEADER);
          }
          if (b.left >= 0 && b.right <= w) seen.add(idx);
        });
      }
      expect([...seen].sort()).toEqual([0, 1, 2, 3, 4]);
      const eyebrow = await page.locator("#product-domains .type-eyebrow").first().boundingBox();
      await page.evaluate((y) => window.scrollTo(0, y), start);
      await page.waitForTimeout(300);
      expect((await page.locator("#product-domains .type-eyebrow").first().boundingBox())!.y).toBeGreaterThanOrEqual(HEADER);
      expect(eyebrow).not.toBeNull();
    });

    test("quality closing line is on screen at the end of its hold", async ({ page }) => {
      await page.goto("/");
      await motionReady(page);
      const [, end] = await pinRange(page, "quality");
      await page.evaluate((y) => window.scrollTo(0, y), end);
      await page.waitForTimeout(600);
      const box = (await page.getByText("IF IT DOESN'T PASS, IT DOESN'T SHIP.").boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(h);
    });
  });
}
