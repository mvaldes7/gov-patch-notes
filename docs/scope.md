# Gov Tech Tracker: scoping doc (research only)

**Prepared:** Thu Dec 3, 2026 (PST) by Researcher, for Mike Valdes (@MV_Coded / mvaldes7)
**Status:** Research only. No repos, accounts, or cloud resources were created. No one was contacted. Nothing was posted.
**Scope update applied (Mike):** the product is an **online tracker**. Each report *series* links to its year-over-year (YoY) editions, and each new edition gets a plain summary of **what changed, impacts, risks, and what was added**. Cross-agency comparison is the **second layer**.

Legend for links and claims:

- ✅ = fetched with curl and it loaded (HTTP 200).
- 🔒F = blocked to curl (Akamai or Cloudflare "Access Denied" / "Just a moment"), but the page or PDF loaded through the fetch tool. URL given anyway.
- 🔒 = blocked and not loaded by me. The URL comes from a search result or sibling page. Treat as unverified.
- ❓ = unverified. Could not confirm this session. Do not rely on it without a check.

---

## 0. TL;DR

- **Best YoY candidates are series with consistent, machine-fetchable archives:** FBI IC3 (2015–2025 at a predictable URL), ODNI Annual Threat Assessment (ATA; 2021–2026 PDFs), GAO High-Risk List (1990–2025), USCC Annual Report (2002, 2004–2026), NITRD and NQI budget supplements, NTIA Internet Use Survey (17 datasets, 1994–2023), eCFR / Federal Register for export controls (dated versions since 2017), CRS products (numbered versions), and CISA KEV (git history).
- **Weak YoY candidates today (treat as "watch" items; the next edition is the event):** the National Cyber Strategy (irregular, 2023 → 2026), NIST AI RMF (one edition; NIST says it is being revised), NIST IR 8596 (still a draft on NIST's page), and the FCC Communications Marketplace Report (2026 edition pending).
- **Recommended v1: "Cyber threat landscape" tracked YoY.** Four series: ODNI ATA, FBI IC3, CISA Year in Review, and the National Cyber Strategy (2023 → 2026). 8 documents. The AI thread (ATA's new AI/quantum section, IC3's first AI section) rides inside it. §3 has a worked example from the real ATA 2025 → 2026 text.
- **LLM cost is tiny.** Extracting and diffing the 8-document v1 costs roughly **$0.04–$2** depending on model. A 125-document backfill is roughly **$2–$40**.
- **Three operational gotchas:**
  1. Akamai-protected hosts (dni.gov, odni.gov, intelligence.gov, gao.gov, fcc.gov, nsa.gov, media.defense.gov) return 403 to this box's curl. GitHub Actions runners may be blocked too. Mirrors exist (Senate Intelligence Committee site, files.gao.gov, docs.fcc.gov, govinfo).
  2. Agencies, domains, and terms are drifting. The Department of War uses war.gov. ai.gov redirected to si.gov when I tested. NIST's IR 8596 page mentions updating communications to the term "super intelligence". The taxonomy must survive vocabulary drift.
  3. Store both the PDF page index and the printed page. They can differ.

---

## 1. Recurring publications (30 series)

Reuse baseline for every row: works authored by federal employees are not protected by US copyright (17 USC 105). Exceptions are in §1.2.

**Archive-consistency column:** *yes* = same structure across years, so diffs work. *partial* = editions exist but structure shifts, there are few, or the archive is incomplete. *no* = not a YoY series today. Each entry gives edition count and where they live.

### 1.1 Table

| # | Series (publisher) | Cadence | Format | Latest edition as of Dec 3, 2026, with link | Archive consistent for YoY? (yes / partial / no, count, where) | Reuse notes |
|---|---|---|---|---|---|---|
| 1 | **Annual Threat Assessment** (ODNI) | Annual, statutory (FY21 IAA §617); released at Senate and House intel hearings | PDF + HTML landing | **2026 ATA**, Mar 18, 2026, 34 pp. Official PDF 🔒F `https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf`. Mirror ✅ `https://www.intelligence.senate.gov/wp-content/uploads/2026/03/ATA-2026-unclassified-16-Mar-FINAL.pdf`. Landing 🔒F `https://www.odni.gov/12654/2026-annual-threat-assessment-of-the-u-s-intelligence-community/` | **partial.** Index 🔒F `https://www.intelligence.gov/annual-threat-assessment` lists 2006–2026 (no 2020). 2021–2026 = 6 consecutive PDFs. Structure shifts: 2025 (31 pp) is organized by actor/region with cyber embedded; 2026 adds stand-alone "Technological Challenges" (AI, Quantum) and "Cyber" sections. 2025 mirror ✅ `https://www.intelligence.senate.gov/wp-content/uploads/2025/05/ATA-2025-24-Mar-Unclass-Final-Final-Version.pdf` | §105. Unclassified summary of classified assessments. ODNI seal/logo excluded. |
| 2 | **Internet Crime Report** (FBI IC3) | Annual (2025 edition released Apr 6, 2026) | PDF; state sub-reports | **2025 report**, 66 pp ✅ `https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf` | **yes.** PDFs 2015–2025 at `…/AnnualReport/Reports/{YYYY}_IC3Report.pdf`; 2022–2025 fetched ✅ (2024 = 47 pp, 2023 = 34 pp); 2015–2021 listed on the index page. The 2025 report's p.4 chart covers complaints by year 2001–2025. Loss tables stable. 2025 adds the first AI section (PDF p.39). | §105 (DOJ/FBI). Logos excluded. Victim-submitted, self-reported data. |
| 3 | **Homeland Threat Assessment** (DHS I&A) | Irregular, roughly annual | PDF | **2025 HTA**, Oct 2024, 46 pp ✅ `https://www.dhs.gov/sites/default/files/2024-10/24_0930_ia_24-320-ia-publication-2025-hta-final-30sep24-508.pdf`. Index ✅ `https://www.dhs.gov/publication/homeland-threat-assessment`. **No 2026 edition listed there.** | **partial.** 3 editions on the DHS page: 2020, 2024, 2025 (gap 2021–2023). | §105. Images may be third-party. |
| 4 | **China Military Power Report** (DoD, now Dept. of War) | Annual, statutory (2025 preface: 25 years) | PDF | **2025**, released Dec 23, 2025 🔒F `https://media.defense.gov/2025/Dec/23/2003849070/-1/-1/1/ANNUAL-REPORT-TO-CONGRESS-MILITARY-AND-SECURITY-DEVELOPMENTS-INVOLVING-THE-PEOPLES-REPUBLIC-OF-CHINA-2025.PDF` | **yes (likely).** ~25 annual editions per its preface; chapters look stable ("PLA Cyber Developments", "Emerging Technological Developments"). Archive URLs not enumerated ❓. | §105. Imagery may be third-party. Unclassified product only. |
| 5 | **USCC Annual Report to Congress** | Annual (Nov) | PDF (whole + per chapter) | **2026**, Nov 18, 2026, 705 pp ✅ `https://www.uscc.gov/sites/default/files/2026-11/2026_Annual_Report_to_Congress.pdf` | **yes.** Index ✅ `https://www.uscc.gov/annual-reports` lists 2002 and 2004–2026 (24 editions). Consistent "Year in Review" + recommendations; tech chapters rotate. | Congressional commission; its terms page not found (`/terms-use` 404) ❓. Treat as a government work but confirm. Commissioned research inside may be third-party. |
| 6 | **National Cyber Strategy** (White House / ONCD) | Irregular (2003, 2018, 2023, 2026) | PDF | **"President Trump's Cyber Strategy for America"**, Mar 6, 2026, 7 pp ✅ `https://www.whitehouse.gov/wp-content/uploads/2026/03/president-trumps-cyber-strategy-for-america.pdf`. Prior: 2023 NCS, 39 pp ✅ `https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/03/National-Cybersecurity-Strategy-2023.pdf`; 2023 Implementation Plan, 57 pp ✅ `https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/07/National-Cybersecurity-Strategy-Implementation-Plan-WH.gov_.pdf` | **no (as annual).** 2 verified full editions; different length, pillars, vocabulary (2026 text has six "policy pillars"). A detailed 2026 implementation plan was reported as in drafting (Axios, via search); not found released ❓. | §105 (EOP). Prior administration docs live on `bidenwhitehouse.archives.gov`; URLs move. |
| 7 | **Report on the Cybersecurity Posture of the US** (ONCD) | Annual, statutory (6 USC 1500) | PDF | **2024**, May 2024, 37 pp ✅ `https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/05/2024-Report-on-the-Cybersecurity-Posture-of-the-United-States.pdf`. **2025 edition ❓ unverified** (only a third-party GitHub mirror surfaced; not on the ONCD resources page I loaded). | **no (so far).** 1 verified edition (first, covering CY2023). | §105. |
| 8 | **White House AI policy documents** (EOs, AI Action Plan, OMB memos) | Event-driven | HTML, PDF, Federal Register JSON | **America's AI Action Plan**, July 2025, 28 pp ✅ `https://www.whitehouse.gov/wp-content/uploads/2025/07/americas-ai-action-plan.pdf`. EO 14179 ✅ `https://www.whitehouse.gov/presidential-actions/2025/01/removing-barriers-to-american-leadership-in-artificial-intelligence/`. OMB M-25-21 ✅ `https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf` | **no.** A supersession chain, not annual editions. Federal Register API confirms **EO 14110 (Nov 2023) "Revoked by: EO 14148, January 20, 2025"** ✅ `https://www.federalregister.gov/api/v1/documents/2023-24283.json` | §105. |
| 9 | **NITRD Supplement to the President's Budget** | Annual | PDF | **FY2026**, 32 pp ✅ `https://www.nitrd.gov/pubs/FY26-NITRD-Budget-Supplement.pdf`. Release date ❓. | **yes.** Archive ✅ `https://www.nitrd.gov/category/supplement-to-the-presidents-budget/`; FY2019–FY2026 seen (FY2024 ✅ `https://www.nitrd.gov/pubs/FY2024-NITRD-NAIIO-Supplement.pdf`); older ❓. Stable program-component-area tables. | §105. |
| 10 | **National AI R&D Strategic Plan** (OSTP / NITRD) | Every ~3–4 years (2016, 2019, 2023 update) | PDF | **2023 Update** ✅ `https://www.nitrd.gov/pubs/National-Artificial-Intelligence-Research-and-Development-Strategic-Plan-2023-Update.pdf`. 2019 ✅ `https://www.nitrd.gov/pubs/National-AI-RD-Strategy-2019.pdf`. A 2025 plan: OSTP ran an RFI; no final plan found as of Dec 3 (search-based ❓). | **partial.** 3 editions; 2016 link ❓. | §105. |
| 11 | **NQI Supplement to the President's Budget** (NQCO / OSTP) | Annual | PDF | **FY2025**, released Dec 18, 2024, 64 pp ✅ `https://www.quantum.gov/wp-content/uploads/2024/12/NQI-Annual-Report-FY2025.pdf`. **No FY2026/FY2027 supplement found.** | **yes.** Archive ✅ `https://www.quantum.gov/category/qis-budget/` lists FY2021–FY2025 (5 consecutive). Next one overdue or unpublished ❓. | §105. NQI seal/logo excluded. |
| 12 | **CISA Year in Review** | Annual | Interactive HTML (no PDF) | **2025** ✅ `https://www.cisa.gov/about/2025YIR`. News post ✅ `https://www.cisa.gov/news-events/news/cisas-2025-year-review-driving-security-and-resilience-across-critical-infrastructure`. Search snippet dates it Feb 11, 2026 ❓. | **partial.** 2 editions: 2024 ✅ `https://www.cisa.gov/about/2024YIR` (Dec 16, 2024 per search snippet) and 2025. HTML only, so no page numbers; cite by section anchor or text fragment. | CISA.gov is a public-domain site but cannot authorize third-party material (✅ `https://www.cisa.gov/linking-policy`). |
| 13 | **Cross-Sector Cybersecurity Performance Goals** (CISA) | Irregular (v1.0 Oct 2022; v2.0 Dec 2025) | HTML + PDF | **CPG 2.0**, 36 pp ✅ `https://www.cisa.gov/sites/default/files/2025-12/CPG_Report_2.0_508c.pdf`. Landing ✅ `https://www.cisa.gov/cybersecurity-performance-goals-2-0-cpg-2-0`. v1.0 link not fetched ❓. | **partial.** 2 versions. 2.0 reportedly adds a Govern function and four new goals (search snippet ❓). | As #12. |
| 14 | **Cybersecurity advisories and joint guidance** (CISA, NSA, FBI, foreign partners) | Continuous | RSS, HTML, PDF | CISA feed ✅ `https://www.cisa.gov/cybersecurity-advisories/all.xml`. Page ✅ `https://www.cisa.gov/news-events/cybersecurity-advisories`. NSA index 🔒 `https://www.nsa.gov/Press-Room/Cybersecurity-Advisories-Guidance/` (curl 403; not loaded by me). | **no (as YoY).** Each advisory has a permanent URL, but content is per-event. Use as a threat-actor/campaign thread. | §105 for US-authored text. **Joint products with foreign agencies** (e.g., Dec 2025 BRICKSTORM guidance with Canada's CCCS) may carry foreign copyright. Check each. |
| 15 | **Known Exploited Vulnerabilities (KEV) Catalog** (CISA) | Continuous | JSON (guessed CSV path 404'd) | ✅ `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json` (fetched: catalogVersion 2026.12.03, 1,811 entries) | **yes.** Machine-readable; git history ✅ `https://github.com/cisagov/kev-data` gives daily snapshots. | CISA public domain. CVE/NVD records carry their own terms ❓. |
| 16 | **NSA Cybersecurity Year in Review** | Annual | Web + PDF | **2024 edition**, Jan 2025. Page 🔒F `https://www.nsa.gov/Cybersecurity/Year-in-Review/`. **No 2025 edition listed.** | **yes (small).** 4 editions (2021–2024) on that page. | §105. NSA seal excluded. |
| 17 | **NIST Cybersecurity Framework (CSF)** | Irregular (1.0 2014, 1.1 2018, 2.0 2024) | PDF | **CSF 2.0**, 32 pp ✅ `https://nvlpubs.nist.gov/nistpubs/cswp/nist.cswp.29.pdf` (Feb 2024 per search snippet). CSF 1.1, 55 pp ✅ `https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.04162018.pdf` | **partial.** 3 versions; 2.0 adds a GOVERN function so structure changed. 1.0 link ❓. | NIST statement ✅ `https://www.nist.gov/nist-research-library/nist-publications`: NIST-authored works not copyrighted in the US, foreign rights reserved, worldwide reprint/derivative license granted; third-party-authored works may be copyrighted. |
| 18 | **NIST AI Risk Management Framework** (+ GenAI Profile) | Irregular; 1.0 on Jan 26, 2023 | PDF, HTML | **AI RMF 1.0**, 48 pp ✅ `https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf`. **GenAI Profile (AI 600-1)**, Jul 26, 2024, 64 pp ✅ `https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf`. NIST page ✅ `https://www.nist.gov/itl/ai-risk-management-framework` says *"The AI RMF 1.0 is being revised as part of the White House AI Action Plan."* Apr 7, 2026 **concept note** for a critical-infrastructure profile ✅ (PDF on nist.gov). | **no (single edition).** Pending revision makes it a "watch" item. | NIST statement (#17). |
| 19 | **NIST AI 100-2 Adversarial ML Taxonomy** | Irregular (E2023 → E2025) | PDF | **E2025**, Mar 2025 ✅ `https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf`. Page ✅ `https://csrc.nist.gov/pubs/ai/100/2/e2025/final` | **partial.** 2 editions; E2023 link not fetched ❓. | NIST statement. |
| 20 | **NIST IR 8596, Cyber AI Profile** | Draft | HTML, PDF | **Initial preliminary draft** ✅ `https://csrc.nist.gov/pubs/ir/8596/iprd` (comments closed Jan 30, 2026). A third-party site claims a final published Oct 6, 2026, but NIST's own page shows only the preliminary draft and `/final` 404'd. **Final ❓ unverified.** | **no (draft).** Becomes edition 1 when final. | NIST statement. |
| 21 | **GAO High-Risk List** (incl. "Ensuring the Cybersecurity of the Nation", designated 1997) | Biennial, start of each Congress; next expected early 2027 | HTML + PDF | **2025 update**, Feb 25, 2025 (GAO-25-108125). 🔒F `https://www.gao.gov/high-risk-list`; 🔒F `https://www.gao.gov/products/gao-25-108125` | **yes.** Index lists 1990–2025 (incl. 2013, 2015, 2017, 2019, 2021, 2023). Since 2015 the five-criteria "star" rating is consistent. | GAO copyright page ✅ (fetched): products not copyrighted; may contain copyrighted images; GAO asks to be cited. |
| 22 | **GAO AI, cyber, quantum reports; Science & Tech Spotlights** | Continuous | HTML, PDF, RSS | **GAO-27-108458, "AI and Cybersecurity"**, Nov 20, 2026 🔒F `https://www.gao.gov/products/gao-27-108458`. **GAO-26-107759, "Quantum Computing"** ✅ `https://files.gao.gov/reports/GAO-26-107759/index.html`. RSS ✅ `https://www.gao.gov/rss/reports.xml` | **partial.** Permanent item URLs; Spotlight format consistent; threads by topic, not one series. | As #21. |
| 23 | **CRS products** (Reports, In Focus, Insights) | Continuous, versioned | HTML (Cloudflare bot check), PDF, JSON API | **R48909** (v3, published 2026-11-20) via API ✅ `https://api.congress.gov/v3/crsreport/R48909?api_key=…`. **IF12426**, "Generative AI…", v5 PDF ✅ `https://www.congress.gov/crs_external_products/IF/PDF/IF12426/IF12426.5.pdf`. Landing pages 🔒F. | **yes (per product).** Numbered versions (`IF12426.1`–`.5`) give in-product YoY diffs; API exposes `currentVersion`, `updateDate`. | congress.gov ✅ (fetched): CRS reports not copyrighted and may be reproduced in entirety, but may include third-party copyrighted material. CRS works only for Congress. |
| 24 | **Section 706 Report** (FCC) | Annual by statute; irregular in practice (2024 → 2026) | PDF (FCC document) | **2026 Section 706 Report**, FCC 26-55, GN 25-223, adopted Aug 13, released Aug 14, 2026, 178 pp ✅ `https://docs.fcc.gov/public/attachments/FCC-26-55A1.pdf`. Prior **2024 Section 706 Report**, FCC 24-27, released Mar 18, 2024, 339 pp ✅ `https://docs.fcc.gov/public/attachments/FCC-24-27A1.pdf` | **partial.** Index 🔒F `https://www.fcc.gov/reports-research/reports/broadband-progress-reports` lists earlier editions under inconsistent titles ("Broadband Progress", "Broadband Deployment"). The 2026 text says it narrows analysis to physical deployment. | §105. Dissents/statements are individual commissioners'. |
| 25 | **Communications Marketplace Report** (FCC) | Biennial by statute: last quarter of even-numbered years | PDF | **2024 CMR**, FCC 24-136, 316 pp ✅ `https://docs.fcc.gov/public/attachments/FCC-24-136A1.pdf` (docs.fcc.gov flaky: one 500 and one timeout). **2026 edition pending**: Public Notice DA 26-333 (Apr 6, 2026), comments/replies through Jun 22 (search snippet ❓). Statutory deadline is Q4 2026, so it could drop any day. Index 🔒F `https://www.fcc.gov/communications-marketplace-report` | **partial.** At least 2 editions; earlier years ❓. | §105. |
| 26 | **Broadband Data Collection / National Broadband Map** (FCC) | Semiannual snapshots | Map, bulk data | **June 2026 BDC snapshot** per FCC page (fetch tool, page updated Nov 20, 2026) `https://www.fcc.gov/BroadbandData`. Map 🔒 `https://broadbandmap.fcc.gov/` (403 to curl). | **yes (data).** Versioned vintages; count ❓. | §105. Availability is **ISP-reported**. |
| 27 | **NTIA Internet Use Survey** (CPS supplement) | Every ~2 years | CSV, Stata, R, PDF docs | **Nov 2023** data (posted 08/30/2024). Nov 2025 survey fielded; results **not yet posted**. Analyze Table posted 12/02/2026. ✅ `https://www.ntia.gov/page/download-ntia-internet-use-survey-datasets`. 2025 instrument ✅ `https://www.ntia.gov/sites/default/files/2026-09/2025-ntia-internet-use-survey.pdf` | **yes.** 17 datasets on the page, Nov 1994–Nov 2023, same CPS supplement design; question content varies by year. | §105. Census CPS microdata is public. |
| 28 | **National Spectrum Strategy** (NTIA) | One-off (2023) | PDF | Landing ✅ `https://www.ntia.gov/report/2023/national-spectrum-strategy`. Implementation updates ❓. | **no.** Single edition. | §105. |
| 29 | **EAR rules and Commerce Control List** (Commerce / BIS) | Continuous | Federal Register, eCFR API | **"Addressing Remote Access to Advanced Semiconductors"**, 91 FR 74970, Nov 19, 2026, interim final rule ✅ `https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors`; its text says it *"formally rescinds the regulations implementing the Biden-era AI Diffusion Rule"*. BIS FAQ (updated Dec 1, 2026) ✅ `https://www.bis.gov/media/documents/faq-12.1.2026.pdf`. CCL ✅ `https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-774` | **yes.** eCFR versioner API shows **171 dated versions of 15 CFR 774, 2017-01-03 to 2026-11-20** ✅, giving exact point-in-time diffs. | §105. |
| 30 | **Federal AI Use Case Inventory** (OMB) | Annual | CSV/JSON on GitHub | **2025** ✅ `https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory` (search snippet: 3,611 use cases ❓) | **yes.** 2024 ✅ `https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory`; earlier years on cio.gov ❓ (not loaded). | §105. |

(An OMB FISMA annual report row was dropped because I could not verify a current URL; see §7.)

### 1.2 Reuse: exceptions and cautions

- **Baseline.** US government works are public domain under 17 USC 105 (text written by federal employees in the course of their duties).
- **Third-party material inside reports.** Photos, charts, figures, and quoted copyrighted material may be copyrighted. GAO ✅ and CRS ✅ say so on their own sites. Link or omit figures; never hot-copy images.
- **NIST.** NIST ✅: NIST-authored works are not copyrighted in the US; foreign rights reserved; worldwide royalty-free reprint and derivative-work right granted; cite and add "Republished courtesy of the National Institute of Standards and Technology." Some NIST works are third-party-authored and may be copyrighted.
- **CRS on congress.gov.** Copyright-free per its page ✅, with the third-party-material caveat.
- **FFRDC, contractor, and national lab content** (MITRE, RAND, national labs, CMU SEI). Not automatically public domain; check front matter before quoting at length.
- **Joint products with foreign agencies.** Five Eyes co-sealed guidance may carry foreign (e.g., Crown) copyright.
- **Seals, logos, trademarks.** Agency seals (ODNI, DHS, NSA, NQI) are not covered by §105 and have use restrictions. Use text-only attribution. GAO ✅ and CISA ✅ both ask users not to imply endorsement.
- **Caveat.** Research read, not legal advice. Do a short terms-page pass per source before republishing anything at length.
- **ER Atlas precedent.** `/workspace/er-project/notes/LICENSE_AND_CITATION_CHECK.md` used the same pattern: verify terms, attribute, no agency marks.

---

## 2. Discovery channels (how new editions and items get found)

All endpoints were hit from this box on Dec 3, 2026 unless marked otherwise.

| Channel | URL | Key? | Free? | Rate limit | Covers | Doesn't cover |
|---|---|---|---|---|---|---|
| **Federal Register API v1** | `https://www.federalregister.gov/api/v1/documents.json?...` (docs ✅ `https://www.federalregister.gov/developers/documentation/api/v1`) | **No** | Yes | None published in what I read ❓. Be polite and cache. | Rules, proposed rules, notices, presidential documents (EOs with "Revoked by" notes). Tested: BIS + "artificial intelligence" returned 36 documents. | The reports themselves (GAO, CRS, ODNI, DHS, most FCC reports). FCC items appear only as FR notices. |
| **eCFR API (versioner)** | `https://www.ecfr.gov/api/versioner/v1/versions/title-15.json?part=774` (docs ✅ `https://www.ecfr.gov/developers/documentation/api/v1`) | **No** | Yes | Not documented in my read ❓ | Dated CFR versions (171 for 15 CFR 774, 2017–2026). Good for rule diffs. | Non-regulatory reports. |
| **GovInfo API** | `https://api.govinfo.gov/` (docs ✅ `https://api.govinfo.gov/docs/`) | **Yes**: free api.data.gov key (✅ `https://api.data.gov/signup/`) | Yes | api.data.gov manual ✅: **1,000 requests/hour per key** default. `DEMO_KEY`: **30/hour, 50/day per IP**. DEMO_KEY responses I saw carried `x-ratelimit-limit: 10`, so use a real key. | Collections include **GAOREPORTS** (16,568 packages), **CMR** (Congressionally Mandated Reports, 1,272), FR, CFR, CPD, congressional reports (CRPT). | ODNI, FCC, NIST, CISA, White House PDFs. Not a complete mirror of agency sites. |
| **Congress.gov API v3** (CRS) | `https://api.congress.gov/v3/crsreport?api_key=…` | **Yes**: same free api.data.gov key | Yes | api.data.gov default ✅ 1,000/hour per key. A separate Congress.gov limit not confirmed ❓. | CRS products: `id`, `version`, `status` (Active/Archived), `updateDate`, PDF and HTML URLs. Tested ✅ with `DEMO_KEY` (R48909 v3, IF12426 v5). `limit` up to 250 per page is from search results ❓. | CRS HTML pages (Cloudflare blocks curl). |
| **CISA advisories feeds** | ✅ `https://www.cisa.gov/cybersecurity-advisories/all.xml`; ✅ `.../cybersecurity-advisories.xml`; ✅ `.../alerts.xml`; ✅ `.../ics-advisories.xml`; ✅ `https://www.cisa.gov/news.xml` | No | Yes | None published ❓ | Advisories, alerts, ICS advisories, news. | Reports (Year in Review, CPGs) are not announced as advisory items. |
| **CISA KEV** | ✅ `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json`; git ✅ `https://github.com/cisagov/kev-data` | No | Yes | None published ❓ | Full catalog (`dateAdded`, `dueDate`, `knownRansomwareCampaignUse`, `cwes`). | Removal history (use git). |
| **GAO** | RSS ✅ `https://www.gao.gov/rss/reports.xml` (most recent 25 items when fetched). Feed index 🔒F `https://www.gao.gov/rss` lists more feeds (reports-brief, legal, press, WatchBlog, topic). | No | Yes | None published ❓ | New reports, testimonies, Science & Tech Spotlights. | Older archives (use GovInfo GAOREPORTS or product pages). **My guessed topic/brief feed URLs 404'd**; take real URLs from the `/rss` page. |
| **NIST** | News RSS ✅ `https://www.nist.gov/news-events/news/rss.xml` (the `?topic=` variant returned the same size, so the filter seems ignored). CSRC drafts-open-for-comment ✅ `https://csrc.nist.gov/CSRC/media/feeds/pubs/drafts-open-for-comment.xml`. Index ✅ `https://www.nist.gov/coo/nist-rss-feeds` | No | Yes | None published ❓ | NIST news, draft publications. | A final-publications feed (guessed CSRC URLs 404'd). |
| **FCC** | EDOCS recent-releases RSS ✅ `https://api2.fcc.gov/api/exp/v1.0.0/edocspublic/rss`. FCC site RSS pages 🔒F. | No | Yes | None published ❓ | Orders, public notices, news releases as filed. | Report landing pages. |
| **NTIA** | ✅ `https://www.ntia.gov/rss.xml` | No | Yes | None published ❓ | NTIA news and publications. | Dataset postings (watch the datasets page). |
| **NITRD** | ✅ `https://www.nitrd.gov/feed/` | No | Yes | None published ❓ | NITRD posts incl. budget supplements. | NQI: `https://www.quantum.gov/feed/` returned HTML, not a feed. Watch the QIS Budget archive page. |
| **FBI / IC3** | ✅ `https://www.ic3.gov/PSA/RSS`; index ✅ `https://www.fbi.gov/feeds` | No | Yes | None published ❓ | IC3 public service announcements. | The annual report as a feed item; poll the predictable PDF URL each April. |
| **White House, DHS** | `https://www.whitehouse.gov/feed/` 404; `https://www.dhs.gov/rss` 404 | n/a | n/a | n/a | No feed found. | Use the Federal Register for EOs; poll known landing pages. |
| **ODNI, NSA, DoD/War, FCC and GAO HTML** | Akamai blocks curl 🔒F | n/a | n/a | n/a | Reachable via fetch tool or a real browser. | Don't plan on plain `curl` in CI for these hosts. |
| **GovInfo RSS page** | ✅ `https://www.govinfo.gov/features/rss-feeds` | No | Yes | None published ❓ | Feed lists by collection. | |

**Practical combo:** Federal Register API (rules, EOs) + GovInfo GAOREPORTS/CMR + Congress.gov API (CRS) + the RSS feeds above + **a hand-curated "expected edition" watchlist** for annual PDFs (predictable URL, expected month, poll schedule). Examples: IC3 each April; ATA each March; FCC 706 and CMR through the year; GAO High-Risk at the start of a new Congress.

---

## 3. Recommended v1 (YoY first, cross-agency second)

### 3.1 Principle

The primary object is the **series**. Each series page lists editions; each edition gets a **change summary vs. the previous edition**. Cross-agency comparison is a second view: take one theme (e.g., "AI-enabled cyber threats") across series and line them up. Both views are built from the same claim records.

### 3.2 Which series to track year over year (lead with this)

Pick series with a complete archive, a stable format, and a predictable release date:

1. **ODNI Annual Threat Assessment** (2021–2026): flagship. Annual PDFs, March cadence, strong "added/dropped" signal.
2. **FBI IC3 Internet Crime Report** (2023–2025): cleanest quantitative YoY series, stable tables.
3. **CISA Year in Review** (2024–2025): only 2 editions and HTML only; a good "how the agency describes itself" series with no page numbers.
4. **National Cyber Strategy** (2023 → 2026): not annual, but the highest-interest edition-to-edition diff on the list.

Next in line once v1 is live: GAO High-Risk List (next update expected early 2027), NITRD Supplement (FY2025 → FY2026), NQI Supplement, USCC Annual Report, and FCC Section 706 (2024 → 2026, itself a methodology shift).

### 3.3 v1 subtopic and document list (8 docs)

**Subtopic: Cyber threat landscape and national posture**, with the AI and quantum thread running through it.

| # | Document | Why it's in | Link |
|---|---|---|---|
| 1 | ODNI ATA 2025 | Baseline year for the diff | ✅ mirror `https://www.intelligence.senate.gov/wp-content/uploads/2025/05/ATA-2025-24-Mar-Unclass-Final-Final-Version.pdf` |
| 2 | ODNI ATA 2026 | Newest edition | 🔒F official `https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf`; ✅ mirror `https://www.intelligence.senate.gov/wp-content/uploads/2026/03/ATA-2026-unclassified-16-Mar-FINAL.pdf` |
| 3 | FBI IC3 2024 | Prior year | ✅ `https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf` |
| 4 | FBI IC3 2025 | Latest; first AI section | ✅ `https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf` |
| 5 | CISA Year in Review 2024 | Agency self-description, prior | ✅ `https://www.cisa.gov/about/2024YIR` |
| 6 | CISA Year in Review 2025 | Agency self-description, latest | ✅ `https://www.cisa.gov/about/2025YIR` |
| 7 | National Cybersecurity Strategy 2023 | Policy baseline | ✅ `https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/03/National-Cybersecurity-Strategy-2023.pdf` |
| 8 | President Trump's Cyber Strategy for America (Mar 2026) | Policy, latest | ✅ `https://www.whitehouse.gov/wp-content/uploads/2026/03/president-trumps-cyber-strategy-for-america.pdf` |

**Why they are comparable (the cross-agency layer):**
- All four series cover US cyber threat and posture for a national audience.
- Three are annual reports from the same publisher each year, so YoY diffs are within-series.
- They cover the same period, so a 2026 reader can line up ATA 2026 (IC view of threats), IC3 2025 (law-enforcement complaint data), CISA 2025 (operator view), and the 2026 strategy (policy response).
- Their purposes differ and the tracker should say so: ATA = threat assessment, IC3 = complaint counts, CISA = agency scorecard, strategy = policy statement. They overlap on themes, not scope.

**Optional wave 2 (AI governance):** ATA 2026 pp.12–13 (AI and quantum), IC3 2025 p.39 (AI-enabled crime), NITRD FY2025 → FY2026, NIST AI RMF 1.0 and AI 100-2 E2025, the AI Action Plan (July 2025) with the EO supersession timeline, GAO-27-108458, CRS R48909, and the Federal AI Use Case Inventory 2024 → 2025. This fits Mike's stated X interests (AI, health tech, product) and is a natural second launch.

### 3.4 Worked example (real text; what a change summary would show)

Source: ATA 2025 and ATA 2026 (Senate mirrors ✅), compared with `pdftotext` on the downloaded PDFs. Page numbers are PDF page indexes; for these two files they match the printed numbers.

| Type | Finding | Evidence |
|---|---|---|
| **Structure changed** | 2025 handles cyber inside each state-actor section. 2026 has a dedicated "CYBER" section covering China, Russia, Iran, North Korea, and ransomware groups together. | 2025: "Cyber" headings at p.11 (PRC) and p.26 (Iran). 2026: "CYBER" heading at p.16. |
| **Continuity (agree)** | Both editions call China the most active and persistent cyber threat. | 2025 p.11: "The PRC remains the most active and persistent cyber threat to U.S. government, private-sector, and critical infrastructure networks." 2026 p.16: "China is the most active and persistent cyber threat to U.S. Government, private-sector, and critical infrastructure networks…" |
| **Dropped (by text match)** | "Volt Typhoon" and "Salt Typhoon" appear once each in 2025 and **zero times** in 2026. | 2025 p.11: "…tracked publicly as Volt Typhoon, and its more recently identified compromise of U.S. telecommunications infrastructure, also referred to as Salt Typhoon…" 2026: no match for "Typhoon" anywhere (text search of the whole PDF). |
| **Added** | A stand-alone "TECHNOLOGICAL CHALLENGES" section (AI, Quantum Computing) at pp.12–13. Ransomware groups are named in the cyber overview. | 2026 p.12: "TECHNOLOGICAL CHALLENGES … AI and quantum information science—especially quantum computing—are at the center of this leadership competition." p.16 opens: "Cyber actors from China, Russia, Iran, North Korea, and ransomware groups will continue to pose critical threats…" |

Framing: state the dropped-term fact, then ask a question ("Were these campaigns de-emphasized, renamed, or omitted for another reason?"). Do not assert why. This is the ER Atlas rule: differences are questions, not conclusions. A text-match "drop" does not prove the topic is absent; the idea may be worded differently.

### 3.5 Comparison method

1. **Fetch and snapshot.** Download the PDF or HTML. Store SHA-256 and fetch date. Keep a Wayback link. Prefer a mirror for blocked hosts (§5).
2. **Extract text per page** with `pdftotext -f N -l N`. Record the PDF page index and the printed page marker (the ATA uses `[ 12 ]`). They can differ, so store both.
3. **Split into units** (headings, paragraphs, bullets, table rows), each with an ID like `ata-2026:p16:u3`.
4. **Claim and theme extraction (cheap LLM).** For each section, output `claim_text` (short paraphrase), `quote` (exact substring), `page`, `theme`, `actor`, `stance` (assessed, observed, planned, recommended). **No claim without a quote.**
5. **Shared taxonomy.** About 25 themes to start: `cyber/china`, `cyber/russia`, `cyber/iran`, `cyber/north-korea`, `cyber/ransomware`, `critical-infrastructure`, `telecom-security`, `ai/threat`, `ai/governance`, `quantum`, `semiconductors/export-controls`, `spectrum`, `workforce`, `regulation`, `offense-vs-defense`, `private-sector-role`. Keep a synonym map ("Department of Defense" ↔ "Department of War"; "AI" ↔ "artificial intelligence"). Version the taxonomy.
6. **Alignment.**
   - *Within a series:* match claims across editions by theme plus embedding similarity; label `continued`, `changed`, `added`, `dropped`.
   - *Across agencies:* for a theme, line up claims from different series; label `agree`, `diverge`, `different-scope`.
7. **Edition-to-edition diff.** Deterministic text diff first (headings, sentences, extracted numbers such as IC3 complaints and losses). The LLM labels and summarizes; it does not invent the diff.
8. **Impacts and risks, kept honest.** Every summary has two blocks: **"Stated by the source"** (impacts and risks the document itself states, quoted) and **"Our Take"** (labeled analyst inference, visually distinct, human-approved). Never present inference as the agency's view.
9. **Human review gate.** Nothing publishes until a person has checked every quote against the PDF page, every number, and every "dropped" claim (re-search for synonyms).
10. **Deterministic verification.** Each `quote` must be an exact substring of the page text after normalization (ligatures, hyphenation, whitespace), else the claim is rejected. Pure code, no LLM.

### 3.6 Trust, accuracy, and neutrality risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| **Political framing across administrations** | Editions differ in tone and vocabulary by administration (e.g., the FCC 2026 Section 706 report says it narrows analysis relative to 2024; the 2026 cyber strategy is 7 pp vs. 39 pp for 2023). | Show both editions' words side by side. Report framing shifts as observed text changes with quotes. No adjectives like "weakened". Use neutral change labels: structure, scope, vocabulary, numbers. |
| **Superseded or rescinded documents** | EO 14110 was revoked by EO 14148 (Jan 20, 2025; FR API ✅). The BIS Nov 19, 2026 rule rescinded the AI Diffusion Rule. NIST says the AI RMF is being revised. | Every edition has `status` (active, superseded, rescinded, draft) and `superseded_by`, fed from the Federal Register where possible. Banner on rescinded items. |
| **Renamed agencies, domains, terms** | DoD → Department of War (war.gov); ai.gov → si.gov (observed redirect); "super intelligence" wording on a NIST page; prior-administration content moved to `bidenwhitehouse.archives.gov`. | Alias and synonym tables. Store original URL, final URL, Wayback link. Don't key on domain. |
| **LLM hallucination** | Invented quotes, wrong numbers, wrong themes. | Exact-substring quote check (§3.5 step 10); two-model agreement on theme labels; golden test set (the ATA example); numbers from deterministic extraction; human gate. |
| **Quote-level citation errors** | PDF index vs. printed page; layout extraction mangles columns and hyphenation. | Store both page numbers; link `#page=N`; "view source" link on every quote; nightly re-verification of stored quotes against the stored PDF hash. |
| **Absence is not evidence** | A "dropped" claim by text match may be a rewording. | Label "not found in this edition (text match)"; re-search synonyms; question framing. |
| **Classified vs. unclassified scope** | ATA and HTA are unclassified summaries; USCC and the China Military Power Report reference classified material. Silence in the public text is not silence in the assessment. | Visible "unclassified public version" tag on those series. Never write "the IC no longer assesses X". |
| **Self-reported data** | IC3 counts victim complaints; FCC BDC is provider-reported. | Label provenance on each metric. |
| **Source access and link rot** | 7+ hosts block curl; URLs move at administration changes. | Mirrors (Senate Intel for ATA, files.gao.gov, docs.fcc.gov, govinfo), own hashed copy, manual-drop path for blocked PDFs. |
| **Copyright of embedded material** | Figures and photos may be third-party. | Text and short quotes with attribution only. No figure republishing. |
| **"Impacts/risks" reads as advocacy** | These are interpretive. | The two-block design (§3.5 step 8). |

---

## 4. Product sketch: page structure and data model

### 4.1 Pages (static export; every page is pre-rendered from JSON)

| Route | Purpose | Key content |
|---|---|---|
| `/` | Home | "What's new" feed (latest editions and change summaries), series count, last-checked time, "expected soon" watchlist. |
| `/series` | **Series index** | One row per series: publisher, cadence, # editions archived, latest edition, next expected, archive-consistency badge (yes/partial/no), topics. Filters: topic (AI, cyber, telecom, quantum, semis, spectrum), publisher, cadence. |
| `/series/[id]` | **Per-series edition timeline** | Horizontal timeline of editions (year → source link, page count, hash, status: active/superseded/rescinded). Gaps shown explicitly (e.g., ATA has no 2020; DHS HTA skips 2021–2023). Toggle between editions to see any pair. Series-level "what stayed constant for years" panel. |
| `/series/[id]/[edition]` | **Change-summary page** (core product) | Header: edition vs. previous edition. Four blocks: **Changed**, **Added**, **Dropped** (text-match; question-framed), **Impacts & risks** (two sub-blocks: "Stated by the source" and "Our Take", labeled). Every bullet carries a quote with page number and a link to `source.pdf#page=N`. Numbers table (e.g., IC3 complaints and losses, year over year). Review status and reviewer date. |
| `/series/[id]/[edition]/source` | Source viewer | Metadata (publisher, URL, final URL, fetch date, SHA-256, Wayback link, license note). Link out to the original PDF; optional hosted copy (open question). |
| `/themes/[id]` | **Cross-agency view** (layer 2) | One theme, all series, grouped by year: who says what, with quotes. Label: agree, diverge, different scope. |
| `/compare?a=…&b=…` | Pair view | Any two editions; precomputed for adjacent pairs, on-demand client-side for others. |
| `/methodology` | Trust page | How claims are extracted, the verification step, the human gate, limits, corrections policy, license and attribution. |
| `/changelog` | Corrections | Public log of changed or retracted summaries. |
| `/contact` | Contact, intake and visitor feedback (built, V2-13) | Two forms on one page. `Recommend a report comparison` (default): agency or publisher, report series name, optional edition URLs, why it is worth tracking, optional name and email. `Send feedback or flag a correction`: optional page or comparison URL (prefilled from `?page=`, opened directly with `?mode=feedback`), category (Correction, Broken link, Suggestion, General feedback), message, optional name and email. Submissions go to the Web3Forms free tier, which forwards them to the configured Web3Forms destination; the destination email is hidden from visitors. The access key is set at build time in `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and is not committed; without it the page says submission is not configured. A hidden `botcheck` honeypot discourages spam. Linked as `Contact` from the header and footer, and as `Spot an issue or suggest a report?` from edition and comparison pages. |
| `/feed.xml` | Atom feed | New edition summaries. |

**Citation format:** `ODNI, Annual Threat Assessment 2026, p.16 [PDF p.16]` linked to `…pdf#page=16`. HTML sources (CISA YIR) link to a text fragment `#:~:text=…` plus the section name, because there are no page numbers.

### 4.2 Data model (SQL Server flavored for local authoring in SSMS; exported to static JSON for the site)

```sql
CREATE TABLE series (
  series_id        VARCHAR(40) PRIMARY KEY,      -- 'odni-ata'
  title            NVARCHAR(200), publisher NVARCHAR(100),
  cadence          VARCHAR(30),                  -- annual | biennial | irregular | continuous
  topic_tags       NVARCHAR(200),                -- 'cyber;ai;quantum'
  archive_status   VARCHAR(10),                  -- yes | partial | no
  archive_note     NVARCHAR(500),                -- '2021–2026; no 2020; structure shifts 2026'
  index_url        NVARCHAR(500), license_note NVARCHAR(500)
);
CREATE TABLE edition (
  edition_id       VARCHAR(60) PRIMARY KEY,      -- 'odni-ata-2026'
  series_id        VARCHAR(40) REFERENCES series, label NVARCHAR(50),   -- '2026' or 'FY2025'
  published_on     DATE NULL, source_url NVARCHAR(600), final_url NVARCHAR(600), mirror_url NVARCHAR(600),
  wayback_url      NVARCHAR(600), sha256 CHAR(64), fetched_at DATETIME2, page_count INT,
  status           VARCHAR(15),                  -- active | superseded | rescinded | draft
  superseded_by    VARCHAR(60) NULL, prev_edition_id VARCHAR(60) NULL,
  classification   VARCHAR(30) DEFAULT 'unclassified-public'
);
CREATE TABLE source_page (                       -- one row per PDF page
  edition_id VARCHAR(60), pdf_page INT, printed_page NVARCHAR(10) NULL,
  text_norm  NVARCHAR(MAX),                      -- normalized text for substring verification
  PRIMARY KEY (edition_id, pdf_page)
);
CREATE TABLE theme (theme_id VARCHAR(60) PRIMARY KEY, label NVARCHAR(100), parent_id VARCHAR(60) NULL, synonyms NVARCHAR(MAX));
CREATE TABLE claim (
  claim_id     BIGINT IDENTITY PRIMARY KEY, edition_id VARCHAR(60), theme_id VARCHAR(60),
  actor        NVARCHAR(80) NULL, stance VARCHAR(20),   -- assessed | observed | planned | recommended
  claim_text   NVARCHAR(600),                      -- short paraphrase
  quote        NVARCHAR(1500),                     -- exact substring of text_norm
  pdf_page     INT, printed_page NVARCHAR(10) NULL,
  quote_verified BIT, model NVARCHAR(60), reviewed_by NVARCHAR(60) NULL, reviewed_at DATETIME2 NULL
);
CREATE TABLE alignment (                         -- links claims across editions (YoY) or series (cross-agency)
  alignment_id BIGINT IDENTITY PRIMARY KEY, kind VARCHAR(10),    -- yoy | cross
  claim_a BIGINT, claim_b BIGINT NULL,             -- NULL claim_b = dropped; NULL claim_a = added
  label VARCHAR(20),                               -- continued | changed | added | dropped | agree | diverge | different-scope
  similarity FLOAT NULL, note NVARCHAR(500) NULL
);
CREATE TABLE diff (                              -- the rendered change-summary items
  diff_id BIGINT IDENTITY PRIMARY KEY, edition_id VARCHAR(60), base_edition_id VARCHAR(60),
  block VARCHAR(20),                               -- changed | added | dropped | impact_stated | risk_stated | reading
  summary NVARCHAR(800), claim_ids NVARCHAR(200), -- cites claims; every bullet traces to quotes
  metric_name NVARCHAR(80) NULL, value_prev DECIMAL(18,2) NULL, value_curr DECIMAL(18,2) NULL,
  status VARCHAR(15)                               -- draft | reviewed | published | retracted
);
```

**Example record (`claim` row, real text):**
```json
{"edition_id":"odni-ata-2026","theme_id":"cyber/china","actor":"PRC","stance":"assessed",
 "claim_text":"China is the most active and persistent cyber threat to US government, private-sector and critical infrastructure networks.",
 "quote":"China is the most active and persistent cyber threat to U.S. Government, private-sector, and critical infrastructure networks",
 "pdf_page":16,"quote_verified":true}
```
Aligned to the 2025 claim at p.11 with label `continued`. The 2025 "Volt Typhoon / Salt Typhoon" claim has no 2026 partner, so label `dropped` (text-match) plus a human note.

**Why this works with Mike's SQL Server preference:** author and review locally in SQL Server/SSMS, then a small export script writes `data/*.json` to the repo; the site reads JSON at build time. No production database is needed.

---

## 5. Stack note

### 5.1 Hosting and build

- **Cloudflare Pages, static export.** Next.js (or Astro) static export, one pre-rendered page per series, edition, and theme. Free plan limits as I read them: 500 builds/month, 20,000 files per site, 25 MiB per file (limits ❓ re-check before relying; docs change). Matches the ER Atlas pattern (`bay-area-er-atlas.pages.dev`).
- **GitHub Actions cron** (daily): poll feeds and watchlist URLs (§2), download new editions, hash, run extraction, open a PR with generated JSON for human review. Merge triggers a Pages build. Standard runners are free on public repos; private repos on GitHub Free include a monthly minute allowance (about $12 of usage per my read ❓).
- **Blocked hosts in CI:** this box's curl gets 403 from Akamai-protected hosts (dni.gov, intelligence.gov, gao.gov, fcc.gov, nsa.gov, media.defense.gov). Actions runners on cloud IPs may be blocked too (not tested). Plan: mirrors first (Senate Intel for ATA, files.gao.gov, docs.fcc.gov, govinfo), then a manual "drop the PDF into `inbox/`" path.

### 5.2 Storage options

| Option | Fit | Notes |
|---|---|---|
| **Git repo (JSON + small text)** | Best for v1 | Per-edition JSON of claims, diffs, and metadata; reviewable PR diffs; free; no runtime DB. |
| **PDFs in Git LFS or not stored** | v1: store hash + URL + Wayback link only | Smallest legal and storage footprint. |
| **Cloudflare R2** | If hosting PDF copies | 10 GB free storage, no egress fees (per Cloudflare pricing, checked ❓). |
| **Cloudflare D1** | Not needed in v1 | 5 GB, 5M reads/day, 100k writes/day on free tier ❓. Useful later for search. |
| **SQL Server (local)** | Authoring and review for Mike | Matches his SSMS preference; export to JSON for the site. |

### 5.3 PDF parsing

- `pdftotext -layout` (poppler) per page; I used it for every page count and word count here. Good for text PDFs.
- Normalize: ligatures, soft hyphens, line-break hyphenation, curly quotes, whitespace. Store `text_norm`.
- OCR only for image-only PDFs (none seen). Tables: use deterministic regex or table tools for numeric series (IC3 loss tables); don't trust LLM numbers.
- HTML-only sources (CISA YIR): fetch HTML, extract sections, cite by heading and text fragment.

### 5.4 LLM extraction cost (rough; prices approximate, checked Dec 3, 2026)

**Assumptions:** 1.35 tokens per word (English prose; approximate); 2,000-token prompt per document; output of about 400 tokens per page (claim JSON). Pass A = claim extraction per edition. Pass B = diff/label per adjacent edition pair, with input = the claims of both editions + 4,000 tokens of instructions, output about 3,000 tokens per pair.

**Prices per 1M tokens, input / output (approximate, list prices, standard tier; check before use):**

| Model | Input | Output |
|---|---|---|
| Gemini 3.1 Flash-Lite | $0.25 | $1.50 |
| Claude Haiku 5.5 (≤100k prompt) | $0.10 | $0.50 |
| OpenAI gpt-6-luna (short context) | $0.10 | $0.50 |
| Gemini 3.8 Flash (promo through Dec 31, 2026; then ≈$1.50 / $7.50) | $0.75 | $3.75 |
| Claude Sonnet 5.5 (quality reference) | $2.00 | $10.00 |

Batch APIs are about 50% off where offered (Gemini Batch confirmed; OpenAI batch ≈50% off). One vendor notes a newer tokenizer produces about 30% more tokens (Haiku); not applied above, so add ~30% to Haiku input and output costs if so.

**v1 (8 documents; page and word counts from my `pdftotext`; the two CISA YIR HTML pages assumed at 20 pp / 7,000 words each ❓):**

- Pages: 31 + 34 + 47 + 66 + 39 + 7 + 20 + 20 = **264 pages**.
- Pass A input = Σ(words × 1.35 + 2,000) = **≈124,000 tokens**. Pass A output = 264 × 400 = **105,600 tokens**.
- Pass B (4 pairs): input = Σ((pages_a + pages_b) × 400 + 4,000) = **121,600 tokens**; output = 4 × 3,000 = **12,000 tokens**.
- Example, Gemini 3.1 Flash-Lite: Pass A = 0.124 × $0.25 + 0.1056 × $1.50 = $0.031 + $0.158 = **$0.19**; Pass B = 0.1216 × $0.25 + 0.012 × $1.50 = $0.030 + $0.018 = **$0.05**; total **≈$0.24**.

| Model | One v1 run | 3 reruns | With batch (−50%) |
|---|---|---|---|
| Gemini 3.1 Flash-Lite | $0.24 | $0.71 | $0.12 |
| Claude Haiku 5.5 | $0.08 | $0.25 | $0.04 |
| OpenAI gpt-6-luna | $0.08 | $0.25 | $0.04 |
| Gemini 3.8 Flash (promo) | $0.63 | $1.88 | $0.31 |
| Claude Sonnet 5.5 | $1.67 | $5.00 | $0.83 |

**Backfill (assumed 125 documents, 45 pages and 14,000 words average, 100 adjacent pairs):** Pass A ≈ 2.61M in / 2.25M out; Pass B ≈ 4.0M in / 0.3M out. Totals: Flash-Lite ≈ **$5.5**, Haiku / luna ≈ **$1.9**, Gemini 3.8 Flash ≈ **$14.5**, Sonnet ≈ **$39**.

**Steady state (30 new editions per year):** ≈ **$0.50** (Haiku/luna), $1.40 (Flash-Lite), $3.73 (Gemini 3.8 Flash), ≈ **$10** (Sonnet) per year.

**Takeaway:** cost is not the constraint; human review time is. Use a cheap model for extraction, a stronger model on a sample for audit, and always the deterministic quote check. Scripts: `/workspace/gov-tech-tracker/work/cost.py`.

---

## 6. Open questions for Mike

1. **Launch subtopic:** cyber threat landscape (recommended; ATA and IC3 give the strongest YoY diffs) or AI governance (closer to your public brand, but fewer clean YoY series)? Or both on day one?
2. **Hero edition pair:** lead with ATA 2025 → 2026 (the worked example above shows a real structure change and a dropped-term finding)? That is the most shareable.
3. **Impacts and risks:** OK with the two-block design (what the source states vs. a labeled "Our Take") and a human approval gate before publishing? Or source-stated only?
4. **Hosting PDFs:** link out only (safest) or host hashed copies on R2 for link-rot protection?
5. **Review capacity:** how many hours a week can you spend on the human gate? That sets how many series we can track (my guess: 4 series with about 2 hours per new edition).
6. **Name and branding:** neutral and non-partisan wording, no agency marks. Any name preference?
7. **Public "expected editions" list:** publish predicted release dates (e.g., "GAO High-Risk expected early 2027"), or only react to real releases?
8. **Accounts:** who creates the GitHub repo and Cloudflare Pages project, and under which accounts (mvaldes7 and your Cloudflare)? (Nothing has been created.)
9. **Taxonomy seed:** seed themes from NIST CSF 2.0 functions (Govern, Identify, Protect, Detect, Respond, Recover) plus threat actors, or by topic (AI, cyber, telecom, quantum, semis, spectrum)?
10. **Scope of "tech":** keep telecom, spectrum, and semis in the long-term list (FCC 706 and CMR, NTIA survey, BIS rules), or hold them back until the cyber/AI v1 is live?

---

## 7. Verification log and gaps

**Method.** On Dec 3, 2026, I checked URLs with `curl -L` (browser User-Agent; HTTP code, content type, size, final URL, page title) in batches. Results are in `/workspace/gov-tech-tracker/work/r1.txt` to `r4.txt` (r4 = final recheck of the discovery and archive links, all returned 200). I downloaded and ran `pdftotext` on 22 PDFs (`work/pdf/`) for page and word counts and the worked example. Blocked pages were read with the fetch tool (🔒F). Quotes in §3.4 were re-checked against the extracted text of the ATA PDFs.

**Blocked to curl (403), read through the fetch tool or not at all:** dni.gov, odni.gov, intelligence.gov, gao.gov HTML, nsa.gov, media.defense.gov, fcc.gov HTML, broadbandmap.fcc.gov, congress.gov HTML (Cloudflare), `govinfo.gov/rss/`, `docs.fcc.gov/public/rss/`. The Defense PDF link and the dni.gov PDF links are given as-is. Another leftover pass is in `notes/urls.txt` and `notes/check1.txt`.

**Not verified or only from search snippets (❓):**
- ONCD 2025 Cybersecurity Posture Report (existence and URL).
- Release dates for the CISA Year in Review editions (Dec 16, 2024 and Feb 11, 2026) and for NITRD FY2026.
- Any 2026 implementation plan for the 2026 cyber strategy.
- NIST IR 8596 final (a third-party claim of Oct 6, 2026; NIST's page shows only the preliminary draft).
- NIST CSF 2.0 and AI 100-2 E2025 release months (from search snippets).
- FCC CMR 2026: Public Notice DA 26-333 and comment dates.
- Federal AI Use Case Inventory 2025 count (3,611).
- A 2025 National AI R&D Strategic Plan (not found).
- NQI FY2026 supplement (not found).
- DHS HTA 2026 (none listed on the DHS page).
- China Military Power Report archive URLs.
- CPG 2.0 "new Govern function and four new goals" and CPG v1.0 link.
- Rate limits for the Federal Register, eCFR, CISA, GAO, NIST, FCC, NTIA, NITRD, and FBI feeds (none published in what I read).
- Congress.gov-specific rate limit and `limit=250` page size.
- USCC reuse terms (terms page 404).
- Cloudflare Pages, R2, D1, and GitHub Actions free-tier numbers (from memory of docs and search; re-check).
- CISA YIR page and word counts used in the cost math (assumed 20 pp / 7,000 words each).
- Whether GitHub Actions runner IPs are blocked by the Akamai hosts (not tested).
- 2016 AI R&D plan link; 1.0 CSF link; E2023 AI 100-2 link.
- US-vs-foreign copyright status of any specific joint advisory (checked none).

**Dropped:** OMB annual FISMA report row (no current URL verified). Federal Register `documents.json` tests with long condition strings were flaky from curl; the single-document API (`/api/v1/documents/2023-24283.json`) worked and was what I relied on.

**Odd site behavior seen (not investigated; do not repeat as fact):** `ai.gov/ai-use-cases` redirected to si.gov ("America's Super Intelligence Initiatives"); a NIST IR 8596 page line mentions updating communications to the term "super intelligence".

**Out of scope here and not done:** no repo, accounts, or cloud resources created; nobody contacted; nothing posted; no legal review.
