import { launchTheme, themes } from "@/content/themes";
import { changePages, editions, series } from "@/content/sample";
import type {
  ChangeBlock,
  ChangeDimension,
  ChangeItem,
  ChangePage,
  Corpus,
  CoverageEntry,
  Edition,
  Reading,
  Series,
  Theme,
  ThemeId,
} from "@/content/types";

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

/** True when a change page is built with the comparative analysis protocol (roadmap V6). */
export function usesProtocol(page: ChangePage): boolean {
  return page.changes.some((item) => item.classification !== undefined) || (page.coverage?.length ?? 0) > 0;
}

/** Findings where the assessment itself changed. Structural findings are reported separately. */
export function substantiveChanges(page: ChangePage): ChangeItem[] {
  return page.changes.filter((item) => item.classification !== "structural");
}

/** Findings where only the organization, terminology or presentation changed. */
export function structuralChanges(page: ChangePage): ChangeItem[] {
  return page.changes.filter((item) => item.classification === "structural");
}

/** The change dimensions a finding can name (comparative analysis protocol, section 3). */
export const CHANGE_DIMENSIONS: ChangeDimension[] = [
  "framing",
  "actor-intent",
  "capabilities",
  "likelihood",
  "geography",
  "scale",
  "resilience",
  "policy",
  "economic",
  "confidence",
];

/** The results a coverage audit row can carry (comparative analysis protocol, section 4). */
export const COVERAGE_RESULTS: CoverageEntry["result"][] = [
  "changed",
  "added",
  "dropped",
  "unchanged",
  "structural",
  "not-found",
  "not-applicable",
];

/**
 * True when a text quotes a quantity rather than a year, a page number or a name.
 * "16,000 missiles" and "$1 billion" count; "2030", "page 19", "12-Day" and "COVID-19" do not.
 */
