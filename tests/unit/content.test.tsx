import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { runContentCheck } from "../../scripts/check-content";
import { ExecutiveSummary } from "@/components/ExecutiveSummary";
import { ChangeSection, ImpactsSection } from "@/components/ChangeBlocks";
import { editions, series } from "@/content/sample";
import type { ChangePage, Corpus, Reading, StatedItem, TopChange } from "@/content/types";
import {
  anchorIds,
  corpus,
  editionPaths,
  editionsOf,
  getChangePage,
  getEditionById,
  hasPendingReading,
  isOfficialHost,
  MAX_TOP_CHANGES,
  NIST_CSF_TERMS,
  publishableReading,
  validateCorpus,
  visibleTopChanges,
} from "@/lib/content";

const clone = (): Corpus => {
  const copy = structuredClone(corpus);
  const placeholderIndex = copy.changePages.findIndex((page) => page.reviewStatus === "placeholder");
  if (placeholderIndex > 0) [copy.changePages[0], copy.changePages[placeholderIndex]] = [copy.changePages[placeholderIndex], copy.changePages[0]];
  return copy;
};

const cloneWithPlaceholderStatement = (): Corpus => {
  const copy = clone();
  copy.changePages[0].stated = [
    {
      id: "impacts-test",
      kind: "risk",
      title: "[Example title] Test risk",
      quote: { side: "current", text: null, page: null },
      reading: null,
      placeholder: true,
    },
  ];
  return copy;
};

describe("sample corpus", () => {
  it("is valid", () => {
    expect(validateCorpus(corpus)).toEqual([]);
  });

  it("has the four v1 series and their edition tracks", () => {
    expect(series.map((s) => s.id)).toEqual(["odni-ata", "fbi-ic3", "cisa-yir", "national-cyber-strategy"]);
    expect(series.map((s) => editionsOf(s.id).map((e) => e.label))).toEqual([
      ["2025", "2026"],
      ["2023", "2024", "2025"],
      ["2024", "2025"],
      ["2023", "2026"],
    ]);
    expect(editions).toHaveLength(9);
  });

  it("builds one route per edition", () => {
    expect(editionPaths()).toHaveLength(9);
  });

  it("uses plain topic names, not NIST CSF functions", () => {
    for (const t of corpus.themes) expect(NIST_CSF_TERMS).not.toContain(t.label.toLowerCase());
    expect(corpus.themes.map((t) => t.label)).toEqual(expect.arrayContaining(["Ransomware", "China", "Critical infrastructure"]));
  });

  it("links only to verified official hosts over https", () => {
    for (const e of editions) {
      for (const s of e.sources) {
        expect(s.url.startsWith("https://")).toBe(true);
        expect(isOfficialHost(s.url)).toBe(true);
      }
    }
  });

  it("uses the confirmed official URL for the 2025 ATA", () => {
    const ata2025 = editions.find((e) => e.id === "odni-ata-2025");
    expect(ata2025?.sources).toContainEqual(
      expect.objectContaining({
        kind: "official",
        url: "https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2025-Unclassified-Report.pdf",
      }),
    );
    expect(ata2025?.todos.some((todo) => todo.includes("official ODNI URL"))).toBe(false);
  });

  it("keeps unreviewed pages as placeholders and the reviewed drafts evidence-backed", () => {
    const ata = getChangePage("odni-ata-2026")!;
    const ic3_2024 = getChangePage("fbi-ic3-2024")!;
    const ic3_2025 = getChangePage("fbi-ic3-2025")!;
    const cisa = getChangePage("cisa-yir-2025")!;
    expect(ata.reviewStatus).toBe("draft");
    expect(ata.changes.length).toBeGreaterThan(0);
    expect(ic3_2024.reviewStatus).toBe("draft");
    expect(ic3_2024.changes.length).toBeGreaterThan(0);
    expect(ic3_2025.reviewStatus).toBe("draft");
    expect(ic3_2025.changes.length).toBeGreaterThan(0);
    expect(cisa.reviewStatus).toBe("draft");
    expect(cisa.changes.length).toBeGreaterThan(0);
    for (const page of [ata, ic3_2024, ic3_2025, cisa]) {
      for (const item of page.changes) {
        expect(item.placeholder).toBe(false);
        expect(item.quotes.length).toBeGreaterThan(0);
        for (const q of item.quotes) {
          expect(q.text).toBeTruthy();
          expect(q.page !== null ? q.page : q.section).toBeTruthy();
        }
      }
    }
    expect(ata.stated).toHaveLength(1);
    expect(ata.stated[0].placeholder).toBe(false);
    expect(ata.stated[0].quote?.page).toBeGreaterThan(0);
    expect(ata.stated[0].reading).toBeNull();
    expect(ic3_2024.stated).toHaveLength(1);
    expect(ic3_2024.stated[0].placeholder).toBe(false);
    expect(ic3_2024.stated[0].quote?.page).toBeGreaterThan(0);
    expect(ic3_2024.stated[0].reading).toBeNull();
    expect(ic3_2025.stated).toHaveLength(1);
    expect(ic3_2025.stated[0].placeholder).toBe(false);
    expect(ic3_2025.stated[0].quote?.page).toBeGreaterThan(0);
    expect(ic3_2025.stated[0].reading).toBeNull();
    expect(cisa.stated).toHaveLength(1);
    expect(cisa.stated[0].placeholder).toBe(false);
    expect(cisa.stated[0].quote?.section).toBeTruthy();
    expect(cisa.stated[0].reading).toBeNull();

    for (const p of corpus.changePages.filter((page) => page !== ata && page !== ic3_2024 && page !== ic3_2025 && page !== cisa)) {
      expect(p.reviewStatus).toBe("placeholder");
      for (const item of p.changes) {
        expect(item.placeholder).toBe(true);
        expect(item.title.startsWith("[Example")).toBe(true);
        expect(item.summary.startsWith("[Example")).toBe(true);
        for (const q of item.quotes) expect(q).toMatchObject({ text: null, page: null });
      }
      for (const item of p.stated) {
        expect(item.placeholder).toBe(true);
        expect(item.title.startsWith("[Example")).toBe(true);
        expect(item.quote).toMatchObject({ text: null, page: null });
      }
    }
  });

  it("keeps telecom, spectrum and semiconductors out of the v1 topics", () => {
    expect(corpus.themes.map((t) => t.label)).not.toContain("Telecommunications");
    expect(corpus.launchTheme.later).toEqual(expect.arrayContaining(["Telecommunications", "Spectrum", "Semiconductors"]));
  });
});

