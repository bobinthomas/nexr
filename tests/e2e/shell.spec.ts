import { test, expect } from "@playwright/test";

const NAV = [
  ["About", "/about"],
  ["Capabilities", "/capabilities"],
  ["Product Domains", "/product-domains"],
  ["Ecosystem", "/technology-ecosystem"],
  ["Facility", "/facility"],
  ["Partner With Us", "/partner"],
] as const;

test.describe("desktop shell", () => {
  test.skip(({ isMobile }) => isMobile, "desktop navigation");

  test("desktop nav reaches every section page", async ({ page }) => {
    for (const [label, href] of NAV) {
      await page.goto("/");
      await page.getByRole("banner").getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });

  test("header turns solid after scrolling", async ({ page }) => {
    await page.goto("/privacy");
    const header = page.getByRole("banner");
    await expect(header).toHaveAttribute("data-scrolled", "false");
    await page.evaluate(() => {
      document.body.style.minHeight = "3000px";
      window.scrollTo(0, 800);
    });
    await expect(header).toHaveAttribute("data-scrolled", "true");
  });
});

test.describe("mobile shell", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile menu");

  test("mobile menu opens, traps focus and closes on Escape", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: /menu/i });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = page.getByRole("dialog", { name: /menu/i });
    await expect(menu).toBeVisible();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        const btn = document.querySelector('[aria-controls="mobile-menu"]');
        return !!dlg?.contains(document.activeElement) || document.activeElement === btn;
      });
      expect(inside).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
  });
});

test("footer credits both parents equally", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("A joint venture of NetrX Systems and Rayonix");
  const parents = footer.locator("[data-parent]");
  await expect(parents).toHaveCount(2);
  const classes = await parents.evaluateAll((els) => els.map((e) => e.className));
  expect(classes[0]).toBe(classes[1]);
});

test("unknown route shows the 404 page", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
});

test("robots.txt disallows all", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(await res.text()).toContain("Disallow: /");
});
