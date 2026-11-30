# RESTRUCTURE-REPORT - ritualservice.ge (2026-11-30)

Branch `seo-fixes`, not pushed. One commit per phase (§11):

| Commit | Phase |
|---|---|
| `3152739` | 1 - audit of the local code (draft of this report) |
| `e34a239` | 2 - foundation: config, locations, site structure, content model, generic page + hub, placeholder, gallery |
| `29f71ae` | 3 - ritual service pages + coffin catalog |
| `9d4329c` | 4 - cemetery services |
| `a814bd0` | 5 - header, footer, breadcrumbs, home |
| `c9f4011` | 6 - routing, redirects, generated sitemap/route lists, schema, cleanup |
| `bb51c2a` | 7 - en/ru |
| (this commit) | 8 - checks, `scripts/check-dist.mjs`, README, this report |

Result: 19 pages x 3 languages = 57 indexable URLs + 3 localized 404 pages (before: 20 x 3). `npm run build`, `verify:seo`, `check:urls`, `check:dist` and `generate-routes --check` all pass.

---

## 1. Audit: local code vs. RESTRUCTURE.md §1 (local code was followed)

| §1 (GitHub state) | Local reality | Consequence |
|---|---|---|
| `.htaccess` has SPA fallback `RewriteRule . /index.html` | No SPA fallback: every page is a prerendered `/<path>/index.html`, unknown URLs get a real 404 (`ErrorDocument`, localized). Legacy 301 block from Search Console exists. | New 301s placed after HTTPS + deny rules, before `ErrorDocument`, in a generated block. |
| `public/Sitemap.xml` hand-written | `public/sitemap.xml`, generated at build from `prerender-routes.txt`, no `lastmod` | Replaced by `scripts/generate-routes.mjs` (source: `site-structure.ts`), now with a real per-page `lastmod`. |
| Phone hardcoded ~26x, years "20"/"2004" | Already centralised in `shared/site.ts` (phone, `FOUNDING_YEAR = 2004`, years computed) | Moved to `data/site-config.ts`; founding year changed to **2011** -> **15** years everywhere (ka "15-წლიანი", en "15 Years", ru "15 лет"). |
| FuneralHome schema with `OfferCatalog` and coordinates | FuneralHome with 3 branches, **no geo** (deliberate, verify-seo forbids unverified coordinates), no OfferCatalog | OfferCatalog re-added from the new navigation (live URLs only, no prices); `foundingDate: "2011"`, `sameAs` from config. **Geo kept out** (local decision wins; coordinates are only used for the map and "directions" links). |
| ka routes carry title/description | Only home + locations read route data; all other titles came from translations ("X - რიტუალ სერვისი") | New pages use the §7.1 titles (`... | რიტუალ სერვისი`); home/locations route data kept verbatim. |
| Jikia branch partly `saburtalo_*` | `saburtalo_address`, `locations.saburtalo_title` ("საბურთალო" in the breadcrumb for `#jiqia`), `jiqia` and `jikia` ids | One id `jikia` (`data/locations.ts`), label "ჯიქია" everywhere; the "საბურთალო" breadcrumb label is gone. |
| `build-deploy.sh` | Does not exist locally (package.json still references `build:deploy` / `build:deploy:win`) | Nothing deletes stale prerender folders on the server - see deploy steps. |

### Local SEO work found and preserved
Trailing-slash URLs + serializer; self canonical; hreflang ka/en/ru/x-default; `<html lang>` at prerender; noindex + real 404; LCP `<picture>`/preload/self-hosted fonts; one H1 per page; no hidden keyword text; no em dash in Georgian UI; Service + BreadcrumbList on `/services/*`; BreadcrumbList on products; no ratings/reviews; Search Console 301s and `/ka/` handling; GA4 page_view + phone click tracking; `verify-seo`, `check-urls`, `seo-baseline.json`; home/about/locations/404 titles and descriptions (unchanged, checked against the baseline). The visible "why us + branches" block of the old service pages is kept on every content page. Old chains in the legacy 301 block were shortened (e.g. `services/katafalka` now goes straight to `/services/transportation/` instead of via `/services/hearse/`).

