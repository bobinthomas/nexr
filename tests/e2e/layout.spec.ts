import { test, expect } from "@playwright/test";
import { ROUTES } from "./routes";

test.skip(({ isMobile }) => isMobile, "widths are set explicitly; run once");

for (const route of ROUTES) {
  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`${route} has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await page.waitForTimeout(300);
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });
  }
}

test("resizing mid-page keeps the layout intact", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 3000));
  await page.waitForTimeout(600);
  await page.setViewportSize({ width: 800, height: 900 });
  await page.waitForTimeout(600);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(800);
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  // Some section heading is on screen and fully opaque.
  const visibleHeading = await page.evaluate(() =>
    [...document.querySelectorAll("main h2")].some((h) => {
      const r = h.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= window.innerHeight && getComputedStyle(h).opacity === "1";
    })
  );
  expect(visibleHeading).toBe(true);
});