export function hasQuantity(text: string): boolean {
  return text
    .split(/\s+/)
    .map((token) => token.replace(/[.,;:()"'\u2018\u2019\u201c\u201d]+$/g, ""))
    .filter((token) => !/^(1[89]|20)\d{2}$/.test(token))
    .some((token) => /^[$€£]?\d[\d,.]*(%|percent|billion|million|trillion|thousand)?$/i.test(token));
}

/**
 * Checks for a change page built with the comparative analysis protocol (roadmap V6-5):
 * evidence on both sides, no duplicate or overlapping findings, documented absence claims,
 * comparable numeric definitions, and a topic coverage audit that accounts for every finding.
 */
function validateProtocolPage(page: ChangePage, where: string): string[] {
  const problems: string[] = [];
  const items = page.changes;
  const byId = new Map(items.map((item) => [item.id, item]));

  for (const item of items) {
    const label = `${where}: item ${item.id}`;
    if (item.classification === undefined) {
      problems.push(`${label} has no classification; a protocol page marks every finding substantive or structural`);
      continue;
    }
    if (!item.topic?.trim()) problems.push(`${label} needs a canonical topic`);
    if (!item.dimensions || item.dimensions.length === 0) problems.push(`${label} needs at least one change dimension`);
    else for (const d of item.dimensions) if (!CHANGE_DIMENSIONS.includes(d)) problems.push(`${label} has unknown dimension ${d}`);
    if (!item.change?.trim()) problems.push(`${label} needs a note on what specifically changed`);
    if (!item.significance?.trim()) problems.push(`${label} needs a significance note`);
    if (!item.findingStatus) problems.push(`${label} needs a finding status`);

    const sides = new Set(item.quotes.map((q) => q.side));
    if (item.block === "changed" && !(sides.has("previous") && sides.has("current"))) {
      problems.push(`${label} is a changed finding and needs evidence from both editions`);
    }
    if (item.block === "added") {
      if (!sides.has("current")) problems.push(`${label} is an added finding and needs current-edition evidence`);
      if (!item.reviewerNote?.trim()) {
        problems.push(`${label} is an added finding and needs a reviewer note recording the search that shows it is new`);
      }
    }
    if (item.block === "dropped") {
      if (!sides.has("previous")) problems.push(`${label} is a dropped finding and needs previous-edition evidence`);
      if (!item.reviewerNote?.trim()) {
        problems.push(`${label} is an absence claim and needs a reviewer note recording where the newer edition was searched`);
      }
    }
    if (item.classification === "structural" && !item.category) {
      problems.push(`${label} is a structural finding and needs a neutral change category`);
    }
    // A number that is not a year needs a note on its unit, denominator, window and definition.
    if (hasQuantity(item.title) || hasQuantity(item.summary)) {
      if (!item.numericNote?.trim()) {
        problems.push(`${label} quotes a number and needs a note on its unit, denominator, window and definition`);
      }
    }
  }

  // Duplicate and overlapping findings.
  const seenQuotes = new Map<string, string>();
  const seenTopics = new Map<string, string>();
  for (const item of items) {
    for (const q of item.quotes) {
      if (!q.text) continue;
      const key = q.text.toLowerCase().replace(/\s+/g, " ");
      const owner = seenQuotes.get(key);
      // The same sentence can appear in both editions; that is evidence, not a duplicate.
      if (owner && owner !== item.id) problems.push(`${where}: item ${item.id} reuses a quote already used by ${owner}`);
      else if (!owner) seenQuotes.set(key, item.id);
    }
    if (!item.topic) continue;
    const key = `${item.topic.toLowerCase()}|${(item.dimensions ?? []).slice().sort().join("+")}`;
    const owner = seenTopics.get(key);
    if (owner) problems.push(`${where}: item ${item.id} overlaps ${owner} on the topic "${item.topic}"`);
    else seenTopics.set(key, item.id);
  }

  // Topic coverage audit.
  const coverage = page.coverage ?? [];
  if (coverage.length === 0) problems.push(`${where}: needs a topic coverage audit`);
  const seenRows = new Set<string>();
  for (const entry of coverage) {
    const label = `${where}: coverage row "${entry.topic}"`;
    const rowKey = entry.topic.toLowerCase();
    if (seenRows.has(rowKey)) problems.push(`${label} is listed twice`);
    seenRows.add(rowKey);
    if (!COVERAGE_RESULTS.includes(entry.result)) problems.push(`${label} has unknown result ${entry.result}`);
    if (!entry.reviewed && !entry.note?.trim()) problems.push(`${label} is not reviewed and needs a note on what still needs checking`);
    if ((entry.result === "added" || entry.result === "dropped" || entry.result === "changed") && !entry.itemId) {
      if (!entry.note?.trim()) {
        problems.push(`${label} is marked ${entry.result} and needs either the id of the finding that carries it or a note saying no finding is published yet`);
      }
    }
    if (entry.itemId) {
      const target = byId.get(entry.itemId);
      if (!target) problems.push(`${label} points at unknown item ${entry.itemId}`);
      else if (entry.result === "added" && target.block !== "added") problems.push(`${label} is marked added but ${entry.itemId} is a ${target.block} finding`);
      else if (entry.result === "dropped" && target.block !== "dropped") problems.push(`${label} is marked dropped but ${entry.itemId} is a ${target.block} finding`);
    }
  }
  for (const item of items) {
    if (!item.topic) continue;
    if (!coverage.some((e) => e.topic.toLowerCase() === item.topic!.toLowerCase())) {
      problems.push(`${where}: topic "${item.topic}" is used by item ${item.id} but is missing from the coverage audit`);
    }
  }

  // The executive summary ranks substantive findings, not editorial ones.
  for (const [i, t] of page.topChanges.entries()) {
    const target = byId.get(t.anchor);
    if (target && target.classification === "structural") {
      problems.push(`${where}: top change ${i + 1} points at a structural finding; the summary ranks substantive changes`);
    }
  }
  return problems;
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
    if (!isPlaceholderPage && p.stated.some((i) => i.placeholder)) {
      problems.push(`${where}: reviewStatus ${p.reviewStatus} but placeholder impacts and risks remain`);
    }
    if (!isPlaceholderPage && p.topChanges.some((t) => t.placeholder)) {
      problems.push(`${where}: reviewStatus ${p.reviewStatus} but placeholder Top changes remain`);
    }

    // A reviewed page has every finding and every coverage row reviewed (Architect REV-069).
    if (p.reviewStatus === "reviewed") {
      for (const item of p.changes) {
        if (item.findingStatus !== "reviewed") {
          problems.push(`${where}: reviewStatus reviewed but item ${item.id} has findingStatus ${item.findingStatus ?? "missing"}`);
        }
      }
      for (const entry of p.coverage ?? []) {
        if (!entry.reviewed) problems.push(`${where}: reviewStatus reviewed but coverage row "${entry.topic}" is not reviewed`);
      }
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

    // Comparative analysis protocol checks (roadmap V6-5).
    if (usesProtocol(p)) problems.push(...validateProtocolPage(p, where));
  }
  for (const e of c.editions) {
    if (e.previousEditionId && !c.changePages.some((p) => p.editionId === e.id)) {
      problems.push(`edition ${e.id}: has a previous edition but no change page`);
    }
  }
  return problems;
}
