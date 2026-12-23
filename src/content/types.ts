// Content schema for Gov Patch Notes.
//
// Hierarchy: Series -> Edition -> Change page (an edition compared with the previous edition).
// All sample content is a placeholder until a person has checked it against the source PDF.
// Rules the schema encodes:
//   - Never invent findings, numbers or quotes. A change item without a quote and page is a placeholder.
//   - "Stated by the source" and "Our Take" are separate. A reading never renders
//     unless `reading.approved` is true (Mike's approval); see `publishableReading` in src/lib/content.ts.
//   - PDFs are linked out to the official source, never hosted here.

export type ThemeId =
  | "ransomware"
  | "china"
  | "russia"
  | "iran"
  | "north-korea"
  | "critical-infrastructure"
  | "artificial-intelligence"
  | "quantum-computing"
  | "fraud-and-scams"
  | "federal-cyber-policy";

/** Plain topic names. Not NIST CSF categories. */
export interface Theme {
  id: ThemeId;
  label: string;
  /** Two or three words shown on the topic card. */
  short: string;
  description: string;
}

/** The launch theme that groups the four v1 series. */
export interface LaunchTheme {
  title: string;
  description: string;
  /** Topics held back for later releases (plain names). */
  later: string[];
}

export type Cadence = "annual" | "irregular";

export interface Series {
  id: string;
  title: string;
  /** Short title for breadcrumbs and headings. */
  shortTitle: string;
  publisher: string;
  /** Short publisher name for tags and lists. */
  publisherShort: string;
  cadence: Cadence;
  /** Plain note on timing, for example "Annual, usually March". */
  cadenceNote: string;
  /** What kind of document it is, for example "Threat assessment". */
  kind: string;
  /** How the editions are published and cited. */
  formatNote: string;
  /** Short, plain description of what this series is for. */
  purpose: string;
  /** Visible tag for series that are unclassified public versions of classified work. */
  classificationNote?: string;
  /**
   * Optional note for readers about this series only, for example why the tracked editions are years apart.
   * Shown on the series page and on the series' comparison pages.
   */
  readerNote?: string;
  topics: ThemeId[];
  /** True while the topic tags are the tracker's own and have not been confirmed against the reports. */
  topicsArePlaceholder: boolean;
}

export type SourceKind = "official" | "mirror";
export type VerifiedVia = "curl" | "fetch-tool";

export interface SourceLink {
  label: string;
  url: string;
  kind: SourceKind;
  format: "pdf" | "html";
  /** Date (YYYY-MM-DD) the URL was fetched and confirmed to load. */
  verifiedOn: string;
  verifiedVia: VerifiedVia;
}

export interface Edition {
  id: string;
  seriesId: string;
  /** Plain label, for example "2026". Used in the URL. */
  label: string;
  /** Publication date as printed on the report cover. Null when not confirmed. */
  publishedLabel: string | null;
  /** Page count of the PDF, checked with pdfinfo. Null for HTML sources or when unchecked. */
  pageCount: number | null;
  previousEditionId: string | null;
  /** Only verified URLs go here. */
  sources: SourceLink[];
  /** Open items such as an official URL that is not confirmed yet. */
  todos: string[];
}

export type ChangeBlock = "changed" | "added" | "dropped";

/** Neutral change labels. No adjectives like "weakened". */
export type ChangeCategory = "structure" | "scope" | "vocabulary" | "numbers";

/**
 * How a finding is classified (comparative analysis protocol, section 4).
 * "substantive" means the assessment itself differs. "structural" means the organization,
 * terminology or presentation changed while the underlying assessment did not.
 */
export type FindingClassification = "substantive" | "structural";

/**
 * The change dimensions compared across editions (comparative analysis protocol, section 3).
 * A finding names the dimension that changed; not every dimension applies to every topic.
 */
export type ChangeDimension =
  | "framing"
  | "actor-intent"
  | "capabilities"
  | "likelihood"
  | "geography"
  | "scale"
  | "resilience"
  | "policy"
  | "economic"
  | "confidence";

/**
 * The result of comparing one topic across the two editions (comparative analysis protocol, section 4).
 * "not-found" means the topic or phrase was not located in the material reviewed. It is not a removal.
 */
export type CoverageResult = "changed" | "added" | "dropped" | "unchanged" | "structural" | "not-found" | "not-applicable";

/** One row of the topic coverage audit: every topic considered, and what the comparison found. */
export interface CoverageEntry {
  /** Canonical topic, so the same issue can be matched across editions. */
  topic: string;
  /** Subtopic, when the editions treat the topic in parts. */
  subtopic?: string | null;
  /** Pages in the older edition, as printed in the source. */
  previousPages?: number[];
  /** Pages in the newer edition, as printed in the source. */
  currentPages?: number[];
  /** What the comparison found for this topic. */
  result: CoverageResult;
  /** The published finding for this topic, when it produced one. */
  itemId?: string | null;
  /** True once a person has checked this row. */
  reviewed: boolean;
  /** Why the row is not reviewed yet, or what still needs checking. */
  note?: string | null;
}

