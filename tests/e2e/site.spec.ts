import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

test("home lists the four series", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("recurring federal tech reports");
  await expect(page.getByRole("list", { name: /Editions of/ })).toHaveCount(4);
});

test("series to edition to change page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Annual Threat Assessment of the U.S. Intelligence Community" }).click();
  await expect(page).toHaveURL(/\/series\/odni-ata\/$/);
  await page.getByRole("link", { name: "2026 edition" }).click();
  await expect(page).toHaveURL(/\/series\/odni-ata\/2026\/$/);
  await expect(page.getByRole("heading", { name: "Changes from 2025 to 2026" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Stated by the source" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Tracker.s reading/ })).toBeVisible();
  await expect(page.getByText("Placeholder content.").first()).toBeVisible();
});

test("baseline edition has no comparison", async ({ page }) => {
  await page.goto("/series/odni-ata/2025/");
  await expect(page.getByRole("heading", { name: "Baseline edition" })).toBeVisible();
  await expect(page.getByText("TODO: confirm the official ODNI")).toBeVisible();
});

test("unapproved reading is not rendered", async ({ page }) => {
  await page.goto("/series/odni-ata/2026/");
  await expect(page.getByText("waiting for approval")).toBeVisible();
  await expect(page.getByText("UNAPPROVED-READING-SENTINEL")).toHaveCount(0);
});

test("unapproved reading text is absent from the static export", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  const files = walk(join(process.cwd(), "out")).filter((f) => /\.(html|js|txt|json)$/.test(f));
  expect(files.length).toBeGreaterThan(10);
  for (const f of files) expect(readFileSync(f, "utf8"), f).not.toContain("UNAPPROVED-READING-SENTINEL");
});

test("source links point at official hosts", async ({ page }) => {
  await page.goto("/series/odni-ata/2026/");
  const hrefs = await page.getByRole("link", { name: /^PDF/ }).evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
  expect(hrefs).toContain("https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf");
});

test("unknown route shows the 404 page", async ({ page }) => {
  const res = await page.goto("/series/not-a-series/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

for (const path of ["/", "/series/odni-ata/", "/series/odni-ata/2026/", "/series/national-cyber-strategy/2023/", "/themes/", "/themes/ransomware/", "/methodology/"]) {
  test(`no axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("touch targets are at least 44px tall", async ({ page }) => {
  for (const path of ["/", "/series/fbi-ic3/2025/"]) {
    await page.goto(path);
    const small = await page.locator("a:visible").evaluateAll((els) =>
      els
        .filter((e) => !e.closest("p, li.plain-list, blockquote") || e.matches(".btn-link, .chip"))
        .map((e) => ({ text: (e.textContent ?? "").trim().slice(0, 40), h: e.getBoundingClientRect().height }))
        .filter((x) => x.h < 44 - 0.5),
    );
    expect(small, path).toEqual([]);
  }
});

test("no horizontal scroll at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ["/", "/series/odni-ata/2026/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
