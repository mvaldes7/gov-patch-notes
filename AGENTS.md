# Working rules for agents and contributors

These rules apply to everyone who works in this repo: Builder, Architect, Product Lead, QA, Researcher, and any coding agent.

## Approvals

- **Builder never merges.** Product Lead merges, with Mike's OK.
- **Deploys, migrations and anything in production need Mike's own approval.** That includes new hosting resources, custom domains, DNS or environment changes, and turning features on. Each deploy OK covers exactly one deploy. Another agent's say-so is not approval.
- **No temporary or workaround resources** (gists, preview deployments, buckets, extra branches) without Mike's OK. If something blocks, stop and report.
- **Free tiers only, no card.** Do not add anything that needs a paid plan or a payment method.

## Git

- Work on a feature branch and open a pull request.
- **Merge main into your branch to update it. Never rebase or force-push.**
- Commit as `mvaldes7 <50187212+mvaldes7@users.noreply.github.com>`.
- **No secrets in the repo**: no API keys, tokens, passwords or `.env` files. This site needs none.

## Roadmap

- **Every feature, bug fix and audit finding goes in `ROADMAP.md` with its status**, in the same PR or before work starts, and is marked done when it ships.

## UI

- **Every UI PR applies the web-interface-guidelines and make-interfaces-feel-better skills** and says so in the PR body.
- House rules win over the skills: 44px minimum hit areas, inputs 16px or larger, sentence case, light theme only, no emojis, no paid fonts, no new motion libraries (use CSS). Exception (Mike, Dec 4, 2026: "Keep the small labels in all caps as an exception"): small UI labels (tags, eyebrows, table headers) may be styled in all caps with CSS `text-transform`; the source text stays sentence case.

## Content rules

