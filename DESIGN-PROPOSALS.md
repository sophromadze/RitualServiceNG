# Design proposals - ritualservice.ge (2026-12-02)

Five visual directions for the same site: same content, texts, translations, URLs, SEO meta and structured data. Research behind them: `DESIGN-RESEARCH.md`. Side-by-side gallery for the client: `design-proposals/index.html`.

## How to view

| What | How |
|---|---|
| Live, in the real app | `npm start`, then open `http://localhost:4200/?design=1` ... `?design=5`. The choice is remembered (localStorage); the small switcher at the bottom left changes it. Dev builds only. |
| Gallery (static, to send) | `npm run build` then `npm run screenshots:designs`, then open `design-proposals/index.html` (works from disk). Zip the `design-proposals/` folder to send it. |
| Production build | Always renders the design written in `src/index.html` (`<html data-design="1">`). No switcher, no query parameter (`isDevMode()` is false). |

Screenshot options: `--designs=2,4`, `--pages=home,coffins-georgian`, `--widths=390`, `--no-full`. First run on a new machine: `npx playwright install chromium`.

## What every variant shares (functional requirements)

- **Logo unchanged** (`logo2.webp` + "Ritual Service" in Courgette; footer `logo.webp`).
- **The ornament** (`orn1.webp` carved band, `orn2.webp` flourish) is kept in every variant. Both files have an alpha channel and are used as CSS masks (`styles/_ornament.scss`), so each design paints them in its own colour and size: texture, band, divider, frame, watermark.
- **Phone always reachable:** desktop header shows the phone and "24/7 მომსახურება" at every width; phones get a sticky call bar (number + 24/7) and a call button at the bottom of the mobile menu. The green floating button is gone.
- **Coffin pages show coffins first:** compact header (H1, "სასახლე („კუბო") 600 ლარიდან", tabs), then the catalog grid (open, no toggle), the descriptive text below. The grid is above the fold at 1440 x 900 in all five designs and starts on the first screen at 390 x 844. The overview shows the two type cards right under the header. Same blocks, only their order changes; every text is still in the HTML (check:dist).
- **Compact headers on every inner page** (text + a modest photo; on phones a short photo band). A big hero only on the home page.
- **Typography:** body 17-18 px, line-height 1.75-1.8, text columns limited to ~70 characters (`--rs-measure`), headings balanced. All key text/background pairs >= 5.2:1 (WCAG AA) in every design (measured from the resolved tokens).
- **Fonts with Georgian + Latin + Cyrillic**, self-hosted woff2, subset by script with `unicode-range`, `font-display: swap`. A face is downloaded only when the active design uses it.
- **Motion:** only slow fades (hero 1.2 s, dropdowns 0.25 s); nothing with `prefers-reduced-motion`. No bounce, no parallax, no carousel.
- **Breadcrumb:** a quiet line of small text (no red bar), hidden on home.
- **Placeholders** (missing photos: Ukrainian coffins, coffin models, sculptures, QR codes, Digomi/Jikia halls): a framed panel with the ornament flourish and "ფოტო მალე დაემატება", in each design's colours.
- **No emoji / clip-art:** the ✔️ ticks became thin CSS markers; the three clip-art icons of the home page (experience / trust / care) are kept in the markup but not shown.
- **Performance:** no new runtime libraries (Playwright is a devDependency for screenshots only). The global stylesheet with all five designs is 59 kB raw / 10 kB gzip; after the choice the four unused designs go and it shrinks further. Images keep width/height and lazy loading; the coffin pages no longer download a header photo at all. Fonts per design on a Georgian page (woff2 file sizes, Georgian + the Latin subset used for digits/punctuation; the Courgette logo face, 24 kB, comes on top in all designs): 1 ~ 163 kB (serif + sans), 2 ~ 65 kB (only the sans the site uses today), 3 ~ 163 kB, 4 ~ 281 kB (condensed sans + serif + sans, the heaviest), 5 ~ 74 kB (FiraGO, 3 weights). `font-display: swap` everywhere; after the choice its main face should be preloaded to keep the swap invisible.

