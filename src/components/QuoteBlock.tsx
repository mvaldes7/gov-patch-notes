import type { Edition, Quote } from "@/content/types";
import { ExampleTag, ExternalArrow } from "./Tags";

export function primarySource(edition: Edition) {
  return edition.sources.find((s) => s.kind === "official") ?? edition.sources[0];
}

/**
 * A quote with its page. A placeholder (null text or page) shows a labeled example slot and no link.
 * A real quote links to the page in the official PDF.
 */
export function QuoteBlock({
  quote,
  edition,
  showSide = true,
  tone,
}: {
  quote: Quote;
  edition: Edition;
  showSide?: boolean;
  tone?: "dropped" | "added";
}) {
  const real = quote.text !== null && (quote.page !== null || !!quote.section);
  // A table extraction or a chart label is not a sentence, so it is labelled as what it is and shown without quotation marks.
  const kindLabel = quote.kind === "table" ? "Table extraction" : quote.kind === "chart" ? "Chart label" : null;
  // A quote can cite the edition's mirror copy, for example when the official PDF page has no text layer.
  const mirror = quote.source === "mirror" ? edition.sources.find((s) => s.kind === "mirror") : undefined;
  const source = mirror ?? primarySource(edition);
  const href = source && real && source.format === "pdf" ? `${source.url}#page=${quote.page}` : source?.url;
  const cls = ["quote", showSide ? (quote.side === "previous" ? "prev" : "next") : "", tone === "dropped" ? "drop-q" : ""]
    .filter(Boolean)
    .join(" ");
  const style = tone === "added" ? { borderLeftColor: "var(--green)" } : undefined;
  return (
    <figure className={cls} style={style}>
      {showSide ? (
        <span className="pair-label" style={tone === "added" ? { color: "var(--green)" } : undefined}>
          {edition.label} edition
        </span>
      ) : null}
      {real && kindLabel ? (
        <blockquote className="extract">{quote.text}</blockquote>
      ) : real ? (
        <blockquote>&ldquo;{quote.text}&rdquo;</blockquote>
      ) : (
        <blockquote className="ph">[Example quote, page X] An exact sentence from the report will go here, with its page number.</blockquote>
      )}
      <figcaption>
        {real && href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {quote.page !== null
              ? `${kindLabel ? `${kindLabel}, page` : "Page"} ${quote.page}, ${edition.label} PDF${mirror ? " (mirror copy)" : ""}`
              : `${quote.section}, ${edition.label} page`}
            {" "}
            <ExternalArrow />
            <span className="sr-only"> (opens the {mirror ? "mirror" : "official"} source in a new tab)</span>
          </a>
        ) : (
          <>
            <span>
              Page&nbsp;X, {edition.label} PDF
            </span>
            <ExampleTag>Quote is a placeholder</ExampleTag>
          </>
        )}
        {real && quote.note ? <span className="quote-note">{quote.note}</span> : null}
      </figcaption>
    </figure>
  );
}
