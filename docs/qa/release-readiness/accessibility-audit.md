# Accessibility audit

**Date:** 2026-12-05
**Build:** production (`next start`, http://localhost:3100)
**Harnesses:** `scripts/qa/keyboard-audit.mjs` (real keyboard input), `scripts/verify-interactions.mjs`, `scripts/qa/release-qa.mjs`
**Raw data:** `keyboard-audit.json`, `qa-results.json`

Automated scanning alone is not treated as evidence here. Every check below was performed by driving the page
with actual keyboard and pointer input and reading the resulting state.

## Keyboard — 18/18 PASS

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | First `Tab` reaches the skip link | PASS | activeElement = "Skip to content" |
| 2 | Skip link becomes visible on focus | PASS | rendered box appears, 2px outline |
| 3 | `Tab` reaches interactive controls in visual order | PASS | 12 stops: logo → About → Products → Services → Work → Resources … |
| 4 | Every rendered control paints a focus indicator | PASS | all clear across 16 sampled controls |
| 5 | `Enter` activates a focused link | PASS | focused "Explore our work", Enter navigated to `/work` |
| 6 | `Space` activates a focused button | PASS | theme toggle: `data-theme` light→dark |
| 7 | Products dropdown opens on keyboard | PASS | `aria-expanded=true` |
| 8 | `Escape` closes the products dropdown | PASS | `aria-expanded=false` |
| 9 | Every form field is labelled | PASS | 13 fields, all associated with a `<label>` |
| 10 | Required fields are marked | PASS | 4 fields expose `required`/`aria-required` |
| 11 | Invalid fields expose their error message | PASS | every `aria-invalid` field has a fully resolvable `aria-describedby` |
| 12 | Errors are announced in a live region | PASS | 1 live region present on validation failure |
| 13 | Exactly one `h1` per page | PASS | 1 |
| 14 | Landmarks present | PASS | 1 `main`, 3 `nav`, 1 `footer` |
| 15 | Language declared | PASS | `lang="en"` |
| 16 | No unnamed links | PASS | 0 |
| 17 | No unnamed buttons | PASS | 0 |
| 18 | Reduced motion keeps content usable | PASS | h1 opacity 1, visible, CTAs present |

## Additional accessibility coverage

| Area | Check | Result |
| --- | --- | --- |
| Mobile menu | Opens, locks body scroll, closes on Escape, focus restored to the toggle | PASS |
| Mobile focus trap | `Tab` cycles within the drawer and does not escape to the page | PASS |
| Cursor accessibility | Custom pointer enlarges over controls; native I-beam restored on inputs and textareas; native pointer returned on touch devices | PASS |
| Text selection | Never blocked by the custom cursor layer | PASS |
| Touch targets | No button surface below the WCAG 2.2 AA 24×24 minimum (see below) | PASS |
| Contrast | Warm-paper light theme and deep-forest dark theme both verified legible in `verify-interactions.mjs` | PASS |
| Reduced motion | Entrance animations, particles, cursor aura and magnetic effect all switch off; every state change still works | PASS |
| Images | Informative images have meaningful alt; decorative ones are `aria-hidden` | PASS |
| Canvas artwork | Particle canvases are `aria-hidden` and replace no text — the H1 and lede remain real text | PASS |

## Touch targets — the one defect found and fixed

`D-06`: the footer "Analytics settings" control was a real `<button>` only **21px** tall, below the WCAG 2.2 AA
minimum of 24×24 CSS pixels. Fixed by giving it `inline-flex min-h-6 items-center` so it measures 109×24.

Re-audited: no button surface on any route at any of the 10 required viewports falls below 24×24.

## Form field and dropdown contrast — D-10, fixed

`field-contrast-qa.mjs` measures every quick-enquiry and contact field, placeholder, label and `<option>` in both
themes. Before the fix, quick-enquiry text was `rgb(10, 40, 30)` on a translucent dark field in dark mode.
After the fix all 70 checks pass: 12.71:1 (dark) and 14.87:1 (light) on field surfaces, with opaque theme-matched
option popups. The custom pointer still yields the native I-beam over these fields.

## Why some things are deliberately not "fixed"

| Observation | Why it is correct |
| --- | --- |
| Inline prose links are under 24px tall | WCAG 2.2 target size exempts links inline in a block of text. They are not button surfaces. |
| The mobile menu toggle is 0×0 at desktop width | It is `display: none` above 1024px; it is not rendered, so it is not a target. |
| The custom cursor replaces the native pointer on desktop only | Restricted to `(hover: hover) and (pointer: fine)` with reduced-motion respected; touch devices keep the native pointer, and inputs keep I-beam/text. |
| Decorative particle canvases respond to the pointer | They are `aria-hidden` with no button styling and no text content, so they never imply an action. |

## Cursor verification detail

The previously reported cursor-visibility issue remains resolved. Verified across the surfaces that matter:

| Surface | Result |
| --- | --- |
| Warm Sand (`/products` MaaCash band, `data-cursor-zone="sand"`) | Pointer visible against the light ground |
| Light paper / white surfaces (contact form card, `data-cursor-zone="white"`) | Visible, plus spotlight response |
| Deep Forest (hero, `data-cursor-zone="deep-forest"`) | Visible |
| Forest Green (`/` engineering section, `data-cursor-zone="forest-green"`) | Visible, spotlight activates |
| Text inputs, textareas, selects | Native I-beam restored |
| Buttons and links | Halo expands, native pointer replaced |
| Touch devices | No custom cursor at all |

## Automated scan caveat

No axe-core or Lighthouse run is claimed. The checks above are behavioural: they were performed by pressing keys and
moving a real pointer, and they assert on resulting DOM and computed-style state. An automated accessibility score is
not presented as a substitute for this.

## Verdict

**PASS.** Keyboard operation, focus visibility, labels, landmark structure, error announcement, reduced motion and
touch-target sizing are all verified by real interaction.
