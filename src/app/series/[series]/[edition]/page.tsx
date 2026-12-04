import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SourceLinks } from "@/components/SourceLinks";
import { TopicChips } from "@/components/TopicChips";
import type { ChangeBlock, ChangeItem, StatedItem } from "@/content/types";
import {
  editionPaths,
  getChangePage,
  getEdition,
  getEditionById,
  getSeries,
  hasPendingReading,
  publishableReading,
} from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return editionPaths();
}

type Props = { params: Promise<{ series: string; edition: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series, edition } = await params;
  const s = getSeries(series);
  const e = getEdition(series, edition);
  return { title: s && e ? `${s.title}, ${e.label}` : "Edition" };
}

const BLOCK_LABELS: Record<ChangeBlock, string> = {
  changed: "Changed",
  added: "Added",
  dropped: "Dropped",
};

function ItemList({ items, empty }: { items: (ChangeItem | StatedItem)[]; empty: string }) {
  if (items.length === 0) return <p className="meta">{empty}</p>;
  return (
    <ul className="plain-list">
      {items.map((item, i) => (
        <li key={i}>
          {item.placeholder ? <span className="tag tag-placeholder">Placeholder</span> : null}
          {item.summary}
          {item.quote && item.page !== null ? (
            <blockquote>
              &ldquo;{item.quote}&rdquo; (page {item.page})
            </blockquote>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default async function EditionPage({ params }: Props) {
  const { series, edition } = await params;
  const s = getSeries(series);
  const e = getEdition(series, edition);
  if (!s || !e) notFound();
  const prev = e.previousEditionId ? getEditionById(e.previousEditionId) : undefined;
  const page = getChangePage(e.id);
  const reading = publishableReading(page?.reading);
  const pending = hasPendingReading(page?.reading);

  return (
    <main id="main" className="page">
      <Breadcrumbs
        items={[
          { label: "Series", href: "/" },
          { label: s.title, href: `/series/${s.id}/` },
          { label: e.label },
        ]}
      />
      <h1>
        {s.title}, {e.label}
      </h1>
      <p className="meta">
        {s.publisher} · {e.publishedLabel ?? "Publication date not confirmed"}
        {e.pageCount !== null ? ` · ${e.pageCount} pages` : ""}
      </p>
      {s.classificationNote ? (
        <p className="meta">
          <span className="tag">{s.classificationNote}</span>
        </p>
      ) : null}
      <SourceLinks edition={e} />

      {!prev || !page ? (
        <>
          <h2>Baseline edition</h2>
          <p className="lede">
            This is the first edition tracked in this series, so there is no earlier edition to compare it with. The next edition
            will be compared with this one.
          </p>
        </>
      ) : (
        <>
          <h2>
            Changes from {prev.label} to {e.label}
          </h2>
          <p className="meta">
            Compared with the{" "}
            <Link href={`/series/${s.id}/${prev.label}/`}>{prev.label} edition</Link>.
            {page.reviewStatus === "placeholder" ? " Review status: placeholder, not reviewed." : ` Review status: ${page.reviewStatus}.`}
          </p>
          {page.reviewStatus === "placeholder" ? (
            <div className="note">
              <p>
                Placeholder content. No change has been written for this pair yet, and nothing here is a finding from either report.
              </p>
            </div>
          ) : null}
          <div className="blocks two">
            {(["changed", "added", "dropped"] as const).map((block) => (
              <section key={block} className="card" aria-labelledby={`block-${block}`}>
                <h3 id={`block-${block}`}>{BLOCK_LABELS[block]}</h3>
                <ItemList items={page.changes.filter((c) => c.block === block)} empty="Nothing entered yet." />
              </section>
            ))}
          </div>

          <h2>Impacts and risks</h2>
          <div className="blocks two">
            <section className="card" aria-labelledby="stated">
              <h3 id="stated">Stated by the source</h3>
              <p className="meta">What the report itself says, quoted with a page number.</p>
              <ItemList items={page.stated} empty="Nothing entered yet." />
            </section>
            <section className="card" aria-labelledby="reading">
              <h3 id="reading">Tracker&rsquo;s reading</h3>
              <p className="meta">The tracker&rsquo;s own interpretation. It is not the agency&rsquo;s view.</p>
              {reading ? (
                <div className="reading">
                  <p>{reading.text}</p>
                  <p className="meta">
                    Approved by {reading.approvedBy} on {reading.approvedOn}.
                  </p>
                </div>
              ) : pending ? (
                <p className="meta">A reading is drafted and waiting for approval. It is not shown until it is approved.</p>
              ) : (
                <p className="meta">No reading yet.</p>
              )}
            </section>
          </div>

          <h2>Topics</h2>
          <TopicChips topics={page.themes} />
        </>
      )}
    </main>
  );
}
