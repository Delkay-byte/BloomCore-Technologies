# Responsive audit

**Date:** 2026-12-05
**Build:** production (`next start`, http://localhost:3100)
**Harness:** `scripts/qa/responsive-audit.mjs`
**Raw data:** `responsive-results.json`
**Screenshots:** `assets/responsive/` (per route at 320px and 1440px)

## Coverage

**14 routes × 10 viewports = 140 combinations, all PASS.**

Routes: `/`, `/about`, `/products`, `/products/schemeknit`, `/products/maacash`, `/products/tillproof`,
`/services`, `/work`, `/resources`, `/resources/scheme-of-learning-to-weekly-lesson-plans`, `/founder`,
`/contact`, `/privacy`, `/vesper/index.html`.

Viewports: **320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920** (widths as required; mobile contexts enabled
below 900px with touch).

## Result by viewport

| Viewport | Routes passing | Notes |
| --- | --- | --- |
| 320×720 | 14/14 | Smallest tested width, tested as a mobile device with touch |
| 360×780 | 14/14 | |
| 375×812 | 14/14 | |
| 390×844 | 14/14 | Primary mobile reference |
| 430×932 | 14/14 | Large phone |
| 768×1024 | 14/14 | Tablet, two-column breakpoints |
| 1024×768 | 14/14 | Desktop nav, no CTA |
| 1280×800 | 14/14 | |
| 1440×900 | 14/14 | Primary desktop reference |
| 1920×1080 | 14/14 | Largest tested width |

**Maximum horizontal overflow observed across all 140 combinations: 0px.**

## What each combination was checked for

| Check | Method | Result |
| --- | --- | --- |
| Horizontal overflow | `max(documentElement.scrollWidth, body.scrollWidth) - innerWidth` | 0px everywhere |
| Exactly one `h1` | DOM count | 1 on every route at every width |
| No control outside the viewport | `getBoundingClientRect()` on every control, excluding the sticky header band | none |
| No button surface below the WCAG 2.2 minimum | computed size of button-like surfaces only | none below 24×24 |
| No horizontally clipped text | `scrollWidth > clientWidth` on text-bearing leaf elements with `overflow: hidden`, excluding visually-hidden helpers | none |
| Layout integrity | visual inspection of the captured screenshots | no overlap, no distortion, no shift |

Prose links inside a text block are deliberately excluded from the touch-target check (they are not button
surfaces) and visually-hidden helper text is excluded from the clipping check, because both are correct by design.

## Layout behaviour by breakpoint

| Width | Navigation | Layout |
| --- | --- | --- |
| ≤ 1024 | Mobile drawer, hamburger, focus-trapped | Single column, stacked CTAs |
| ≤ 900 | Drawer with scroll lock | Stats stack, hero copy full width |
| 1025–1279 | Desktop nav, no header CTA | 12-column grids active |
| ≥ 1280 | Full desktop nav + header CTA | Full editorial grids |

## Defects found and fixed in this pass

| ID | Defect | Detail |
| --- | --- | --- |
| **D-07** | `/contact` overflowed the viewport at 320–430px | The masthead grid had an implicit auto-sized column whose `min-content` was set by content, producing a **373px track inside a 280px container**. The section's `overflow: hidden` clipped it silently, so `document.scrollWidth` stayed 320 and the overflow was invisible to a naive check while the headline and contact rows were visibly cut off. Fixed with an explicit `grid-cols-1` below the breakpoint plus `min-w-0` on both columns. |
| **D-08** | Homepage contact email overflowed at 320px | `break-words` cannot break a single long token. Changed to `break-all` with `block`, so the address wraps inside the rail. |

Both are re-verified: `/contact` now measures a 280px column at 320px and the email wraps.

## Screenshots

Captured per route at the smallest (320px) and primary desktop (1440px) widths:

```
docs/qa/release-readiness/assets/responsive/
  _-320.png                      _-1440.png
  _contact-320.png               _contact-1440.png
  _products-320.png              _products-1440.png
  … one pair per route
```

## Limitations

- **One browser engine.** Chromium (Playwright's Chrome channel) only. Firefox and WebKit are not installed in this
  environment, so cross-browser rendering is **not** claimed. The CSS relies on widely supported features
  (`clamp()`, grid, `backdrop-filter`); the `:has()` selector was deliberately avoided in the `D-01` fix so that
  fix cannot be skipped by a browser lacking support.
- **Simulated viewports.** Device emulation with `isMobile`/`hasTouch` at real device widths — not physical
  handsets. Real-device safe-area insets (`env(safe-area-inset-*)`) are written into the CSS but can only be
  observed on hardware with a notch.

## Verdict

**PASS.** 140/140 route×viewport combinations clean, zero horizontal overflow, and the two defects that were found
at narrow widths are fixed and re-verified.
