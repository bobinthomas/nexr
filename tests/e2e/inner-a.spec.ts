import { test, expect } from "@playwright/test";

test("about shows both parents with equal weight", async ({ page }) => {
  await page.goto("/about");
  const cards = page.getByRole("main").locator("[data-parent]");
  await expect(cards).toHaveCount(2);
  const classes = await cards.evaluateAll((els) => els.map((e) => e.className));
  expect(classes[0]).toBe(classes[1]);
  await expect(cards.nth(0)).toContainText("netrX Systems");
  await expect(cards.nth(1)).toContainText("Rayonix");
});

test("about lists the six leaders in two groups", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("#leadership [data-leader-group]")).toHaveCount(2);
  await expect(page.locator("#leadership [data-leader-card]")).toHaveCount(6);
  await expect(page.locator("#leadership")).toContainText("Ravi Janarthanan");
  await expect(page.locator("#leadership")).toContainText("Sunil Verma");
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
