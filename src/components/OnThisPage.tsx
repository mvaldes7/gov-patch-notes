"use client";

import { useEffect, useRef, useState } from "react";

export interface TocEntry {
  id: string;
  label: string;
}

/**
 * Sticky "On this page" nav on wide screens and a collapsible dropdown on narrow ones.
 * The current section follows the scroll position (IntersectionObserver); there is no animation.
 */
export function OnThisPage({ entries }: { entries: TocEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id ?? "");
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const els = entries.map((e) => document.getElementById(e.id)).filter((el): el is HTMLElement => el !== null);
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (records) => {
        for (const r of records) {
          if (r.isIntersecting) visible.set(r.target.id, r.boundingClientRect.top);
          else visible.delete(r.target.id);
        }
        if (visible.size > 0) {
          const [first] = [...visible.entries()].sort((a, b) => a[1] - b[1]);
          setActive(first[0]);
        }
      },
      { rootMargin: "0px 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [entries]);

  return (
    <>
      <nav className="toc" aria-label="On this page">
        <h2>On this page</h2>
        <ol>
          {entries.map((e) => (
            <li key={e.id}>
              <a href={`#${e.id}`} aria-current={active === e.id ? "true" : undefined} onClick={() => setActive(e.id)}>
                {e.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <details className="toc-mobile" ref={details}>
        <summary>On this page</summary>
        <ol>
          {entries.map((e) => (
            <li key={e.id}>
              <a href={`#${e.id}`} onClick={() => details.current?.removeAttribute("open")}>
                {e.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