---

## 2. What changed

**Information architecture** (`src/app/data/site-structure.ts` = single source for header, footer, breadcrumbs, hubs, related blocks, home, routes, sitemap, prerender list, redirects):
- Services: primary ritual service (new) / transportation / memorial reception hall ("საქელეხო სივრცე", was "დარბაზი") / mourning halls (plural) / lifting machine ("ჩასასვენებელი").
- Products: coffins (one page, `#georgian` + `#ukrainian`) / cemetery accessories. *(Changed in §8: coffins is a top-level link, accessories moved to the cemetery menu, `/products` redirects.)*
- Cemetery services (new hub `/cemetery-services`): grave cladding, grave digging, gravestones + installation, inscriptions, sculptures (new), QR codes (new), cemetery accessories (same page as under Products).

**Code**
- `data/site-config.ts` (phone, social, founding year, brand, domain; `null` = hidden), `data/locations.ts`, `data/halls.ts`, `data/coffins.ts`.
- `content/pages/*.ts` + `content/hubs/*.ts` - all texts ka/en/ru incl. SEO meta; placeholders `{PHONE} {YEARS} {YEARS_RU} {FOUNDING_YEAR} {BRAND} {FROM_PRICE}` resolved by `fill()` (works at prerender). Price phrases are in `[[ ]]` and vanish when no price exists.
- `ContentPageComponent` (all 16 content pages), `SectionHubComponent` (3 hubs), `CoffinCatalogComponent`, `HallLocationsComponent`, `MediaGalleryComponent` (image + video lightbox), `MediaPlaceholderComponent`.
- **Old `ServiceDetail`, `ProductDetail`, `Services`, `Products` components were replaced and deleted** (no SEO risk: their visible content was migrated, titles of unchanged pages verified identical against the baseline).
- Routes generated from the structure (`app.routes.ts`), Angular `redirectTo` for the 5 merged pages.
- Header/footer/breadcrumbs/home/locations/404 read the structure + config. Hamburger menu below 860px (five top-level labels do not fit at 769-860px; labels were not shortened; 1024-1440px fits on one line).
- `LanguageService`: `translateIn(lang, key)` with placeholder support, new UI strings, the merged pages' translations and ~390 unreferenced keys removed (2,000 -> ~780 lines).
- Design tokens as CSS custom properties (`:root` in `styles.scss`, `--rs-*`); new components use only tokens and `rs-` BEM-style classes.
- Scripts: `generate-routes.mjs` (prebuild; replaces `generate-sitemap.mjs`), `check-dist.mjs` (new), `verify-seo.mjs` (founding year from config, Product only as priced ItemList on coffins, description <= 160, `--update-baseline`).

**SEO**
- Titles/descriptions exactly as §7.1 (ka) + en/ru translations; keywords merge the old pages' terms incl. Latin transliterations (`balzamireba`, `sudara`, `katafalka`, `marshutka`, `samarxis gachra`, `qvaze xatva`, `litonis asoebi`, `chasasvenebli lifti` ...).
- Coffins: `ItemList` of 17 `Product` + `Offer` (GEL, InStock; no image until photos exist; no Offer without a price); the patriarch sentence is only in the body text.
- Mourning halls: `VideoObject` is emitted automatically once a video with poster + uploadDate is added.
- en/ru `/about/` and `/locations/` got their own descriptions (and locations its own titles) instead of the Georgian fallback.
- `seo-baseline.json` updated deliberately: 33 changed pages, 12 new, 15 removed (redirected), + en/ru about/locations meta.

---

## 3. URL map (old -> new)

Every rule applies in ka (`/`), `/en/` and `/ru/`, with or without trailing slash, one hop, query string kept.

