import Link from "next/link";
import { getTheme } from "@/lib/content";
import type { ThemeId } from "@/content/types";

export function TopicChips({ topics }: { topics: ThemeId[] }) {
  return (
    <ul className="chips" aria-label="Topics">
      {topics.map((id) => {
        const t = getTheme(id);
        if (!t) return null;
        return (
          <li key={id}>
            <Link className="chip" href={`/themes/${id}/`}>
              {t.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
