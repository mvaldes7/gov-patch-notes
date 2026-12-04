import type { Edition } from "@/content/types";

export function SourceLinks({ edition }: { edition: Edition }) {
  return (
    <>
      {edition.sources.length > 0 ? (
        <ul className="edition-links" aria-label={`Source links for ${edition.label}`}>
          {edition.sources.map((s) => (
            <li key={s.url}>
              <a className={`btn-link${s.kind === "official" ? "" : " secondary"}`} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {edition.todos.map((t) => (
        <div className="note" key={t}>
          <p className="todo">{t}</p>
        </div>
      ))}
    </>
  );
}
