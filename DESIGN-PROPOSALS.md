# Design proposals - ritualservice.ge

**Round 3** (2026-12-02, after client feedback round 2): the client chose **design 1 - Serene Dark**. It stays as design 1; only its spacing changed (all designs are about 35-40 % tighter now, see "Spacing"). Designs 2-5 are **four new variants of design 1**: the same palette, mood and ornament, with a different structure, typography and component styling each:

| | Variant | In one line |
|---|---|---|
| 1 | **Serene Dark** (chosen) | two-row header with the phone centred, centred full-bleed hero, photo cards |
| 2 | **Compact Modern** | one-row sticky header that shrinks on scroll, split hero, horizontal service rows, bottom-sheet menu |
| 3 | **Mega Menu** | phone box + dark nav band with full-width mega menus (thumbnails), image tiles with overlaid titles |
| 4 | **Editorial** | utility bar, large light serif headlines, numbered sections, thin gold rules, services index, 4-column footer |
| 5 | **Framed Classic** | carved band on top, framed hero and plaque, bordered cards with gold corner lines, side drawer |

All code, tokens and fonts of the previous designs 2-5 (Ivory Heritage, Georgian Heritage, Midnight & Gold, Walnut) are removed. Same content, texts, translations, URLs, routes, SEO meta and structured data in all five; the prerendered HTML is identical apart from the `data-design` attribute and the CSS. Research: `DESIGN-RESEARCH.md`. Gallery for the client: `design-proposals/index.html`.

## How to view

| What | How |
|---|---|
| Live, in the real app | `npm start`, then `http://localhost:4200/?design=1` ... `?design=5`. Remembered in localStorage; switcher at the bottom left. Dev builds only. |
| Gallery (static, to send) | `npm run build`, `npm run screenshots:designs`, then open `design-proposals/index.html` (works from disk; zip the folder to send it). Pages at desktop 1440 / phone 390, above the fold / full page, plus **Header (5 widths)** (1920 / 1440 / 1024 / 768 / 390 at 2x density), **Mobile menu open** (390, first group expanded) and **Desktop menu** (1440, first dropdown open). |
| Production build | Always renders the design written in `src/index.html` (`<html data-design="1">`); no switcher, no query parameter. |

Screenshot options: `--designs=2,4`, `--pages=home,header,mobile-menu,menu-desktop`, `--widths=390`, `--no-full`. First run on a new machine: `npx playwright install chromium`.

## Rules every variant follows

