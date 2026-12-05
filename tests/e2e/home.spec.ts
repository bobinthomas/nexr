import { test, expect } from "@playwright/test";

const FIGURES = ["65+", "1,200", "3", "5"];

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("hero headline is readable without JavaScript", async ({ page }) => {
    await page.goto("/");
    const h1 = page.locator("h1");
    await expect(h1).toHaveText("ADVANCED ELECTRO-OPTIC SYSTEMS");
    await expect(h1).toBeVisible();
    expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  });
});

test("the headline is the only h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("figures show final values with reduced motion", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#at-a-glance [data-counter-display]")).toHaveText(FIGURES);
  });
});

test("figures count to final values on scroll", async ({ page }) => {
  await page.goto("/");
  await page.locator("#at-a-glance").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  await expect(page.locator("#at-a-glance [data-counter-display]")).toHaveText(FIGURES);
});

test("first-half CTAs link correctly", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Discover NEXR" })).toHaveAttribute("href", "/about");
  await expect(main.getByRole("link", { name: "About NEXR" })).toHaveAttribute("href", "/about");
  await expect(main.getByRole("link", { name: "Explore Our Capabilities" })).toHaveAttribute("href", "/capabilities");
});
