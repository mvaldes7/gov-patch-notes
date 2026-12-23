import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ExampleTag, ExternalArrow, Tag } from "@/components/Tags";
import { corpus, editionsOf, getSeries, getTheme } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return corpus.series.map((s) => ({ series: s.id }));
}

type Props = { params: Promise<{ series: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series } = await params;
  const s = getSeries(series);
  return { title: s ? s.title : "Series" };
}

export default async function SeriesPage({ params }: Props) {
  const { series } = await params;
  const s = getSeries(series);
  if (!s) notFound();
  const newestFirst = [...editionsOf(s.id)].reverse();
  const oldest = newestFirst[newestFirst.length - 1];
  const oldestYear = Number.parseInt(oldest.label, 10);
  const showGhost = s.cadence === "annual" && Number.isFinite(oldestYear);
  const others = corpus.series.filter((x) => x.id !== s.id);

  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Series", href: "/#series" }, { label: s.shortTitle }]} />
        <div className="page-head">
          <p className="eyebrow">Series &middot; {corpus.launchTheme.title}</p>
          <h1>{s.title}</h1>
          <p className="lede">
            {s.purpose}
            {s.classificationNote ? " This is the unclassified public version of a classified assessment." : ""}
          </p>
        </div>
        <div className="page-grid">
          <div>
            <div className="section-head" style={{ marginBottom: 16 }}>
              <h2>Editions</h2>
              <Tag num>{newestFirst.length} tracked</Tag>
            </div>
            <p className="gap-note">
              Gaps are shown, not hidden. Earlier editions are not tracked yet.{" "}
              {s.id === "fbi-ic3" || s.id === "odni-ata" ? null : <ExampleTag>Example text</ExampleTag>}
            </p>
            {s.readerNote ? <p className="gap-note series-note">{s.readerNote}</p> : null}
            <ol className="timeline">
              {newestFirst.map((e, i) => {
                const prev = e.previousEditionId ? corpus.editions.find((x) => x.id === e.previousEditionId) : undefined;
                const hasChangePage = corpus.changePages.some((p) => p.editionId === e.id);
                return (
                  <li className={`tl-item${prev ? "" : " base"}`} key={e.id}>
                    <div className="card">
                      <div className="tl-head">
                        <span className="tl-year num">{e.label}</span>
                        {i === 0 ? <Tag tone="teal">Latest</Tag> : null}
                        {!prev ? <Tag>Baseline</Tag> : null}
                      </div>
                      <p className="tl-sub">
                        {e.publishedLabel ? `Published ${e.publishedLabel}` : "Publication date not confirmed"}
                        {e.pageCount !== null ? (
                          <>
                            {" "}
                            &middot; <span className="num">{e.pageCount}</span> pages
                          </>
                        ) : null}{" "}
                        &middot; {e.sources[0]?.format === "html" ? "Web page" : "PDF"}
                      </p>
                      <ul className="tl-links">
                        {e.sources.map((src) => (
                          <li key={src.url}>
                            <a href={src.url} target="_blank" rel="noopener noreferrer">
                              {src.label} <ExternalArrow />
                              <span className="sr-only"> (opens the {src.kind === "official" ? "official" : "mirror"} source in a new tab)</span>
                            </a>
                          </li>
                        ))}
                        {e.todos.map((t) => (
                          <li key={t}>
                            <ExampleTag>{t.replace(/^TODO:\s*/, "To be confirmed: ")}</ExampleTag>
                          </li>
                        ))}
                      </ul>
                      {prev && hasChangePage ? (
                        <div className="tl-compare">
                          <p>
                            <strong>Compared with {prev.label}.</strong> What changed, what was added and what was dropped, with
                            page-cited quotes.
                          </p>
                          <Link className="btn" href={`/series/${s.id}/${e.label}/`}>
                            Read what changed{" "}
                            <span className="arrow" aria-hidden="true">
                              &rarr;
                            </span>
                          </Link>
                        </div>
                      ) : (
                        <p style={{ margin: "14px 0 0", fontSize: ".9375rem", color: "var(--ink-2)" }}>
                          First edition in this tracker, so there is no change page. It is the starting point for the next edition.{" "}
                          <Link href={`/series/${s.id}/${e.label}/`}>Open this edition</Link>
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
              {showGhost ? (
                <li className="tl-item ghost">
                  <div className="card">
                    <div className="tl-head">
                      <span className="tl-year num">{oldestYear - 1}</span>
                      <Tag>Not yet tracked</Tag>
                    </div>
                    <p className="tl-sub" style={{ margin: 0 }}>
                      Earlier editions can be added back one at a time.
                    </p>
                  </div>
                </li>
              ) : null}
            </ol>
          </div>
          <aside>
            <div className="card side-box">
              <h3>About this series</h3>
              <dl className="facts">
                <dt>Publisher</dt>
                <dd>{s.publisher}</dd>
                <dt>Cadence</dt>
                <dd>{s.cadenceNote}</dd>
                <dt>Kind</dt>
                <dd>{s.kind}</dd>
                <dt>Format</dt>
                <dd>{s.formatNote}</dd>
              </dl>
            </div>
            <div className="card side-box">
              <h3>Topics in this series</h3>
              <ul className="chips">
                {s.topics.map((id) => (
                  <li key={id}>{getTheme(id)?.label}</li>
                ))}
              </ul>
              {s.topicsArePlaceholder ? (
                <p className="caveat">
                  <ExampleTag>Example tags</ExampleTag> These tags are the tracker&rsquo;s own and not yet checked against the reports.
                </p>
              ) : null}
            </div>
            <div className="card side-box">
              <h3>Same theme</h3>
              <ul>
                {others.map((o) => (
                  <li key={o.id}>
                    <Link href={`/series/${o.id}/`}>{o.shortTitle}</Link>
                    <small>{o.publisherShort}</small>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
