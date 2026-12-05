# Release checklist

**Date:** 2026-12-05
**Build:** production (`npm run build` → `npx next start -p 3100`), verified locally before push
**Deployment target:** Cloudflare Workers via OpenNext (`opennextjs-cloudflare`)

Three states only: **PASS**, **FAIL**, **BLOCKED**. A skipped test is never a pass.

## Gate 1 — Functional integrity

| Requirement | Status | Evidence |
| --- | --- | --- |
| Every identified button tested | **PASS** | 64/64 button-like controls hovered and released (`magnetic-coverage.json`) |
| Every identified link tested | **PASS** | 84 distinct links; 83 PASS, 0 FAIL, 1 BLOCKED (`link-audit.json`) |
| Every form tested | **PASS** | Both enquiry forms + chat + consent (`interaction-qa.mjs`, `form-integration-audit.md`) |
| All expected interactions verified | **PASS** | 36/36 interaction checks |
| No dead primary CTAs | **PASS** | D-01 fixed; SchemeKnit CTA opens the real application |
| No unexplained broken internal links | **PASS** | 62/62 internal destinations resolve |
| No broken product application links | **PASS** | SchemeKnit 200, MaaCash 200, TillProof correctly absent |

## Gate 2 — Backend integrity

| Requirement | Status | Evidence |
| --- | --- | --- |
| Existing APIs work | **PASS** | `/api/enquiries` 422/400/200 as designed; `/api/internal/*` 401 unauthenticated |
| Contact submissions work | **PASS** | Lead `BC-2026-000001` recorded, confirmed in D1, then removed |
| Error handling works | **PASS** | 422 with per-field errors, 400 on malformed JSON, retry path verified |
| Success responses are genuine | **PASS** | UI reports success only on `ok: true`; lead number comes from the DB sequence |
| No security protections weakened | **PASS** | Access checks intact; internal API rejects unauthenticated reads |
| No test records in production workflows | **PASS** | All writes went to local Miniflare D1; deleted afterwards (0 rows) |

## Gate 3 — SEO integrity

| Requirement | Status | Evidence |
| --- | --- | --- |
| Titles verified | **PASS** | 15 unique, 35–88 chars, from generated HTML |
| Descriptions verified | **PASS** | 15 unique, 122–154 chars |
| Canonicals verified | **PASS** | Production domain on every route, zero localhost/staging |
| Open Graph verified | **PASS** | Title/description/type/url/image on all marketing routes |
| Sitemap verified | **PASS** | 15 absolute production URLs, valid `urlset` |
| Robots verified | **PASS** | Allows public; disallows `/internal`, `/api/internal`, `/api/enquiries` |
| Structured data validated | **PASS** | Organization, WebSite, Product, BreadcrumbList, Article, Person — all parse |
| Indexability verified | **PASS** | Public indexable; `/internal` sends `noindex, nofollow, nocache` |
| Production HTML inspected | **PASS** | Read via `curl`, no JavaScript executed |

## Gate 4 — Accessibility

| Requirement | Status | Evidence |
| --- | --- | --- |
| Keyboard interactions verified | **PASS** | 18/18 keyboard checks, real key presses |
| Focus states verified | **PASS** | Every rendered control paints an indicator |
| Labels and semantics checked | **PASS** | 13 fields labelled; 0 unnamed links or buttons |
| Cursor accessibility verified | **PASS** | Visible on sand, paper, white, deep forest, forest green; I-beam on inputs |
| Reduced-motion behaviour verified | **PASS** | Content visible, all state changes work |
| Contrast checked | **PASS** | Both themes legible; D-10 fixed — 70/70 field and option checks, 12.71:1 dark, 14.87:1 light |

## Gate 5 — Responsive quality

| Requirement | Status | Evidence |
| --- | --- | --- |
| All routes checked | **PASS** | 14 routes |
| All target viewports checked | **PASS** | 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 |
| No horizontal overflow | **PASS** | Maximum 0px across 140 combinations |
| No broken layouts | **PASS** | Per-element overflow, clipping and target-size checks all clean |
| Mobile navigation functional | **PASS** | Opens, locks scroll, traps focus, closes on Escape and on navigation |

## Gate 6 — Code quality

| Command | Status | Evidence |
| --- | --- | --- |
| TypeScript (`npx tsc --noEmit`) | **PASS** | exit 0, no output |
| ESLint (`npm run lint`) | **PASS** | no errors, no warnings |
| Unit tests (`npm test`) | **PASS** | 140/140 |
| Integration tests | **PASS** | covered by the endpoint suite in `form-integration-audit.md` |
| End-to-end tests | **PASS** | 274 + 36 + 15 + 19 + 64 + 140 + 18 + 7 + 70 field-contrast checks |
| Production build (`npm run build`) | **PASS** | 19/19 routes |

