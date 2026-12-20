import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = { title: "Method and limits" };

export default function MethodologyPage() {
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Method and limits" }]} />
        <div className="page-head">
          <p className="eyebrow">Method</p>
          <h1>Method and limits</h1>
          <p className="lede">How Gov Patch Notes is meant to work. The tracker is at an early stage, so this page describes the plan.</p>
        </div>
        <div className="prose">
          <h2>What a change page is</h2>
          <p>
            Each series has editions. Each edition after the first gets a change page that compares it with the previous edition:
            what changed, what was added, and what was dropped. A short executive summary at the top shows up to three top changes
            and links to the detail.
          </p>

          <h2>Two parts for impacts and risks</h2>
          <ul>
            <li>
              <strong>What the report says.</strong> What the report itself says about impacts and risks, quoted with a page number.
            </li>
            <li>
              <strong>Our Take.</strong> The tracker&rsquo;s own interpretation, labeled as such. Our Take is shown
              only after a named reviewer has approved it. Until then the page shows only that Our Take is awaiting approval.
            </li>
          </ul>

          <h2>Quotes, numbers and dropped text</h2>
          <p>
            Nothing is published without a quote and a page number. A topic that is missing from a newer edition is reported as
            &ldquo;not found by text match&rdquo; and asked about, not explained. Absence from the public text is not evidence about
            classified work.
          </p>

          <h2>Sources</h2>
          <p>
            Reports are linked from the official source. They are not hosted here. A link appears only after it has been fetched and
            confirmed to load.
          </p>

          <h2>Independence</h2>
          <p>
            Gov Patch Notes is an independent project. It is not affiliated with or endorsed by any government agency, and it uses no
            agency seals or logos.
          </p>

          <h2>Corrections</h2>
          <p>
            A public corrections log is planned. Each change page shows its review status: a page marked reviewed, such as the
            ODNI Annual Threat Assessment 2025 to 2026 comparison, has been checked by a person, while draft pages are
            published for review and should not be treated as reviewed.
          </p>
        </div>
      </div>
    </main>
  );
}
