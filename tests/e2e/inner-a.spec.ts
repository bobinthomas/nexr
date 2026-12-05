import { test, expect } from "@playwright/test";

test("about shows both parents with equal weight", async ({ page }) => {
  await page.goto("/about");
  const cards = page.getByRole("main").locator("[data-parent]");
  await expect(cards).toHaveCount(2);
  const classes = await cards.evaluateAll((els) => els.map((e) => e.className));
  expect(classes[0]).toBe(classes[1]);
  await expect(cards.nth(0)).toContainText("NetrX Systems");
  await expect(cards.nth(1)).toContainText("Rayonix");
});

test("about leadership is marked as placeholder until supplied", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("#leadership [data-placeholder]").first()).toBeVisible();
});

test("about repeats the four figures", async ({ page }) => {
  await page.goto("/about");
  // The screen-reader copy always holds the final value, even while a counter is mid-count.
  await expect(page.locator("#about-at-a-glance dd .sr-only")).toHaveText(["65+", "1,200", "3", "5"]);
});

test("ecosystem lists the four stages in order", async ({ page }) => {
  await page.goto("/technology-ecosystem");
  const titles = page.locator("main [data-eco-stage] h3");
  await expect(titles).toHaveText(["GLOBAL ACCESS", "TECHNOLOGY TRANSFER", "INDIAN MANUFACTURING", "PROGRESSIVE LOCALISATION"]);
});

for (const path of ["/about", "/technology-ecosystem"]) {
  test(`inner pages end with the partner CTA: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("main").getByRole("link", { name: "Partner With Us" }).last()).toHaveAttribute("href", "/partner");
  });
}

test("titles are set", async ({ page }) => {
  await page.goto("/about");
  await expect(page).toHaveTitle("About | NEXR Optronics");
  await page.goto("/technology-ecosystem");
  await expect(page).toHaveTitle("Technology Ecosystem | NEXR Optronics");
});
