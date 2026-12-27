import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { runContentCheck } from "../../scripts/check-content";
import { ExecutiveSummary } from "@/components/ExecutiveSummary";
import { ChangeSection, CoverageSection, ImpactsSection, formatApprovalDate, pagesLabel, quoteRows } from "@/components/ChangeBlocks";
import { editions, series } from "@/content/sample";
import type { ChangeItem, ChangePage, Corpus, CoverageEntry, Reading, StatedItem, TopChange } from "@/content/types";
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
  structuralChanges,
  substantiveChanges,
  usesProtocol,
  validateCorpus,
  visibleTopChanges,
} from "@/lib/content";

// No published change page is a placeholder any more, so the validator tests for placeholder rules
// use this labeled example page, which is not part of the corpus.
const placeholderFixture = (): ChangePage => ({
  editionId: "national-cyber-strategy-2026",
  themes: ["federal-cyber-policy"],
  summary: null,
  topChanges: [
    { kind: "changed", title: "[Example title] A topic is organized differently", text: "[Example text] Layout only.", anchor: "changed-1", placeholder: true },
    { kind: "added", title: "[Example title] A new section appears", text: "[Example text] Layout only.", anchor: "added-1", placeholder: true },
    { kind: "dropped", title: "[Example title] A term no longer matches", text: "[Example text] Layout only.", anchor: "dropped-1", placeholder: true },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "[Example title] How the topic is organized",
      summary: "[Example summary] A short, neutral description of the difference.",
      category: "structure",
      quotes: [{ side: "previous", text: null, page: null }, { side: "current", text: null, page: null }],
      terms: [],
      question: null,
      placeholder: true,
    },
    {
      id: "added-1",
      block: "added",
      title: "[Example title] A new section",
      summary: "[Example summary] What the new section covers.",
      category: null,
      quotes: [{ side: "current", text: null, page: null }],
      terms: [],
      question: null,
      placeholder: true,
    },
    {
      id: "dropped-1",
      block: "dropped",
      title: "[Example title] A term with no text match",
      summary: "[Example summary] Shown with a neutral question.",
      category: null,
      quotes: [{ side: "previous", text: null, page: null }],
      terms: [],
      question: "[Example question] Is this a change in emphasis, or only in wording?",
      placeholder: true,
    },
  ],
  stated: [],
  reviewStatus: "placeholder",
});

