import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact: suggest a report or send feedback",
  description:
    "Recommend a recurring federal tech report for Gov Patch Notes to compare, or send feedback, a correction or a broken-link report.",
};

export default function ContactPage() {
  // NEXT_PUBLIC_* values are inlined at build time. No key is committed; an empty value shows the "not configured" notice.
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <div className="page-head">
          <p className="eyebrow">Contact</p>
          <h1>Suggest a report or send feedback</h1>
          <p className="lede">
            Recommend a recurring federal tech report for Gov Patch Notes to track, or tell us about a correction, a broken link or
            anything else on the site.
          </p>
        </div>
        <div className="contact-layout">
          <ContactForm accessKey={accessKey} />
          <aside className="contact-aside" aria-labelledby="contact-aside-h">
            <div className="card side-box">
              <h2 id="contact-aside-h">What happens next</h2>
              <ul>
                <li>Messages go to the site maintainer through a form service. The destination email address is not shown on this site.</li>
                <li>Your name and email are optional. If you leave an email, it is used only to follow up on your message.</li>
                <li>Suggestions are read, but a recommendation does not mean a series will be added.</li>
                <li>Corrections are checked against the source reports before a page changes.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
