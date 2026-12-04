import type { ChangeBlock } from "@/content/types";

const SYMBOLS: Record<ChangeBlock, string> = { changed: "~", added: "+", dropped: "\u2212" };
const LABELS: Record<ChangeBlock, string> = { changed: "Changed", added: "Added", dropped: "Dropped" };

export function blockLabel(block: ChangeBlock): string {
  return LABELS[block];
}

/** Colored tag for a change block. The symbol is decorative; the word carries the meaning, so color is never the only cue. */
export function BlockTag({ block, children }: { block: ChangeBlock; children?: React.ReactNode }) {
  return (
    <span className={`tag ${block}`}>
      <span className="sym" aria-hidden="true">
        {SYMBOLS[block]}
      </span>
      {children ?? LABELS[block]}
    </span>
  );
}

export function ExampleTag({ children = "Example" }: { children?: React.ReactNode }) {
  return <span className="tag example">{children}</span>;
}

export function Tag({ tone = "neutral", children, num }: { tone?: "neutral" | "teal"; children: React.ReactNode; num?: boolean }) {
  return <span className={`tag ${tone}${num ? " num" : ""}`}>{children}</span>;
}

export function ExternalArrow() {
  return <span aria-hidden="true">&#8599;</span>;
}
