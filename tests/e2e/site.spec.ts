import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const CHANGE_PAGES = [
  "/series/odni-ata/2026/",
  "/series/fbi-ic3/2025/",
  "/series/cisa-yir/2025/",
  "/series/national-cyber-strategy/2026/",
];

test("home lists the four series, the legend and the independence strip", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("What changed in federal tech reports");
  await expect(page.locator("a.series-card")).toHaveCount(4);
  await expect(page.getByRole("complementary", { name: "How to read a change page" })).toBeVisible();
  await expect(page.getByText("Independent project. Not affiliated with, or endorsed by, any U.S. government agency.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cyber threat picture" })).toBeVisible();
});

test("series to edition to change page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Annual Threat Assessment of the U.S. Intelligence Community" }).click();
  await expect(page).toHaveURL(/\/series\/odni-ata\/$/);
  await expect(page.getByRole("list").filter({ has: page.locator(".tl-item") })).toBeVisible();
  await page.getByRole("link", { name: /Read what changed/ }).click();
  await expect(page).toHaveURL(/\/series\/odni-ata\/2026\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("2025");
  for (const name of ["Changed", "Added", "Dropped", "Impacts and risks"]) {
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
  }
  await expect(page.getByRole("heading", { name: "What the report says" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /Tracker.s reading/ }).first()).toBeVisible();
  await expect(page.getByText("Item counts, summaries and quotes on this page are example text.")).toBeVisible();
});

test("baseline edition has no comparison", async ({ page }) => {
  await page.goto("/series/odni-ata/2025/");
  await expect(page.getByText("Baseline edition", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("TODO: confirm the official ODNI")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Top changes" })).toHaveCount(0);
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
  const hrefs = await page.getByRole("link", { name: /PDF/ }).evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
  expect(hrefs).toContain("https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf");
});

test("unknown route shows the 404 page", async ({ page }) => {
  const res = await page.goto("/series/not-a-series/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

for (const path of [
  "/",
  "/series/odni-ata/",
  "/series/national-cyber-strategy/",
  "/series/odni-ata/2025/",
  ...CHANGE_PAGES,
  "/series/national-cyber-strategy/2023/",
  "/themes/",
  "/themes/ransomware/",
  "/methodology/",
]) {
  test(`no axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("touch targets are at least 44px tall", async ({ page }) => {
  for (const path of ["/", "/series/fbi-ic3/", "/series/odni-ata/2026/", "/themes/", "/themes/china/", "/methodology/"]) {
    await page.goto(path);
    const small = await page.locator("a:visible").evaluateAll((els) =>
      els
        .filter((e) => !e.closest("p:not(.example-note), blockquote") || e.matches(".btn, .go"))
        .map((e) => ({ text: (e.textContent ?? "").trim().slice(0, 40), h: e.getBoundingClientRect().height }))
        .filter((x) => x.h < 44 - 0.5),
    );
    expect(small, path).toEqual([]);
  }
});

test("no horizontal scroll at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ["/", "/series/odni-ata/", "/series/odni-ata/2026/", "/themes/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test.describe("executive summary", () => {
  for (const path of CHANGE_PAGES) {
    test(`shows one to three example Top changes blocks on ${path}`, async ({ page }) => {
      await page.goto(path);
      const blocks = page.getByRole("list", { name: "Top changes" }).getByRole("listitem");
      const n = await blocks.count();
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(3);
      await expect(page.getByRole("heading", { name: "Top changes" })).toBeVisible();
      await expect(page.locator("#top-changes").getByText("Example text", { exact: true })).toBeVisible();
      // Each block is labeled as example text and links to a detail section that exists.
      for (let i = 0; i < n; i++) {
        const block = blocks.nth(i);
        await expect(block.getByRole("heading", { level: 3 })).toContainText("[Example");
        const href = await block.getByRole("link", { name: /See the detail/ }).getAttribute("href");
        expect(href).toMatch(/^#(changed|added|dropped)(-\d+)?$/);
        await expect(page.locator(href!)).toHaveCount(1);
      }
    });
  }

  test("a block link jumps to its detail section", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const blocks = page.getByRole("list", { name: "Top changes" }).getByRole("listitem");
    await expect(blocks).toHaveCount(3);
    await blocks.nth(1).getByRole("link", { name: /See the detail/ }).click();
    await expect(page).toHaveURL(/#added-1$/);
    await expect(page.locator("#added-1")).toBeInViewport();
  });

  test("the one-line summary is optional", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    await expect(page.locator(".exec-summary")).toContainText("[Example summary]");
    await page.goto("/series/national-cyber-strategy/2026/");
    await expect(page.locator(".exec-summary")).toHaveCount(0);
    await expect(page.getByRole("list", { name: "Top changes" })).toBeVisible();
  });

  test("the summary comes before the detail sections", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const top = await page.locator("#top-changes").boundingBox();
    const changed = await page.locator("#changed").boundingBox();
    expect(top && changed && top.y < changed.y).toBe(true);
  });
});

test.describe("change page layout", () => {
  test("the On this page nav is sticky on wide screens and a dropdown on narrow ones", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const wide = (page.viewportSize()?.width ?? 0) > 1080;
    const desktopNav = page.getByRole("navigation", { name: "On this page" });
    const dropdown = page.locator("details.toc-mobile");
    if (wide) {
      await expect(desktopNav).toBeVisible();
      await expect(dropdown).toBeHidden();
      expect(await desktopNav.evaluate((el) => getComputedStyle(el).position)).toBe("sticky");
      await desktopNav.getByRole("link", { name: "Dropped" }).click();
      await expect(page).toHaveURL(/#dropped$/);
      await expect(desktopNav.locator("a[aria-current]")).toHaveCount(1);
    } else {
      await expect(desktopNav).toBeHidden();
      await expect(dropdown).toBeVisible();
      await dropdown.getByText("On this page", { exact: true }).click();
      await expect(dropdown).toHaveAttribute("open", "");
      const link = dropdown.getByRole("link", { name: "Dropped" });
      expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      await link.click();
      await expect(page).toHaveURL(/#dropped$/);
      await expect(dropdown).not.toHaveAttribute("open", "");
    }
  });

  test("shows the approved and awaiting-approval states of the two-part card", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const items = page.locator("#impacts .item");
    await expect(items).toHaveCount(3);
    await expect(items.nth(0).getByText("Approved by [Example reviewer]")).toBeVisible();
    await expect(items.nth(0).locator(".ir")).not.toHaveClass(/pending/);
    await expect(items.nth(2).getByText("Awaiting approval")).toBeVisible();
    await expect(items.nth(2).locator(".ir")).toHaveClass(/pending/);
    await expect(items.nth(2).getByText("What the report says")).toBeVisible();
    await expect(items.nth(2).getByText("UNAPPROVED-READING-SENTINEL")).toHaveCount(0);
  });

  test("Changed, Added and Dropped each render their items", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    for (const id of ["changed", "added", "dropped"]) await expect(page.locator(`#${id} .item`)).toHaveCount(2);
    await expect(page.locator("#changed .pair").first().locator("figure")).toHaveCount(2);
    await expect(page.locator("#dropped .term-chips li").first()).toContainText("[Example term");
    await expect(page.locator("#dropped .question").first()).toContainText("Question for the reader");
  });

  test("makes no real quote, page cite or finding appear", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/Typhoon/);
    expect(text).not.toMatch(/Page\s*\d/);
    expect(text).toContain("[Example quote, page X]");
  });

  test("the themes page shows topics, the series table and what is held for later", async ({ page }) => {
    await page.goto("/themes/");
    await expect(page.getByRole("heading", { level: 1, name: "Cyber threat picture" })).toBeVisible();
    await expect(page.locator(".topic-grid li")).toHaveCount(10);
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.locator(".later li")).toContainText(["Telecommunications", "Spectrum", "Semiconductors", "AI governance"]);
  });
});

