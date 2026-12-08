import { launchTheme, themes } from "@/content/themes";
import { changePages, editions, series } from "@/content/sample";
import type { ChangeBlock, ChangePage, Corpus, Edition, Reading, Series, Theme, ThemeId } from "@/content/types";

export const corpus: Corpus = { launchTheme, themes, series, editions, changePages };

/** The executive summary shows at most this many "Top changes" blocks. */
export const MAX_TOP_CHANGES = 3;

/** Longest allowed one-line summary. */
export const MAX_SUMMARY_LENGTH = 200;

export const EXAMPLE_PREFIX = "[Example";

/** Hosts that count as official sources. A link to any other host fails `validateCorpus`. */
export const OFFICIAL_HOSTS = [
  "dni.gov",
  "odni.gov",
  "intelligence.gov",
  "intelligence.senate.gov",
  "ic3.gov",
  "fbi.gov",
  "cisa.gov",
  "whitehouse.gov",
  "bidenwhitehouse.archives.gov",
];

/** NIST CSF function names are not used as theme names. */
export const NIST_CSF_TERMS = ["govern", "identify", "protect", "detect", "respond", "recover"];

export function getSeries(id: string, c: Corpus = corpus): Series | undefined {
  return c.series.find((s) => s.id === id);
}

export function getTheme(id: string, c: Corpus = corpus): Theme | undefined {
  return c.themes.find((t) => t.id === id);
}

export function editionsOf(seriesId: string, c: Corpus = corpus): Edition[] {
  return c.editions.filter((e) => e.seriesId === seriesId).sort((a, b) => a.label.localeCompare(b.label));
}

export function getEdition(seriesId: string, label: string, c: Corpus = corpus): Edition | undefined {
  return c.editions.find((e) => e.seriesId === seriesId && e.label === label);
}

export function getEditionById(id: string, c: Corpus = corpus): Edition | undefined {
  return c.editions.find((e) => e.id === id);
}

export function getChangePage(editionId: string, c: Corpus = corpus): ChangePage | undefined {
  return c.changePages.find((p) => p.editionId === editionId);
}

export function seriesForTheme(themeId: ThemeId, c: Corpus = corpus): Series[] {
  return c.series.filter((s) => s.topics.includes(themeId));
}

/**
 * The only way a reading reaches a page. An unapproved reading returns null, so its text is never
 * rendered and never ends up in the static export.
 */
export function publishableReading(reading: Reading | null | undefined): Reading | null {
  if (!reading) return null;
  if (reading.approved !== true) return null;
  if (!reading.approvedBy || !reading.approvedOn) return null;
  return reading;
}

/** True when a reading exists but is waiting for approval. Lets a page say so without showing its text. */
export function hasPendingReading(reading: Reading | null | undefined): boolean {
  return !!reading && publishableReading(reading) === null;
}

/** Ids a "Top changes" anchor may point at on a change page. */
export function anchorIds(page: ChangePage): string[] {
  return ["changed", "added", "dropped", "impacts", ...page.changes.map((c) => c.id), ...page.stated.map((s) => s.id)];
}

/** Top changes to render. Never more than the cap; `validateCorpus` fails the build checks beyond it. */
export function visibleTopChanges(page: ChangePage) {
  return page.topChanges.slice(0, MAX_TOP_CHANGES);
}

export function itemsOf(page: ChangePage, block: ChangeBlock) {
  return page.changes.filter((c) => c.block === block);
}

/** Throws when the corpus breaks a rule, so a static build cannot ship invalid content. */
export function assertValidCorpus(c: Corpus = corpus): void {
  const problems = validateCorpus(c);
  if (problems.length > 0) throw new Error(`Content is invalid:\n- ${problems.join("\n- ")}`);
}

export function editionPaths(c: Corpus = corpus): { series: string; edition: string }[] {
  return c.editions.map((e) => ({ series: e.seriesId, edition: e.label }));
}

export function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

