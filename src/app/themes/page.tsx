import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ExampleTag, Tag } from "@/components/Tags";
import { corpus } from "@/lib/content";

export const metadata: Metadata = { title: "Themes" };

export default function ThemesPage() {
  const covered = corpus.themes.filter((t) => corpus.series.some((s) => s.topics.includes(t.id)));
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Themes" }]} />
        <div className="page-head">
          <p className="eyebrow">Themes</p>
          <h1>{corpus.launchTheme.title}</h1>
          <p className="lede">
            The launch theme. Topics use plain names, not a framework&rsquo;s categories, so you can find a subject without knowing
            the jargon.
          </p>
        </div>

        <section className="section" aria-labelledby="topics-h">
          <div className="section-head">
            <h2 id="topics-h">Topics</h2>
            <ExampleTag>Example list</ExampleTag>
          </div>
          <ul className="topic-grid">
            {covered.map((t) => (
              <li key={t.id}>
                <Link href={`/themes/${t.id}/`}>
                  <span>{t.label}</span>
                  <small>{t.short}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="series-h">
          <div className="section-head">
            <h2 id="series-h">Series in this theme</h2>
            <p>They cover the same ground from different angles. Read them as neighbors, not as the same measurement.</p>
          </div>
          <table className="cmp">
            <thead>
              <tr>
                <th scope="col">Series</th>
                <th scope="col">Publisher</th>
                <th scope="col">What it is</th>
                <th scope="col">Cadence</th>
              </tr>
            </thead>
            <tbody>
              {corpus.series.map((s) => (
                <tr key={s.id}>
                  <th scope="row">
                    <Link href={`/series/${s.id}/`}>{s.shortTitle}</Link>
                  </th>
                  <td data-label="Publisher">{s.publisherShort}</td>
                  <td data-label="What it is">{s.kind}</td>
                  <td data-label="Cadence">{s.cadence === "annual" ? "Annual" : "Irregular"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="section" aria-labelledby="later-h">
          <div className="section-head">
            <h2 id="later-h">Not yet covered</h2>
            <p>Held for later releases.</p>
          </div>
          <ul className="later">
            {corpus.launchTheme.later.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="caveat">
            <Tag>Later</Tag> These are planned, not started.
          </p>
        </section>
      </div>
    </main>
  );
}
