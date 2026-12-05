import { test, expect } from "@playwright/test";

test("capabilities shows four capabilities and the five stages", async ({ page }) => {
  await page.goto("/capabilities");
  await expect(page.locator("main [data-capability-detail]")).toHaveCount(4);
  await expect(page.locator("main [data-process-stage] h3")).toHaveText(["DEFINE", "INDUSTRIALISE", "BUILD", "VERIFY", "ACCEPT"]);
  await expect(page.getByText("IF IT DOESN'T PASS, IT DOESN'T SHIP.").first()).toBeAttached();
});

test("facility shows five highlights, a real photo only where one exists", async ({ page }) => {
  await page.goto("/facility");
  const highlights = page.locator("main [data-highlight]");
  await expect(highlights).toHaveCount(5);
  // No supplied photo shows the cleanroom or the integration area: those get a visible photo placeholder.
  for (const i of [0, 2]) {
    await expect(highlights.nth(i).locator("img")).toHaveCount(0);
    await expect(highlights.nth(i).locator("[data-placeholder]")).toHaveCount(1);
  }
  for (const i of [1, 3, 4]) await expect(highlights.nth(i).locator("img")).toHaveCount(1);
  await expect(highlights.nth(4).locator("img")).toHaveAttribute("src", /measuring-machine/);
  await expect(page.locator("#certifications [data-placeholder]")).toHaveCount(1);
});

test("facility states the cleanroom area", async ({ page }) => {
  await page.goto("/facility");
  await expect(page.getByRole("main")).toContainText("1,200");
  await expect(page.getByRole("main")).toContainText("Mahape, Navi Mumbai");
});

test("titles are set for capabilities, product domains and facility", async ({ page }) => {
  for (const [path, title] of [
    ["/capabilities", "Capabilities | NEXR Optronics"],
    ["/product-domains", "Product Domains | NEXR Optronics"],
    ["/facility", "Facility | NEXR Optronics"],
  ]) {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
  }
});