## 1 - Serene Dark / Classic

**Concept.** The current dark header, grown into a whole calm night palette: charcoal surfaces, warm muted gold and an elegant Georgian serif. Quiet, traditional, expensive-feeling - the "natural evolution" of what the client already has.

| | |
|---|---|
| Palette | background `#141517`, surface `#1b1c1f`, text `#d8d3c9`, muted `#a49e93`, heading `#f1ebe0`, gold accent `#c4a46c` (hover `#d8bd8a`), footer `#0e0f10` |
| Fonts | Noto Serif Georgian 500 (headings, Noto Serif for Cyrillic), Noto Sans Georgian (body, UI) |
| Ornament | carved texture across the header (5 %), gold flourish under the hero title and under every section title, a gold carved band at the top of the footer, faint texture in the CTA band |
| Layout | symmetrical two-row header (phone left, logo centred, language right; navigation centred below), centred hero, framed photos (gold hairline offset 8 px), centred section titles |
| Pros | closest to today's site (easy for the client to accept); dark photos of the showroom look rich; strong night-time "we are here" feeling |
| Cons | dark sites read heavier on long texts; less "fresh" than a light design; photos with daylight look a little out of place |
| Inspired by | the current site; Marie Curie / Forest Lawn always-visible phone; competitors' dark look, done with restraint |

## 2 - Light Minimal / Ivory

**Concept.** Warm off-white and stone, ink-dark text, a single muted bronze. Almost no boxes: hairlines, whitespace and light type do the work. The quietest of the five; Scandinavian in its restraint.

| | |
|---|---|
| Palette | background `#f8f5ef`, surface `#fffdf9`, stone `#f1ece3`, text `#2f2c27`, muted `#675f55`, bronze accent `#7a5c37` (hover `#5f472a`), ornament `#a48b64`, footer `#efe9df` |
| Fonts | Noto Sans Georgian 300/400 (light, large headings) and 400 (body); Noto Sans for Cyrillic |
| Ornament | small bronze flourishes above section titles, under page titles and at the top of the footer - thin dividers only |
| Layout | one-row header from 1240 px (logo / navigation / phone with "24/7" under it / language); split home hero (text on ivory left, photo right; photo on top on phones); cards without frames, separated by hairlines; generous spacing (112 px sections) |
| Pros | very calm and modern; text is the easiest to read; photos of any quality sit well on ivory; ages well |
| Cons | least "Georgian" in character (ornament is subtle); could feel too reserved for clients who expect a traditional look |
| Inspired by | Skogskyrkogården, Fonus (restraint, one link per block), Poppy's ("you shouldn't feel rushed") |

## 3 - Georgian Heritage

**Concept.** The ornament becomes the frame of the site: a carved gold band under a wine-coloured header, framed plaques and cards, Mtavruli capitals for titles. Cultural, Orthodox-traditional and dignified - the ornament frames content, it never sits on text.

| | |
|---|---|
| Palette | wine `#4a1520` (header), deep wine `#3c1019` (navigation band), accent `#6e2233`, heading `#4e1824`, stone `#f4eee4` / `#ece4d6`, ochre-gold ornament `#a8844a` / `#d4b27a`, text `#2e2622`, footer `#3a1219` |
| Fonts | Noto Serif Georgian for titles in **Mtavruli** (`text-transform: uppercase` maps Georgian to Mtavruli; 0.04 em tracking) and for the body text; Noto Sans Georgian for buttons/labels; h3 and smaller stay in normal case |
| Ornament | carved band (orn1) under the header and above the footer; texture in the header, inner-page headers and CTA band; large flourish under section titles; small flourish on hall cards and highlight lines; diamond list markers |
| Layout | two-row header (wine + darker full-width navigation band in spaced capitals); home hero as a framed plaque over the photo; double-framed cards (border + inset hairline); framed inner-page photo |
| Pros | most distinctive; immediately Georgian; strongest identity from the ornament; fits traditional families and the Orthodox context |
| Cons | richest visual language, so it needs care to stay "not kitsch" when new elements are added; Latin/Cyrillic titles in capitals are less elegant than Mtavruli |
| Inspired by | local register (hadesi.ge uses BPG Mtavruli faces; Orthodox rite pages on ritualebi.ge), done with modern spacing; St Christopher's calm section rhythm |