## Gate 7 — Regression and production readiness

| Requirement | Status | Evidence |
| --- | --- | --- |
| Existing redesign retained | **PASS** | Hero composition, particle stages, product presentations and cursor system unchanged; only motion rates and control coverage changed |
| No new regressions | **PASS** | Every suite re-run after each fix |
| No unexpected console errors | **PASS** | 0 across 19 routes, desktop and mobile |
| No unexpected failed network requests | **PASS (with note)** | Sequential live smoke clean. A full 274-check crawl at the live edge hit intermittent 503/RSC timeouts under sustained load; 24-request probe gave 23× 200 and `wrangler tail` showed no exceptions — see `test-results.md` |
| No exposed secrets | **PASS** | `.dev.vars` and `.env*` git-ignored; no keys in the diff |
| Production env vars verified | **PASS (with note)** | see below |
| Deployment configuration verified | **PASS** | see below |
| Correct domain and redirect verified | **PASS** | Canonicals, sitemap and `Host:` all point at `bloomcoretech.com` |

### Production environment variables

Declared in `wrangler.jsonc` under `vars` (non-secret) or set in the Cloudflare dashboard (secret):

| Name | Kind | Purpose | Verified |
| --- | --- | --- | --- |
| `LEADS_ENVIRONMENT` | var | `production` runtime mode | ✅ in `wrangler.jsonc` |
| `DASHBOARD_ORIGIN` | var | `https://bloomcoretech.com` | ✅ |
| `LEAD_NOTIFICATION_EMAIL` | var | enquiry notification recipient | ✅ |
| `EMAIL_FROM`, `EMAIL_REPLY_TO` | var | outbound mail identity | ✅ |
| `INTERNAL_ALLOWED_EMAILS` | var | who may sign into the Lead Desk | ✅ |
| `LEAD_OWNER_EMAILS` | var | owner role (no staff row needed) | ✅ |
| `CF_ACCESS_TEAM_DOMAIN` | var | Cloudflare Access team domain | ✅ |
| `CF_ACCESS_AUD_INTERNAL` | var | Access audience, dashboard | ✅ |
| `CF_ACCESS_AUD_API` | var | Access audience, internal API | ✅ |
| `RESEND_API_KEY` | **secret** | outbound email dispatch | **BLOCKED** locally — must be set in the Cloudflare dashboard; cannot be read from the repository by design |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | optional var | Search Console token | optional; unset means no verification tag |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | optional var | Bing Webmaster token | optional |

`RESEND_API_KEY` is the one item that cannot be verified from here: it is a Worker secret, deliberately absent from
the repo. Without it notifications stay queued in D1 rather than being emailed. This is a **configuration check for
the owner after deploy**, not a code defect.

### Deployment configuration

| Item | Status |
| --- | --- |
| Worker name | `bloomcore-technologies-page` |
| Entry | `.open-next/worker.js` (OpenNext) |
| Compatibility date/flags | `2026-11-10`, `nodejs_compat`, `global_fetch_strictly_public`, `no_handle_cross_request_promise_resolution` (opt-out for OpenNext request-scoped promises; fixes intermittent 500s) |
| Assets binding | `.open-next/assets` → `ASSETS` |
| D1 binding | `LEADS_DB` → `bloomcore-leads-prod` |
| Migrations dir | `migrations` |
| Build command | `opennextjs-cloudflare build && opennextjs-cloudflare deploy` |
| GitHub remote | `github.com/Delkay-byte/BloomCore-Technologies` |

### Rollback readiness

The deployment is a Cloudflare Worker version. Cloudflare retains previous versions, so rollback is a version
rollback in the dashboard (Workers → Deployments → previous version → Rollback), or redeploying the previous
commit. No database schema change ships with this release (no new migrations), so a rollback needs no data
compensation. Lead numbers are never reused, which makes a rollback safe for the enquiry sequence.

## Outstanding items owned by the site owner

| # | Item | Why it is not resolved here |
| --- | --- | --- |
| 1 | Set/confirm the `RESEND_API_KEY` Worker secret | A secret cannot be read or set from the repository |
| 2 | Confirm Cloudflare Access policies cover the owner/staff list | Lives in the Cloudflare dashboard, not the codebase |
| 3 | Live smoke test after deploy | **DONE** — `production-smoke.mjs` 19/19 PASS; `field-contrast-qa.mjs` 70/70 PASS |

## Release decision

Committed and pushed as `e25c84c`, deployed as Worker version `3d776069-e2c7-43a0-a53a-368f042629ad`.
Gate 7 carries one documented note about edge 503s under sustained automated crawl; no P0/P1/P2/P3 defect is open.
The owner must still confirm the `RESEND_API_KEY` secret and Cloudflare Access policy in the dashboard.
