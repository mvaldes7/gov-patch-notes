import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { IndependenceStrip, NoticeStrip, SiteFooter, SiteHeader } from "@/components/SiteChrome";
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
  themeColor: "#eae8de",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Preload the UI font only (self-hosted, SIL OFL). The serif faces load when headings need them.
  preload("/fonts/PublicSans-var.woff", { as: "font", type: "font/woff", crossOrigin: "anonymous" });
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <div role="region" aria-label="Site notices">
          <NoticeStrip />
          <IndependenceStrip />
        </div>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
