import { test, expect } from "@playwright/test";
import { motionReady } from "./motion-helpers";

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

async function sectionTop(page: import("@playwright/test").Page, id: string) {
  return page.evaluate((id) => {
    const el = document.getElementById(id)!;
    const outer = (el.closest("[data-pin-wrap]") as HTMLElement | null) ?? el;
    return outer.getBoundingClientRect().top + window.scrollY;
  }, id);
}

/** Sections held in place with position: sticky while their animation plays. */
const heldSections = (page: import("@playwright/test").Page) =>
  page.locator("[data-pin-stage]").evaluateAll((els) => els.filter((e) => getComputedStyle(e).position === "sticky").length);


test.describe("desktop motion", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("product domains pin and scroll sideways on desktop", async ({ page }) => {
    await page.goto("/");
    await motionReady(page);
    const top = await sectionTop(page, "product-domains");
    const vh = await page.evaluate(() => window.innerHeight);
    await page.evaluate((y) => window.scrollTo(0, y), top + 1.5 * vh);
    await page.waitForTimeout(1200);
    const box = await page.locator("#product-domains [data-domain-card]").nth(4).boundingBox();
    const vw = await page.evaluate(() => window.innerWidth);
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(vw);
  });

  test("no more than three pinned sections", async ({ page }) => {
    await page.goto("/");
    await motionReady(page);
    const held = await heldSections(page);
    expect(held).toBeGreaterThan(0);
    expect(held).toBeLessThanOrEqual(3);
  });

  test("quality ends on the closing line", async ({ page }) => {
    await page.goto("/");
    await motionReady(page);
    const top = await sectionTop(page, "quality");
    const height = await page.evaluate(() => {
      const el = document.getElementById("quality")!;
      return ((el.closest("[data-pin-wrap]") as HTMLElement | null) ?? el).offsetHeight;
    });
    await page.evaluate((y) => window.scrollTo(0, y), top + height - 900);
    await page.waitForTimeout(1200);
    const line = page.getByText("IF IT DOESN'T PASS, IT DOESN'T SHIP.");
    await expect(line).toBeVisible();
    expect(Number(await line.evaluate((el) => getComputedStyle(el).opacity))).toBeGreaterThan(0.95);
  });
});

test.describe("reduced motion layout", () => {
  test.use({ reducedMotion: "reduce" });

  test("product domains stack on mobile and with reduced motion", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("#product-domains [data-domain-card]");
    await expect(cards).toHaveCount(5);
    const xs = await cards.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left)));
    expect(new Set(xs).size).toBe(1);
    expect(await heldSections(page)).toBe(0);
  });
});

test("every image has dimensions", async ({ page }) => {
  await page.goto("/");
  const imgs = page.locator("img");
  expect(await imgs.count()).toBeGreaterThan(0);
  const missing = await imgs.evaluateAll((els) => els.filter((e) => !e.getAttribute("width") || !e.getAttribute("height")).map((e) => e.getAttribute("src")));
  expect(missing).toEqual([]);
});

test("second-half CTAs link correctly", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Explore Our Product Domains" })).toHaveAttribute("href", "/product-domains");
  await expect(main.getByRole("link", { name: "Explore Our Technology Ecosystem" })).toHaveAttribute("href", "/technology-ecosystem");
  await expect(main.getByRole("link", { name: "Explore Our Facility" })).toHaveAttribute("href", "/facility");
  await expect(main.getByRole("link", { name: "Partner With Us" })).toHaveAttribute("href", "/partner");
});
