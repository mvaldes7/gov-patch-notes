import { describe, expect, it } from "vitest";
import { editions, series } from "@/content/sample";
import type { Corpus, Reading } from "@/content/types";
import {
  corpus,
  editionPaths,
  editionsOf,
  getChangePage,
  hasPendingReading,
  isOfficialHost,
  NIST_CSF_TERMS,
  publishableReading,
  validateCorpus,
} from "@/lib/content";

const clone = (): Corpus => structuredClone(corpus);

describe("sample corpus", () => {
  it("is valid", () => {
    expect(validateCorpus(corpus)).toEqual([]);
  });

  it("has the four v1 series, each as a pair of editions", () => {
    expect(series.map((s) => s.id)).toEqual(["odni-ata", "fbi-ic3", "cisa-yir", "national-cyber-strategy"]);
    expect(series.map((s) => editionsOf(s.id).map((e) => e.label))).toEqual([
      ["2025", "2026"],
      ["2024", "2025"],
      ["2024", "2025"],
      ["2023", "2026"],
    ]);
    expect(editions).toHaveLength(8);
  });

  it("builds one route per edition", () => {
    expect(editionPaths()).toHaveLength(8);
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

  it("keeps a TODO wherever the official URL is unconfirmed", () => {
    const ata2025 = editions.find((e) => e.id === "odni-ata-2025");
    expect(ata2025?.sources.some((s) => s.kind === "official")).toBe(false);
    expect(ata2025?.todos.some((t) => t.startsWith("TODO"))).toBe(true);
  });

  it("marks every sample change page as a placeholder with no invented quotes", () => {
    for (const p of corpus.changePages) {
      expect(p.reviewStatus).toBe("placeholder");
      for (const item of [...p.changes, ...p.stated]) {
        expect(item.placeholder).toBe(true);
        expect(item.quote).toBeNull();
      }
    }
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
    c.changePages[0].changes[0] = { block: "changed", summary: "Something changed", quote: null, page: null, placeholder: false };
    expect(validateCorpus(c).join("\n")).toMatch(/needs a quote and a page/);
  });

  it("rejects an approved reading with no approver", () => {
    const c = clone();
    c.changePages[0].reading = { text: "x", approved: true };
    expect(validateCorpus(c).join("\n")).toMatch(/approvedBy and approvedOn/);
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

  it("ships no approved reading in the sample content", () => {
    for (const p of corpus.changePages) expect(publishableReading(p.reading)).toBeNull();
    expect(getChangePage("odni-ata-2026")?.reading?.approved).toBe(false);
  });
});
