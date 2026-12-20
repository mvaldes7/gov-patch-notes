import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Tag } from "@/components/Tags";
import { corpus, editionsOf, getChangePage } from "@/lib/content";

export const metadata: Metadata = { title: "Series" };

function reviewLabel(editionId: string) {
  const page = getChangePage(editionId);
  if (!page) return "Baseline";
  if (page.reviewStatus === "draft") return "Draft";
  if (page.reviewStatus === "reviewed") return "Reviewed";
  return "Example";
}

/** Index of every tracked series, so /series/ is a real page instead of a 404 (roadmap M3-11). */
export default function SeriesIndexPage() {
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Series" }]} />
        <div className="page-head">
          <p className="eyebrow">Series &middot; {corpus.launchTheme.title}</p>
          <h1>Tracked series</h1>
          <p className="lede">Each series lists its editions and links to every change page.</p>
        </div>
        <div className="grid-2">
          {corpus.series.map((s) => {
            const eds = editionsOf(s.id);
            const label = reviewLabel(eds.at(-1)?.id ?? "");
            return (
              <Link className="card series-card" href={`/series/${s.id}/`} key={s.id}>
                <h2>{s.title}</h2>
                <p className="pub">{s.publisher}</p>
                <p className="desc">{s.purpose}</p>
                <div className="series-meta">
                  <Tag>{s.cadence === "annual" ? "Annual" : "Irregular"}</Tag>
                  <Tag num>{eds.length} editions</Tag>
                  <Tag tone={label === "Example" ? "neutral" : "teal"}>{label}</Tag>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
