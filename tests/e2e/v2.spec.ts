import { expect, test } from "@playwright/test";

test("v2 preview renders Draft A Google Doc copy with no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  const res = await page.goto("/v2");
  expect(res?.status()).toBe(200);

  await expect(page.locator("h1")).toContainText("Vision is a Strategic Advantage.");
  await expect(page.getByText("Defence Optronics & Build-to-Print Manufacturing.")).toBeVisible();
  await expect(page.getByText("Explore neXr")).toBeVisible();
  await expect(page.getByText("The Multispectral Era of Defence.")).toBeVisible();
  await expect(page.getByText("KIRO")).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  expect(errors).toEqual([]);
});
