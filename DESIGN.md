# BloomCore design system — Forest LUXE

Reference for every public page on the BloomCore Technologies corporate site.

**MotionSites reference:** [Agent Wave](https://motionsites.ai/?prompt=agent-wave) — premium dark
AI-infrastructure landing page: single calm canvas, huge tightly-tracked display type with serif
accent words, liquid-glass buttons, masked-line entrance choreography with a fail-safe motion
vocabulary, and restrained enterprise polish. Borrowed from [AXON](https://motionsites.ai/?prompt=axon):
the particle-constellation motif, realised here as a light 2D-canvas backdrop rather than a GPU
simulation (heavy WebGL is out of budget).

The system is deliberately small: **two chromatic colours (forest and gold) plus warm-sand
neutrals**, one type pair plus a system mono for micro-labels, one radius scale, one grid.
Product interfaces are the main imagery. The 3D hero product stage is preserved and re-toned.

## 1. Direction

**Forest Luxe — engineered warmth on a deep forest canvas.** The page is a fitted board of
deep-forest tiles (dark theme) or warm-sand paper tiles (light theme). Forest green is the brand
field; **burnished gold** is the single highlight accent used sparingly for selection, live
status, accent words and the closing call to action; **warm sand** carries text.

The idea sentence:

> On this page, **BloomCore's three product interfaces** sit inside a premium forest-and-gold
> identity — a cinematic deep-forest stage, warm sand type, one gold highlight per viewport.

Rules that follow from the direction:

- **Maximum two chromatic colours.** Forest green (`#123B2C`) and burnished gold (`#B78B45`).
  No third accent. No blue, purple, teal, orange or red. Warm sand neutrals only.
- Product screenshots and genuine application interfaces may keep their own colours, because
  they are real products. Representative interfaces drawn by this site use forest/sand/gold,
  because they are illustrations.
- Gradients only within the forest/sand/gold system where they genuinely help (surface sheen,
  hairline rims). No rainbow gradients, no neon glow, no decorative blobs.
- Dark mode (deep forest) is the signature theme; light mode (warm sand paper) is a fully
  designed sibling, not an inversion.

## 2. Colour — Forest LUXE values

Source palette: Warm Sand `#D8C19A` · Forest Green `#123B2C` · Deep Forest `#08251D` ·
Burnished Gold `#B78B45`.

### Semantic tokens (dark = signature, light = paper)

| Token | Dark (default) | Light | Role |
| --- | --- | --- | --- |
| `--background` | `#08251D` Deep Forest | `#F2EBDB` warm paper ground | page ground |
| `--surface` | `#0E3327` | `#FBF6EA` | primary tile |
| `--surface-2` | `#123B2C` Forest Green | `#EAE2CE` | secondary tile |
| `--surface-3` | `#1A4A39` | `#DFD5BC` | third tone step |
| `--muted` | `#0B2C22` | `#EFE8D6` | quiet fill |
| `--field` | `#0A2C23` | `#FFFDF6` | input fill |
| `--foreground` | `#EFE6D2` | `#0F2B21` forest ink | headings and primary text |
| `--foreground-subtle` | `#C9BDA2` | `#43574B` | body copy |
| `--foreground-faint` | `#9A947F` | `#6B7B6F` | metadata |
| `--line` | `#234437` | `#D9CFB8` | functional border |
| `--line-strong` | `#355948` | `#B8AC8E` | control border |
| `--accent` | `#D8C19A` Warm Sand | `#123B2C` Forest Green | **primary action fill** (flips by theme) |
| `--accent-strong` | `#E9DBB9` | `#0C2C21` | hover / pressed |
| `--accent-contrast` | `#0A2A20` | `#F2EBDB` | text on `--accent` |
| `--accent-soft` | sand 12 % alpha | forest 8 % alpha | quiet tint |
| `--gold` | `#C89B55` | `#A87B2E` | **brand colour 2** — selection, live status, accent words |
| `--gold-strong` | `#DDB46E` | `#8F671F` | gold hover |
| `--gold-soft` | gold 16 % alpha | gold 12 % alpha | gold tint |
| `--gold-contrast` | `#1D1506` | `#FFFDF6` | text on `--gold` |

Token names are unchanged from the previous system so every existing component keeps working;
only values and art direction change.

### Contrast rules

- Body copy on dark surfaces: `--foreground-subtle` `#C9BDA2` on `#08251D` ≈ 8.9:1 (AA/AAA).
- Metadata on dark surfaces: `--foreground-faint` `#9A947F` on `#08251D` ≈ 5.2:1 (AA).
- Text on `--accent` uses `--accent-contrast` (sand on deep forest ≈ 9.9:1 dark; sand-paper on
  forest green ≈ 9.4:1 light).
- Gold on dark background `#C89B55` on `#08251D` ≈ 5.6:1 (AA for normal text); light theme gold
  `#A87B2E` on `#F2EBDB` ≈ 4.6:1.
- Focus ring: `2px solid var(--foreground)`, offset 2–3px. Never removed.

## 3. Typography

Self-hosted with `next/font/local`. No request to Google Fonts.

| Role | Face | Weights | Notes |
| --- | --- | --- | --- |
| Display | **Source Serif 4** | variable 200–900 | hero statement, page titles, section statements |
| UI / body | **Inter** | 400, 500, 600, 700 | navigation, body, buttons, labels, tables, card titles |
| Micro-labels | **system mono** (`ui-monospace` stack) | 500 | eyebrows, indices, coordinate labels — no font download |

The serif is the voice of the brand: it carries the homepage hero (`display`), each page's `h1`,
and section statements (`h2`). Headline accent words are set in gold or a lighter sand tone
(two-tone headline), never brighter-white. Everything transactional stays in Inter. Mono labels
are used sparingly as the instrument-panel eyebrow system.

| Token | Size | Use |
| --- | --- | --- |
| `.display` | `clamp(3rem, 6.5vw, 6.4rem)`, lh 0.98, tracking −0.02em | homepage hero only |
| `.h1` | `clamp(2.4rem, 4.8vw, 4.4rem)`, lh 1.02 | page and product titles |
| `.h2` | `clamp(1.9rem, 3.4vw, 3rem)`, lh 1.05 | section statements |
| `.h3` | Inter `clamp(1.15rem, 1.5vw, 1.4rem)`, 600 | sub-headings, card titles |
| `.lead` | `clamp(1.05rem, 1.4vw, 1.3rem)` | section introductions |
| body | `1.0625rem` / 1.65 | reading copy |
| `.label` | mono `0.72rem`, tracking `0.18em`, uppercase | eyebrows, indices |
| small | `0.875rem` | captions and metadata |

Measure is capped (`max-w-[62ch]` on prose) so no paragraph runs the full 1440px width.
Product interface fragments use true interface sizes (11–13px) inside a `[data-ui]` scope.

## 4. Shape, grid and space

- **Radius:** `--radius: 16px` on tiles and cards; `10px` on buttons and inputs; pills for
  status badges and the cursor aura. Circular shapes reserved for status dots and icon buttons.
- **Page frame:** `.page-frame`, max `1480px`, `16px` mobile / `24px` desktop outer padding.
- **Board gap:** `10px` (`gap-2.5`). Tiles meet edge to edge with one tone gap.
- **Section rhythm:** `clamp(72px, 8vw, 120px)` block padding; `section-pad-sm` for secondary bands.
- **Borders:** `1px` functional hairlines; tile separation by tone. Gold hairlines only on
  selected interactive edges.
- **Shadows:** layered soft-realism only — see §5.

## 5. Dark-mode elevation and 3D soft realism

Three deliberate surface treatments, applied selectively (never to every component):

1. **Quiet tile** — `bg-surface` on the deep ground, hairline border. Reading sections.
2. **Elevated panel (`.elev`)** — surface tile plus: a top sheen gradient (sand at 4–5 % fading
   out by 40 % height), an inset top highlight (`inset 0 1px 0 sand/6 %`), and a large soft
   ambient shadow (`0 24px 48px −24px rgba(2,14,10,.55)`). Used on feature cards, product
   panels, the representative-interface stage and dropdown menus.
3. **Glass (`.glass`)** — translucent deep-forest fill (`rgba(8,37,29,.55)`), `backdrop-filter:
   blur(10px)`, and a gradient hairline rim drawn on `::before` (sand-white at the top/bottom
   edges fading to nothing at the sides — the MotionSites liquid-glass recipe). Used on the
   navbar after scroll, dropdown panels, mobile menu chips and floating controls. Light theme
   uses a warm-paper glass (`rgba(251,246,234,.72)`).

Depth comes from layering (sheen, hairline, shadow) — not from coloured glows.

## 6. Components and states

| Component | File | Notes |
| --- | --- | --- |
| `Header` | `src/components/Header.tsx` | fixed, transparent over the hero → glass after scroll; product dropdown; theme toggle; mobile forest menu |
| `Footer` | `src/components/Footer.tsx` | deep-forest footer, gold seam, restrained corporate columns |
| `Page` primitives | `src/components/Page.tsx` | `Container`, `PageHero`, `ArrowLink`, `StatusBadge`, `Eyebrow` |
| `Button` | `src/components/ui/Button.tsx` | primary (sand/forest fill), secondary (outline), ghost, inverse; optional magnetic wrapper |
| `Magnetic` | `src/components/Magnetic.tsx` | pointer-follow wrapper for selected primary CTAs (desktop, motion allowed only) |
| `CursorAura` | `src/components/CursorAura.tsx` | fluid liquid-glass cursor + interaction states + section spotlight (desktop, motion allowed only) |
| `ParticleField` | `src/components/ParticleField.tsx` | 2D-canvas constellation backdrop for the home hero (≤140 points, paused off-screen) |
| `WordReveal` | `src/components/WordReveal.tsx` | scroll-linked word-by-word opacity statement (one or two per page) |
| `HeroStage` | `src/components/stage/HeroStage.tsx` | hero product stage — **preserved**, forest/gold tone |
| `ProductCarousel3D` | `src/components/stage/ProductCarousel3D.tsx` | React Three Fiber carousel — **preserved**, forest materials, gold rim light |
| `draw-product-panel` | `src/components/stage/draw-product-panel.ts` | representative interface renderer — forest/sand/gold palette |
| `ProductFragments` | `src/components/ProductFragments.tsx` | representative interfaces, `data-ui`, forest/sand |
| `SchemeKnitDemo` | `src/components/SchemeKnitDemo.tsx` | live scheme-to-plan example, brand colours |
| `ProductPageShell` | `src/components/ProductPageShell.tsx` | shared product page |
| `ContactForm` | `src/components/ContactForm.tsx` | validated enquiry form posting to the live endpoint — behaviour unchanged |
| `QuickEnquiry` | `src/components/QuickEnquiry.tsx` | short project enquiry — behaviour unchanged |
| `HelpChat` | `src/components/HelpChat.tsx` | floating assistant — geometry and behaviour unchanged, panel stays fixed literals |
| `Analytics` | `src/components/Analytics.tsx` | consent panel and delegated event listener — behaviour unchanged |

### Button variants

| Variant | Default | Hover | Active | Disabled |
| --- | --- | --- | --- | --- |
| primary | `bg-accent` / `text-accent-contrast`, radius 10px | `bg-accent-strong` | `translate-y-px` | 45 % opacity |
| secondary | `border-line-strong` / transparent | `border-foreground` + `bg-surface-2` | `translate-y-px` | 45 % opacity |
| outline | same as secondary | same | same | same |
| ghost | transparent / `text-foreground` | `bg-surface-2` | `translate-y-px` | 45 % opacity |
| inverse | `bg-accent-contrast` / `text-accent` | `bg-surface-3` | `translate-y-px` | 45 % opacity |

Every variant: `focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground`.

### Status and selection

- Available / live pill: `bg-foreground text-background` (sand pill on dark, forest ink pill on light).
- In development pill: transparent with `ring-1 ring-inset ring-line-strong`.
- Selected tab (on a dark field): `bg-gold text-gold-contrast`.
- Selected tab (on a light field): `bg-accent text-accent-contrast`.
- Gold is otherwise reserved: status dots, the seam highlight, accent words, one CTA per page.

## 7. 3D product stage

The stack and behaviour are unchanged: `three` 0.187, `@react-three/fiber` 9.8,
`@react-three/drei` 10.7, loaded with `next/dynamic`, client only.

Preserved exactly:

- Three `RoundedBox` panels on an arc; active at front, neighbours recede.
- Panel faces are 1400×870 `CanvasTexture`s drawn by `draw-product-panel.ts`.
- Camera, damping, drag-to-index, snapping.
- Autoplay every 7.2s; paused on hover, focus, manual interaction, hidden tab and reduced motion.
- Canvas frameloop stops off-screen or when the tab is hidden; DPR capped 1.65.
- WebGL failure renders the same interface as a 2D canvas card through the same error boundary
  and the same controls.
- Keyboard: ArrowLeft / ArrowRight / Home / End.
- `aria-hidden` on the WebGL wrapper; accessible content lives in the DOM.

Re-toned to Forest LUXE:

- Panel materials use deep-forest values (`#0E3327` active / `#0A2A21` receding).
- Lights: warm key, burnished-gold rim light, soft sand fill.
- The panel accent strip is gold when active, muted forest when not.
- `draw-product-panel.ts` palette is forest, sand and gold; the representative interface keeps
  its layout, labels, statuses and its colour.

## 8. Motion — MotionSites methodology

**One signature per page, two to four restrained supports. Nothing competes in one viewport.**

| Page | Signature | Supports |
| --- | --- | --- |
| Home | 3D product constellation stage + particle-constellation hero backdrop | staggered blur-rise entrance; glass nav; scroll reveals; magnetic primary CTA |
| About | scroll-linked word-by-word statement reveal | reveals; hover feedback |
| Products index | alternating feature rows with elevated interface panels | reveals; hover lift |
| SchemeKnit / MaaCash / TillProof | dimensional representative-interface panel (3D soft realism) | reveals; hover feedback |
| Services | scroll-linked statement reveal (different copy, same system) | editorial type; numbered-row hovers |
| Work | honest stat strip + elevated portfolio rows | reveals; hover feedback |
| Resources | clean editorial list | reveals |
| Founder | pointer-parallax portrait depth (desktop, subtle) | reveals |
| Contact | none — clean accessible form with refined focus states | reveals |
| Privacy | none — readable legal page | none beyond nav |

### Global motion vocabulary

- **Entrance choreography (home hero):** staggered blur-rise — badge 0ms → H1 line 1 150ms →
  line 2 260ms → lead 420ms → CTAs 540ms → stat chips 680ms; 900ms each,
  `cubic-bezier(0.22, 1, 0.36, 1)`, `animation-fill-mode: both` so the rest state is always
  visible if JS or animations fail (fail-safe rule).
- **Scroll reveals:** existing `Reveal` (IntersectionObserver + Web Animations, once) upgraded
  with an optional 6px blur on entry; 520ms, 16px rise.
- **Hovers stay small:** tone change, 1–2px translation, border/gold hairline; 150–300ms.
- **Cursor system (desktop, `(hover: hover) and (pointer: fine)`, no reduced motion):** one
  coordinated layer — a 12px sand-glass dot with fluid lerp easing (0.18/frame), expanding to a
  44px ring over links/buttons, plus a cursor-following radial spotlight (gold at ~7 %, radius
  ~300px) inside `[data-spotlight]` sections. The native cursor is hidden only where it would
  not hurt (`cursor: none` on body, restored to `auto`/`text` on inputs, textareas, selects and
  the chatbot); text selection is never blocked. Touch devices and reduced motion get neither.
- **Magnetic:** primary hero CTA drifts toward the pointer at strength 3 within a 60px zone,
  `.3s ease-out` tracking, `.6s ease-in-out` release; measured on an untransformed wrapper.
- **Navbar:** transparent at top; after 24px of scroll gains the glass treatment with a hairline
  rim and shadow (scroll listener, rAF-throttled, passive).
- **Reduced motion:** entrance animations, autoplay, smooth scrolling, the particle field, the
  cursor aura, the spotlight and magnetic effects all switch off; every state change remains.
- **Never animated:** backgrounds, decorative layers, no looping blobs, no shimmer on headlines.

## 9. Chatbot — floating assistant (unchanged behaviour)

- **Position:** fixed, bottom-left, above the safe area. Keeps the bottom-right clear for
  back-to-top.
- **Launcher:** the mascot button, idle float, shake on hover, attention ping.
- **Panel:** `role="dialog"`, dark field with fixed literal colours (never theme variables) so
  it is equally legible in both themes; header, scrolling messages, typing indicator, follow-up
  chips, footer links.
- **Behaviour preserved:** knowledge-base answers from `src/lib/assistant-kb.ts`; no new
  provider, no keys, no fabricated answers.

## 10. Responsive breakpoints

| Width | Behaviour |
| --- | --- |
| ≥1440 | full board, 6/6 hero, full nav, all product controls |
| 1280 | same structure, tighter nav |
| 1024–1279 | desktop nav without CTA, 6/6 hero |
| 768–1023 | two-column product tiles, mobile navigation |
| 390–767 | single column, stacked hero CTAs, compact carousel camera |
| 320–375 | same, smallest tested widths — no horizontal overflow |

No horizontal overflow at any tested width. The chatbot launcher sits flush left and never
widens the document.

## 11. Accessibility

- WCAG 2.2 AA target.
- One `h1` per page; section headings in order.
- Skip link before the header.
- Mobile menu traps focus, closes on Escape, restores body scroll.
- Product menu opens by click and hover, closes on Escape and focus loss.
- Carousel: previous/next, direct product buttons, keyboard, drag and touch, and a non-WebGL
  alternative.
- Contact form: labels, `aria-invalid`, `aria-describedby`, first-error focus, live region.
- Chatbot: labelled dialog, focus management, Escape closes, focus returns to the launcher.
- Consent panel: `role="region"`, both choices equally prominent, `aria-live` confirmation.
- Custom cursor is a decorative layer: native cursor preserved on form fields, visible focus
  indicators everywhere, 44px minimum targets, reduced-motion opt-out for every pointer effect.

## 12. Dependencies

Unchanged except one devDependency for the QA workflow.

| Dependency | Why |
| --- | --- |
| `three` | WebGL renderer |
| `@react-three/fiber` 9.x | React 19-compatible renderer |
| `@react-three/drei` 10.x | rounded panel geometry only |
| `motion` | mobile menu transitions and reduced-motion hook |
| Self-hosted font files | Inter faces and Source Serif 4 Roman in `src/assets/fonts` |
| `playwright` (devDependency) | MotionSites screenshot-and-review QA loop only; never shipped |

Not added: GSAP, Lenis, Radix/Base UI, Embla, Lucide, any colour library, any font CDN.

## 13. Editing rules

1. Use a token or an existing component before adding one.
2. **Maximum two chromatic colours: forest (`#123B2C`) and gold (`#B78B45`).** Everything else
   is warm sand neutral. Do not add a third accent.
3. No rainbow gradients, neon glows, decorative blobs. Keep the forest/sand/gold system.
4. Do not invent a customer, metric, logo, testimonial, certification or product URL.
5. The enquiry path posts only to the live, verified endpoint; never to a placeholder.
6. `src/lib/analytics.ts` is the source of truth. One GTM container, one page view, one
   delegated event listener. No enquiry or chatbot content to GA4.
7. The favicon files, URLs, dimensions and cache behaviour are immutable.
8. Run `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build` and the screenshot QA
   before publishing.