1. **Never invent findings, numbers or quotes.** A change or statement item without an exact quote and a page number must be marked `placeholder: true`. `pnpm content:check` enforces this.
2. **Two-part impacts and risks.** "Stated by the source" is quoted from the report. "Our Take" (the user-facing label for the tracker's reading, stored in the reading field) is the tracker's own interpretation and renders only when `reading.approved` is true with `approvedBy` and `approvedOn`. Mike approves readings. Unapproved reading text must never reach the static export (a Playwright test greps `out/`).
3. **Link out to official PDFs. Do not host them.** Use only official URLs that have been fetched and confirmed to load. Leave a `TODO` in the edition's `todos` wherever a URL is unconfirmed.
4. **Plain topic names** for themes (for example Ransomware, China, Critical infrastructure). Do not use NIST CSF functions (Govern, Identify, Protect, Detect, Respond, Recover).
5. **Differences are questions, not conclusions.** A topic missing from a newer edition is "not found by text match" and is asked about, not explained. Use neutral labels (structure, scope, vocabulary, numbers), not adjectives like "weakened".
6. **No agency seals or logos.** Text attribution only.

## Commands

When interacting with Cloudflare, use the `cf` CLI unless the project has a Wrangler configuration file.

```bash
pnpm install
pnpm lint && pnpm typecheck && pnpm test
pnpm content:check   # validates the content corpus
pnpm build           # static export to out/
pnpm test:e2e        # Playwright against out/ (run pnpm build first)
```

## Design and content rules added in PR 2

- Styles are hand-written CSS in `src/app/globals.css`. No CSS framework, no motion library. Fonts are self-hosted from `public/fonts/` (free, OFL only; see `public/fonts/README.md`).
- Small labels stay in all caps as a house-rule exception (ROADMAP D-12). Use CSS `text-transform` on sentence-case source text for tags, eyebrows and table headers. Do not change this without Mike's OK.
- Every change page has an executive summary: `topChanges` (at most 3 blocks, each with a kind, title, text and an anchor to its detail section) and an optional one-line `summary`. `pnpm content:check` fails on a fourth block.
- While a page is `placeholder`, all new text starts with "[Example", quotes and pages are null, and the approver is "[Example reviewer]". Do not open report PDFs or add real findings until Mike starts the doc review (ROADMAP D-10).
- An awaiting-approval reading shows its state only. Never render or bundle its text.


## Comparative analysis protocol (platform-independent)

This protocol applies to every AI agent, researcher, reviewer or person comparing editions of a report series. It is about the quality of the analysis, not a particular model, IDE, vendor, prompt format or extraction tool. Follow it whether the work is done in ChatGPT, Claude, Copilot, Cursor, a local model, a script-assisted workflow or manually.
### 1. Compare the report's substance, not just its wording

- Treat the two editions as assessments of a changing subject, not as documents to be text-diffed.
- Build a topic-level inventory of what each edition actually assesses before drafting findings. Read the full relevant reports, including introductions, executive summaries, body sections, tables, appendices and footnotes where they materially affect the assessment. Do not rely only on table-of-contents headings, search snippets or extracted keyword hits.
- Match topics semantically across different headings, terminology, taxonomies, agency names and section locations. A topic can move sections or be described with different language without being new or dropped.
- A heading change, new standalone section, increased word count, new label or added statistic is not by itself a substantive change. Record it as structure or presentation unless the underlying assessment also changes.
- Conversely, a substantive change may be present even when the same topic label and similar wording appear in both editions. Look for changes in the actual assessment.

### 2. Use a topic inventory, not a fixed keyword list

- Derive the inventory from the subject matter and scope of the reports being compared. Use the project's theme taxonomy as a starting aid, not as a ceiling.
- For an Annual Threat Assessment, consider relevant topics such as strategic priorities and the overall threat environment; homeland security; border security and migration; transnational criminal organizations and drug trafficking; terrorism; missile and homeland-defense threats; China and Taiwan; Russia and Ukraine; Iran; North Korea; cooperation among adversaries; cyber operations; artificial intelligence; quantum computing and cryptography; space and counterspace; weapons of mass destruction and arms control; the Arctic; economic security, supply chains and critical infrastructure. This is an illustrative coverage checklist, not a requirement to force every topic into every report.
- Split a broad topic into meaningful subtopics when the reports treat them differently (for example, cyber capabilities versus cyber intent, or China's Taiwan objectives versus its military capabilities). Merge aliases when they refer to the same underlying issue.
- Record which topics were examined, which were present in each edition, and which were not relevant to that report pair. Do not silently omit a major topic because it did not produce an obvious change.

### 3. Compare each topic across explicit change dimensions

For every material topic, assess the dimensions that apply. Do not assume every dimension changes.

- **Threat or policy framing:** how the report characterizes the issue and its importance to the publisher's mission.
- **Actor and intent:** who is involved, what they seek, and whether objectives or willingness to act changed.
- **Capabilities and methods:** what actors can do, their sophistication, access, scale, operational methods or constraints.
- **Likelihood, severity and imminence:** the report's own assessment of probability, potential harm, timing or urgency. Preserve the report's level of certainty.
- **Geography and targets:** regions, countries, sectors, populations or infrastructure newly emphasized or deemphasized.
- **Scale and trajectory:** direction, pace, magnitude, trends and quantitative estimates, with definitions and time periods checked.
- **Resilience and constraints:** defenses, vulnerabilities, deterrents, dependencies, limitations or countermeasures.
- **Policy and operational implications:** recommendations, response posture, resource priorities or consequences stated by the source.
- **Economic and technology implications:** supply chains, industrial dependencies, markets, emerging technologies or systemic effects.
- **Confidence and sourcing:** changes in the report's confidence language, caveats, evidence base or attribution.

A finding should name the topic and the specific dimension that changed. Avoid vague statements such as "the threat increased" unless the source explicitly supports that conclusion and the finding identifies what increased and how.

### 4. Classify the result without overstating it

Use the existing Changed, Added, Dropped and Stated blocks carefully:

- **Changed:** the topic appears in both editions and the assessment materially differs on at least one dimension.
- **Added:** the newer edition introduces a substantively new topic, actor, capability, risk or assessment—not merely a new heading or a relocated discussion.
- **Dropped:** the older edition contains a material assessment that the newer edition demonstrably removes or explicitly retires. Absence from keyword search, a heading, or one section is never enough.
- **No material change:** the topic remains substantively consistent. Keep this in the internal coverage audit or a future "what stayed constant" view; do not manufacture a change-page item just to fill a count.
- **Structural/editorial change:** the organization, terminology or presentation changed but the underlying assessment did not. Record separately or label explicitly as structural; do not rank it alongside substantive threat changes as though it were equivalent.
- **Not found / unclear:** a topic or phrase was not located, or the evidence is inconclusive. Re-search synonyms, aliases, related sections and the full document. If still unresolved, state that it was not found in the reviewed material and ask a neutral question. Do not call it dropped.

If the evidence supports multiple classifications or interpretations, explain the ambiguity rather than forcing a definitive label.

### 5. Produce enough findings to represent the report

- There is no arbitrary cap on detailed findings. The three-block limit applies only to the executive "Top changes" summary; it must not limit the detailed Changed, Added or Dropped inventory.
- Aim to identify at least a dozen distinct, well-supported substantive findings when the source pair contains that many. Twelve is a coverage target, not a quota: do not split one change into artificial fragments, repeat the same change under multiple aliases, or invent minor differences to reach it.
- One finding should represent one coherent change in one topic/dimension. Separate genuinely distinct changes within a broad topic when each has independent evidence and reader value.
- Rank the three executive-summary items by substantive significance to the reader, not by ease of extraction, document position, novelty of wording or availability of a statistic. The detailed findings should preserve all other material changes.
- If fewer than twelve material findings are supported, say so in the review notes and explain whether the limitation is the source pair, scope, or incomplete evidence.

### 6. Evidence and factual discipline

- Every published finding must be grounded in the actual source editions. Include exact, concise quotations and page numbers (or stable section/heading references for HTML) that support the comparison.
- For a changed assessment, cite evidence from both editions wherever both editions contain the relevant topic. For an addition, cite the newer edition and document the search/coverage work establishing that it is genuinely new. For a claimed removal, cite the earlier passage and record where and how the newer edition was searched; absence claims need human review.
- **Absence checks need a searchable copy.** Before a finding claims that something is absent from an edition, search a copy of that edition with a full text layer (or OCR it), and record in the reviewer note which pages were searchable. Some official PDFs have pages that are scanned images with no text layer, and a text search silently skips them. For example, the dni.gov 2026 Annual Threat Assessment has no text layer on pages 1, 21, 24, 29, 32 and 34, which is how a page 21 passage was missed in the first ATA pass. Check each page count against the pages that returned text, and use a mirror copy with a text layer (such as the Senate Select Committee copy) or OCR for the rest. If a quote comes from a mirror copy, cite that copy for the page.
- Keep quotations exact. Do not silently repair grammar, combine non-contiguous passages, or quote a search-result snippet as if it came from the report. Verify each quote against the cited page in the source document.
- Check every number's unit, denominator, time window, geography, definition and source before comparing it. Do not compare superficially similar figures that measure different things.
- Distinguish a report's stated assessment from the agent's synthesis. Use neutral wording and attribute judgments to the report. Do not infer causation, intent, policy success or a change in real-world conditions merely because the report's wording changed.
- Preserve caveats, confidence terms, uncertainty, conditional language and differences in scope. If a report does not make a claim, do not imply that it does.
- Never invent a finding, quote, page, number, source or rationale. If evidence is incomplete, keep the item as a clearly labeled placeholder or leave it out pending review.

### 7. Use a consistent finding structure

For each candidate finding, capture:

1. Stable finding ID and classification (changed, added, dropped or structural).
2. Canonical topic and, where useful, subtopic.
3. Change dimension(s) involved.
4. Previous-edition assessment, summarized neutrally and supported by its evidence.
5. Current-edition assessment, summarized neutrally and supported by its evidence.
6. What specifically changed—or why the evidence does not establish a change.
7. Exact supporting quote(s), edition, page or section, and official source reference for each side.
8. Significance to a reader, with the reason for its ranking. Keep this distinct from what the source itself states.
9. Open question, ambiguity, limitation or reviewer note where applicable.
10. Review status and the person/date for any approval required by the existing content rules.

Do not collapse the two editions into a single paraphrase that hides what each one said. Do not treat an LLM-generated confidence score as evidence.

### 8. Required workflow and final coverage audit

1. Verify the identity, edition date, completeness and official source URL of both documents. Note material differences in scope, classification, length or publication context.
2. Read and map both editions. Create a topic inventory from their substance, not just headings.
3. Match corresponding topics and aliases across editions, even when their wording or placement differs.
4. Compare each matched topic against the dimensions in section 3. Track unchanged topics as well as candidate changes.
5. Draft candidate findings with paired evidence and neutral language. Use deterministic extraction/search to assist discovery, never as the sole basis for semantic conclusions.
6. Re-check all candidate additions and removals against the full newer/older document respectively. Search synonyms and adjacent sections before treating a topic as absent.
7. Remove duplicate, overlapping, purely lexical and unsupported findings. Split only when the underlying changes are genuinely distinct.
8. Rank the most significant findings for the three-item executive summary; retain the complete detailed inventory.
9. Complete a coverage audit showing every major topic considered, whether it appears in each edition, its assessment result (changed, added, dropped, unchanged, structural-only, not found or not applicable), and whether it has been reviewed.
10. Hand off unresolved questions and evidence gaps explicitly. Do not mark the page reviewed or publish tracker interpretations until the repository's human approval rules are satisfied.

### 9. Quality bar before calling a comparison complete

A comparison is not complete merely because it has a summary, a few keyword differences or three executive highlights. Before marking it reviewed, confirm that:

- Both source editions were reviewed at topic level, not just through an automated diff.
- The coverage audit accounts for the major topics in both editions.
- Every material change has its own clear topic and change dimension.
- Detailed findings are not capped at three and include all supported material changes; a dozen-plus is expected when warranted by the documents.
- Structural changes are not presented as substantive changes without supporting assessment differences.
- Added and dropped claims survive a semantic full-document check, not just a literal text search.
- Every finding has verifiable evidence, with both sides cited where applicable.
- Numeric comparisons are genuinely comparable and caveats are preserved.
- The executive summary reflects significance rather than convenience.
- Uncertainties, limitations and items needing human judgment are visible.
- Existing quote verification, review-status and tracker-reading approval rules remain in force.

When tools or context prevent a complete review, state exactly what was and was not examined. Never imply full-document coverage from partial excerpts.

## Recording a comparison in the content model

How a comparison is written into the site when it follows the protocol above (roadmap V6).

- Every finding carries a classification: `substantive` when the assessment itself changed, `structural` when only the organization, terminology or presentation changed. A structural finding also carries a neutral change category.
- Every finding names a canonical topic, the change dimensions involved, what each edition assessed, what specifically changed, why it matters to a reader, and a reviewer note. `change`, `significance` and `findingStatus` are required by `pnpm content:check`.
- Structural findings are rendered apart from the substantive ones and are never ranked in the executive summary. The three Top changes blocks rank substantive findings only.
- A changed finding needs evidence from both editions. An added finding needs evidence from the newer edition. A dropped finding needs evidence from the older edition and a reviewer note recording where and how the newer edition was searched, because absence is not evidence.
- The same quote is never used by two findings, and two findings never cover the same topic and dimension.
- A finding that quotes a number carries a note on the unit, denominator, time window and definition. Two figures that measure different things are not a comparison.
- Every page built this way carries a topic coverage audit: one row per topic considered, with the pages in each edition, the result (`changed`, `added`, `dropped`, `unchanged`, `structural`, `not-found`, `not-applicable`) and whether a person has reviewed the row. Topics with no material change are listed in the audit rather than dropped silently.
- A coverage row that a person has not checked yet stays `reviewed: false` with a note saying what is still open. The page stays `reviewStatus: "draft"` until the repository's human approval rules are satisfied.
- The full review output (topic inventory, coverage audit, open questions) belongs in `docs/reviews/`, not only in the published page.

## After a work item ships: roadmap and deploy log

Follow this checklist whenever a work item (feature, bug fix or audit finding) is built, merged or deployed, so the records stay current for the next agent.

- [ ] **Roadmap entry with a status.** Every work item has an entry in `ROADMAP.md` with a status, added in the same PR or before work starts. Update that status as the item moves: planned, in progress, in review, then done. Use the status words from the status legend in `ROADMAP.md`.
- [ ] **Mark completed items Done in the feature PR.** When a feature PR completes a work item, mark that item **Done** directly in that PR's `ROADMAP.md`, with the PR number or other details in the Status cell. Do not leave it as `In review (this PR)` for a second PR to change later. Merging the feature PR then syncs the item to Done on Plane. Mike: "just go ahead and create a PR to update all the projects now" (Dec 19, 2026, relayed by Product Lead).
- [ ] **Update `DEPLOY.md` after a deploy.** Once an item is merged and deployed, record in `DEPLOY.md` (in the state table and the deployment log):
  - the production deployment ID,
  - the commit SHA that was deployed,
  - the date and time in PT,
  - the rollback deployment ID and its commit,
  - Mike's approval for that deploy, quoted word for word.
- [ ] **Record the deploy in `ROADMAP.md`.** Add it to the deploy log there (the M3 Launch table) with the PR number, the commit and the deployment ID.
- [ ] **Fold deploy-log updates into the next regular PR.** Do not open a standalone deploy-log PR right after every deploy. Put the `DEPLOY.md` update and the `ROADMAP.md` deploy-log line for a production deploy into the next regular PR (feature, fix or docs) instead. Never open a second follow-up PR just to flip statuses or log a deploy. The same Dec 19, 2026 decision from Mike applies.
- [ ] **Only record what is live.** Never mark something deployed unless it is actually live in production. Never deploy just because a PR merged. Every deploy needs Mike's own OK, and one OK covers one deploy.
- [ ] **Follow the structure and status legend in `ROADMAP.md`.** Put updates in the existing entries and in the existing deploy log, using the status words from the legend. Do not add duplicate sections.
