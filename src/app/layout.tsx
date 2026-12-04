import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Gov Patch Notes: what changed in recurring federal tech reports",
    template: "%s | Gov Patch Notes",
  },
  description:
    "A tracker of recurring federal tech reports. Each series links its year-over-year editions, with a plain summary of what changed.",
};

export const viewport: Viewport = {
  themeColor: "#f5f6f3",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="site-header-inner">
            <Link className="brand" href="/">
              Gov Patch Notes
            </Link>
            <nav aria-label="Main">
              <ul className="nav">
                <li>
                  <Link href="/">Series</Link>
                </li>
                <li>
                  <Link href="/themes/">Topics</Link>
                </li>
                <li>
                  <Link href="/methodology/">Methodology</Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="site-footer-inner">
            <p>
              Gov Patch Notes is an independent project. It is not affiliated with or endorsed by any government agency, and it
              uses no agency seals or logos.
            </p>
            <p>Reports are linked from the official source, not hosted here.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
