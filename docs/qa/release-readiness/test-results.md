# Test results

**Date:** 2026-12-05
**Build under test:** production (`npm run build` → `npx next start -p 3100`)
**Node:** v22.23.2 · **Chromium:** Playwright 1.56 Chrome channel

Commands are recorded exactly as executed, with their real output.

## Gate 6 — Code quality

| Command | Result | Output |
| --- | --- | --- |
| `npx tsc --noEmit` | **PASS** | no output (exit 0) |
| `npm run lint` (`eslint`) | **PASS** | no errors, no warnings |
| `npm test` | **PASS** | `# tests 140 · # pass 140 · # fail 0` |
| `npm run build` | **PASS** | 19/19 routes; static + SSG + dynamic as expected |

### Build output (route summary)

```
Route (app)                          Size
├ ○ /                                static
├ ○ /about                           static
├ ○ /contact                         static
├ ○ /founder                         static
├ ○ /privacy                         static
├ ○ /products                        static
├ ○ /products/maacash                static
├ ○ /products/schemeknit             static
├ ○ /products/tillproof              static
├ ○ /resources                       static
├   /resources/[slug]                SSG (3 prerendered)
├ ○ /robots.txt                      static
├ ○ /services                        static
├ ○ /sitemap.xml                     static
├ ○ /work                            static
├ ƒ /internal/**                     dynamic (private console + API)
```

Static prerendering means all marketing metadata is present in the initial HTML — verified separately by reading
it with `curl`, with no JavaScript executed.

## Gate 1 — Functional integrity

### Route, SEO and accessibility crawl

```
node scripts/qa/release-qa.mjs http://localhost:3100
274/274 checks passed
```

Covers 19 route targets × desktop (1440×900) and mobile (390×844): status, title, description length, single `h1`,
`lang`, canonical, Open Graph, JSON-LD validity, duplicate IDs, image alt, named links and buttons, labelled fields,
horizontal overflow, every internal link resolving, the designed 404, zero console errors and zero same-origin
4xx/5xx.

### Interaction suite

```
node scripts/qa/interaction-qa.mjs http://localhost:3100
36/36 checks passed
```

Theme toggle and persistence, analytics consent (hidden over hero, appears after scroll, stores choice, GTM off
until granted), help chat (opens, answers, closes on Escape), quick enquiry and contact form validation and
submission, back-to-top, products dropdown, magnetic hover across pages, mobile menu with scroll lock and focus
trap, reduced motion, robots and sitemap.

### Button-by-button magnetic coverage

```
node scripts/qa/magnetic-coverage.mjs http://localhost:3100
TOTAL: 64/64 button-like controls magnetic across 12 routes
Console errors: 0
RESULT: PASS
```

### Product application links

```
node scripts/qa/product-cta-qa.mjs http://localhost:3100
PASS  SchemeKnit CTA href — https://schemeknit.bloomcoretech.com/
PASS  SchemeKnit CTA target=_blank
PASS  SchemeKnit CTA rel noopener — noopener noreferrer
PASS  SchemeKnit click opens application — https://schemeknit.bloomcoretech.com/
PASS  MaaCash CTA href — https://maacash.bloomcoretech.com/
PASS  TillProof exposes no production application link — no application links
PASS  no control is covered by another element — all clear
RESULT: PASS
```

### Link audit

```
node scripts/qa/link-audit.mjs http://localhost:3100
distinct links: 84  PASS 83  FAIL 0  BLOCKED 1
BLOCKED  https://www.linkedin.com/in/saviour-amegayie-ds  999  provider refuses automated access
```

## Gate 2 — Backend integrity

Direct endpoint verification (see `form-integration-audit.md` for the full table):

| Request | Status | Outcome |
| --- | --- | --- |
| `POST /api/enquiries` empty | 422 | per-field errors for all 5 fields |
| `POST /api/enquiries` invalid email | 422 | "Enter a valid email address…" |
| `POST /api/enquiries` valid | 200 | `leadNumber: BC-2026-000001`, record confirmed in D1 |
| `POST /api/enquiries` duplicate | 200 | `duplicate: true`, same lead number |
| `POST /api/enquiries` malformed JSON | 400 | "The request could not be read." |
| `GET /api/internal/leads` unauthenticated | 401 | "Sign in with the authorised BloomCore account." |

Test records were created only in the **local** Miniflare D1 and were deleted afterwards
(`leads: 0, lead_activity: 0, notifications: 0`).

## Gate 3 — SEO integrity

Verified against generated production HTML and live endpoints:

| Item | Evidence |
| --- | --- |
| Titles unique, 35–88 chars | 15 routes |
| Descriptions unique, 122–154 chars | 15 routes |
| Canonical on production domain | all routes, zero localhost/staging |
| Open Graph title/description/type/url/image | all marketing routes |
| `og:image` live | 200, `image/png`, 42,746 bytes, 1200×630 |
| `robots.txt` | allows public, disallows `/internal`, `/api/internal`, `/api/enquiries` |
| Sitemap | 15 absolute production URLs |
| `/internal` | `noindex, nofollow, nocache` |
| Structured data | Organization, WebSite, Product, BreadcrumbList, Article, Person — all valid |
| One `h1` per page | verified at 1440 and 390 |

## Gate 4 — Accessibility

```
node scripts/qa/keyboard-audit.mjs http://localhost:3100
18/18 checks passed
RESULT: PASS
```

Skip link, tab order, visible focus indicators, `Enter`/`Space` activation, `Escape` closing menus, form labels,
required marking, accessible error association, live-region announcement, single `h1`, landmarks, `lang`,
unnamed-control audit, reduced motion.

```
node scripts/verify-interactions.mjs http://localhost:3100
15/15 checks passed
```

