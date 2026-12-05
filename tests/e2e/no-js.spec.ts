import { test, expect } from "@playwright/test";
import { ROUTES } from "./routes";

test.use({ javaScriptEnabled: false });

for (const route of ROUTES) {
  test(`${route} content is visible without JavaScript`, async ({ page }) => {
    await page.goto(route);
    const hidden = await page.locator("main").evaluate((main) =>
      [...main.querySelectorAll("h1, h2, h3, p")]
        .filter((el) => {
          let node: Element | null = el;
          while (node && node !== document.body) {
            const cs = getComputedStyle(node);
            if (cs.opacity !== "1" || cs.visibility !== "visible" || cs.display === "none") {
              // Screen-reader-only copies are intentionally visually hidden.
              return !el.closest(".sr-only") && !el.closest("[aria-hidden='true']");
            }
            node = node.parentElement;
          }
          return false;
        })
        .map((el) => el.textContent?.trim().slice(0, 60))
    );
    expect(hidden).toEqual([]);
  });
}
