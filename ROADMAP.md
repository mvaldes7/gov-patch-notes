# Roadmap

Every feature, bug fix and audit finding goes here with its status, in the same PR or before work starts, and is marked done when it ships. Source plan: `docs/scope.md` (the Researcher's scoping doc of Dec 3, 2026; section 3 is the v1 recommendation, section 4 the page and data model).

## Status legend

Statuses: **Planned**, **In progress**, **In review**, **Drafted**, **Done**, **Blocked**, **Dropped**.

Labels also used in the tables below, outside that list: **Open** and **Open (TODO)** (unverified links, L-2 and L-3), **Decided** (answered questions, OQ rows), **Not started** (a point-in-time note in the PR 2 log) and **Merged** (merged to `main` but not yet deployed). Several statuses carry a note after them, such as "(PR 1)", "(this PR)" or "live on production deploy ...". The note is kept as written.

"Done" means shipped. Nothing in this repo is deployed yet, so anything built in PR 1 is **In review** until it merges and Mike approves a deploy.

_Editor note (Dec 10, 2026): the sentence above dates from PR 1. PR 1 merged to `main` on Dec 4, 2026 (`30c4fde`) and its content has been live since the first production deploy, `7c739cfb` (SHA `723303e`, Dec 4, 2026, 8:34 AM PT). Rows whose status said "In review (PR 1)" were changed to Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) on Dec 10, 2026._

## Current state (Dec 20, 2026)

_Editor note: summary added in the reorganization. The source rows are named in each bullet._

