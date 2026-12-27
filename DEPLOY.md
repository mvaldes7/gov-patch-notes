# Deploy (Cloudflare free tier only)

The site is a Next.js static export (`out/`). It will be hosted on a free Cloudflare Pages project as a **direct upload**. There is no Git connection, no deploy workflow and no GitHub secrets. Do not add any of those without Mike's OK.

Everything here fits the Cloudflare free plan. Do not enable a paid plan, add a payment method, attach a custom domain, or bind Workers, KV, D1, R2 or secrets.

## State

The free Pages project `gov-patch-notes` is live. There is no custom domain, no Git connection, and no other Cloudflare resources (no Workers, KV, D1, R2, previews, or secrets).

| Resource | Type | URL | State |
| --- | --- | --- | --- |
| `gov-patch-notes` | Pages project (direct upload, no Git) | https://gov-patch-notes.pages.dev | Created Dec 4, 2026, 7:40 AM PT; production branch `main`; no custom domain |
| Production deployment `d0e35aa9-2ed2-4720-89d2-4ac6b4508703` | Current production deploy | https://gov-patch-notes.pages.dev (unique URL: https://d0e35aa9.gov-patch-notes.pages.dev) | Deployed Dec 23, 2026, 2:32 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 27, 2026): production environment, latest stage success, and the project's current production deployment. Commit `e1ba64e6dd9dc870d3ba1259143d8ab598403cb0` (main, PR #36, which includes PR #35). Approval: Mike: "Approve building and deploying gov-patch-notes main at commit e1ba64e6dd9dc870d3ba1259143d8ab598403cb0 to production (gov-patch-notes.pages.dev) with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY set at build time" (relayed by Product Lead). **Rollback:** `7a3e0ad4-d8fd-433d-ae59-5a3ee5949e54` (commit `9be3b92fa29cda4a8919b15617fd9ce9e63d2376`, PR #34). |
| Production deployment `7a3e0ad4-d8fd-433d-ae59-5a3ee5949e54` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://7a3e0ad4.gov-patch-notes.pages.dev) | Deployed Dec 20, 2026, 6:10 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 23, 2026): production environment, latest stage success, and the project's current production deployment. Commit `9be3b92fa29cda4a8919b15617fd9ce9e63d2376` (main, PR #34). Approval: Mike: "Approve building and deploying gov-patch-notes main at commit 9be3b92fa29cda4a8919b15617fd9ce9e63d2376 to production (gov-patch-notes.pages.dev) with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY set at build time" (Dec 20, 2026). **Rollback:** `52995fb1-67df-4a81-acee-a692d3fc8fe2` (commit `ea74c35035387c6dfaaf31a1a3c7f31b68b427ba`, PR #32 + PR #33). |
| Production deployment `52995fb1-67df-4a81-acee-a692d3fc8fe2` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://52995fb1.gov-patch-notes.pages.dev) | Deployed Dec 20, 2026, 5:28 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 20, 2026): production environment, latest stage success, and the project's current production deployment. Commit `ea74c35035387c6dfaaf31a1a3c7f31b68b427ba` (main, PR #32 + PR #33). Approval: Mike approved via Product Lead card (one OK, one deploy). **Rollback:** `9ab7c436-2441-40f6-bb2f-f16db9a18b77` (commit `f6b0438ee818ccd942447e3f328203c5d6a40620`, PR #31). |
| Production deployment `9ab7c436-2441-40f6-bb2f-f16db9a18b77` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://9ab7c436.gov-patch-notes.pages.dev) | Deployed Dec 20, 2026, 12:26 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 20, 2026): production environment, latest stage success, and the project's current production deployment. Commit `f6b0438ee818ccd942447e3f328203c5d6a40620` (main, PR #31). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `124a8a2f-c64c-4f12-94a8-ceafa7c9e068` (commit `4ce270ce36f0fc99a5a1831f4bdb8b0c51dbe73f`). |
| Production deployment `124a8a2f-c64c-4f12-94a8-ceafa7c9e068` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://124a8a2f.gov-patch-notes.pages.dev) | Deployed Dec 20, 2026, 11:50 AM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 20, 2026): production environment, latest stage success, and the project's current production deployment. Commit `4ce270ce36f0fc99a5a1831f4bdb8b0c51dbe73f` (main, PR #30). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `9ea00d71-3571-4e97-91ff-611128e54fd3` (commit `607fdf8f57f179f861a1a2d6072ab0069bf0e961`). |
| Production deployment `9ea00d71-3571-4e97-91ff-611128e54fd3` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://9ea00d71.gov-patch-notes.pages.dev) | Deployed Dec 20, 2026, 11:32 AM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 20, 2026): production environment, latest stage success, and the project's current production deployment. Commit `607fdf8f57f179f861a1a2d6072ab0069bf0e961` (main, PR #29). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `66099a60-771d-484d-b70d-8f328db8d8b1` (commit `7cacafe4d6686509e79ec2483f243e089266d323`). Superseded by `124a8a2f` (Dec 20, 2026, 11:50 AM PT), which ships PR #30. |
| Production deployment `66099a60-771d-484d-b70d-8f328db8d8b1` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://66099a60.gov-patch-notes.pages.dev) | Deployed Dec 20, 2026, 12:08 AM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 20, 2026). Commit `7cacafe4d6686509e79ec2483f243e089266d323` (main, PR #28). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `353f3956-c82a-4239-89d0-80c1d368a14e` (commit `5b046e33cb28e798ec63c92f540ed42705516880`). Superseded by `9ea00d71` (Dec 20, 2026, 11:32 AM PT), which ships PR #29. |
| Production deployment `353f3956-c82a-4239-89d0-80c1d368a14e` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://353f3956.gov-patch-notes.pages.dev) | Deployed Dec 13, 2026, 7:40 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 16, 2026). Commit `5b046e33cb28e798ec63c92f540ed42705516880` (main, PR #21). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `afd539df-65e5-493a-870e-0efe5f03b9a0` (commit `3487be4944fd6bd114966c6ccd18a31f634c1465`). Superseded by `66099a60` (Dec 20, 2026), which ships PR #22 and later PRs through #28. |
| Production deployment `afd539df-65e5-493a-870e-0efe5f03b9a0` | Previous production deploy (rollback target) | Unique URL: https://afd539df.gov-patch-notes.pages.dev | Deployed Dec 12, 2026, 6:50 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 16, 2026). Commit `3487be4944fd6bd114966c6ccd18a31f634c1465` (main, PR #20). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `c78642c0-603d-47ee-beaa-85bf26d42513` (commit `63270f44a43458a69f7267ab3dd948470e37e649`). |
| Production deployment `c78642c0-603d-47ee-beaa-85bf26d42513` | Previous production deploy (rollback target) | Unique URL: https://c78642c0.gov-patch-notes.pages.dev | Deployed Dec 11, 2026, 5:13 PM PT (America/Los_Angeles), per the Cloudflare Pages API (checked Dec 16, 2026). Commit `63270f44a43458a69f7267ab3dd948470e37e649` (main, PR #19). Mike's OK for this deploy is not recorded in the repo. **Rollback:** `89b1c07b-e232-46d3-b7e8-bd2270df641c` (commit `5fce254be06cd7c3138ce7ae00a8d470979c90df`). |
| Production deployment `89b1c07b-e232-46d3-b7e8-bd2270df641c` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://89b1c07b.gov-patch-notes.pages.dev) | Deployed Dec 11, 2026, about 12:20 PM PT (America/Los_Angeles), per Product Lead. Commit `5fce254be06cd7c3138ce7ae00a8d470979c90df` (main, PR #18). Mike's OK: "deploy to the site" (relayed by Product Lead). Check on Dec 11, 2026: the unique URL and the production URL both return 200 for `/` and `/series/fbi-ic3/2024/`, and the IC3 page is identical on both. **Rollback:** `7e0a6cca-91a2-40f9-bf88-1b084c3b0893` (commit `9348d8774ec9fa93354377f3eac4c31b88b7eaf7`). |
| Production deployment `7e0a6cca-91a2-40f9-bf88-1b084c3b0893` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://7e0a6cca.gov-patch-notes.pages.dev) | Deployed Dec 11, 2026, about 10:46 AM PT (America/Los_Angeles), via wrangler with `--commit-hash`. Commit `9348d8774ec9fa93354377f3eac4c31b88b7eaf7` (main, PR #16). Mike's OK: "Yes, deploy 9348d87" (relayed by Product Lead). Live checks: `/` returns 200, `/series/odni-ata/2026/` shows changed-21, changed-22 and the full changed-5 sentence, and the unapproved-reading sentinel text is absent; the IC3 and CISA pages return 200. `/series` returns 404 on this deploy and on `a14d6b27` as well, so it is pre-existing (see ROADMAP M3-11). **Rollback:** `a14d6b27-c477-48c4-9ba0-cb70a26b13b2`. |
| Previous production `a14d6b27-c477-48c4-9ba0-cb70a26b13b2` | Previous production deploy (rollback target) | https://gov-patch-notes.pages.dev (unique URL: https://a14d6b27.gov-patch-notes.pages.dev) | Deployed Dec 10, 2026, 7:39 AM PT (America/Los_Angeles). Commit `e8de5615a5d7be77a1ec8da5706f055e249c44b1` (main, PR #14). **Rollback:** `71b681e2-a8af-4798-bd05-bd1d33d16104`. |
| Previous production `71b681e2-a8af-4798-bd05-bd1d33d16104` | Previous production deploy (rollback target) | Unique URL: https://71b681e2.gov-patch-notes.pages.dev | Deployed Dec 8, 2026, 10:45 AM PT (America/Los_Angeles). Commit `d78b8ebbbdbae61ac628d8f99283c7b4ffe4a1cd` (main, PR #10). Mike's OK: "now deploy to cloudflare". Direct route checks returned 200; browser validation found two 404 Next.js prefetch requests for methodology and themes. **Rollback:** `da062df6-f1db-44ce-94d5-52dbfc024aa1`. |
| Previous production `da062df6-f1db-44ce-94d5-52dbfc024aa1` | Previous production deploy (rollback target) | Unique URL: https://da062df6.gov-patch-notes.pages.dev | Deployed Dec 8, 2026, 10:13 AM PT. Commit `a122ba164b1d0ac7245808fb88da2396560f1041` (main, PR #8). |
| Previous production `4a5d5d00-e803-4fb1-bb4a-fdaabcbf744f` | Previous production deploy (rollback target) | Unique URL: https://4a5d5d00.gov-patch-notes.pages.dev | Deployed Dec 4, 2026, 10:29 AM PT. Commit `6c77fef799fe7396e79605e9fcd348ad44e6254f` (main, PR #4). |
| First production `7c739cfb-fa3d-4417-b301-d2939cd686dd` | First production deploy | Unique URL: https://7c739cfb.gov-patch-notes.pages.dev | Deployed Dec 4, 2026, 8:34 AM PT. Commit `723303efa8d4dd532cb15078e910ce722d3b32a1` (main, PR #2). |

