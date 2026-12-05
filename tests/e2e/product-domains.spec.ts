import { test, expect } from "@playwright/test";

test("anchor link lands on its section", async ({ page }) => {
  await page.goto("/product-domains#night-vision");
  await page.waitForTimeout(500);
  const heading = page.locator("#night-vision h2");
  await expect(heading).toBeInViewport();
  const headerBottom = await page.getByRole("banner").evaluate((el) => el.getBoundingClientRect().bottom);
  const navBottom = await page.locator("[data-anchor-nav]").evaluate((el) => el.getBoundingClientRect().bottom);
  const top = await heading.evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(Math.max(headerBottom, navBottom));
});

test("anchor nav highlights the section in view", async ({ page }) => {
  await page.goto("/product-domains");
  await page.locator("[data-anchor-nav]").getByRole("link", { name: "Laser Systems" }).click();
  await page.waitForTimeout(600);
  await expect(page.locator("[data-anchor-nav]").getByRole("link", { name: "Laser Systems" })).toHaveAttribute("aria-current", "true");
});

test("product domains page has no product specifications", async ({ page }) => {
  await page.goto("/product-domains");
  const text = await page.getByRole("main").innerText();
  expect(text).not.toMatch(/\d+\s?(mm|km|m|µm|nm|x)\b/);
});
