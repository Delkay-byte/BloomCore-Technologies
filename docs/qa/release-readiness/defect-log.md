# Defect log

**Date:** 2026-12-05
**Build:** production (`npm run build` → `next start`)
**Scope:** every public route, button, link, form, interaction and viewport required by the brief

Every defect below was found by interacting with the running site, not by reading the source. Each has a fix, and
each has a regression test that exercises the actual behaviour.

## Summary

| Severity | Found | Fixed | Open |
| --- | --- | --- | --- |
| P0 — Critical | 0 | 0 | 0 |
| P1 — High | 2 | 2 | 0 |
| P2 — Medium | 5 | 5 | 0 |
| P3 — Low | 3 | 3 | 0 |
| **Total** | **10** | **10** | **0** |

---

## D-01 — Decorative grain overlay swallowed every click beneath it

| Field | Detail |
| --- | --- |
| **Severity** | **P1 — High** |
| **Route** | All routes with a hero or panel; reproduced on `/products/schemeknit`, `/` |
| **Component** | `.grain` layer (`src/app/globals.css`) |
| **Steps to reproduce** | 1. Open `/products/schemeknit`. 2. Click the primary hero CTA "Visit SchemeKnit". 3. Observe nothing happens. |
| **Expected result** | The SchemeKnit application opens in a new tab. |
| **Actual result** | No navigation. `document.elementFromPoint()` over the button returned `DIV.absolute inset-0 grain`, and Playwright's own `click()` timed out after attempting to hit the button. A real visitor's click did nothing. |
| **Root cause** | The `.grain` rule only defined `.grain::after` and set `pointer-events: none` on that pseudo-element. The **wrapper div itself** kept the default `pointer-events: auto`. Those wrappers are stretched over whole sections (`absolute inset-0`), so they sat on top of the hero CTAs and absorbed every pointer event in the region. |
| **Fix implemented** | Two plain rules, so the fix can never be skipped by a browser: `.grain { pointer-events: none }` makes the empty overlays click-through, and `.grain.elev-3d { pointer-events: auto }` restores interaction on the raised panels that legitimately carry content. An earlier attempt used `.grain:not(:has(*))`; that worked in Chromium but would be dropped wholesale by any browser without `:has()` support, silently reintroducing this defect. The pair of plain rules has no such failure mode. All 20 `.grain` usages were audited: exactly two carry content, and both already had `.elev-3d`. |
| **Regression test** | `scripts/qa/product-cta-qa.mjs` — asserts no control is covered by another element via `elementFromPoint`, and clicks the real CTA to confirm the popup opens. Expected title "SchemeKnit — Lesson Plan Generator for Ghanaian Teachers". |
| **Final status** | **FIXED** — verified in production build; form remains interactive (`click: OK`). |

---

## D-02 — Magnetic effect reached only a subset of buttons

| Field | Detail |
| --- | --- |
| **Severity** | **P1 — High** (user-reported: "affects only the Explore our work button") |
| **Route** | All routes |
| **Component** | `src/components/MagneticButtons.tsx` |
| **Steps to reproduce** | 1. Open `/`. 2. Hover "Explore our work" — it moves. 3. Hover any nav pill ("About", "Services"), the theme toggle, or the logo — nothing moves. |
| **Expected result** | Every button on the site responds to the pointer. |
| **Actual result** | Measured live: nav pill "About" had `translate=(none)`; only 15 of the sampled controls responded, and only large ones convincingly. |
| **Root cause** | Two separate causes. (a) The selector matched `button` plus anchors matching a hard-coded list of Tailwind rounded-radius class names, which missed nav-pill **links** entirely. (b) A size gate of `width >= 56 && height >= 32` excluded 44px icon buttons, and the eligibility test required a border of at least 1px — the nav pills use a 0.8px hairline, so they failed even when matched by class. |
| **Fix implemented** | Rewrote detection: every enabled `<button>` plus every `<a href>` that is genuinely button-styled, decided from **computed style** (pill radius, or rounded with its own background fill, background image or border) rather than a class list. Lowered the gate to 32×28, capped height at 120px so cards and panels are excluded, and added `data-magnetic` / `data-no-magnetic` escape hatches. Plain prose links and whole-card links are deliberately not magnetic. |
| **Regression test** | `scripts/qa/magnetic-coverage.mjs` — walks every route, hovers each button-like control, asserts a non-zero offset and a return to rest. **64/64 controls across 12 routes.** |
| **Final status** | **FIXED** |