### Deployment log

| When (PT) | Deployment ID | Unique URL | SHA | Rollback | OK |
| --- | --- | --- | --- | --- | --- |
| Dec 4, 2026, 8:34 AM PT | `7c739cfb-fa3d-4417-b301-d2939cd686dd` | https://7c739cfb.gov-patch-notes.pages.dev | `723303efa8d4dd532cb15078e910ce722d3b32a1` | None (first deploy) | Mike: "first deploy" (one OK, one deploy) |
| Dec 4, 2026, 10:29 AM PT | `4a5d5d00-e803-4fb1-bb4a-fdaabcbf744f` | https://4a5d5d00.gov-patch-notes.pages.dev | `6c77fef799fe7396e79605e9fcd348ad44e6254f` | `7c739cfb-fa3d-4417-b301-d2939cd686dd` | Mike: "can you push the latest Gov Patch PR to cloudflare" (one OK, one deploy) |
| Dec 8, 2026, 10:13 AM PT | `da062df6` | https://da062df6.gov-patch-notes.pages.dev | `a122ba164b1d0ac7245808fb88da2396560f1041` | `4a5d5d00-e803-4fb1-bb4a-fdaabcbf744f` | Mike: "push the updates to cloudflare" (one OK, one deploy) |
| Dec 8, 2026, 10:45 AM PT | `71b681e2-a8af-4798-bd05-bd1d33d16104` | https://71b681e2.gov-patch-notes.pages.dev | `d78b8ebbbdbae61ac628d8f99283c7b4ffe4a1cd` | `da062df6-f1db-44ce-94d5-52dbfc024aa1` | Mike: "now deploy to cloudflare" (one OK, one deploy) |
| Dec 10, 2026, 7:39 AM PT | `a14d6b27-c477-48c4-9ba0-cb70a26b13b2` | https://a14d6b27.gov-patch-notes.pages.dev | `e8de5615a5d7be77a1ec8da5706f055e249c44b1` | `71b681e2-a8af-4798-bd05-bd1d33d16104` | Mike: "Yes, deploy e8de5615" (relayed by Product Lead; one OK, one deploy) |
| Dec 11, 2026, about 10:46 AM PT | `7e0a6cca-91a2-40f9-bf88-1b084c3b0893` | https://7e0a6cca.gov-patch-notes.pages.dev | `9348d8774ec9fa93354377f3eac4c31b88b7eaf7` | `a14d6b27-c477-48c4-9ba0-cb70a26b13b2` | Mike: "Yes, deploy 9348d87" (relayed by Product Lead; one OK, one deploy) |
| Dec 11, 2026, about 12:20 PM PT | `89b1c07b-e232-46d3-b7e8-bd2270df641c` | https://89b1c07b.gov-patch-notes.pages.dev | `5fce254be06cd7c3138ce7ae00a8d470979c90df` | `7e0a6cca-91a2-40f9-bf88-1b084c3b0893` | Mike: "deploy to the site" (relayed by Product Lead; one OK, one deploy) |
| Dec 11, 2026, 5:13 PM PT | `c78642c0-603d-47ee-beaa-85bf26d42513` | https://c78642c0.gov-patch-notes.pages.dev | `63270f44a43458a69f7267ab3dd948470e37e649` | `89b1c07b-e232-46d3-b7e8-bd2270df641c` | Not recorded in the repo (PR #19) |
| Dec 12, 2026, 6:50 PM PT | `afd539df-65e5-493a-870e-0efe5f03b9a0` | https://afd539df.gov-patch-notes.pages.dev | `3487be4944fd6bd114966c6ccd18a31f634c1465` | `c78642c0-603d-47ee-beaa-85bf26d42513` | Not recorded in the repo (PR #20) |
| Dec 13, 2026, 7:40 PM PT | `353f3956-c82a-4239-89d0-80c1d368a14e` | https://353f3956.gov-patch-notes.pages.dev | `5b046e33cb28e798ec63c92f540ed42705516880` | `afd539df-65e5-493a-870e-0efe5f03b9a0` | Not recorded in the repo (PR #21) |
| Dec 20, 2026, 12:08 AM PT | `66099a60-771d-484d-b70d-8f328db8d8b1` | https://66099a60.gov-patch-notes.pages.dev | `7cacafe4d6686509e79ec2483f243e089266d323` | `353f3956-c82a-4239-89d0-80c1d368a14e` | Not recorded in the repo (PR #28); previous production |
| Dec 20, 2026, 11:32 AM PT | `9ea00d71-3571-4e97-91ff-611128e54fd3` | https://9ea00d71.gov-patch-notes.pages.dev | `607fdf8f57f179f861a1a2d6072ab0069bf0e961` | `66099a60-771d-484d-b70d-8f328db8d8b1` | Not recorded in the repo (PR #29); previous production |
| Dec 20, 2026, 11:50 AM PT | `124a8a2f-c64c-4f12-94a8-ceafa7c9e068` | https://124a8a2f.gov-patch-notes.pages.dev | `4ce270ce36f0fc99a5a1831f4bdb8b0c51dbe73f` | `9ea00d71-3571-4e97-91ff-611128e54fd3` | Not recorded in the repo (PR #30); previous production |
| Dec 20, 2026, 12:26 PM PT | `9ab7c436-2441-40f6-bb2f-f16db9a18b77` | https://9ab7c436.gov-patch-notes.pages.dev | `f6b0438ee818ccd942447e3f328203c5d6a40620` | `124a8a2f-c64c-4f12-94a8-ceafa7c9e068` | Not recorded in the repo (PR #31); previous production |
| Dec 20, 2026, 5:28 PM PT | `52995fb1-67df-4a81-acee-a692d3fc8fe2` | https://52995fb1.gov-patch-notes.pages.dev | `ea74c35035387c6dfaaf31a1a3c7f31b68b427ba` | `9ab7c436-2441-40f6-bb2f-f16db9a18b77` | Mike approved via Product Lead card (one OK, one deploy); previous production |
| Dec 20, 2026, 6:10 PM PT | `7a3e0ad4-d8fd-433d-ae59-5a3ee5949e54` | https://7a3e0ad4.gov-patch-notes.pages.dev | `9be3b92fa29cda4a8919b15617fd9ce9e63d2376` | `52995fb1-67df-4a81-acee-a692d3fc8fe2` | Mike: "Approve building and deploying gov-patch-notes main at commit 9be3b92fa29cda4a8919b15617fd9ce9e63d2376 to production (gov-patch-notes.pages.dev) with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY set at build time" (Dec 20, 2026); previous production |
| Dec 23, 2026, 2:32 PM PT | `d0e35aa9-2ed2-4720-89d2-4ac6b4508703` | https://d0e35aa9.gov-patch-notes.pages.dev | `e1ba64e6dd9dc870d3ba1259143d8ab598403cb0` | `7a3e0ad4-d8fd-433d-ae59-5a3ee5949e54` | Mike: "Approve building and deploying gov-patch-notes main at commit e1ba64e6dd9dc870d3ba1259143d8ab598403cb0 to production (gov-patch-notes.pages.dev) with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY set at build time" (relayed by Product Lead); current production |

