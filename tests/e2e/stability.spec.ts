import { test, expect } from "@playwright/test";
import { motionReady } from "./motion-helpers";

test.skip(({ isMobile }) => isMobile, "desktop pins");

test("page height does not change when animation starts", async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      (window as unknown as { __h0: number }).__h0 = document.documentElement.scrollHeight;
    });
  });
  await page.goto("/");
  await motionReady(page);
  const [h0, h1] = await page.evaluate(() => [(window as unknown as { __h0: number }).__h0, document.documentElement.scrollHeight]);
  expect(h1).toBe(h0);
});

test("reload keeps the reader on the same section", async ({ page }) => {
  await page.goto("/");
  await motionReady(page);
  await page.locator("#ecosystem h2").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.reload();
  await motionReady(page);
  await expect(page.locator("#ecosystem h2")).toBeInViewport();
});
