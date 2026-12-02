# Design proposals - ritualservice.ge

Round 2 (2026-12-02, after client feedback round 1): designs **1 Serene Dark** and **3 Georgian Heritage** were the favourites and stay (with the header and ornament fixes below). The rejected designs 2, 4 and 5 were replaced by three new designs in the same dark, classic, ornament-led family: **2 Ivory Heritage**, **4 Midnight & Gold**, **5 Walnut**. All old code of the rejected designs (styles, tokens, fonts) is removed.

Same content, texts, translations, URLs, SEO meta and structured data in all five. Research: `DESIGN-RESEARCH.md`. Side-by-side gallery for the client: `design-proposals/index.html`.

## How to view

| What | How |
|---|---|
| Live, in the real app | `npm start`, then `http://localhost:4200/?design=1` ... `?design=5`. Remembered in localStorage; switcher at the bottom left. Dev builds only. |
| Gallery (static, to send) | `npm run build`, `npm run screenshots:designs`, then open `design-proposals/index.html` (works from disk; zip the folder to send it). Pages, desktop 1440 / phone 390, above the fold / full page, plus **Header (5 widths)**: each header at 1920 / 1440 / 1024 / 768 / 390 at 2x pixel density. |
| Production build | Always renders the design written in `src/index.html` (`<html data-design="1">`); no switcher, no query parameter. |

Screenshot options: `--designs=2,4`, `--pages=home,header`, `--widths=390`, `--no-full`. First run on a new machine: `npx playwright install chromium`.

## What every design shares

**Header (identical layout in all five, round 2)**
- Desktop, top row: logo left | phone (tel: link) + "24/7 მომსახურება" centred | language right. Second row: navigation, centred.
- Focus order = DOM order: logo, phone, language, navigation (checked with the Tab key).
- Phones/tablets (<= 802 px, the hamburger breakpoint): logo left, round call button + menu button right; the language selector moved into the mobile menu (below the call button).
- Centring: the columns are `1fr auto 1fr`, so the phone is exactly centred and can never overlap the logo or the language. Only right at the breakpoint (803 to ~1000 px) the logo is wider than its half, and the phone block then sits a little right of centre with at least 31 px space to the logo (measured at 803 px, ka / en / ru: logo -> phone 32 / 57 / 31 px, phone -> language 171 / 196 / 170 px). Font sizes were not touched.

**Ornament (round 2 fix)**
- The two raster assets were traced 1:1 to SVG (`public/images/ornament/orn1-row.svg`, `orn2-line.svg`; potrace on the original PNGs at 3x, then compared with the original: same shape, differences only in the anti-aliased edges). The motif was not redrawn; vector = sharp on retina. `orn1-row.svg` = one motif with 6 % transparent space left and right, so neighbouring motifs never touch. The source file itself has one motif in one row; the "two rows / cut motifs" came from the old CSS (a 2D texture tile repeated in both directions). That texture mixin is removed.
- **Every band of motifs is exactly one row:** the mask is sized by the band height (`mask-size: auto <height>`), repeated only horizontally (`space no-repeat`), vertically centred. `space` shows whole motifs only and spreads the leftover width evenly between them, keeping the exact proportions (`round` would squash the motif). Nothing is cut at the top/bottom or at the edges, at any width.
- Header: one row behind the top row (motif height = row height - 2 x 10 px: 56 px on desktop, 40 px on phones). Bands: design 3 under the header (18 px strip, 12 px motifs); design 5 under the header, on the hero edge, CTA and footer (22 px strip, 16 px motifs); footers and CTA bands of the other designs follow the same rule. Dividers use the flourish (`orn2-line.svg`) as single elements.

**Unchanged from round 1**
- Coffin pages show coffins first (compact header with H1, "სასახლე („კუბო") 600 ლარიდან" and tabs, then the open catalog, the text below); grid above the fold at 1440 x 900 and starting on the first screen at 390 x 844 in all five designs. Compact headers on inner pages, big hero only on home. Sticky call bar on phones. Quiet breadcrumb. Placeholders with the ornament. No emoji in the design (the About page text itself contains four emoji; texts are frozen). Slow fades only, nothing with `prefers-reduced-motion`.