| Old URL | Status | New URL |
|---|---|---|
| `/` | 200 | unchanged |
| `/about/`, `/locations/` | 200 | unchanged |
| `/services/` | 200 | new hub content |
| `/services/transportation/` | 200 | new content (incl. former hearse page) |
| `/services/hall/` | 200 | "საქელეხო სივრცე" (incl. former microbus page) |
| `/services/mourning-hall/` | 200 | "საპანაშვიდე დარბაზები" |
| `/services/lifting-machine/` | 200 | content unchanged, spelling fixed |
| `/services/cemetery-decoration/`, `/services/grave-preparation/`, `/services/grave-stones/`, `/services/metal-letters/` | 200 | new content, breadcrumb under Cemetery services |
| `/products/` | **301** | `/products/coffins/` (since the §8 follow-up; was a 2-card hub) |
| `/products/coffins/` | 200 | new content + catalog |
| `/products/cemetery-accessories/` | 200 | new content |
| `/services/embalming-dressing/` | **301** | `/services/primary-ritual-service/` |
| `/products/shrouds/` | **301** | `/services/primary-ritual-service/` |
| `/products/refrigeration/` | **301** | `/services/primary-ritual-service/` |
| `/services/hearse/` | **301** | `/services/transportation/` |
| `/services/microbus/` | **301** | `/services/hall/` |
| - | new 200 | `/services/primary-ritual-service/`, `/cemetery-services/`, `/services/sculptures/`, `/services/qr-codes/` |
| legacy (`services/katafalka`, `products/hearse`) | 301 | now directly `/services/transportation/` |
| legacy (`services/dressing`, `services/embalming`) | 301 | now directly `/services/primary-ritual-service/` |

Verified with the Apache emulation in `check-urls.mjs`: all 60 URLs of the previous sitemap end on a page (45 x 200, 15 x one 301); all 178 Search Console URLs from `gsc-pages.csv` resolve.

---

## 4. Defaults used (§12) and decisions

| # | Default / decision | Where |
|---|---|---|
| RS-Q7 | All existing hall photos assigned to **Gldani**; Digomi and Jikia show the photo placeholder | `data/halls.ts` (`// TODO(RS-Q7)`) |
| RS-Q10 | **No** memento.ge link on the QR page | `content/pages/qr-codes.ts` (`// TODO(RS-Q10)`) |
| - | Ukrainian coffins: empty group -> conspicuous dashed "models and prices coming soon" block + call button; build prints a warning; red "⚠ TODO: ფასები" label only in dev builds | `data/coffins.ts` (`// TODO: უკრაინული მოდელები და ფასები - კლიენტისგან`) |
| - | Missing photos -> `<app-media-placeholder>` (sculptures, QR codes, coffin models, Digomi/Jikia halls) | |
| - | Primary-service hero: `balzamireba.webp` until `/images/primary-service/hero.webp`; mourning-halls hero: `sapanashvide-darbazi.webp` until `/images/halls/gldani/exterior.webp` | content file / `HALLS_HERO` |
| conflict | Accessories breadcrumb: §2 says Home > Products, §4 C7 says Home > Cemetery services. First chose Products; **superseded by §8 below: Home > Cemetery > Cemetery accessories.** | |
| conflict | §7.2 asks for `lastmod` = today; local code had none on purpose ("a fake single date is worse"). Solved with a real per-page `lastmod` field (2026-11-30 for changed pages, 2026-11-17 for about). | |
| - | Geo coordinates not added to JSON-LD (local decision, see §1). | |
| - | `{PHONE}`/`{YEARS}` in LanguageService strings: the existing strings already interpolate from the config at build time; `translate()` additionally resolves the new placeholders. | |
| - | Removed the old `/services/` keyword section ("ბალზამირება (balzamireba) ...") with the hub rewrite; it pre-dates the local SEO work and listed products that no longer exist as products. | |
| - | Hamburger below 860px (see §2); **superseded by §8 below: below 803px.** | |

---

## 5. Not done / open

- **Ukrainian coffin models and prices** - waiting for the client.
- **Photos**: coffin models, primary-service infographic, Gldani facade, Digomi/Jikia halls, sculptures, QR codes, hall videos. Adding them is data-only (README "Editing the site").
- Russian/English texts are my translations; a native check of the ru texts by the client is recommended.
- `build:deploy` / `build:deploy:win` in package.json point to scripts that do not exist (left untouched).
- Images with text: none found that contain the years (checked `experience.webp`, hero images).

