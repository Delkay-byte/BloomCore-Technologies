# Button audit

**Date:** 2026-12-05
**Build:** production (`next start`, http://localhost:3100)
**Harness:** `scripts/qa/magnetic-coverage.mjs`, `scripts/qa/product-cta-qa.mjs`, `scripts/qa/interaction-qa.mjs`
**Raw data:** `magnetic-coverage.json`, `interaction-results.json`

## Procedure

Each control was driven with real pointer input, not a synthetic event:

1. Load the route, wait for paint.
2. Scroll the control into view; skip anything under the sticky header or off-screen.
3. Move the pointer to the control's centre, then to a point near its lower-right edge (still inside).
4. Read the computed inline `translate`.
5. Move the pointer away, wait for the release spring, read `translate` again.

A control passes when it **offsets while hovered** and **returns to true rest** after the pointer leaves.

## Result — pointer response and return

| Route | Controls | Offset on hover | Returned to rest | Result |
| --- | --- | --- | --- | --- |
| `/` | 6 | 6 | 6 | PASS |
| `/about` | 5 | 5 | 5 | PASS |
| `/products` | 7 | 7 | 7 | PASS |
| `/products/schemeknit` | 5 | 5 | 5 | PASS |
| `/products/maacash` | 5 | 5 | 5 | PASS |
| `/products/tillproof` | 5 | 5 | 5 | PASS |
| `/services` | 4 | 4 | 4 | PASS |
| `/work` | 9 | 9 | 9 | PASS |
| `/resources` | 3 | 3 | 3 | PASS |
| `/resources/scheme-of-learning-to-weekly-lesson-plans` | 2 | 2 | 2 | PASS |
| `/founder` | 7 | 7 | 7 | PASS |
| `/contact` | 6 | 6 | 6 | PASS |
| **Total** | **64** | **64** | **64** | **PASS** |

Console errors during the whole walk: **0**.

## Observed offsets (sample, desktop 1440×900)

| Control | Offset on hover |
| --- | --- |
| Logo lockup | 16px 6.19px |
| Nav pill "About" | 12.13px 5.43px |
| Nav pill "Resources" | 16px 5.43px |
| Products dropdown trigger | 16px 5.43px |
| Header CTA "Start a project" | 16px 5.43px |
| Theme toggle (44px icon) | 7.24px 5.9px |
| "Explore our work" | 15.64px 6.98px |
| "View products" | 16px 6.97px |
| Help-chat launcher (88px) | 14.29px 11.9px |

All returned to `(rest)` — i.e. the inline `translate` property was cleared, not left at a value — after the
pointer left.

## Behaviour verified beyond pointer response

| Check | Method | Result |
| --- | --- | --- |
| SchemeKnit CTA href is the real application | `getAttribute("href")` | PASS — `https://schemeknit.bloomcoretech.com/` |
| SchemeKnit CTA opens in a new tab | `target="_blank"` + real click | PASS — popup opened, title "SchemeKnit — Lesson Plan Generator for Ghanaian Teachers" |
| External link security attributes | `rel` attribute | PASS — `noopener noreferrer` |
| MaaCash CTA href resolves | HEAD request | PASS — HTTP 200 |
| TillProof offers no production application | DOM scan for application links | PASS — none present, honest "in development" status |
| No control is covered by another element | `elementFromPoint` over every control | PASS — all clear |
| Mobile drawer controls excluded from the effect | hover inside `#mobile-navigation` | PASS — not magnetic (intentional) |
| Reduced motion disables the effect | `prefers-reduced-motion: reduce` context | PASS — effect off, all state changes still work |

## Product application links — verified destinations

| Product | Declared status | Link | Live result |
| --- | --- | --- | --- |
| SchemeKnit | Available | `https://schemeknit.bloomcoretech.com/` | HTTP 200, application loads |
| MaaCash | Available | `https://maacash.bloomcoretech.com/` | HTTP 200 |
| TillProof | In development | none | no DNS record, and the site correctly offers no application link |

## Defects found and corrected in this pass

| ID | Defect | Effect on buttons |
| --- | --- | --- |
| D-01 | `.grain` overlay layer had no `pointer-events: none` | Swallowed every click in the hero region. `Playwright.click()` timed out on the SchemeKnit CTA; a real visitor's click did nothing. |
| D-02 | Magnetic effect only reached large, class-matched controls | Nav-pill links, 44px icon buttons and the brand lockup never moved. |
| D-03 | Effect strength was geometrically diluted | A 40px-tall control could only ever reach ±6px, and a dead-centre hover produced 0px — so it read as inert. |
| D-04 | One shifted control was orphaned when the pointer jumped to another | A button could stay stuck at an offset. |
| D-05 | Release easing left sub-pixel residue | Controls settled at e.g. `0.44px 0.2px` instead of rest. |
| D-06 | Footer "Analytics settings" control was 21px tall | Below the WCAG 2.2 24×24 minimum target size. |

All six are fixed and covered by `magnetic-coverage.mjs` and `product-cta-qa.mjs`.
