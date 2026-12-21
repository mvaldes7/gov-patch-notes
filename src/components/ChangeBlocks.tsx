import type { ChangeBlock, ChangeDimension, ChangeItem, ChangePage, CoverageResult, Edition, Quote, StatedItem } from "@/content/types";
import { hasPendingReading, publishableReading } from "@/lib/content";
import { QuoteBlock } from "./QuoteBlock";
import { BlockTag, ExampleTag, Tag } from "./Tags";

const MARKS: Record<ChangeBlock | "impacts", string> = { changed: "~", added: "+", dropped: "\u2212", impacts: "!" };

const SUBS: Record<ChangeBlock, (prev: string, next: string) => string> = {
  changed: () => "Same topic, different structure, scope or wording. Differences are shown side by side and framed as questions.",
  added: (prev, next) => `In the ${next} edition, with no match in the ${prev} edition.`,
  dropped: (prev, next) =>
    `In the ${prev} edition, with no text match in ${next}. A missing term does not prove the topic is gone. It may be worded differently.`,
};

const TITLES: Record<ChangeBlock, string> = { changed: "Changed", added: "Added", dropped: "Dropped" };

/**
 * Formats an ISO approval date (YYYY-MM-DD, as stored in content and checked by content:check)
 * as the American MM/DD/YYYY display date, for example "2026-12-20" becomes "12/20/2026".
 * Any other value (such as a labeled example date) is returned unchanged.
 */
