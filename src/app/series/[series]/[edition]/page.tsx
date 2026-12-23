import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChangeSection, CoverageSection, ImpactsSection } from "@/components/ChangeBlocks";
import { ExecutiveSummary } from "@/components/ExecutiveSummary";
import { OnThisPage, type TocEntry } from "@/components/OnThisPage";
import { ExampleTag, ExternalArrow, Tag, BlockTag } from "@/components/Tags";
import type { Edition } from "@/content/types";
import {
  assertValidCorpus,
  corpus,
  editionPaths,
  getChangePage,
  getEdition,
  getEditionById,
  getSeries,
  itemsOf,
} from "@/lib/content";
import { primarySource } from "@/components/QuoteBlock";
import { contactLinkFor } from "@/lib/contact";

export const dynamicParams = false;

export function generateStaticParams() {
  // A build cannot ship content that breaks a rule (for example more than three Top changes blocks).
  assertValidCorpus();
  return editionPaths();
}

type Props = { params: Promise<{ series: string; edition: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series, edition } = await params;
  const s = getSeries(series);
  const e = getEdition(series, edition);
  if (!s || !e) return { title: "Edition" };
  const prev = e.previousEditionId ? getEditionById(e.previousEditionId) : undefined;
  return { title: prev ? `${s.shortTitle}, ${prev.label} to ${e.label}: what changed` : `${s.shortTitle}, ${e.label}` };
}