test.describe("fonts and motion", () => {
  test("self-hosts the fonts and makes no third-party requests", async ({ page }) => {
    const hosts = new Set<string>();
    const fonts: string[] = [];
    page.on("request", (r) => {
      hosts.add(new URL(r.url()).host);
      if (/\.woff2?$/.test(r.url())) fonts.push(new URL(r.url()).pathname);
    });
    await page.goto("/series/odni-ata/2026/");
    await page.evaluate(() => document.fonts.ready);
    expect([...hosts]).toEqual(["127.0.0.1:" + (process.env.PORT ?? 4173)]);
    expect(fonts.some((f) => f.startsWith("/fonts/PublicSans"))).toBe(true);
    expect(await page.evaluate(() => document.fonts.check('16px "Public Sans"'))).toBe(true);
  });

  test("ships the font license files", async ({ request }) => {
    for (const f of ["LICENSE-PublicSans.md", "LICENSE-SourceSerif.md"]) {
      const res = await request.get(`/fonts/${f}`);
      expect(res.status()).toBe(200);
      expect(await res.text()).toContain("SIL Open Font License");
    }
  });

  test("honors prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const btn = page.locator(".btn").first();
    expect(await btn.evaluate((el) => getComputedStyle(el).transitionDuration)).toMatch(/^0s(, 0s)*$/);
    expect(await page.locator(".btn .arrow").first().evaluate((el) => getComputedStyle(el).transitionDuration)).toMatch(/^0s(, 0s)*$/);
  });

  test("the page is light only", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(234, 232, 222)");
  });
});
