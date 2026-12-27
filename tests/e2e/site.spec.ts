import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { corpus, publishableReading } from "../../src/lib/content";

/**
 * Our Take texts that must never reach the static export: every reading in the corpus that
 * publishableReading does not return (not approved, or approved without an approver and date).
 */
const unapprovedReadingTexts = corpus.changePages
  .flatMap((p) => p.stated)
  .map((item) => item.reading)
  .filter((reading) => reading && reading.text.trim() && publishableReading(reading) === null)
  .map((reading) => reading!.text);

const exportedFiles = (): string[] => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  return walk(join(process.cwd(), "out")).filter((f) => /\.(html|js|txt|json)$/.test(f));
};

/**
 * The forms a reading's text can take in out/: as written, HTML-escaped (React escapes quotes and
 * ampersands in markup) and JSON-escaped (the React flight data in .txt files escapes quotes).
 */
const exportForms = (text: string): string[] => {
  const htmlEscaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
  const jsonEscaped = JSON.stringify(text).slice(1, -1);
  return [...new Set([text, htmlEscaped, jsonEscaped])];
};

const CHANGE_PAGES = [
  "/series/odni-ata/2026/",
  "/series/fbi-ic3/2024/",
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
  await expect(page.locator(".row").getByText("Draft", { exact: true })).toHaveCount(1);
  await expect(page.locator(".row").getByText("Reviewed", { exact: true })).toHaveCount(3);
  await expect(page.locator(".row").getByText("Example", { exact: true })).toHaveCount(0);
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
  await expect(page.getByRole("heading", { name: "Our Take" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /Tracker.s reading/ })).toHaveCount(0);
  await expect(page.getByText("Approved by Team").first()).toBeVisible();
  await expect(page.getByText("12/11/2026").first()).toBeVisible();
});

test("baseline edition has no comparison", async ({ page }) => {
  await page.goto("/series/odni-ata/2025/");
  await expect(page.getByText("Baseline edition", { exact: false }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Open the PDF/ })).toHaveAttribute(
    "href",
    "https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2025-Unclassified-Report.pdf",
  );
  await expect(page.getByText("TODO: confirm the official ODNI")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Top changes" })).toHaveCount(0);
});

test("ATA page shows its approved Our Takes, and the IC3 page shows none before approval", async ({ page }) => {
  await page.goto("/series/odni-ata/2026/");
  await expect(page.locator("#impacts").getByText("CRQC could break the current encryption methods")).toBeVisible();
  await expect(page.locator("#impacts").getByText("Quantum has moved from a footnote to a named threat.")).toBeVisible();
  for (const text of unapprovedReadingTexts) await expect(page.getByText(text)).toHaveCount(0);
  await expect(page.getByText("Tracker\u2019s reading")).toHaveCount(0);
  await page.goto("/series/fbi-ic3/2024/");
  await expect(page.getByText("No Our Take yet").first()).toBeVisible();
  await expect(page.getByText("Approved by Team")).toHaveCount(0);
});

test("unapproved reading text is absent from the static export", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  const files = walk(join(process.cwd(), "out")).filter((f) => /\.(html|js|txt|json)$/.test(f));
  expect(files.length).toBeGreaterThan(10);
  const contents = exportedFiles().map((f) => [f, readFileSync(f, "utf8")] as const);
  for (const text of unapprovedReadingTexts) {
    for (const [f, body] of contents) {
      for (const form of exportForms(text)) expect(body, f).not.toContain(form);
    }
  }
});

test("the unapproved-reading check can see reading text in the export", () => {
  // Guards against a vacuous leak test: approved Our Takes do reach out/, so the file walk finds reading text.
  const approved = corpus.changePages
    .flatMap((p) => p.stated)
    .map((item) => publishableReading(item.reading))
    .filter((r) => r !== null);
  expect(approved.length).toBeGreaterThan(0);
  const all = exportedFiles()
    .map((f) => readFileSync(f, "utf8"))
    .join("\n");
  for (const r of approved) {
    expect(exportForms(r.text).some((form) => all.includes(form)), r.text.slice(0, 60)).toBe(true);
  }
});

test("source links point at official hosts", async ({ page }) => {
  await page.goto("/series/odni-ata/2026/");
  const hrefs = await page.getByRole("link", { name: /PDF/ }).evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
  expect(hrefs).toContain("https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf");
});

