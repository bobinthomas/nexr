import { expect, test } from "@playwright/test";

test("v2 preview renders Draft A Google Doc copy with no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  const res = await page.goto("/v2");
  expect(res?.status()).toBe(200);

  await expect(page.locator("h1")).toContainText("Defence Optronics. Precision Engineered");
  await expect(page.getByText("Advanced electro-optical technologies and specialised Build-to-Print manufacturing.")).toBeVisible();
  await expect(page.getByText("Explore neXr")).toBeVisible();
  await expect(page.getByText("Vision. Engineered for Advantage")).toBeVisible();
  await expect(page.getByText("KIRO")).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  expect(errors).toEqual([]);
});
