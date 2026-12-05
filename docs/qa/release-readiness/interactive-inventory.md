# Interactive element inventory

**Date:** 2026-12-05
**Build tested:** production (`npm run build` → `next start`, http://localhost:3100) and dev (http://localhost:3000)
**Method:** rendered-DOM enumeration in Chromium (Playwright), not source inspection alone. Every control listed
below was hovered and/or clicked by the test harness; see `button-audit.md` and `magnetic-coverage.json`.

## How elements are classified

Two classes are used, because they carry different obligations:

| Class | Definition | Requirement |
| --- | --- | --- |
| **Button-like control** | every enabled `<button>`, plus every anchor that is pill-shaped (radius ≥ 999px) or rounded (≥ 6px) with its own fill, border or background image | must respond to pointer *and* spring back to rest |
| **Text / card link** | inline prose links and whole-card links (no button surface) | must navigate correctly; no magnetic requirement |

Detection mirrors `src/components/MagneticButtons.tsx` exactly, so the inventory and the implementation cannot drift.

## Counts

| Route | Button-like controls | Text / card links | Total interactive |
| --- | --- | --- | --- |
| `/` | 6 | 6 | 12 |
| `/about` | 5 | 2 | 7 |
| `/products` | 7 | 2 | 9 |
| `/products/schemeknit` | 5 | 2 | 7 |
| `/products/maacash` | 5 | 2 | 7 |
| `/products/tillproof` | 5 | 2 | 7 |
| `/services` | 4 | 9 | 13 |
| `/work` | 9 | 2 | 11 |
| `/resources` | 3 | 2 | 5 |
| `/resources/scheme-of-learning-to-weekly-lesson-plans` | 2 | 4 | 6 |
| `/founder` | 7 | 2 | 9 |
| `/contact` | 6 | 2 | 8 |
| **Total** | **64** | **37** | **101** |

Additional elements covered by other suites rather than the pointer walk:

| Element group | Where | Suite |
| --- | --- | --- |
| Theme toggle, mobile menu toggle, mobile drawer links | all routes / ≤ 1024px | `verify-interactions.mjs` |
| Analytics consent buttons (Allow / Decline) + reopen control | all routes | `interaction-qa.mjs` |
| Help-chat launcher, composer, follow-up chips, close | all routes | `interaction-qa.mjs` |
| Quick enquiry form (name, email, problem, submit, privacy ack) | `/` | `interaction-qa.mjs` |
| Contact form (5 fields, consent checkbox, submit, retry) | `/contact` | `interaction-qa.mjs` |
| Back-to-top | all routes except `/contact` | `interaction-qa.mjs` |
| Products dropdown (trigger + 4 links) | desktop header | `interaction-qa.mjs` |
| Vesper burger, 4 nav pills, 2 hero CTAs, 1 header CTA | `/vesper/index.html` | `vesper-mobile.mjs` |
| Product application links (SchemeKnit, MaaCash) | product pages | `product-cta-qa.mjs` |
| Hero particle canvases (decorative, `aria-hidden`) | `/`, `/404` | `verify-interactions.mjs` |

## Per-element results

Every button-like control below is **PASS** for pointer response and return-to-rest, verified in
`docs/qa/release-readiness/magnetic-coverage.json`. Failures found during this pass are recorded in
`defect-log.md`.

| Route | Element ID | Type | Visible label | Expected action | Expected response | Actual response | Result | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| all | `HDR-LOGO` | link (lockup) | BloomCore logo | go home | navigate to `/` | navigates | PASS | qa-results §internal links |
| all | `HDR-NAV-*` | link (pill) ×7 | About, Products, Services, Work, Resources, Founder, Contact | go to section | navigate, `aria-current` on active | navigates; 7/7 magnetic | PASS | magnetic-coverage.json |
| all | `HDR-DROPDOWN` | button | Products ▾ | open menu | dropdown visible | opens; Escape closes | PASS | interaction-qa |
| all | `HDR-CTA` | link (button) | Start a project | open contact | navigate to `/contact` | navigates, magnetic 16px | PASS | magnetic-coverage.json |
| all | `HDR-THEME` | button (icon) | Toggle colour theme | switch theme | theme changes + persists | switches, persists, 44×44 | PASS | interaction-qa, verify-interactions |
| all | `HDR-MENU` | button (icon) | Open navigation menu | open drawer | drawer visible, scroll locked | opens, locks, Escape closes | PASS | interaction-qa |
| all | `FTR-ANALYTICS` | button | Analytics settings | reopen consent | consent panel visible | opens panel; 24px tall | PASS | interaction-qa |
| all | `FTR-LINKS` | links ×≈20 | nav / legal / contact | navigate | correct destination | all resolve | PASS | qa-results §internal links |
| `/` | `HOME-HERO-PRIMARY` | link (button) | Explore our work | open `/work` | navigate | navigates, pulls 16px, returns to rest | PASS | magnetic-coverage.json |
| `/` | `HOME-HERO-GHOST` | link (button) | View products | open `/products` | navigate | navigates, pulls 16px | PASS | magnetic-coverage.json |
| `/` | `HOME-APP-SK` | link (external) | Open application | open SchemeKnit | new tab → app | opens app, `noopener` | PASS | product-cta-qa |
| `/` | `HOME-APP-MC` | link (external) | Open application | open MaaCash | new tab → app | href verified 200 | PASS | product-cta-qa |
| `/` | `HOME-QUICKFORM-*` | form (4 fields + submit) | Send enquiry | record enquiry | validation, then confirmation | validates, submits, confirms | PASS | interaction-qa |
| `/products/*` | `PROD-APP-CTA` | link (button) | Visit SchemeKnit / MaaCash | open application | new tab → app | opens `schemeknit.bloomcoretech.com` (title confirmed) | PASS | product-cta-qa |
| `/products/tillproof` | — | — | — | no production app offered | no application link | none present (in development) | PASS | product-cta-qa |
| `/contact` | `CONTACT-SUBMIT` | button | Send enquiry | submit | validation → confirmation | validates 5 fields, submits, confirms | PASS | interaction-qa |
| `/` | `HOME-BACKTOTOP` | button (icon) | Back to top | scroll to top | `scrollY = 0` | hides at top, appears after scroll, returns to 0 | PASS | interaction-qa |
| `/vesper/index.html` | `VESPER-*` | button + links ×8 | burger, 4 nav pills, 3 CTAs | menu / navigate | menu opens/closes; hrefs resolve | 8/8 verified | PASS | vesper-mobile |

## Decorative, intentionally non-interactive

The hero particle canvases (`ParticleWave`, `ParticleSculpt`) are `aria-hidden`, `pointer-events: none` layers.
They are not presented as clickable and carry no button styling. They do respond to the pointer as a visual
effect only, which is stated in the code and in `DESIGN.md`.