## Contact form access key (V2-13)

The `/contact/` page sends recommendations and feedback through the Web3Forms free tier, which forwards them to the configured Web3Forms destination. The destination email is hidden from visitors.

- The form reads `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` at build time. `NEXT_PUBLIC_` values are written into the static files, so the key is visible to anyone who reads the site's JavaScript; that is how Web3Forms client-side forms work. Do not commit the key or any `.env` file (`.gitignore` ignores `.env*`).
- If the variable is unset when `pnpm build` runs, as in CI and local builds today, `/contact/` still builds and shows "Form submission is not configured in this build." and sends nothing.
- Setting the key for a production build, or changing the Web3Forms destination, is an environment change and needs Mike's OK, like any deploy.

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
- No unapproved Our Take text is anywhere in the served pages (every reading that is not approved, or is approved without an approver and date, as checked by the Playwright export test)
- `/contact/` does not show "Form submission is not configured in this build." (look only; do not submit the form)
- No browser console errors, including at a 360px-wide viewport

Cloudflare may return `error code: 1010` to requests with no browser User-Agent. Use a normal browser, Playwright, or curl with a browser User-Agent.

Log the new deployment id, commit and rollback target in this file and in `ROADMAP.md` (M3-3).

## Log the result

After every future deploy, add a row to the deployment log above (id, unique URL, SHA, PT date and time, rollback target) and update `ROADMAP.md` (M3-3). The previous production deployment is the rollback target once there is one.