function EditionCard({ edition, kind, isNew }: { edition: Edition; kind: string; isNew?: boolean }) {
  const src = primarySource(edition);
  return (
    <div className={`card ed-card${isNew ? " new" : ""}`}>
      <span className="k">{kind}</span>
      <div className="y num">{edition.label}</div>
      <p>
        {edition.publishedLabel ?? "Publication date not confirmed"}
        {edition.pageCount !== null ? (
          <>
            {" "}
            &middot; <span className="num">{edition.pageCount}</span> pages
          </>
        ) : null}
      </p>
      {src ? (
        <a href={src.url} target="_blank" rel="noopener noreferrer">
          {src.format === "pdf" ? "Open the PDF" : "Open the page"} <ExternalArrow />
          <span className="sr-only"> (opens the {src.kind === "official" ? "official" : "mirror"} source in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}

export default async function EditionPage({ params }: Props) {
  const { series, edition } = await params;
  const s = getSeries(series);
  const e = getEdition(series, edition);
  if (!s || !e) notFound();
  const prev = e.previousEditionId ? getEditionById(e.previousEditionId) : undefined;
  const page = getChangePage(e.id);
  const seriesIndex = corpus.series.findIndex((x) => x.id === s.id);
  const neighbor = corpus.series[(seriesIndex + 1) % corpus.series.length];
  const neighborEditions = corpus.editions.filter((x) => x.seriesId === neighbor.id);
  const neighborLatest = neighborEditions[neighborEditions.length - 1];

  // Baseline edition: nothing to compare with.
  if (!prev || !page) {
    return (
      <main id="main">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: s.shortTitle, href: `/series/${s.id}/` },
              { label: `${e.label} edition` },
            ]}
          />
          <div className="page-head">
            <p className="eyebrow">Baseline edition &middot; {corpus.launchTheme.title}</p>
            <h1>
              {s.shortTitle}: {e.label}
            </h1>
            <p className="lede">
              This is the first edition tracked in this series, so there is no earlier edition to compare it with. The next edition
              will be compared with this one.
            </p>
            <div className="cp-meta" style={{ gridTemplateColumns: "minmax(0, 28rem)" }}>
              <EditionCard edition={e} kind="Baseline edition" isNew />
            </div>
            {e.todos.map((t) => (
              <p className="example-note" key={t}>
                <ExampleTag>To be confirmed</ExampleTag>&ensp;<span className="todo">{t}</span>
              </p>
            ))}
          </div>
          <section className="section" aria-labelledby="next-h">
            <div className="section-head">
              <h2 id="next-h">Compare with the next edition</h2>
            </div>
            <p className="issue-link">
              <Link href={contactLinkFor(`/series/${s.id}/${e.label}/`)}>Spot an issue or suggest a report?</Link>
            </p>
            <p>
              <Link className="btn ghost" href={`/series/${s.id}/`}>
                Back to {s.shortTitle}
              </Link>
            </p>
          </section>
        </div>
      </main>
    );
  }

  const changed = itemsOf(page, "changed");
  const added = itemsOf(page, "added");
  const dropped = itemsOf(page, "dropped");
  const toc: TocEntry[] = [
    { id: "top-changes", label: "Top changes" },
    { id: "changed", label: "Changed" },
    { id: "added", label: "Added" },
    { id: "dropped", label: "Dropped" },
    { id: "impacts", label: "Impacts and risks" },
    ...(page.coverage && page.coverage.length > 0 ? [{ id: "coverage", label: "Topic coverage" }] : []),
    { id: "sources", label: "Sources" },
  ];
  const example = page.reviewStatus === "placeholder";
  const sourcesEditions = [e, prev];

  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: s.shortTitle, href: `/series/${s.id}/` },
            { label: `${prev.label} to ${e.label}` },
          ]}
        />
        <div className="page-head" style={{ borderBottom: 0, paddingBottom: 0 }}>
          <p className="eyebrow">Change page &middot; {corpus.launchTheme.title}</p>
          <h1>
            {s.shortTitle}: {prev.label} &rarr; {e.label}
          </h1>
          <p className="lede">
            What changed, what was added and what was dropped between the {prev.label} and {e.label} editions of the{" "}
            {s.shortTitle} ({s.publisherShort}).
          </p>

          <ExecutiveSummary page={page} />

          <div className="cp-meta">
            <EditionCard edition={prev} kind="Older edition" />
            <div className="cp-arrow" aria-hidden="true">
              &rarr;
            </div>
            <EditionCard edition={e} kind="Newer edition" isNew />
          </div>
          {s.readerNote ? <p className="gap-note series-note">{s.readerNote}</p> : null}
          <nav className="glance" aria-label="Summary of this change page">
            <a href="#changed">
              <strong>{changed.length}</strong>
              <span>
                <BlockTag block="changed" />
              </span>
            </a>
            <a href="#added">
              <strong>{added.length}</strong>
              <span>
                <BlockTag block="added" />
              </span>
            </a>
            <a href="#dropped">
              <strong>{dropped.length}</strong>
              <span>
                <BlockTag block="dropped" />
              </span>
            </a>
            <a href="#impacts">
              <strong>{page.stated.length}</strong>
              <span>
                <Tag tone="teal">Impacts &amp; risks</Tag>
              </span>
            </a>
          </nav>
          {example ? (
            <p className="example-note">
              <ExampleTag />
              &ensp;Item counts, summaries and quotes on this page are example text. No report has been reviewed yet. Last reviewed:
              [Example date].
            </p>
          ) : null}
        </div>

        <div className="cp-layout">
          <OnThisPage entries={toc} />
          <div>
            <ChangeSection block="changed" items={changed} previous={prev} current={e} reviewStatus={page.reviewStatus} />
            <ChangeSection block="added" items={added} previous={prev} current={e} reviewStatus={page.reviewStatus} />
            <ChangeSection block="dropped" items={dropped} previous={prev} current={e} reviewStatus={page.reviewStatus} />
            <ImpactsSection items={page.stated} current={e} />
            <CoverageSection page={page} previous={prev} current={e} />

            <section className="block" id="sources" aria-labelledby="sources-h">
              <div className="block-head">
                <h2 id="sources-h">Sources and checks</h2>
              </div>
              <div className="card source-box" style={{ marginTop: 20 }}>
                <div>
                  <h3>Official documents</h3>
                  <ul>
                    {sourcesEditions.flatMap((ed) =>
                      ed.sources.map((src) => (
                        <li key={src.url}>
                          <a href={src.url} target="_blank" rel="noopener noreferrer">
                            {ed.label}: {src.label} <ExternalArrow />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      )),
                    )}
                  </ul>
                </div>
                <div>
                  <h3>How this page was checked</h3>
                  <ul>
                    <li style={{ display: "flex", alignItems: "center", minHeight: 44 }}>
                      <span>
                        Links checked <span className="num">{e.sources[0]?.verifiedOn ?? "not yet"}</span>
                      </span>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 44, flexWrap: "wrap" }}>
                      <span>Every quote checked against its source section:</span>
                      {example ? (
                        <ExampleTag>Example, not yet done</ExampleTag>
                      ) : page.reviewStatus === "reviewed" ? (
                        <Tag tone="teal">Done</Tag>
                      ) : (
                        <Tag>Not yet done: this page is a draft</Tag>
                      )}
                    </li>
                  </ul>
                </div>
              </div>
              <p className="issue-link">
                <Link href={contactLinkFor(`/series/${s.id}/${e.label}/`)}>Spot an issue or suggest a report?</Link>
              </p>
              <div className="pn">
                <Link href={`/series/${s.id}/`}>
                  <small>Back to series</small>
                  <span>&larr; {s.shortTitle}</span>
                </Link>
                <Link href={`/series/${neighbor.id}/${neighborLatest.label}/`}>
                  <small>Same theme</small>
                  <span>
                    {neighbor.shortTitle}, {neighborLatest.label} &rarr;
                  </span>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
