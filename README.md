# Gov Patch Notes

A tracker of recurring federal tech reports. Each report series links to its year-over-year editions, and each new edition gets a plain summary of what changed, what was added, and the impacts and risks.

Status: live at https://gov-patch-notes.pages.dev, production deployment `d0e35aa9-2ed2-4720-89d2-4ac6b4508703` (Dec 23, 2026, 2:32 PM PT, commit `e1ba64e`). Each comparison page labels its own review state. See `ROADMAP.md` for the v1 plan and `DEPLOY.md` for hosting.

## Structure

- Series: a recurring report, for example the ODNI Annual Threat Assessment.
- Edition: one year or release of a series, linked out to the official source.
- Change page: an edition compared with the previous edition. It opens with an executive summary (up to 3 "Top changes" blocks and an optional one-line summary), then changed, added, dropped, and impacts and risks in two parts.

Routes: `/` (series list), `/series/[series]/`, `/series/[series]/[edition]/`, `/themes/`, `/themes/[theme]/`, `/methodology/`.

## What is here

- `src/content/`: typed content (`types.ts`, `themes.ts`, `sample.ts`). The content holds the published comparisons, each with its review state.
- `src/lib/content.ts`: lookups, the reading approval gate and `validateCorpus`.
- `src/app/` and `src/components/`: Next.js app (static export) and its components. Styles are hand-written CSS in `src/app/globals.css`.
- `public/fonts/`: self-hosted Public Sans and Source Serif (SIL OFL 1.1) with their licenses.
- `docs/design-shots/`: mockup versus app screenshots at 1280 and 390 widths.
- `scripts/check-content.ts`: fails when content breaks a rule.
- `tests/unit/` (Vitest) and `tests/e2e/` (Playwright with axe).
- `docs/scope.md`: the research scoping doc the plan comes from.
- `ROADMAP.md`, `DEPLOY.md`, `AGENTS.md`.

## Run it

```bash
pnpm install
pnpm dev             # http://localhost:3000
pnpm build           # static export to out/
pnpm exec playwright install chromium && pnpm test:e2e
```

## Sources and licensing

US government works are generally public domain (17 USC 105), but reports can contain third-party material. This site links to the official PDFs and does not host them. It is not affiliated with any agency and uses no seals or logos.