---

## 6. §13 acceptance checks

| Check | Result |
|---|---|
| `ng build` (prerender) without errors / new warnings | OK - 60 routes, no Angular/Sass warnings. Only the intended prebuild warning "group ukrainian has no models yet". |
| All new URLs x 3 languages in `dist` with correct H1, title, description, canonical, hreflang (`scripts/check-dist.mjs`) | OK - 57 pages |
| `/products/coffins/index.html` has all 17 models and prices (catalog collapsed) | OK - ka/en/ru, CSS-only collapse, `aria-expanded`/`aria-controls` |
| Every old sitemap URL is 200 or a single 301 | OK - see §3 |
| No internal link to a redirected / non-existent URL (dist crawl) | OK - 3,594 internal links checked |
| sitemap, `prerender-routes.txt`, `routes.txt` identical, no redirected URL | OK (`check-dist`, `generate-routes --check`) |
| No em/en dash in Georgian content | OK (content files and rendered Georgian text) |
| No hardcoded phone / Facebook / coordinates / domain in components | OK - `grep -rn "557\|facebook.com\|41\.7\|44\.7\|ritualservice.ge" src/` -> only `data/site-config.ts`, `data/locations.ts` |
| No "20 წ / 20 years / 20 лет / 2004" in src; 15 / 2011 everywhere | OK (the only grep hits are false positives: "ემოციურად" contains "ოცი") |
| Renames "საქელეხო სივრცე", "საპანაშვიდე დარბაზები", "ჩასასვენებელი" in menu, breadcrumb, footer, title, home | OK |
| Mobile 375px + desktop: new pages, catalog, gallery not broken; no broken image | OK - checked in a browser at 375/772/800/1024/1280px (no horizontal overflow, no broken images, no console errors, `#ukrainian` deep link lands below header + sticky switcher) |
| Local SEO changes preserved | OK - see §1 |

---

## 7. Deploy steps

1. `npm ci && npm run build` (prebuild regenerates sitemap, route lists and the .htaccess redirect block).
2. `npm run verify:seo && npm run check:urls && npm run check:dist` - all must pass.
3. Upload `dist/ritual-service-ng/browser/` (including `.htaccess`).
4. **Delete these stale prerender folders on the server** (the 301 rules fire before the file check anyway, but stale files must not linger):
   `services/embalming-dressing/`, `services/hearse/`, `services/microbus/`, `products/shrouds/`, `products/refrigeration/` and the same five under `en/` and `ru/`.
   **`/products`, `/en/products`, `/ru/products`: delete only `index.html` inside them, NOT the folders** - they still hold the live `coffins/` and `cemetery-accessories/` pages.
   Easiest: upload to a fresh directory and switch, or delete the whole web root's page folders before uploading.
5. Spot-check: `curl -I https://ritualservice.ge/services/hearse/` -> `301` to `/services/transportation/`; same for `/en/...` and without trailing slash; `/products/coffins/#ukrainian` opens the Ukrainian section.
6. Search Console: submit `https://ritualservice.ge/sitemap.xml`; request indexing for `/services/primary-ritual-service/`, `/cemetery-services/`, `/products/coffins/`; watch the 6 redirected URLs (incl. `/products/`) drop out over the next weeks. Also `curl -I https://ritualservice.ge/products` -> `301` to `/products/coffins/` (same for `/products/`, `/en/products`, `/ru/products/`).
7. Rebuild every January (years are computed at build time) - as already noted in `DEPLOY_NOTES.md`.

---

## 8. Follow-up: navigation and duplicate fixes (2026-11-30)

Requested after the restructure; overrides §2 of RESTRUCTURE.md (a note was added there).