export type EditionSide = "previous" | "current";

/** An exact quote with its page. Both stay null while the item is a placeholder. */
export interface Quote {
  side: EditionSide;
  /** Exact quote from the source. Required for any non-placeholder item. */
  text: string | null;
  /** PDF page for a PDF quote. */
  page: number | null;
  /** HTML heading or section for a web-page quote. */
  section?: string | null;
  /**
   * Which source link the page number refers to. Omitted means the official source. "mirror" cites the
   * edition's mirror copy, for example when the official PDF page is a scanned image with no text layer.
   */
  source?: SourceKind;
  /**
   * How the text appears on the page. Omitted means a sentence quoted from the report. "table" means cells copied
   * from a printed table, shown as a table extraction. "chart" means text printed on a chart or panel, shown as a chart label.
   */
  kind?: "table" | "chart";
  /** Short note shown beside the page, for example which column of a table the extract is from. */
  note?: string;
  /** False when the text is printed inside an image. A text search of the PDF cannot find it, so a person checks it on the page. */
  inTextLayer?: false;
}

export interface ChangeItem {
  /** Anchor id, `<block>-<n>`, for example `changed-1`. */
  id: string;
  block: ChangeBlock;
  title: string;
  summary: string;
  category: ChangeCategory | null;
  /** Changed items usually carry a previous and a current quote; added items a current one; dropped items a previous one. */
  quotes: Quote[];
  /** Terms found in only one edition (dropped items). Shown as chips. */
  terms: string[];
  /** A neutral question for the reader. Differences are questions, not conclusions. */
  question: string | null;
  placeholder: boolean;

  /** Comparative analysis protocol fields (roadmap V6-4). Set on pages built with the protocol. */
  /** "substantive" for a change in the assessment, "structural" for an editorial or organizational change. */
  classification?: FindingClassification;
  /** Canonical topic, so the same issue can be matched across editions. */
  topic?: string;
  /** Subtopic, when the two editions treat the topic in parts. */
  subtopic?: string | null;
  /** Which dimensions of the assessment changed. */
  dimensions?: ChangeDimension[];
  /** What the older edition assessed, in the source's own terms. */
  previousAssessment?: string | null;
  /** What the newer edition assesses, in the source's own terms. */
  currentAssessment?: string | null;
  /** What specifically changed, or why the evidence does not establish a change. */
  change?: string | null;
  /** Why this matters to a reader. Kept apart from what the source itself states. */
  significance?: string | null;
  /** When numbers are compared: their unit, denominator, time window and definition. */
  numericNote?: string | null;
  /** Open question, ambiguity, limitation or reviewer note. */
  reviewerNote?: string | null;
  /** Review status of this finding. */
  findingStatus?: "draft" | "reviewed";
  /**
   * How the quotes are laid out. "rows" puts each previous-edition quote that is followed by a current-edition quote
   * beside it, so the two editions' versions of a figure sit side by side. Omitted keeps the default: a pair for two quotes, otherwise stacked.
   */
  quoteLayout?: "rows";
}

export type StatementKind = "impact" | "risk";

/**
 * One impact or risk, in two parts: what the source says (`quote`) and Our Take (`reading`).
 * The reading renders only after it is approved.
 */
export interface StatedItem {
  /** Anchor id, `impacts-<n>`. */
  id: string;
  kind: StatementKind;
  title: string;
  quote: Quote | null;
  reading: Reading | null;
  placeholder: boolean;
}

/** The tracker's own interpretation. Does not render until `approved` is true. */
export interface Reading {
  text: string;
  approved: boolean;
  approvedBy?: string;
  /** YYYY-MM-DD */
  approvedOn?: string;
}

/** One of the "Top changes" blocks in a change page's executive summary. At most three per page. */
export interface TopChange {
  kind: ChangeBlock;
  title: string;
  /** Short text, one or two plain sentences. */
  text: string;
  /** Id of the detail section or item this links to: `changed`, `added`, `dropped`, `impacts` or an item id such as `added-1`. */
  anchor: string;
  placeholder: boolean;
}

export interface ChangePage {
  editionId: string;
  /** Themes this comparison touches. Plain topics. */
  themes: ThemeId[];
  /** Optional one-line summary shown above the Top changes blocks. */
  summary: string | null;
  /** Executive summary blocks, capped at three (checked by `pnpm content:check`). */
  topChanges: TopChange[];
  changes: ChangeItem[];
  /** Impacts and risks, each with the source's words and Our Take. */
  stated: StatedItem[];
  /** Topic coverage audit (roadmap V6-3): every topic considered, and what the comparison found. */
  coverage?: CoverageEntry[];
  /** Human review status for the whole page. */
  reviewStatus: "placeholder" | "draft" | "reviewed";
}

export interface Corpus {
  launchTheme: LaunchTheme;
  themes: Theme[];
  series: Series[];
  editions: Edition[];
  changePages: ChangePage[];
}