**Fonts (round 2)**
- One shared set of static, subset woff2 files (Georgian incl. Mtavruli / Latin / Cyrillic each): Noto Serif Georgian 400 / 500 / 600 (Cyrillic from Noto Serif) and Noto Sans Georgian 400 / 600 (Cyrillic from Noto Sans); 6-20 kB per file. Faces inline in `src/index.html`. FiraGO, the condensed width-axis font and the variable files are deleted.
- Each design is limited to three text faces + the Courgette logo face: designs 1 and 4 use one serif file (500) for every heading weight (`'RS Serif Medium'` alias) + sans 400/600; design 5 the same with serif 600 (`'RS Serif Semibold'`); designs 2 and 3 set everything in serif (400/500/600) and load no sans at all. Font stacks fall back to system fonts only (a second webfont in a stack is downloaded too while the first one loads).
- Measured payload per design: see "Check results".

**Critical CSS fix (round 2)**
Angular inlines "critical" CSS into each page and loads the full stylesheet asynchronously. Its inliner (Beasties) keeps a rule only if the selector matches an element below `<html>`, so the designs' token block (a rule on `<html>` only) was dropped: the first paint used the neutral base tokens - a short flash of light colours, a header-height jump and the wrong fonts on the dark designs (design 1 was already affected in round 1). The design tokens are now declared for `html[data-design]` **and** `html[data-design] > body`, the base tokens on `:root, body`, so the inlined CSS has everything needed. Verified with the full stylesheet blocked: background, header height (122 px), body padding and heading font are identical to the fully loaded page.

## 1 - Serene Dark / Classic (kept; header + ornament fixed)

Charcoal, warm muted gold, an elegant Georgian serif; the ornament as gold linework. Round-2 changes: shared header layout (the logo moved from the centre to the left, the phone to the centre); the header texture is now one faint row of whole gold motifs; the CTA texture became one row; the footer band follows the one-row rule.

| | |
|---|---|
| Palette | background `#141517`, surface `#1b1c1f`, text `#d8d3c9`, muted `#a49e93`, heading `#f1ebe0`, gold `#c4a46c` (hover `#d8bd8a`), footer `#0e0f10` |
| Fonts | headings Noto Serif Georgian 500; body + UI Noto Sans Georgian 400/600 |
| Ornament | motif row in the header, gold flourish under the hero title and the section titles, one row in the CTA band and at the top of the footer |
| Layout | centred hero and section titles, framed photos (gold hairline offset 8 px), fading gold hairline under the header |
| Pros / cons | closest to today's site, rich at night; dark pages read heavier on long texts |

## 2 - Ivory Heritage (new)

**Concept.** The one light option of the family: warm ivory and stone, dark ink text, antique gold and deep wine. Classic serif throughout; the ornament in gold as the header row and as section dividers. On the home page the photo sits in a gold frame with an ivory title plaque over its lower edge - light and calm, but traditional (not the minimal look of the rejected Ivory).

| | |
|---|---|
| Palette | background `#f6f1e7`, surface `#fcf9f3`, stone `#efe7d8`, text `#2b241f`, muted `#635749`, heading `#3a1d22`, wine accent `#6b2230` (hover `#521824`), antique gold `#a8843f`, footer `#2b221d` |
| Fonts | serif only: Noto Serif Georgian 400 (body, UI), 500 (headings), 600 (buttons, bold) |
| Ornament | gold motif row in the header, gold flourishes under section titles / page titles / on the plaque, a row in the CTA band and on the footer |
| Layout | ivory header with a double gold rule; framed photo + overlapping ivory plaque on home; cards with a gold top rule; diamond list markers; wine buttons and call bar |
| Pros | the only light design: easiest on long reading and with daylight photos, still clearly traditional |
| Cons | less dramatic than the dark designs; the plaque wants a good wide photo on home |
| Inspired by | the client's preference for the classic/ornament direction + Poppy's / St Christopher's calm light pages |

