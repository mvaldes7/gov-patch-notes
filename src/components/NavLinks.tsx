"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Series", match: (p: string) => p === "/" || p.startsWith("/series") },
  { href: "/themes/", label: "Themes", match: (p: string) => p.startsWith("/themes") },
  { href: "/methodology/", label: "Method", match: (p: string) => p.startsWith("/methodology") },
  { href: "/contact/", label: "Contact", match: (p: string) => p.startsWith("/contact") },
];

export function NavLinks() {
  const pathname = usePathname() ?? "/";
  return (
    <nav aria-label="Primary">
      <ul className="nav">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} aria-current={l.match(pathname) ? "page" : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