const clone = (): Corpus => {
  const copy = structuredClone(corpus);
  if (!copy.changePages.some((page) => page.reviewStatus === "placeholder")) copy.changePages.unshift(placeholderFixture());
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

/** Visible text of rendered markup, with tags removed. */
const visibleText = (html: string) => html.replace(/<[^>]*>/g, "");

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
    const ncs = getChangePage("national-cyber-strategy-2026")!;
    expect(ata.reviewStatus).toBe("reviewed");
    expect(ata.changes.length).toBeGreaterThan(0);
    expect(ic3_2024.reviewStatus).toBe("reviewed");
    expect(ic3_2024.changes.length).toBeGreaterThan(0);
    expect(ic3_2025.reviewStatus).toBe("reviewed");
    expect(ic3_2025.changes.length).toBeGreaterThan(0);
    expect(cisa.reviewStatus).toBe("reviewed");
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
    expect(ata.stated).toHaveLength(6);
    for (const item of ata.stated) {
      expect(item.placeholder).toBe(false);
      expect(item.quote?.page).toBeGreaterThan(0);
    }
    expect(ic3_2024.stated).toHaveLength(1);
    expect(ic3_2024.stated[0].placeholder).toBe(false);
    expect(ic3_2024.stated[0].quote?.page).toBeGreaterThan(0);
    expect(ic3_2024.stated[0].reading).toBeNull();
    expect(ic3_2025.stated).toHaveLength(1);
    expect(ic3_2025.stated[0].placeholder).toBe(false);
    expect(ic3_2025.stated[0].quote?.page).toBeGreaterThan(0);
    expect(ic3_2025.stated[0].reading).toBeNull();
    // impacts-1 to impacts-5 carry the team's approved CISA Our Takes (Dec 20, 2026).
    expect(cisa.stated).toHaveLength(5);
    for (const item of cisa.stated) {
      expect(item.placeholder).toBe(false);
      expect(item.quote?.section).toBeTruthy();
    }
    expect(cisa.stated[0].reading).toMatchObject({ approved: true, approvedBy: "Team", approvedOn: "2026-12-20" });
    expect(ncs.reviewStatus).toBe("draft");
    expect(ncs.changes.length).toBeGreaterThan(0);
    for (const item of ncs.changes) {
      expect(item.placeholder).toBe(false);
      expect(item.quotes.length).toBeGreaterThan(0);
      for (const q of item.quotes) {
        expect(q.text).toBeTruthy();
        expect(q.page).toBeGreaterThan(0);
      }
    }

    for (const p of corpus.changePages.filter((page) => page !== ata && page !== ic3_2024 && page !== ic3_2025 && page !== cisa && page !== ncs)) {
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
    expect(html).toContain("The report now says what it expects for Taiwan, and when");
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
    c.changePages = c.changePages.filter((page) => page.editionId !== "fbi-ic3-2025");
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

describe("Our Take approval gate", () => {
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

  it("ships approved readings only from a labeled example reviewer or the team, never a real name", () => {
    const readings = corpus.changePages.flatMap((p) => p.stated.map((s) => s.reading)).filter((r): r is Reading => r !== null);
    const approved = readings.filter((r) => r.approved);
    for (const r of approved) expect(["[Example reviewer]", "Team"]).toContain(r.approvedBy);
    for (const r of approved.filter((x) => x.approvedBy === "Team")) expect(r.approvedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("publishes an Our Take only when it carries Mike's approval", () => {
    for (const p of corpus.changePages) {
      for (const item of p.stated) {
        if (item.reading === null) continue;
        if (item.reading.approved) {
          expect(item.reading.approvedBy).toBeTruthy();
          expect(item.reading.approvedOn).toBeTruthy();
          expect(publishableReading(item.reading)).not.toBeNull();
        } else {
          expect(publishableReading(item.reading)).toBeNull();
        }
      }
    }
    const ic3 = getChangePage("fbi-ic3-2024")!;
    expect(ic3.stated.every((item) => item.reading === null)).toBe(true);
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
    expect(out).toContain("Our Take awaiting approval");
    expect(out).toContain("waiting for approval");
    expect(out).not.toContain("UNAPPROVED-READING-SENTINEL");
  });

  it("shows a distinct state when no reading exists", () => {
    const item: StatedItem = {
      id: "impacts-none",
      kind: "risk",
      title: "[Example title] No reading example",
      quote: null,
      reading: null,
      placeholder: true,
    };
    const out = renderToStaticMarkup(<ImpactsSection items={[item]} current={getEditionById("odni-ata-2026")!} />);
    expect(out).toContain("No Our Take yet");
  });

  it("shows the approved Our Take on every ATA impact and risk", () => {
    const out = html();
    expect(out).toContain("CRQC could break the current encryption methods");
    expect(out).toContain("Quantum has moved from a footnote to a named threat.");
    expect(out).toContain("The report calls an escalatory spiral the most dangerous thing Russia poses");
    expect(out).toContain("In 2026, biotechnology has been broadened and placed in the WMD section");
    expect(out).not.toContain("No Our Take yet");
    expect(out).not.toContain("Our Take awaiting approval");
    expect(out).toContain("Approved by Team");
    expect(out).not.toContain("Mike Valdes");
    expect(out).toContain('<time class="num" dateTime="2026-12-11">12/11/2026</time>');
    expect(out).not.toContain(">2026-12-11<");
  });

  it("renders the Changed, Added and Dropped sections from data", () => {
    const page = getChangePage("odni-ata-2026")!;
    const prev = getEditionById("odni-ata-2025")!;
    const cur = getEditionById("odni-ata-2026")!;
    for (const [block, count] of [["changed", 25], ["added", 10], ["dropped", 3]] as const) {
      const items = page.changes.filter((c) => c.block === block);
      const out = renderToStaticMarkup(<ChangeSection block={block} items={items} previous={prev} current={cur} />);
      expect(out).toContain(`id="${block}"`);
      expect(out.match(/<article class="item"/g) ?? []).toHaveLength(count);
    }
  });
});

/**
 * A page built with the comparative analysis protocol (roadmap V6): every finding carries a
 * classification, a topic, the dimension that changed, paired evidence and a coverage audit.
 */
const protocolItem = (over: Partial<ChangeItem> = {}): ChangeItem => ({
  id: "changed-1",
  block: "changed",
  title: "A topic is assessed differently",
  summary: "The two editions assess the same topic differently.",
  category: "scope",
  quotes: [
    { side: "previous", text: "The older edition assesses the topic.", page: 4 },
    { side: "current", text: "The newer edition assesses the topic in different terms.", page: 5 },
  ],
  terms: [],
  question: "How should a reader compare the two assessments?",
  placeholder: false,
  classification: "substantive",
  topic: "A topic",
  dimensions: ["framing"],
  previousAssessment: "The older edition assesses the topic in one way.",
  currentAssessment: "The newer edition assesses the topic in another way.",
  change: "The framing of the topic changed.",
  significance: "A reader comparing the two editions would notice this.",
  findingStatus: "draft",
  ...over,
});

const protocolCoverage = (over: Partial<CoverageEntry> = {}): CoverageEntry => ({
  topic: "A topic",
  result: "changed",
  itemId: "changed-1",
  reviewed: true,
  ...over,
});

const protocolPage = (over: Partial<ChangePage> = {}): ChangePage => ({
  editionId: "odni-ata-2026",
  themes: ["china"],
  summary: null,
  topChanges: [
    { kind: "changed", title: "A topic is assessed differently", text: "The framing of the topic changed.", anchor: "changed-1", placeholder: false },
  ],
  changes: [protocolItem()],
  stated: [],
  coverage: [protocolCoverage()],
  reviewStatus: "draft",
  ...over,
});

const withProtocolPage = (page: ChangePage): Corpus => {
  const c = clone();
  const index = c.changePages.findIndex((p) => p.editionId === page.editionId);
  c.changePages[index] = page;
  return c;
};

describe("validateCorpus: comparative analysis protocol", () => {
  it("accepts a protocol page with paired evidence and a coverage audit", () => {
    expect(validateCorpus(withProtocolPage(protocolPage()))).toEqual([]);
  });

  it("requires every finding to carry a classification", () => {
    const item = protocolItem();
    delete item.classification;
    expect(validateCorpus(withProtocolPage(protocolPage({ changes: [item] }))).join("\n")).toMatch(/no classification/);
  });

  it("requires a canonical topic and a change dimension", () => {
    const problems = validateCorpus(withProtocolPage(protocolPage({ changes: [protocolItem({ topic: "" })] }))).join("\n");
    expect(problems).toMatch(/needs a canonical topic/);
    expect(
      validateCorpus(withProtocolPage(protocolPage({ changes: [protocolItem({ dimensions: [] })] }))).join("\n"),
    ).toMatch(/needs at least one change dimension/);
  });

  it("requires evidence from both editions on a changed finding", () => {
    const item = protocolItem({ quotes: [{ side: "current", text: "Only the newer edition.", page: 5 }] });
    expect(validateCorpus(withProtocolPage(protocolPage({ changes: [item] }))).join("\n")).toMatch(/needs evidence from both editions/);
  });

  it("rejects the same quote used by two findings", () => {
    const second = protocolItem({ id: "changed-2", topic: "Another topic" });
    const problems = validateCorpus(withProtocolPage(protocolPage({ changes: [protocolItem(), second] }))).join("\n");
    expect(problems).toMatch(/reuses a quote already used by/);
  });

  it("rejects two findings on the same topic and dimension", () => {
    const second = protocolItem({ id: "changed-2", quotes: [{ side: "previous", text: "Other.", page: 6 }, { side: "current", text: "Other too.", page: 7 }] });
    const problems = validateCorpus(withProtocolPage(protocolPage({ changes: [protocolItem(), second] }))).join("\n");
    expect(problems).toMatch(/overlaps changed-1 on the topic "A topic"/);
  });

  it("requires a topic coverage audit", () => {
    expect(validateCorpus(withProtocolPage(protocolPage({ coverage: [] }))).join("\n")).toMatch(/needs a topic coverage audit/);
  });

  it("requires a note on a coverage row that is not reviewed yet", () => {
    const problems = validateCorpus(withProtocolPage(protocolPage({ coverage: [protocolCoverage({ reviewed: false })] }))).join("\n");
    expect(problems).toMatch(/is not reviewed and needs a note/);
  });

  it("requires the finding id, or a note, on an added or dropped coverage row", () => {
    const problems = validateCorpus(
      withProtocolPage(protocolPage({ coverage: [protocolCoverage({ result: "dropped", itemId: null })] })),
    ).join("\n");
    expect(problems).toMatch(/needs either the id of the finding that carries it or a note/);
  });

  it("requires a coverage row for every topic a finding uses", () => {
    const problems = validateCorpus(withProtocolPage(protocolPage({ coverage: [protocolCoverage({ topic: "Another topic" })] }))).join("\n");
    expect(problems).toMatch(/missing from the coverage audit/);
  });

  it("requires a note on the numbers a finding compares", () => {
    const item = protocolItem({ title: "A number changed", summary: "The report states 25 percent." });
    expect(validateCorpus(withProtocolPage(protocolPage({ changes: [item] }))).join("\n")).toMatch(/needs a note on its unit/);
  });

  it("requires a reviewer note on a dropped finding, because absence needs a documented search", () => {
    const item = protocolItem({
      id: "dropped-1",
      block: "dropped",
      title: "A topic is not found in the newer edition",
      quotes: [{ side: "previous", text: "The older edition assesses the topic.", page: 4 }],
      topic: "A topic",
    });
    const page = protocolPage({
      changes: [item],
      coverage: [protocolCoverage({ result: "dropped", itemId: "dropped-1" })],
      topChanges: [],
    });
    expect(validateCorpus(withProtocolPage(page)).join("\n")).toMatch(/absence claim and needs a reviewer note/);
  });

  it("requires a neutral category on a structural finding", () => {
    const item = protocolItem({ id: "changed-2", topic: "Another topic", classification: "structural", category: null });
    expect(validateCorpus(withProtocolPage(protocolPage({ changes: [protocolItem(), item] }))).join("\n")).toMatch(/needs a neutral change category/);
  });

  it("keeps structural findings out of the executive summary", () => {
    const item = protocolItem({ classification: "structural" });
    const page = protocolPage({ changes: [item], topChanges: [{ kind: "changed", title: "A topic", text: "A topic", anchor: "changed-1", placeholder: false }] });
    expect(validateCorpus(withProtocolPage(page)).join("\n")).toMatch(/points at a structural finding/);
  });
});

describe("comparative analysis rendering", () => {
  const prev = getEditionById("odni-ata-2025")!;
  const cur = getEditionById("odni-ata-2026")!;

  it("lists structural findings apart from substantive ones", () => {
    const items = [
      protocolItem(),
      protocolItem({ id: "changed-2", topic: "Another topic", classification: "structural", category: "structure" }),
    ];
    const out = renderToStaticMarkup(<ChangeSection block="changed" items={items} previous={prev} current={cur} />);
    expect(out).toContain("Structural and editorial changes");
    expect(out).toContain("Structural change");
    expect(out.match(/<article class="item"/g) ?? []).toHaveLength(2);
  });

  it("shows the topic, the dimension and what changed", () => {
    const out = renderToStaticMarkup(<ChangeSection block="changed" items={[protocolItem()]} previous={prev} current={cur} />);
    expect(out).toContain("A topic");
    expect(out).toContain("Framing");
    expect(out).toContain("What changed:");
    expect(out).toContain("Why it matters to a reader:");
  });

  it("renders the coverage audit with its pages and results", () => {
    const page = protocolPage({
      coverage: [protocolCoverage({ previousPages: [4, 5], currentPages: [6], result: "changed" })],
    });
    const out = renderToStaticMarkup(<CoverageSection page={page} previous={prev} current={cur} />);
    expect(out).toContain("Topic coverage");
    // Page labels are split into nowrap spans (L5), so compare the visible text.
    expect(visibleText(out)).toContain("pp. 4-5");
    expect(visibleText(out)).toContain("p. 6");
    expect(out).toContain("Changed");
  });

  it("marks a coverage row that is not reviewed yet", () => {
    const page = protocolPage({ coverage: [protocolCoverage({ reviewed: false, note: "Still to check." })] });
    const out = renderToStaticMarkup(<CoverageSection page={page} previous={prev} current={cur} />);
    expect(out).toContain("Open");
  });

  it("colors each coverage result the way the homepage example does", () => {
    const rows = (["changed", "added", "dropped", "unchanged", "structural"] as const).map((result) =>
      protocolCoverage({ topic: "Topic " + result, result, itemId: null, reviewed: true }),
    );
    const out = renderToStaticMarkup(<CoverageSection page={protocolPage({ coverage: rows })} previous={prev} current={cur} />);
    expect(out).toMatch(/<span class="tag changed">.*?Changed<\/span>/);
    expect(out).toMatch(/<span class="tag added">.*?Added<\/span>/);
    expect(out).toMatch(/<span class="tag dropped">.*?Dropped<\/span>/);
    expect(out).toMatch(/<span class="tag neutral">No material change<\/span>/);
    expect(out).toMatch(/<span class="tag neutral">Structural only<\/span>/);
    expect(out).not.toContain("tag teal");
    expect(out).not.toContain("open-flag");
  });

  it("shows an open row as an outlined flag, apart from the Changed tag", () => {
    const page = protocolPage({ coverage: [protocolCoverage({ result: "changed", reviewed: false, note: "Still to check." })] });
    const out = renderToStaticMarkup(<CoverageSection page={page} previous={prev} current={cur} />);
    expect(out).toContain('<span class="tag changed">');
    expect(out).toContain('<span class="open-flag">Open</span>');
  });
});

describe("the ATA 2025 to 2026 comparison (roadmap V6-6)", () => {
  const page = getChangePage("odni-ata-2026")!;

  it("is built with the comparative analysis protocol", () => {
    expect(usesProtocol(page)).toBe(true);
    for (const item of page.changes) {
      expect(item.classification).toBeDefined();
      expect(item.topic).toBeTruthy();
      expect(item.dimensions?.length).toBeGreaterThan(0);
      expect(item.change).toBeTruthy();
      expect(item.significance).toBeTruthy();
      expect(item.findingStatus).toBe("reviewed");
    }
  });

  it("carries more than a dozen substantive findings", () => {
    const substantive = substantiveChanges(page).filter((item) => item.classification === "substantive");
    expect(substantive.length).toBeGreaterThanOrEqual(12);
  });

  it("keeps structural findings apart from substantive ones", () => {
    const structural = structuralChanges(page);
    expect(structural.length).toBeGreaterThan(0);
    for (const item of structural) expect(item.category).toBeTruthy();
    for (const item of structural) expect(substantiveChanges(page)).not.toContain(item);
  });

  it("ranks only substantive findings in the executive summary", () => {
    for (const t of page.topChanges) {
      const target = page.changes.find((item) => item.id === t.anchor);
      expect(target).toBeDefined();
      expect(target?.classification).not.toBe("structural");
    }
  });

  it("accounts for every finding in the topic coverage audit", () => {
    const coverage = page.coverage ?? [];
    expect(coverage.length).toBeGreaterThan(0);
    for (const item of page.changes) {
      expect(coverage.some((row) => row.topic.toLowerCase() === item.topic?.toLowerCase())).toBe(true);
    }
    for (const row of coverage) {
      if (row.itemId) expect(page.changes.some((item) => item.id === row.itemId)).toBe(true);
    }
  });

  it("cites a page for every quote on the page", () => {
    for (const item of page.changes) {
      for (const q of item.quotes) {
        expect(q.text).toBeTruthy();
        expect(q.page).toBeGreaterThan(0);
      }
    }
  });

  it("is reviewed, with six impacts and risks that each carry an approved Our Take", () => {
    expect(page.reviewStatus).toBe("reviewed");
    expect(page.stated.map((item) => item.id)).toEqual(["impacts-1", "impacts-2", "impacts-3", "impacts-4", "impacts-5", "impacts-6"]);
    for (const item of page.stated) {
      expect(item.reading).toMatchObject({ approved: true, approvedBy: "Team", approvedOn: "2026-12-11" });
      expect(publishableReading(item.reading)).not.toBeNull();
    }
  });

  it("quotes each impact once and keeps the p. 13 swap on impacts-1", () => {
    const quotes = page.stated.map((item) => item.quote?.text);
    expect(new Set(quotes).size).toBe(quotes.length);
    expect(page.stated[0].quote).toMatchObject({ page: 13 });
    expect(page.stated[0].quote?.text).toMatch(/^CRQC could break the current encryption methods/);
    const allQuotes = page.changes.flatMap((c) => c.quotes.map((q) => q.text));
    for (const q of quotes) expect(allQuotes).not.toContain(q);
  });

  it("resolves the open coverage rows and the dropped rows", () => {
    const rows = page.coverage ?? [];
    expect(rows.filter((r) => !r.reviewed)).toHaveLength(0);
    for (const id of ["dropped-1", "dropped-2", "dropped-4"]) {
      const finding = page.changes.find((c) => c.id === id)!;
      expect(finding.reviewerNote).not.toMatch(/A person should confirm/);
      expect(rows.find((r) => r.itemId === id)?.note ?? "").not.toMatch(/A person should confirm/);
    }
    expect(page.changes.find((c) => c.id === "dropped-1")!.summary).toMatch(/not found by text match/);
    expect(page.changes.find((c) => c.id === "dropped-4")!.change).toMatch(/not found by text match/);
  });

  it("carries 20 substantive changed, 10 added and 3 dropped findings, plus 5 structural", () => {
    const count = (block: string, classification: string) =>
      page.changes.filter((c) => c.block === block && c.classification === classification).length;
    expect(count("changed", "substantive")).toBe(20);
    expect(count("added", "substantive")).toBe(10);
    expect(count("dropped", "substantive")).toBe(3);
    expect(page.changes.filter((c) => c.classification === "structural")).toHaveLength(5);
    expect(page.changes).toHaveLength(38);
  });

  it("reclassifies the North Korea revenue and China espionage findings as changes", () => {
    const ids = page.changes.map((c) => c.id);
    expect(ids).not.toContain("added-4");
    expect(ids).not.toContain("dropped-3");
    const revenue = page.changes.find((c) => c.id === "changed-21")!;
    expect(revenue.block).toBe("changed");
    expect(revenue.classification).toBe("substantive");
    expect(revenue.dimensions).toEqual(["scale", "resilience"]);
    expect(revenue.quotes.find((q) => q.side === "current")).toMatchObject({ page: 24, source: "mirror" });
    const espionage = page.changes.find((c) => c.id === "changed-22")!;
    expect(espionage.block).toBe("changed");
    expect(espionage.quotes.find((q) => q.side === "current")).toMatchObject({
      page: 21,
      source: "mirror",
      text: "In addition, China has shown its ability to compromise U.S. infrastructure through formidable cyber capabilities for both espionage and strategic advantage in the event of a conflict.",
    });
    expect(espionage.reviewerNote).toMatch(/no text layer/i);
    const rows = page.coverage ?? [];
    expect(rows.find((r) => r.topic === "North Korea revenue")).toMatchObject({ result: "changed", itemId: "changed-21" });
    expect(rows.find((r) => r.topic === "China economic espionage")).toMatchObject({ result: "changed", itemId: "changed-22" });
  });

  it("quotes the full 2026 sentence on the domestic terrorism finding", () => {
    const item = page.changes.find((c) => c.id === "changed-5")!;
    const current = item.quotes.find((q) => q.side === "current")!;
    expect(current.page).toBe(9);
    expect(current.text).toMatch(/^While al-Qa‘ida and ISIS maintain the intent to launch operations targeting the U\.S\., the most likely/);
    expect(current.text).toMatch(/in June 2025\.$/);
  });

  it("uses the printed curly quote marks where the PDFs print them", () => {
    for (const id of ["changed-1", "changed-5", "changed-6", "changed-13", "changed-21", "added-8", "dropped-2"]) {
      const item = page.changes.find((c) => c.id === id)!;
      for (const q of item.quotes) expect(q.text, id).not.toContain("'");
    }
  });

  it("renders a mirror-copy quote with the mirror link and a label", () => {
    const item = page.changes.find((c) => c.id === "changed-21")!;
    const out = renderToStaticMarkup(
      <ChangeSection block="changed" items={[item]} previous={getEditionById("odni-ata-2025")!} current={getEditionById("odni-ata-2026")!} />,
    );
    expect(out).toContain("https://www.intelligence.senate.gov/wp-content/uploads/2026/03/ATA-2026-unclassified-16-Mar-FINAL.pdf#page=24");
    expect(out).toContain("Page 24, 2026 PDF (mirror copy)");
    expect(out).toContain("https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2025-Unclassified-Report.pdf#page=27");
  });

  it("records the search behind every absence claim", () => {
    for (const item of page.changes.filter((c) => c.block === "dropped")) {
      expect(item.reviewerNote).toBeTruthy();
      expect(item.reviewerNote).toMatch(/searched all 34 pages/i);
    }
  });
});

describe("the IC3 2023 to 2024 comparison (roadmap V6-8)", () => {
  const page = getChangePage("fbi-ic3-2024")!;
  const find = (id: string) => page.changes.find((c) => c.id === id)!;
  const quoted = (id: string, side: "previous" | "current") =>
    find(id)
      .quotes.filter((q) => q.side === side)
      .map((q) => `p${q.page}: ${q.text}`)
      .join(" | ");
  const prose = (id: string) => {
    const c = find(id);
    return [c.title, c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.question].join(" ");
  };

  it("is built with the comparative analysis protocol and is reviewed", () => {
    expect(usesProtocol(page)).toBe(true);
    expect(page.reviewStatus).toBe("reviewed");
    expect(page.changes).toHaveLength(21);
    expect(page.changes.filter((c) => c.block === "changed")).toHaveLength(17);
    expect(page.changes.filter((c) => c.block === "added")).toHaveLength(3);
    expect(page.changes.filter((c) => c.block === "dropped")).toHaveLength(1);
    expect(page.changes.filter((c) => c.classification === "substantive")).toHaveLength(14);
    expect(page.changes.filter((c) => c.classification === "structural")).toHaveLength(7);
    for (const row of page.coverage ?? []) expect(row.reviewed).toBe(true);
    expect(page.stated.every((item) => item.reading === null)).toBe(true);
  });

  it("quotes the complaint count and the loss figure for both editions in each compared pair", () => {
    const pairs: Record<string, { previous: string[]; current: string[] }> = {
      "changed-2": { previous: ["p20: Investment 39,570", "p21: Investment $4,570,275,683"], current: ["p18: Investment 47,919", "p19: Investment $6,570,639,864"] },
      "changed-4": { previous: ["p20: Extortion 48,223", "p21: Extortion $74,821,835"], current: ["p18: Extortion 86,415", "p19: Extortion $143,185,736"] },
      "changed-5": { previous: ["p20: Personal Data Breach 55,851", "p21: Personal Data Breach $744,219,879"], current: ["p18: Personal Data Breach 64,882", "p19: Personal Data Breach $1,453,296,303"] },
      "changed-6": { previous: ["p20: Phishing/Spoofing 298,878", "p21: Phishing/Spoofing $18,728,550"], current: ["p18: Phishing/Spoofing 193,407", "p19: Phishing/Spoofing $70,013,036"] },
      "changed-7": { previous: ["p20: Employment 15,443", "p21: Employment $70,234,079"], current: ["p18: Employment 20,044", "p19: Employment $264,223,271"] },
      "changed-8": { previous: ["p20: Tech Support 37,560", "p21: Tech Support $924,512,658"], current: ["p18: Tech Support 36,002", "p19: Tech Support $1,464,755,976"] },
      "changed-9": { previous: ["p20: Non-payment/Non-Delivery 50,523", "p21: Non-payment/Non-Delivery $309,648,416"], current: ["p18: Non-Payment/Non-Delivery 49,572", "p19: Non-Payment/Non-Delivery $785,436,888"] },
      "changed-10": { previous: ["p20: BEC 21,489", "p21: BEC $2,946,830,270"], current: ["p18: Business Email Compromise 21,442", "p19: Business Email Compromise $2,770,151,146"] },
      "changed-11": { previous: ["p20: Confidence/Romance 17,823", "p21: Confidence/Romance $652,544,805"], current: ["p18: Confidence Fraud/Romance 17,910", "p19: Confidence Fraud/Romance $672,009,052"] },
      "changed-12": { previous: ["p20: Credit Card/Check Fraud 13,718", "p21: Credit Card/Check Fraud $173,627,614"], current: ["p18: Credit Card/Check Fraud 12,876", "p19: Credit Card/Check Fraud $199,889,841"] },
      "changed-13": { previous: ["p20: Ransomware 2,825", "p21: Ransomware* $59,641,384"], current: ["p18: Ransomware 3,156", "p19: Ransomware $12,473,156"] },
    };
    for (const [id, want] of Object.entries(pairs)) {
      for (const text of want.previous) expect(quoted(id, "previous"), id).toContain(text);
      for (const text of want.current) expect(quoted(id, "current"), id).toContain(text);
    }
    expect(quoted("changed-13", "previous")).toContain("p3: After a brief downturn in 2022");
    expect(quoted("changed-13", "previous")).toContain("Reported losses rose 74%, from $34.3 million to $59.6 million.");
  });

  it("does not call the 47 percent crypto-investment increase a mismatch, and quotes it", () => {
    expect(prose("changed-3")).not.toMatch(/does not reconcile|revised 2023 baseline|revised baseline/i);
    expect(prose("changed-3")).toContain("46.5 percent");
    expect(quoted("changed-3", "current")).toContain("p36: 47% Increase in Losses from 2023");
    expect(quoted("changed-3", "previous")).toContain("$3.96 billion in 2023");
  });

  it("keeps business email compromise second in the loss table in both editions", () => {
    const c = find("changed-10");
    expect(prose("changed-10")).not.toMatch(/no longer the second/i);
    expect(c.change).toMatch(/second-largest line in the loss table in both editions/);
    expect(quoted("changed-10", "previous")).toContain("The second-costliest type of crime was business e-mail compromise (BEC)");
  });

  it("does not present the introduction's 9 percent as a source error", () => {
    const c = find("changed-13");
    expect(c.title).not.toMatch(/sharply|disagrees/i);
    expect(prose("changed-13")).not.toMatch(/sharply|do not agree|does not reconcile|disagrees/i);
    expect(c.change).toMatch(/not shown to measure the same thing/);
    expect(quoted("changed-13", "current")).toContain("p3: ransomware was again the most pervasive threat to critical infrastructure, with complaints rising 9% from 2023.");
  });

  it("records an absence search for every absence claim and words it as not found by text match", () => {
    for (const id of ["added-1", "changed-16", "changed-18", "dropped-1"]) {
      const note = find(id).reviewerNote ?? "";
      expect(note, id).toMatch(/Absence check: searched all (34|47) pages/);
      expect(note, id).toMatch(/not found by text match/i);
    }
    const row17 = (page.coverage ?? []).find((r) => r.topic === "Dedicated report sections")!;
    expect(row17.itemId).toBe("added-2");
    expect(row17.note).toMatch(/Absence check: searched all 34 pages/);
    expect(row17.note).toMatch(/Not found by text match/);
    expect(row17.note).toMatch(/elder fraud/);
    expect(row17.note).toMatch(/pp\. 11, 12, 20, 21 and 34/);
    for (const id of ["added-1", "dropped-1"]) {
      expect(prose(id), id).not.toMatch(
        /has no counterpart|no counterpart anywhere|leave out|does not publish|publishes no|has no elder-fraud|has no equivalent|did not offer|no equivalent aggregate in/i,
      );
    }
    expect(find("added-1").numericNote).toMatch(/not found by text match/i);
    expect(find("added-1").significance).toMatch(/not found by text match/i);
    expect(page.summary).not.toMatch(/did not publish/);
    expect(find("dropped-1").title).toMatch(/not found by text match/);
    expect(find("added-1").title).toMatch(/not found by text match/);
  });

  it("quotes the 2024 descriptor loss figure in dropped-1 on its page", () => {
    expect(quoted("dropped-1", "current")).toContain("p10: Descriptor** Cryptocurrency $9,322,335,911");
    expect(find("dropped-1").currentAssessment).toContain("$9,322,335,911");
  });

  it("avoids conclusion-style phrases in changed-12 and changed-16", () => {
    expect(prose("changed-12")).not.toMatch(/wrong picture/i);
    expect(prose("changed-16")).not.toMatch(/would be wrong/i);
  });

  it("describes changed-4 with a ratio, not an adjective", () => {
    expect(find("changed-4").significance).not.toMatch(/close to double/);
    expect(find("changed-4").significance).toMatch(/1\.79 times/);
  });

  it("renders every quote of a multi-quote finding with its page", () => {
    const out = renderToStaticMarkup(
      <ChangeSection block="changed" items={[find("changed-2")]} previous={getEditionById("fbi-ic3-2023")!} current={getEditionById("fbi-ic3-2024")!} />,
    );
    for (const text of ["Investment 39,570", "Investment $4,570,275,683", "Investment 47,919", "Investment $6,570,639,864"]) {
      expect(out).toContain(text);
    }
  });

  it("shows only the 2024 figure in each 2024 table extract and labels extracts as table extractions", () => {
    for (const n of [2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]) {
      const c = find("changed-" + n);
      const tables = c.quotes.filter((q) => q.kind === "table");
      expect(tables, c.id).toHaveLength(4);
      for (const q of tables) expect(q.text, c.id).toMatch(/^[^\d$]+ \$?\d[\d,]*\*?$/);
      expect(prose(c.id) + (c.numericNote ?? "") + (c.reviewerNote ?? ""), c.id).not.toMatch(/2022 (figure|loss value|values)|with 2022/);
    }
    const out = renderToStaticMarkup(
      <ChangeSection block="changed" items={[find("changed-2")]} previous={getEditionById("fbi-ic3-2023")!} current={getEditionById("fbi-ic3-2024")!} />,
    );
    expect(out).toContain("Table extraction, page 18, 2024 PDF");
    expect(out).not.toContain("39,570 30,529");
  });

  it("puts the two editions' versions of each figure side by side", () => {
    const rows = quoteRows(find("changed-2").quotes, "rows");
    expect(rows.map((r) => r.map((q) => q.side))).toEqual([
      ["previous", "current"],
      ["previous", "current"],
    ]);
    const mixed = quoteRows(find("changed-10").quotes, "rows");
    expect(mixed.map((r) => r.length)).toEqual([1, 1, 2, 2]);
  });

  it("uses the report's own graphic wording for the 33 percent loss increase and flags it as image text", () => {
    const image = find("changed-1").quotes.find((q) => q.text === "33% Increase in Losses from 2023")!;
    expect(image.page).toBe(4);
    expect(image.side).toBe("current");
    expect(image.inTextLayer).toBe(false);
    expect(find("changed-1").currentAssessment).toContain("'33% Increase in Losses from 2023'");
    expect(page.topChanges[0].text).toContain("33% Increase in Losses from 2023");
    const out = renderToStaticMarkup(
      <ChangeSection block="changed" items={[find("changed-1")]} previous={getEditionById("fbi-ic3-2023")!} current={getEditionById("fbi-ic3-2024")!} />,
    );
    expect(out).toContain("Chart label, page 4, 2024 PDF");
    expect(out).toContain("not in the PDF text layer");
  });

  it("frames changed-16 around the wider 2024 cyber-threat language and quotes both definitions", () => {
    const c = find("changed-16");
    expect(c.title).toMatch(/reaches beyond ransomware/);
    expect(quoted("changed-16", "current")).toContain("Cyber threats include ransomware, viruses and malware, data breaches, Denial of Service (DoS) attacks, and other attack vectors.");
    expect(quoted("changed-16", "previous")).toContain("affected by a ransomware attack");
    expect(prose("changed-16")).not.toMatch(/would be wrong|has no counterpart|does not publish/i);
    expect(c.reviewerNote).toMatch(/not found by text match/i);
  });

  it("lays out every IC3 2023 to 2024 finding in rows, and leaves pages other than the two IC3 pages on the default layout", () => {
    for (const c of page.changes) expect(c.quoteLayout, c.id).toBe("rows");
    // IC3 2024-2025 uses rows too since Mike's Dec 20, 2026 layout approval.
    for (const other of corpus.changePages.filter((p) => p !== page && p.editionId !== "fbi-ic3-2025"))
      for (const c of other.changes) expect(c.quoteLayout, other.editionId + " " + c.id).toBeUndefined();
    expect(quoteRows([find("changed-2").quotes[0], find("changed-2").quotes[1], find("changed-2").quotes[2]]).map((r) => r.length)).toEqual([1, 1, 1]);
  });

  it("no longer carries changed-17 as a finding", () => {
    expect(page.changes.some((c) => c.id === "changed-17")).toBe(false);
    for (const row of page.coverage ?? []) expect(row.itemId).not.toBe("changed-17");
  });

  it("keeps changed-18 and changed-14 consistent with the PDFs", () => {
    expect(find("changed-18").significance).toMatch(/^Three of the variants in the 2024 ranking \(RansomHub, FOG and PLAY\)/);
    expect(quoted("changed-18", "current")).toContain("1. Akira 2. LockBit 3. RansomHub 4. FOG 5. PLAY");
    expect(find("changed-18").reviewerNote).toMatch(/Absence check: searched all 34 pages/);
    expect(find("changed-14").significance).not.toMatch(/names this group first/);
    expect(quoted("changed-14", "current")).toContain("As a group, those over the age of 60 suffered the most losses and submitted the most complaints.");
    expect(find("added-1").reviewerNote).toMatch(/pp?\. 4 .*p\. 15|p\. 4 \(/);
  });

  it("marks our own cryptocurrency arithmetic with an asterisk and a footnote, and quotes the printed totals", () => {
    for (const id of ["changed-3", "dropped-1"]) {
      const text = [find(id).change, find(id).numericNote].join(" ");
      expect(text, id).toMatch(/\d\*/);
      expect(text, id).toContain("* Our calculation from the printed figures; the report does not state it.");
    }
    expect(prose("changed-3")).toContain("46.5 percent*");
    expect(find("dropped-1").numericNote).toContain("144.7 percent*");
    expect(quoted("dropped-1", "previous")).toContain("$3,809,090,856");
    expect(quoted("dropped-1", "current")).toContain("$9,322,335,911");
    expect(quoted("dropped-1", "current")).toContain("66% Increase in Losses");
    expect(quoted("changed-3", "current")).toContain("29% Increase in Complaints from 2023");
  });

  it("gives every calculation in a coverage-row note its asterisk and the footnote", () => {
    const page = getChangePage("fbi-ic3-2024")!;
    const note = (topic: string) => (page.coverage ?? []).find((r) => r.topic === topic)?.note ?? "";
    expect(note("Ransomware")).toContain("give 11.7 percent*");
    for (const topic of ["Ransomware", "Cryptocurrency investment fraud", "Cryptocurrency descriptor"]) {
      expect(note(topic), topic).toMatch(/\*/);
      expect(note(topic), topic).toContain("* Our calculation from the printed figures; the report does not state it.");
    }
    // Any coverage note that states one of our calculated figures must mark it with an asterisk.
    for (const row of page.coverage ?? []) {
      for (const calc of ["11.7 percent", "46.5 percent", "2.447", "144.7 percent", "1.79 times", "20,886"]) {
        if ((row.note ?? "").includes(calc)) expect(row.note, row.topic).toContain(calc + "*");
      }
    }
  });

  it("cites the 2024 p. 27 figure for the 60 and older coverage row", () => {
    const page = getChangePage("fbi-ic3-2024")!;
    const row = (page.coverage ?? []).find((r) => r.topic === "Complainants aged 60 and older")!;
    expect(row.note).toContain("$4.885 billion in losses (p. 27)");
  });

  it("does not say confirmed while a coverage row is unreviewed, and has no one-word sentence quotes", () => {
    for (const row of page.coverage ?? []) {
      expect(row.note ?? "", row.topic).not.toMatch(/(Table values|Exact quote and page) confirmed|confirmed against/);
    }
    for (const c of page.changes) {
      for (const q of c.quotes.filter((x) => !x.kind)) expect((q.text ?? "").split(/\s+/).length, c.id).toBeGreaterThanOrEqual(6);
    }
  });

  it("records the release dates of the 2023 and 2024 editions", () => {
    const e23 = getEditionById("fbi-ic3-2023")!;
    const e24 = getEditionById("fbi-ic3-2024")!;
    expect(e23.publishedLabel).toBe("March 2024");
    expect(e24.publishedLabel).toBe("April 2025");
    expect(e23.todos).toEqual([]);
    expect(e24.todos).toEqual([]);
    expect(e23.sources.some((s) => s.url === "https://www.ic3.gov/PSA/2024/PSA240318")).toBe(true);
    expect(e24.sources.some((s) => s.url === "https://www.fbi.gov/news/press-releases/fbi-releases-annual-internet-crime-report")).toBe(true);
  });
});

describe("coverage page labels (Architect REV-069)", () => {
  it("shows a dash when there are no pages", () => {
    expect(pagesLabel(undefined)).toBe("—");
    expect(pagesLabel([])).toBe("—");
  });

  it("labels a single page with p.", () => {
    expect(pagesLabel([7])).toBe("p. 7");
    expect(pagesLabel([7, 7])).toBe("p. 7");
  });

  it("joins a consecutive run into one range", () => {
    expect(pagesLabel([4, 5])).toBe("pp. 4-5");
    expect(pagesLabel([13, 14, 15, 16])).toBe("pp. 13-16");
  });

  it("groups only consecutive pages and lists the rest separately", () => {
    expect(pagesLabel([7, 8, 13, 14, 15, 16, 22])).toBe("pp. 7-8, 13-16, 22");
    expect(pagesLabel([9, 10, 18, 19])).toBe("pp. 9-10, 18-19");
    expect(pagesLabel([3, 9, 10])).toBe("pp. 3, 9-10");
  });

  it("sorts unsorted input and ignores repeated pages", () => {
    expect(pagesLabel([22, 8, 16, 7, 14, 13, 15])).toBe("pp. 7-8, 13-16, 22");
    expect(pagesLabel([8, 7, 8, 9])).toBe("pp. 7-9");
  });

  it("renders grouped ranges in the coverage table", () => {
    const prev = getEditionById("odni-ata-2025")!;
    const cur = getEditionById("odni-ata-2026")!;
    const page = protocolPage({ coverage: [protocolCoverage({ previousPages: [7, 8, 13, 14, 15, 16, 22], currentPages: [3] })] });
    const out = renderToStaticMarkup(<CoverageSection page={page} previous={prev} current={cur} />);
    expect(visibleText(out)).toContain("pp. 7-8, 13-16, 22");
    expect(out).not.toContain("pp. 7-22");
  });
});

describe("validateCorpus: overlap, reviewed pages and placeholders (Architect REV-069)", () => {
  it("rejects two findings on the same topic and the same dimensions", () => {
    const second = protocolItem({
      id: "changed-2",
      dimensions: ["scale", "framing"],
      quotes: [{ side: "previous", text: "Other.", page: 6 }, { side: "current", text: "Other too.", page: 7 }],
    });
    const first = protocolItem({ dimensions: ["framing", "scale"] });
    const problems = validateCorpus(withProtocolPage(protocolPage({ changes: [first, second] }))).join("\n");
    expect(problems).toMatch(/overlaps changed-1 on the topic "A topic"/);
  });

  it("allows two findings on the same topic when their change dimensions differ", () => {
    const second = protocolItem({
      id: "changed-2",
      dimensions: ["scale"],
      quotes: [{ side: "previous", text: "Other.", page: 6 }, { side: "current", text: "Other too.", page: 7 }],
    });
    expect(validateCorpus(withProtocolPage(protocolPage({ changes: [protocolItem(), second] })))).toEqual([]);
  });

  it("accepts the reviewed ATA page, whose findings and coverage rows are all reviewed", () => {
    const ata = getChangePage("odni-ata-2026")!;
    expect(ata.reviewStatus).toBe("reviewed");
    expect(ata.changes).toHaveLength(38);
    for (const item of ata.changes) expect(item.findingStatus).toBe("reviewed");
    for (const row of ata.coverage ?? []) expect(row.reviewed).toBe(true);
    expect(validateCorpus()).toEqual([]);
  });

  it("rejects a reviewed page with a finding that is not reviewed", () => {
    const page = protocolPage({ reviewStatus: "reviewed", changes: [protocolItem({ findingStatus: "draft" })] });
    expect(validateCorpus(withProtocolPage(page)).join("\n")).toMatch(/reviewStatus reviewed but item changed-1 has findingStatus draft/);
    const missing = protocolPage({ reviewStatus: "reviewed", changes: [protocolItem({ findingStatus: undefined })] });
    expect(validateCorpus(withProtocolPage(missing)).join("\n")).toMatch(/item changed-1 has findingStatus missing/);
  });

  it("rejects a reviewed page with a coverage row that is not reviewed", () => {
    const page = protocolPage({
      reviewStatus: "reviewed",
      changes: [protocolItem({ findingStatus: "reviewed" })],
      coverage: [protocolCoverage({ reviewed: false, note: "Still to check." })],
    });
    expect(validateCorpus(withProtocolPage(page)).join("\n")).toMatch(/reviewStatus reviewed but coverage row "A topic" is not reviewed/);
  });

  it("accepts a reviewed page whose findings and coverage rows are reviewed", () => {
    const page = protocolPage({ reviewStatus: "reviewed", changes: [protocolItem({ findingStatus: "reviewed" })] });
    expect(validateCorpus(withProtocolPage(page))).toEqual([]);
  });

  it("does not require draft findings on a draft page to be reviewed", () => {
    for (const id of ["national-cyber-strategy-2026"]) {
      const page = getChangePage(id)!;
      expect(page.reviewStatus).toBe("draft");
      for (const item of page.changes) expect(item.findingStatus).toBe("draft");
      for (const row of page.coverage ?? []) expect(row.reviewed).toBe(false);
    }
  });

  it("rejects placeholder impacts and risks on a page that is not a placeholder", () => {
    const page = protocolPage({
      stated: [{ id: "impacts-1", kind: "risk", title: "[Example title] Test risk", quote: { side: "current", text: null, page: null }, reading: null, placeholder: true }],
    });
    expect(validateCorpus(withProtocolPage(page)).join("\n")).toMatch(/reviewStatus draft but placeholder impacts and risks remain/);
  });

  it("rejects placeholder Top changes on a page that is not a placeholder", () => {
    const page = protocolPage({
      topChanges: [{ kind: "changed", title: "[Example] A title", text: "[Example] A text", anchor: "changed-1", placeholder: true }],
    });
    expect(validateCorpus(withProtocolPage(page)).join("\n")).toMatch(/reviewStatus draft but placeholder Top changes remain/);
  });
});

describe("CISA Year in Review 2024 to 2025 draft (QA fixes and Mike's Dec 19, 2026 decisions)", () => {
  const page = getChangePage("cisa-yir-2025")!;

  it("had 18 draft findings before Mike's Dec 20, 2026 review removed changed-1 and changed-6", () => {
    // After the Dec 20, 2026 review the page has 16 findings; see the reviewed-page tests below.
    expect(page.changes.map((c) => c.id)).not.toContain("changed-1");
    expect(page.changes.map((c) => c.id)).not.toContain("changed-6");
  });

  it("keeps CISA Live! in the coverage audit only, with no standalone dropped-3 finding", () => {
    expect(page.changes.map((c) => c.id)).not.toContain("dropped-3");
    const row = (page.coverage ?? []).find((r) => r.topic === "CISA Goes Live")!;
    expect(row).toBeDefined();
    expect(row.itemId).toBeUndefined();
    expect(row.note).toContain("Coverage audit only");
    expect(row.reviewed).toBe(true);
  });

  it("keeps added-4 as an Added substantive finding", () => {
    const item = page.changes.find((c) => c.id === "added-4")!;
    expect(item.block).toBe("added");
    expect(item.classification).toBe("substantive");
  });

  it("names the attaché as the 2024 source does", () => {
    const item = page.changes.find((c) => c.id === "changed-12")!;
    expect(item.previousAssessment).toContain("the Attaché to the United Kingdom");
    expect(JSON.stringify(page)).not.toContain("London");
  });

  it("covers the 2024 Target Rich, Cyber Poor Outreach and Reducing Risk Together sections and CIRCIA", () => {
    for (const topic of ["Target Rich, Cyber Poor Outreach", "Reducing Risk Together", "CIRCIA"]) {
      const row = (page.coverage ?? []).find((r) => r.topic === topic);
      expect(row, topic).toBeDefined();
      expect(row!.reviewed).toBe(true);
      expect(row!.note).toContain("not found by text match");
    }
    expect(page.coverage).toHaveLength(22);
  });

  it("words absences as not found by text match, with no flat absence lines", () => {
    const text = JSON.stringify(page);
    expect(text).not.toContain("There is no 2024 figure to compare.");
    expect(text).not.toContain("has no matching AI heading");
    expect(text).not.toContain("does not have a matching standalone AI heading");
    expect(text).not.toContain("does not have a matching nation-state section");
    expect(text).not.toContain("does not do in a matching section");
    expect(text).not.toContain("No matching 2025 AI heading found");
    expect(page.reviewStatus).toBe("reviewed");
  });
});

describe("IC3 2023-2025 QA cleanup (Dec 19, 2026)", () => {
  const p2324 = getChangePage("fbi-ic3-2024")!;
  const p2425 = getChangePage("fbi-ic3-2025")!;
  const FN = "* Our calculation from the printed figures; the report does not state it.";
  const find = (page: ChangePage, id: string) => page.changes.find((c) => c.id === id)!;
  const row = (page: ChangePage, topic: string) => (page.coverage ?? []).find((r) => r.topic === topic)!;
  const fields = (c: ChangeItem) =>
    [c.title, c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.question, c.reviewerNote].join(" ");

  it("keeps both IC3 pages reviewed, every coverage row reviewed, and no Our Take", () => {
    for (const page of [p2324, p2425]) {
      expect(page.reviewStatus).toBe("reviewed");
      for (const c of page.changes) expect(c.findingStatus).toBe("reviewed");
      for (const r of page.coverage ?? []) expect(r.reviewed).toBe(true);
      expect(page.stated.every((s) => s.reading === null)).toBe(true);
    }
    expect(p2324.changes.every((c) => c.quoteLayout === "rows")).toBe(true);
    expect(p2425.changes.filter((c) => c.quoteLayout === "rows").length).toBeGreaterThan(0);
    expect(p2425.themes).toContain("artificial-intelligence");
  });

  it("records 34 pages for the 2023 IC3 edition", () => {
    expect(editions.find((e) => e.id === "fbi-ic3-2023")!.pageCount).toBe(34);
  });

  it("does not mark present IC3 2024-2025 topics as not found", () => {
    for (const topic of ["Call-center investigations and enforcement", "Country/state geography"]) {
      expect(row(p2425, topic).result, topic).not.toBe("not-found");
      expect((row(p2425, topic).previousPages ?? []).length, topic).toBeGreaterThan(0);
      expect((row(p2425, topic).currentPages ?? []).length, topic).toBeGreaterThan(0);
    }
  });

  it("adds the structural Charity and Crimes Against Children finding with coverage rows", () => {
    // Reclassified from changed-21 to added-3 on Dec 20, 2026 (see the Dec 20 cleanup suite below).
    const c = find(p2425, "added-3");
    expect(c.block).toBe("added");
    expect(c.classification).toBe("structural");
    expect(c.quotes.some((q) => q.side === "previous")).toBe(true);
    expect(c.quotes.map((q) => q.text)).toContain("Charity 662");
    expect(c.reviewerNote).toMatch(/Absence check: searched all 47 pages of the 2024 report/);
    for (const topic of ["Crime-type taxonomy: Charity and Crimes Against Children", "Charity", "Crimes against children"]) {
      expect(row(p2425, topic).itemId, topic).toBe("added-3");
    }
    expect(p2425.changes).toHaveLength(21);
    expect(p2425.changes.filter((c) => c.classification === "structural")).toHaveLength(7);
    for (const t of p2425.topChanges) expect(t.anchor).not.toBe("added-3");
  });

  it("accounts for every crime type and the major contents sections in the IC3 2024-2025 coverage audit", () => {
    for (const topic of [
      "Confidence and romance fraud", "Credit card and check fraud", "Employment fraud", "Government impersonation", "Identity theft",
      "Data breach", "Real estate fraud", "Advanced fee fraud", "Lottery, sweepstakes and inheritance", "Harassment and stalking",
      "Overpayment", "SIM swap", "Malware", "Botnet", "Threats of violence", "Intellectual property, copyright and counterfeit", "Other crime types",
      "Cyber-enabled fraud aggregate", "Positive impacts", "Crime types by age groups", "Top 10 states",
      "IC3's role and core functions", "Appendix F: IC3 QR codes",
    ]) {
      expect(row(p2425, topic), topic).toBeDefined();
    }
    expect(p2425.coverage).toHaveLength(49);
  });

  it("adds the Positive Impact and boilerplate contents rows to the IC3 2023-2024 coverage audit", () => {
    expect(row(p2324, "Positive Impact").currentPages).toEqual([14, 15]);
    expect(row(p2324, "Positive Impact").note).toMatch(/Not found by text match/);
    expect(row(p2324, "IC3's role in combatting cyber crime")).toBeDefined();
    expect(row(p2324, "IC3 core functions")).toBeDefined();
    // 44 rows before Dec 20, 2026; two rows (Crime types by age groups, Appendix E) were added then.
    expect(p2324.coverage).toHaveLength(46);
  });

  it("keeps internal draft notes out of the IC3 2024-2025 significance fields", () => {
    for (const c of p2425.changes) {
      expect(c.significance ?? "", c.id).not.toMatch(/S-06|Provisional highlight|pdftotext|V6 rules|earlier draft/i);
    }
  });

  it("stars every calculated figure and gives it the footnote", () => {
    const c13 = find(p2324, "changed-13");
    expect(c13.question).toContain("11.7 percent*");
    expect(c13.question).toContain(FN);
    const c2 = find(p2425, "changed-2");
    expect(c2.reviewerNote).toContain("+11.7%*");
    expect(c2.reviewerNote).toContain(FN);
    expect(row(p2425, "Ransomware").note).toContain("+11.7%*");
    expect(row(p2425, "Ransomware").note).toContain(FN);
    const c7 = find(p2425, "changed-7");
    expect(c7.reviewerNote).toContain("$149,200*");
    expect(c7.reviewerNote).toContain(FN);
    expect(row(p2425, "Complainants aged 60 and older").note).toContain("$149,200*");
    expect(row(p2425, "Complainants aged 60 and older").note).toContain(FN);
  });

  it("words the 2024 AI absence as not found by text match and records the search", () => {
    // Reclassified from changed-16 to added-1 on Dec 20, 2026.
    const c = find(p2425, "added-1");
    expect(c.previousAssessment).toMatch(/not found by text match/);
    expect(c.previousAssessment).not.toMatch(/does not have/);
    expect(c.reviewerNote).toMatch(/Absence check: searched all 47 pages of the 2024 report/);
  });

  it("asks neutral questions on the IC3 2024-2025 findings", () => {
    for (const id of ["changed-5", "changed-6", "changed-8", "changed-9", "changed-10", "changed-11", "changed-13", "changed-14", "changed-15", "added-2", "changed-18", "changed-19", "added-4"]) {
      const q = find(p2425, id).question ?? "";
      expect(q, id).toMatch(/\?$/);
      expect(q, id).not.toMatch(/^(Confirm|Preserve|Keep|Present|Verify|Distinguish|Do not|Remember)\b/);
    }
  });

  it("keeps the disputed C-02 elder-fraud sub-table cells out of the quotes", () => {
    const quotes = p2425.changes.flatMap((c) => c.quotes.map((q) => q.text ?? ""));
    for (const cell of ["21,333", "21,334", "$1,040,730,043", "$1,040,879,243", "$394,040", "$244,840"]) {
      expect(quotes.some((q) => q.includes(cell)), cell).toBe(false);
    }
    // The caveat stays on the headline totals; the internal C-02 id is kept in docs/reviews only (L2, Dec 20, 2026).
    expect(fields(find(p2425, "changed-7"))).not.toContain("C-02");
    expect(find(p2425, "changed-7").numericNote).toContain("differ from each other by 1 complaint and $149,200*");
  });

  it("leads with the 2024 FBI prose figures and keeps the calculations as starred notes", () => {
    const change = find(p2324, "changed-13").change ?? "";
    expect(change.indexOf("9 percent")).toBeLessThan(change.indexOf("11.7 percent*"));
    const numeric = find(p2324, "dropped-1").numericNote ?? "";
    expect(numeric.indexOf("66% Increase in Losses")).toBeLessThan(numeric.indexOf("144.7 percent*"));
  });
});

describe("IC3 Added reclassification, reviewer-note cleanup and deploy log (Dec 20, 2026)", () => {
  const p2324 = getChangePage("fbi-ic3-2024")!;
  const p2425 = getChangePage("fbi-ic3-2025")!;
  const cisa = getChangePage("cisa-yir-2025")!;
  const find = (page: ChangePage, id: string) => page.changes.find((c) => c.id === id)!;
  const row = (page: ChangePage, topic: string) => (page.coverage ?? []).find((r) => r.topic === topic)!;

  it("lists the four new 2025 report additions under Added, still tagged structural", () => {
    const expected: [string, string][] = [
      ["added-1", "AI and AI-related fraud"],
      ["added-2", "Complainants under 20 / 17 or younger"],
      ["added-3", "Crime-type taxonomy: Charity and Crimes Against Children"],
      ["added-4", "PSAs, educational materials, and industry alerts"],
    ];
    const added = p2425.changes.filter((c) => c.block === "added");
    expect(added.map((c) => c.id)).toEqual(expected.map(([id]) => id));
    for (const [id, topic] of expected) {
      const c = find(p2425, id);
      expect(c.topic, id).toBe(topic);
      expect(c.classification, id).toBe("structural");
      expect(c.category, id).toBeTruthy();
      expect(c.findingStatus, id).toBe("reviewed");
      expect(c.quotes.some((q) => q.side === "current"), id).toBe(true);
      expect(c.reviewerNote ?? "", id).toMatch(/^What is new is /);
    }
    for (const old of ["changed-16", "changed-17", "changed-20", "changed-21"]) {
      expect(p2425.changes.some((c) => c.id === old), old).toBe(false);
      for (const r of p2425.coverage ?? []) expect(r.itemId, old).not.toBe(old);
    }
    expect(p2425.changes).toHaveLength(21);
    expect(p2425.changes.filter((c) => c.classification === "structural")).toHaveLength(7);
    expect(p2425.changes.filter((c) => c.block === "changed")).toHaveLength(17);
    for (const t of p2425.topChanges) expect(expected.map(([id]) => id)).not.toContain(t.anchor);
    expect(validateCorpus(corpus)).toEqual([]);
  });

  it("marks the matching coverage rows added and links them to the Added findings", () => {
    expect(row(p2425, "AI and AI-related fraud")).toMatchObject({ result: "added", itemId: "added-1" });
    expect(row(p2425, "Complainants under 20 / 17 or younger")).toMatchObject({ result: "added", itemId: "added-2" });
    expect(row(p2425, "Crime-type taxonomy: Charity and Crimes Against Children")).toMatchObject({ result: "added", itemId: "added-3" });
    expect(row(p2425, "Charity")).toMatchObject({ result: "added", itemId: "added-3" });
    expect(row(p2425, "PSAs, educational materials, and industry alerts")).toMatchObject({ result: "added", itemId: "added-4" });
    expect(row(p2425, "Crimes against children")).toMatchObject({ result: "structural", itemId: "added-3" });
    expect(row(p2425, "AI and AI-related fraud").note).toMatch(/not found by text match/);
    expect(row(p2425, "Complainants under 20 / 17 or younger").note).toMatch(/Under 20 age-group row/);
    expect(row(p2425, "PSAs, educational materials, and industry alerts").note).toMatch(/Educational Materials/);
    expect(p2425.coverage).toHaveLength(49);
  });

  it("keeps the recorded absence checks and caveats on the Added findings", () => {
    expect(find(p2425, "added-1").reviewerNote).toMatch(/Absence check: searched all 47 pages of the 2024 report/);
    expect(find(p2425, "added-1").reviewerNote).toMatch(/two public-service announcement titles in Appendix D/);
    expect(find(p2425, "added-1").previousAssessment).toMatch(/not found by text match/);
    expect(find(p2425, "added-3").reviewerNote).toMatch(/Absence check: searched all 47 pages of the 2024 report/);
    expect(find(p2425, "added-4").reviewerNote).toMatch(/Appendix E: Educational Materials Published/);
  });

  it("renders the Added section on the IC3 2024-2025 page with the four items", () => {
    const previous = editions.find((e) => e.id === "fbi-ic3-2024")!;
    const current = editions.find((e) => e.id === "fbi-ic3-2025")!;
    const html = renderToStaticMarkup(
      <ChangeSection block="added" items={p2425.changes.filter((c) => c.block === "added")} previous={previous} current={current} />,
    );
    for (const id of ["added-1", "added-2", "added-3", "added-4"]) expect(html).toContain('id="' + id + '"');
    expect(html).not.toContain("Nothing entered yet.");
    expect(html).toContain("Structural change");
  });

  it("keeps internal workflow and draft chatter out of public reviewer notes", () => {
    const leak = /Provisional highlight|pending Mike|pdftotext|earlier draft|V6 rules|Product Lead|Check with Mike|with Mike|Preserve full category|S-06|body draft|this PR\b|reclassif/i;
    for (const page of [p2425, p2324, cisa]) {
      for (const c of page.changes) expect(c.reviewerNote ?? "", page.editionId + " " + c.id).not.toMatch(leak);
    }
  });

  it("keeps both IC3 pages reviewed, every IC3 coverage row reviewed, and no Our Take", () => {
    for (const page of [p2324, p2425]) {
      expect(page.reviewStatus).toBe("reviewed");
      for (const r of page.coverage ?? []) expect(r.reviewed).toBe(true);
      expect(page.stated.every((s) => s.reading === null)).toBe(true);
    }
    expect(p2324.changes.every((c) => c.quoteLayout === "rows")).toBe(true);
    expect(p2425.changes.filter((c) => c.quoteLayout === "rows").length).toBeGreaterThan(0);
    expect(p2425.themes).toContain("artificial-intelligence");
  });
});

describe("IC3 2023-2024 Added and Dropped reclassification, reviewer-note audit and deploy log (Dec 20, 2026)", () => {
  const page = getChangePage("fbi-ic3-2024")!;
  const find = (id: string) => page.changes.find((c) => c.id === id)!;
  const row = (topic: string) => (page.coverage ?? []).find((r) => r.topic === topic)!;
  const previous = getEditionById("fbi-ic3-2023")!;
  const current = getEditionById("fbi-ic3-2024")!;

  it("lists the new 2024 report sections under Added and the wallet descriptor under Dropped, all tagged structural", () => {
    const expected: [string, "added" | "dropped", string][] = [
      ["added-1", "added", "Cyber-enabled fraud aggregate"],
      ["added-2", "added", "Dedicated report sections"],
      ["added-3", "added", "Positive Impact"],
      ["dropped-1", "dropped", "Crime-type table descriptors"],
    ];
    expect(page.changes.filter((c) => c.block === "added").map((c) => c.id)).toEqual(["added-1", "added-2", "added-3"]);
    expect(page.changes.filter((c) => c.block === "dropped").map((c) => c.id)).toEqual(["dropped-1"]);
    for (const [id, block, topic] of expected) {
      const c = find(id);
      expect(c.block, id).toBe(block);
      expect(c.topic, id).toBe(topic);
      expect(c.classification, id).toBe("structural");
      expect(c.category, id).toBeTruthy();
      expect(c.findingStatus, id).toBe("reviewed");
      expect(c.quoteLayout, id).toBe("rows");
    }
    for (const id of ["added-1", "added-2", "added-3"]) {
      expect(find(id).quotes.some((q) => q.side === "current"), id).toBe(true);
      expect(find(id).reviewerNote ?? "", id).toMatch(/^What is new is /);
    }
    expect(find("dropped-1").quotes.some((q) => q.side === "previous")).toBe(true);
    expect(find("dropped-1").reviewerNote ?? "").toMatch(/^What was removed is /);
    for (const old of ["changed-15", "changed-20"]) {
      expect(page.changes.some((c) => c.id === old), old).toBe(false);
      for (const r of page.coverage ?? []) expect(r.itemId, old).not.toBe(old);
    }
    expect(page.changes).toHaveLength(21);
    expect(page.changes.filter((c) => c.classification === "substantive")).toHaveLength(14);
    expect(page.changes.filter((c) => c.classification === "structural")).toHaveLength(7);
    for (const t of page.topChanges) expect(expected.map(([id]) => id)).not.toContain(t.anchor);
    expect(validateCorpus(corpus)).toEqual([]);
  });

  it("marks the matching coverage rows added or dropped and links them to the findings", () => {
    expect(row("Cyber-enabled fraud aggregate")).toMatchObject({ result: "added", itemId: "added-1" });
    expect(row("Dedicated report sections")).toMatchObject({ result: "added", itemId: "added-2" });
    expect(row("Positive Impact")).toMatchObject({ result: "added", itemId: "added-3" });
    expect(row("Crime types by age groups")).toMatchObject({ result: "added", itemId: "added-2", currentPages: [24, 25] });
    expect(row("Appendix E: Educational materials published")).toMatchObject({ result: "added", itemId: "added-2", currentPages: [47] });
    expect(row("Cryptocurrency wallet descriptor")).toMatchObject({ result: "dropped", itemId: "dropped-1" });
    expect(row("Crime-type table descriptors")).toMatchObject({ result: "structural", itemId: "dropped-1" });
    expect(row("Cryptocurrency descriptor").note).toContain("quoted in dropped-1");
    for (const topic of ["Dedicated report sections", "Positive Impact", "Crime types by age groups", "Appendix E: Educational materials published"]) {
      expect(row(topic).note, topic).toMatch(/[Nn]ot found by text match/);
      expect(row(topic).note, topic).toMatch(/all 34 pages/);
    }
    expect(row("Cryptocurrency wallet descriptor").note).toMatch(/not found by text match/);
    expect(page.coverage).toHaveLength(46);
    for (const r of page.coverage ?? []) expect(r.reviewed, r.topic).toBe(true);
  });

  it("keeps the recorded 2023 absence checks and the reader-facing caveats", () => {
    for (const id of ["added-1", "added-2", "added-3"]) {
      expect(find(id).reviewerNote, id).toMatch(/Absence check: searched all 34 pages of the 2023 report/);
      expect(find(id).reviewerNote, id).toMatch(/[Nn]ot found by text match/);
    }
    expect(find("added-2").reviewerNote).toMatch(/Crime Types by Age Groups tables \(pp\. 24–25/);
    expect(find("added-2").reviewerNote).toMatch(/Appendix E: Educational Materials Published \(p\. 47\)/);
    expect(find("added-2").reviewerNote).toMatch(/age-group chart on p\. 17/);
    expect(find("added-3").reviewerNote).toMatch(/RAT successes/);
    expect(find("dropped-1").reviewerNote).toMatch(/Absence check: searched all 47 pages of the 2024 report/);
  });

  it("renders the Added and Dropped sections on the IC3 2023-2024 page", () => {
    const added = renderToStaticMarkup(
      <ChangeSection block="added" items={page.changes.filter((c) => c.block === "added")} previous={previous} current={current} />,
    );
    for (const id of ["added-1", "added-2", "added-3"]) expect(added).toContain('id="' + id + '"');
    expect(added).not.toContain("Nothing entered yet.");
    expect(added).toContain("Structural change");
    expect(added).toContain("New in 2024");
    const dropped = renderToStaticMarkup(
      <ChangeSection block="dropped" items={page.changes.filter((c) => c.block === "dropped")} previous={previous} current={current} />,
    );
    expect(dropped).toContain('id="dropped-1"');
    expect(dropped).not.toContain("Nothing entered yet.");
    expect(dropped).toContain("Cryptocurrency Wallet 25,815");
    const changed = renderToStaticMarkup(
      <ChangeSection block="changed" items={page.changes.filter((c) => c.block === "changed")} previous={previous} current={current} />,
    );
    expect(changed).not.toContain('id="added-1"');
    expect(changed).not.toContain('id="dropped-1"');
  });

  it("keeps internal workflow and draft chatter out of public reviewer notes on the IC3 2023-2024 page", () => {
    const leak =
      /Provisional highlight|pending Mike|pdftotext|earlier draft|V6 rules|Product Lead|Check with Mike|with Mike|Preserve full category|S-06|body draft|this PR\b|reclassif|Builder|QA Release|Architect|relayed by|card t\d|Mike's review|workflow/i;
    for (const c of page.changes) expect(c.reviewerNote ?? "", c.id).not.toMatch(leak);
    for (const r of page.coverage ?? []) expect(r.note ?? "", r.topic).not.toMatch(leak);
  });

  it("keeps the IC3 2023-2024 page reviewed, in rows, with no Our Take", () => {
    expect(page.reviewStatus).toBe("reviewed");
    expect(page.changes.every((c) => c.quoteLayout === "rows")).toBe(true);
    expect(page.stated.every((s) => s.reading === null)).toBe(true);
  });
});

describe("IC3 layout and copy cleanup (Dec 20, 2026)", () => {
  const p2324 = getChangePage("fbi-ic3-2024")!;
  const p2425 = getChangePage("fbi-ic3-2025")!;
  const e2023 = getEditionById("fbi-ic3-2023")!;
  const e2024 = getEditionById("fbi-ic3-2024")!;
  const e2025 = getEditionById("fbi-ic3-2025")!;

  const renderItem = (page: ChangePage, id: string, previous: typeof e2023, current: typeof e2023) => {
    const item = page.changes.find((c) => c.id === id)!;
    return renderToStaticMarkup(<ChangeSection block={item.block} items={[item]} previous={previous} current={current} />);
  };

  it("renders a single-line summary as one summary line", () => {
    const html = renderItem(p2324, "changed-2", e2023, e2024);
    const summary = html.match(/<p class="summary"[^>]*>(.*?)<\/p>/)![1];
    expect(summary.match(/class="summary-line"/g)).toHaveLength(2);
    const single: ChangeItem = { ...p2324.changes[0], summary: "One line only." };
    const out = renderToStaticMarkup(<ChangeSection block="changed" items={[single]} previous={e2023} current={e2024} />);
    expect(out).toContain('<span class="summary-line">One line only.</span>');
    expect(out.match(/class="summary-line"/g)).toHaveLength(1);
  });

  it("renders each edition of a multi-line summary and Top-changes text on its own line", () => {
    for (const page of [p2324, p2425]) {
      for (const c of page.changes) {
        const lines = c.summary.split("\n");
        expect(lines.length, page.editionId + " " + c.id).toBe(2);
        expect(lines.every((l) => l.trim().length > 0), c.id).toBe(true);
      }
    }
    const html = renderToStaticMarkup(<ExecutiveSummary page={p2425} />);
    expect(html.match(/class="summary-line"/g)!.length).toBeGreaterThanOrEqual(6);
    const plain = renderToStaticMarkup(
      <ExecutiveSummary page={{ ...p2425, summary: null, topChanges: [{ ...p2425.topChanges[0], text: "One line only." }] }} />,
    );
    expect(plain).toContain('<span class="summary-line">One line only.</span>');
  });

  it("puts the older year first on Changed and Dropped summaries and Top-changes cards", () => {
    const firstYear = (text: string) => {
      const m = text.split("\n")[0].match(/\b(2023|2024|2025)\b/);
      return m ? Number(m[1]) : null;
    };
    for (const [page, older] of [[p2324, 2023], [p2425, 2024]] as const) {
      for (const c of page.changes.filter((c) => c.block !== "added")) {
        const y = firstYear(c.summary);
        if (y !== null) expect(y, page.editionId + " " + c.id + ": " + c.summary).toBe(older);
      }
      for (const t of page.topChanges) {
        const y = firstYear(t.text);
        if (y !== null) expect(y, page.editionId + " top " + t.anchor).toBe(older);
      }
    }
  });

  it("lets Added summaries lead with the newer edition", () => {
    for (const [page, newer] of [[p2324, 2024], [p2425, 2025]] as const) {
      for (const c of page.changes.filter((c) => c.block === "added")) {
        const m = c.summary.split("\n")[0].match(/\b(2023|2024|2025)\b/);
        expect(m, c.id).not.toBeNull();
        expect(Number(m![1]), page.editionId + " " + c.id + ": " + c.summary).toBe(newer);
      }
    }
  });

  it("lays IC3 2024-2025 quotes out in side-by-side rows, except changed-18 and added-3", () => {
    for (const c of p2425.changes) {
      if (c.id === "changed-18" || c.id === "added-3") expect(c.quoteLayout, c.id).toBeUndefined();
      else expect(c.quoteLayout, c.id).toBe("rows");
    }
    const pairs = (html: string) => (html.match(/class="pair"/g) ?? []).length;
    expect(pairs(renderItem(p2425, "changed-2", e2024, e2025))).toBe(2);
    expect(pairs(renderItem(p2425, "changed-15", e2024, e2025))).toBe(2);
    expect(pairs(renderItem(p2425, "added-1", e2024, e2025))).toBe(1);
    expect(pairs(renderItem(p2425, "changed-18", e2024, e2025))).toBe(0);
    expect(pairs(renderItem(p2425, "added-3", e2024, e2025))).toBe(0);
    // Added quotes keep the added colour when they sit in a row.
    expect(renderItem(p2425, "added-1", e2024, e2025)).toContain("border-left-color:var(--green)");
    // changed-15 pairs complaints with incidents and the two success rates.
    const c15 = p2425.changes.find((c) => c.id === "changed-15")!;
    expect(quoteRows(c15.quotes, "rows").map((r) => r.map((q) => q.text))).toEqual([
      ["3,020 Complaints", "3,900 Incidents"],
      ["66% Success Rate", "58% Success Rate"],
      ["$1,163,919,846 Attempted Theft"],
      ["$679,013,183 Frozen"],
    ]);
  });

  it("keeps internal notes, IDs and decision attributions out of public IC3 fields", () => {
    const leak =
      /\(Mike,|Mike decided|roadmap L-\d|\bC-02\b|candidate highlight|open in the coverage audit|see impacts-\d|\((changed|added|dropped|impacts)-\d+\)|\b(changed|added|dropped|impacts)-\d+\b|A person should confirm|not ranked in Top changes|pypdf|pdftotext|under added-\d/i;
    for (const page of [p2324, p2425]) {
      const pageTexts = [page.summary ?? "", ...page.topChanges.flatMap((t) => [t.title, t.text])];
      for (const t of pageTexts) expect(t, page.editionId).not.toMatch(leak);
      for (const c of page.changes) {
        const texts = [c.title, c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.reviewerNote, c.question];
        for (const t of texts) expect(t ?? "", page.editionId + " " + c.id).not.toMatch(leak);
        for (const q of c.quotes) expect(q.note ?? "", page.editionId + " " + c.id).not.toMatch(leak);
      }
      for (const s of page.stated) expect(s.title, s.id).not.toMatch(leak);
    }
  });

  it("uses consistent units and wording across the two IC3 pages", () => {
    const drift = /\b60\+|\bvs\.?\s|\$\d+(\.\d+)?M\b/;
    for (const page of [p2324, p2425]) {
      for (const t of [page.summary ?? "", ...page.topChanges.flatMap((x) => [x.title, x.text])]) expect(t).not.toMatch(drift);
      for (const c of page.changes) {
        for (const t of [c.title, c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.reviewerNote, c.question])
          expect(t ?? "", page.editionId + " " + c.id).not.toMatch(drift);
      }
    }
    // Prose on IC3 2024-2025 spells out "percent"; quoted report text keeps its "%".
    for (const c of p2425.changes) {
      for (const t of [c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.question]) {
        const unquoted = (t ?? "").replace(/'[^']*'/g, "");
        expect(unquoted, c.id + ": " + t).not.toMatch(/\d%/);
      }
    }
  });

  it("says what an empty Dropped section means on a drafted page and keeps the placeholder wording", () => {
    const dropped = renderToStaticMarkup(
      <ChangeSection block="dropped" items={[]} previous={e2024} current={e2025} reviewStatus="draft" />,
    );
    expect(dropped).toContain("No dropped topics are recorded for this comparison between the 2024 and 2025 editions.");
    expect(dropped).not.toContain("Nothing entered yet.");
    const placeholder = renderToStaticMarkup(
      <ChangeSection block="dropped" items={[]} previous={e2024} current={e2025} reviewStatus="placeholder" />,
    );
    expect(placeholder).toContain("Nothing entered yet.");
  });

  it("keeps each coverage page entry together so a trailing page is not split from its range", () => {
    const out = renderToStaticMarkup(<CoverageSection page={p2425} previous={e2024} current={e2025} />);
    expect(out).toContain('<span class="page-ref">');
    expect(visibleText(out)).toContain("pp. ");
  });

  it("keeps both IC3 pages reviewed, every IC3 coverage row reviewed, and no Our Take", () => {
    for (const page of [p2324, p2425]) {
      expect(page.reviewStatus).toBe("reviewed");
      for (const r of page.coverage ?? []) expect(r.reviewed).toBe(true);
      expect(page.stated.every((s) => s.reading === null)).toBe(true);
    }
  });
});

describe("CISA Year in Review 2024 to 2025 reviewed (Mike's Dec 20, 2026 human review)", () => {
  const page = getChangePage("cisa-yir-2025")!;
  const find = (id: string) => page.changes.find((c) => c.id === id)!;
  const row = (topic: string) => (page.coverage ?? []).find((r) => r.topic === topic)!;

  it("is reviewed, with every finding and all 22 coverage rows reviewed", () => {
    expect(page.reviewStatus).toBe("reviewed");
    expect(page.changes).toHaveLength(16);
    const count = (block: string) => page.changes.filter((c) => c.block === block).length;
    expect([count("changed"), count("added"), count("dropped")]).toEqual([9, 4, 3]);
    expect(page.changes.filter((c) => c.classification === "substantive")).toHaveLength(10);
    expect(page.changes.filter((c) => c.classification === "structural")).toHaveLength(6);
    for (const c of page.changes) expect(c.findingStatus, c.id).toBe("reviewed");
    expect(page.coverage).toHaveLength(22);
    for (const r of page.coverage ?? []) expect(r.reviewed, r.topic).toBe(true);
    expect(validateCorpus(corpus)).toEqual([]);
  });

  it("keeps the heading shift as a note after removing changed-1, with no dangling reference", () => {
    expect(page.summary).toContain("mission outcomes");
    expect(page.summary).toContain("program areas");
    const r = row("Report structure");
    expect(r.result).toBe("structural");
    expect(r.itemId ?? null).toBeNull();
    expect(r.note).toContain("program-area headings");
    expect(r.note).toContain("mission-outcome headings");
  });

  it("keeps the exercises row as not compared after removing changed-6", () => {
    const r = row("Exercises");
    expect(r.result).toBe("not-applicable");
    expect(r.itemId ?? null).toBeNull();
    expect(r.note).toContain("unrelated scopes");
    expect(r.note).toContain("not compared as a change");
    expect(JSON.stringify(page)).not.toContain("changed-6");
    expect(find("dropped-2").change).toContain("not compared as a change");
  });

  it("describes the malicious-connection figures as independent scopes", () => {
    const c = find("changed-4");
    expect(c.summary).toContain("independent scopes");
    expect(c.change).toContain("independent scopes");
    expect(c.change).toContain("1.26 billion");
    expect(c.change).toContain("2.62 billion");
    expect(c.change).toContain("371 million");
    expect(c.change).not.toContain("larger federal-network figure");
  });

  it("cites the changed-12 October 29 quote by its subheading", () => {
    const q = find("changed-12").quotes.find((x) => x.text?.startsWith("On October 29"))!;
    expect(q.section).toBe("Forging Global Alliances — CISA's First International Strategic Plan");
  });

  it("expands the impacts-1 quote to the Emergency Directive 25-03 sentences", () => {
    expect(page.stated[0].quote?.text).toBe(
      "In response, CISA issued Emergency Directive 25-03, which required federal agencies to identify, analyze, and mitigate potential compromises immediately. As a result, 93% of more than 7,000 in-scope devices across 53 federal agencies were patched or disconnected within 54 days.",
    );
    expect(page.stated[0].reading).toMatchObject({ approved: true, approvedBy: "Team", approvedOn: "2026-12-20" });
  });

  it("publishes the team's five approved CISA Our Takes, including impacts-1", () => {
    const expected: [string, string][] = [
      ["impacts-2", "From broad mission language to concrete field output."],
      ["impacts-3", "From naming adversaries to showing an operational response."],
      ["impacts-4", "The most conspicuous omission between the two editions."],
      ["impacts-5", "A key early-warning metric disappears without replacement."],
    ];
    expect(page.stated.map((s) => s.id)).toEqual(["impacts-1", ...expected.map(([id]) => id)]);
    const impacts1 = page.stated[0];
    expect(impacts1.reading).toEqual({
      text: "Strong compliance on a concrete deadline, with a visible tail left unexplained. Patching or disconnecting 93% of more than 7,000 in-scope devices across 53 federal agencies in 54 days shows CISA's Emergency Directive authority can drive rapid federal remediation at scale. Still, the report does not say what happened to the remaining in-scope devices or how many were patched versus disconnected — details that matter for judging residual risk.",
      approved: true,
      approvedBy: "Team",
      approvedOn: "2026-12-20",
    });
    expect(publishableReading(impacts1.reading)).not.toBeNull();
    for (const [id, start] of expected) {
      const item = page.stated.find((s) => s.id === id)!;
      expect(item.reading, id).toMatchObject({ approved: true, approvedBy: "Team", approvedOn: "2026-12-20" });
      expect(item.reading!.text.startsWith(start), id).toBe(true);
      expect(publishableReading(item.reading), id).not.toBeNull();
    }
    const previous = editions.find((e) => e.id === "cisa-yir-2025")!;
    const html = renderToStaticMarkup(<ImpactsSection items={page.stated} current={previous} />);
    expect(html.split("Approved by Team").length - 1).toBe(5);
    expect(html).toContain("Strong compliance on a concrete deadline, with a visible tail left unexplained.");
    expect(html).not.toContain("Mike Valdes");
    expect(html.split('<time class="num" dateTime="2026-12-20">12/20/2026</time>').length - 1).toBe(5);
    expect(html).not.toContain(">2026-12-20<");
  });

  it("keeps stale human-review prompts and internal attributions out of public CISA fields", () => {
    const stale = /Human review|human review|A person should|\(Mike,|Confirm whether|Confirm how|Confirm the/;
    for (const c of page.changes) {
      for (const t of [c.title, c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.reviewerNote, c.question]) {
        expect(t ?? "", c.id).not.toMatch(stale);
      }
    }
    for (const r of page.coverage ?? []) expect(r.note ?? "", r.topic).not.toMatch(stale);
  });

  it("leaves both IC3 pages reviewed and without an Our Take", () => {
    for (const id of ["fbi-ic3-2024", "fbi-ic3-2025"]) {
      const p = getChangePage(id)!;
      expect(p.reviewStatus, id).toBe("reviewed");
      for (const r of p.coverage ?? []) expect(r.reviewed, id + " " + r.topic).toBe(true);
      expect(p.stated.every((s) => s.reading === null), id).toBe(true);
    }
  });
});

describe("Approved by Team badges and American approval dates (Mike, Dec 20, 2026)", () => {
  it("formats ISO approval dates as MM/DD/YYYY and leaves other values unchanged", () => {
    expect(formatApprovalDate("2026-12-20")).toBe("12/20/2026");
    expect(formatApprovalDate("2026-12-11")).toBe("12/11/2026");
    expect(formatApprovalDate("2027-01-05")).toBe("01/05/2027");
    expect(formatApprovalDate("[Example date]")).toBe("[Example date]");
    expect(formatApprovalDate("")).toBe("");
  });

  it("keeps ISO YYYY-MM-DD in content, which content:check still accepts", () => {
    for (const p of corpus.changePages) {
      for (const item of p.stated) {
        if (item.reading?.approved && item.reading.approvedOn && item.reading.approvedBy !== "[Example reviewer]") {
          expect(item.reading.approvedOn, item.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        }
      }
    }
  });

  it("renders Approved by Team, never Mike Valdes, on every published Our Take", () => {
    let badges = 0;
    for (const p of corpus.changePages) {
      const current = editions.find((e) => e.id === p.editionId)!;
      const html = renderToStaticMarkup(<ImpactsSection items={p.stated} current={current} />);
      expect(html).not.toContain("Mike Valdes");
      expect(html).not.toContain("named reviewer");
      expect(html).not.toMatch(/>\d{4}-\d{2}-\d{2}</);
      badges += html.split("Approved by Team").length - 1;
    }
    expect(badges).toBe(11);
  });
});

describe("National Cyber Strategy 2023 to March 2026 draft (V1-4 / M2-4)", () => {
  const page = getChangePage("national-cyber-strategy-2026")!;
  const byBlock = (block: ChangeItem["block"]) => page.changes.filter((c) => c.block === block);

  it("is a draft with 23 findings, 29 unreviewed coverage rows and no Our Take", () => {
    expect(page.reviewStatus).toBe("draft");
    expect(page.changes).toHaveLength(23);
    expect(byBlock("changed").filter((c) => c.classification !== "structural")).toHaveLength(11);
    expect(byBlock("added")).toHaveLength(4);
    expect(byBlock("dropped")).toHaveLength(5);
    expect(page.changes.filter((c) => c.classification === "structural").map((c) => c.id)).toEqual(["changed-12", "changed-13", "changed-14"]);
    expect(page.changes.every((c) => c.findingStatus === "draft" && !c.placeholder)).toBe(true);
    expect(page.coverage).toHaveLength(29);
    expect(page.coverage!.every((r) => !r.reviewed)).toBe(true);
    expect(page.stated).toHaveLength(0);
    expect(page.topChanges.map((t) => t.anchor)).toEqual(["changed-1", "changed-3", "changed-4"]);
    expect(getEditionById("national-cyber-strategy-2026")!.publishedLabel).toBe("March 2026");
  });

  it("keeps dropped-1 to dropped-5 as questions worded not found by text match, with the absence check recorded", () => {
    for (const c of byBlock("dropped")) {
      expect(c.question, c.id).toMatch(/\?$/);
      expect(c.title + " " + c.summary, c.id).toContain("not found by text match");
      expect(c.reviewerNote, c.id).toContain("Absence check: searched all 7 PDF pages of the 2026 strategy");
      expect(c.reviewerNote, c.id).toContain("image with no text layer");
    }
  });

  it("uses the two image-only p. 2 letter quotes with a source note", () => {
    const imageQuotes = page.changes.flatMap((c) => c.quotes.filter((q) => q.inTextLayer === false).map((q) => [c.id, q.page, q.note]));
    expect(imageQuotes.map((q) => q[0])).toEqual(["changed-3", "changed-14"]);
    for (const [, p, note] of imageQuotes) {
      expect(p).toBe(2);
      expect(note).toContain("image with no text layer");
    }
  });

  it("leaves the threat intelligence sharing coverage row open and not a finding", () => {
    const row = page.coverage!.find((r) => r.topic === "Threat intelligence sharing, victim notification and U.S. infrastructure abuse")!;
    expect(row.itemId ?? null).toBeNull();
    expect(row.reviewed).toBe(false);
    expect(row.note).toContain("stays open until human review");
  });

  it("marks every calculated figure on the page with a star and the footnote", () => {
    const texts = page.changes.flatMap((c) => [c.change ?? "", c.numericNote ?? ""]);
    const starred = texts.filter((t) => /\d(\.\d)?%\*|words\*/.test(t));
    expect(starred.length).toBeGreaterThan(0);
    for (const t of starred) expect(t).toContain("* Our calculation from the printed figures; the report does not state it.");
  });
});

describe("FBI IC3 2023-2025 reviewed (Mike's Dec 27, 2026 human review)", () => {
  it("marks both pages, all 42 findings and all 95 coverage rows reviewed, without adding an Our Take", () => {
    for (const [id, rows] of [["fbi-ic3-2024", 46], ["fbi-ic3-2025", 49]] as const) {
      const p = getChangePage(id)!;
      expect(p.reviewStatus, id).toBe("reviewed");
      expect(p.changes, id).toHaveLength(21);
      for (const c of p.changes) expect(c.findingStatus, id + " " + c.id).toBe("reviewed");
      expect(p.coverage, id).toHaveLength(rows);
      for (const r of p.coverage ?? []) expect(r.reviewed, id + " " + r.topic).toBe(true);
      expect(p.stated.every((item) => item.reading === null), id).toBe(true);
    }
    expect(getChangePage("national-cyber-strategy-2026")!.reviewStatus).toBe("draft");
  });

  it("keeps stale human-review prompts and internal attributions out of public IC3 fields", () => {
    const stale = /Human review|human review|A person should|a person should|not yet checked by a person|Not yet checked by a person|Pending Mike|Mike decided|\(Mike,|Confirm the|Confirm coding|Confirm label|Verify |open for review|left open for a person/;
    for (const id of ["fbi-ic3-2024", "fbi-ic3-2025"]) {
      const p = getChangePage(id)!;
      for (const c of p.changes) {
        for (const t of [c.title, c.summary, c.previousAssessment, c.currentAssessment, c.change, c.significance, c.numericNote, c.reviewerNote, c.question]) {
          expect(t ?? "", id + " " + c.id).not.toMatch(stale);
        }
      }
      for (const r of p.coverage ?? []) expect(r.note ?? "", id + " " + r.topic).not.toMatch(stale);
    }
  });
});
