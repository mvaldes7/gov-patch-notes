import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SourceLinks } from "@/components/SourceLinks";
import { TopicChips } from "@/components/TopicChips";
import { corpus, editionsOf, getSeries } from "@/lib/content";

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
  const eds = editionsOf(s.id);

  return (
    <main id="main" className="page">
      <Breadcrumbs items={[{ label: "Series", href: "/" }, { label: s.title }]} />
      <h1>{s.title}</h1>
      <p className="meta">
        {s.publisher} · {s.cadence === "annual" ? "Annual" : "Irregular"}
      </p>
      {s.classificationNote ? (
        <p className="meta">
          <span className="tag">{s.classificationNote}</span>
        </p>
      ) : null}
      <p className="lede">{s.purpose}</p>
      <TopicChips topics={s.topics} />
      {s.topicsArePlaceholder ? (
        <div className="note">
          <p>Placeholder: these topic tags are the tracker&rsquo;s own and have not been confirmed against the reports.</p>
        </div>
      ) : null}

      <h2>Editions</h2>
      <ol className="stack">
        {eds.map((e) => (
          <li key={e.id} className="card">
            <h3>
              <Link href={`/series/${s.id}/${e.label}/`}>{e.label} edition</Link>
            </h3>
            <p className="meta">
              {e.publishedLabel ?? "Publication date not confirmed"}
              {e.pageCount !== null ? ` · ${e.pageCount} pages` : ""}
              {e.previousEditionId === null ? " · Baseline edition" : ""}
            </p>
            <SourceLinks edition={e} />
          </li>
        ))}
      </ol>
    </main>
  );
}