test("/series is a series index page, not a 404 (roadmap M3-11)", async ({ page }) => {
  const res = await page.goto("/series/");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Tracked series" })).toBeVisible();
  await expect(page.locator("a.series-card")).toHaveCount(4);
  await page.locator("a.series-card").first().click();
  await expect(page).toHaveURL(/\/series\/odni-ata\/$/);
});

test("the quote-check line says Done only on reviewed pages", async ({ page }) => {
  const line = page.locator("li", { hasText: "Every quote checked against its source section:" });
  await page.goto("/series/odni-ata/2026/");
  await expect(line).toContainText("Done");
  await page.goto("/series/cisa-yir/2025/");
  await expect(line).toContainText("Done");
  for (const path of ["/series/fbi-ic3/2024/", "/series/fbi-ic3/2025/"]) {
    await page.goto(path);
    await expect(line).toContainText("Done");
  }
  for (const path of ["/series/national-cyber-strategy/2026/"]) {
    await page.goto(path);
    await expect(line).toContainText("Not yet done: this page is a draft");
    await expect(line.getByText("Done", { exact: true })).toHaveCount(0);
  }
});

test("the methodology page says reviewed pages exist and draft pages are unreviewed", async ({ page }) => {
  await page.goto("/methodology/");
  await expect(page.getByText("nothing here should be treated as reviewed")).toHaveCount(0);
  await expect(page.getByText("draft pages are published for review and should not be treated as reviewed")).toBeVisible();
});