## 3 - Georgian Heritage (kept; header + ornament fixed)

Deep wine and stone, Mtavruli serif titles, the ornament as the frame of the site. Round-2 changes: shared header layout; header texture -> one row; the carved band under the header is now one clean row of ochre motifs on a dark-wine strip (18 px); the inner-page header texture was removed (its title flourish stays); CTA texture -> one row; buttons and labels now in serif too (no sans file is loaded).

| | |
|---|---|
| Palette | wine `#4a1520`, nav band `#3c1019`, accent `#6e2233`, heading `#4e1824`, stone `#f4eee4` / `#ece4d6`, ochre `#a8844a` / `#d4b27a`, text `#2e2622`, footer `#3a1219` |
| Fonts | Noto Serif Georgian 400/500/600; titles in Mtavruli (`text-transform: uppercase`), h3 and smaller in normal case |
| Ornament | header motif row, carved band under the header, large flourish under section titles, framed hero plaque, double-framed cards, diamond list markers, footer band |
| Pros / cons | the most Georgian and distinctive; the richest visual language, so it needs care to stay restrained |

## 4 - Midnight & Gold (new)

**Concept.** Deep midnight blue, antique gold and soft cream: quieter and cooler than design 1, and composed to the left instead of centred. The ornament as fine gold linework: a faint motif row in the header, hairline frames with small gold corner ticks, a gold flourish under left-aligned section titles, a thin gold rule beside the hero title.

| | |
|---|---|
| Palette | background `#0f1626`, surface `#152036`, text `#e2dccd`, muted `#a9a594`, heading `#f3ead6`, gold `#c9a55c` (hover `#dcbc7b`), header `#0b1120`, footer `#0a0f1b` |
| Fonts | headings Noto Serif Georgian 500; body + UI Noto Sans Georgian 400/600 |
| Ornament | header motif row, flourishes under titles (left aligned), corner-tick frames on cards and on the inner-page photo, one faint row in the CTA band and on the footer |
| Layout | photographic hero with the text on the left behind a vertical gold rule; left-aligned section titles; framed cards with corner ticks |
| Pros | elegant, night-like calm; clearly different from the warm charcoal of design 1; gold reads very well on navy |
| Cons | blue is less traditional for a Georgian funeral context than wine/brown; warm photos are slightly desaturated to sit on navy |
| Inspired by | design 1's reception + classic gold-on-navy memorial printing; Mount Auburn's left-aligned calm |

## 5 - Walnut (new)

**Concept.** Dark walnut browns that echo the coffins, cream text and brass. The ornament is a carved band that looks embossed - brass motifs with a metallic gradient over a dark copy 1 px lower - under the header, along the bottom edge of the home photo, at the top of the CTA band and of the footer. Warm, solid, crafted.

| | |
|---|---|
| Palette | background `#2a1d16`, surface `#34251c`, text `#ece2d2`, muted `#c2b19a`, heading `#f6ecdb`, brass `#c79a5b` (gradient `#e6c48c` -> `#8f6331`), header `#21160f`, nav band / footer `#1b120c` |
| Fonts | headings Noto Serif Georgian 600; body + UI Noto Sans Georgian 400/600 |
| Ornament | embossed carved bands (22 px strip, 16 px motifs), brass flourishes under titles, faint header motif row |
| Layout | walnut header with a darker nav band and the carved band; photographic hero, text bottom-left; solid wood cards with brass hairlines and slightly rounded corners |
| Pros | the warmest and most "material" design; ties the brand to craftsmanship and to the products |
| Cons | brown can feel heavy on long pages; the embossed bands are the most decorative element of all five |

## Implementation notes

