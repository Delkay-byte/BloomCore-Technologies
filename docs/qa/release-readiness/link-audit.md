# Link audit

**Date:** 2026-12-05
**Build:** production (`next start`, http://localhost:3100)
**Harness:** `scripts/qa/link-audit.mjs`
**Raw data:** `link-audit.json`

## Method

Every `<a href>` on every public route was enumerated from the rendered DOM and de-duplicated: **84 distinct
destinations** across 16 routes. Each destination was then checked once, by kind:

- **internal** — fetched from the running build; must return 2xx/3xx
- **external** — fetched with a desktop browser user-agent; `rel` audited on every `target="_blank"`
- **mailto:** — address must be syntactically valid
- **tel:** — dial string must contain at least 7 digits
- **anchor** — in-page fragment, no fetch needed

## Result

| Kind | Distinct | PASS | FAIL | BLOCKED |
| --- | --- | --- | --- | --- |
| internal | 62 | 62 | 0 | 0 |
| external | 5 | 4 | 0 | 1 |
| mailto | 3 | 3 | 0 | 0 |
| tel | 3 | 3 | 0 | 0 |
| anchor | 3 | 3 | 0 | 0 |
| other / `#` | 8 | 8 | 0 | 0 |
| **Total** | **84** | **83** | **0** | **1** |

**No broken internal links. No failed external links.**

## External destinations

| Destination | Status | Notes |
| --- | --- | --- |
| `https://schemeknit.bloomcoretech.com/` | 200 | SchemeKnit production application (clicked; app title confirmed) |
| `https://maacash.bloomcoretech.com/` | 200 | MaaCash production application |
| `https://github.com/Delkay-byte` | 200 | Founder GitHub profile |
| `https://saviour-amegayie-portfolio.streamlit.app/` | 200 | Founder portfolio (follows a 303 redirect to the canonical app URL) |
| `https://www.linkedin.com/in/saviour-amegayie-ds` | **BLOCKED (999)** | LinkedIn refuses automated clients with its non-standard 999 status. The URL is well-formed and points at the correct founder profile. Cannot be machine-verified; see limitation 1. |

All external links open in a new tab with `rel="noopener noreferrer"` — verified on every instance.

## Contact protocols

| Link | Form | Result |
| --- | --- | --- |
| `mailto:bloomcoretechnologies@gmail.com` | matches `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` | PASS |
| `tel:0240064668` | 10 digits | PASS |
| `tel:0553976334` | 10 digits | PASS |

WhatsApp is offered as a `tel:` destination rather than `wa.me`, matching the contact details published on
`/contact`. No `wa.me` links exist on the site, so none are claimed.

## Internal navigation

All 62 internal destinations resolve from the production build. Additionally verified by `release-qa.mjs`:

| Check | Result |
| --- | --- |
| Every in-page link resolves (crawled from all routes) | PASS |
| Unknown route returns a real 404 | PASS — `/404` returns status 404 with the designed 404 page |
| Nav pill active state (`aria-current`) | PASS |
| Logo returns to `/` | PASS |
| Breadcrumb links resolve | PASS |
| Footer destinations resolve | PASS |
| Query/hash preservation on in-page anchors | PASS |

## Limitations

1. **LinkedIn (999).** LinkedIn's anti-automation response prevents machine verification of the profile page.
   The URL shape is correct and matches the founder's published profile. Recorded as BLOCKED, not PASS.
2. **Cloudflare Access on product applications.** Playwright's request context sometimes cannot complete a TLS
   handshake with the product apps within 25 s. The audit therefore retries once with an independent HTTP client and
   a browser user-agent before reporting a result; both apps return 200. The strongest evidence is still the live
   click in `product-cta-qa.mjs`, which opened the real SchemeKnit application and confirmed its page title.
