import type { ChangePage } from "@/content/types";
import { visibleTopChanges } from "@/lib/content";
import { SummaryLines } from "./ChangeBlocks";
import { BlockTag, ExampleTag } from "./Tags";

/**
 * Executive summary at the top of a change page: an optional one-line summary and up to three "Top changes" blocks.
 * Everything comes from `ChangePage.summary` and `ChangePage.topChanges`; the validator caps the blocks at three.
 */
export function ExecutiveSummary({ page }: { page: ChangePage }) {
  const blocks = visibleTopChanges(page);
  if (blocks.length === 0 && !page.summary) return null;
  const example = page.reviewStatus === "placeholder";
  return (
    <section className="exec" aria-labelledby="top-changes-h" id="top-changes">
      <div className="exec-head">
        <h2 id="top-changes-h">Top changes</h2>
        {example ? <ExampleTag>Example text</ExampleTag> : null}
      </div>
      {page.summary ? <p className="exec-summary">{page.summary}</p> : null}
      {blocks.length > 0 ? (
        <ul className="top-changes" aria-label="Top changes">
          {blocks.map((t) => (
            <li key={t.anchor} className={`card top-change ${t.kind}`}>
              <div>
                <BlockTag block={t.kind} />
              </div>
              <h3>{t.title}</h3>
              <p><SummaryLines text={t.text} /></p>
              <a className="go" href={`#${t.anchor}`}>
                See the detail <span aria-hidden="true">&darr;</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