export function formatApprovalDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[2]}/${m[3]}/${m[1]}` : iso;
}

const CATEGORY_LABELS = { structure: "Structure", scope: "Scope", vocabulary: "Vocabulary", numbers: "Numbers" } as const;

/** Plain labels for the change dimensions of the comparative analysis protocol (section 3). */
const DIMENSION_LABELS: Record<ChangeDimension, string> = {
  framing: "Framing",
  "actor-intent": "Actor and intent",
  capabilities: "Capabilities",
  likelihood: "Likelihood and severity",
  geography: "Geography and targets",
  scale: "Scale and trajectory",
  resilience: "Resilience and constraints",
  policy: "Policy implications",
  economic: "Economic and technology",
  confidence: "Confidence and sourcing",
};

/**
 * Groups a changed finding's quotes into rows. With layout "rows", a previous-edition quote that is followed by a current-edition quote
 * becomes one side-by-side row, so the two editions' versions of the same figure sit next to each other.
 * Any other quote stands alone, in data order.
 */
export function quoteRows(quotes: Quote[], layout?: ChangeItem["quoteLayout"]): Quote[][] {
  // Without the "rows" layout a finding shows a side-by-side pair when it has exactly two quotes and stacks anything else.
  if (layout !== "rows") return quotes.length === 2 ? [quotes] : quotes.map((q) => [q]);
  const rows: Quote[][] = [];
  for (let i = 0; i < quotes.length; i++) {
    const q = quotes[i];
    const next = quotes[i + 1];
    if (q.side === "previous" && next?.side === "current") {
      rows.push([q, next]);
      i++;
    } else {
      rows.push([q]);
    }
  }
  return rows;
}

/**
 * Splits a summary or Top-changes text into one line per edition. Content separates the years with "\n";
 * text without a newline stays a single line, exactly as before.
 */
export function SummaryLines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="summary-line">
          {line}
        </span>
      ))}
    </>
  );
}

function ChangeItemView({ item, previous, current }: { item: ChangeItem; previous: Edition; current: Edition }) {
  const byEdition = (side: "previous" | "current") => (side === "previous" ? previous : current);
  const structural = item.classification === "structural";
  const quoteTone = item.block === "added" ? "added" : item.block === "dropped" ? "dropped" : undefined;
  return (
    <article className="item" id={item.id}>
      <div className="item-top">
        {structural ? <Tag tone="neutral">Structural change</Tag> : null}
        {item.block === "changed" && item.category ? <Tag>{CATEGORY_LABELS[item.category]}</Tag> : null}
        {item.block === "added" ? <BlockTag block="added">New in {current.label}</BlockTag> : null}
        {item.block === "dropped" ? (
          <>
            <BlockTag block="dropped">Not found in {current.label}</BlockTag>
            <Tag>Text match</Tag>
          </>
        ) : null}
        {item.topic ? <Tag tone="teal">{item.topic}</Tag> : null}
        {(item.dimensions ?? []).map((d) => (
          <Tag key={d}>{DIMENSION_LABELS[d]}</Tag>
        ))}
        {item.placeholder ? <ExampleTag /> : null}
      </div>
      <h3>{item.title}</h3>
      <p className={`summary${item.placeholder ? " ex" : ""}`}><SummaryLines text={item.summary} /></p>
      {item.previousAssessment || item.currentAssessment ? (
        <div className="assessments">
          {item.previousAssessment ? (
            <div className="assessment">
              <span className="pair-label">What the {previous.label} edition assessed</span>
              <p>{item.previousAssessment}</p>
            </div>
          ) : null}
          {item.currentAssessment ? (
            <div className="assessment">
              <span className="pair-label">What the {current.label} edition assesses</span>
              <p>{item.currentAssessment}</p>
            </div>
          ) : null}
        </div>
      ) : null}
      {item.change ? (
        <p className="change-note">
          <strong>What changed:</strong> {item.change}
        </p>
      ) : null}
      {item.terms.length > 0 ? (
        <ul className="term-chips" aria-label={`Terms found in ${previous.label} only`}>
          {item.terms.map((t) => (
            <li key={t} translate="no">
              {t}
            </li>
          ))}
        </ul>
      ) : null}
      {item.block === "changed" || item.quoteLayout === "rows" ? (
        quoteRows(item.quotes, item.quoteLayout).map((row, r) =>
          row.length === 2 ? (
            <div className="pair" key={r}>
              {row.map((q, i) => (
                <QuoteBlock key={`${q.side}-${i}`} quote={q} edition={byEdition(q.side)} tone={quoteTone} />
              ))}
            </div>
          ) : (
            <div key={r} style={{ marginTop: 16 }}>
              <QuoteBlock quote={row[0]} edition={byEdition(row[0].side)} tone={quoteTone} />
            </div>
          ),
        )
      ) : (
        item.quotes.map((q, i) => (
          <div key={`${q.side}-${i}`} style={{ marginTop: 16 }}>
            <QuoteBlock quote={q} edition={byEdition(q.side)} tone={item.block === "added" ? "added" : item.block === "dropped" ? "dropped" : undefined} />
          </div>
        ))
      )}
      {item.significance ? (
        <p className="significance">
          <strong>Why it matters to a reader:</strong> {item.significance}
        </p>
      ) : null}
      {item.numericNote ? (
        <p className="numeric-note">
          <strong>Numbers:</strong> {item.numericNote}
        </p>
      ) : null}
      {item.reviewerNote ? (
        <p className="reviewer-note">
          <strong>Reviewer note:</strong> {item.reviewerNote}
        </p>
      ) : null}
      {item.question ? (
        <p className="question">
          <strong>Question for the reader:</strong> {item.question}
        </p>
      ) : null}
    </article>
  );
}

export function ChangeSection({
  block,
  items,
  previous,
  current,
  reviewStatus,
}: {
  block: ChangeBlock;
  items: ChangeItem[];
  previous: Edition;
  current: Edition;
  /** Placeholder pages keep "Nothing entered yet."; drafted pages say what an empty section means. */
  reviewStatus?: ChangePage["reviewStatus"];
}) {
  const emptyText =
    reviewStatus === "placeholder"
      ? "Nothing entered yet."
      : block === "dropped"
        ? `No dropped topics are recorded for this comparison between the ${previous.label} and ${current.label} editions.`
        : block === "added"
          ? `No added topics are recorded for this comparison between the ${previous.label} and ${current.label} editions.`
          : "No changed topics are recorded for this comparison.";
  // Structural findings are an editorial or organizational change, not a change in the assessment.
  const structural = block === "changed" ? items.filter((item) => item.classification === "structural") : [];
  const main = block === "changed" ? items.filter((item) => item.classification !== "structural") : items;
  return (
    <section className={`block ${block}`} id={block} aria-labelledby={`${block}-h`}>
      <div className="block-head">
        <span className="block-mark" aria-hidden="true">
          {MARKS[block]}
        </span>
        <h2 id={`${block}-h`}>{TITLES[block]}</h2>
        <p className="sub">{SUBS[block](previous.label, current.label)}</p>
      </div>
      {items.length === 0 ? (
        <p className="caveat">{emptyText}</p>
      ) : (
        <>
          {main.length === 0 ? <p className="caveat">Nothing entered yet.</p> : null}
          {main.map((item) => (
            <ChangeItemView key={item.id} item={item} previous={previous} current={current} />
          ))}
          {structural.length > 0 ? (
            <div className="structural-group">
              <h3 className="group-head">Structural and editorial changes</h3>
              <p className="group-sub">
                How the report is organized or worded changed. The underlying assessment did not. These are listed apart from the
                substantive findings above.
              </p>
              {structural.map((item) => (
                <ChangeItemView key={item.id} item={item} previous={previous} current={current} />
              ))}
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}

/** Plain labels for the results of a topic coverage audit. */
const COVERAGE_LABELS: Record<CoverageResult, string> = {
  changed: "Changed",
  added: "Added",
  dropped: "Dropped",
  unchanged: "No material change",
  structural: "Structural only",
  "not-found": "Not found",
  "not-applicable": "Not applicable",
};

/**
 * Page label for a coverage row. Only pages that follow each other are joined into a range, so
 * [7, 8, 13, 14, 15, 16, 22] reads "pp. 7-8, 13-16, 22" rather than "pp. 7-22". Input order and
 * repeated pages do not change the label.
 */
export function pagesLabel(pages: number[] | undefined): string {
  if (!pages || pages.length === 0) return "—";
  const sorted = [...new Set(pages)].sort((a, b) => a - b);
  if (sorted.length === 1) return `p. ${sorted[0]}`;
  const parts: string[] = [];
  let start = sorted[0];
  let end = sorted[0];
  const flush = () => parts.push(start === end ? `${start}` : `${start}-${end}`);
  for (const n of sorted.slice(1)) {
    if (n === end + 1) {
      end = n;
      continue;
    }
    flush();
    start = n;
    end = n;
  }
  flush();
  return `pp. ${parts.join(", ")}`;
}

/**
 * The topic coverage audit: every topic the comparison considered, where it appears in each
 * edition and what the comparison found. Topics with no material change are listed here rather
 * than left out, and rows a person has not checked yet are marked as open.
 */
/**
 * Coverage page list. Each "pp." prefix stays with its first page and each range stays whole, and a line may
 * break only after a comma, so a trailing page number is not split from its range marker ("pp." / "8").
 */
function PageRefs({ pages }: { pages: number[] | undefined }) {
  const label = pagesLabel(pages);
  if (!pages || pages.length === 0) return <>{label}</>;
  const prefix = label.startsWith("pp. ") ? "pp. " : "p. ";
  const parts = label.replace(/^pp?\. /, "").split(", ");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i} className="page-ref">
          {i === 0 ? prefix : ""}
          {part}
          {i < parts.length - 1 ? ", " : ""}
        </span>
      ))}
    </>
  );
}

export function CoverageSection({ page, previous, current }: { page: ChangePage; previous: Edition; current: Edition }) {
  const rows = page.coverage ?? [];
  if (rows.length === 0) return null;
  return (
    <section className="block coverage" id="coverage" aria-labelledby="coverage-h">
      <div className="block-head">
        <span className="block-mark" aria-hidden="true">
          &equiv;
        </span>
        <h2 id="coverage-h">Topic coverage</h2>
        <p className="sub">
          Every topic the comparison considered, where it appears in each edition and what the comparison found. Topics with no
          material change are listed here instead of being left out.
        </p>
      </div>
      {/* Focusable so keyboard users can scroll the table when it is wider than its column. */}
      <div className="table-scroll" role="region" aria-label={`Topic coverage for the ${previous.label} and ${current.label} editions`} tabIndex={0}>
        <table className="cmp coverage-table">
          <caption className="sr-only">
            Topic coverage for the {previous.label} and {current.label} editions
          </caption>
          <thead>
            <tr>
              <th scope="col">Topic</th>
              <th scope="col">{previous.label}</th>
              <th scope="col">{current.label}</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.topic}-${row.subtopic ?? ""}`}>
                <th scope="row">
                  {row.topic}
                  {row.subtopic ? <span className="sub-topic">{row.subtopic}</span> : null}
                </th>
                <td data-label={previous.label}>
                  <PageRefs pages={row.previousPages} />
                </td>
                <td data-label={current.label}>
                  <PageRefs pages={row.currentPages} />
                </td>
                <td data-label="Result">
                  {row.result === "changed" || row.result === "added" || row.result === "dropped" ? (
                    <BlockTag block={row.result}>{COVERAGE_LABELS[row.result]}</BlockTag>
                  ) : (
                    <Tag tone="neutral">{COVERAGE_LABELS[row.result]}</Tag>
                  )}
                  {row.reviewed ? null : <span className="open-flag">Open</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="caveat">A row marked Open is still a question for the reviewer.</p>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

/**
 * One impact or risk in two parts. The reading text is read through `publishableReading`, so an unapproved
 * reading never reaches the page: the awaiting-approval state shows the state only.
 */
function ImpactItem({ item, current }: { item: StatedItem; current: Edition }) {
  const reading = publishableReading(item.reading);
  const pending = hasPendingReading(item.reading);
  return (
    <article className="item" id={item.id}>
      <div className="item-top">
        <span className="kind">{item.kind === "impact" ? "Impact" : "Risk"}</span>
        {item.placeholder ? <ExampleTag /> : null}
      </div>
      <h3>{item.title}</h3>
      <div className={`ir${reading ? "" : " pending"}`}>
        <div className="ir-part">
          <h4>What the report says</h4>
          {item.quote ? <QuoteBlock quote={item.quote} edition={current} showSide={false} /> : <p className="pending-note">Nothing entered yet.</p>}
        </div>
        <div className="ir-part">
          <h4>Our Take</h4>
          {reading ? (
            <>
              <p className="reading">{reading.text}</p>
              <div className="approved">
                <span className="badge">
                  <CheckIcon />
                  Approved by {reading.approvedBy}
                </span>
                <time className="num" dateTime={/^\d{4}-\d{2}-\d{2}$/.test(reading.approvedOn ?? "") ? reading.approvedOn : undefined}>
                  {formatApprovalDate(reading.approvedOn ?? "")}
                </time>
              </div>
            </>
          ) : (
            <>
              <p className="pending-note">
                {pending
                  ? "An Our Take is drafted and waiting for approval. It is not shown until it is approved. The report\u2019s own words stay visible."
                  : "No Our Take is published for this item yet. The report\u2019s own words stay visible."}
              </p>
              <div className="approved">
                <span className="badge wait">{pending ? "Our Take awaiting approval" : "No Our Take yet"}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export function ImpactsSection({ items, current }: { items: StatedItem[]; current: Edition }) {
  return (
    <section className="block impacts" id="impacts" aria-labelledby="impacts-h">
      <div className="block-head">
        <span className="block-mark" aria-hidden="true">
          {MARKS.impacts}
        </span>
        <h2 id="impacts-h">Impacts and risks</h2>
        <p className="sub">
          Each item has two parts. The left side is the report&rsquo;s own words. The right side is Our Take, which
          only appears after the team approves it.
        </p>
      </div>
      {items.length === 0 ? <p className="caveat">Nothing entered yet.</p> : items.map((i) => <ImpactItem key={i.id} item={i} current={current} />)}
    </section>
  );
}
