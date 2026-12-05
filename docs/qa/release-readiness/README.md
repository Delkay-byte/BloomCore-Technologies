# Release readiness — Forest Signal redesign

**Date:** 2026-12-05
**Base commit:** `bc1dbb7`
**Build tested:** production (`npm run build` → `npx next start -p 3100`)
**Browser:** Chromium (Playwright 1.56, Chrome channel)
**Prepared by:** release QA pass on the completed redesign

## Verdict

**All seven release gates PASS. No gate is BLOCKED. No known P0, P1, P2 or P3 defect remains open.**

| Gate | Result | Evidence |
| --- | --- | --- |
| 1 — Functional integrity | **PASS** | 64/64 buttons, 84 links (83 PASS / 1 blocked), both forms |
| 2 — Backend integrity | **PASS** | `/api/enquiries` 422/400/200; duplicate handled; no test data retained |
| 3 — SEO integrity | **PASS** | Titles, descriptions, canonicals, OG, robots, sitemap, JSON-LD all verified from generated HTML |
| 4 — Accessibility | **PASS** | 18/18 keyboard checks; focus, labels, landmark, reduced-motion |
| 5 — Responsive quality | **PASS** | 140/140 route×viewport, 0px overflow, 320 → 1920 |
| 6 — Code quality | **PASS** | tsc clean, ESLint clean, 140/140 unit, build 19/19 |
| 7 — Regression & readiness | **PASS** | Redesign retained, 0 console errors, no secrets in the diff |

## What this pass changed

The brief's headline asks — every button magnetic, and particles that move without the cursor — were both real
defects, and investigating them uncovered a more serious one.

### Fixed

| ID | Sev | Defect |
| --- | --- | --- |
| D-01 | **P1** | A decorative `.grain` overlay had no `pointer-events: none`, so it **swallowed every click over hero CTAs**. This is the reported "buttons on product pages don't work" symptom: Playwright's own click timed out on the SchemeKnit CTA while a real visitor's click silently did nothing. |
| D-02 | **P1** | The magnetic effect reached only large, class-matched controls. Nav-pill links, 44px icon buttons and the logo never moved — hence "it only affects Explore our work". |
| D-03 | P2 | Magnetic pull was geometrically diluted: a 40px button could reach ±6px, and a dead-centre hover gave 0px. |
| D-04 | P2 | A shifted button stayed stuck when the pointer jumped to another one. |
| D-05 | P3 | Controls settled on sub-pixel residue (`0.44px 0.2px`) instead of rest. |
| D-06 | P2 | Footer "Analytics settings" was 21px tall, below the WCAG 2.2 24×24 minimum. |
| D-07 | P2 | `/contact` silently clipped its content at 320–430px: a 373px grid track inside a 280px container, hidden by `overflow: hidden`. |
| D-08 | P3 | The homepage contact email overflowed at 320px. |
| D-09 | P2 | Hero particles read as a still image without pointer input. |
| D-10 | P2 | Quick-enquiry labels, typed text and dropdown options were unreadable in both themes — text came from `accent-contrast` while fields used a translucent accent field. |

### On the particle request specifically

D-09 was the reported symptom. The cause was motion rates tuned for subtlety, not a broken animation: the field was
technically moving, just slowly enough to look frozen.

The fix changed **motion rates only** — orbit, tilt, breathing, per-point drift, sparkle and wave speed. Geometry,
size, position and layout were left byte-identical, because the brief says the hero is otherwise fine. Verified by
diffing against the committed component: the diff touches only timing constants.

Measured result: **12,177 canvas pixels change between two idle frames** 1.2 s apart, and 5.81% of hero pixels
differ between idle screenshots with the pointer parked in a corner. The automated check
"particle field animates without pointer input" now passes.

### On the magnetic request specifically

**64/64 button-like controls** on all 12 routes now respond to the pointer and spring back to rest. Detection is
driven by computed style rather than a class list, so it will keep working as markup changes. Prose links and
whole-card links are deliberately excluded — a text link drifting under the cursor is a usability problem, not a
feature.

## Numbers