- **Colours: only design 1's palette** (`src/styles/designs/_palette.scss`, included by all five token blocks), plus tints/shades of those colours. No new hues. See "Colours per variant".
- **Ornament (ჩუქურთმა) in every variant**, always by the round-2 rules: the traced SVG (`public/images/ornament/orn1-row.svg`), one row, sized by the band height, repeated only horizontally with `space` (whole motifs only, never cropped); single motifs use an element exactly one motif wide. The variants use it in different places (table below).
- **Logo always left; phone + "24/7" always visible on desktop**; round call button in the header and the sticky call bar on phones.
- **Unchanged functional rules:** coffin grid above the fold at 1440 x 900 and on the first screen at 390 x 844 (catalog open, products first); compact inner-page headers, big hero only on home; quiet breadcrumbs; WCAG AA contrast; `prefers-reduced-motion` respected (the shrinking header, drawers and sheets then switch instantly); no CLS (the sticky header is `position: fixed`, it shrinks without moving content; the first paint with the inlined critical CSS equals the fully styled page); ka/en/ru fit at 360-1920 px.
- **Same HTML for all designs.** The few hooks the variants need are in the shared markup and hidden by default: `.rs-thumb` (menu thumbnail, its photo is only a CSS variable `--rs-thumb`, so designs without a mega menu load no image), `.rs-menu-backdrop` (dimmed page behind drawer/sheet menus) and `.is-scrolled` on the header (set after 24 px of scrolling, outside Angular's change detection).

| Ornament | Where |
|---|---|
| 1 Serene Dark | faint motif row behind the header's top row; flourish under the hero title and section titles; faint row in the CTA band; band above the footer |
| 2 Compact Modern | a 12 px band of motifs forming the header's bottom edge (stays when the header shrinks); flourish in the hero; band above the footer |
| 3 Mega Menu | faint row behind the header's top row; a motif row along the bottom of every mega-menu panel; flourish in the hero; band in the footer |
| 4 Editorial | motif row in the utility bar; **a single motif on each thin gold rule** between the home sections and above the CTA; flourish in the hero; band in the footer |
| 5 Framed Classic | **carved band on top of the header** (dark strip, gold motifs); a single motif above every centred section title; two motif rows framing the CTA; rows above and below the footer; row at the top of the drawer menu; flourish in the hero plaque and inner-page headers |

## Spacing (all five designs)

A shared spacing scale in `src/styles/_tokens.scss` (`--rs-section-y`, `--rs-block-gap`, `--rs-grid-gap`, `--rs-split-gap`, `--rs-card-pad`, `--rs-head-y`, `--rs-footer-y`, `--rs-hero-min-h`, `--rs-hero-pad-b`), each with a desktop (`-lg`) and phone (`-sm`) source that switches at the 802 px breakpoint. Components use these tokens instead of fixed values; designs no longer set their own section padding. Design 1, measured before/after (1440 x 900 and 390 x 844):

| Value (design 1) | Before, 1440 / 390 | After, 1440 / 390 | Change (desktop) |
|---|---|---|---|
| Section padding (top and bottom) | 96 / 56 px | 60 / 36 px | -38 % |
| CTA band padding | 96 / 56 px | 60 / 36 px | -38 % |
| Section title -> content | 44 / 44 px | 28 / 20 px | -36 % |
| Gap between cards | 24 / 12 px | 16 / 10 px | -33 % |
| Text / image split gap | 56 / 28 px | 36 / 18 px | -36 % |
| Card padding (halls, features, content cards) | 28 (24) / 28 (24) px | 18 / 12 px | -36 % (-25 %) |
| Service card text padding | 18-20 / 12-14 px | 12-18 / 10-12 px | -15 % |
| Home hero height | 738 / 692 px | 504 / 480 px | -32 % |
| Inner page header padding | 40 + 44 / 24 px | 26 + 28 / 16 px | -36 % |
| Inner page header height (with photo; primary service) | 501 / 593 px | 465 / 579 px | -7 % (the photo sets the height; its max height went 320 -> 280 px) |
| Footer padding | 64 + 40 / 48 + 32 px | 40 + 26 / 30 + 20 px | -37 % |
| Footer column gap | 48 / 36 px | 32 / 24 px | -33 % |
| Breadcrumb bar | 44 px | 38 px | -14 % |

The gutters (24 / 16 px) are unchanged, so text never touches the edges.

Coffin grid, first coffin card (top edge, px from the top of the viewport):

| Coffin page (Georgian), first card top | 1440 x 900 | 390 x 844 |
|---|---|---|
| Design 1 before (round 2) | 616 px | 623 px |
| **Design 1 now** | **567 px** (49 px higher) | **591 px** (32 px higher) |
| Design 2 | 479 px | 521 px |
| Design 3 | 554 px | 579 px |
| Design 4 | 557 px | 599 px |
| Design 5 | 577 px | 617 px |

The Ukrainian page ("prices coming soon" block): design 1 524 -> 483 px (desktop), 454 -> 426 px (phone). In every design the grid starts above the fold on desktop and on the first screen on phones (cards with photo, name and price begin there).

## 1 - Serene Dark (chosen; spacing only)

| | |
|---|---|
| Header / menu | two rows: logo left, phone + 24/7 centred, language right; navigation centred below; dropdowns as a calm panel. Phones: full-width menu panel under the header with collapsible groups |
| Fonts | headings Noto Serif Georgian Medium (500), text Noto Sans Georgian 400/600 |
| Hero | centred text on a full-bleed photo |
| Cards | photo cards, hairline borders; centred section titles with the flourish |

## 2 - Compact Modern

| | |
|---|---|
| Concept | the most efficient design: everything in one header row, information-dense rows instead of tiles, modern sans text with serif headings |
| Header / menu | one row: logo, navigation (centred), phone with "24/7" under it, language. Sticky; after scrolling it shrinks from 72 to 56 px (logo 40 -> 32 px) and gets a shadow; the ornament band under it stays. Dropdowns: rounded cards with a gold top edge. Below 1280 px the navigation moves into the menu (phone, 24/7 and language stay in the header) |
| Mobile menu | **bottom sheet**: slides up from the bottom over a dimmed page (rounded top, gold edge, grab handle), header stays visible; also used on tablets (803-1279 px) |
| Fonts + size | headings Noto Serif Georgian SemiBold (600, tight line height 1.22); text and UI FiraGO 400/600 (OFL, Georgian/Latin/Cyrillic); body 16 px / 1.7; smaller heading scale (H1 up to 34 px, hero up to 48 px) |
| Hero | split: text left on charcoal, photo right with a gold hairline; on phones the photo on top (16:9) |
| Sections / cards | section title and intro side by side; services as horizontal rows (thumbnail, title, arrow) in two columns; halls as rows (name, address, link); rounded cards (10 px), features with a gold top edge |
| Buttons / details | pill buttons; segmented pill tabs on coffin pages; breadcrumb in a quiet band with "/" separators; CTA as one row (text left, button right); footer: brand, description and contact in one row, then branches in three columns and links |
| Pros | shortest pages, most content above the fold; header always within reach |
| Cons | the most "modern" and least ceremonial; rows show smaller photos |

## 3 - Mega Menu

| | |
|---|---|
| Concept | makes the large service catalogue visible at once: big menus with photos, image-led sections |
| Header / menu | two rows: logo left, a phone box right (24/7 above the number, gold rule on its left), language; the navigation as a darker full-width band, left-aligned, gold bar on top of the active item. **Mega menus**: full-width panels with every item as a photo thumbnail + label in columns, children with smaller thumbnails, a motif row along the bottom |
| Mobile menu | **full-screen overlay**; opening a group shows its pages as a 2-column grid of photo tiles |
| Fonts + size | headings Noto Sans Georgian Condensed SemiBold (600, width 80; OFL), larger scale (H1 up to 43 px, hero up to 67 px); text Noto Sans Georgian 400/600 |
| Hero | left-aligned text over the full-bleed photo (horizontal gradient), eyebrow with a gold dash |
| Sections / cards | left-aligned titles with a short gold bar; services and cemetery tiles as **image tiles with overlaid titles**; halls with a gold left edge; square corners |
| Buttons / details | square tracked buttons; coffin tabs as equal boxes with a gold top bar; breadcrumb in a thin bar; CTA on the darkest charcoal with a gold top rule; footer in three equal columns with gold-underlined headings |
| Pros | fastest way to any service; photos sell the offer; strong, clear hierarchy |
| Cons | menu thumbnails cost a few small image downloads when a menu opens (the existing 400 px WebPs; dedicated 160 px thumbnails would be the follow-up); condensed headings are less soft |

## 4 - Editorial

| | |
|---|---|
| Concept | a calm magazine layout: big quiet type, numbers, thin rules, lots of order |
| Header / menu | a thin utility bar (24/7 · phone left, language right) with a row of motifs, then logo left and the navigation right-aligned in small FiraGO capitals (Georgian is shown in Mtavruli capitals, as design 1's eyebrows already are); dropdowns as plain panels with serif items. Below 1240 px the navigation moves into the menu, the utility bar stays |
| Mobile menu | **full-screen overlay** with large light serif entries numbered 01-05 |
| Fonts + size | headlines Noto Serif Georgian Light (300), large (H1 up to 51 px, hero up to 80 px, line height 1.16); text Noto Serif Georgian 400 (17 px / 1.8); labels, buttons, breadcrumb, navigation FiraGO capitals with wide tracking |
| Hero | stacked: eyebrow, huge headline left, subtitle + call button right behind a gold rule, then a wide photo band |
| Sections / cards | one background; sections separated by thin gold rules with a single motif; **numbered sections** (01, 02 ...); services as a numbered two-column index (no photos); coffins and description as **alternating image/text rows**; halls with roman numerals; features and cards without boxes, under gold hairlines |
| Buttons / details | square buttons in small capitals; coffin tabs as serif words with a gold underline; breadcrumb in small capitals with long dashes; CTA as a large statement with the button beside it; **four-column footer** under a large brand line |
| Pros | the most refined and quiet; typographic, timeless |
| Cons | serif body text is denser on phones; the services index has no photos on the home page; Mtavruli navigation is a stylistic choice some readers may find less familiar |

## 5 - Framed Classic

| | |
|---|---|
| Concept | the most traditional: frames, symmetry, the ornament as a carved border |
| Header / menu | a carved ornament band on top, then logo left, phone (24/7 above) right, language; the navigation centred in a framed row (double hairline) with small gold diamonds between items; dropdowns with a double frame |
| Mobile menu | **side drawer** from the right under the header (gold edge, motif row on top) over a dimmed page |
| Fonts + size | serif only: headings Noto Serif Georgian SemiBold (600, letter-spacing 0.02em, modest sizes: H1 up to 34 px), text Noto Serif Georgian 400 (17 px / 1.8), UI Noto Serif Georgian Medium (500) |
| Hero | the photo inset in a double gold frame; a framed plaque with gold corner lines carries the centred text |
| Sections / cards | centred titles with one motif above; **bordered cards with gold corner lines**, centred; photos in double frames; quiet rhythm with hairlines between sections |
| Buttons / details | square buttons with an inner hairline (double-line look); coffin tabs as centred boxes; centred breadcrumb with dots; CTA framed by two motif rows; centred, stacked footer (branches in three columns, links in one line) with motif rows above and below |
| Pros | dignified and traditional; the ornament is most present without being loud |
| Cons | centred layouts read slower; the most decorative of the five |

## Colours per variant

Design 1's palette (`_palette.scss`), used by all five:

| Role | Values |
|---|---|
| charcoal | `#141517` background, `#1b1c1f` surface, `#18191c` surface 2, `#26282c` surface 3, `#232528` hover, `#0e0f10` deepest (footer, hero) |
| lines | `#2c2e33` border, `#4a4c52` strong border, `#2a2b2f` header border |
| gold | `#c4a46c` accent, `#d8bd8a` hover/focus, `#e3c78f` price |
| cream | `#f1ebe0` headings, `#d8d3c9` text, `#a49e93` muted, `#ece6da` header text, `#f4eee3` hero text, `#efe3cc` highlight, `#efe8dc` / `#c9c3b8` / `#918b81` footer |
| branch markers (map) | `#8fa6c0`, `#c09090`, `#9bb59a` |

What each variant uses beyond the token set (all tints/shades of the palette):

| Design | Hex values / tints used in the variant file |
|---|---|
| 1 | `#f1ebe0`, `#efe3cc`; gold `#c4a46c` at 35-55 % (hairlines) |
| 2 | `#18191c`, `#232528`, `#2c2e33`, `#4a4c52`, `#efe3cc`; gold at 40-55 %; charcoal `#0e0f10` at 62 % (backdrop); black shadows |
| 3 | `#0e0f10`, `#18191c`, `#1b1c1f`, `#232528`, `#26282c`, `#2c2e33`, `#f4eee3`, `#efe3cc`; gold at 35-50 %; charcoal `#0e0f10` at 25-95 % (photo gradients) |
| 4 | `#0e0f10`, `#141517`, `#1b1c1f`, `#232528`, `#2c2e33`, `#efe3cc`; gold at 28-60 % (rules) |
| 5 | `#0e0f10`, `#18191c`, `#232528`, `#26282c`, `#4a4c52`, `#efe3cc`; gold at 14-75 % (frames, corner lines); charcoal `#0e0f10` at 30-78 % (plaque, backdrop, overlay) |

## Fonts

Static single-weight files, subset per script (Georgian incl. Mtavruli / Latin / Cyrillic), 5-20 kB each, faces inline in `src/index.html`; system fallbacks only. All SIL OFL.

| File set | Used by |
|---|---|
| Noto Serif Georgian 300 (new) | 4 |
| Noto Serif Georgian 400 | 4, 5 |
| Noto Serif Georgian 500 | 1, 5 |
| Noto Serif Georgian 600 | 2, 5 |
| Noto Sans Georgian 400 / 600 | 1, 3 |
| Noto Sans Georgian Condensed 600 (new, width 80) | 3 |
| FiraGO 400 / 600 (new instances, re-subset to the shared ranges) | 2 (400 text, 600 UI), 4 (600 labels only) |
| Courgette (logo text) | all |

Payload per design: see "Check results". Nothing else was left from the old designs (their fonts were already reduced to this shared set in round 2); the new variants reuse it and add the three new sets above.

## Implementation notes

| File | Role |
|---|---|
| `src/index.html` | font faces + aliases, preloads of design 1's two main faces |
| `src/styles/_tokens.scss` | all CSS custom properties (base) incl. the spacing scale, declared on `:root, body` |
| `src/styles/designs/_palette.scss` | design 1's palette as a mixin (+ `gold()` / `charcoal()` tint helpers) |
| `src/styles/designs/_dN-*.scss` | one file per design: `design-tokens(N)` + `design(N)`, scoped to `html[data-design="N"]` (`_design.scss` explains the selectors) |
| `src/app/header/*` | shared header; hooks `.rs-thumb`, `.rs-menu-backdrop`, `.is-scrolled` |
| `scripts/screenshot-designs.mjs` | gallery screenshots incl. header strips and open menus |

**After the final choice**
1. Delete the other `src/styles/designs/_dN-*.scss` files and their `@use` lines (optionally fold the chosen one into the components).
2. Delete the design switcher (`design-switcher/`, its block in `app.component.*`).
3. Keep only the chosen design's font faces/files; preload its two main Georgian faces (1: `rs-serif-500-geo` + `rs-sans-400-geo`; 2: `rs-serif-600-geo` + `rs-firago-400-geo`; 3: `rs-sanscond-600-geo` + `rs-sans-400-geo`; 4: `rs-serif-300-geo` + `rs-serif-400-geo`; 5: `rs-serif-600-geo` + `rs-serif-400-geo`).
4. If design 3: generate 160 px menu thumbnails. If not: remove `.rs-thumb` from the header.
5. Remove `playwright`, the screenshot script and `design-proposals/` if no longer wanted.

## Check results (round 3, 2026-12-02)

For each design N: `data-design="N"` written into `src/index.html`, `npm run build` (prebuild + prerender), all checks, font measurement, first-paint check; `index.html` restored to design 1 afterwards.

| Design | build | verify:seo | check:urls | check:dist | generate-routes --check | HTML vs design 1 | fonts ka / en / ru |
|---|---|---|---|---|---|---|---|
| 1 Serene Dark | ok, 78 routes | pass | pass | pass | pass | - | 103 / 53 / 72 kB |
| 2 Compact Modern | ok | pass | pass | pass | pass | identical, 78 of 78 | 93 / 64 / 90 kB |
| 3 Mega Menu | ok | pass | pass | pass | pass | identical, 78 of 78 | 98 / 52 / 69 kB |
| 4 Editorial | ok | pass | pass | pass | pass | identical, 78 of 78 | 102 / 60 / 83 kB |
| 5 Framed Classic | ok | pass | pass | pass | pass | identical, 78 of 78 | 113 / 56 / 76 kB |

- "Identical" = same bytes after removing the `data-design` attribute, the inlined critical CSS and Angular's hydration bookkeeping (`ng-state` / `ngh`), which also differ between two builds of the same design. The only build message is the known "ukrainian has no models yet" warning.
- Fonts = all woff2 files downloaded on five pages (home, services, primary service, Georgian coffins, mourning halls) of a build of that design, incl. Courgette (24 kB), without preload hints. Budget ~120 kB: met. (Design 4 first measured 181 kB - its text family pulled in four serif weights and two FiraGO weights; it now uses exactly three files via the aliases `RS Serif Light`, `RS Serif Text`, `RS UI Semibold`. Bold words in its serif text are therefore shown in the heading colour, not heavier.)
- First paint (full stylesheet blocked, no JS) = fully styled page in every design: header, hero, H1, tabs, first coffin card at the same position, same colours and heading font - no layout shift when the stylesheet arrives (1440 and 390, home, a service page, a coffin page).
- Layout (Playwright, all five designs, ka/en/ru): header at 803 / 1024 / 1239 / 1240 / 1279 / 1280 / 1359 / 1360 / 1440 / 1920 px - logo, phone block, language and navigation never overlap, navigation on one line; 11 pages at 360 / 390 / 768 / 1024 / 1440 px - no horizontal overflow.
- Contrast (22 text/background token pairs): minimum 5.7 : 1 in all five (same palette; AA = 4.5). Text on photos sits on charcoal overlays of 72-95 %.
