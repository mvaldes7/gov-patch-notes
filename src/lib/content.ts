import { themes } from "@/content/themes";
import { changePages, editions, series } from "@/content/sample";
import type { ChangePage, Corpus, Edition, Reading, Series, Theme, ThemeId } from "@/content/types";

export const corpus: Corpus = { themes, series, editions, changePages };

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
    if (!e.previousEditionId) problems.push(`change page ${p.editionId}: edition has no previous edition`);
    for (const t of p.themes) if (!themeIds.has(t)) problems.push(`change page ${p.editionId}: unknown theme ${t}`);
    for (const item of [...p.changes, ...p.stated]) {
      if (!item.placeholder && (!item.quote || item.page === null)) {
        problems.push(`change page ${p.editionId}: a non-placeholder item needs a quote and a page`);
      }
    }
    if (p.reviewStatus !== "placeholder" && p.changes.some((i) => i.placeholder)) {
      problems.push(`change page ${p.editionId}: reviewStatus ${p.reviewStatus} but placeholder items remain`);
    }
    if (p.reading?.approved && (!p.reading.approvedBy || !p.reading.approvedOn)) {
      problems.push(`change page ${p.editionId}: approved reading needs approvedBy and approvedOn`);
    }
  }
  for (const e of c.editions) {
    if (e.previousEditionId && !c.changePages.some((p) => p.editionId === e.id)) {
      problems.push(`edition ${e.id}: has a previous edition but no change page`);
    }
  }
  return problems;
}