Particle field paints and animates without pointer input, cursor aura tracks and enlarges, spotlight activates,
navbar turns glass, dropdown opens/closes, word reveal runs, no custom cursor on touch, 44px targets, light theme
ground, reduced-motion fallback.

## Gate 5 — Responsive quality

```
node scripts/qa/responsive-audit.mjs http://localhost:3100
TOTAL: 140/140 route×viewport combinations clean
RESULT: PASS
```

10 viewports (320 → 1920) × 14 routes. Maximum horizontal overflow: **0px**.

```
node scripts/qa/vesper-mobile.mjs http://localhost:3100
19/19 passed
```

Vesper burger menu, aria states, Escape, nav-click, resize close, hero video loaded and playing, no console errors.

## Gate 7 — Regression and production readiness

| Check | Result |
| --- | --- |
| Redesign retained (Agent Wave hero, particle stages, cursor system, product presentations) | PASS — composition unchanged; only motion rates and control coverage changed |
| Product statuses accurate | PASS — SchemeKnit available, MaaCash available, TillProof in development |
| No unexpected console errors | PASS — 0 across 19 routes, desktop and mobile |
| No unexpected failed network requests | PASS — no same-origin 4xx/5xx |
| No exposed secrets | PASS — form requests carry no credentials; no keys in the diff |
| Production env vars verified | see `release-checklist.md` |
| Deployment configuration verified | see `release-checklist.md` |

## Follow-up pass — form field and dropdown contrast (D-10)

Rerun after the contrast fix, against a fresh `npm run build` on `http://localhost:3100`:

```
node scripts/qa/field-contrast-qa.mjs http://localhost:3100
field contrast: 70/70 PASS
node scripts/qa/release-qa.mjs http://localhost:3100
274/274 checks passed
node scripts/qa/interaction-qa.mjs http://localhost:3100
36/36 checks passed
node scripts/qa/product-cta-qa.mjs http://localhost:3100
RESULT: PASS
npx tsc --noEmit
exit 0
npm run lint
0 errors, 0 warnings
npm test
# tests 140 · # pass 140 · # fail 0
npm run build
19/19 routes, compiled successfully
```

Every quick-enquiry and contact field, placeholder, label and `<option>` was measured in both themes.
Dark and light field pairs resolve to `rgb(241, 233, 214)` on `rgb(10, 42, 33)` (12.71:1) and
`rgb(15, 43, 33)` on `rgb(255, 253, 246)` (14.87:1). Raw evidence: `field-contrast-results.json`;
screenshots: `assets/field-contrast-{dark,light}-{quick,contact}.png`.

Native option popups cannot be captured by Playwright screenshots on this host, so verification uses the
computed option colour and its now-opaque background in a real Chromium session, recorded in the JSON.

### Live production observation

`qa-results.json` and `magnetic-coverage.json` hold a run made directly against `https://bloomcoretech.com` at
17:18 UTC. That run recorded intermittent 500/503 responses and Cloudflare "Worker exceeded resource limits"
pages on public routes — evidence that a live incident existed, not a local build failure. Direct rechecks of
`/` and `/products` returned 200. `wrangler.jsonc` now opts out of
`handle_cross_request_promise_resolution`, which drops OpenNext request-scoped cache promises after the
originating request ends. The OpenNext build completes with that flag; the live effect must be confirmed by
the post-deploy smoke test.

## Release and live verification

| Item | Result |
| --- | --- |
| Branch | `main` |
| Commit | `e25c84c test: fix dual-theme field contrast and complete release QA` |
| Push | `b066f10..e25c84c main -> main` |
| Deployment | `npm run deploy` — OpenNext build + `wrangler deploy` succeeded |
| Worker version | `3d776069-e2c7-43a0-a53a-368f042629ad` |
| Live field contrast | `node scripts/qa/field-contrast-qa.mjs https://bloomcoretech.com` — **70/70 PASS** |
| Live smoke | `node scripts/qa/production-smoke.mjs https://bloomcoretech.com` — **19/19 PASS** |
| Live enquiry endpoint | Empty POST returns **422** with field errors; no record written |
| Live internal API | **302** to Cloudflare Access login — protected, not public |

### Heavy-crawl caveat

Two full `release-qa.mjs` crawls against the live domain were interrupted by intermittent `503` responses and one
45s navigation timeout on RSC prefetch requests. A 24-request parallel probe returned **23× 200 and 1 client-side
fetch error**; `wrangler tail` showed every sampled request as `outcome: ok`, `status: 200`, `exceptions: []`, with
48–108 ms CPU time. The sequential 19-check smoke suite and the 70-check contrast suite then passed on the same
deployment. Conclusion: the intermittent failures appeared under sustained automated crawl load at the edge, not
as a reproducible application defect. The raw failing crawl is retained in `qa-results.json`. A second crawl was
aborted by a navigation timeout and produced no JSON, so it is recorded here as incomplete, not passed.

## Reproduce everything

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
npx next start -p 3100            # production build
node scripts/qa/release-qa.mjs        http://localhost:3100
node scripts/qa/interaction-qa.mjs    http://localhost:3100
node scripts/verify-interactions.mjs  http://localhost:3100
node scripts/qa/magnetic-coverage.mjs http://localhost:3100
node scripts/qa/product-cta-qa.mjs    http://localhost:3100
node scripts/qa/responsive-audit.mjs  http://localhost:3100
node scripts/qa/keyboard-audit.mjs    http://localhost:3100
node scripts/qa/link-audit.mjs        http://localhost:3100
node scripts/qa/vesper-mobile.mjs     http://localhost:3100
```

Raw data: `qa-results.json`, `interaction-results.json`, `magnetic-coverage.json`, `responsive-results.json`,
`keyboard-audit.json`, `link-audit.json`.
