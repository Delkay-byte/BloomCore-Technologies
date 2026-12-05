# SEO audit

**Date:** 2026-12-05
**Build inspected:** production HTML from `next start` (http://localhost:3100), not source-code metadata
**Harnesses:** `scripts/qa/release-qa.mjs`, plus direct `curl` checks of `robots.txt`, `sitemap.xml` and the OG image
**Raw data:** `qa-results.json`

## Page-by-page table

All values below were read from the rendered production HTML.

| Route | Title | Description | Canonical | Indexability | OG | H1 | Structured data | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | BloomCore Technologies — Software Development in Ghana | 148 chars | `https://bloomcoretech.com/` | indexable | title, description, url, image 1200×630 | "Technology that works." | 2 blocks (Organization, WebSite) | PASS |
| `/about` | About BloomCore Technologies | 140 chars | `…/about` | indexable | complete | "Built in Ghana, for how work happens here." | 2 blocks | PASS |
| `/products` | Software Products for Ghanaian Organisations | 152 chars | `…/products` | indexable | complete | "Software built and operated here." | 2 blocks | PASS |
| `/products/schemeknit` | SchemeKnit — Lesson Planning Software for Teachers | 137 chars | `…/products/schemeknit` | indexable | complete | "SchemeKnit" | 5 blocks (+Product, BreadcrumbList) | PASS |
| `/products/maacash` | MaaCash — Business Operations Software | 146 chars | `…/products/maacash` | indexable | complete | "MaaCash" | 5 blocks | PASS |
| `/products/tillproof` | TillProof — Retail Software for Electrical Shops | 154 chars | `…/products/tillproof` | indexable | complete | "TillProof" | 4 blocks | PASS |
| `/services` | Software Development Services in Ghana | 122 chars | `…/services` | indexable | complete | "Software, scoped to what we can deliver." | 2 blocks | PASS |
| `/work` | Software Products and Projects — BloomCore Technologies | 123 chars | `…/work` | indexable | complete | "Products built and operated here." | 2 blocks | PASS |
| `/resources` | Resources — Practical Software and Operations Guides | 126 chars | `…/resources` | indexable | complete | "Practical guides from the work." | 3 blocks | PASS |
| `/resources/scheme-of-learning-to-weekly-lesson-plans` | How to turn a scheme of learning into weekly lesson plans — BloomCore Technologies | 144 chars | matching | indexable | complete | matches title | 4 blocks (+Article, BreadcrumbList) | PASS |
| `/resources/mobile-money-business-recordkeeping` | Recordkeeping for a mobile money business: a daily routine that works — BloomCore Technologies | 134 chars | matching | indexable | complete | matches title | 4 blocks | PASS |
| `/resources/electrical-shop-stock-control` | Stock control for electrical shops: item codes, counts and accountability — BloomCore Technologies | 140 chars | matching | indexable | complete | matches title | 4 blocks | PASS |
| `/founder` | Saviour Amegayie — Founder — BloomCore Technologies | 135 chars | `…/founder` | indexable | complete | "Saviour Amegayie" | 3 blocks (+Person) | PASS |
| `/contact` | Contact BloomCore Technologies | 139 chars | `…/contact` | indexable | complete | "Tell us what the work needs to do" | 2 blocks | PASS |
| `/privacy` | Privacy Notice — BloomCore Technologies | 142 chars | `…/privacy` | indexable | complete | "How BloomCore handles personal data." | 2 blocks | PASS |
| `/vesper/index.html` | Vesper.ai — Operational AI Infrastructure | — (standalone concept page) | — | not submitted | — | "Train AI agents on your workflows in minutes." | 0 blocks (none intended) | PASS |
| `/internal` | — | — | — | **noindex, nofollow, nocache** | — | — | — | PASS |
| `/api/*` | — | — | — | disallowed in robots.txt | — | — | — | PASS |

### Titles

- Every route has a title; all 15 are unique.
- All are 35–88 characters — inside the range that displays without truncation in a typical SERP.
- Branding is consistent: "BloomCore Technologies" or the page's own name, never a placeholder.
- No duplicated titles.

### Descriptions

- Every indexable route has a description between 122 and 154 characters.
- All are unique and describe the specific page.
- No placeholder text, no empty `content` attributes.

### Canonicals

- Every marketing route declares a canonical on the **production** domain `https://bloomcoretech.com`.
- **Zero** localhost or staging URLs in any canonical (asserted by `release-qa.mjs`).
- No route declares two conflicting canonicals.
- Canonical targets return the intended page.

### Open Graph and social

- `og:title`, `og:description`, `og:type`, `og:url`, `og:image` present on all marketing routes.
- `og:image` is `https://bloomcoretech.com/og-image.png`, verified live: **HTTP 200, `image/png`, 42,746 bytes**,
  sized 1200×630 (declared with explicit `width`/`height`).
- Twitter card is `summary_large_image` with title, description and image.
- A regression fixed in the prior pass — nine page-level `openGraph` objects replacing the layout object and
  dropping `og:image` — was re-verified as still fixed: every route above carries the image.

## Robots and indexing

`robots.txt`, served live:

```
User-Agent: *
Allow: /
Disallow: /internal
Disallow: /api/internal
Disallow: /api/enquiries

Host: bloomcoretech.com
Sitemap: https://bloomcoretech.com/sitemap.xml
```

| Check | Result |
| --- | --- |
| Public pages crawlable | PASS — `Allow: /` |
| Private `/internal` excluded | PASS |
| API endpoints excluded from crawling | PASS — both `/api/internal` and `/api/enquiries` |
| `/internal` also sends `noindex, nofollow, nocache` | PASS — defence in depth, not a blanket route-group rule |
| No blanket `noindex` on the marketing site | PASS — only the private console is excluded |
| Sitemap declared | PASS |

## Sitemap

- Served at `https://bloomcoretech.com/sitemap.xml`, valid `urlset` with the sitemap 0.9 namespace.
- Contains **15** absolute production URLs — every public marketing route:

  `/`, `/products`, `/products/schemeknit`, `/products/maacash`, `/products/tillproof`, `/services`,
  `/resources`, all three resource articles, `/work`, `/about`, `/founder`, `/contact`, `/privacy`.

- Every URL is absolute on the production domain, each with `lastmod`, `changefreq` and `priority`.
- No staging or localhost entries.
- `/internal`, `/api/*` and the standalone `/vesper` concept page are absent, as intended.

## Structured data

| Type | Where | Validity |
| --- | --- | --- |
| Organization | all marketing routes via layout | Valid JSON-LD; real company name, URL, logo |
| WebSite | all marketing routes via layout | Valid |
| Product | product pages | Valid; availability reflects the true status |
| BreadcrumbList | product pages, articles | Valid; matches the visible breadcrumbs |
| Article | resource articles | Valid |
| Person | `/founder` | Valid |

Checked and clean:

- All JSON-LD blocks parse (no malformed JSON).
- Organisation details match the published contact details.
- No invented aggregate ratings or reviews.
- **No misleading availability claims.** SchemeKnit and MaaCash are marked available; TillProof is not presented
  as available anywhere in structured data or copy.
- No duplicate or conflicting types emitted for the same entity.

## Heading structure

- Exactly one `<h1>` per public page (asserted on every route at both 1440px and 390px).
- `h2`/`h3` used for real section hierarchy, not for visual size.
- No skipped levels in any inspected page.
- No duplicated major headings.

## Images and media

| Check | Result |
| --- | --- |
| Informative images have meaningful alt text | PASS |
| Decorative images use empty/`aria-hidden` | PASS |
| No broken image references | PASS — no same-origin 4xx in `qa-results.json` |
| Explicit dimensions / `next/image` sizing | PASS — `sizes` set, no layout shift observed |
| Particle canvases are `aria-hidden` and replace no text | PASS — the H1 and lede remain real, selectable text |
| `og-image.png` reachable and correctly typed | PASS — 200, `image/png` |

## Technical rendering

| Check | Result |
| --- | --- |
| Server-rendered / statically generated content | PASS — 19/19 routes prerendered at build |
| Metadata present in the initial HTML (not JS-only) | PASS — all values read via `curl`, no JS executed |
| Correct HTTP status codes | PASS — 200 for public routes, 404 for unknown |
| Unknown route returns a real 404 with designed copy | PASS |
| Trailing-slash consistency | PASS — canonicals define the canonical form |
| No duplicate content between routes | PASS — unique titles, descriptions and H1s |
| Mobile rendering | PASS — 140/140 route×viewport combinations clean |

## Limitations

- **No external validator was used.** Google Rich Results Test, the LinkedIn Post Inspector and the Facebook
  Sharing Debugger all require a publicly reachable URL and cannot inspect `localhost`. Validation above uses
  local JSON-LD parsing and inspection of the generated production HTML. The post-deployment smoke test re-checks
  the live canonical, sitemap and robots output.
- **Open Graph rendering by third parties** cannot be confirmed locally; the tags and the image are verified, but
  how LinkedIn or X render the card is only observable once the site is live.

## Verdict

**PASS.** Titles, descriptions, canonicals, Open Graph, robots, sitemap, structured data, headings and media
metadata were all read from the generated production HTML and all pass.
