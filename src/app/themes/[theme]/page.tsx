import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { corpus, getTheme, seriesForTheme } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return corpus.themes.map((t) => ({ theme: t.id }));
}

type Props = { params: Promise<{ theme: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { theme } = await params;
  const t = getTheme(theme);
  return { title: t ? t.label : "Topic" };
}

export default async function ThemePage({ params }: Props) {
  const { theme } = await params;
  const t = getTheme(theme);
  if (!t) notFound();
  const list = seriesForTheme(t.id);
  return (
    <main id="main" className="page">
      <Breadcrumbs items={[{ label: "Topics", href: "/themes/" }, { label: t.label }]} />
      <h1>{t.label}</h1>
      <p className="lede">{t.description}</p>
      <div className="note">
        <p>
          Placeholder: the cross-series view for this topic (what each agency says, side by side) is planned for a later version.
          For now this lists the series tagged with the topic.
        </p>
      </div>
      <h2>Series tagged with this topic</h2>
      {list.length === 0 ? (
        <p className="meta">No series are tagged with this topic yet.</p>
      ) : (
        <ul className="stack">
          {list.map((s) => (
            <li key={s.id} className="card">
              <h3>
                <Link href={`/series/${s.id}/`}>{s.title}</Link>
              </h3>
              <p className="meta">{s.publisher}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