---

## D-03 — Magnetic pull was geometrically diluted, so small buttons read as inert

| Field | Detail |
| --- | --- |
| **Severity** | **P2 — Medium** |
| **Route** | All routes |
| **Component** | `MagneticButtons.tsx` |
| **Steps to reproduce** | 1. Open `/`. 2. Hover the header CTA at its exact centre. 3. Read the offset. |
| **Expected result** | A perceptible drift toward the pointer. |
| **Actual result** | `0px` at dead centre. A 40px-tall control could reach at most ±6px (half-height ÷ 3.4), and the offset shrank further as the button chased the pointer because the target was measured against the **moving** rect. |
| **Root cause** | The divisor was applied to distance from the live centre, and the rect already included the applied `translate`, creating negative feedback that damped the effect. |
| **Fix implemented** | Measure against the **resting** centre (`rect centre − current offset`), relaxed the divisor to 2.1, and clamp to ±16px with a ±6px cap on full-width rows so wide rows only drift horizontally. |
| **Regression test** | `magnetic-coverage.mjs` — observed offsets now 10–16px on desktop and 7px on 44px icon controls. |
| **Final status** | **FIXED** |

---

## D-04 — A shifted control could stay stuck when the pointer jumped to another

| Field | Detail |
| --- | --- |
| **Severity** | **P2 — Medium** |
| **Route** | All routes |
| **Component** | `MagneticButtons.tsx` |
| **Steps to reproduce** | 1. Hover button A near its edge. 2. Move the pointer directly onto button B. 3. Button A remains offset. |
| **Expected result** | Button A returns to rest. |
| **Actual result** | Button A kept its last offset — it was left visibly displaced with no pointer near it. |
| **Root cause** | Only a single `active` element was tracked. Entering a new control replaced the tracked element without releasing the old one, so nothing ever animated the previous control back. |
| **Fix implemented** | Reworked to track every touched control in a `WeakMap`, each with its own spring. Entering a new control explicitly releases the previous one, and any control parked on its target idles until the next pointer move. |
| **Regression test** | `magnetic-coverage.mjs` — asserts **every** control returns to an empty `translate` after the pointer leaves, including after rapid moves between controls. |
| **Final status** | **FIXED** |

---

## D-05 — Controls settled on sub-pixel residue instead of rest

| Field | Detail |
| --- | --- |
| **Severity** | **P3 — Low** |
| **Route** | `/` (hero CTAs) |
| **Component** | `MagneticButtons.tsx` |
| **Steps to reproduce** | Hover "Explore our work", then move away and wait. |
| **Expected result** | The inline `translate` clears entirely. |
| **Actual result** | Left at `0.44px 0.2px`, later `0.07px 0.03px`. |
| **Root cause** | Exponential easing approaches zero asymptotically; the snap threshold of 0.05px was tighter than the per-frame step once the remaining distance got small, so the value never reached exactly 0. Sub-pixel targets were also left un-tidied. |
| **Fix implemented** | Snap to the target when within 0.1px, and clamp sub-half-pixel pull targets to exactly 0. |
| **Regression test** | `magnetic-coverage.mjs` — the "returned to rest" assertion requires an empty `translate`, not merely a small one. **64/64.** |
| **Final status** | **FIXED** |

---

## D-06 — Footer consent control below the WCAG 2.2 minimum target size

| Field | Detail |
| --- | --- |
| **Severity** | **P2 — Medium** (accessibility) |
| **Route** | All routes (footer) |
| **Component** | `AnalyticsSettingsButton` |
| **Steps to reproduce** | Measure the "Analytics settings" button in the footer. |
| **Expected result** | At least 24×24 CSS px (WCAG 2.2 AA, 2.5.8). |
| **Actual result** | **109×21** — a real interactive `<button>` below the minimum. |
| **Root cause** | Inline text styling only; no minimum height on the element. |
| **Fix implemented** | `inline-flex min-h-6 items-center` so it renders 109×24. |
| **Regression test** | `responsive-audit.mjs` — asserts no button surface anywhere is below 24×24, across all 10 viewports. |
| **Final status** | **FIXED** |