describe("executive summary content", () => {
  it("gives every change page one to three Top changes blocks with matching status", () => {
    for (const p of corpus.changePages) {
      expect(p.topChanges.length).toBeGreaterThanOrEqual(1);
      expect(p.topChanges.length).toBeLessThanOrEqual(MAX_TOP_CHANGES);
      for (const t of p.topChanges) {
        expect(["changed", "added", "dropped"]).toContain(t.kind);
        expect(t.placeholder).toBe(p.reviewStatus === "placeholder");
        expect(t.title.startsWith("[Example")).toBe(t.placeholder);
        expect(t.text.startsWith("[Example")).toBe(t.placeholder);
        expect(anchorIds(p)).toContain(t.anchor);
      }
    }
  });

  it("makes the one-line summary optional", () => {
    const summaries = corpus.changePages.map((p) => p.summary);
    expect(summaries.some((x) => x === null)).toBe(true);
    expect(summaries.every((x) => x === null || typeof x === "string")).toBe(true);
  });

  it("renders the blocks and links each to its detail section", () => {
    const page = getChangePage("odni-ata-2026")!;
    const html = renderToStaticMarkup(<ExecutiveSummary page={page} />);
    expect(html.match(/class="card top-change /g)).toHaveLength(3);
    for (const t of page.topChanges) expect(html).toContain(`href="#${t.anchor}"`);
    expect(html).toContain("Report structure differs by edition");
  });

  it("renders nothing when a page has no summary and no blocks", () => {
    const page: ChangePage = { ...getChangePage("odni-ata-2026")!, summary: null, topChanges: [] };
    expect(renderToStaticMarkup(<ExecutiveSummary page={page} />)).toBe("");
  });

  it("never renders more than three blocks, even if content is invalid", () => {
    const page = structuredClone(getChangePage("odni-ata-2026")!);
    page.topChanges = [...page.topChanges, { ...page.topChanges[0] }];
    expect(page.topChanges).toHaveLength(4);
    expect(visibleTopChanges(page)).toHaveLength(3);
  });
});

describe("validateCorpus", () => {
  it("rejects a host that is not official", () => {
    const c = clone();
    c.editions[0].sources[0].url = "https://example.com/report.pdf";
    expect(validateCorpus(c).join("\n")).toMatch(/not on the official list/);
  });

  it("rejects a non-placeholder item without a quote and page", () => {
    const c = clone();
    c.changePages[0].changes[0] = { ...c.changePages[0].changes[0], placeholder: false };
    expect(validateCorpus(c).join("\n")).toMatch(/needs a quote and a page/);
  });

  it("rejects an approved reading with no approver", () => {
    const c = cloneWithPlaceholderStatement();
    c.changePages[0].stated[0].reading = { text: "x", approved: true };
    expect(validateCorpus(c).join("\n")).toMatch(/approvedBy and approvedOn/);
  });

  it("rejects a real approver name on a placeholder page", () => {
    const c = cloneWithPlaceholderStatement();
    c.changePages[0].stated[0].reading = { text: "x", approved: true, approvedBy: "Mike Valdes", approvedOn: "2026-12-04" };
    expect(validateCorpus(c).join("\n")).toMatch(/labeled example reviewer/);
  });

  it("rejects a placeholder item that carries a quote", () => {
    const c = clone();
    c.changePages[0].changes[0].quotes[0] = { side: "previous", text: "A quote", page: 3 };
    expect(validateCorpus(c).join("\n")).toMatch(/must not carry a quote or page/);
  });

  it("rejects a NIST CSF function used as a theme", () => {
    const c = clone();
    c.themes[0].label = "Govern";
    expect(validateCorpus(c).join("\n")).toMatch(/NIST CSF/);
  });

  it("rejects an edition with no change page", () => {
    const c = clone();
    c.changePages = c.changePages.slice(1);
    expect(validateCorpus(c).join("\n")).toMatch(/no change page/);
  });
});

describe("pnpm content:check", () => {
  const quiet = { log: () => {}, error: () => {} };

  it("exits 0 for the sample content", () => {
    expect(runContentCheck(corpus, quiet)).toBe(0);
  });

  it("exits 1 on more than three Top changes blocks", () => {
    const c = structuredClone(corpus);
    c.changePages[0].topChanges.push({ ...c.changePages[0].topChanges[0] });
    const errors: string[] = [];
    expect(runContentCheck(c, { log: () => {}, error: (m: string) => errors.push(m) })).toBe(1);
    expect(errors.join("\n")).toMatch(/limit is 3/);
  });
});

describe("validateCorpus: Top changes", () => {
  const extra: TopChange = {
    kind: "changed",
    title: "[Example title] A fourth block",
    text: "[Example text] Too many.",
    anchor: "changed-1",
    placeholder: true,
  };

  it("fails on more than three Top changes blocks", () => {
    const c = clone();
    c.changePages[0].topChanges = [...c.changePages[0].topChanges, extra];
    expect(validateCorpus(c).join("\n")).toMatch(/has 4 Top changes blocks; the limit is 3/);
  });

  it("accepts exactly three blocks and zero blocks", () => {
    const c = clone();
    expect(c.changePages[0].topChanges).toHaveLength(3);
    expect(validateCorpus(c)).toEqual([]);
    c.changePages[0].topChanges = [];
    expect(validateCorpus(c)).toEqual([]);
  });

  it("fails when an anchor does not match a section or item", () => {
    const c = clone();
    c.changePages[0].topChanges[0].anchor = "changed-99";
    expect(validateCorpus(c).join("\n")).toMatch(/does not match a section or item/);
  });

  it("fails when a block links to a section of another kind", () => {
    const c = clone();
    c.changePages[0].topChanges[0].anchor = "added-1";
    expect(validateCorpus(c).join("\n")).toMatch(/is "changed" but links to "added-1"/);
  });

  it("fails on an empty title or text", () => {
    const c = clone();
    c.changePages[0].topChanges[1].title = " ";
    expect(validateCorpus(c).join("\n")).toMatch(/needs a title and text/);
  });

  it("requires the example label on placeholder blocks and on a placeholder summary", () => {
    const c = clone();
    c.changePages[0].topChanges[0].title = "A real-looking title";
    c.changePages[0].summary = "A real-looking summary";
    const problems = validateCorpus(c).join("\n");
    expect(problems).toMatch(/must start with "\[Example"/);
    expect(problems).toMatch(/placeholder summary must start with/);
  });

  it("fails on a multi-line or overlong summary", () => {
    const c = clone();
    c.changePages[0].summary = "[Example summary] line one\nline two";
    expect(validateCorpus(c).join("\n")).toMatch(/summary must be one line/);
    c.changePages[0].summary = "[Example summary] " + "x".repeat(250);
    expect(validateCorpus(c).join("\n")).toMatch(/longer than 200/);
  });

  it("does not let a non-placeholder block point at a placeholder item", () => {
    const c = clone();
    c.changePages[0].topChanges[0].placeholder = false;
    expect(validateCorpus(c).join("\n")).toMatch(/links to a placeholder item/);
  });
});

describe("tracker's reading approval gate", () => {
  const base: Reading = { text: "reading text", approved: false };

  it("hides an unapproved reading", () => {
    expect(publishableReading(base)).toBeNull();
    expect(hasPendingReading(base)).toBe(true);
  });

  it("hides a reading marked approved without an approver and date", () => {
    expect(publishableReading({ ...base, approved: true })).toBeNull();
    expect(publishableReading({ ...base, approved: true, approvedBy: "Mike Valdes" })).toBeNull();
  });

  it("shows a reading only when approved with approver and date", () => {
    const ok: Reading = { ...base, approved: true, approvedBy: "Mike Valdes", approvedOn: "2026-12-04" };
    expect(publishableReading(ok)).toEqual(ok);
    expect(hasPendingReading(ok)).toBe(false);
  });

  it("treats a missing reading as nothing pending", () => {
    expect(publishableReading(null)).toBeNull();
    expect(hasPendingReading(null)).toBe(false);
  });

  it("ships approved readings only from a labeled example reviewer, never a real name", () => {
    const readings = corpus.changePages.flatMap((p) => p.stated.map((s) => s.reading)).filter((r): r is Reading => r !== null);
    const approved = readings.filter((r) => r.approved);
    for (const r of approved) expect(r.approvedBy).toBe("[Example reviewer]");
  });

  it("does not draft a tracker reading before approval", () => {
    const page = getChangePage("odni-ata-2026")!;
    expect(page.stated.every((item) => item.reading === null)).toBe(true);
  });
});

describe("impacts and risks card", () => {
  const html = () => {
    const page = getChangePage("odni-ata-2026")!;
    return renderToStaticMarkup(<ImpactsSection items={page.stated} current={getEditionById("odni-ata-2026")!} />);
  };

  it("shows the approved state with the approver and date", () => {
    const item: StatedItem = {
      id: "impacts-example",
      kind: "impact",
      title: "[Example title] Approved example",
      quote: null,
      reading: { text: "[Example reading] Approved example text.", approved: true, approvedBy: "[Example reviewer]", approvedOn: "[Example date]" },
      placeholder: true,
    };
    const out = renderToStaticMarkup(<ImpactsSection items={[item]} current={getEditionById("odni-ata-2026")!} />);
    expect(out).toContain("Approved by [Example reviewer]");
    expect(out).toContain("[Example reading]");
  });

  it("shows the awaiting-approval state without leaking the reading text", () => {
    const item: StatedItem = {
      id: "impacts-pending",
      kind: "risk",
      title: "[Example title] Pending example",
      quote: null,
      reading: { text: "UNAPPROVED-READING-SENTINEL", approved: false },
      placeholder: true,
    };
    const out = renderToStaticMarkup(<ImpactsSection items={[item]} current={getEditionById("odni-ata-2026")!} />);
    expect(out).toContain("Awaiting approval");
    expect(out).toContain("waiting for approval");
    expect(out).not.toContain("UNAPPROVED-READING-SENTINEL");
  });

  it("shows a distinct state when no reading exists", () => {
    const out = html();
    expect(out).toContain("No reading yet");
    expect(out).toContain("The emergence of a cryptographically relevant quantum computer");
  });

  it("renders the Changed, Added and Dropped sections from data", () => {
    const page = getChangePage("odni-ata-2026")!;
    const prev = getEditionById("odni-ata-2025")!;
    const cur = getEditionById("odni-ata-2026")!;
    for (const [block, count] of [["changed", 3], ["added", 0], ["dropped", 0]] as const) {
      const items = page.changes.filter((c) => c.block === block);
      const out = renderToStaticMarkup(<ChangeSection block={block} items={items} previous={prev} current={cur} />);
      expect(out).toContain(`id="${block}"`);
      expect(out.match(/<article class="item"/g) ?? []).toHaveLength(count);
    }
  });
});
