import Link from "next/link";
import { TopicChips } from "@/components/TopicChips";
import { corpus, editionsOf } from "@/lib/content";

export default function HomePage() {
  return (
    <main id="main" className="page">
      <h1>What changed in recurring federal tech reports</h1>
      <p className="lede">
        Each report series links to its year-over-year editions. Each new edition gets a plain summary of what changed, what was
        added, and the impacts and risks.
      </p>
      <div className="note">
        <p>
          Placeholder content. The series, links and page counts below are real. The change summaries are empty until someone
          has read the reports and entered quoted findings.
        </p>
      </div>

      <h2>Cyber threat picture</h2>
      <p className="meta">Four series, each tracked as a pair of editions.</p>
      <ul className="stack">
        {corpus.series.map((s) => {
          const eds = editionsOf(s.id);
          return (
            <li key={s.id} className="card">
              <h3>
                <Link href={`/series/${s.id}/`}>{s.title}</Link>
              </h3>
              <p className="meta">
                {s.publisher} · {s.cadence === "annual" ? "Annual" : "Irregular"}
              </p>
              {s.classificationNote ? (
                <p className="meta">
                  <span className="tag">{s.classificationNote}</span>
                </p>
              ) : null}
              <p>{s.purpose}</p>
              <ul className="edition-links" aria-label={`Editions of ${s.title}`}>
                {eds.map((e) => (
                  <li key={e.id}>
                    <Link className="btn-link secondary" href={`/series/${s.id}/${e.label}/`}>
                      {e.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <TopicChips topics={s.topics} />
            </li>
          );
        })}
      </ul>
    </main>
  );
}
