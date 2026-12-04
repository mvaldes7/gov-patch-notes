import type { ChangeBlock, ChangeItem, Edition, StatedItem } from "@/content/types";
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

const CATEGORY_LABELS = { structure: "Structure", scope: "Scope", vocabulary: "Vocabulary", numbers: "Numbers" } as const;

function ChangeItemView({ item, previous, current }: { item: ChangeItem; previous: Edition; current: Edition }) {
  const byEdition = (side: "previous" | "current") => (side === "previous" ? previous : current);
  const pair = item.block === "changed" && item.quotes.length === 2;
  return (
    <article className="item" id={item.id}>
      <div className="item-top">
        {item.block === "changed" && item.category ? <Tag>{CATEGORY_LABELS[item.category]}</Tag> : null}
        {item.block === "added" ? <BlockTag block="added">New in {current.label}</BlockTag> : null}
        {item.block === "dropped" ? (
          <>
            <BlockTag block="dropped">Not found in {current.label}</BlockTag>
            <Tag>Text match</Tag>
          </>
        ) : null}
        {item.placeholder ? <ExampleTag /> : null}
      </div>
      <h3>{item.title}</h3>
      <p className={`summary${item.placeholder ? " ex" : ""}`}>{item.summary}</p>
      {item.terms.length > 0 ? (
        <ul className="term-chips" aria-label={`Terms found in ${previous.label} only`}>
          {item.terms.map((t) => (
            <li key={t} translate="no">
              {t}
            </li>
          ))}
        </ul>
      ) : null}
      {pair ? (
        <div className="pair">
          {item.quotes.map((q) => (
            <QuoteBlock key={q.side} quote={q} edition={byEdition(q.side)} />
          ))}
        </div>
      ) : (
        item.quotes.map((q) => (
          <div key={q.side} style={{ marginTop: 16 }}>
            <QuoteBlock quote={q} edition={byEdition(q.side)} tone={item.block === "added" ? "added" : item.block === "dropped" ? "dropped" : undefined} />
          </div>
        ))
      )}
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
}: {
  block: ChangeBlock;
  items: ChangeItem[];
  previous: Edition;
  current: Edition;
}) {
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
        <p className="caveat">Nothing entered yet.</p>
      ) : (
        items.map((item) => <ChangeItemView key={item.id} item={item} previous={previous} current={current} />)
      )}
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
          <h4>Tracker&rsquo;s reading</h4>
          {reading ? (
            <>
              <p className="reading">{reading.text}</p>
              <div className="approved">
                <span className="badge">
                  <CheckIcon />
                  Approved by {reading.approvedBy}
                </span>
                <span className="num">{reading.approvedOn}</span>
              </div>
            </>
          ) : (
            <>
              <p className="pending-note">
                {pending
                  ? "A reading is drafted and waiting for approval. It is not shown until it is approved. The report\u2019s own words stay visible."
                  : "No reading is published for this item yet. The report\u2019s own words stay visible."}
              </p>
              <div className="approved">
                <span className="badge wait">{pending ? "Awaiting approval" : "No reading yet"}</span>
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
          Each item has two parts. The left side is the report&rsquo;s own words. The right side is the tracker&rsquo;s reading, which
          only appears after a named reviewer approves it.
        </p>
      </div>
      {items.length === 0 ? <p className="caveat">Nothing entered yet.</p> : items.map((i) => <ImpactItem key={i.id} item={i} current={current} />)}
    </section>
  );
}
