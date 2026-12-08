import Link from "next/link";
import { BlockTag, ExampleTag, Tag } from "@/components/Tags";
import { corpus, editionsOf, getChangePage, getTheme } from "@/lib/content";

function reviewLabel(editionId: string) {
  const page = getChangePage(editionId);
  if (!page) return "Baseline";
  if (page.reviewStatus === "draft") return "Draft";
  if (page.reviewStatus === "reviewed") return "Reviewed";
  return "Example";
}

export default function HomePage() {
  const latest = corpus.series.map((s) => {
    const eds = editionsOf(s.id);
    return { series: s, edition: eds[eds.length - 1], count: eds.length };
  });
  const firstChange = corpus.changePages[0];
  const firstEdition = corpus.editions.find((e) => e.id === firstChange?.editionId);
  const featuredHref = firstEdition ? `/series/${firstEdition.seriesId}/${firstEdition.label}/` : "/themes/";
  const launchTopics = corpus.series.flatMap((s) => s.topics).filter((t, i, a) => a.indexOf(t) === i);

  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Year-over-year, report by report</p>
            <h1>What changed in federal tech reports, edition by edition.</h1>
            <p className="lede">
              Federal agencies publish the same reports every year. We put each edition next to the last one and show what changed,
              what was added and what was dropped, with quotes and page numbers that link to the official PDF.
            </p>
            <div className="btn-row">
              <Link className="btn" href={featuredHref}>
                Read the latest change page{" "}
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <Link className="btn ghost" href="/themes/">
                Browse by theme
              </Link>
            </div>
          </div>
          <aside className="card legend" aria-labelledby="legend-h">
            <div className="legend-head">
              <strong id="legend-h">How to read a change page</strong>
              <ExampleTag />
            </div>
            <ul>
              <li>
                <BlockTag block="changed" />
                <span>Same topic, different wording, structure or scope.</span>
              </li>
              <li>
                <BlockTag block="added" />
                <span>In the new edition, not in the old one.</span>
              </li>
              <li>
                <BlockTag block="dropped" />
                <span>In the old edition, no text match in the new one.</span>
              </li>
              <li>
                <Tag tone="teal">Impacts &amp; risks</Tag>
                <span>What the report says, then the tracker&rsquo;s reading, approved by a named person.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="theme-band">
            <div>
              <p className="eyebrow">Launch theme</p>
              <h2>{corpus.launchTheme.title}</h2>
              <p>{corpus.launchTheme.description}</p>
              <ul className="chips" aria-label="Topics in this theme">
                {launchTopics.map((id) => (
                  <li key={id}>{getTheme(id)?.label}</li>
                ))}
              </ul>
            </div>
            <Link className="btn" href="/themes/">
              Open the theme{" "}
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Latest editions</h2>
          </div>
          <ul className="rows">
            {latest.map(({ series, edition }) => (
              <li className="row" key={series.id}>
                <span className="date">{edition.publishedLabel ?? "Date not confirmed"}</span>
                <div>
                  <h3>
                    <Link href={`/series/${series.id}/${edition.label}/`}>
                      {series.shortTitle}, {edition.label}
                    </Link>
                  </h3>
                  <p>
                    {series.publisherShort}.{" "}
                    {edition.previousEditionId
                      ? `Compared with ${corpus.editions.find((e) => e.id === edition.previousEditionId)?.label}.`
                      : "Baseline edition."}
                    {series.formatNote.startsWith("Web") ? " Web page, cited by heading." : ""}
                  </p>
                </div>
                <Tag tone={reviewLabel(edition.id) === "Example" ? "neutral" : "teal"}>
                  {reviewLabel(edition.id)}
                </Tag>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="series">
        <div className="wrap">
          <div className="section-head">
            <h2>Tracked series</h2>
            <p>Four series in the first release. Each lists its editions and links to every change page.</p>
          </div>
          <div className="grid-2">
            {corpus.series.map((s) => (
              <Link className="card series-card" href={`/series/${s.id}/`} key={s.id}>
                <h3>{s.title}</h3>
                <p className="pub">{s.publisher}</p>
                <p className="desc">{s.purpose}</p>
                <div className="series-meta">
                  <Tag>{s.cadence === "annual" ? "Annual" : "Irregular"}</Tag>
                  <Tag num>{editionsOf(s.id).length} editions</Tag>
                  <Tag tone={reviewLabel(editionsOf(s.id).at(-1)?.id ?? "") === "Example" ? "neutral" : "teal"}>
                    {reviewLabel(editionsOf(s.id).at(-1)?.id ?? "")}
                  </Tag>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Read the sources</h3>
              <p>We link to the official PDF for every edition and check each link. We do not host the reports.</p>
            </li>
            <li>
              <h3>Compare, with quotes</h3>
              <p>Every claim carries an exact quote and a page number that opens the PDF. No quote, no claim.</p>
            </li>
            <li>
              <h3>A person approves the reading</h3>
              <p>
                Impacts and risks have two parts: what the report says, and the tracker&rsquo;s reading. A reading is hidden until a
                named reviewer approves it.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </main>
  );
}
