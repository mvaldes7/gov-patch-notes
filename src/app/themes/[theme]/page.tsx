import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ExampleTag } from "@/components/Tags";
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
    <main id="main">
      <div className="wrap">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Themes", href: "/themes/" },
            { label: t.label },
          ]}
        />
        <div className="page-head">
          <p className="eyebrow">Topic &middot; {corpus.launchTheme.title}</p>
          <h1>{t.label}</h1>
          <p className="lede">{t.description}</p>
          <p className="example-note">
            <ExampleTag>Placeholder</ExampleTag>&ensp;The cross-series view for this topic (what each agency says, side by side) is planned for a later
            version. For now this lists the series tagged with the topic.
          </p>
        </div>
        <section className="section" aria-labelledby="tagged-h">
          <div className="section-head">
            <h2 id="tagged-h">Series tagged with this topic</h2>
          </div>
          {list.length === 0 ? (
            <p>No series are tagged with this topic yet.</p>
          ) : (
            <ul className="rows">
              {list.map((s) => (
                <li className="row" key={s.id}>
                  <span className="date">{s.cadence === "annual" ? "Annual" : "Irregular"}</span>
                  <div>
                    <h3>
                      <Link href={`/series/${s.id}/`}>{s.shortTitle}</Link>
                    </h3>
                    <p>{s.publisher}</p>
                  </div>
                  <span />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