- **Production:** Cloudflare Pages deployment `66099a60-771d-484d-b70d-8f328db8d8b1`, deployed Dec 20, 2026, 12:08 AM PT, commit `7cacafe4d6686509e79ec2483f243e089266d323` (main, PR #28), per the Cloudflare Pages API (checked Dec 20, 2026). **Rollback:** `353f3956-c82a-4239-89d0-80c1d368a14e` (commit `5b046e33cb28e798ec63c92f540ed42705516880`, PR #21). This deploy ships PRs #22 to #28, which merged to `main` between Dec 15 and Dec 20, 2026 (PT). `main` is at `7cacafe` (PR #28). See M3-16 and `DEPLOY.md`.
- **Shipped in that deploy:** PRs #22 to #28, including the CISA 2024-2025 draft rebuilt with the V6 protocol (V6-13, still draft), the `/series/` index page (M3-11), the REV-069 cleanup and CISA QA fixes (PR #27), and the IC3 2023-2025 QA cleanup (PR #28). The previous production deploy, `353f3956` (Dec 13, 2026), shipped V6-8, the IC3 2023-2024 comparison rebuilt with the protocol (see "V6 Semantic, topic-level comparative analysis"). The previous deploy `7e0a6cca` (Dec 11, 2026) shipped V6-7, and `a14d6b27` (Dec 10, 2026) shipped V6-2 to V6-6.
- **Shipped in PR 19 (merged as `63270f4`, live since deploy `c78642c0`, Dec 11, 2026):** V6-9 to V6-12, V3-6 and V2-12: Mike's IC3 packet-review revisions, the ATA open rows and six Our Takes, the ATA cleanup, the "Our Take" rename and the coverage badge colors.
- **Content status:** ATA 2025-2026 (V1-1, M2-1, reworked in V6-6, review fixes live in V6-7) is `reviewStatus: reviewed` and live. IC3 2023-2024, IC3 2024-2025 and CISA Year in Review 2024-2025 (V1-3, M2-3) are still `reviewStatus: draft`. The six Mike-approved Our Takes on the ATA page (V6-11, PR 19) are live on production (since deploy `c78642c0`). Our Takes need Mike's per-item approval (V3-3).
- **Next work named in the log:** the IC3 2024-2025 comparison was rebuilt with the V6 protocol in PR #20 (live since deploy `afd539df`, M3-14). The CISA Year in Review 2024-2025 comparison was rebuilt with the V6 protocol as a draft in PR #22, extended in PR #24 and dated in PR #26; it stays In review (V6-13, V1-3, M2-3) pending Mike's human review and any Our Take. Wave 2 candidates are planned, one new series in active review at a time (W2-7 to W2-15).

## Principles (from the scoping doc)

- The primary object is the **series**. Each series lists its **editions**, and each edition after the first gets a **change page** that compares it with the previous edition. Cross-agency comparison is the second layer.
- **Link out to the official PDFs. Do not host them.** Store the URL, fetch date and verification method. A hash and a Wayback link come with the extraction pipeline (V5).
- **Themes are plain topic names** (Ransomware, China, Critical infrastructure), not NIST CSF categories.
- **Impacts and risks have two parts**: what the report says (quoted, with a page), and Our Take (the tracker's own reading, labeled, Mike-approved before it publishes; renamed from "Tracker's reading" in V3-6).
- **Differences are questions, not conclusions.** No adjectives like "weakened". Neutral labels: structure, scope, vocabulary, numbers.
- **Never invent findings, numbers or quotes.** Nothing publishes until a person has checked every quote against the PDF page.

## Open questions for Mike (from `docs/scope.md` section 6)

| ID | Question | Status |
|---|---|---|
| OQ-1 | Launch subtopic: cyber threat landscape (recommended and approved as the v1 scope) | Decided: cyber threat picture |
| OQ-3 | Impacts and risks: two-part design with a human approval gate | Decided: two parts, readings need Mike's approval |
| OQ-4 | Host PDF copies or link out only | Decided: link out only |
| OQ-5 | Hours a week Mike can spend on the review gate (sets how many series we can track) | Decided (Dec 4, 2026, relayed by Product Lead): 2 to 3 hours a week |
| OQ-7 | Publish predicted release dates ("expected soon") or react only to real releases | Decided (Dec 4, 2026, relayed by Product Lead): no "expected soon" dates. React only to real releases |
| OQ-9 | Taxonomy seed | Decided: plain topics, not NIST CSF |
| OQ-10 | Keep telecom, spectrum and semiconductors in the long-term list or hold back until the cyber and AI v1 is live | Decided (Dec 4, 2026, relayed by Product Lead): later, not v1. Moved to X-3 |
| OQ-11 | License for the code (ER Atlas uses MIT) | Decided (Dec 4, 2026, relayed by Product Lead): leave the repo unlicensed while it is private. Decide before going public |

---

**Setup and scaffold (M0, M1, M1b)**

## M0 Setup

| ID | Task | Output | Status |
|---|---|---|---|
| M0-1 | Mike approves the project, a private repo and a free Cloudflare Pages project | Approval | Done (Dec 4, 2026): "Yes, have Builder create a private repo and a free Cloudflare Pages project for the tracker" |
| M0-2 | Mike names the project | Name | Done (Dec 4, 2026): "Lets go with Gov Patch Notes" |
| M0-3 | Create private repo `mvaldes7/gov-patch-notes`; README and `.gitignore` on `main` | Repo | Done (Dec 4, 2026) |
| M0-4 | Create free Cloudflare Pages project `gov-patch-notes` (direct upload, no Git, production branch `main`), with no deployment | Project at `gov-patch-notes.pages.dev` | Done (Dec 4, 2026, 7:40 AM PT). Zero deployments. See `DEPLOY.md` |
| M0-5 | AGENTS.md working rules, CLAUDE.md and `.cursor/rules` pointers; ROADMAP.md; DEPLOY.md; scoping doc copied to `docs/scope.md` | Docs | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M0-6 | Single-PR roadmap and deploy-log workflow: completed items are marked Done directly in the feature PR's `ROADMAP.md` instead of `In review (this PR)` followed by a second PR, so merging syncs Plane to Done; production deploy-log entries are folded into the next regular PR instead of a standalone deploy-log PR after every deploy; never open a second follow-up PR just to flip statuses or log a deploy | `AGENTS.md` | Done (this PR, docs only). Mike: "just go ahead and create a PR to update all the projects now" (Dec 19, 2026, relayed by Product Lead) |

## M1 Scaffold (PR 1)

| ID | Task | Output | Status |
|---|---|---|---|
| M1-1 | Next.js, TypeScript, static export, pnpm, same stack as `bay-area-er-atlas` | App skeleton | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-2 | Typed content schema: series, edition, change page, themes, source links with verification date, `todos` | `src/content/types.ts` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-3 | Route structure: `/` home list of series, `/series/[series]/`, `/series/[series]/[edition]/`, plus `/themes/`, `/themes/[theme]/`, `/methodology/`, 404 | Pages | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-4 | Placeholder sample content for the four v1 series and eight editions, clearly marked, no invented findings | `src/content/sample.ts` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-5 | `reading.approved` gate: unapproved readings do not render and their text is not in `out/` | `publishableReading`, unit and Playwright tests | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-6 | Content validation: official hosts only, https, a quote and page for any non-placeholder item, no NIST CSF theme names, every edition with a previous edition has a change page | `pnpm content:check` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-7 | GitHub Actions CI: lint, typecheck, unit tests, content check, build, Playwright with axe | `.github/workflows/ci.yml` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| M1-8 | UI pass with web-interface-guidelines and make-interfaces-feel-better; 44px hit areas, light only, no emojis, no motion libraries, no paid fonts | UI | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |

## M1b Design port and executive summary (PR 2)

Source: the approved mockup (Mike: "I like this. And I agree, there should be an executive summary or 3 block top changes from an individual report."). **No document review is part of this PR.** No report PDF was opened, and every title, summary, quote, page and number added here is labeled example text.

| ID | Task | Output | Status |
|---|---|---|---|
| D-1 | Port the approved mockup's CSS, tokens and layout: header, breadcrumbs, legend, edition timeline, Changed/Added/Dropped blocks, themes page, independence strip | `src/app/globals.css`, `src/components/*` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-2 | Two-part impacts and risks card in two states: approved (both parts) and awaiting approval (state only, reading text never rendered) | `ChangeBlocks.tsx`; the unchanged `publishableReading` gate and the `out/` grep test | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-3 | Sticky "On this page" nav on wide screens, dropdown on narrow screens, with scrollspy | `OnThisPage.tsx` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-4 | Executive summary at the top of each change page: up to 3 "Top changes" blocks (kind, title, text, anchor to the detail) plus an optional one-line `summary` | `ChangePage.topChanges`, `ChangePage.summary`, `ExecutiveSummary.tsx` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-5 | `pnpm content:check` fails on more than 3 Top changes blocks, on a missing or broken anchor, and on non-example text on a placeholder page | `validateCorpus`, `runContentCheck`, unit tests | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-6 | Fonts decision: self-host Public Sans (variable) and Source Serif, both SIL OFL 1.1 (free, redistribution allowed). Licenses ship in `public/fonts/`; the CSS keeps a system-font fallback. If a font is ever swapped for a paid or unclear one, fall back to the system stack | `public/fonts/`, `public/fonts/README.md` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-7 | Side-by-side screenshots, mockup and app, at 1280 and 390 widths, committed in the repo | `docs/design-shots/` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-8 | Unit and Playwright tests for the Top changes cap, anchors, sticky nav, approved and awaiting states, fonts and reduced motion | `tests/` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-9 | Theme list: Telecommunications dropped from the v1 topic list (matches X-3); "Later" strip on `/themes/` lists it with Spectrum, Semiconductors and AI governance | `themes.ts` | Done (live Dec 4, 2026, production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`) |
| D-10 | **Doc review of the real reports** (read the PDFs, replace example text with checked quotes, pages and numbers, then Mike approves each reading). Not part of PR 2 | M2 content | In progress (Dec 4, 2026): ATA 2025-2026 draft is live on production deploy `4a5d5d00` (`reviewStatus: draft`). Further source review remains. No tracker reading is published. Other series stay placeholders. |
| D-11 | Mockup items left out because they point nowhere yet: Corrections, Atom feed, Report a correction, All editions (links were dead `#`) | Follow-up | Planned. Add when those pages exist |
| D-12 | Small labels use CSS uppercase on sentence-case source text (kept from the mockup; source text stays sentence case) | House-rule exception | Done (decided Dec 4, 2026). Mike: "Keep the small labels in all caps as an exception". Source text stays sentence case; CSS may uppercase small labels (tags, eyebrows, table headers). Live on production deploy `7c739cfb-fa3d-4417-b301-d2939cd686dd`. |

---

**Site features and pipelines (V2 to V6)**

## V2 Series, edition and change-page structure

| ID | Task | Output | Status |
|---|---|---|---|
| V2-1 | Home: list of series with publisher, cadence, edition links, topics (scoping doc `/` and `/series`, merged for v1) | `/` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`). "What's new" feed and last-checked time planned (V2-7). No "expected soon" dates |
| V2-2 | Series page: edition timeline with date, page count, baseline flag, source links; gaps shown explicitly (for example ATA has no 2020 edition) | `/series/[series]/` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`). Gaps and the "what stayed constant" panel planned |
| V2-3 | Change page: edition compared with the previous edition. Blocks: Changed, Added, Dropped (question-framed), Impacts and risks (two parts), topics, review status | `/series/[series]/[edition]/` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) with placeholder items only |
| V2-4 | Baseline edition page (first edition in a series) | Same route | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| V2-5 | Numbers table on change pages (for example IC3 complaints and losses year over year), with provenance label ("victim-reported") | Table | Planned. Numbers come from deterministic extraction, never an LLM |
| V2-6 | Source viewer metadata: final URL, fetch date, SHA-256, Wayback link, license note, link to the original PDF (`#page=N` for PDFs, text fragment for HTML) | `/series/[series]/[edition]/source/` | Planned |
| V2-7 | Home "What's new" feed and last-checked time. No "expected soon" dates or predicted release list (OQ-7 decided) | Home sections | Planned for the feed and last-checked time. The "expected soon" watchlist is Dropped (Dec 4, 2026, relayed by Product Lead) |
| V2-8 | Superseded and rescinded banners: edition `status` (active, superseded, rescinded, draft) and `superseded_by` | Schema and UI | Planned |
| V2-9 | Atom feed `/feed.xml` of new edition summaries | Feed | Planned |
| V2-10 | Public corrections log `/changelog/` | Page | Planned |
| V2-11 | Pair view `/compare` for any two editions | Page | Planned (later) |
| V2-12 | Topic coverage badges on every comparison page match the homepage example: Changed ochre, Added green, Dropped red, No material change neutral gray, and an Open row shown as an outlined flag so it is not confused with Changed. Text labels stay on every badge, so color is never the only cue | `CoverageSection` in `src/components/ChangeBlocks.tsx`, `src/app/globals.css`, unit tests | Done (PR #19, merged as 63270f4, live on deploy c78642c0). UI change: the web-interface-guidelines and make-interfaces-feel-better skills were applied; no new motion, fonts or libraries |

## V3 Impacts and risks: two parts, with an approval gate

| ID | Task | Output | Status |
|---|---|---|---|
| V3-1 | Part one, **"Stated by the source"**: impacts and risks the document itself states, each with an exact quote and page | `ChangePage.stated` | Done (PR 1: schema and UI, live Dec 4; sample list is empty) |
| V3-2 | Part two, **"Our Take"** (shown as "Tracker's reading" until V3-6): the tracker's own inference, visually distinct, labeled as not the agency's view | `ChangePage.reading` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| V3-3 | **Mike approves every reading before it publishes.** A reading renders only when `reading.approved` is true with `approvedBy` and `approvedOn`; otherwise the page shows only that a reading is waiting, never its text | `publishableReading`, unit tests, Playwright test that greps `out/` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| V3-4 | Human review gate for the whole page: every quote checked against the PDF page, every number checked, every "dropped" item re-searched for synonyms. `reviewStatus`: placeholder, draft, reviewed | Process and schema field | Done (PR 1: field and validation, live Dec 4); process In progress: first full pass was Mike's card-by-card review of the ATA page (Dec 10-11, 2026). Absence-check rule added to `AGENTS.md` (V6-7, live on deploy `7e0a6cca`): search a copy with a full text layer or OCR, and record which pages were searchable |
| V3-5 | Review log: who approved what and when (`approvedBy`, `approvedOn`; reviewer date per page) | Schema | Planned |
| V3-6 | Rename the user-facing label "Tracker's reading" to **"Our Take"**: homepage example block and explainer, methodology page, the impacts and risks heading and explainer, the end-to-end test, and the `AGENTS.md` and docs wording. The `reading` field, `publishableReading` and the approval gate are unchanged, and a take stays hidden until it is approved (Mike, Dec 11, 2026: "this PR should also address the homepage's example block because it still says Tracker's reading", relayed by Product Lead) | `src/app/page.tsx`, `src/app/methodology/page.tsx`, `src/components/ChangeBlocks.tsx`, `AGENTS.md`, `docs/`, tests | Done (PR #19, merged as 63270f4, live on deploy c78642c0) |

## V4 Topics (themes)

Plain topic names, not NIST CSF functions. Starting list: Ransomware, China, Russia, Iran, North Korea, Critical infrastructure, Artificial intelligence, Quantum computing, Fraud and scams, Federal cyber policy. Telecommunications is held for later (X-3).

| ID | Task | Output | Status |
|---|---|---|---|
| V4-1 | Seed the topic list and tag series and change pages | `src/content/themes.ts` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`). Series tags are the tracker's own and shown as placeholders until confirmed against the reports |
| V4-2 | `/themes/` index and `/themes/[theme]/` listing series tagged with a topic | Pages | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| V4-3 | Guard: a validation fails if a theme is named after a NIST CSF function | `validateCorpus` | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| V4-4 | Synonym and alias map ("Department of Defense" and "Department of War", "AI" and "artificial intelligence"); version the topic list | Data | Planned |
| V4-5 | Layer 2, cross-agency view per topic: who says what, grouped by year, labeled agree, diverge or different scope | `/themes/[theme]/` | Planned (after the YoY layer is live) |

## V5 Extraction and verification pipeline (after the scaffold)

| ID | Task | Output | Status |
|---|---|---|---|
| V5-1 | Fetch and snapshot: store SHA-256 and fetch date; keep a Wayback link; prefer a mirror for hosts that block automated fetches (`dni.gov`, `intelligence.gov` and others return 403 to curl) | Script | Planned |
| V5-2 | Per-page text extraction (`pdftotext`) storing both the PDF page index and the printed page marker | Script | Planned |
| V5-3 | Claim and theme extraction with an exact quote required for every claim | Script | Planned |
| V5-4 | Deterministic quote check: each quote must be an exact substring of the normalized page text, or it is rejected. Pure code | Script and tests | Planned |
| V5-5 | Deterministic edition-to-edition diff first (headings, sentences, extracted numbers); a model labels and summarizes but does not invent the diff | Script | Planned |
| V5-6 | Export reviewed content to `data/*.json`; the site reads JSON at build time. Optional local authoring in SQL Server (SSMS) | Export | Planned (open question OQ-9) (reference to OQ-9 looks wrong, since OQ-9 is the taxonomy seed; needs Mike's check) |
| V5-7 | Daily GitHub Actions poll for new editions that opens a PR for human review. Needs Mike's OK (new automation) | Workflow | Planned |

## V6 Semantic, topic-level comparative analysis

This work establishes a platform-independent standard for AI-assisted and human comparative analysis. It supplements the extraction pipeline (V5): deterministic tools can locate and validate evidence, but semantic matching and assessment of substantive change require full-document review and human verification.

| ID | Task | Output | Status |
|---|---|---|---|
| V6-1 | Define cross-platform agent instructions for comparative analysis: semantic topic matching, explicit change dimensions, evidence rules, neutral classifications, coverage audit and completion criteria | `AGENTS.md` | Done (Dec 8, 2026): merged to main as `b2e9e4a` (PR #12) |
| V6-2 | Keep the three-item executive summary separate from the uncapped detailed findings inventory; ensure UI and content handling support a dozen-plus findings when warranted | Schema, validation, rendering and tests | Done (Dec 10, 2026): merged to main as `e8de561` (PR #14); live on production deploy `a14d6b27`. The executive summary stays capped at three, the detailed inventory is uncapped and the ATA page carries 20 changed, 8 added and 4 dropped findings |
| V6-3 | Add a structured topic coverage audit to each comparison, including topics present in both editions, added, removed, unchanged, structural-only, not found and not applicable | Comparison data model and review output | Done (Dec 10, 2026): merged to main as `e8de561` (PR #14); live on production deploy `a14d6b27`. `CoverageEntry` in `src/content/types.ts`, rendered as a Topic coverage table, full audit in `docs/reviews/odni-ata-2026-review.md` |
| V6-4 | Extend finding data to capture canonical topic/subtopic, change dimension, previous/current assessments, paired evidence, significance, reviewer notes and review status | `src/content/types.ts` and content corpus | Done (Dec 10, 2026): merged to main as `e8de561` (PR #14); live on production deploy `a14d6b27` |
| V6-5 | Add quality checks for evidence on both sides, duplicate/overlapping findings, semantic added/dropped review, comparable numeric definitions and topic coverage; retain human review for absence claims | `validateCorpus`, `pnpm content:check`, tests | Done (Dec 10, 2026): merged to main as `e8de561` (PR #14); live on production deploy `a14d6b27`. 12 new checks in `validateCorpus`, covered by unit tests |
| V6-6 | Rework the ATA 2025–2026 comparison using the new protocol; identify all supported substantive changes and distinguish them from structure-only changes | M2-1 change page and coverage audit | Done (Dec 10, 2026): merged to main as `e8de561` (PR #14); live on production deploy `a14d6b27`. 27 substantive findings (15 changed, 8 added, 4 dropped) and 5 structural findings, each with paired evidence and a page; page stays `draft` and readings stay unpublished |
| V6-7 | Apply Mike's card-by-card review of the ATA 2025–2026 page: widen the changed-5 quote and reframe it, reclassify added-4 (now changed-21) and dropped-3 (now changed-22) as changes, normalize quote marks, cite the Senate copy where the dni.gov page has no text layer, add the absence-check rule to `AGENTS.md`, and set the page to `reviewed` | `src/content/sample.ts`, `AGENTS.md`, `docs/reviews/odni-ata-2026-review.md`, tests | Done (Dec 11, 2026): merged to main as `9348d87` (PR #16); live on production deploy `7e0a6cca` (M3-10). 33 cards reviewed: 30 approved, 3 flagged. Final counts: 27 substantive findings (17 changed, 7 added, 3 dropped) and 5 structural findings. The ATA page is `reviewed`; tracker readings stay unpublished Page-reference follow-up (Dec 11, 2026, Mike: "Cite p. 20 and fix changed-19's pages too"): the 2025 "WMD" quote in changed-20 now cites p. 20, the Russia WMD subsection heading, and its coverage row matches; changed-19 now says the 2025 Other Transnational Criminals subsection runs from p. 7 to p. 8, with migration discussed on p. 8. |
| V6-8 | Rebuild the IC3 2023–2024 comparison with the protocol: topic-level review of both editions, all 26 crime types accounted for, explicit dimensions and paired evidence, full coverage audit, and correction of the ransomware figures and page references in the earlier draft | M2-2 change page, `docs/reviews/ic3-2023-2024-review.md`, `docs/reviews/ic3-2023-2024-review-source.md`, `docs/reviews/ic3-2023-2024-audit.md`, `docs/reviews/ic3-2023-2024-quote-check.txt`, `scripts/verify-quotes/`, tests | Done (Dec 11, 2026): merged to main as `5fce254` (PR #18); live on production deploy `89b1c07b` (M3-12). 14 substantive and 6 structural findings as merged (V6-9 later removes changed-17), each with paired quotes checked against the PDFs; 41 coverage rows, none reviewed yet. Corrects three defects in the earlier draft: the Overpayment row quoted as ransomware, the 2024 ransomware loss cited as p. 9 instead of p. 10, and a spliced 2023 ransomware narrative cited as p. 13 instead of p. 3. The page stays `draft` and no tracker reading is drafted. The source review is kept in `docs/reviews/ic3-2023-2024-review-source.md`, the audit of it in `docs/reviews/ic3-2023-2024-audit.md`, and the quote verification run in `docs/reviews/ic3-2023-2024-quote-check.txt`; `scripts/verify-quotes/` re-runs that check against the official PDFs. Deployed in M3-12. QA-review fixes (Dec 11, 2026; Mike: "yes", relayed by Product Lead, to Product Lead's recommendation to have Builder fix all of it on the PR branch): changed-3 no longer says the 47 percent fails to reconcile (it matches $3.96 billion to $5.8 billion); changed-10 keeps BEC second in the loss table in both editions; changed-13 no longer calls the introduction's 9 percent a discrepancy; changed-17 records its absence check; each compared pair in changed-2 to changed-13 quotes both the complaint count and the loss figure, plus the 2023 introduction's ransomware figures; absence wording is "not found by text match"; wording is neutral in changed-4 and changed-13; page-specific unit and end-to-end tests are added (79 unit tests, 88 end-to-end runs); the false "now uses" claim in the source review is marked corrected. Second follow-up (Dec 11, 2026; Mike: "Have Builder fix the 4 small items first, then ask me to merge", relayed by Product Lead): changed-15's numericNote and significance now say the equivalent aggregate was not found by text match in the 2023 report; changed-20 now quotes the 2024 descriptor loss $9,322,335,911 from p. 10; changed-12 "wrong picture" and changed-16 "would be wrong" are neutral; the audit doc's "The one absence" is corrected to the four recorded checks |
| V6-9 | Apply Mike's IC3 2023–2024 packet review (Dec 11, 2026, 3:38 PM to 4:12 PM PT): remove changed-17 and keep its coverage row; keep changed-20 reworded to say one descriptor was dropped; asterisk footnotes on every calculation we made (changed-1, changed-3, changed-4, changed-13, changed-20 and their coverage rows); direct quotes for the crypto figures; only 2024 figures in the 2024 extracts; the 33 percent worded as the graphic words it; changed-14, changed-15, changed-16, changed-18 and changed-19 fixes; no 66 percent question; the two editions' release dates; each 2023 figure shown beside its 2024 pair | `src/content/sample.ts`, `src/content/types.ts`, `src/components/ChangeBlocks.tsx`, `src/components/QuoteBlock.tsx`, `scripts/verify-quotes/`, `docs/reviews/ic3-2023-2024-review.md`, `-audit.md`, `-quote-check.txt`, tests | Done (PR #19, merged as 63270f4, live on deploy c78642c0). The page now has 19 findings (14 substantive, 5 structural; changed-17 is retired and its id is not reused) and stays `reviewStatus: draft`: no coverage row is reviewed and no Our Take is drafted for IC3. 80 quotes on the page, 87 across both IC3 pages verified against the official PDFs, plus one image-text quote a person checks on the rendered page. Approval: "changed-17: Remove the card, keep a coverage row", "changed-20: Keep it, reworded to say one descriptor was dropped", "Asterisk: On every calculation we did, crypto and the 3 others" (Mike, Dec 11, 2026, 4:04 PM PT) and "Yes, open the PR with this scope (no merge, no deploy)" (Dec 11, 2026, 4:17 PM PT, relayed by Product Lead) |
| V6-10 | Write up the seven ATA 2025–2026 coverage rows that had no finding, and record the three dropped findings as reviewed: changed-23 (Iran and the region), changed-24 (Syria, HAMAS and Hizballah), added-9 (Europe), changed-25 (Africa, filed as a change because both editions cover it), added-10 (India-Pakistan), added-11 (Western Hemisphere), and a no-material-change row for Iran's internal fragility; dropped-1, dropped-2 and dropped-4 rows set to reviewed | `src/content/sample.ts`, `docs/reviews/odni-ata-2026-review.md`, tests | Done (PR #19, merged as 63270f4, live on deploy c78642c0). All rows and findings approved by Mike (Dec 11, 2026, 3:06 PM PT picks, relayed by Product Lead). The ATA page now has 38 findings: 33 substantive (20 changed, 10 added, 3 dropped) and 5 structural, no open coverage row, and 105 quotes that all match their cited pages. New findings keep `findingStatus: "draft"`, like the existing 32 |
| V6-11 | Publish six ATA Our Takes (impacts-1 to impacts-6), each approved by Mike: impacts-1 with the approved wording and the p. 13 "CRQC could break..." quote, impacts-2 with the alternative wording, impacts-3 to impacts-5 with the primary wording, impacts-6 with the reworked text | `src/content/sample.ts`, tests | Done (PR #19, merged as 63270f4, live on deploy c78642c0). Each take carries `approved: true`, `approvedBy: "Mike Valdes"` and `approvedOn: 2026-12-11` (Mike, Dec 11, 2026: "Approve alternative", "Approve", "Approve this wording"; 1:26 PM and 3:39 PM PT, relayed by Product Lead). IC3 and CISA stay without takes. Per-item approval (V3-3) is unchanged |
| V6-12 | ATA cleanup from the Our Take review: four coverage-row page fixes, the changed-22 quote cited to the Senate copy ("mirror", p. 21), the stale "A person should confirm..." lines removed from dropped-1, dropped-2 and dropped-4 and from the review doc's "Dropped, pending review", flat absence wording on dropped-1 and dropped-4 changed to "not found by text match", unit tests and doc counts updated | `src/content/sample.ts`, `docs/reviews/odni-ata-2026-review.md`, tests | Done (PR #19, merged as 63270f4, live on deploy c78642c0). `findingStatus` stays `draft` on the 32 existing ATA findings (and the six new ones). Follow-up (Dec 11, 2026, Product Lead: the approved cleanup covers the flat absence wording on dropped-1 and dropped-4): dropped-1's numericNote now says a comparable figure was not found by text match in the 2026 report, and dropped-4's significance says a statement that health and genetic data are a national strategic resource was not found by text match in the 2026 report; both rest on the absence checks already recorded in the reviewer notes |
| V6-13 | Rebuild the CISA Year in Review 2024–2025 comparison with the V6 protocol: map both complete HTML editions, distinguish section structure from substantive change, add paired or section evidence and a coverage audit, and keep every finding and coverage row draft pending human review | `src/content/sample.ts`, `docs/reviews/cisa-2024-2025-review.md`, tests | In review (draft pending Mike's human review and Our Takes). Dec 15, 2026: In progress: source review is begun, with the official 2024 and 2025 HTML pages fetched and the 2025 release notice confirmed. Nine draft findings are recorded; publication dates and linked-page coverage remain open, no Our Take is drafted, and no finding or coverage row is human-reviewed. Dec 16, 2026 (branch `content/cisa-2024-2025-added-dropped`, Mike: "Have Builder check linked 2025 CISA pages and 2024 release date, add the missing Added and Dropped findings from the 6 unwritten topics, and open a PR before my review", relayed by Product Lead): In review (this PR). The six unwritten coverage topics are written up and the page now has 19 draft findings: 11 Changed, 4 Added (unmanned aircraft systems, incident response tools, industry engagement, modernization) and 4 Dropped (pre-ransomware notifications, election security, CISA Live!, Secure Our World), each Dropped item a question worded "not found by text match". Absence checks cover the 2025 page and its 38 linked cisa.gov pages, with search terms and the fetch date recorded in the review doc. The 2024 release date is confirmed as December 16, 2024 from a CISA press release, and both editions now carry their release-notice source. All 42 quotes were re-checked against the fetched HTML and 13 existing quotes were trimmed to the exact source text. No Our Take is drafted, `reviewStatus` stays draft and every coverage row stays `reviewed: false` Dec 16, 2026: PR #24 merged; PR #26 (L-2) recorded the publication dates. Dec 19, 2026 (this PR): QA fixes and Mike's three CISA decisions applied (see "REV-069 pre-deploy cleanup, CISA QA fixes and the single-PR workflow (Dec 19, 2026)"); still draft, every coverage row `reviewed: false`, no Our Take |

### Acceptance criteria

- A comparison is built from the substance of both complete editions, not a literal text diff or headings-only review.
- Topic matching is semantic and accounts for aliases, renamed actors, relocated sections and changed terminology.
- Each material finding identifies the topic and the specific assessment dimension that changed.
- Twelve or more distinct detailed findings are expected when supported by the source pair; this is not a quota and no unsupported or artificially split findings are allowed.
- The three-item executive summary remains a ranked synopsis, not a cap on detailed findings.
- Topics with no material change are accounted for in the coverage audit rather than silently omitted.
- Added and dropped claims are checked across the full documents; keyword absence alone cannot establish removal.
- Every published claim has verified evidence and page/section references; both editions are cited for comparisons wherever relevant.
- The report's uncertainty, confidence, definitions, time windows and scope limitations are preserved.
- Human review and the existing approval gate remain mandatory. No deployment or production change is included in this work.

---

**Content: v1 series and change pages (V1, M2)**

## V1 plan: the cyber threat picture, as 4 pairs

Subtopic: **Cyber threat landscape and national posture**, with the AI and quantum thread running through it. Four series, each tracked as a pair of editions (8 documents). Source: `docs/scope.md` section 3.

Link status key: **Verified** means the URL was fetched on Dec 4, 2026 and loaded with the expected title or page count. Only verified links are in the site.

| ID | Pair | Why it is in | Editions and links | Link status | Status |
|---|---|---|---|---|---|
| V1-1 | **ODNI Annual Threat Assessment, 2025 to 2026** | Flagship. Annual, March, statutory. Strong "added and dropped" signal. Unclassified public version of a classified assessment. | 2025: official ODNI archive PDF (`archive.dni.gov`) and (if still linked) Senate copy. 2026: official ODNI PDF (`dni.gov`) and Senate copy | 2026 official: Verified (`fetch-tool`, `verifiedOn` 2026-12-04). 2025 official: Verified (`curl`, `archive.dni.gov`, `verifiedOn` 2026-12-04). Senate 2026 copy Verified | Done (same live reviewed page as M2-1: reviewed and live on deploy `c78642c0` / current prod `353f3956`: `reviewStatus: reviewed`, 38 findings, all 60 coverage rows reviewed, 6 approved Our Takes) |
| V1-2 | **FBI IC3 Internet Crime Report, 2023 to 2025** | Cleanest quantitative year-over-year series. Victim-submitted, self-reported data. | 2023: `2023_IC3Report.pdf`; 2024: `2024_IC3Report.pdf`; 2025: `2025_IC3Report.pdf` | Verified official PDFs | In review: 2023-2024 and 2024-2025 change-page drafts added; Dec 19, 2026 (this PR): QA cleanup of both IC3 drafts applied; draft pending Mike's human review and Our Takes |
| V1-3 | **CISA Year in Review, 2024 to 2025** | How the agency describes itself. Web pages only, so no page numbers: cite by heading and a text fragment. | `cisa.gov/about/2024YIR`, `cisa.gov/about/2025YIR` | Verified (HTML). Publication dates: 2024 December 16, 2024 and 2025 February 11, 2026 (CISA press releases, L-2) | In review: 2024-2025 change-page draft rebuilt with the V6 protocol (PR #22, PR #24, PR #26); draft pending Mike's human review and Our Takes |
| V1-4 | **2023 National Cybersecurity Strategy to the Mar 2026 Cyber Strategy** | Not annual, but the highest-interest edition-to-edition comparison. 39 pages in 2023, 7 pages in 2026. | 2023: White House archive PDF. 2026: `whitehouse.gov` PDF "President Trump's Cyber Strategy for America" | Verified | Planned (same) |
| V1-5 | Hero pair: lead the launch with ATA 2025 to 2026 (the scoping doc's worked example found a real structure change and a dropped-term text match) | Most shareable first change page | Same as V1-1 | n/a | Done (live homepage CTA links directly to `/series/odni-ata/2026/`) |
| V1-6 | Neutral comparability note on each pair: ATA = threat assessment, IC3 = complaint counts, CISA = agency scorecard, strategy = policy statement. They overlap on topics, not scope | Honest framing | Methodology page | n/a | Planned (stub on `/methodology/` in PR 1) |

### Unverified or open links (also marked `TODO` in `src/content/sample.ts`)

| ID | Item | Status |
|---|---|---|
| L-1 | Official ODNI URL for the 2025 ATA | Done (PR #4, live on deploy `4a5d5d00`). Content uses `https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2025-Unclassified-Report.pdf` (`kind: official`, `verifiedVia: curl`, `verifiedOn: 2026-12-04`). The 2025 edition `todos` array is empty. |
| L-2 | Publication dates for IC3 2024 and 2025 and CISA Year in Review 2024 and 2025 (scoping doc gives dates from search snippets only) | Done (this PR, GPN-31). All four dates re-verified from official .gov pages fetched Dec 16, 2026, and each edition in `src/content/sample.ts` carries its `publishedLabel` and links its release notice: IC3 2024 report, April 23, 2025 (FBI press release "FBI Releases Annual Internet Crime Report", dated "April 23, 2025": https://www.fbi.gov/news/press-releases/fbi-releases-annual-internet-crime-report); IC3 2025 report, April 6, 2026 (FBI press release "Cryptocurrency and AI Scams Bilk Americans of Billions", dated "April 6, 2026": https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions); CISA Year in Review 2024, December 16, 2024 (CISA press release marked "Released December 16, 2024": https://www.cisa.gov/news-events/news/2024-year-review-highlights-cisas-achievements-reducing-risk-and-building-resilience-cybersecurity); CISA Year in Review 2025, February 11, 2026 (CISA press release marked "Released February 11, 2026": https://www.cisa.gov/news-events/news/cisas-2025-year-review-driving-security-and-resilience-across-critical-infrastructure). The IC3 2023 report was released March 6, 2024 (IC3 notice I-031824-PSA). Earlier IC3 part recorded in PR #21; CISA dates recorded in PR #24. Mike: "start and complete GPN-31" (Dec 16, 2026, relayed by Product Lead). Done on merge |
| L-3 | Series index pages (ODNI `intelligence.gov/annual-threat-assessment` blocks curl and was not loaded; IC3 and CISA indexes not recorded). No index URLs are on the site | Open |
| L-4 | Wayback Machine links for every edition | Planned (V5) |

## M2 Content

| ID | Task | Output | Status |
|---|---|---|---|
| M2-1 | First real change page: ATA 2025 to 2026 | Change page | Done (reviewed and live on deploy `c78642c0` / current prod `353f3956`: `reviewStatus: reviewed`, 38 findings, all 60 coverage rows reviewed, 6 approved Our Takes) |
| M2-2 | IC3 2023 to 2025 | Change pages | In progress (Dec 8, 2026): drafts cover 2023-2024 and 2024-2025 headline totals, investment fraud, ransomware and the 2025 AI section; release dates are recorded (L-2); readings remain. As of Dec 11, 2026 (V6-8): the 2023-2024 page is rebuilt with the comparative analysis protocol — 14 substantive and 6 structural findings as merged in PR #18 (19 findings, 14 substantive and 5 structural, after changed-17 was removed in V6-9), 41 coverage rows, every quote and page checked against the official PDFs (both halves of each compared pair are quoted; 78 quotes verified), and the review output in `docs/reviews/ic3-2023-2024-review.md`. The page stays `reviewStatus: draft`; no coverage row is reviewed and no tracker reading is drafted. Live on deploy `89b1c07b` (M3-12) as the PR #18 version. In review (PR 19, V6-9): 19 findings (14 substantive, 5 structural) after Mike's packet review; the page stays `draft`, with no Our Take. Dec 12, 2026: the 2024-2025 page (`fbi-ic3-2025`) is rebuilt with the V6 comparative analysis protocol on branch `feature/ic3-2024-2025-review` — 20 findings (14 substantive, 6 structural), 23 coverage rows (all `reviewed: false`), AI section reclassified from `added-1` to structural `changed-16`, Personal Data Breach corrected from `$512,146,819` (`Other`) to `$1,314,923,988`, C-02 verified (1 complaint / $149,200 shift between pp. 45–46 and pp. 47–48), 149/149 IC3 quotes verified by `scripts/verify-quotes/verify_ic3_quotes.py`, and review output in `docs/reviews/fbi-ic3-2025-review.md`. Stays `reviewStatus: draft` with no Our Take until Mike reviews Dec 12, 2026: the 20 `quoteLayout: "rows"` lines on the 2024-2025 findings were removed so that page uses the default quote layout; rows stay on IC3 2023-2024 only (Mike: "Delete the 20 and push the pr", relayed by Product Lead). Dec 19, 2026: In review (this PR): QA Release Bot's IC3 2023-2025 QA cleanup applied with Mike's three decisions; both pages stay draft, no coverage row reviewed, no Our Take, pending Mike's human review and Our Takes. |
| M2-3 | CISA Year in Review 2024 to 2025 | Change page | In progress (Dec 8, 2026): initial draft covers report structure, vulnerability disclosure and operational response metrics; publication dates are recorded (L-2); reading review remains. Dec 15, 2026: source review began under V6-13; official HTML copies are recorded locally for review, nine draft findings are in the content corpus and no finding or coverage row is human-reviewed. Dec 16, 2026: In review (PR #24, V6-13): 11 Changed, 4 Added and 4 Dropped draft findings; 2024 release date confirmed (December 16, 2024, CISA press release); still draft, no coverage row human-reviewed, no Our Take Dec 19, 2026 (this PR): still In review, draft pending Mike's human review and Our Takes; dropped-3 moved to the coverage audit only, so the page has 18 draft findings (11 Changed, 4 Added, 3 Dropped; 11 substantive, 7 structural) and 22 coverage rows, none reviewed, no Our Take |
| M2-4 | 2023 National Cybersecurity Strategy to Mar 2026 Cyber Strategy | Change page | Planned |
| M2-5 | Methodology page, full version (verification, human gate, limits, corrections policy, license and attribution) | `/methodology/` | Planned (stub in PR 1) |
| M2-6 | Per-source terms pass before quoting at length (agency seals excluded; third-party material in reports; USCC terms page not found) | Notes | Planned |

## Later: more series and wave 2

| ID | Task | Status |
|---|---|---|
| X-1 | Keep GAO High-Risk List as a separate candidate for a later wave; assess its release-cycle comparability before scheduling | Planned |
| X-2 | Wave 2, AI governance: ATA 2026 AI and quantum section, IC3 2025 AI section, NIST AI RMF and AI 100-2, the AI Action Plan with the EO supersession timeline, GAO and CRS items, Federal AI Use Case Inventory. NITRD, NQI and NAIAC are tracked in the candidate plan below | Planned |
| X-3 | Telecom, spectrum and semiconductors: FCC Section 706, FCC Communications Marketplace Report, NTIA Internet Use Survey, BIS semiconductor and export-control rules. Held back from v1 | Planned (Dec 4, 2026, relayed by Product Lead: later, not v1) |

## Wave 2 candidate series: research and staged rollout

The candidates below are a research-backed expansion pool, not simultaneous commitments. W2-14 and W2-15 were added on Dec 16, 2026 at Mike's request, with a focus on tech rather than national security; they are not yet ranked against W2-1 to W2-6. The order reflects fit with the cyber threat picture and the AI/quantum thread, confidence that comparable source editions exist, and the review burden. Keep the active queue to **one new series at a time** while the v1 comparisons and approval gate remain in progress; the standing review capacity is 2–3 hours per week (OQ-5). Do not create placeholder change pages or claim an edition pair is complete until both source documents and their scope are verified.

| ID | Candidate and publisher | Editions / cadence and source status | Comparison focus and caveats | Priority / status |
|---|---|---|---|---|
| W2-1 | **DHS Homeland Threat Assessment** (DHS Office of Intelligence and Analysis) | Annual assessment of the most direct homeland threats over the next fiscal year. Official 2024 edition is available through GovInfo: [Homeland Threat Assessment 2024](https://www.govinfo.gov/content/pkg/GOVPUB-HS-PURL-gpo255007/pdf/GOVPUB-HS-PURL-gpo255007.pdf). Official DHS 2025 PDF: [Homeland Threat Assessment 2025](https://www.dhs.gov/sites/default/files/2024-10/24_0930_ia_24-320-ia-publication-2025-hta-final-30sep24-508.pdf). Confirm whether a 2026 edition exists and locate the authoritative index before selecting the next pair. | Start with 2024–2025 after a scope check; then add 2025–2026 only if the latter is published. Compare terrorism and targeted violence, border and immigration security, TCOs, nation-state threats, cyber and critical infrastructure, economic security, and cross-cutting technology. Treat the assessment as a DHS mission-focused threat picture, not a substitute for the IC-wide ATA; fiscal-year outlook and election-cycle context can affect comparability. | **1 — High fit; Planned.** Best next threat-assessment series after v1. |
| W2-2 | **U.S.-China Economic and Security Review Commission Annual Report** (USCC) | Statutorily recurring annual report to Congress. Official archive lists 2024, 2025 and 2026 editions: [Annual Reports](https://www.uscc.gov/annual-reports). The 2026 report is dated Nov. 18, 2026 and provides chapter-level PDFs. | Compare 2025–2026 first. Track changes in strategic assessment, trade and economic coercion, military/security posture, Taiwan, technology competition (AI, semiconductors, data, quantum where covered), supply chains, and recommendations to Congress. Separate recurring “year in review” material from rotating deep-dive chapters; do not treat a new chapter topic alone as a newly emerged threat. | **2 — High fit; Planned.** Strong annual source and high relevance to China/technology themes. |
| W2-3 | **NITRD Program Supplement to the President’s Budget** (NSTC/NITRD; recent editions also include the National AI Initiative Office) | Annual budget supplement. Official FY2025 supplement release page: [FY2025 NITRD/NAIIO Supplement](https://www.nitrd.gov/fy2025-nitrd-naiio-supplement/). The NITRD dashboard describes the annual series and currently exposes budget data through FY2025: [NITRD Dashboard](https://www.nitrd.gov/nitrd-dashboard/). FY2026 PCA definitions are published, but confirm that the full FY2026 supplement is available before treating it as an edition pair. | Compare FY2025 with the next complete supplement, not just PCA taxonomy pages. Focus on agency-level R&D investment, program component areas, AI, cybersecurity/privacy, advanced computing, communications, hardware/electronics and quantum-related research. Normalize actual, enacted, estimated and requested amounts; account for PCA definition changes and the inclusion or separation of NAIIO material. This is a budget/program portfolio comparison, not an outcome or capability scorecard. | **3 — High strategic value; Planned, source-pair verification required.** Good bridge across cyber, AI, compute and quantum. |
| W2-4 | **National Quantum Initiative (NQI) Annual Program Budget Report / Supplement** (NSTC Subcommittee on Quantum Information Science) | The statute calls for an annual program budget report with current- and next-fiscal-year budgets and progress against program goals. Official archive: [NQI Annual Reports](https://www.quantum.gov/annual-reports/). Verified release pages include [FY2024](https://www.quantum.gov/the-national-quantum-initiative-supplement-to-the-presidents-fy-2024-budget-released/) and [FY2025](https://www.quantum.gov/the-national-quantum-initiative-supplement-to-the-presidents-fy-2025-budget-released/). Confirm the next edition and whether the reporting format or scope changed. | Use FY2024–FY2025 as the initial pair. Compare federal QIS R&D budgets and agency contributions, technical milestones, workforce, industry engagement, standards, infrastructure, and cross-agency priorities. Distinguish actual expenditures, estimates and budget requests; do not infer program performance from funding changes alone. Check overlap with NITRD and avoid double-counting shared agency investments. | **4 — High thematic fit; Planned.** Narrower than NITRD but the strongest dedicated quantum series. |
| W2-5 | **OMB FISMA Annual Report to Congress** (OMB, with DHS/CISA inputs) | Historically an annual government-wide report. Current 44 U.S.C. §3553(c) still describes an annual OMB report; the enacted/current text must govern, not an unpassed bill or committee report. The latest FY2023 report is the last clearly located in the initial research; FY2024/FY2025 OMB report availability and the official archive remain unverified. Agency-level CIO/IG FISMA submissions are not interchangeable with the government-wide OMB report. | Do not start a year-over-year comparison until two consecutive, official OMB editions are located. If the series resumes or newer reports are found, compare government-wide posture, incident reporting, agency maturity, identity/access, cloud and zero trust, supply-chain risk, remediation, and methodology/metric changes. Record statutory and reporting changes as context; do not substitute individual agency IG audits for the OMB series. | **5 — Important but blocked on source continuity; Planned / verification first.** |
| W2-6 | **National Artificial Intelligence Advisory Committee (NAIAC) reports and recommendations** (Department of Commerce/NIST support) | Not a dependable annual report series. The statute requires a report within one year of establishment and at least once every three years thereafter. The official NIST page links archived reports and non-decisional documents: [NAIAC archive and committee page](https://www.nist.gov/itl/national-artificial-intelligence-advisory-committee-naiac). The Year 1 report (2023) and Year 2 Insights Report (2024) exist, alongside topic-specific findings, recommendations, statements and other deliverables. | Treat as a curated recommendation corpus or milestone-based policy tracker, not a strict annual pair. Map recommendations by theme (AI R&D/competitiveness, workforce, trustworthy AI, international cooperation, law enforcement, governance and rights), then track whether later NAIAC outputs reaffirm, revise, qualify or retire them. Distinguish committee recommendations from administration policy and implementation; do not assume a Year 2 report is the statutory triennial report. | **6 — Useful thematic source, lower cadence/comparability; Planned.** Reassess after confirming committee activity and report status. |
| W2-14 | **NIST SP 800-63 Digital Identity Guidelines** (NIST) | Revision-based, not annual. Revision 3 (June 2017): [SP 800-63-3](https://pages.nist.gov/800-63-3/). Revision 4 (final, July 2025): [SP 800-63-4](https://csrc.nist.gov/pubs/sp/800/63/4/final). Each revision is a four-volume suite (base, 63A, 63B, 63C). | Compare Revision 3 with Revision 4: identity proofing, authentication and authenticators, federation, assurance levels, risk management, privacy and customer experience. Check findings against NIST's [change log](https://pages.nist.gov/800-63-4/sp800-63/changelog), but still read both suites. Revision 3 includes later updates, so record which version is compared. Allow `nist.gov` in the content check (`OFFICIAL_HOSTS`) before adding links. | **Not yet ranked; Planned.** Standards comparison with a tech focus. |
| W2-15 | **Stanford AI Index Report** (Stanford HAI, non-government) | Annual. 2025 edition: [2025 AI Index Report](https://hai.stanford.edu/ai-index/2025-ai-index-report). 2026 edition (April 2026, 423 pages): [2026 PDF](https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf). | Compare 2025 with 2026: research and development, technical performance, responsible AI, economy, science, medicine, education, policy and public opinion. Check that metrics keep the same definitions, since underlying datasets are revised. The 2026 edition is licensed CC BY-ND 4.0, so check reuse terms before publishing (M2-6). Large review load. Allow `hai.stanford.edu` in the content check and update the README licensing note, which covers US government works. | **Not yet ranked; Planned.** AI flagship candidate. |

### Wave 2 sequencing and dependencies

| ID | Task | Output | Status |
|---|---|---|---|
| W2-7 | Verify official source indexes, edition dates, document completeness and next available edition for all six candidates; record gaps rather than infer missing editions | Source register with verified URLs, dates, fetch method and edition status | Planned |
| W2-8 | Pilot DHS 2024–2025 as the next threat-assessment comparison, subject to full-document and scope verification | Draft change page and topic coverage audit | Planned |
| W2-9 | Add USCC 2025–2026 after the DHS pilot establishes the review workflow; separate stable annual chapters from rotating special-topic chapters | Draft change page and topic coverage audit | Planned |
| W2-10 | Validate NITRD and NQI edition comparability, budget definitions and overlap; coordinate their review so shared federal R&D investments are not double-counted | Budget comparison notes and source register | Planned |
| W2-11 | Resolve the OMB FISMA publication gap and verify current statutory/reporting cadence before scheduling a pair | Source/cadence decision | Planned |
| W2-12 | Decide whether NAIAC should be represented as a recommendation timeline rather than a recurring series; confirm the current committee's activity and authoritative archive | Series-model decision | Planned |
| W2-13 | Reassess the six candidates against actual review time after the first new comparison; keep only one additional series in active review at a time | Updated priority and capacity decision | Planned |

**Cross-series controls:** use the AGENTS.md semantic comparison protocol; verify exact edition scope and reporting periods; distinguish policy statements, threat assessments, budget requests, program progress reports and advisory recommendations; preserve original metric definitions and taxonomy changes; cite official sources; and keep all tracker interpretations behind the existing human approval gate. No new series is considered reviewed or publishable merely because its source PDFs or web pages have been found.

## Risks to design around (from `docs/scope.md` section 3.6)

| ID | Risk | Rule | Status |
|---|---|---|---|
| R-1 | Political framing across administrations | Show both editions' words side by side; neutral change labels; no adjectives | Planned (content rule in AGENTS.md) |
| R-2 | Superseded or rescinded documents | `status` and `superseded_by` per edition, with a banner | Planned (V2-8) |
| R-3 | Renamed agencies, domains and terms | Alias tables; store original URL, final URL and Wayback link; do not key on domain | Planned (V4-4) |
| R-4 | LLM hallucination | Exact-substring quote check; numbers from deterministic extraction; human gate | Planned (V5-3, V5-4, V3-4) |
| R-5 | Absence is not evidence | Label "not found by text match" and ask a question; re-search synonyms | Done (AGENTS.md content rule 5 and absence-check rule, applied live in PR #19, deploy `c78642c0`) |
| R-6 | Classified versus unclassified scope | Visible "Unclassified public version" tag on the ATA | Done (PR 1, live Dec 4, 2026, deploy `7c739cfb`) |
| R-7 | Self-reported data | Provenance label on each metric (IC3 is victim-reported) | Done (PR 1: series purpose text, live Dec 4); per-metric labels planned (V2-5) |
| R-8 | Source access and link rot | Official link plus mirror; own hashed record; manual drop path for blocked PDFs | Planned (V5-1) |
| R-9 | Copyright of embedded material | Text and short quotes with attribution only; no figure republishing; no agency seals | Done (footer attribution and `AGENTS.md` content rule 6 live since PR #2, no images or seals on change pages; M2-6 per-source terms pass remains Planned) |
| R-10 | Impacts and risks read as advocacy | Two-part design with Mike's approval gate | Done (two-part "Stated by the source" / "Our Take" design and Mike's per-item approval gate shipped and live via V3-1 to V3-3 and V3-6 in PR #19; V3-5 review log stays Planned separately) |

---

**Launch and production deploys (M3)**

## M3 Launch

| ID | Task | Output | Status |
|---|---|---|---|
| M3-1 | Mike approves creating the Cloudflare Pages project | Approval | Done (Dec 4, 2026) |
| M3-2 | Create the free Pages project `gov-patch-notes` (direct upload) | `gov-patch-notes.pages.dev` | Done (Dec 4, 2026): zero deployments |
| M3-3 | First production deploy of the static export | Live site | Done (Dec 4, 2026, 8:34 AM PT). Mike's OK: "first deploy". Deployment `7c739cfb-fa3d-4417-b301-d2939cd686dd` at https://gov-patch-notes.pages.dev (unique: https://7c739cfb.gov-patch-notes.pages.dev), SHA `723303efa8d4dd532cb15078e910ce722d3b32a1`. Rollback: none (first deploy). Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-4 | Write-up and post drafts (Mike posts) | Drafts | Planned |
| M3-5 | Second production deploy: PR #4 draft ATA 2025-2026 change page | Live site | Done (Dec 4, 2026, 10:29 AM PT). Mike's OK: "can you push the latest Gov Patch PR to cloudflare". Deployment `4a5d5d00-e803-4fb1-bb4a-fdaabcbf744f` at https://gov-patch-notes.pages.dev (unique: https://4a5d5d00.gov-patch-notes.pages.dev), SHA `6c77fef799fe7396e79605e9fcd348ad44e6254f`. Rollback: `7c739cfb-fa3d-4417-b301-d2939cd686dd`. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-6 | Third production deploy: PR #8 IC3 2023-2025 drafts and homepage status labels | Live site | Done (Dec 8, 2026, 10:13 AM PT). Mike's OK: "push the updates to cloudflare". Deployment `da062df6` at https://gov-patch-notes.pages.dev (unique: https://da062df6.gov-patch-notes.pages.dev), SHA `a122ba164b1d0ac7245808fb88da2396560f1041`. Rollback: `4a5d5d00-e803-4fb1-bb4a-fdaabcbf744f`. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-7 | Fourth production deploy: PR #10 CISA Year in Review 2024-2025 comparison | Live site | Done (Dec 8, 2026, 10:45 AM PT). Mike's OK: "now deploy to cloudflare". Deployment `71b681e2-a8af-4798-bd05-bd1d33d16104` at https://gov-patch-notes.pages.dev (unique: https://71b681e2.gov-patch-notes.pages.dev), SHA `d78b8ebbbdbae61ac628d8f99283c7b4ffe4a1cd`. Rollback: `da062df6-f1db-44ce-94d5-52dbfc024aa1`. Direct-route checks returned 200; desktop browser checks surfaced two 404 prefetch requests for methodology and themes. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-8 | Investigate methodology and themes prefetch 404s on Cloudflare Pages | Browser validation | Planned |
| M3-9 | Fifth production deploy: PR #14 ATA 2025-2026 rework with the comparative analysis protocol (V6-2 to V6-6) | Live site | Done (Dec 10, 2026, 7:39 AM PT). Deployment `a14d6b27-c477-48c4-9ba0-cb70a26b13b2` at https://gov-patch-notes.pages.dev (unique: https://a14d6b27.gov-patch-notes.pages.dev), SHA `e8de5615a5d7be77a1ec8da5706f055e249c44b1`. Rollback: `71b681e2-a8af-4798-bd05-bd1d33d16104`. Mike's OK: "Yes, deploy e8de5615" (relayed by Product Lead). Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-10 | Sixth production deploy: PR #16 ATA 2025-2026 review fixes (V6-7) | Live site | Done (Dec 11, 2026, about 10:46 AM PT). Deployment `7e0a6cca-91a2-40f9-bf88-1b084c3b0893` at https://gov-patch-notes.pages.dev (unique: https://7e0a6cca.gov-patch-notes.pages.dev), SHA `9348d8774ec9fa93354377f3eac4c31b88b7eaf7`, deployed via wrangler with `--commit-hash`. Rollback: `a14d6b27-c477-48c4-9ba0-cb70a26b13b2`. Mike's OK: "Yes, deploy 9348d87" (relayed by Product Lead). Live checks: `/` returns 200, `/series/odni-ata/2026/` shows changed-21, changed-22 and the full changed-5 sentence, and the unapproved-reading sentinel text is absent; the IC3 and CISA pages return 200. `/series` returns 404 (see M3-11). Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-11 | `/series` returns 404 on production, on deploy `7e0a6cca` and on `a14d6b27`, so it is pre-existing. There is no `/series` index page: the export has series folders but no `series/index.html`, and series pages live at `/series/[series]/`. Decide whether to add a `/series` index, redirect it, or record it as expected (no page is linked at `/series`) | Routing | Done (this PR, Dec 19, 2026). A `/series/` index page (`src/app/series/page.tsx`) lists the four tracked series, so `/series/` is a real page in the static export instead of a 404. Architect REV-069 cleanup, Mike: "yes" (Dec 19, 2026, relayed by Product Lead) |
| M3-12 | Seventh production deploy: PR #18 IC3 2023-2024 comparison rebuilt with the protocol (V6-8) | Live site | Done (Dec 11, 2026, about 12:20 PM PT, per Product Lead). Deployment `89b1c07b-e232-46d3-b7e8-bd2270df641c` at https://gov-patch-notes.pages.dev (unique: https://89b1c07b.gov-patch-notes.pages.dev), SHA `5fce254be06cd7c3138ce7ae00a8d470979c90df` (main, PR #18, merged 12:18 PM PT). Rollback: `7e0a6cca-91a2-40f9-bf88-1b084c3b0893` (commit `9348d8774ec9fa93354377f3eac4c31b88b7eaf7`). Mike's OK: "deploy to the site" (relayed by Product Lead). Live check from this PR (Dec 11, 2026): the unique URL and https://gov-patch-notes.pages.dev/series/fbi-ic3/2024/ both return 200 with the same page. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-13 | Eighth production deploy: PR #19 IC3 and ATA review changes, Our Take and coverage badges (V6-9 to V6-12, V3-6, V2-12) | Live site | Done (Dec 11, 2026, 5:13 PM PT). Deployment `c78642c0-603d-47ee-beaa-85bf26d42513` at https://gov-patch-notes.pages.dev (unique: https://c78642c0.gov-patch-notes.pages.dev), SHA `63270f44a43458a69f7267ab3dd948470e37e649` (main, PR #19, merged 5:12 PM PT). Rollback: `89b1c07b-e232-46d3-b7e8-bd2270df641c` (commit `5fce254be06cd7c3138ce7ae00a8d470979c90df`). Mike's OK for this deploy is not recorded in the repo. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-14 | Ninth production deploy: PR #20 IC3 2024-2025 comparison rebuilt with the V6 protocol | Live site | Done (Dec 12, 2026, 6:50 PM PT). Deployment `afd539df-65e5-493a-870e-0efe5f03b9a0` at https://gov-patch-notes.pages.dev (unique: https://afd539df.gov-patch-notes.pages.dev), SHA `3487be4944fd6bd114966c6ccd18a31f634c1465` (main, PR #20). Rollback: `c78642c0-603d-47ee-beaa-85bf26d42513` (commit `63270f44a43458a69f7267ab3dd948470e37e649`). Mike's OK for this deploy is not recorded in the repo. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-15 | Tenth production deploy: PR #21 IC3 2025 release date, example badge removal and stale changed-1 date note | Live site | Done (Dec 13, 2026, 7:40 PM PT). Previous production deploy; rollback target for `66099a60` (M3-16). Deployment `353f3956-c82a-4239-89d0-80c1d368a14e` at https://gov-patch-notes.pages.dev (unique: https://353f3956.gov-patch-notes.pages.dev), SHA `5b046e33cb28e798ec63c92f540ed42705516880` (main, PR #21). Rollback: `afd539df-65e5-493a-870e-0efe5f03b9a0` (commit `3487be4944fd6bd114966c6ccd18a31f634c1465`). Mike's OK for this deploy is not recorded in the repo. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |
| M3-16 | Eleventh production deploy: `main` at `7cacafe` (PR #28), which includes PRs #22 to #28 | Live site | Done (Dec 20, 2026, 12:08 AM PT). Current production deploy. Deployment `66099a60-771d-484d-b70d-8f328db8d8b1` at https://gov-patch-notes.pages.dev (unique: https://66099a60.gov-patch-notes.pages.dev), SHA `7cacafe4d6686509e79ec2483f243e089266d323` (main, PR #28), per the Cloudflare Pages API (checked Dec 20, 2026). Rollback: `353f3956-c82a-4239-89d0-80c1d368a14e` (commit `5b046e33cb28e798ec63c92f540ed42705516880`). Mike's OK for this deploy is not recorded in the repo. Further deploys still need Mike's own OK, one deploy per OK. See `DEPLOY.md` |

---

**PR and deploy log (chronological)**

_Editor note: these are the per-PR notes as written at the time of each PR. Where a note disagrees with a table row above, the table row is the later record. Kept in full._

## PR 1: scaffold

Mike approved creating the project ("Yes, have Builder create a private repo and a free Cloudflare Pages project for the tracker") and named it ("Lets go with Gov Patch Notes"), relayed by Product Lead on Dec 4, 2026.

- M0-1 to M0-5, M1-1 to M1-8, V1 to V4 scaffolding and the V3-3 approval gate are in this PR (In review).
- No deploy, no deployment of any kind, no custom domain, no KV, D1, R2 or Workers.
- Follow-up: OQ-5, OQ-7, OQ-10 and OQ-11 marked decided (Dec 4, 2026, relayed by Product Lead). The "expected soon" watchlist is dropped. Telecom, spectrum and semiconductors moved to X-3. No LICENSE file; the repo stays unlicensed while it is private.

## PR 2: design port and executive summary

Mike approved the mockup and the Top changes idea ("I like this. And I agree, there should be an executive summary or 3 block top changes from an individual report. Have @Builder layout the css for this and the framework but NO doc review yet"), relayed by Product Lead on Dec 4, 2026.

Merged to main as `723303efa8d4dd532cb15078e910ce722d3b32a1`. D-1 to D-9 are Done (live). D-12 is decided (see below). D-10 (doc review) is still Not started. D-11 is still Planned.

## PR 3: first-deploy log and the all-caps label exception

Mike approved one production deploy ("first deploy") and the all-caps label exception ("Keep the small labels in all caps as an exception"), relayed by Product Lead on Dec 4, 2026.

- First production deploy: `7c739cfb-fa3d-4417-b301-d2939cd686dd` at 8:34 AM PT on Dec 4, 2026, SHA `723303ef`. Recorded in `DEPLOY.md`. Rollback: none.
- D-12 decided and written into `AGENTS.md` as a house-rule exception.
- No further deploy in this PR. No doc review. No report PDF was opened.

## PR 5: second production deploy log (PR #4)

Mike approved one production deploy ("can you push the latest Gov Patch PR to cloudflare"), relayed verbatim by Product Lead on Dec 4, 2026. PR #4 (Draft ODNI ATA 2025–2026 comparison), which Mike authored and merged, is SHA `6c77fef799fe7396e79605e9fcd348ad44e6254f`.

- Production deploy: `4a5d5d00-e803-4fb1-bb4a-fdaabcbf744f` at 10:29 AM PT on Dec 4, 2026. Recorded in `DEPLOY.md`. Rollback: `7c739cfb-fa3d-4417-b301-d2939cd686dd`.
- M2-1 and V1-1 marked in progress / live as a draft. L-1 closed (2025 official URL is in content). D-10 stays in progress.
- No further deploy in this PR. No content edits. No report PDF was opened for this work.

## PR 14: comparative analysis protocol and the ATA rework

Branch: `feature/v6-ata-comparison`.

- V6-2 to V6-5 are implemented with the ATA rework so the protocol is expressible in the content model: the finding data model in `src/content/types.ts`, the topic coverage audit, the quality checks in `validateCorpus`, and the rendering for structural findings and the coverage table.
- V6-6 is done as far as an agent can take it: 27 substantive findings and 5 structural findings on the ATA 2025 to 2026 page, each with the topic, the change dimensions, what each edition assessed, what changed, why it matters, paired quotes with page numbers, and a reviewer note. The page stays `draft` and no tracker reading is drafted or published.
- Every quote was checked as an exact substring against the text of the official PDFs: the 2025 edition (31 pages) and the 2026 edition (34 pages). The search behind every absence claim is recorded in the finding and in `docs/reviews/odni-ata-2026-review.md`.
- D-10 moves on: the ATA comparison has been read document by document against the protocol. Further source review remains for the other series.
- No deploy, no change to production, no reading published. The site is unchanged until Mike's own OK, one deploy per OK.
- The IC3 and CISA Year in Review comparisons have not been rebuilt with this protocol. That is the obvious next piece of work.

## PR 18: the IC3 2023-2024 comparison rebuilt with the protocol

Branch: `feature/ic3-2023-2024-protocol`.

- V6-8 covers the IC3 2023 to 2024 comparison, the next pair to be rebuilt with the protocol after the ATA pair.
- The page now carries 14 substantive findings and 6 structural findings. Each one names a canonical topic, the change dimensions, what each edition assessed, what changed, why it matters to a reader, paired quotes with page numbers, a numeric note and a reviewer note.
- The topic coverage audit has 41 rows: all 26 crime types from both editions, the two descriptor rows, the aggregations, the Recovery Asset Team measures, the geography tables, the definitions and the announcement appendices. Every row is `reviewed: false` with a note on what is still open.
- Every quote was checked as an exact substring against the text layer of the official PDFs: the 2023 edition (34 pages) and the 2024 edition (47 pages). Every page of both PDFs returns text (the cover on p. 1 is an image whose only text is the running footer), so the absence searches covered the whole documents. After the QA review and the follow-up fixes the script checks 78 quotes: both the complaint count and the loss figure of each compared pair are quoted.
- Three defects in the earlier draft were corrected: the Overpayment row was quoted as the ransomware row, the 2024 ransomware loss was cited as p. 9 instead of p. 10, and a 2023 ransomware narrative had a sentence removed from the middle of it and was cited as p. 13 instead of p. 3.
- The full review output, the absence claims and the open questions are in `docs/reviews/ic3-2023-2024-review.md`.
- The page stays `draft`, no coverage row is reviewed, no tracker reading is drafted or published, and no reading text reaches the export.
- No deploy, no change to production. The site is unchanged until Mike's own OK, one deploy per OK.
- QA-review fixes (Dec 11, 2026, Mike: "yes", relayed by Product Lead), pushed to this branch: the invented 47 percent mismatch in changed-3, the wrong BEC ranking in changed-10 and the 9 percent "discrepancy" framing in changed-13 are corrected; the 2023 absence check for changed-17 is recorded (all 34 pages searched); absence wording says "not found by text match"; the source review's false "now uses" claim is marked corrected; and page-specific tests are added. ChangeBlocks now keys quotes by side and position so a finding can carry more than two quotes. The page stays `draft`, no reading is drafted or published, and nothing is deployed.
- Second follow-up (Dec 11, 2026, Mike: "Have Builder fix the 4 small items first, then ask me to merge", relayed by Product Lead), pushed to this branch: changed-15's numericNote and significance use "not found by text match"; changed-20 quotes $9,322,335,911 from the 2024 report on p. 10; changed-12 and changed-16 no longer use "wrong" wording; `docs/reviews/ic3-2023-2024-audit.md` no longer says "The one absence". The page stays `draft`, no reading is drafted or published, and nothing is deployed.

## PR 19: IC3 and ATA review changes, Our Take and coverage badges

Branch: `review/ic3-ata-our-take`, from `main` at `5fce254`. Mike's approval, verbatim (Dec 11, 2026, 4:17 PM PT, relayed by Product Lead): "Yes, open the PR with this scope (no merge, no deploy)".

- V6-9: IC3 2023-2024 packet-review revisions (changed-17 removed, changed-20 reworded, asterisk footnotes, direct quotes, 2024-only extracts, release dates). 19 findings. The page stays `draft`.
- V6-10: ATA open rows written up (changed-23, changed-24, added-9, changed-25, added-10, added-11, plus a no-material-change row) and the three dropped findings reviewed. 38 findings.
- V6-11: six ATA Our Takes published, each with Mike's approval recorded in the data (`approvedBy`, `approvedOn`).
- V6-12: ATA cleanup (page fixes, the changed-22 mirror citation, stale lines, `not found by text match` wording, tests and docs).
- V3-6: "Tracker's reading" is now "Our Take" everywhere users see it. Follow-up (Dec 11, 2026, Product Lead: the rename covers all user-facing text): the status strings "No reading yet" and "Awaiting approval" are now "No Our Take yet" and "Our Take awaiting approval"; the pending-state notes, the homepage heading "A person approves the reading", the methodology line, and the site notice and footer now say Our Take. The approval gate logic and the internal field names are unchanged. V2-12: coverage badges match the homepage example.
- M3-12: the production deploy `89b1c07b` of PR #18 is logged in `DEPLOY.md` and above. Mike's OK for that deploy, word for word, is "deploy to the site" (Dec 11, 2026, 12:20 PM PT, relayed by Product Lead).
- Merged to `main` as `63270f4` (Dec 11, 2026, 5:12 PM PT) and deployed to production as `c78642c0` (Dec 11, 2026, 5:13 PM PT).
- Follow-up (Dec 11, 2026, relayed by Product Lead, same branch): the deploy quote "deploy to the site" is recorded, dropped-1's numericNote and dropped-4's significance use "not found by text match" wording, and the remaining user-facing status strings say Our Take.
- QA fixes (Dec 11, 2026; Mike: "Have Builder fix them all first, then ask me to merge", relayed by Product Lead), pushed to this branch: the IC3 Ransomware coverage row now marks "11.7 percent*" with the calculation footnote, and the asterisk unit test now covers coverage notes; the IC3 60-and-older coverage row cites 2024 p. 27 for "$4.885 billion" (checked on the official PDF); the ATA dropped-4 and dropped-2 summaries, the dropped-2 change, and the added-9 and changed-25 previousAssessments now use "not found by text match" wording backed by the recorded absence checks; and M2-2 records the 19-finding count.

## IC3 2025 release date and series-page example badges (Dec 13, 2026)

Branch: `content/ic3-2025-release-date`, from `main` at `3487be4`. Mike's approval, verbatim (Dec 13, 2026, 7:27 PM PT, relayed by Product Lead): "Yes, open it and also fix the stale changed-1 date note". On the IC3 "Artificial intelligence" topic tag, Mike: "Keep it".

- L-2 (part): the IC3 2025 edition now records `publishedLabel: "April 2026"` and links the FBI press release "Cryptocurrency and AI Scams Bilk Americans of Billions" (April 6, 2026), matching the 2024 edition's press release source. Its `TODO: confirm the release date for the 2025 report.` is removed, so the "To be confirmed" badge no longer shows. The IC3 series page no longer shows the "Example tags" note in Topics, because `topicsArePlaceholder` is now false for IC3. Mike shared the press release link on Dec 13, 2026. In review (this PR).
- The "Example text" badge beside "Gaps are shown, not hidden. Earlier editions are not tracked yet." is removed on the IC3 series page (Mike: "also remove the EXMPLE TAG and EXAMPLE TEXT blocks") and on the ODNI Annual Threat Assessment series page (Mike: "EXAMPLE TEXT on the ODNI page too"). The CISA Year in Review and National cyber strategy series pages keep the badge. In review (this PR).
- Stale date wording (Mike: "Yes, open it and also fix the stale changed-1 date note", relayed by Product Lead): on the IC3 2025 page, changed-1's reviewer note no longer says "Publication dates remain unconfirmed (roadmap L-2)" and its coverage note no longer lists "release dates (L-2)" as pending; both now give the 2024 and 2025 release dates. The review doc's C-04 and the L-2 status above are updated to match. The IC3 "Artificial intelligence" topic tag is kept. In review (this PR).

## REV-069 pre-deploy cleanup, CISA QA fixes and the single-PR workflow (Dec 19, 2026)

Branch: `cleanup/rev069-cisa-workflow`, from `main` at `3011192` (PR #26). Approvals, verbatim, all Dec 19, 2026 and relayed by Product Lead: on the REV-069 cleanup, Mike: "yes"; on the CISA calls, Mike: "Move dropped-3 (CISA Live!) to coverage-audit-only and drop it as a standalone finding", "Keep added-4 (CISANet / CDM Dashboard-as-a-Service) as Added (substantive) with its existing caveat" and "Accept 11 substantive findings as valid without padding to 12"; on the workflow change, Mike: "just go ahead and create a PR to update all the projects now". Nothing here is merged or deployed.

Architect REV-069 pre-deploy cleanup:

- Coverage page labels: `pagesLabel()` in `src/components/ChangeBlocks.tsx` joined the first and last page of a list, so non-consecutive pages read as one range. It now groups only consecutive pages, for example [7, 8, 13, 14, 15, 16, 22] reads "pp. 7-8, 13-16, 22", and sorts and de-duplicates its input. Unit tests cover single pages, runs, mixed runs and singles, and unsorted or repeated input. Done (this PR).
- Review-state copy: the methodology page no longer says "nothing here should be treated as reviewed"; it says reviewed pages, such as the ODNI ATA 2025-2026 comparison, have been checked by a person, while draft pages should not be treated as reviewed. On change pages, "Every quote checked against its source section" shows Done only on reviewed pages, "Not yet done: this page is a draft" on draft pages, and the example label on placeholder pages. Done (this PR).
- Overlap check: the topic and dimension key in `validateCorpus` (`src/lib/content.ts`) was missing its interpolation, so dimensions were compared as literal text. It now includes the sorted dimensions, and unit tests cover same-topic overlaps with the same and with different dimensions. Done (this PR).
- Reviewed pages: `validateCorpus` now requires every finding on a `reviewStatus: "reviewed"` page to have `findingStatus: "reviewed"` and every coverage row to be `reviewed: true`. The placeholder checks for pages that are not placeholders now also cover impacts and risks (`stated`) and Top changes. The 38 findings on the reviewed ATA 2025-2026 page changed from `findingStatus: "draft"` to `"reviewed"`; IC3 and CISA findings and coverage rows stay draft and unreviewed. Unit tests cover the new rules. Done (this PR).
- Unapproved Our Take leak test: the Playwright check no longer greps for the nonexistent "UNAPPROVED-READING-SENTINEL". It reads every reading in the corpus that `publishableReading` does not return and checks that none of their texts, as written, HTML-escaped or JSON-escaped, appears in `out/`. A companion test checks that the approved Our Takes are found in `out/`, so the file walk is known to see reading text. The corpus has no unapproved reading text today, because the six ATA Our Takes are approved and the other pages have none. Done (this PR).
- M3-11: `/series/` returned 404. A `/series/` index page now lists the tracked series. Done (this PR).

QA Release Bot's CISA 2024-2025 review and Mike's three decisions (details in `docs/reviews/cisa-2024-2025-review.md`):

- MEDIUM 1: changed-12's previous assessment now says "the Attaché to the United Kingdom", as the 2024 page does, instead of "the London attaché". Done (this PR).
- MEDIUM 2: coverage rows added for Target Rich, Cyber Poor Outreach, Reducing Risk Together and CIRCIA, all `reviewed: false`. The audit now has 22 rows. Done (this PR).
- dropped-3 (CISA Live!) moved to the coverage audit only and dropped as a standalone finding. The page now has 18 draft findings: 11 Changed, 4 Added and 3 Dropped; 11 substantive and 7 structural; 41 quotes. Done (this PR).
- added-4 stays Added (substantive) with its existing caveat, and the 11 substantive findings are accepted without padding to 12. Done (this PR).
- LOW 3: flat absence wording changed to "not found by text match" on added-3, added-4, changed-9, changed-11 and the Artificial intelligence coverage row. Done (this PR).
- The CISA page stays `reviewStatus: "draft"`, every coverage row stays `reviewed: false`, and there is no Our Take. V6-13, V1-3 and M2-3 stay In review, draft pending Mike's human review and Our Takes.

Workflow:

- M0-6: `AGENTS.md` now says completed items are marked Done directly in the feature PR's `ROADMAP.md`, and deploy-log updates go into the next regular PR. Done (this PR).

## IC3 2023-2025 QA cleanup (Dec 19, 2026)

Branch: `ic3-2023-2025-qa-cleanup`, from `main` at `6ea28c1` (PR #27). Approvals, verbatim, Dec 19, 2026, relayed by Product Lead (card `t113s691`): Mike: "Add a structural finding in IC3 2024-2025 for the new 2025 Charity crime type and Crimes Against Children moving to a descriptor, plus coverage rows"; "Keep the disputed 2025 elder-fraud sub-table cells (C-02) out of quotes and keep the caveat on headline totals"; "Lead with the 2024 FBI prose figures (9% ransomware, 66% crypto) and keep 11.7%* and 145%* as starred calculation notes"; "Have Builder open the IC3 2023-2025 QA cleanup PR now with these decisions". Nothing here is merged or deployed. Details are in `docs/reviews/ic3-2023-2024-review.md` and `docs/reviews/fbi-ic3-2025-review.md`.

QA Release Bot's IC3 2023-2025 review, fixes:

- MEDIUM 1: on IC3 2024-2025, the "Call-center investigations and enforcement" and "Country/state geography" coverage rows no longer say `not-found`; both are `changed`, since both topics are present in both editions. Done (this PR).
- MEDIUM 2: the IC3 2024-2025 coverage audit is expanded to the 2023-2024 standard, with rows for Charity, Crimes against children, 17 other crime types, Cyber-enabled fraud aggregate, Positive impacts, Crime types by age groups and Top 10 states. The audit now has 49 rows. Done (this PR).
- MEDIUM 3: internal draft and workflow notes moved from the `significance` of IC3 2024-2025 changed-5, changed-7, changed-9, changed-11 and changed-16 into their reviewer notes, with reader-facing significance text. Done (this PR).
- MEDIUM 4: calculated figures now carry the asterisk and footnote: 11.7 percent in the IC3 2023-2024 changed-13 question; +11.7% in the IC3 2024-2025 changed-2 reviewer note and Ransomware coverage row; $149,200 in the changed-7 reviewer note and 60+ coverage row. Done (this PR).
- MEDIUM 5: IC3 2024-2025 changed-16 now says an AI section or descriptor was not found by text match in the 2024 report, and records the search. Done (this PR).
- MEDIUM 6: IC3 2023-2024 gains a coverage row for the 2024 Positive Impact section (pp. 14-15). Done (this PR).
- LOW 7: the 13 imperative question fields on IC3 2024-2025 are rewritten as neutral questions. Done (this PR).
- LOW 8: the `fbi-ic3-2023` edition records `pageCount: 34`. Done (this PR).
- LOW 9: already fixed in PR #27.
- LOW 10: coverage rows added for IC3's role and core functions in both pairs, and for the 2025 Appendix F: IC3 QR Codes (p. 66). The IC3 2023-2024 audit now has 44 rows. Done (this PR).

Mike's three decisions:

- New structural finding changed-21 on IC3 2024-2025 for the new 2025 Charity crime type and Crimes Against Children moving to a descriptor, with quotes checked against the 2024 and 2025 PDFs, plus coverage rows. The page now has 21 findings: 14 substantive and 7 structural. Done (this PR).
- The disputed 2025 elder-fraud sub-table cells (C-02) stay out of quotes, and the caveat on headline totals stays. Done (this PR).
- The IC3 2023-2024 page leads with the 2024 FBI prose figures (9% ransomware, 66% crypto) and keeps 11.7%* and 144.7%* (about 145%*) as starred calculation notes; the IC3 2024-2025 ransomware notes lead with the 9% prose figure too. Done (this PR).

Both IC3 pages stay `reviewStatus: "draft"`, every IC3 coverage row stays `reviewed: false`, and there is no Our Take. `quoteLayout: "rows"` stays on IC3 2023-2024 only. V1-2 and M2-2 are In review, draft pending Mike's human review and Our Takes.

## IC3 Added reclassification, reviewer-note cleanup and deploy log (Dec 20, 2026)

Branch: `cleanup/ic3-added-notes-deploy-log`, from `main` at `7cacafe` (PR #28). Approval, verbatim, Dec 20, 2026, relayed by Product Lead (`t116u`): Mike: "yes". Nothing in this PR is merged or deployed. Details are in `docs/reviews/fbi-ic3-2025-review.md`.

- IC3 2024-2025 Added reclassification: the four genuinely new 2025 report additions on `/series/fbi-ic3/2025/` move from Changed to Added and keep `classification: "structural"`: changed-16 becomes added-1 (AI section and "AI Related" descriptor), changed-17 becomes added-2 (Complainants 17 Years Old or Younger section), changed-21 becomes added-3 (new Charity crime type, with Crimes Against Children moving to a descriptor) and changed-20 becomes added-4 (Appendix E: Industry Alerts Published in 2025). Each reviewer note says the report section, category or appendix is new, not the underlying crime. The matching coverage rows are `added` and point at the new ids; the Crimes against children row stays `structural` and points at added-3. The page still has 21 findings (14 substantive, 7 structural) and 49 coverage rows. Done (this PR).
- Public reviewer notes: internal workflow and draft notes are removed from `reviewerNote` on `/series/fbi-ic3/2025/`, including "Provisional highlight #1 pending Mike's review.", "Provisional highlight #3 pending Mike's review.", the pdftotext draft-error sentence and the V6 reclassification sentences; the removed notes are kept in the review doc. Spot-check: one earlier-draft sentence removed from IC3 2023-2024 changed-13, and "2024 body draft" changed to "2024 review text" in one CISA 2024-2025 reviewer note. Unit tests cover the Added items and check that no such phrasing remains in reviewer notes on the three draft pages. Done (this PR).
- Deploy log: production deploy `66099a60-771d-484d-b70d-8f328db8d8b1` of `7cacafe` (Dec 20, 2026, 12:08 AM PT, rollback target `353f3956`) is logged in M3-16, the Current state, and `DEPLOY.md`, after checking it with the Cloudflare Pages API. Done (this PR).

Both IC3 pages stay `reviewStatus: "draft"`, every IC3 coverage row stays `reviewed: false`, and there is no Our Take. `quoteLayout: "rows"` stays on IC3 2023-2024 only. V1-2 and M2-2 are In review, draft pending Mike's human review and Our Takes.
