import { test, expect, type Page } from "@playwright/test";

async function fillValid(page: Page) {
  await page.getByLabel("Full name").fill("Asha Rao");
  await page.getByLabel("Organisation").fill("Example Optics");
  await page.getByLabel("Email").fill("asha@example.com");
  await page.getByLabel("Nature of enquiry").selectOption("build-to-print");
  await page.getByLabel("Message").fill("We have an approved design we would like built in India.");
}

test("shows field errors without sending", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/partner", (route) => {
    requests++;
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/partner");
  await page.getByRole("button", { name: /send enquiry/i }).click();
  for (const label of ["Full name", "Organisation", "Email", "Nature of enquiry", "Message"]) {
    const field = page.getByLabel(label);
    await expect(field).toHaveAttribute("aria-invalid", "true");
    const describedBy = await field.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`#${describedBy!.split(" ")[0]}`)).toBeVisible();
  }
  expect(requests).toBe(0);
});

test("sends once even when double-clicked", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/partner", async (route) => {
    requests++;
    await new Promise((r) => setTimeout(r, 800));
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto("/partner");
  await fillValid(page);
  const button = page.getByRole("button", { name: /send enquiry/i });
  await button.dblclick();
  await expect(page.getByRole("button", { name: /sending/i })).toBeDisabled();
  await expect(page.getByRole("status")).toContainText(/thank you/i);
  expect(requests).toBe(1);
});

test("shows success and clears the form", async ({ page }) => {
  await page.route("**/api/partner", (route) => route.fulfill({ json: { ok: true } }));
  await page.goto("/partner");
  await fillValid(page);
  await page.getByRole("button", { name: /send enquiry/i }).click();
  const status = page.getByRole("status");
  await expect(status).toContainText(/thank you/i);
  await expect(status).toBeFocused();
  await expect(page.getByLabel("Message")).toHaveValue("");
});

test("keeps the message after a network failure", async ({ page }) => {
  await page.route("**/api/partner", (route) => route.abort("failed"));
  await page.goto("/partner");
  await fillValid(page);
  await page.getByRole("button", { name: /send enquiry/i }).click();
  // Scoped to main: Next.js adds its own role="alert" route announcer.
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
  await expect(page.getByLabel("Message")).toHaveValue("We have an approved design we would like built in India.");
});

test("works with no Turnstile key", async ({ page }) => {
  await page.route("**/api/partner", (route) => route.fulfill({ json: { ok: true } }));
  await page.goto("/partner");
  await expect(page.locator("[data-turnstile]")).toHaveCount(0);
  await fillValid(page);
  await page.getByRole("button", { name: /send enquiry/i }).click();
  await expect(page.getByRole("status")).toContainText(/thank you/i);
});

test("warns against sending controlled documents", async ({ page }) => {
  await page.goto("/partner");
  const note = page.getByText("Please do not send drawings, specifications or controlled documents through this form.");
  await expect(note).toBeVisible();
  const noteBox = await note.boundingBox();
  const buttonBox = await page.getByRole("button", { name: /send enquiry/i }).boundingBox();
  expect(noteBox!.y).toBeLessThan(buttonBox!.y);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("submitting never puts personal details in the URL", async ({ page }) => {
    await page.goto("/partner");
    await page.locator('[name="fullName"]').fill("Asha Rao");
    await page.locator('[name="email"]').fill("asha@example.com");
    await Promise.all([page.waitForEvent("framenavigated"), page.locator("form").evaluate((f: HTMLFormElement) => f.submit())]);
    await page.waitForLoadState();
    expect(page.url()).not.toContain("asha");
    expect(page.url()).not.toContain("?");
  });
});

test("the spam trap cannot be filled by browser autofill", async ({ page }) => {
  await page.goto("/partner");
  await expect(page.locator('form input[name="website"], form input[name="url"], form input[name="homepage"]')).toHaveCount(0);
  const trap = page.locator("form [data-trap] input");
  await expect(trap).toHaveCount(1);
  await expect(trap).toHaveAttribute("autocomplete", "off");
});