## 4 - Editorial / Photographic

**Concept.** A magazine: large near-monochrome photography, big condensed headlines, a serif reading text, black rules and numbered sections. One accent only (deep slate green). Confident and contemporary while staying sober.

| | |
|---|---|
| Palette | paper `#f7f6f3`, white `#ffffff`, ink `#111110`, grey text `#595853`, rule `#111110`, accent slate green `#2e5450` (hover `#1f3d3a`), stone `#edebe6`; photos at 15 % colour (`grayscale(0.85)`) |
| Fonts | Noto Sans Georgian with the width axis at 72 %, 700 (headlines); Noto Serif Georgian 18 px (reading text); Noto Sans Georgian (UI, tracked capitals in the navigation) |
| Ornament | a large faint carved watermark (orn1) behind the inner-page headers and in the CTA band; thin black flourish beside the section titles |
| Layout | one-row header from 1360 px with a black rule and "24/7" badge next to the phone; full-height photographic home hero with the title bottom-left; numbered sections (01, 02 ...) under black rules with the intro text beside the title; tall photo cards with the title on the image; coffin photo bleeding to the page edge |
| Pros | modern and premium; strong hierarchy; photography carries emotion; differs most from all local competitors |
| Cons | depends on good photography (the current photos are uneven; greyscale hides it partly); black-and-white may feel cold to some families; condensed bold titles are assertive; heaviest fonts (~281 kB, three families - using the condensed sans for UI too would save ~70 kB) |
| Inspired by | Mount Auburn Cemetery (landscape photo bands, big titles), Wild at Heart (editorial photo pairs) |

## 5 - Soft Contemporary

**Concept.** Warm grey and muted sage, rounded cards and pill buttons, a friendly modern sans. Designed from the phone up: the call button floats as a pill, the reasons on the home page read as numbered steps - "this is what happens now, we take care of it".

| | |
|---|---|
| Palette | background `#f3f2ee`, white cards `#ffffff`, sage tint `#e9ece5`, sage accent `#4a6652` (hover `#3a5241`), soft sage ornament `#8ea392`, text `#2b2f2c`, muted `#59605a`, footer `#27302b` |
| Fonts | FiraGO 400 / 500 / 600 (Georgian, Latin, Cyrillic in one family) |
| Ornament | small sage flourish above section titles, under page titles, at the top of the footer and inside placeholders |
| Layout | white header, phone as a sage pill (one row from 1360 px with "24/7" inside the pill); inset rounded home hero; inner-page headers as rounded panels; tabs as pills; soft-shadow cards with inset rounded photos; numbered step cards; floating call pill on phones |
| Pros | most approachable and easiest on phones; clear, guided feeling; modern without being trendy |
| Cons | least traditional; rounded/pill language is common on the web, so less distinctive; must stay muted to not feel "app-like" |
| Inspired by | Farewill and Parting (three-step clarity), Forest Lawn ("a death has occurred" path), Marie Curie (phone in the mobile header bar) |

## Implementation notes

**Files**

| File | Role |
|---|---|
| `src/styles/_tokens.scss` | all CSS custom properties (neutral base) + the legacy `--rs-color-*` names mapped onto them |
| `src/styles/_fonts.scss` | font faces of the proposals (the default Noto Sans Georgian / Courgette faces stay inline in `index.html`) |
| `src/styles/_base.scss`, `_ornament.scss` | element styles, buttons, ornament mixins and the `.rs-orn` element |
| `src/styles/designs/_dN-*.scss` | one file per proposal: tokens + layout overrides, all inside `html[data-design="N"]:not(#rs)` (`_design.scss` explains the ID weight) |
| component `.scss` files | the shared base layout, tokens only |
| `src/app/shared/components/design-switcher/` | dev-only switcher (`isDevMode()`), rendered from `app.component.html` |
| `scripts/screenshot-designs.mjs` | screenshots for the gallery (`npm run screenshots:designs`) |

