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
2. **Two-part impacts and risks.** "Stated by the source" is quoted from the report. "Tracker's reading" is the tracker's own interpretation and renders only when `reading.approved` is true with `approvedBy` and `approvedOn`. Mike approves readings. Unapproved reading text must never reach the static export (a Playwright test greps `out/`).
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
