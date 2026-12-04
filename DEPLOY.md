# Deploy (Cloudflare free tier only)

The site is a Next.js static export (`out/`). It will be hosted on a free Cloudflare Pages project as a **direct upload**. There is no Git connection, no deploy workflow and no GitHub secrets. Do not add any of those without Mike's OK.

Everything here fits the Cloudflare free plan. Do not enable a paid plan, add a payment method, attach a custom domain, or bind Workers, KV, D1, R2 or secrets.

## State

**The Pages project exists. Nothing has been deployed.** The project has zero deployments, production or preview.

| Resource | Type | URL | State |
| --- | --- | --- | --- |
| `gov-patch-notes` | Pages project (direct upload, no Git) | https://gov-patch-notes.pages.dev | Created Dec 4, 2026, 7:40 AM PT; production branch `main`; no custom domain; **zero deployments** |

Until the first deploy, https://gov-patch-notes.pages.dev does not serve the site.

## Every deploy needs Mike's OK

Each production (or preview) deploy needs **Mike's own OK**, and one OK covers exactly one deploy. Do not deploy because CI is green, because a PR merged, or because verification found a bug. Report and wait. Do not create temporary or workaround resources (gists, preview deployments, buckets, extra branches). If a deploy is blocked, stop and report.

Automatic PR preview deploys are not set up. Connecting the GitHub repo would need a GitHub app install and a separate OK.

## Steps (after Mike's OK)

Build exactly as CI does, from the commit being shipped:

```bash
unset DATABASE_URL
pnpm install --frozen-lockfile
pnpm lint && pnpm typecheck && pnpm test
pnpm content:check
pnpm build
```

Deploy the `out/` directory as a production deployment (branch `main`) with the commit hash of the commit being shipped. Either route works:

- The Cloudflare Pages API (for example through a connected Cloudflare connector): upload token, check-missing, upload, upsert-hashes, then create the deployment. Each call is capped at about 4 MB.
- `npx wrangler@4 pages deploy out --project-name gov-patch-notes --branch main --commit-hash <full-sha> --commit-message "<message>"`, with a Cloudflare token set up on the machine doing the deploy.

Never commit tokens. Use the exact project name `gov-patch-notes` so the URL stays `gov-patch-notes.pages.dev`.

## After a deploy

Check the live site, not only the unique deployment URL:

- https://gov-patch-notes.pages.dev returns 200 and lists the four series
- A series, an edition and a change page load, and deep links and refresh work
- Source links go to the official hosts
- The unapproved-reading sentinel text is not anywhere in the served pages
- No browser console errors, including at a 360px-wide viewport

Cloudflare may return `error code: 1010` to requests with no browser User-Agent. Use a normal browser, Playwright, or curl with a browser User-Agent.

Log the new deployment id, commit and rollback target in this file and in `ROADMAP.md` (M3-3).
