import Link from "next/link";
import { NavLinks } from "./NavLinks";

/** Site-wide notice. Shown while every summary, quote and page number on the site is example text. */
export function NoticeStrip() {
  return (
    <div className="notice-strip">
      <div className="wrap">
        <strong>Example content</strong>
        <span>Every summary, quote and page number on this site is example text. Nothing here is a finding from a report.</span>
      </div>
    </div>
  );
}

export function IndependenceStrip() {
  return (
    <div className="indep">
      <div className="wrap">
        <span>Independent project. Not affiliated with, or endorsed by, any U.S. government agency.</span>
        <Link href="/methodology/">How this works</Link>
      </div>
    </div>
  );
}

function Brand({ small = true }: { small?: boolean }) {
  return (
    <Link className="brand" href="/" translate="no">
      <span className="brand-mark" aria-hidden="true">
        &Delta;
      </span>
      <span>
        Gov Patch Notes
        {small ? <small>What changed in federal tech reports</small> : null}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <NavLinks />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand small={false} />
            <p>
              A year-over-year tracker for recurring federal technology reports. Each change page says what changed, what was added,
              what was dropped, and quotes the report with a page number that links to the official PDF.
            </p>
          </div>
          <div>
            <h2 className="foot-h">Browse</h2>
            <ul>
              <li>
                <Link href="/">All series</Link>
              </li>
              <li>
                <Link href="/themes/">Themes</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="foot-h">About</h2>
            <ul>
              <li>
                <Link href="/methodology/">Method and limits</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="fine">
          Reports are works of the U.S. government and are linked, not hosted. Summaries and readings are this site&rsquo;s own and
          are not official statements. Differences between editions are shown as questions, not conclusions. The site uses no agency
          seals or logos. <strong>Note:</strong> all sample content is example text.
        </p>
      </div>
    </footer>
  );
}
