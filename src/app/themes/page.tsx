import type { Metadata } from "next";
import Link from "next/link";
import { corpus, seriesForTheme } from "@/lib/content";

export const metadata: Metadata = { title: "Topics" };

export default function ThemesPage() {
  return (
    <main id="main" className="page">
      <h1>Topics</h1>
      <p className="lede">Plain topic names, not a framework&rsquo;s categories. Each topic lists the series that cover it.</p>
      <ul className="stack">
        {corpus.themes.map((t) => (
          <li key={t.id} className="card">
            <h2 className="card-title">
              <Link href={`/themes/${t.id}/`}>{t.label}</Link>
            </h2>
            <p>{t.description}</p>
            <p className="meta">
              {seriesForTheme(t.id).length} series tagged
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