export function isOfficialHost(url: string): boolean {
  const host = hostOf(url);
  if (!host) return false;
  return OFFICIAL_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
}

/** Returns a list of problems. An empty list means the corpus is valid. */
export function validateCorpus(c: Corpus = corpus): string[] {
  const problems: string[] = [];
  const themeIds = new Set<string>(c.themes.map((t) => t.id));
  const seriesIds = new Set<string>(c.series.map((s) => s.id));
  const editionIds = new Set<string>();

  for (const t of c.themes) {
    if (NIST_CSF_TERMS.includes(t.label.trim().toLowerCase())) problems.push(`theme "${t.label}" is a NIST CSF function name`);
  }
  if (themeIds.size !== c.themes.length) problems.push("duplicate theme ids");

  for (const s of c.series) {
    for (const t of s.topics) if (!themeIds.has(t)) problems.push(`series ${s.id}: unknown theme ${t}`);
    if (c.editions.filter((e) => e.seriesId === s.id).length === 0) problems.push(`series ${s.id}: no editions`);
  }

  for (const e of c.editions) {
    if (editionIds.has(e.id)) problems.push(`duplicate edition id ${e.id}`);
    editionIds.add(e.id);
    if (!seriesIds.has(e.seriesId)) problems.push(`edition ${e.id}: unknown series ${e.seriesId}`);
    if (e.sources.length === 0 && e.todos.length === 0) problems.push(`edition ${e.id}: no source and no TODO`);
    for (const src of e.sources) {
      if (!src.url.startsWith("https://")) problems.push(`edition ${e.id}: source is not https: ${src.url}`);
      if (!isOfficialHost(src.url)) problems.push(`edition ${e.id}: source host is not on the official list: ${src.url}`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(src.verifiedOn)) problems.push(`edition ${e.id}: verifiedOn must be YYYY-MM-DD`);
    }
    if (!e.sources.some((s) => s.kind === "official") && !e.todos.some((t) => t.startsWith("TODO"))) {
      problems.push(`edition ${e.id}: no official source and no TODO explaining it`);
    }
  }
  for (const e of c.editions) {
    if (e.previousEditionId) {
      const prev = c.editions.find((p) => p.id === e.previousEditionId);
      if (!prev) problems.push(`edition ${e.id}: unknown previous edition ${e.previousEditionId}`);
      else if (prev.seriesId !== e.seriesId) problems.push(`edition ${e.id}: previous edition is in another series`);
    }
  }

  for (const p of c.changePages) {
    const e = c.editions.find((x) => x.id === p.editionId);
    if (!e) {
      problems.push(`change page for unknown edition ${p.editionId}`);
      continue;
    }
    const where = `change page ${p.editionId}`;
    const isPlaceholderPage = p.reviewStatus === "placeholder";
    if (!e.previousEditionId) problems.push(`${where}: edition has no previous edition`);
    for (const t of p.themes) if (!themeIds.has(t)) problems.push(`${where}: unknown theme ${t}`);

    // Items: unique ids, a quote and page for anything that is not a placeholder, an example label for placeholders.
    const ids = new Set<string>();
    for (const item of [...p.changes, ...p.stated]) {
      if (ids.has(item.id)) problems.push(`${where}: duplicate item id ${item.id}`);
      ids.add(item.id);
      const quotes = "quotes" in item ? item.quotes : item.quote ? [item.quote] : [];
      if (item.placeholder) {
        if (!item.title.startsWith(EXAMPLE_PREFIX)) problems.push(`${where}: placeholder item ${item.id} title must start with "${EXAMPLE_PREFIX}"`);
        for (const q of quotes) if (q.text !== null || q.page !== null || q.section) problems.push(`${where}: placeholder item ${item.id} must not carry a quote or page (or section)`);
      } else {
        if (quotes.length === 0) problems.push(`${where}: a non-placeholder item (${item.id}) needs a quote and a source location`);
        for (const q of quotes) {
          if (!q.text || (q.page === null && !q.section)) problems.push(`${where}: a non-placeholder item (${item.id}) needs a quote and a page or section`);
        }
        if ("summary" in item && item.summary.startsWith(EXAMPLE_PREFIX)) problems.push(`${where}: item ${item.id} is not a placeholder but is labeled as an example`);
      }
    }
    for (const item of p.changes) {
      if (!item.id.startsWith(`${item.block}-`)) problems.push(`${where}: item id ${item.id} must start with "${item.block}-"`);
    }
    for (const item of p.stated) {
      if (!item.id.startsWith("impacts-")) problems.push(`${where}: item id ${item.id} must start with "impacts-"`);
    }
    if (!isPlaceholderPage && p.changes.some((i) => i.placeholder)) {
      problems.push(`${where}: reviewStatus ${p.reviewStatus} but placeholder items remain`);
    }

    // Readings: an approved reading needs an approver and a date; example pages may only use a labeled example approver.
    for (const s of p.stated) {
      const r = s.reading;
      if (!r?.approved) continue;
      if (!r.approvedBy || !r.approvedOn) problems.push(`${where}: approved reading needs approvedBy and approvedOn`);
      if (isPlaceholderPage && r.approvedBy && !r.approvedBy.startsWith(EXAMPLE_PREFIX)) {
        problems.push(`${where}: a placeholder page may only show an approved reading from a labeled example reviewer`);
      }
      if (!isPlaceholderPage && r.approvedOn && !/^\d{4}-\d{2}-\d{2}$/.test(r.approvedOn)) {
        problems.push(`${where}: approvedOn must be YYYY-MM-DD`);
      }
    }

    // Executive summary: at most three Top changes blocks, anchors that resolve, an optional one-line summary.
    if (p.topChanges.length > MAX_TOP_CHANGES) {
      problems.push(`${where}: has ${p.topChanges.length} Top changes blocks; the limit is ${MAX_TOP_CHANGES}`);
    }
    const anchors = new Set(anchorIds(p));
    for (const [i, t] of p.topChanges.entries()) {
      const label = `${where}: top change ${i + 1}`;
      if (!t.title.trim() || !t.text.trim()) problems.push(`${label} needs a title and text`);
      if (!anchors.has(t.anchor)) problems.push(`${label} anchor "${t.anchor}" does not match a section or item on the page`);
      else if (t.anchor !== t.kind && !t.anchor.startsWith(`${t.kind}-`)) {
        problems.push(`${label} is "${t.kind}" but links to "${t.anchor}"`);
      }
      if (isPlaceholderPage || t.placeholder) {
        if (!t.title.startsWith(EXAMPLE_PREFIX) || !t.text.startsWith(EXAMPLE_PREFIX)) {
          problems.push(`${label} is a placeholder, so its title and text must start with "${EXAMPLE_PREFIX}"`);
        }
      }
      if (!t.placeholder) {
        const target = [...p.changes, ...p.stated].find((x) => x.id === t.anchor);
        if (!target) problems.push(`${label} is not a placeholder, so it must link to an item that has a quote`);
        else if (target.placeholder) problems.push(`${label} is not a placeholder but links to a placeholder item`);
      }
    }
    if (p.summary !== null) {
      if (/[\r\n]/.test(p.summary)) problems.push(`${where}: summary must be one line`);
      if (p.summary.length > MAX_SUMMARY_LENGTH) problems.push(`${where}: summary is longer than ${MAX_SUMMARY_LENGTH} characters`);
      if (!p.summary.trim()) problems.push(`${where}: summary is empty; use null for none`);
      if (isPlaceholderPage && !p.summary.startsWith(EXAMPLE_PREFIX)) problems.push(`${where}: placeholder summary must start with "${EXAMPLE_PREFIX}"`);
    }
  }
  for (const e of c.editions) {
    if (e.previousEditionId && !c.changePages.some((p) => p.editionId === e.id)) {
      problems.push(`edition ${e.id}: has a previous edition but no change page`);
    }
  }
  return problems;
}