---

## D-07 — `/contact` silently clipped its own content at 320–430px

| Field | Detail |
| --- | --- |
| **Severity** | **P2 — Medium** (responsive) |
| **Route** | `/contact` |
| **Component** | Masthead grid |
| **Steps to reproduce** | Open `/contact` at 320px width. |
| **Expected result** | The headline and contact rows fit the viewport and wrap. |
| **Actual result** | The grid track measured **373px inside a 280px container**. Headline text and contact rows were cut off at the right edge. `document.scrollWidth` still reported 320, so a naive overflow check saw nothing wrong. |
| **Root cause** | `lg:grid-cols-12` left a single implicit auto-sized column below the breakpoint. Its `min-content` was driven by long unbreakable content, and the section's `overflow: hidden` clipped the overflow instead of reflowing it. |
| **Fix implemented** | Explicit `grid-cols-1` below the breakpoint plus `min-w-0` on both columns, so the track can shrink. Column now measures 280px at a 320px viewport. |
| **Regression test** | `responsive-audit.mjs` — checks overflow **per element** (`getBoundingClientRect().right > innerWidth`), which catches overflow that `scrollWidth` hides. 140/140 clean. |
| **Final status** | **FIXED** |

---

## D-08 — Homepage contact email overflowed at 320px

| Field | Detail |
| --- | --- |
| **Severity** | **P3 — Low** |
| **Route** | `/` |
| **Component** | Closing CTA contact rail |
| **Steps to reproduce** | Open `/` at 320px and scroll to the contact rail. |
| **Expected result** | The email address wraps inside its column. |
| **Actual result** | `bloomcoretechnologies@gmail.com` extended past the right edge. |
| **Root cause** | `break-words` (`overflow-wrap: break-word`) cannot break a single unbroken token wider than the container without an explicit break opportunity. |
| **Fix implemented** | `break-all` with `block` so the address wraps at any character. |
| **Regression test** | `responsive-audit.mjs` at 320px. |
| **Final status** | **FIXED** |

---

## D-09 — Hero particles were visually stagnant without pointer input

| Field | Detail |
| --- | --- |
| **Severity** | **P2 — Medium** (user-reported) |
| **Route** | `/` |
| **Component** | `ParticleSculpt`, `ParticleWave` |
| **Steps to reproduce** | Open `/`, leave the pointer still, and watch the hero. |
| **Expected result** | The particle field moves continuously, as the MotionSites "Agent Wave" reference does. |
| **Actual result** | The formation rotated slowly enough to read as a still image; it only visibly scattered when the pointer moved through it. |
| **Root cause** | Motion rates were tuned for subtlety: rotation at `t × 1.25` with `t = time × 0.00034` (≈0.43 rad/s at the shared base) and per-point drift of only 0.035 world units. Nothing animated the waveform's speed or the field's coherence. |
| **Fix implemented** | Raised the orbit to `t × 3.4`, tilt to `t × 2.0`, breathing to `t × 2.6`; nearly doubled per-point drift amplitude and frequency; doubled the sparkle rate; raised the wave undulation speed (`0.00016` → `0.00045`) and the speck drift rate 3×, and spread the speckles across the hero's open band. The **geometry, size, position and composition were left byte-identical** — only motion rates changed — because the brief says the hero is otherwise fine. |
| **Regression test** | `scripts/verify-interactions.mjs` — "particle field animates without pointer input" compares canvas signatures with the pointer paused. Additionally measured: **12,177 canvas pixels change between two idle frames** (1.2s apart) and 5.81% of hero pixels differ between idle screenshots. |
| **Final status** | **FIXED** |

---

## D-10 — Quick-enquiry fields and dropdown options were unreadable in both themes