| File | Role |
|---|---|
| `src/index.html` | font faces (shared static set + per-design aliases), preloads of the default design's two main faces |
| `src/styles/_tokens.scss` | all CSS custom properties (base), declared on `:root, body` |
| `src/styles/_base.scss`, `_ornament.scss`, `_ornament-mixins.scss` | elements, buttons; ornament mixins (`orn-row`, `orn-band`, `orn-divider`) and the `.rs-orn` element |
| `src/styles/designs/_dN-*.scss` | one file per design: `design-tokens(N)` (custom properties) + `design(N)` (overrides), scoped to `html[data-design="N"]` (`_design.scss` explains the selectors) |
| `src/app/header/*` | the shared header (grid, ornament row, call button, language in the mobile menu) |
| `public/images/ornament/*.svg` | the traced ornament |
| `src/app/shared/components/design-switcher/` | dev-only switcher |
| `scripts/screenshot-designs.mjs` | gallery screenshots incl. header strips |

**After the choice (follow-up step)**
1. Delete the four other `src/styles/designs/_dN-*.scss` files and their `@use` lines in `src/styles.scss` (optionally fold the chosen file into `_tokens.scss` and the components, then drop `_design.scss`).
2. Delete the design switcher and its `@if (devMode)` block + import in `app.component.*`; set `data-design` in `index.html` (or remove it after folding).
3. In `index.html` keep only the font faces/aliases the chosen design uses, delete the other font files, and preload its two main Georgian faces (1 and 4: `rs-serif-500-geo` + `rs-sans-400-geo`, as now; 2 and 3: `rs-serif-400-geo` + `rs-serif-500-geo` / `-600-geo`; 5: `rs-serif-600-geo` + `rs-sans-400-geo`).
4. Remove `playwright`, the screenshot script and `design-proposals/` if no longer wanted.

## Check results (round 2, 2026-12-02)

For each design N: `data-design="N"` written into `src/index.html`, `npm run build` (prebuild + prerender), all checks, font measurement; `index.html` restored to design 1 afterwards.

| Design | build | verify:seo | check:urls | check:dist | generate-routes --check | HTML vs design 1 | fonts ka / en / ru |
|---|---|---|---|---|---|---|---|
| 1 Serene Dark | ok, 78 routes | pass | pass (218 URLs) | pass (75 pages + 3 x 404) | pass | - | 103 / 53 / 72 kB |
| 2 Ivory Heritage | ok | pass | pass | pass | pass | identical, 78 of 78 | 113 / 56 / 76 kB |
| 3 Georgian Heritage | ok | pass | pass | pass | pass | identical | 113 / 56 / 76 kB |
| 4 Midnight & Gold | ok | pass | pass | pass | pass | identical | 103 / 53 / 72 kB |
| 5 Walnut | ok | pass | pass | pass | pass | identical | 104 / 53 / 72 kB |

- "Identical" = same bytes after removing the `data-design` attribute, the inlined critical CSS and Angular's hydration bookkeeping (`ng-state` / `ngh`), which also differ between two builds of the same design. The only build message is the known "ukrainian has no models yet" warning.
- Fonts = all woff2 files a visitor downloads on five pages (home, services, primary service, Georgian coffins, mourning halls) of a build of that design, incl. Courgette (24 kB), without the preload hints (they are set for the chosen design afterwards). Budget ~120 kB: met.
- Layout (Playwright, all five designs, ka/en/ru): header at 803 / 1024 / 1239 / 1240 / 1280 / 1359 / 1360 / 1440 / 1920 px - logo, phone block, language and navigation never overlap, navigation on one line; 11 pages at 360 / 390 / 768 / 1024 / 1440 px - no horizontal overflow.
- Contrast (22 text/background token pairs per design): minimum 5.7 / 4.7 / 5.5 / 6.6 / 5.8 : 1 for designs 1-5 (AA = 4.5). The 4.7 is design 2's antique-gold small labels on ivory.
- First paint with only the inlined critical CSS = fully loaded page (design 1: background, 122 px header, padding, heading font).
