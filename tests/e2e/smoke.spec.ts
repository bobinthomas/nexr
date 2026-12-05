import { test, expect } from "@playwright/test";

test("home responds with noindex", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(res?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
});