| Field | Detail |
| --- | --- |
| **Severity** | **P2 — Medium** (user-reported: "dropdown options look invisible", "writings in the fields look dark when typing") |
| **Route** | `/` (closing CTA quick enquiry); option styling also applies to `/contact` selectors and the Lead Desk selectors |
| **Component** | `src/components/QuickEnquiry.tsx`, `src/app/globals.css` |
| **Steps to reproduce** | 1. Open `/` with dark theme stored. 2. Type into Name, Email and Message. 3. Open the enquiry-type dropdown. 4. Toggle to light theme and repeat. |
| **Expected result** | Labels, placeholders, typed text and every option use the active theme's foreground on its field surface, at ≥4.5:1. |
| **Actual result** | Dark theme: labels and typed text computed `rgb(10, 40, 30)` on `oklab(0.898294 0.00279051 0.0505179 / 0.35)` — near-black on a dark field. Light theme: `rgb(241, 233, 214)` on a dark-tinted translucent field. Options carried a conflicting `text-foreground` class while the select used `text-accent-contrast`. |
| **Root cause** | `text-accent-contrast` is the correct colour on a solid `bg-accent` band, but this form sits on `bg-background`. Its fields used `bg-accent-strong/35`, so text and field came from opposite palettes. Native `<option>` popups also ignore alpha compositing of the select background. |
| **Fix implemented** | QuickEnquiry now uses the project's `.field` class and theme foreground tokens for labels, fields, placeholders, success, errors and notes; the option colour override was removed. Added `select option { color: var(--foreground); background-color: var(--field) }` so popups are opaque and theme-correct in every browser. No layout, copy or design-system change. |
| **Regression test** | `scripts/qa/field-contrast-qa.mjs` — 70/70 checks across dark and light, home and contact, including every field and option. Measured 12.71:1 on quick fields; screenshots `assets/field-contrast-{dark,light}-{quick,contact}.png`. |
| **Final status** | **FIXED** — verified against a fresh production build; all prior suites rerun green. |

---

## Verified as not defective

Issues considered and dismissed after investigation — recorded so a future pass does not "fix" them.

| Observation | Why it is correct |
| --- | --- |
| Nav pills / footer links don't reproduce a magnetic pull in old tests | Footer links are prose links, correctly excluded. Nav pills were a genuine miss — see D-02. |
| "Analytics settings" flagged as too small in early runs at 109×21 | This was real — see D-06. |
| `maacash.bloomcoretech.com` first returned `000` | Transient. Re-tested with a browser user-agent: HTTP 200. |
| LinkedIn returns `999` | LinkedIn's documented anti-automation status, not a broken link. |
| Playwright `click()` reported `navigated: false` on the SchemeKnit CTA | Correct behaviour — the link is `target="_blank"`, so it opens a new tab. The popup was verified separately. |
| TillProof has no DNS record | Correct — it is in development and the site offers no application link. |

## Regression suite

All of the following were run against the final production build:

| Suite | Checks | Result |
| --- | --- | --- |
| `release-qa.mjs` (routes, SEO, a11y, links, console, network) | 274 | **274/274 PASS** |
| `interaction-qa.mjs` (forms, menus, consent, chat, back-to-top) | 36 | **36/36 PASS** |
| `verify-interactions.mjs` (motion, cursor, particles, nav) | 15 | **15/15 PASS** |
| `vesper-mobile.mjs` | 19 | **19/19 PASS** |
| `magnetic-coverage.mjs` | 64 | **64/64 PASS** |
| `responsive-audit.mjs` | 140 | **140/140 PASS** |
| `keyboard-audit.mjs` | 18 | **18/18 PASS** |
| `product-cta-qa.mjs` | 7 | **7/7 PASS** |
| `field-contrast-qa.mjs` | 70 | **70/70 PASS** (dark + light) |
| `link-audit.mjs` | 84 | **83 PASS, 0 FAIL, 1 BLOCKED (LinkedIn)** |
| `npm test` (unit) | 140 | **140/140 PASS** |
| `npx tsc --noEmit` | — | **clean** |
| `npm run lint` | — | **clean, 0 warnings** |
| `npm run build` | — | **PASS, 19/19 routes** |

**No known P0, P1, P2 or P3 defect remains open.**
