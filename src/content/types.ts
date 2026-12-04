// Content schema for Gov Patch Notes.
//
// Hierarchy: Series -> Edition -> Change page (an edition compared with the previous edition).
// All sample content is a placeholder until a person has checked it against the source PDF.
// Rules the schema encodes:
//   - Never invent findings, numbers or quotes. A change item without a quote and page is a placeholder.
//   - "Stated by the source" and "Tracker's reading" are separate. A reading never renders
//     unless `reading.approved` is true (Mike's approval); see `publishableReading` in src/lib/content.ts.
//   - PDFs are linked out to the official source, never hosted here.

export type ThemeId =
  | "ransomware"
  | "china"
  | "russia"
  | "iran"
  | "north-korea"
  | "critical-infrastructure"
  | "telecommunications"
  | "artificial-intelligence"
  | "quantum-computing"
  | "fraud-and-scams"
  | "federal-cyber-policy";

/** Plain topic names. Not NIST CSF categories. */
export interface Theme {
  id: ThemeId;
  label: string;
  description: string;
}

export type Cadence = "annual" | "irregular";

export interface Series {
  id: string;
  title: string;
  publisher: string;
  cadence: Cadence;
  /** Short, plain description of what this series is for. */
  purpose: string;
  /** Visible tag for series that are unclassified public versions of classified work. */
  classificationNote?: string;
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

export interface ChangeItem {
  block: ChangeBlock;
  summary: string;
  /** Exact quote from the source. Required for any non-placeholder item. */
  quote: string | null;
  /** PDF page for the quote. */
  page: number | null;
  placeholder: boolean;
}

export type StatementKind = "impact" | "risk";

/** Something the source itself says about impacts or risks. Quoted, never paraphrased into a claim. */
export interface StatedItem {
  kind: StatementKind;
  summary: string;
  quote: string | null;
  page: number | null;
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

export interface ChangePage {
  editionId: string;
  /** Themes this comparison touches. Plain topics. */
  themes: ThemeId[];
  changes: ChangeItem[];
  /** Part one of impacts and risks: what the report says. */
  stated: StatedItem[];
  /** Part two: the tracker's reading. Null until one is drafted. */
  reading: Reading | null;
  /** Human review status for the whole page. */
  reviewStatus: "placeholder" | "draft" | "reviewed";
}

export interface Corpus {
  themes: Theme[];
  series: Series[];
  editions: Edition[];
  changePages: ChangePage[];
}
