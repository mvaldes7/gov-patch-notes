import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ContactForm";
import ContactPage, { metadata } from "@/app/contact/page";
import { NavLinks } from "@/components/NavLinks";
import { SiteFooter } from "@/components/SiteChrome";
import {
  EMPTY_FEEDBACK,
  EMPTY_RECOMMEND,
  WEB3FORMS_ENDPOINT,
  buildFeedbackPayload,
  buildRecommendPayload,
  contactLinkFor,
  parseContactQuery,
  sanitizePageParam,
  splitUrls,
  submitToWeb3Forms,
  validateFeedback,
  validateRecommend,
} from "@/lib/contact";

vi.mock("next/navigation", () => ({ usePathname: () => "/contact/" }));

describe("contact query (?mode= and ?page=)", () => {
  it("defaults to recommend a report comparison", () => {
    expect(parseContactQuery("")).toEqual({ mode: "recommend", page: "" });
    expect(parseContactQuery("?mode=recommend")).toEqual({ mode: "recommend", page: "" });
    expect(parseContactQuery("?mode=other")).toEqual({ mode: "recommend", page: "" });
  });

  it("switches to feedback only when ?mode=feedback is passed, and prefills ?page=", () => {
    expect(parseContactQuery("?page=/series/fbi-ic3/2025/")).toEqual({ mode: "recommend", page: "/series/fbi-ic3/2025/" });
    expect(parseContactQuery("?mode=feedback&page=%2Fseries%2Ffbi-ic3%2F2025%2F")).toEqual({
      mode: "feedback",
      page: "/series/fbi-ic3/2025/",
    });
  });

  it("drops unsafe or oversized ?page= values", () => {
    expect(sanitizePageParam("javascript:alert(1)")).toBe("");
    expect(sanitizePageParam("//evil.example/x")).toBe("");
    expect(sanitizePageParam("series/x")).toBe("");
    expect(sanitizePageParam("/" + "a".repeat(600))).toBe("");
    expect(sanitizePageParam("https://gov-patch-notes.pages.dev/series/")).toBe("https://gov-patch-notes.pages.dev/series/");
  });

  it("builds comparison-page links that open the feedback form with the page prefilled", () => {
    const href = contactLinkFor("/series/odni-ata/2026/");
    expect(href).toBe("/contact/?mode=feedback&page=%2Fseries%2Fodni-ata%2F2026%2F");
    expect(parseContactQuery(href.split("?")[1])).toEqual({ mode: "feedback", page: "/series/odni-ata/2026/" });
  });
});

describe("contact validation", () => {
  it("requires agency, series and why for a recommendation", () => {
    const errors = validateRecommend(EMPTY_RECOMMEND);
    expect(Object.keys(errors).sort()).toEqual(["agency", "series", "why"]);
  });

  it("accepts a complete recommendation with optional fields blank", () => {
    expect(
      validateRecommend({ ...EMPTY_RECOMMEND, agency: "GAO", series: "High-Risk List", why: "Updated every two years." }),
    ).toEqual({});
  });

  it("checks edition URLs line by line and the optional email", () => {
    const base = { ...EMPTY_RECOMMEND, agency: "GAO", series: "High-Risk List", why: "Why" };
    expect(splitUrls(" https://a.gov/1.pdf \n\n https://a.gov/2.pdf\n")).toEqual(["https://a.gov/1.pdf", "https://a.gov/2.pdf"]);
    expect(validateRecommend({ ...base, editionUrls: "https://a.gov/1.pdf\nhttps://a.gov/2.pdf" })).toEqual({});
    expect(validateRecommend({ ...base, editionUrls: "not a url" }).editionUrls).toMatch(/https/);
    expect(validateRecommend({ ...base, editionUrls: "ftp://a.gov/x" }).editionUrls).toBeDefined();
    expect(validateRecommend({ ...base, email: "nope" }).email).toBeDefined();
    expect(validateRecommend({ ...base, email: " reader@example.com " })).toEqual({});
  });

  it("requires a category and a message for feedback; the page is optional", () => {
    expect(Object.keys(validateFeedback(EMPTY_FEEDBACK)).sort()).toEqual(["category", "message"]);
    expect(validateFeedback({ ...EMPTY_FEEDBACK, category: "Correction", message: "Typo on p. 3." })).toEqual({});
    expect(validateFeedback({ ...EMPTY_FEEDBACK, category: "Spam", message: "x" }).category).toBeDefined();
    expect(validateFeedback({ ...EMPTY_FEEDBACK, category: "Broken link", message: "x", email: "bad@" }).email).toBeDefined();
  });
});

