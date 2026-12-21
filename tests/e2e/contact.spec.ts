import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * The default build (CI included) has no NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY, so it shows the "not configured" notice and
 * never sends. Payload formatting and the mocked POST are covered by tests/unit/contact.test.tsx. Every test here also
 * blocks the Web3Forms endpoint, so no test can reach the live service.
 */
let web3formsCalls: string[] = [];

test.beforeEach(async ({ page }) => {
  web3formsCalls = [];
  await page.route("https://api.web3forms.com/**", async (route) => {
    web3formsCalls.push(route.request().url());
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
  });
});

test.afterEach(() => {
  expect(web3formsCalls, "no request may reach Web3Forms from an unconfigured build").toEqual([]);
});

const tab = (page: Page, name: string) => page.getByRole("tab", { name });

test.describe("contact page (V2-13)", () => {
  test("loads with recommend a report comparison selected by default", async ({ page }) => {
    const res = await page.goto("/contact/");
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Contact/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Suggest a report or send feedback");
    await expect(tab(page, "Recommend a report comparison")).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toBeVisible();
    await expect(page.getByRole("tabpanel").getByLabel(/Agency or publisher/)).toBeVisible();
    await expect(page.getByRole("tabpanel").getByLabel(/^Message/)).toBeHidden();
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("switches modes by click and by arrow keys", async ({ page }) => {
    await page.goto("/contact/");
    await tab(page, "Send feedback or flag a correction").click();
    await expect(tab(page, "Send feedback or flag a correction")).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel").getByLabel(/^Message/)).toBeVisible();
    await expect(page.getByRole("tabpanel").getByLabel(/Agency or publisher/)).toBeHidden();
    await tab(page, "Send feedback or flag a correction").press("ArrowLeft");
    await expect(tab(page, "Recommend a report comparison")).toBeFocused();
    await expect(tab(page, "Recommend a report comparison")).toHaveAttribute("aria-selected", "true");
    await tab(page, "Recommend a report comparison").press("End");
    await expect(tab(page, "Send feedback or flag a correction")).toHaveAttribute("aria-selected", "true");
  });

  test("?mode=feedback opens the feedback form and ?page= prefills the page field", async ({ page }) => {
    await page.goto("/contact/?mode=feedback&page=%2Fseries%2Ffbi-ic3%2F2025%2F");
    await expect(tab(page, "Send feedback or flag a correction")).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel").getByLabel(/Page or comparison URL/)).toHaveValue("/series/fbi-ic3/2025/");
    await page.getByRole("tabpanel").getByLabel(/Page or comparison URL/).fill("/changed/");
    await expect(page.getByRole("tabpanel").getByLabel(/Page or comparison URL/)).toHaveValue("/changed/");
  });

  test("an unsafe ?page= value is ignored", async ({ page }) => {
    await page.goto("/contact/?mode=feedback&page=javascript%3Aalert(1)");
    await expect(page.getByRole("tabpanel").getByLabel(/Page or comparison URL/)).toHaveValue("");
  });

  test("shows validation errors for an empty recommendation and focuses the first one", async ({ page }) => {
    await page.goto("/contact/");
    await page.getByRole("button", { name: "Send recommendation" }).click();
    const summary = page.locator(".form-alert");
    await expect(summary).toContainText("There are 3 problems with this form.");
    await expect(page.getByRole("tabpanel").getByLabel(/Agency or publisher/)).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByRole("tabpanel").getByLabel(/Agency or publisher/)).toBeFocused();
    await expect(page.locator(".field-error", { hasText: "Enter the agency or publisher." })).toBeVisible();
    await summary.getByRole("link", { name: /Report series name/ }).click();
    await expect(page.getByRole("tabpanel").getByLabel(/Report series name/)).toBeFocused();
  });

  test("shows validation errors for empty feedback and a bad email", async ({ page }) => {
    await page.goto("/contact/?mode=feedback");
    await page.getByRole("tabpanel").getByLabel(/Your email/).fill("not-an-email");
    await page.getByRole("button", { name: "Send feedback" }).click();
    await expect(page.locator(".form-alert")).toContainText("There are 3 problems with this form.");
    await expect(page.locator(".field-error", { hasText: "Choose a category." })).toBeVisible();
    await expect(page.locator(".field-error", { hasText: "Enter your message." })).toBeVisible();
    await expect(page.getByRole("radio", { name: "Correction" })).toBeFocused();
    await expect(page.getByRole("tabpanel").getByLabel(/Your email/)).toHaveAttribute("aria-invalid", "true");
  });

  test("keeps the honeypot hidden from sight, keyboard and screen readers", async ({ page }) => {
    await page.goto("/contact/");
    const pots = page.locator('input[name="botcheck"]');
    await expect(pots).toHaveCount(2);
    for (const pot of await pots.all()) {
      await expect(pot).toHaveAttribute("tabindex", "-1");
      await expect(pot).toHaveAttribute("autocomplete", "off");
      expect(await pot.evaluate((el) => Boolean(el.closest('[aria-hidden="true"]')))).toBe(true);
      const box = await pot.evaluate((el) => { const r = el.closest(".hp")!.getBoundingClientRect(); return { width: r.width, x: r.x }; });
      expect(box === null || box.width <= 1 || box.x < 0).toBe(true);
    }
    await expect(page.getByRole("textbox", { name: "Leave this field empty" })).toHaveCount(0);
  });

  test("says submission is not configured in a build without the access key, and sends nothing", async ({ page }) => {
    await page.goto("/contact/");
    await expect(page.getByTestId("unconfigured-notice")).toContainText("Form submission is not configured in this build.");
    await page.getByRole("tabpanel").getByLabel(/Agency or publisher/).fill("Example agency");
    await page.getByRole("tabpanel").getByLabel(/Report series name/).fill("Example series");
    await page.getByRole("tabpanel").getByLabel(/Why it is worth tracking/).fill("Example reason.");
    await page.getByRole("button", { name: "Send recommendation" }).click();
    await expect(page.locator(".form-alert")).toContainText("Form submission is not configured in this build.");
    await page.waitForTimeout(300);
    expect(web3formsCalls).toEqual([]);
  });

  test("comparison pages link to the feedback form with the page prefilled", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const link = page.getByRole("link", { name: "Spot an issue or suggest a report?" });
    await expect(link).toHaveAttribute("href", "/contact/?mode=feedback&page=%2Fseries%2Fodni-ata%2F2026%2F");
    await link.click();
    await expect(page).toHaveURL(/\/contact\/\?mode=feedback/);
    await expect(tab(page, "Send feedback or flag a correction")).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel").getByLabel(/Page or comparison URL/)).toHaveValue("/series/odni-ata/2026/");
  });

  test("the footer links to Contact", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("footer").getByRole("link", { name: "Contact" })).toHaveAttribute("href", /\/contact\/?$/);
  });

  for (const mode of ["recommend", "feedback"]) {
    test("has no axe violations in " + mode + " mode", async ({ page }) => {
      await page.goto(mode === "feedback" ? "/contact/?mode=feedback" : "/contact/");
      await expect(page.getByRole("tablist")).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });

    test("has no axe violations with " + mode + " validation errors shown", async ({ page }) => {
      await page.goto(mode === "feedback" ? "/contact/?mode=feedback" : "/contact/");
      await page.getByRole("button", { name: mode === "feedback" ? "Send feedback" : "Send recommendation" }).click();
      await expect(page.locator(".form-alert")).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test("has no horizontal scroll at 360px in either mode", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    for (const url of ["/contact/", "/contact/?mode=feedback"]) {
      await page.goto(url);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, url).toBeLessThanOrEqual(0);
    }
  });

  test("inputs are at least 16px and controls at least 44px tall", async ({ page }) => {
    await page.goto("/contact/?mode=feedback");
    const sizes = await page.locator("input[type=text]:not([name=botcheck]), input[type=email], textarea, select").evaluateAll((els) =>
      els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => parseFloat(getComputedStyle(e).fontSize)),
    );
    expect(sizes.length).toBeGreaterThan(2);
    for (const s of sizes) expect(s).toBeGreaterThanOrEqual(16);
    const heights = await page.locator(".mode-tab, .btn, .radio").evaluateAll((els) =>
      els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => e.getBoundingClientRect().height),
    );
    for (const h of heights) expect(h).toBeGreaterThanOrEqual(43.5);
  });
});