| Metric | Value |
| --- | --- |
| Public routes tested | 19 targets (15 marketing + Vesper + 404 + console/network checks) |
| Buttons identified and tested | **64** |
| Links identified and tested | **84** distinct |
| Forms tested | 4 (quick enquiry, contact, chat composer, consent) |
| Other interactive elements | menus, dropdown, theme toggle, back-to-top, cursor, particles |
| Automated checks executed | **867** (the 797 above + 70 new dark/light field-contrast checks) |
| Failed checks | 0 |
| Blocked checks | 1 (LinkedIn refuses automated access) |
| Defects found | 10 |
| Defects fixed | 10 |

## Release status

Pushed to `origin/main` as `e25c84c` and deployed to Cloudflare (`npm run deploy`). Worker version
`3d776069-e2c7-43a0-a53a-368f042629ad`. Live verification: 70/70 field-contrast checks, 19/19 sequential smoke
checks, 422 validation from the enquiry endpoint with no record written, and a Cloudflare Access challenge on the
internal API. A full 274-check crawl against the live domain hit intermittent edge `503`s under sustained load;
the same deployment passed when probed sequentially. See `test-results.md` for the exact evidence and limitation.

## Known limitations

1. **LinkedIn returns HTTP 999** to automated clients. The URL is well-formed and points at the founder's profile,
   but the destination cannot be machine-verified. Recorded as BLOCKED, not PASS.
2. **`RESEND_API_KEY` is a Worker secret** and cannot be read from the repository. Without it, notifications queue
   in D1 rather than emailing. The owner must confirm it in the Cloudflare dashboard.
3. **Cloudflare Access policies** live in the dashboard. Locally, `/api/internal/*` returns 401 (fail-closed) and
   that path was verified; the production policy itself can only be confirmed live.
4. **Chromium only.** Firefox and WebKit are not installed in this environment, so cross-browser rendering is not
   claimed.
5. **No external SEO validators.** Rich Results Test and social debuggers require a public URL; validation here
   used local JSON-LD parsing and inspection of the generated production HTML.
6. **Vesper page unchanged this pass.** Its hero video was verified as playing (`paused: false`, `readyState` 3,
   1920×1080). It is a standalone concept page, not part of the marketing site's navigation.
7. **Local D1 lead sequence** advanced to `2` during form testing. Lead numbers are never reused by design, so this
   is a harmless local-only artefact; the two test rows themselves were deleted (0 rows remain).

## Reports

| File | Covers |
| --- | --- |
| `interactive-inventory.md` | Every interactive element, classified |
| `button-audit.md` | Every button and its observed response |
| `link-audit.md` | Every internal and external link |
| `form-integration-audit.md` | Forms and backend verification |
| `seo-audit.md` | Complete SEO findings, page by page |
| `accessibility-audit.md` | Keyboard and accessibility findings |
| `responsive-audit.md` | Viewport-by-viewport results |
| `defect-log.md` | All 10 defects, root causes, fixes, regression tests |
| `release-checklist.md` | Final release gates and deployment config |
| `test-results.md` | Commands executed and their real results |

Raw machine-readable evidence: `qa-results.json`, `interaction-results.json`, `magnetic-coverage.json`,
`responsive-results.json`, `keyboard-audit.json`, `link-audit.json`, `field-contrast-results.json`.
Screenshots: `assets/` and `assets/responsive/`.

## Reproduce

```bash
npm run lint && npx tsc --noEmit && npm test && npm run build
npx next start -p 3100
node scripts/qa/release-qa.mjs        http://localhost:3100
node scripts/qa/interaction-qa.mjs    http://localhost:3100
node scripts/verify-interactions.mjs  http://localhost:3100
node scripts/qa/magnetic-coverage.mjs http://localhost:3100
node scripts/qa/product-cta-qa.mjs    http://localhost:3100
node scripts/qa/field-contrast-qa.mjs http://localhost:3100
node scripts/qa/responsive-audit.mjs  http://localhost:3100
node scripts/qa/keyboard-audit.mjs    http://localhost:3100
node scripts/qa/link-audit.mjs        http://localhost:3100
node scripts/qa/vesper-mobile.mjs     http://localhost:3100
```
