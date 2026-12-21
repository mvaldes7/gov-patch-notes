/**
 * Contact and intake page (roadmap V2-13, Plane GPN-140): pure helpers shared by the client form and the tests.
 *
 * Submissions go to Web3Forms (free tier), which forwards them to the configured Web3Forms destination. The destination
 * email is hidden from visitors. The access key is read from NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY at build time and is never
 * committed.
 */

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const FROM_NAME = "Gov Patch Notes Site";

export type ContactMode = "recommend" | "feedback";

export const MODES: { id: ContactMode; label: string }[] = [
  { id: "recommend", label: "Recommend a report comparison" },
  { id: "feedback", label: "Send feedback or flag a correction" },
];

export const FEEDBACK_CATEGORIES = ["Correction", "Broken link", "Suggestion", "General feedback"] as const;
export type FeedbackCategory = (typeof FEEDBACK_CATEGORIES)[number];

export interface RecommendValues {
  agency: string;
  series: string;
  editionUrls: string;
  why: string;
  name: string;
  email: string;
}

export interface FeedbackValues {
  page: string;
  category: string;
  message: string;
  name: string;
  email: string;
}

export const EMPTY_RECOMMEND: RecommendValues = { agency: "", series: "", editionUrls: "", why: "", name: "", email: "" };
export const EMPTY_FEEDBACK: FeedbackValues = { page: "", category: "", message: "", name: "", email: "" };

export type Errors<T> = Partial<Record<keyof T, string>>;

export const LIMITS = {
  short: 200,
  urls: 2000,
  long: 5000,
  name: 120,
  email: 254,
  page: 500,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** Splits the edition-URL textarea into one trimmed entry per non-empty line. */
export function splitUrls(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.length > 0;
  } catch {
    return false;
  }
}

function checkOptionalEmail(email: string): string | undefined {
  const v = email.trim();
  if (!v) return undefined;
  if (v.length > LIMITS.email || !isEmail(v)) return "Enter an email address like name@example.com, or leave this blank.";
  return undefined;
}

export function validateRecommend(values: RecommendValues): Errors<RecommendValues> {
  const errors: Errors<RecommendValues> = {};
  const agency = values.agency.trim();
  const series = values.series.trim();
  const why = values.why.trim();
  if (!agency) errors.agency = "Enter the agency or publisher.";
  else if (agency.length > LIMITS.short) errors.agency = `Use ${LIMITS.short} characters or fewer.`;
  if (!series) errors.series = "Enter the report series name.";
  else if (series.length > LIMITS.short) errors.series = `Use ${LIMITS.short} characters or fewer.`;
  const urls = splitUrls(values.editionUrls);
  if (values.editionUrls.length > LIMITS.urls) errors.editionUrls = `Use ${LIMITS.urls} characters or fewer.`;
  else if (urls.some((u) => !isHttpUrl(u))) errors.editionUrls = "Enter one full web address per line, starting with https://.";
  if (!why) errors.why = "Tell us why this series is worth tracking.";
  else if (why.length > LIMITS.long) errors.why = `Use ${LIMITS.long} characters or fewer.`;
  if (values.name.trim().length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;
  const emailError = checkOptionalEmail(values.email);
  if (emailError) errors.email = emailError;
  return errors;
}

export function validateFeedback(values: FeedbackValues): Errors<FeedbackValues> {
  const errors: Errors<FeedbackValues> = {};
  const page = values.page.trim();
  if (page.length > LIMITS.page) errors.page = `Use ${LIMITS.page} characters or fewer.`;
  if (!values.category) errors.category = "Choose a category.";
  else if (!(FEEDBACK_CATEGORIES as readonly string[]).includes(values.category)) errors.category = "Choose a category from the list.";
  const message = values.message.trim();
  if (!message) errors.message = "Enter your message.";
  else if (message.length > LIMITS.long) errors.message = `Use ${LIMITS.long} characters or fewer.`;
  if (values.name.trim().length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;
  const emailError = checkOptionalEmail(values.email);
  if (emailError) errors.email = emailError;
  return errors;
}

export interface ContactQuery {
  mode: ContactMode;
  /** Sanitized `?page=` value, or "" when absent or not a site path or http(s) URL. */
  page: string;
}

/**
 * Cleans a `?page=` value: a site path such as "/series/fbi-ic3/2025/" (never a protocol-relative "//host"), or a full
 * http(s) URL. Anything else is dropped.
 */
export function sanitizePageParam(raw: string | null): string {
  if (!raw) return "";
  const v = raw.trim();
  if (!v || v.length > LIMITS.page) return "";
  if (v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\")) return v;
  return isHttpUrl(v) ? v : "";
}

/** Reads `?mode=` and `?page=`. Recommend is the default unless `?mode=feedback` is passed. */
export function parseContactQuery(search: string): ContactQuery {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const mode: ContactMode = params.get("mode") === "feedback" ? "feedback" : "recommend";
  return { mode, page: sanitizePageParam(params.get("page")) };
}

/** Link from a comparison page to the feedback form, with that page prefilled. */
export function contactLinkFor(path: string): string {
  return `/contact/?mode=feedback&page=${encodeURIComponent(path)}`;
}

export type Web3FormsPayload = Record<string, string | boolean>;

const collapse = (s: string) => s.trim().replace(/\s+/g, " ");

export function buildRecommendPayload(values: RecommendValues, accessKey: string, botcheck = false): Web3FormsPayload {
  const agency = collapse(values.agency);
  const series = collapse(values.series);
  const urls = splitUrls(values.editionUrls);
  const payload: Web3FormsPayload = {
    access_key: accessKey,
    subject: `[GPN Intake] Recommend a comparison: ${series} (${agency})`,
    from_name: FROM_NAME,
    botcheck,
    "Form": "Recommend a report comparison",
    "Agency or publisher": agency,
    "Report series": series,
    "Edition URLs": urls.length > 0 ? urls.join("\n") : "(none given)",
    "Why it is worth tracking": values.why.trim(),
    "Visitor name": values.name.trim() || "(not given)",
    "Visitor email": values.email.trim() || "(not given)",
  };
  if (values.email.trim()) payload.replyto = values.email.trim();
  return payload;
}

export function buildFeedbackPayload(values: FeedbackValues, accessKey: string, botcheck = false): Web3FormsPayload {
  const payload: Web3FormsPayload = {
    access_key: accessKey,
    subject: `[GPN Feedback] ${values.category}`,
    from_name: FROM_NAME,
    botcheck,
    "Form": "Site visitor feedback",
    "Category": values.category,
    "Page or comparison": values.page.trim() || "(not given)",
    "Message": values.message.trim(),
    "Visitor name": values.name.trim() || "(not given)",
    "Visitor email": values.email.trim() || "(not given)",
  };
  if (values.email.trim()) payload.replyto = values.email.trim();
  return payload;
}

export type SubmitResult = { ok: true } | { ok: false; reason: "network" | "rejected" | "unconfigured" };

/** POSTs JSON to Web3Forms. Never throws: network and API failures come back as a result. */
export async function submitToWeb3Forms(
  payload: Web3FormsPayload,
  fetchImpl: typeof fetch = (...args) => fetch(...args),
): Promise<SubmitResult> {
  if (!payload.access_key) return { ok: false, reason: "unconfigured" };
  try {
    const res = await fetchImpl(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    let body: { success?: boolean } | null = null;
    try {
      body = (await res.json()) as { success?: boolean };
    } catch {
      body = null;
    }
    if (res.ok && body?.success === true) return { ok: true };
    return { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  }
}