**Navigation**
- Header order: `სერვისები ▾ | სასახლეები | სასაფლაო ▾ | ჩვენს შესახებ | ფილიალები | language` (en: Services / Coffins / Cemetery / About Us / Locations; ru: Услуги / Гробы / Кладбище / О нас / Филиалы). The footer quick links come from the same `TOP_NAV`, no duplicates.
- The "hub →" link at the bottom of each dropdown is gone (desktop and mobile). The top-level label is the hub link.
  - Desktop: the dropdown opens on hover and on keyboard focus (`focusin`), closes when focus leaves it or on Escape; `aria-expanded` / `aria-controls` on the label. The ARIA `menu`/`menuitem` roles were removed (it is a disclosure navigation, not an application menu).
  - Mobile: label = link to the hub, plus a separate chevron button (`aria-expanded`, `aria-controls`, `aria-label` "ქვემენიუ: …" / "Submenu: …" / "Подменю: …"). A closed submenu is `visibility: hidden`, so its links are not tabbable.
- "სასაფლაოს მომსახურება" -> **"სასაფლაო"** (Cemetery / Кладбище) in header, mobile menu, footer and breadcrumbs (`navLabel`). The full name stays in a new `fullLabel` field and is used for the home page section title and the JSON-LD catalog name. The hub's H1, title and description are unchanged.
- "პროდუქცია" is no longer a dropdown: the top-level link "სასახლეები" goes to `/products/coffins/`. Breadcrumb: Home › სასახლეები.
- "სასაფლაოს აქსესუარები" is only in the cemetery menu (item 7). The URL stays `/products/cemetery-accessories/`. Breadcrumb (UI + BreadcrumbList): Home › სასაფლაო › სასაფლაოს აქსესუარები. Its "related" block now shows the other cemetery pages.
- The coffins page no longer has a "related" block (its only sibling was accessories); the `related.products` translation keys were removed.
- **Hamburger breakpoint: 803px** (was 860px). Measured on the built site: the full desktop nav in Georgian, the longest language, needs 803px including a 15px scrollbar (en 648px, ru 620px). Desktop nav from 803px, hamburger at 802px and below. Verified at 802/803/1024/1440px in ka/en/ru: one line, language selector inside the container, no horizontal overflow.

**`/products` removed**
- `products` hub removed from `site-structure.ts`; `content/hubs/products.ts` deleted (the section-hub component is still used by `/services` and `/cemetery-services`).
- 301 `/products` -> `/products/coffins/` in ka/en/ru, with and without the trailing slash, in one step: added to `REDIRECTS` (generated .htaccess rule `^((?:en|ru)/)?products/?$`) and Angular `redirectTo`.
- The legacy rule for the old hreflang-bug URLs (`/kaoducts`, `/enoducts`, `/ruoducts`) used to go to `/products`; it now goes straight to `/products/coffins/`, so there is no chain.
- Sitemap, `prerender-routes.txt` and `routes.txt`: 54 URLs (18 pages x 3) instead of 57. No internal link points to `/products/` any more (check-dist crawl: 3,027 links, all to live pages).

**JSON-LD**
- BreadcrumbList follows the new breadcrumbs (coffins: 2 items; accessories: Home › Cemetery › Accessories; cemetery hub: Home › სასაფლაო).
- FuneralHome `hasOfferCatalog` (home, locations): was Services / Products (coffins, accessories) / Cemetery services. Now it follows the header: Services catalog (5), the coffins page as a plain `Offer`, Cemetery services catalog (7, accessories as a plain `Offer`, as before).

**verify:seo baseline (`scripts/seo-baseline.json`)**
- Only change: the entries for `/products`, `/en/products` and `/ru/products` were removed (page no longer exists). No other title or description changed: the renamed label is not part of any title or description.

**Checks (after this change)**
- `ng build`: 57 prerendered routes (54 pages + 3 404s), no warnings.
- `verify:seo`, `check:dist` (54 pages, 3,027 internal links), `generate-routes --check`: pass; the only prebuild message is the intended "ukrainian has no models" warning.
- `check:urls`: 204 URLs including 178 Search Console URLs, all end on a prerendered page.
- All 72 URLs of the previous sitemaps (the original one and the restructure one) end on a live page: 54 directly, 18 with one 301 (the 5 merged pages + `/products` in 3 languages).