describe("Web3Forms payload formatting", () => {
  it("formats a recommendation with the intake subject and site sender", () => {
    const payload = buildRecommendPayload(
      {
        agency: "  GAO ",
        series: "High-Risk   List",
        editionUrls: "https://a.gov/1.pdf\nhttps://a.gov/2.pdf",
        why: " Updated every two years. ",
        name: "",
        email: "reader@example.com",
      },
      "test-key",
    );
    expect(payload).toMatchObject({
      access_key: "test-key",
      subject: "[GPN Intake] Recommend a comparison: High-Risk List (GAO)",
      from_name: "Gov Patch Notes Site",
      botcheck: false,
      "Agency or publisher": "GAO",
      "Report series": "High-Risk List",
      "Edition URLs": "https://a.gov/1.pdf\nhttps://a.gov/2.pdf",
      "Why it is worth tracking": "Updated every two years.",
      "Visitor name": "(not given)",
      replyto: "reader@example.com",
    });
  });

  it("formats feedback with the feedback subject and category", () => {
    const payload = buildFeedbackPayload(
      { page: "/series/odni-ata/2026/", category: "Broken link", message: " PDF link fails. ", name: "Sam", email: "" },
      "test-key",
    );
    expect(payload).toMatchObject({
      access_key: "test-key",
      subject: "[GPN Feedback] Broken link",
      from_name: "Gov Patch Notes Site",
      botcheck: false,
      "Page or comparison": "/series/odni-ata/2026/",
      "Message": "PDF link fails.",
      "Visitor name": "Sam",
      "Visitor email": "(not given)",
    });
    expect(payload.replyto).toBeUndefined();
    expect(buildFeedbackPayload({ ...EMPTY_FEEDBACK, category: "Suggestion", message: "m" }, "k")["Page or comparison"]).toBe(
      "(not given)",
    );
  });
});

describe("Web3Forms submission (mocked fetch)", () => {
  const ok = { access_key: "test-key", subject: "s" };

  it("POSTs JSON to the Web3Forms endpoint and reports success", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ success: true }), { status: 200 }));
    const result = await submitToWeb3Forms(buildFeedbackPayload({ ...EMPTY_FEEDBACK, category: "Suggestion", message: "m" }, "test-key"), fetchMock as unknown as typeof fetch);
    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(WEB3FORMS_ENDPOINT);
    expect(init.method).toBe("POST");
    expect(JSON.parse(String(init.body))).toMatchObject({ subject: "[GPN Feedback] Suggestion", botcheck: false });
  });

  it("reports rejection, network failure and a missing key without throwing", async () => {
    const rejected = vi.fn(async () => new Response(JSON.stringify({ success: false }), { status: 400 }));
    expect(await submitToWeb3Forms(ok, rejected as unknown as typeof fetch)).toEqual({ ok: false, reason: "rejected" });
    const notJson = vi.fn(async () => new Response("<html>", { status: 200 }));
    expect(await submitToWeb3Forms(ok, notJson as unknown as typeof fetch)).toEqual({ ok: false, reason: "rejected" });
    const offline = vi.fn(async () => {
      throw new TypeError("Failed to fetch");
    });
    expect(await submitToWeb3Forms(ok, offline as unknown as typeof fetch)).toEqual({ ok: false, reason: "network" });
    const unused = vi.fn();
    expect(await submitToWeb3Forms({ access_key: "" }, unused as unknown as typeof fetch)).toEqual({ ok: false, reason: "unconfigured" });
    expect(unused).not.toHaveBeenCalled();
  });
});

describe("contact page markup", () => {
  const configured = renderToStaticMarkup(<ContactForm accessKey="test-key" />);
  const unconfigured = renderToStaticMarkup(<ContactForm accessKey="" />);

  it("renders both modes as an accessible tab list, with recommend selected by default", () => {
    expect(configured).toContain('role="tablist"');
    expect(configured.match(/role="tab"/g)).toHaveLength(2);
    expect(configured).toMatch(/role="tab"[^>]*aria-selected="true"[^>]*>Recommend a report comparison/);
    expect(configured).toContain("Send feedback or flag a correction");
    expect(configured.match(/role="tabpanel"/g)).toHaveLength(2);
  });

  it("renders the recommendation fields and the feedback fields", () => {
    for (const label of ["Agency or publisher", "Report series name", "Edition URLs", "Why it is worth tracking"]) {
      expect(configured).toContain(label);
    }
    for (const label of ["Page or comparison URL", "Category", "Message"]) expect(configured).toContain(label);
    for (const c of ["Correction", "Broken link", "Suggestion", "General feedback"]) expect(configured).toContain(c);
    expect(configured.match(/Your email/g)).toHaveLength(2);
  });

  it("includes a hidden honeypot in each form, out of the tab order and the accessibility tree", () => {
    const pots = configured.match(/<input[^>]*name="botcheck"[^>]*>/g) ?? [];
    expect(pots).toHaveLength(2);
    for (const pot of pots) {
      expect(pot).toContain('tabindex="-1"');
      expect(pot).toContain('autoComplete="off"');
    }
    expect(configured.match(/class="hp" aria-hidden="true"/g)).toHaveLength(2);
  });

  it("shows the not-configured notice only when the access key is unset", () => {
    expect(unconfigured).toContain("Form submission is not configured in this build.");
    expect(configured).not.toContain("Form submission is not configured in this build.");
    expect(configured).not.toContain("test-key");
  });

  it("uses noValidate so validation messages are the accessible custom ones", () => {
    expect(configured.match(/noValidate/g)).toHaveLength(2);
  });

  it("has page metadata", () => {
    expect(metadata.title).toMatch(/Contact/);
    expect(renderToStaticMarkup(<ContactPage />)).toContain("Suggest a report or send feedback");
  });
});

describe("contact navigation", () => {
  it("links Contact from the header nav and the footer", () => {
    expect(renderToStaticMarkup(<NavLinks />)).toMatch(/href="\/contact\/?"/);
    expect(renderToStaticMarkup(<SiteFooter />)).toMatch(/href="\/contact\/?"/);
  });
});