Shared template changes (all designs): header grid with the phone/24-7 block and mobile-menu call button; sticky call bar; compact page headers with an ornament slot; coffin pages products-first; catalog `collapsible` input (type pages: open, no button) and its title as `h2`; home: `<main>` inside `<main>` became `<section>`, ornament images became recolourable `.rs-orn` elements, emoji ticks became empty CSS markers; map pins read the same branch colour tokens as the branch list.

**Removing the four unchosen designs (follow-up step)**
1. Delete the four other `src/styles/designs/_dN-*.scss` files and their `@use` lines in `src/styles.scss` (optionally merge the chosen file into `_tokens.scss` / the components and drop `_design.scss`).
2. Delete `src/app/shared/components/design-switcher/` and the `@if (devMode)` block + import in `app.component.*`.
3. Set `data-design` in `src/index.html` to the chosen number (or remove it after merging).
4. Delete the font files the chosen design does not use (and their faces in `_fonts.scss`), and preload its main Georgian face in `index.html` instead of / in addition to Noto Sans Georgian.
5. Remove `playwright`, the screenshot script and `design-proposals/` if no longer wanted.

**Checks.** The variant system cannot change the checked HTML: designs are CSS only, selected by one attribute on `<html>`; templates, texts and JSON-LD are identical for all five, and the production build always prerenders `data-design="1"`. To prove it, the full build + all checks were run with each of the five designs written into `index.html` (results below).

## Check results (2026-12-02)

For each design N: `data-design="N"` written into `src/index.html`, `npm run build` (prebuild + prerender), then all checks. `index.html` restored to design 1 afterwards.

| Design | build | verify:seo | check:urls | check:dist | generate-routes --check | prerendered HTML vs design 1 |
|---|---|---|---|---|---|---|
| 1 | ok, 78 routes | pass | pass (218 URLs) | pass (75 pages + 3 x 404, 5,466 links, 780 texts) | pass | - |
| 2 | ok | pass | pass | pass | pass | identical (78 of 78 pages) |
| 3 | ok | pass | pass | pass | pass | identical |
| 4 | ok | pass | pass | pass | pass | identical |
| 5 | ok | pass | pass | pass | pass | identical |

"Identical" = same bytes after removing the `data-design` attribute, the inlined critical CSS and Angular's hydration bookkeeping (`ng-state` / `ngh`), which also differ between two builds of the *same* design. The only build message is the known "ukrainian has no models yet" warning.

Also checked with a Playwright script (all five designs, ka/en/ru):
- header at 803 / 1024 / 1239 / 1240 / 1280 / 1359 / 1360 / 1440 / 1920 px: no overlap of logo, navigation, phone and language selector, navigation on one line, everything inside the header;
- 11 pages (polish pages + Ukrainian coffins, about, locations) at 360 / 390 / 768 / 1024 / 1440 px: no horizontal overflow, no element sticking out of the viewport;
- WCAG contrast of 22 text/background token pairs per design: minimum 5.2:1 (AA needs 4.5:1).

## Known limitations / notes

- The Georgian coffin page text says the models are "below, in the catalog" (`კატალოგში ... ქვემოთ`); the catalog is now above the text. The text was not changed (content freeze) - worth a one-word edit by the client later.
- Photo quality is uneven (several are small or busy); designs 2 and 4 depend on photography the most. New photos of the halls and coffins would lift every design.
- Hero photo on home is the same in all designs (`mainImage2.webp`); design 4 shows it in near-greyscale.
- Mtavruli headings (design 3) rely on `text-transform: uppercase`, which current Chrome, Edge, Firefox and Safari map to Georgian Mtavruli; very old browsers would show normal Mkhedruli (still correct text).