test("unknown route shows the 404 page", async ({ page }) => {
  const res = await page.goto("/series/not-a-series/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

for (const path of [
  "/",
  "/series/",
  "/series/odni-ata/",
  "/series/national-cyber-strategy/",
  "/series/odni-ata/2025/",
  "/series/fbi-ic3/2023/",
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
    test(`shows one to three Top changes blocks with the correct review status on ${path}`, async ({ page }) => {
      await page.goto(path);
      const blocks = page.getByRole("list", { name: "Top changes" }).getByRole("listitem");
      const n = await blocks.count();
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(3);
      await expect(page.getByRole("heading", { name: "Top changes" })).toBeVisible();
      const isDraft =
        path === "/series/odni-ata/2026/" ||
        path === "/series/fbi-ic3/2024/" ||
        path === "/series/fbi-ic3/2025/" ||
        path === "/series/cisa-yir/2025/" ||
        path === "/series/national-cyber-strategy/2026/";
      if (isDraft) {
        await expect(page.locator("#top-changes")).not.toContainText("[Example");
      } else {
        await expect(page.locator("#top-changes").getByText("Example text", { exact: true })).toBeVisible();
      }
      for (let i = 0; i < n; i++) {
        const block = blocks.nth(i);
        if (isDraft) await expect(block.getByRole("heading", { level: 3 })).not.toContainText("[Example");
        else await expect(block.getByRole("heading", { level: 3 })).toContainText("[Example");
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
    await expect(page).toHaveURL(/#changed-11$/);
    await expect(page.locator("#changed-11")).toBeInViewport();
  });

  test("the one-line summary is optional", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    await expect(page.locator(".exec-summary")).toContainText("The 2026 report is organized by region rather than by actor");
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

  test("shows each source-stated risk with its approved Our Take", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const items = page.locator("#impacts .item");
    await expect(items).toHaveCount(6);
    await expect(items.first().getByText("What the report says")).toBeVisible();
    await expect(items.first().getByText("CRQC could break the current encryption methods")).toBeVisible();
    await expect(items.first().getByRole("heading", { name: "Our Take" })).toBeVisible();
    await expect(items.first().getByText("Approved by Team")).toBeVisible();
    await expect(items.first().getByText("No Our Take yet")).toHaveCount(0);
    for (const text of unapprovedReadingTexts) await expect(items.first().getByText(text)).toHaveCount(0);
  });

  test("Changed, Added and Dropped each render their items", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    await expect(page.locator("#changed .item")).toHaveCount(25);
    await expect(page.locator("#added .item")).toHaveCount(10);
    await expect(page.locator("#dropped .item")).toHaveCount(3);
    await expect(page.locator("#changed .pair").first().locator("figure")).toHaveCount(2);
    await expect(page.locator("#changed .question").first()).toContainText("Question for the reader");
  });

  test("the detailed findings are not capped at three", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const items = page.locator("#changed .item");
    expect(await items.count()).toBeGreaterThanOrEqual(12);
    await expect(page.getByRole("list", { name: "Top changes" }).getByRole("listitem")).toHaveCount(3);
  });

  test("structural findings are listed apart from substantive ones", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const group = page.locator(".structural-group");
    await expect(group).toBeVisible();
    await expect(group).toContainText("Structural and editorial changes");
    await expect(group.getByText("Structural change").first()).toBeVisible();
  });

  test("the topic coverage audit is published with its results", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const table = page.locator("#coverage table");
    await expect(table).toBeVisible();
    await expect(page.getByRole("heading", { name: "Topic coverage" })).toBeVisible();
    await expect(table.locator("tbody tr")).not.toHaveCount(0);
    await expect(table).toContainText("Changed");
    await expect(table.locator(".tag.changed").first()).toBeVisible();
    await expect(table.locator(".tag.added").first()).toBeVisible();
    await expect(table.locator(".tag.dropped").first()).toBeVisible();
    await expect(table.locator(".tag.neutral", { hasText: "No material change" }).first()).toBeVisible();
    await expect(table.locator(".open-flag")).toHaveCount(0);
  });

  test("an open coverage row is an outlined flag on the National Cyber Strategy draft page", async ({ page }) => {
    await page.goto("/series/national-cyber-strategy/2026/");
    const flag = page.locator("#coverage .open-flag").first();
    await expect(flag).toHaveText("Open");
    await expect(flag).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("long topic tags wrap instead of overflowing at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/series/odni-ata/2026/");
    const tag = page.locator("#added-9 .item-top .tag", { hasText: "Europe: migration" });
    await expect(tag).toBeVisible();
    const box = await tag.boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  });

  test("shows evidence-backed comparison quotes on the draft page", async ({ page }) => {
    await page.goto("/series/odni-ata/2026/");
    const text = await page.locator("main").innerText();
    expect(text).toContain("The PRC remains the most active and persistent cyber threat");
    expect(text).toContain("Cyber actors from China, Russia, Iran, North Korea, and ransomware groups");
    expect(text).toContain("China almost certainly has a multifaceted, national-level strategy");
  });

  test("the reviewed IC3 2023 to 2024 page quotes both halves of each pair and words absences as not found by text match", async ({ page }) => {
    await page.goto("/series/fbi-ic3/2024/");
    await expect(page.locator("#changed .item")).toHaveCount(17);
    await expect(page.locator("#added .item")).toHaveCount(3);
    await expect(page.locator("#dropped .item")).toHaveCount(1);
    const text = await page.locator("main").innerText();
    for (const quote of [
      "Investment 39,570",
      "Investment 47,919",
      "Investment $4,570,275,683",
      "Ransomware 3,156",
      "Reported losses rose 74%, from $34.3 million to $59.6 million.",
      "47% Increase in Losses from 2023",
    ]) {
      expect(text).toContain(quote);
    }
    expect(text).toContain("not found by text match");
    expect(text).toContain("Absence check: searched all 34 pages");
    expect(text).not.toContain("does not reconcile");
    expect(text).not.toContain("no longer the second-largest");
    for (const text of unapprovedReadingTexts) await expect(page.getByText(text)).toHaveCount(0);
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

test("CISA 2024 to 2025 page is reviewed and shows its five approved Our Takes", async ({ page }) => {
  await page.goto("/series/cisa-yir/2025/");
  const line = page.locator("li", { hasText: "Every quote checked against its source section:" });
  await expect(line).toContainText("Done");
  const impacts = page.locator("#impacts");
  await expect(impacts.getByText("Approved by Team")).toHaveCount(5);
  await expect(impacts.locator("#impacts-1").getByText("Strong compliance on a concrete deadline, with a visible tail left unexplained.")).toBeVisible();
  await expect(impacts.locator("#impacts-1").getByText("Approved by Team")).toBeVisible();
  await expect(impacts.locator("time.num", { hasText: "12/20/2026" })).toHaveCount(5);
  for (const text of [
    "From broad mission language to concrete field output.",
    "From naming adversaries to showing an operational response.",
    "The most conspicuous omission between the two editions.",
    "A key early-warning metric disappears without replacement.",
  ]) {
    await expect(impacts.getByText(text)).toBeVisible();
  }
  await expect(impacts.getByText("In response, CISA issued Emergency Directive 25-03")).toBeVisible();
  await expect(page.locator("#changed-1")).toHaveCount(0);
  await expect(page.locator("#changed-6")).toHaveCount(0);
  await expect(page.locator("#changed-4")).toBeVisible();
  const body = await page.locator("body").innerText();
  expect(body).not.toMatch(/Human review|human review remains open/);
  for (const text of unapprovedReadingTexts) await expect(page.getByText(text)).toHaveCount(0);
});

test("approval badges say Approved by Team, show MM/DD/YYYY dates, and never show Mike Valdes", async ({ page }) => {
  const paths = ["/", "/methodology/", "/series/odni-ata/2026/", "/series/cisa-yir/2025/", "/series/fbi-ic3/2024/", "/series/fbi-ic3/2025/", "/contact/"];
  for (const path of paths) {
    await page.goto(path);
    const body = await page.locator("body").innerText();
    expect(body, path).not.toMatch(/Mike Valdes/i);
    expect(body, path).not.toMatch(/\bMike\b/);
    expect(body, path).not.toMatch(/named reviewer/i);
    await expect(page.getByText("Approved by Mike Valdes"), path).toHaveCount(0);
  }
  for (const [path, count, date] of [["/series/odni-ata/2026/", 6, "12/11/2026"], ["/series/cisa-yir/2025/", 5, "12/20/2026"]] as const) {
    await page.goto(path);
    const impacts = page.locator("#impacts");
    await expect(impacts.getByText("Approved by Team")).toHaveCount(count);
    await expect(impacts.locator("time.num")).toHaveCount(count);
    for (const t of await impacts.locator("time.num").allInnerTexts()) expect(t).toBe(date);
    await expect(impacts.getByText(/only appears after the team approves it/)).toBeVisible();
  }
});

test("Mike Valdes and ISO approval dates are absent from the static export", () => {
  const files = exportedFiles();
  expect(files.length).toBeGreaterThan(10);
  let teamBadges = 0;
  for (const f of files) {
    const body = readFileSync(f, "utf8");
    expect(body, f).not.toMatch(/Mike Valdes/i);
    expect(body, f).not.toMatch(/\bMike\b/);
    if (f.endsWith("index.html")) teamBadges += body.split("Approved by <!-- -->Team").length - 1;
  }
  expect(teamBadges).toBe(11);
});

test("the static export carries the Cloudflare Pages _headers file with the security headers", () => {
  const headers = readFileSync(join(process.cwd(), "out", "_headers"), "utf8");
  expect(headers).toMatch(/^\/\*\s*$/m);
  const csp = headers.match(/^\s*Content-Security-Policy:\s*(.+)$/m)?.[1] ?? "";
  for (const directive of [
    "default-src 'self'",
    "script-src 'self'",
    "connect-src 'self' https://api.web3forms.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ]) {
    expect(csp, directive).toContain(directive);
  }
  expect(csp).not.toContain("'unsafe-eval'");
  expect(headers).toMatch(/^\s*X-Frame-Options:\s*DENY\s*$/m);
  expect(headers).toMatch(/^\s*Permissions-Policy:\s*.+$/m);
  expect(headers).toMatch(/^\s*Strict-Transport-Security:\s*max-age=\d+/m);
  expect(headers).toMatch(/^\s*Referrer-Policy:\s*strict-origin-when-cross-origin\s*$/m);
  expect(headers).toMatch(/^\s*X-Content-Type-Options:\s*nosniff\s*$/m);
  expect(headers).not.toMatch(/access[_-]?key|grokbot/i);
});

test("the static export includes the prefetch segment files for methodology and themes (M3-8)", () => {
  for (const f of [
    "methodology/__next._tree.txt",
    "methodology/__next.methodology.__PAGE__.txt",
    "methodology/index.txt",
    "themes/__next._tree.txt",
    "themes/__next.themes.__PAGE__.txt",
    "themes/index.txt",
  ]) {
    expect(statSync(join(process.cwd(), "out", f)).size, f).toBeGreaterThan(0);
  }
});

test("prefetching methodology and themes causes no failed or 404 requests (M3-8)", async ({ page }) => {
  const bad: string[] = [];
  page.on("response", (res) => {
    if (res.status() >= 400) bad.push(`${res.status()} ${new URL(res.url()).pathname}`);
  });
  page.on("requestfailed", (req) => bad.push(`failed ${new URL(req.url()).pathname}`));
  for (const path of ["/", "/themes/ransomware/", "/series/cisa-yir/2025/"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const links = page.locator('a[href^="/"]');
    for (let i = 0; i < (await links.count()); i++) {
      try {
        await links.nth(i).hover({ timeout: 1500 });
      } catch {
        // Hidden links (for example inside closed menus) cannot be hovered.
      }
    }
    await page.waitForTimeout(500);
  }
  expect(bad.filter((b) => !b.includes("favicon.ico"))).toEqual([]);
});

test("National Cyber Strategy 2023 to 2026 draft page (V1-4 / M2-4)", async ({ page }) => {
  await page.goto("/series/national-cyber-strategy/2026/");
  await expect(page.locator("#top-changes").getByRole("listitem")).toHaveCount(3);
  for (const id of ["changed-1", "changed-3", "changed-4"]) {
    await expect(page.locator(`#top-changes a[href="#${id}"]`)).toHaveCount(1);
  }
  for (const id of ["changed-11", "added-4", "dropped-1", "dropped-5", "changed-12", "changed-14"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.locator("#changed-3")).toContainText("image with no text layer");
  await expect(page.locator("#changed-14")).toContainText("image with no text layer");
  await expect(page.locator("#dropped-1")).toContainText("not found by text match");
  await expect(page.locator("#coverage")).toContainText("Threat intelligence sharing, victim notification and U.S. infrastructure abuse");
  await expect(page.locator("#coverage tbody tr", { hasText: "Threat intelligence sharing, victim notification and U.S. infrastructure abuse" })).toContainText("Not found");
  await expect(page.locator("#impacts .item")).toHaveCount(0);
  await expect(page.getByText("[Example")).toHaveCount(0);
  await expect(page.getByText("Approved by")).toHaveCount(0);
});

const GAP_NOTE =
  "The jump from the March 2023 strategy to the March 2026 strategy is expected. No new national cyber strategy was released in 2024 or 2025. Related documents did come out, such as the May 2024 Implementation Plan Version 2, but they are not strategy editions.";

test("the planned-gap note shows on the National cyber strategy series and comparison pages only", async ({ page }) => {
  for (const path of ["/series/national-cyber-strategy/", "/series/national-cyber-strategy/2026/"]) {
    await page.goto(path);
    const note = page.locator("p.series-note");
    await expect(note, path).toHaveCount(1);
    await expect(note, path).toHaveText(GAP_NOTE);
    await expect(note, path).toBeVisible();
  }
  // The shared gap line on the series page is unchanged.
  await page.goto("/series/national-cyber-strategy/");
  await expect(page.locator("p.gap-note").first()).toContainText("Gaps are shown, not hidden. Earlier editions are not tracked yet.");

  const others = [
    "/",
    "/series/",
    "/series/odni-ata/",
    "/series/odni-ata/2026/",
    "/series/fbi-ic3/",
    "/series/fbi-ic3/2024/",
    "/series/fbi-ic3/2025/",
    "/series/cisa-yir/",
    "/series/cisa-yir/2025/",
    "/series/national-cyber-strategy/2023/",
  ];
  for (const path of others) {
    await page.goto(path);
    await expect(page.locator("p.series-note"), path).toHaveCount(0);
    await expect(page.getByText("No new national cyber strategy was released"), path).toHaveCount(0);
  }
});

test("the site-wide review banner is gone, while the independence notice and per-page draft labels remain", async ({ page }) => {
  for (const path of ["/", "/series/fbi-ic3/", ...CHANGE_PAGES, "/methodology/", "/contact/"]) {
    await page.goto(path);
    await expect(page.getByText("Review in progress"), path).toHaveCount(0);
    await expect(page.getByText("Draft and example pages are labeled."), path).toHaveCount(0);
    await expect(page.locator(".notice-strip"), path).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "Site notices" }).getByText("Independent project. Not affiliated with, or endorsed by, any U.S. government agency."),
      path,
    ).toBeVisible();
  }
  await page.goto("/series/");
  await expect(page.locator('a.series-card[href="/series/fbi-ic3/"]').getByText("Reviewed", { exact: true })).toBeVisible();
  await expect(page.locator('a.series-card[href="/series/national-cyber-strategy/"]').getByText("Draft", { exact: true })).toBeVisible();
  for (const path of ["/series/fbi-ic3/2024/", "/series/fbi-ic3/2025/"]) {
    await page.goto(path);
    await expect(page.locator("#coverage .open-flag"), path).toHaveCount(0);
    await expect(page.getByText("Approved by"), path).toHaveCount(0);
  }
  await page.goto("/series/national-cyber-strategy/2026/");
  await expect(page.locator("#coverage .open-flag")).toHaveCount(29);
});
