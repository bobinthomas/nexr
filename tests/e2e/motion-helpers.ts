import type { Page } from "@playwright/test";

/** Resolves once scroll animation is set up (or immediately when motion is off). */
export async function motionReady(page: Page) {
  await page.waitForFunction(() => document.documentElement.dataset.motion === "ready" || document.documentElement.dataset.motion === "off", null, {
    timeout: 10_000,
  });
  await page.waitForTimeout(250);
}

/** Scroll range of a pinned wrapper: [start, end] in page scrollY. */
export async function pinRange(page: Page, id: string) {
  return page.evaluate((id) => {
    const wrap = document.getElementById(id)!.closest("[data-pin-wrap]") as HTMLElement;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    return [top, top + wrap.offsetHeight - window.innerHeight] as const;
  }, id);
}
