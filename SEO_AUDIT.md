# SEO & Core Web Vitals Audit — ritualservice.ge (RitualServiceNG)

Audit date: 2026-11-16 · Commit audited: `b2e4290` ("SSR to SSG") · Scope: repository only (no files were modified; the only file added is this report).

**How evidence was gathered**
- Static review of every source file in `src/`, `public/`, `angular.json`, `package.json`, route lists.
- A full production build (`ng build --configuration production`) was run into a **temporary scratch directory** (the repo's `dist/` was not touched). All "raw HTML" findings below come from that prerendered output.
- The built site was served locally and traced in Chrome (mobile emulation, 4× CPU, Slow 4G). Local server had no compression, so absolute lab numbers are inflated; the *breakdown* is what matters.
- Live server headers (HTTP/2/3, brotli, real cache headers) were **not** checked against production — see §1.4 for the curl commands to verify.

Field data provided: mobile LCP 3.2 s (failing), FCP 2.5 s, CLS 0.04, TTFB 0.8 s; Lighthouse mobile 70 / desktop 91.

---

## Executive summary — the 10 things that matter most

| # | Finding | Where | Severity |
|---|---|---|---|
| 1 | **Every prerendered page is hidden with `app-root{display:none}` until the 1.19 MB JS bundle boots**, then the client shows a loading screen for another 500 ms. This is the dominant cause of the failing mobile LCP/FCP. Lab trace: LCP image loaded at ~3.7 s but painted at 18.6 s (render delay 14.9 s). | `src/index.html:270-280`, `src/app/app.component.ts:54-65`, `src/app/app.component.html:1-13`, `src/styles.scss:206-268` | P0 |
| 2 | **Every prerendered page (all 61) ships `<link rel="canonical" href="https://ritualservice.ge/">`** and hreflang pointing only to the home pages. Canonical/hreflang are only corrected client-side, after JS. | `src/index.html:57-61`, `src/app/services/seo.service.ts:52-55,106-147` | P0 |
| 3 | **Client-side hreflang is corrupted**: `router.url.substring(3)` chops 3 characters off Georgian URLs → `https://ritualservice.ge/karvices/grave-stones`, `/enrvices/…`, `/rurvices/…`, x-default `https://ritualservice.gervices/…`. On /ru/ and /en/ pages the `ka` alternate points to `/ka/services/…` which does not exist. | `src/app/services/seo.service.ts:130-146` | P0 |
| 4 | **Fabricated structured data**: every product page emits `aggregateRating 4.8 / 127 reviews`, a fake review by "Customer", and `price: 500 GEL` for all products. This is a manual-action (structured-data spam) risk. | `src/app/pages/product-detail/product-detail.component.ts:322-366` | P0 |
| 5 | **Wrong phone number shown to users**: footer (every page) and Locations page display `+(995) 555 755 61 16`; the real number everywhere else is `+995 557 55 61 16`. | `src/app/footer/footer.component.html:27`, `src/app/pages/locations/locations.component.html:11` | P0 |
| 6 | **Large-scale hidden-text keyword stuffing**: ~380–500 words of off-screen/`display:none` keyword text on every page (≈ as much as the visible unique content), hidden H1/H2/H3s, transliterated keyword spam, a misspelled hidden keyword (`damkrძალავი`). 3–4 `<h1>` per page. | header, footer, every page template (see §5) | P0 |
| 7 | **Soft 404s**: unknown URLs are rewritten by Apache to `/index.html` (HTTP 200, home content, canonical `/`); Angular `**` route redirects to home. The `/404` page body is literally `not-found works!`. | `public/.htaccess:12-15`, `src/app/app.routes.ts:324-325`, `src/app/pages/not-found/not-found.component.html:1` | P0 |
| 8 | **Raw translation keys rendered on all 33 service-detail pages** (`services.why_choose_us`, `services.contact_info`, `services.experience_20_years`, `services.service_24_7`, `services.professional_team`, `services.individual_approach`, `locations.jikia`) — including the top organic page. | `src/app/pages/service-detail/service-detail.component.html:384-396` | P0 |
| 9 | **Sitemap is incomplete and stale**: 26 of 60 indexable URLs missing (all en/ru service & product pages), lastmod `2025-08-04` everywhere, file tracked in git as `Sitemap.xml` while robots.txt points to `sitemap.xml`. | `public/Sitemap.xml`, `public/robots.txt:5` | P1 |
| 10 | **Top page `/services/grave-stones/` doesn't address its top query** ("საფლავის ქვაზე ხატვა ფასი"): no price/"ფასი" anywhere on the page (0 occurrences in the HTML), ~330 words of unique visible copy, wrong LCP image preloaded (home hero instead of the page's own image). | `src/app/pages/service-detail/*`, `src/index.html:20` | P1 |

---

## 1. Stack & rendering

### 1.1 Framework, versions, build

| Item | Value | Source |
|---|---|---|
| Framework | Angular **19.2.14** (CLI/devkit 19.2.15), standalone components, zone.js 0.15 | `package.json:19-33`, `ng version` |
| Builder | `@angular-devkit/build-angular:application` (esbuild) | `angular.json:18` |
| Rendering mode | **SSG (prerender at build time), no runtime SSR**: `"ssr": false`, `"prerender": { "discoverRoutes": false, "routesFile": "prerender-routes.txt" }` | `angular.json:39-44` |
| Prerendered routes | 61 = 20 routes × 3 languages + `/404` (exactly the list in `prerender-routes.txt:1-61`). Build log: "Prerendered 61 static routes." | `prerender-routes.txt` |
| Hydration | **Enabled**: `provideClientHydration()` (full hydration, no event replay / incremental hydration) | `src/app/app.config.ts:16` |
| Server entry | `src/main.server.ts` + `src/app/app.config.server.ts` (used only for prerendering) | `angular.json:39` |
| `src/server.ts` (Express) | **Dead code.** With `ssr:false` no server bundle is deployed; its 404 logic (`server.ts:9-93`) never runs in production. `express`, `@types/express` are unused at runtime. | `src/server.ts`, `package.json:29,39` |
| Deploy scripts | `build:deploy` → `build-deploy.sh` / `build-deploy.bat` **do not exist in the repo** | `package.json:8-9` |
| Duplicate route lists | `routes.txt` (unused, 73 lines) duplicates `prerender-routes.txt`; route list is also hardcoded a 3rd time in `server.ts:10-61` and a 4th time in `public/Sitemap.xml` — they will drift. | — |
| Routing | All routes **eager** (no `loadComponent`) — everything is in `main-*.js` | `src/app/app.routes.ts:1-10` |

### 1.2 What a crawler receives without JS

Checked in the prerendered output for the requested URLs:

| URL | File | Bytes (uncompressed) | `<html lang>` | `<title>` | canonical | Main text in raw HTML? | Visible `<h1>`s |
|---|---|---|---|---|---|---|---|
| `/` | `index.html` | 168 472 | `ka` | დამკრძალავი ბიურო - Ritual Service | `https://ritualservice.ge/` | Yes | 3 total (2 hidden) |
| `/services/grave-stones/` | `services/grave-stones/index.html` | 161 929 | `ka` | საფლავის ქვები, ქვაზე ხატვა - რიტუალ სერვისი | **`https://ritualservice.ge/`** | Yes (≈505 words visible, 412 hidden-keyword words) | 4 total (2 hidden) |
| `/ru/` | `ru/index.html` | 163 668 | **`ka`** | Похоронное бюро - Ritual Service | **`https://ritualservice.ge/`** | Yes, Russian | 3 |
| `/ru/services/grave-stones/` | `ru/services/grave-stones/index.html` | 158 691 | **`ka`** | Надгробные камни, роспись на камне - Ритуал Сервис | **`https://ritualservice.ge/`** | Yes, Russian (+ Georgian hidden keyword blocks + raw i18n keys) | 4 |
| `/products/coffins/` | `products/coffins/index.html` | 174 779 | `ka` | სასახლე კუბოები - რიტუალ სერვისი | **`https://ritualservice.ge/`** | Yes (≈305 words visible; ~125 unique) | 4 |

Conclusions:
- **Good**: content is genuinely prerendered per language (titles, descriptions, OG tags and body text are correct per page).
- **Bad**: (a) the whole `<app-root>` is `display:none` in the raw HTML (`src/index.html:270-280` is copied into every page) — non-rendering crawlers (and any user before JS) see a blank page; Google renders JS so it does see content, but the paint is delayed to after bootstrap; (b) canonical, hreflang, `lang` are wrong in raw HTML (§3); (c) 3 `<meta name="description">` tags per page (§3); (d) only the 3 JSON-LD blocks from `index.html` exist in raw HTML (§4).
- Each page's HTML is **120–177 KB uncompressed**, of which most is inlined component CSS + **60 inlined `@font-face` rules** (font inlining of the Google Fonts links). Gzip brings this down a lot, but it's still large for the critical request.

### 1.3 Hosting / server config in repo

Deployed artifact = static files in `dist/ritual-service-ng/browser/` on **Apache** (`public/.htaccess` is copied to the web root).

| Topic | Finding | File:line |
|---|---|---|
| HTTPS | `http→https` 301 only. **No www↔non-www canonicalization** (`www.ritualservice.ge` is kept as-is if it resolves). | `public/.htaccess:4-7` |
| SPA fallback | Any non-existent path → `/index.html` (the **prerendered home page**) with **HTTP 200** → soft 404 + duplicate of home. | `public/.htaccess:12-15` |
| Trailing slash | Because prerender writes `services/grave-stones/index.html` (a directory), Apache's `mod_dir DirectorySlash` 301-redirects `/services/grave-stones` → `/services/grave-stones/`. This is why Search Console shows URLs **with** a trailing slash. | (implicit Apache behaviour) |
| Compression | `mod_deflate` for html/css/js/xml only. **No brotli**, no `image/svg+xml` (the 1.68 MB `memento.svg` is served uncompressed), no `application/json`, no fonts. | `public/.htaccess:17-28` |
| Caching | `mod_expires` 1 year for css/js/png/jpg/gif/svg. **Missing: `image/webp` (almost every image), `font/woff2`, `image/x-icon`.** No `Cache-Control: immutable` for hashed bundles. **No explicit HTML policy** (should be `no-cache`/short). Lab "Cache" insight: 3.1–3.5 MB with poor cache lifetime. | `public/.htaccess:30-40` |
| HTTP/2 / HTTP/3 | Not configurable from `.htaccess`; not determinable from repo. | — |
| 404 | No `ErrorDocument` in the live `.htaccess`. | `public/.htaccess` |
| Leftover files deployed publicly | `public/backup.htaccess`, `public/backup.config` (IIS) are copied to the web root and publicly downloadable. `backup.htaccess:5,18` references `index.csr.html` and `ErrorDocument 404 /404` — an older approach. | `public/backup.*` |
| Security headers | Present only in the unused backup files. | `public/backup.htaccess:24-28` |

### 1.4 To verify on production (not done in this audit)
```
curl -sI https://ritualservice.ge/services/grave-stones        # expect 301 → trailing slash
curl -sI https://ritualservice.ge/services/grave-stones/       # protocol, content-encoding, cache-control
curl -sI -H "Accept-Encoding: br,gzip" https://ritualservice.ge/main-*.js
curl -sI https://ritualservice.ge/this-does-not-exist/          # currently expected: 200 (soft 404)
curl -sI https://www.ritualservice.ge/                          # www handling
curl -sI https://ritualservice.ge/sitemap.xml https://ritualservice.ge/Sitemap.xml
```

---

## 2. Routing & URLs

### 2.1 Full route list

All 20 routes exist in **ka (no prefix), en (`/en`), ru (`/ru`)** — 60 indexable URLs + `/404`. Route definitions: ka `src/app/app.routes.ts:14-221`, en `228-273`, ru `276-321`.
Note: `data.title/description` in `app.routes.ts` are **only consumed by Home, Services and Locations**; service-detail and product-detail ignore them and build titles from translations. en/ru children have no route data except home/services.

"Canonical" column = what the prerendered HTML says (all identical → bug). After JS, a self-referencing canonical **without trailing slash** is injected.

| Route | ka title (raw HTML) | en / ru title | Meta description (ka, truncated) | Canonical (raw) | Visible H1(s) (ka) | Notes |
|---|---|---|---|---|---|---|
| `/` | დამკრძალავი ბიურო - Ritual Service | en: Funeral Bureau - Ritual Service · ru: Похоронное бюро - Ritual Service | რიტუალ სერვისი - პროფესიონალური დამკრძალავი ბიურო… | `/` | დამკრძალავი ბიურო თბილისში | +2 hidden H1 |
| `/services` | მომსახურება - რიტუალ სერვისი \| დაკრძალვის სერვისები | en OK · ru OK | სრული სარიტუალო მომსახურება… | `/` | 2 visible H1 (`services.component.html:3,13`) | +1 hidden |
| `/services/hearse` | კატაფალკის მომსახურება - რიტუალ სერვისი | en/ru translated | from translations | `/` | დამკრძალავი ბიურო + service name (2 H1) | raw i18n keys |
| `/services/transportation` | გადასვენება - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | raw i18n keys |
| `/services/mourning-hall` | საპანაშვიდე დარბაზი - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | raw i18n keys |
| `/services/grave-preparation` | სამარხის გაჭრა - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | slug says "preparation", title "excavation" |
| `/services/metal-letters` | ლითონის წარწერები - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | |
| `/services/embalming-dressing` | ბალზამირება, გრიმი, ჩაცმა - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | |
| `/services/microbus` | მარშუტკა - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | |
| `/services/hall` | დარბაზი - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | very generic title |
| `/services/cemetery-decoration` | სასაფლაოს მოპირკეთება - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | |
| `/services/grave-stones` | საფლავის ქვები, ქვაზე ხატვა - რიტუალ სერვისი | translated | დამკრძალავი ბიურო რიტუალ სერვისი გთავაზობთ საფლავის ქვებს… (typo "ზომია") | `/` | დამკრძალავი ბიურო + საფლავის ქვები, ქვაზე ხატვა | **top page**; no "ფასი" |
| `/services/lifting-machine` | ჩასასვენებელი ლიფტი - რიტუალ სერვისი | translated | translated | `/` | 2 H1 | nav spells "ჩასასვენებლი" |
| `/products` | სარიტუალო პროდუქტები - … \| Ritual Service | **en & ru: Georgian title + Georgian description** (`products.component.ts:111-119`) | Georgian | `/` | 2 visible H1 | |
| `/products/coffins` | სასახლე კუბოები - რიტუალ სერვისი | translated | ხარისხიანი სასახლეები ბუნებრივი მასალებით (≈40 chars) | `/` | 2 H1 | fake rating JSON-LD (client) |
| `/products/shrouds` | სუდარები - რიტუალ სერვისი | translated | ≈30 chars | `/` | 2 H1 | |
| `/products/refrigeration` | სასახლე კუბო მაცივრები - რიტუალ სერვისი | translated | ≈45 chars | `/` | 2 H1 | |
| `/products/cemetery-accessories` | სასაფლაოს აქსესუარები - რიტუალ სერვისი | translated | ≈35 chars | `/` | 2 H1 | |
| `/about` | **index.html default** "დამკრძალავი ბიურო თბილისში - Ritual Service \| damkrdzalavi biuro tbilisshi \| hermesi ritualebi" | **same Georgian default for en & ru** — `AboutComponent` never calls `SeoService` (`about.component.ts:14-24`) | index.html default (with "hermesi ritualebi") | `/` | ჩვენს შესახებ | |
| `/locations` | ფილიალები - თბილისის ფილიალები \| რიტუალ სერვისი - damkrdzalavi biuro | **en & ru: same Georgian title** (hardcoded, `locations.component.ts:463`) | Georgian | `/` | **none visible** (only header's hidden H1) | |
| `/404` | index.html default | — | default | `/` | none | body "not-found works!"; indexable |

Product/service meta descriptions are mostly far too short (30–60 chars on products) or are the first paragraph of copy.

### 2.2 Trailing-slash consistency (Search Console uses slash URLs)

| Signal | Form used | Consistent with GSC? |
|---|---|---|
| Server (Apache + prerender dirs) | 301 no-slash → **slash** | ✅ |
| Sitemap `<loc>` and `xhtml:link` | **slash** (`public/Sitemap.xml`) | ✅ |
| Canonical in raw HTML | `https://ritualservice.ge/` for every page | ❌ points everything at home |
| Canonical after JS | `https://ritualservice.ge${router.url}` → **no slash** (`seo.service.ts:119`) | ❌ canonical points to a URL that 301s |
| `og:url` (raw HTML, set at prerender) | **no slash** (`seo.service.ts:76,280-282`) | ❌ |
| hreflang raw | home only, slash (`index.html:58-61`) | ❌ wrong targets |
| hreflang after JS | no slash and corrupted (`seo.service.ts:130-146`) | ❌ |
| Internal links (`routerLink`, `href`) | **no slash** (`/services/grave-stones`) → every crawler follow = 1×301 | ❌ (wasteful, not fatal) |
| Angular router in the browser | Strips the slash from the address bar after load (observed: `/services/grave-stones/` → `/services/grave-stones`) and GA records **both** variants as `page_location` | ❌ analytics split |

**Duplicate URL sets that currently return 200 with full content:** `/x` (301→`/x/`), `/x/`, `/x/index.html`, any `?query` variant, `/ka` (client redirect only — Apache serves the home page with 200 at `/ka`), plus every unknown path (home content). With canonical = `/` on all of them, Google is being told everything is the home page; it currently ignores that because the signal contradicts the content, but this is fragile.

**Recommendation (do not change URLs):** standardise on the **slash** form that already ranks — canonical, og:url, hreflang, sitemap all with slash; optionally make internal links slash-terminated to avoid 301 hops. Do not introduce any new redirect away from the slash URLs.

### 2.3 404 handling

| Request | Production behaviour (from config) |
|---|---|
| `/no-such-page/` | `.htaccess:13-15` rewrites to `/index.html` → **200**, prerendered **home** HTML, canonical `/`. After JS, Angular route `**` → `redirectTo: ''` (`app.routes.ts:325`) shows the home page. **Soft 404 + duplicate home.** |
| `/services/no-such-service/` | Same as above (200, home). |
| `/en/anything` | Same (200, home in Georgian until JS, then client redirects to `/` = Georgian home). |
| `/404/` | Prerendered page exists, 200, content `not-found works!` (`not-found.component.html:1`), indexable, title = site default. |
| Home JSON-LD links | `home.component.ts:288,294,300,306` advertise `/services/balzamireba`, `/services/katafalka`, `/services/gadasveneba`, `/services/qvaze-xatva` — **none exist** → soft-404 home. (Client-side only, but Google renders it.) |

---

## 3. Meta & indexing

### 3.1 How meta is set
- **Static defaults** in `src/index.html:5,26-51` (title with transliteration spam "damkrdzalavi biuro tbilisshi \| hermesi ritualebi", 3 descriptions, 3 `meta keywords`, `content-language`, OG, Twitter).
- **Per page**: each page component calls `SeoService.updateSEO()` (`seo.service.ts:58-96`), which updates title, description, keywords, OG, Twitter, `language` meta. This runs during prerender, so titles/descriptions/OG **are correct in raw HTML** (except About, en/ru Products, en/ru Locations — §2.1).
- **Canonical / hreflang / JSON-LD / `<html lang>` are browser-only** (`isPlatformBrowser` guards at `seo.service.ts:52,108,125,151`; `app.component.ts:125`), so the prerendered HTML keeps the static, wrong values from `index.html`.

### 3.2 Issues

| Issue | Detail | File:line |
|---|---|---|
| Canonical = home on all 61 pages (raw HTML) | static tag never replaced at build time | `src/index.html:57`, `seo.service.ts:52-55,106-121` |
| Canonical after JS lacks trailing slash | `https://ritualservice.ge${url}` | `seo.service.ts:119` |
| 3 `<meta name="description">` per page | `index.html` has a plain one + `lang="ru"` + `lang="ka"` variants; `Meta.updateTag` only updates the first. Every page (incl. Georgian ones) ships the Russian & Georgian site-wide description too. `lang` on meta is not a valid way to localise. | `src/index.html:26-28` |
| 3 `<meta name="keywords">` with transliteration spam | ignored by Google, used by Yandex as a spam signal; also updated per page | `src/index.html:29-31`, every component's `getSEOKeywords` |
| `<meta http-equiv="content-language" content="ka, en, ru">` | contradicts per-page language | `src/index.html:34` |
| Meta `language` | non-standard, harmless | `seo.service.ts:87` |
| og:image | 300×300 logo PNG for every page; `twitter:card=summary_large_image` with a square logo; `twitter:image` in index.html is `.webp` (`index.html:51`) | `seo.service.ts:75,84` |
| og:url | no trailing slash | `seo.service.ts:76` |
| `og:locale` | missing (`ka_GE`, `ru_RU`, `en_US` + alternates) | — |
| Default title used on About + 404 | contains "hermesi ritualebi" (a competitor brand name?) | `src/index.html:5` |

### 3.3 hreflang
- **Raw HTML (all pages):** `ka → /`, `en → /en/`, `ru → /ru/`, `x-default → /` (`index.html:58-61`). On inner pages this is wrong (points to home pages).
- **After JS** (`seo.service.ts:123-147`): codes `ka-GE`, `en-US`, `ru-RU`, `x-default`; URLs built as `https://ritualservice.ge/${lang}${router.url.substring(3)}`:
  - On Georgian pages → `https://ritualservice.ge/karvices/grave-stones`, `/enrvices/…`, `/rurvices/…`, x-default `https://ritualservice.gervices/grave-stones` (observed in browser).
  - On /ru/ & /en/ pages → `ka-GE` points to `/ka/services/grave-stones` (no such route → soft-404 home).
  - No trailing slash.
- **Sitemap** has correct hreflang clusters for the 20 Georgian URLs + 10 en/ru top-level URLs (§3.4) — currently the only correct hreflang signal, and it conflicts with the on-page tags.
- Expected: `ka`, `ru`, `en`, `x-default` (→ ka), self-referencing, reciprocal, slash URLs, in raw HTML.

### 3.4 robots.txt & sitemap.xml

`public/robots.txt`:
- `Sitemap: https://ritualservice.ge/sitemap.xml` (line 5).
- The `Allow:` lines 8-11 and `Disallow: /admin/ /private/ /api/` (14-16) are for paths that don't exist; `Allow: /public/` is meaningless (public/ is the web root).
- Per-bot groups for Googlebot/Bingbot/YandexBot/Slurp (19-29) **override** the `*` group for those bots — harmless today, but any future `Disallow` added to `*` won't apply to them.
- `Crawl-delay: 1` (32) is ignored by Google; slows Bing/Yandex.

`public/Sitemap.xml` (hand-maintained):
- **Filename casing**: git index tracks `public/Sitemap.xml` (repo has `core.ignorecase=true`); the working copy on this Windows machine is `sitemap.xml`. A build from a fresh clone on Linux/macOS would publish `/Sitemap.xml`, and `/sitemap.xml` would then fall through to `index.html` (200, HTML) — a broken sitemap. Rename in git (`git mv`) to lowercase.
- **Missing 26 URLs** — all `/en/services/*` (11), `/ru/services/*` (11), `/en/products/*` (4)… and `/ru/products/*` (4) are referenced in hreflang annotations but have **no `<url>` entry of their own** (30 `<url>` entries exist; 60 indexable URLs).
- `lastmod` = `2025-08-04` on every URL (stale; the site was changed since — e.g. commit "SSR to SSG").
- `changefreq` / `priority` are ignored by Google (harmless).
- Generation method: **manual**. Not generated from routes → will drift.

### 3.5 `<html lang>`
- Raw HTML: `lang="ka"` on **every** page incl. `/en/*` and `/ru/*` (`index.html:2`; `app.component.ts:124-129` updates it only in the browser).
- After JS: `ka-GE` / `en-US` / `ru-RU`.
- Fix: set `DOCUMENT.documentElement.lang` on the server too (`ka`, `en`, `ru`).

---

## 4. Structured data

### 4.1 What exists

| Source | Types | Rendered in raw HTML? | After JS? | Problems |
|---|---|---|---|---|
| `src/index.html:77-189` | `FuneralHome` (Digomi address only, geo, 24/7, sameAs, `availableService`, `hasOfferCatalog`) | ✅ all pages | ❌ **deleted** by `updateStructuredData()` which removes the *first* `ld+json` script (`seo.service.ts:154-157`) | name stuffed with keywords ("Ritual Service - დამკრძალავი ბიურო თბილისში - damkrdzalavi biuro tbilisshi"); `alternateName` includes "hermesi", "ritualebi"; `description`/`name` use invented `"@type": "MultipleLanguageValue"` (not schema.org) → invalid; no `@id`; `streetAddress` lacks postal code |
| `src/index.html:192-246` | `Organization` with `location: [FuneralHome×3]` | ✅ | ✅ | Gldani branch has no `geo`; "Jiqia"; branches have no `@id`, `openingHours`, `url`, `parentOrganization` |
| `src/index.html:249-258` | `WebSite` | ✅ | ✅ | `name` keyword-stuffed |
| `src/app/app.component.html:38-240` | Organization, WebSite (+SearchAction to non-existent `?search=`), LocalBusiness, BreadcrumbList | ❌ **never rendered** — Angular strips `<script>` from component templates | ❌ | dead code; `foundingDate: "2004"` conflicts with other claims |
| `src/app/header/header.component.html:257-299` | FuneralHome | ❌ stripped (same reason) | ❌ | dead code |
| `seo.service.ts:166-228` (`setDefaultStructuredData`) | FuneralHome | ❌ | only on pages that don't pass their own | `MultipleLanguageValue` again |
| `home.component.ts:216-315` | FuneralHome (3 addresses as array, `geo` as array — invalid) | ❌ | ✅ replaces index.html FuneralHome | links to 4 non-existent service URLs (`home.component.ts:288-306`) |
| `services.component.ts` (`generateServicesStructuredData`) | (services list) | ❌ | ✅ | — |
| `service-detail.component.ts:451-465` | `Service` (name, description, provider name+phone) | ❌ | ✅ | no `areaServed`, `url`, `offers`, provider `@id` |
| `product-detail.component.ts:322-366` | `Product` | ❌ | ✅ | **fabricated `aggregateRating` (4.8/127), fake `Review` by "Customer" whose body is the product description, `price: "500"` GEL for every product, relative `image` URL** — violates Google's review-snippet & product policies |
| `locations.component.ts` | — | — | — | nothing location-specific |

Net result: Google's rendered DOM has **no FuneralHome/LocalBusiness on most pages** (it's deleted by the client), and has a fake-review `Product` on product pages.

### 4.2 What is missing / should be built (all server-rendered at prerender time, one `@graph` per page)
- **Organization** (`@id: https://ritualservice.ge/#org`, logo, sameAs, one canonical phone `+995557556116`).
- **3 × FuneralHome** (subtype of LocalBusiness), each with `@id` (`/#digomi`, `/#gldani`, `/#jikia`), `parentOrganization`, `address` (with `postalCode`, `addressLocality: "Tbilisi"`/"თბილისი" per language), `geo`, `openingHoursSpecification` 24/7 (`00:00`–`23:59` all days), `telephone`, `url` (locations page anchor), `hasMap`, `image`, `priceRange`:
  - Digomi — 14 Nodar Bokhua St (41.78013878, 44.77051230) — coords already in `index.html:100-104`
  - Gldani — 4 Gr. Oshkeli St (41.81655515, 44.82321041) — coords in `locations.component.html:15`
  - Jikia — 96 Al. Ioseliani St (41.72027280, 44.70020508) — note the brief says "Iosebiani", code says "იოსელიანის/Ioseliani"; **verify the correct street name** before publishing.
- **Service** per service page (`provider: {@id: #org}`, `areaServed: Tbilisi/Georgia`, `url` with slash, optional `offers` with real price ranges once a price table exists).
- **Product** only with **real** offers (or `AggregateOffer` low/high price) — never self-authored ratings.
- **BreadcrumbList** per page (the visual breadcrumb already exists in `shared/components/breadcrumb`).
- **FAQPage** — no FAQ content exists yet (add with the price/FAQ content in §5; note Google now shows FAQ rich results only for authoritative gov/health sites, but the markup still helps understanding).
- **WebSite** without the fake `SearchAction`.

---

## 5. Content & headings

### 5.1 H1 count per page (raw HTML)

| Page type | `<h1>` count | Sources |
|---|---|---|
| Every page | +1 hidden | `header.component.html:217` (`seo-invisible`, inside `seo-hidden-content` positioned off-screen) |
| Home (×3 langs) | **3** | header hidden + `home.component.html:2` (hidden) + `:19` (visible) |
| Services listing | **4** | header + `services.component.html:3` (in off-screen `.seo-headers`) + `:13` |
| Service detail (×33) | **4** | header + `service-detail.component.html:3` (off-screen) + `:12` (`h1.hero-subtitle` "დამკრძალავი ბიურო") + `:13` |
| Products listing | **4** | header + `products.component.html:3` + `:13` |
| Product detail (×12) | **4** | header + `product-detail.component.html:3` + `:24` (subtitle) + `:25` |
| About | 2 | header + `about.component.html:5` |
| Locations | 1 (hidden only) — **no visible H1** | header only; page uses `h3`/`h4` (`locations.component.html:6,21,33,45`) |

Hierarchy problems: hidden H2/H3 before the visible H1 on every page; nav dropdown uses `h4` headings (`header.component.html:55,88,148,174` — appear 4× before content); service-detail jumps H1→H3→H4 and puts "related services" as H4s; footer uses H5/H6 for keyword lists; home uses H3 for a section title followed by H3 features (`home.component.html:64-80`).

### 5.2 Keyword stuffing / hidden text (high risk under Google spam policies, and a Yandex "Baden-Baden" risk)

| Block | Technique | File:line |
|---|---|---|
| Header "Hidden SEO content" | off-screen H1, H2, paragraph, two keyword lists, Latin transliterations ("rituali servisi", "tbilisi damkrძალavi biuro") on **every page** | `header.component.html:214-254` |
| Nav dropdown keywords | hidden `<span>` with transliterations inside every nav link (×4 menus) | `header.component.html:64,97,156,182` |
| Footer keyword grid | **visible** 3-column keyword list (Georgian / transliterated / Russian) on every page | `footer.component.html:99-149` |
| Footer hidden block | off-screen H3 + 12-item transliteration list | `footer.component.html:162-184` |
| Home | hidden H1/H2/H3 incl. "hermesi ritualebi" (`:1-4`), a whole hidden SEO section (`:167-202`) | `home.component.html` |
| Services | off-screen H1/H2/H3 (`:1-6`), `display:none` keywords (`:52-54`), visible transliteration-heavy section (`:68-129`), hidden keyword spans (`:134-148`) | `services.component.html` |
| Products | off-screen headers (`:1-6`), `display:none` hero keywords (`:16-21`) and card keywords (`:57-59`), **entire `display:none` SEO section** (`:74-148`), hidden spans (`:154-156`) | `products.component.html` |
| Service detail | off-screen H1/H2/H3 with `keywords.join(' - ')` (`:1-6`), hidden keyword spans (`:410-413`) | `service-detail.component.html` |
| Product detail | off-screen headers (`:1-18`), hidden `seo_keywords` (`:275-281`) | `product-detail.component.html` |
| Alt text | services/products grid `alt="{{title}} - {{keywords}}"` | `services.component.html:42`, `products.component.html:194` |
| index.html | title & descriptions with transliteration and "hermesi ritualebi" | `src/index.html:5,26-31,37-50` |

Measured: **≈ 370–510 hidden words per page** vs. **≈ 100–480 unique visible words**.

### 5.3 Typos and factual inconsistencies

| Item | Where |
|---|---|
| `damkrძალავი` (mixed Latin/Georgian) ×3 | `header.component.html:218,223`; `damkrძალavi` `:251` |
| `macivrеbi`, `sasaxle macivrеbi` contain a **Cyrillic "е"** | `footer.component.html:126`, `services.component.html:140`, `app.routes.ts:187`, `product-detail.component.ts:79`, `products.component.html:289` |
| `sasaxle macivrები` mixed scripts | `header.component.html:239` |
| `ზომია` → ზომის (in grave-stones meta description & H1 paragraph) | `language.service.ts:654` |
| `საშძუალ…` → საშუალება | `language.service.ts:248` |
| `სრაფი` → სწრაფი | `language.service.ts:250` |
| `დანდობილი პარტნერი` (should be სანდო) | `home.component.html:196`, `services.component.html:124` |
| `აქსუსეუარებს` | `language.service.ts:424` |
| `ჩასასვენებლი` vs `ჩასასვენებელი` | `service-detail.component.ts:258,516`, `app.routes.ts:145-147` vs translations |
| `გლდნის ფილიალი` | `app.component.html:69`, `home.component.ts` (JSON-LD) |
| Russian `ул. Нодара Бохлуа` → Бохуа | `language.service.ts:1429` |
| Jikia branch titled **"საბურთალო" (Saburtalo)** on Locations page | `locations.component.html:45` (`locations.saburtalo_title`) |
| **Experience: 20 years** | `language.service.ts:64,154` (+en/ru), `app.routes.ts:205-206`, `services.component.html:106`, `products.component.html:269` |
| **Experience: 15 years** | `language.service.ts:247` ("15 წლიანი გამოცდილება"), `:257` (ka), `:915` (en), `:1529,1539` (ru) |
| **foundingDate 2004** | `app.component.html:107` (dead) |
| **"Founded in 1995 by the Petrov family"** — template boilerplate, not true copy | `language.service.ts:206-207` (ka), `:863-864` (en), `:1488` (ru) — currently unused keys, delete |
| **Phone `+(995) 555 755 61 16` (wrong)** | `footer.component.html:27`, `locations.component.html:11` |
| Phone formats otherwise: `+995 557 55 61 16` (26×), `tel:+995557556116` / `+995557556116` (26×) | consistent |
| Raw i18n keys on all service pages | `service-detail.component.html:384-396` — keys `services.why_choose_us`, `services.contact_info`, `services.experience_20_years`, `services.service_24_7`, `services.professional_team`, `services.individual_approach`, `locations.jikia` do not exist in `language.service.ts` |
| Copyright `© 2025` hardcoded | `footer.component.html:156` |

### 5.4 Unique content per page (visible words, minus ≈180 words of header/footer/nav boilerplate)

| Page | Visible words | ≈ Unique | Hidden keyword words | Verdict |
|---|---|---|---|---|
| `/` ka / en / ru | 661 / 770 / 714 | ~480 / ~590 / ~530 | ~500 | OK length, but much is card titles + slogans |
| `/services/grave-stones` ka / en / ru | 505 / 558 / 548 | ~325 / ~380 / ~370 | ~410 | **thin for #1 page**; no prices, no FAQ, no process/timeline, no examples |
| `/services/cemetery-decoration` | 477 | ~300 | ~390 | borderline |
| `/services/metal-letters` | 457 | ~280 | ~390 | borderline |
| `/services/hall`, `grave-preparation` | 383–384 | ~205 | ~390 | thin |
| `/services/mourning-hall`, `embalming-dressing`, `lifting-machine` | 361–370 | ~180–190 | ~390–400 | thin |
| `/services/hearse`, `microbus`, `transportation` | 346–348 | ~165–170 | ~385 | **thin** |
| `/products/cemetery-accessories` | 358 | ~180 | ~380 | thin |
| `/products/shrouds`, `coffins` | 325 / 305 | ~145 / ~125 | ~380 | **thin** |
| `/products/refrigeration` | 278 | ~100 | ~380 | **very thin** |
| `/about` | 326 | ~150 | ~370 | thin |
| `/locations` | ~215 | ~35 | ~370 | **very thin** (map is JS-only) |

Note: ~110 of the "unique" words on every service page are the identical related-services list and the shared SEO footer section — true unique copy is lower than shown.

### 5.5 Where content lives & how hard it is to add pages

- **All UI copy & most body copy**: one 2 229-line TypeScript object, `src/app/services/language.service.ts` (ka lines 17–676, en 677–1334, ru 1335–~2050), bundled into `main.js` (all 3 languages shipped to every visitor).
- **Hardcoded Georgian copy in templates** (not translated — shown in Georgian on /en/ and /ru/ pages): `services.component.html:68-129`, `products.component.html:220-295`, `home.component.html:167-202`, `footer.component.html:99-184`, `header.component.html:214-254`.
- **SEO titles/descriptions** split between `app.routes.ts` route data (partly unused), component code (`home.component.ts:189-215`, `products.component.ts:111-119`, `locations.component.ts:461-469`) and `language.service.ts:2049-2170` (`getSEOContent`, unused).
- **Service structure** hardcoded in `service-detail.component.ts:53-271` + a **per-service `*ngIf` block** in `service-detail.component.html:65-351` (11 near-identical copies); service nav lists duplicated in `header.component.ts` and `service-detail.component.ts:503-549`.
- No CMS, no DB, no markdown/JSON content files.

Effort to add a page today (e.g. split grave-stones into `/services/grave-stones/painting/` sub-pages, a price table, or a `/blog/` section): add 3 routes in `app.routes.ts`, add data in `service-detail.component.ts`, add a new template branch, add ~30 translation keys × 3 languages, add to `prerender-routes.txt`, header nav arrays, `server.ts` (dead), `routes.txt` (dead), and hand-edit `Sitemap.xml`. ≈ 0.5–1 day per page, error-prone. A blog/guides section needs a new content model; recommended: move content to per-language JSON/Markdown files under `src/content/`, one generic data-driven page component, and generate `prerender-routes.txt` + `sitemap.xml` from that content at build time (≈2–3 days one-off, then ~1 h per page).

### 5.6 Internal linking

- ✅ Header nav (`<a [routerLink]>`/`[href]`) links every service & product on every page (desktop + mobile = duplicated).
- ❌ **Not crawlable links (click handlers on `<div>`)**: home service/product cards (`home.component.html:39-54`), services grid (`services.component.html:36-61`), products grid (`products.component.html:188-213`), **related services on service pages** (`service-detail.component.html:361-366`), related products (`product-detail.component.html:242-267`), footer branch items (`footer.component.html:59-79`), **language switcher** (`language-selector.component.html:11-17`) → no crawlable links between language versions at all.
- ❌ Phone CTAs on services/products/service/product pages are `<a (click)>` with **no `href`** (`services.component.html:19`, `products.component.html:171`, `service-detail.component.html:17,83,105,127,149,171,193,215,237,269,304,349`, `product-detail.component.html:55,103,143,173,231`, `locations.component.html:9`) — not links for crawlers, not tracked by analytics, no long-press/copy on mobile.
- ❌ No contextual in-copy links (e.g. grave-stones → metal-letters → cemetery-decoration → cemetery-accessories). Services and products never cross-link in body text.
- Home JSON-LD links to non-existent URLs (§2.3).

---

## 6. Images

### 6.1 Inventory (`public/images/`)

| File | Format | Bytes | Intrinsic | Where used / rendered | alt | lazy | w/h attrs |
|---|---|---|---|---|---|---|---|
| **memento.svg** | SVG **with embedded raster** | **1 682 052** | viewBox 175×175 | breadcrumb + footer on **every page** at 34×34 (`breadcrumb.component.html:47-50`, `footer.component.html:48-51`) | "Memento" | no | 34×34 |
| memento2.svg | SVG w/ raster | 1 210 444 | 175 | unused | — | — | — |
| sasaflao.webp | webp | 472 898 | 1200×1600 | home card (lazy), cemetery-decoration hero (eager) | translated title | card yes / hero no | no |
| sapanashvide-darbazi-2.jpeg | **JPEG** | 293 188 | 1600×1066 | mourning-hall slider | translated title | no | no |
| kuboebi-2.webp | webp | 234 080 | 1348×1087 | home card ~380px | translated | yes | no |
| katafalka.webp | webp | 195 496 | 2048×1152 | home card + hearse hero (~382×250 mobile) | translated | card yes | no |
| sapanashvide-darbazi.webp | webp | 184 658 | 2048×1152 | home card + mourning-hall hero | translated | — | no |
| sapanashvide-darbazi-3…6.jpeg | **JPEG** | 112–138 KB each | 1066×1600 | mourning-hall slider | translated | no | no |
| **mainImage2.webp** | webp | 121 944 | 2048×1152 | **home hero = home LCP** (412×400 on mobile) — **preloaded on all 61 pages** | "Ritual Service - დამკრძალავი ბიურო თბილისში" (Georgian on en/ru) | eager, `fetchpriority=high`, `decoding=sync` | no |
| kuboebi.webp | webp | 103 580 | 1600×900 | unused (no references in src/) | — | — | — |
| marshutka.webp | webp | 81 142 | 1198×1000 | card + microbus hero | translated | | no |
| chasasvenebeli-lifti.webp | webp | 79 760 | 686×386 | card + lifting hero | translated | | no |
| samarxis-gachra.webp | webp | 68 088 | 541×360 | card + grave-prep hero | translated | | no |
| kuboebi-3.webp | webp | 59 816 | 984×656 | coffins hero | translated | eager | no |
| services2.webp | webp | 58 464 | 1600×789 | about img + **CSS background** of products hero (`products.component.scss:18`) and home section (`home.component.scss:387`) | — | — | — |
| kubo-macivrebi.webp | webp | 55 892 | 1200×850 | card + refrigeration hero | translated | | no |
| samarxis-gachra-2.webp | webp | 43 118 | 743×338 | unused (no references) | — | | |
| **qvaze-xatva.webp** | webp | 42 364 | **640×400** | **grave-stones hero = grave-stones LCP** (382×250 CSS px on mobile = 1003×656 device px at DPR 2.6 → **upscaled/blurry**) + home card | "საფლავის ქვები, ქვაზე ხატვა" | eager, **no fetchpriority, not preloaded** | no |
| sabanketo-darbazi.webp | webp | 38 802 | 960×720 | card + hall hero | | | no |
| transport.webp | webp | 36 224 | 984×656 | unused (no references) | | | |
| sudarebi.webp | webp | 36 038 | 1199×780 | card + shrouds hero | | | no |
| logo300.png | png | 35 484 | 300×300 | og:image | | | |
| litonis-warwerebi.webp | webp | 31 262 | 612×408 | card + metal-letters hero | | | no |
| balzamireba.webp | webp | 30 360 | 900×530 | card + embalming hero | | | no |
| sasaflaos-aqsesuarebi.webp | webp | 28 420 | 425×332 (small for a ~380px card at 2×) | card + accessories hero | | | no |
| gadasveneba.webp | webp | 20 982 | 507×338 | card + transport hero | | | no |
| logo180.png / logo32 / logo16 / favicon.ico | png/ico | 19 KB / 1.9 / 0.8 / 9.7 | — | icons | | | |
| services.webp | webp | 17 446 | 1024×387 | about img + **CSS background** of services hero (`services.component.scss:207`) = likely LCP of `/services/` | | | |
| orn1.webp | webp | 8 516 | 512×100 | CSS background header/footer | — | | |
| logo.webp / logo2.webp | webp | 7.4 / 5.7 KB | 274×262 | footer (no w/h) / header (40×40) | "Ritual Service Logo" | | header yes |
| orn2.webp, care1, experience, trust | webp | 1.8–3.3 KB | 100×100 / 500×46 | home | Georgian alt on all languages ("გამოცდილება"…) | no | no |
| ge.svg, gb.svg, ru.svg | svg | <1.3 KB | | language selector | `ka` / "ქარ"… | | no |

`original format images/` (repo root, 33 files) are source originals; not deployed.

Summary:
- No `srcset`/`sizes` anywhere; no AVIF; 5 JPEGs in the mourning-hall slider.
- **No `width`/`height` on any content image** (only logo2 and memento) — CLS is kept low only because CSS gives fixed heights.
- Alt text is the translated title on service/product images ✅, but **Georgian-only alts on home decorative images in en/ru** and keyword-stuffed alts on listing grids.
- File names are transliterated Georgian (`qvaze-xatva.webp`, `katafalka.webp`) — acceptable/good for Georgian SEO; inconsistent spellings (`litonis-warwerebi` vs "tsartserebi", `sasaflao` vs `sasaflaos`), generic names `mainImage2`, `services2`, `kuboebi-2/3`. Renaming is low value; **don't rename images that rank in Google Images without a redirect.**

### 6.2 LCP elements on mobile (observed in Chrome, 412×823, DPR 2.625)

| Page | LCP element | Preloaded? | fetchpriority | srcset | Format | CSS background? | Observed problem |
|---|---|---|---|---|---|---|---|
| `/` | `<img class="hero-bg-image" src="/images/mainImage2.webp">` (412×400 rendered) | ✅ `index.html:20` | ✅ high | ❌ (2048 px served to a 1082-device-px slot) | WebP | no | Image downloaded by ~5 s but **painted at 20.2 s** (lab, render delay 15.2 s) because `app-root` is `display:none` until JS |
| `/services/grave-stones/` | `<img src="/images/qvaze-xatva.webp">` in `.service-detail-hero .hero-image` (382×250) | ❌ — **the home image `mainImage2.webp` (122 KB) is preloaded instead and competes for bandwidth** | ❌ | ❌ | WebP, 640 px (too small for DPR 2.6) | no | Loaded at ~3.7 s, **painted at 18.6 s** (render delay 14.9 s) |
| `/services/` | hero section with CSS background `services.webp` (or the H1 text) | ❌ | — | — | WebP | **yes** | CSS backgrounds are discovered late |
| `/products/` | CSS background `services2.webp` | ❌ | — | — | WebP | **yes** | same |

Root cause hierarchy for the failing 3.2 s field LCP: (1) content hidden until JS boot + 500 ms loading screen, (2) 1.19 MB JS (160 KB gz) that must download/parse/hydrate before (1) releases, (3) wrong/global preload, (4) render-blocking Font Awesome CSS, (5) oversized/undersized hero images without srcset.

---

## 7. Performance

### 7.1 Render-blocking resources & third parties (from `src/index.html` and the trace)

| Resource | Type | Impact | File:line |
|---|---|---|---|
| Font Awesome 6.7.2 `all.min.css` from cdnjs | render-blocking CSS, ~297 KB third-party transfer incl. webfonts; used for ~20 icons | FCP −610 ms (lab estimate) | `src/index.html:17` |
| Google Fonts (3 `<link>`s) | inlined at build into 60 `@font-face` rules (`font-display:swap` ✅), fonts from `fonts.gstatic.com` (third-party origin, preconnect present ✅; `fonts.googleapis.com` preconnect is **unused** after inlining) | Noto Sans Georgian **5 weights** (300–700); **Open Sans (variable, 20 faces) and Playwrite IN are not used anywhere in CSS**; Courgette used only for the header brand text (`header.component.scss:81`) | `src/index.html:10-14` |
| Global styles | `styles-*.css` 5 KB, loaded async (print→all trick) + duplicate non-async link | fine | build output |
| Component CSS | inlined into every HTML page (header 537 lines, footer 545, page SCSS up to 1 398 lines) → HTML 120–177 KB raw | larger document, TTFB/transfer | — |
| GA4 gtag.js | `async` in `<head>` **and** injected a second time by `app.component.ts:136-139` | ~90 KB + 274 ms main-thread (lab); duplicate config/page_view | `src/index.html:261-267`, `app.component.ts:131-153` |
| Google Maps JS bootstrap | inline loader in `<head>` on every page (lazy until `importLibrary` — OK), **but Locations also injects its own `<script src=maps…>`** → potential double load / "only loads once" warning; API key in source (ensure HTTP-referrer restriction) | `src/index.html:71-74`, `locations.component.ts:99-115` |
| `memento.svg` 1.68 MB | image on every page | bandwidth on mobile; not LCP but competes | §6 |
| No chat widgets, FB pixel, Hotjar etc. | — | ✅ | — |

### 7.2 Production bundle (measured build, Angular 19.2.15, `ng build --configuration production`)

| Chunk | Raw | Est. transfer |
|---|---|---|
| `main-3HKDOM54.js` | **1.19 MB** | **160.2 kB** |
| `polyfills-B6TNHZQ6.js` | 34.6 kB | 11.3 kB |
| `styles-BY4LQ34F.css` | 5.0 kB | 1.4 kB |
| **Initial total** | **1.23 MB** | **172.9 kB** |

- **No lazy-loaded routes** — all 8 page components, Google-Maps code, and all three languages' translations (`language.service.ts`, 2 229 lines) are in `main`.
- Budgets are set very loosely (`maximumWarning: 2MB`, `angular.json:48-53`), so bloat never warns.
- **Unused dependencies**: `swiper` (0 imports), `@angular/animations` + `provideAnimations()` (`app.config.ts:4,17`; no `trigger()` animations in the app — only Google Maps `event.trigger`), `express` / `@angular/platform-server` runtime use only by dead `server.ts`. `@angular/forms` not imported anywhere.
- Lots of unused code in the bundle: `getSEOContent`/`getKeywordsByPage` (`language.service.ts:2049-2229`), `generateServiceStructuredData` (`seo.service.ts:285-321`), `whyChooseUsFeatures` (`home.component.ts:24-40`), unused translation keys.
- `TranslatePipe` is impure (`pipes/translate.pipe.ts:6`) and components call `translate()` methods in templates → runs every change-detection cycle (INP cost, not LCP).
- `HomeComponent.translateCache` (`home.component.ts:21`) never invalidates on language change.

### 7.3 CLS
Field CLS 0.04 (passing). Contributors to watch:
- Client-side `isLoading` loading screen (`app.component.html:2-13`) — on the client `isLoading` starts `true` while the SSG HTML was rendered with `false` → hydration of a different tree, full-screen overlay, then removal after 500 ms.
- Content images lack `width`/`height` (mitigated by fixed CSS heights).
- `font-display: swap` for Noto Sans Georgian with no metric-override fallback → text reflow when the font arrives.
- Mourning-hall slider swaps images with different aspect ratios (`service-detail.component.ts:37-44`, 1600×1066 vs 1066×1600).
- Locations map container "Loading map..." (`locations.component.html:52-56`).

---

## 8. Analytics & tracking

| Item | Status | File:line |
|---|---|---|
| GA4 | `G-125SWN391Z` via gtag.js. **Loaded twice** (head snippet + `setupGoogleAnalytics()`); `gtag('config')` called 3× on first load (head, `app.component.ts:149`, `trackPageView` on first `NavigationEnd` `:178`). Observed: **2 `page_view` hits per page load** (one for `/services/grave-stones/`, one for `/services/grave-stones`) → inflated pageviews, broken landing-page reports. | `src/index.html:261-267`, `app.component.ts:131-153,176-184` |
| GTM | not used | — |
| Search Console verification | **No `google-site-verification` meta tag or `google*.html` file in repo** — presumably DNS/GA verified; confirm. | — |
| Bing Webmaster | `msvalidate.01` meta + `binbgsiteauth.xml` (note: Bing expects `BingSiteAuth.xml`; filename here is misspelled — meta tag alone is enough) | `src/index.html:54`, `public/binbgsiteauth.xml` |
| Yandex | `yandex_ccf0421f13300274.html` | `public/` |
| `tel:` click tracking | Global listener sends `click_to_call` **only for `a[href^="tel:"]`** | `app.component.ts:155-174` |
| — tracked | home hero button, CTA component, footer phone | `home.component.html:22`, `cta.component.html:5`, `footer.component.html:25` |
| — **NOT tracked** | **Floating call button** (`<button>`, the main mobile CTA, every page), all hero "call" buttons on services/products/service/product pages and every inline number (`<a (click)>` without href), Locations phone | `floating-action-buttons.component.html:3`, list in §5.6 |
| WhatsApp / Viber | **None** — no WhatsApp link or tracking anywhere | — |
| Key events | can't be determined from code; `click_to_call` must be marked as a key event in GA4 | — |
| Consent mode | none (no EU requirement for .ge, but note for future) | — |

---

## 9. Prioritized action list

Legend — Effort: S (<½ day), M (½–2 days), L (>2 days). **⚠ = could affect current rankings; follow the risk note.**

### P0 — do first (CWV + compliance + correctness)

| # | Change | Files | Effort | Expected impact | Risks / notes |
|---|---|---|---|---|---|
| P0-1 | **Stop hiding prerendered content.** Delete the `app-root{display:none}` style; delete the `angular-ready` class logic; remove the client `isLoading` loading screen (or make it never shown after SSG). | `src/index.html:269-280`, `src/app/app.component.ts:54-65`, `src/app/app.component.html:1-13`, `src/styles.scss:206-268` (loading/hidden rules) | S | **Largest CWV win**: LCP/FCP paint as soon as HTML+CSS+image arrive instead of after JS boot + 500 ms. Expect mobile LCP to drop well under 2.5 s (lab render delay was ~15 s of 18.6 s). | Possible brief FOUC of unstyled icons; component CSS is already inlined so layout is correct. Test hydration (no NG0500 errors) on all page types. |
| P0-2 | **Server-render canonical, hreflang, `<html lang>`, og:url, og:locale** in `SeoService` using `DOCUMENT` (remove `isPlatformBrowser` guards); remove static canonical/hreflang from `index.html`; build URLs from the route *without* the language prefix correctly (fix `substring(3)` bug); emit **slash-terminated absolute URLs** (`https://ritualservice.ge/services/grave-stones/`); `ka`, `en`, `ru`, `x-default→ka`; self-referencing. | `src/app/services/seo.service.ts:48-147`, `src/index.html:2,34,57-61`, `src/app/app.component.ts:124-129` | M | Fixes "all pages canonical to home", enables correct language targeting for /ru/ (Russian-speaking Tbilisi searches) and /en/. | ⚠ Canonical **must** be the slash URL that already ranks (as shown in GSC). Do not canonicalise to no-slash. Validate with URL Inspection on `/services/grave-stones/` after deploy. |
| P0-3 | **Remove fabricated structured data**: delete `aggregateRating`, `review`, fake `price` from Product JSON-LD; stop `updateStructuredData` from deleting the first JSON-LD block; remove dead `<script type=ld+json>` from `app.component.html:37-240` and `header.component.html:256-299`; remove non-schema `MultipleLanguageValue`; remove non-existent URLs from home JSON-LD. | `product-detail.component.ts:322-366`, `seo.service.ts:149-164,166-237`, `home.component.ts:216-315`, `src/index.html:77-189`, `app.component.html`, `header.component.html` | S | Removes manual-action risk; restores FuneralHome entity after render. | None. |
| P0-4 | **Fix wrong phone number** `+(995) 555 755 61 16` → `+995 557 55 61 16` (and make it an `href="tel:+995557556116"` link). Centralise the number in one constant/translation key. | `footer.component.html:27`, `locations.component.html:9-12` | S | Conversions; NAP consistency for local SEO. | None. |
| P0-5 | **Fix raw translation keys on service pages** (add the 7 missing keys in ka/en/ru, or point to existing keys `services.features.*` / `locations.jiqia`). | `service-detail.component.html:384-396`, `language.service.ts` | S | Quality signal on 33 pages including the #1 page. | Visible content change on ranking page — positive. |
| P0-6 | **Remove hidden-text / keyword stuffing and extra H1s**: delete header hidden block, nav hidden spans, footer keyword grid & hidden block, `.seo-headers`/`.seo-hidden`/`.seo-keywords`/`display:none` blocks on every page, keyword-stuffed alts, `meta keywords`, transliteration/“hermesi ritualebi” in titles/descriptions. Keep exactly **one visible H1** per page (the service/product name), turn "დამკრძალავი ბიურო" subtitle into a `<p>`. Add a visible H1 to Locations. | `header.component.html:55,64,88,97,148,156,174,182,214-254`; `footer.component.html:99-149,162-184`; `home.component.html:1-4,167-202`; `services.component.html:1-6,52-54,134-148`; `products.component.html:1-6,16-21,57-59,74-148,154-156`; `service-detail.component.html:1-6,12,410-413`; `product-detail.component.html:1-18,24,275-281`; `src/index.html:5,26-31`; `styles.scss:309-340` | M | Removes spam-policy & Yandex filter risk; cleaner topical signals; ~380–500 fewer junk words per page; smaller HTML. | ⚠ The pages currently rank *with* this text. Hidden text is a classic manual-action trigger and the safer path is removal, but do it in **one deploy, keeping all visible copy and titles of `/services/grave-stones/` unchanged except for de-stuffing**, then monitor GSC for 2–4 weeks. Do *not* change URLs/titles at the same time. Move any genuinely useful keyword concepts into real visible copy (P1-4). |
| P0-7 | **Real 404s**: in `.htaccess` remove the catch-all `RewriteRule . /index.html` (every valid page is a prerendered directory) and add `ErrorDocument 404 /404/index.html`; replace `{ path: '**', redirectTo: '' }` with `{ path: '**', component: NotFoundComponent }`; give NotFound real localised content + `<meta name="robots" content="noindex">`; remove `/404` from the sitemap set (already absent ✅). | `public/.htaccess:12-15`, `src/app/app.routes.ts:324-325`, `not-found.component.*` | S–M | Eliminates soft-404 duplicates of the home page. | ⚠ **Before deploying, export all URLs with clicks/impressions from GSC (Performance + Pages report) and verify each returns 200** in a staging copy (both slash and no-slash forms, `/ka`, and any legacy URLs from the previous site). Add explicit 301s in `.htaccess` for any legacy URL that still gets traffic (e.g. `RewriteRule ^ka/?$ / [R=301,L]`, plus a 301 for `^ka/(.*)$ /$1`). |

### P1 — next (ranking growth & measurement)

| # | Change | Files | Effort | Expected impact | Risks |
|---|---|---|---|---|---|
| P1-1 | **LCP image per page**: remove the global `mainImage2.webp` preload from `index.html:20`; render a page-specific `<link rel=preload as=image imagesrcset=… fetchpriority=high>` via the SEO service (or use `NgOptimizedImage` with `priority`) for the hero; add `width`/`height`; generate 480/800/1200 px WebP (+AVIF) with `srcset`/`sizes`; re-export `qvaze-xatva` at ≥1200 px; replace CSS-background heroes on `/services/` and `/products/` with `<img>`. | `src/index.html:20`, `home.component.html:9-14`, `service-detail.component.html:31-41`, `product-detail.component.html:61-65`, `services.component.scss:207`, `products.component.scss:18`, `public/images/*` | M | Faster LCP on top page; sharper hero on mobile. | Keep the same file names/URLs for existing images (Google Images); add new sizes as new files. |
| P1-2 | **Replace `memento.svg` (1.68 MB)** with a ~3–5 KB WebP/PNG (it's a raster in an SVG wrapper); delete unused `memento2.svg`, `kuboebi.webp`, `samarxis-gachra-2.webp`, `transport.webp` after verifying no references. | `breadcrumb.component.html:47`, `footer.component.html:48`, `public/images/` | S | −1.68 MB per first visit on every page. | None. |
| P1-3 | **Sitemap & robots**: generate `sitemap.xml` at build time from the same route source (all 60 URLs, slash form, real `lastmod`, hreflang clusters for every URL); `git mv public/Sitemap.xml public/sitemap.xml`; simplify robots.txt (`User-agent: *`, `Allow: /`, `Sitemap:`); remove `Crawl-delay`. Resubmit in GSC/Bing/Yandex. | `public/Sitemap.xml`, `public/robots.txt`, new build script, `prerender-routes.txt` | S–M | Discovery of 26 missing en/ru URLs; consistent hreflang. | None. |
| P1-4 | **Grave-stones page content** for "საფლავის ქვაზე ხატვა ფასი": add a visible **price section** (from–to prices for B/W vs colour painting, portrait sizes, materials: marble/granite/basalt/gabbro), process & timeline, photo gallery of real work (with descriptive alts), FAQ (price factors, duration, warranty, regions served), and links to metal-letters / cemetery-decoration / cemetery-accessories. Update title to include price intent (e.g. "საფლავის ქვები და ქვაზე ხატვა — ფასები | რიტუალ სერვისი") and a 140–160-char description. Fix typo "ზომია". | `service-detail.component.html:308-351`, `service-detail.component.ts:191-210`, `language.service.ts:653-654…` (+en/ru) | M | Direct relevance to the top query; more long-tail. | ⚠ Change title **once**, keep URL `/services/grave-stones/` unchanged; keep the existing H1 wording ("საფლავის ქვები, ქვაზე ხატვა") and existing paragraphs, *add* content rather than replace. Optionally later create child pages (`/services/grave-stones/painting/`, `/…/prices/`) linking from it — don't move the existing URL. |
| P1-5 | **Proper JSON-LD @graph, prerendered**: Organization + 3 FuneralHome branches (with correct addresses, geo, 24/7, phone, `@id`s), Service per service page, BreadcrumbList per page, Product only with real offers, FAQPage where FAQ exists. Localise `name`/`address` per language page. | `seo.service.ts`, page components, remove from `src/index.html:76-258` | M | Local pack / knowledge-panel consistency, rich breadcrumbs. | Verify Jikia street name (Ioseliani vs Iosebiani) and Gldani coordinates. |
| P1-6 | **Crawlable internal links**: convert home/services/products cards, related services/products and footer branches to `<a [routerLink]>` (with slash URLs); make the language switcher render `<a href>` to the equivalent page in each language; give every phone CTA `href="tel:+995557556116"`. Add 2–4 contextual in-copy links per service page. | files in §5.6 | M | Better PageRank flow to services, language discovery, tracking. | None. |
| P1-7 | **Analytics**: keep a single gtag load (remove `setupGoogleAnalytics` or the head snippet) and send `page_view` manually once per navigation with a normalised (slash) `page_location`; track `click_to_call` for **all** call buttons (use a directive/shared handler, include FAB) and mark it a key event; add **WhatsApp** (`https://wa.me/995557556116`) CTA + `click_whatsapp` event; add GSC verification meta if not DNS-verified. | `src/index.html:260-267`, `app.component.ts:131-184`, `floating-action-buttons.component.*` | S | Accurate conversion data (currently FAB calls are invisible, pageviews doubled). | Historical GA numbers will drop (they were doubled) — annotate the date. |
| P1-8 | **Per-language titles/descriptions** for About (none today), Products (Georgian on en/ru), Locations (Georgian on en/ru); translate the hardcoded Georgian copy blocks used on en/ru pages; lengthen product descriptions (30–60 chars → 140–160). | `about.component.ts`, `products.component.ts:111-119`, `locations.component.ts:461-469`, `services.component.html:68-129` | S–M | en/ru pages become indexable for their languages. | None. |
| P1-9 | **Fact consistency**: choose one experience figure (15 vs 20 years) and founding year; delete the "Petrov family 1995" boilerplate; fix "საბურთალო" label for the Jikia branch; fix typos listed in §5.3. | `language.service.ts` (lines in §5.3), `locations.component.html:45`, `app.routes.ts:205-206`, `services.component.html:106`, `products.component.html:269` | S | Trust/E-E-A-T, NAP consistency. | None. |
| P1-10 | **Font & CSS weight**: drop Open Sans and Playwrite IN, reduce Noto Sans Georgian to the 2–3 weights used, self-host + preload the Georgian regular woff2 (Georgian subset only); replace Font Awesome CDN with ~20 inline SVG icons (or a subset kit). | `src/index.html:9-17`, templates using `fa-*` | M | −300 KB third-party, removes render-blocking CSS (~0.6 s FCP lab). | Visual regression check for icons. |
| P1-11 | **Cache & compression headers**: add `ExpiresByType image/webp`, `font/woff2`, `image/x-icon`; `Cache-Control: public, max-age=31536000, immutable` for hashed `*.js/*.css`; `Cache-Control: no-cache` for HTML; deflate `image/svg+xml`; enable brotli if host supports `mod_brotli`; add www→non-www 301. Remove `public/backup.htaccess` and `public/backup.config` from deployment. | `public/.htaccess`, `public/backup.*` | S | Repeat-visit speed, smaller transfers. | Test the www redirect doesn't loop; keep existing HTTPS rule. |

### P2 — later (architecture & scale)

| # | Change | Files | Effort | Impact | Risks |
|---|---|---|---|---|---|
| P2-1 | Lazy-load routes (`loadComponent`) and split translations per language (JSON files loaded per route / inlined at prerender) — removes ka+en+ru copy from the initial bundle. | `app.routes.ts`, `language.service.ts` | M–L | main.js 1.19 MB → est. <400 KB; better INP/TBT. | Regression testing of all 60 routes. |
| P2-2 | Data-driven content model (JSON/Markdown per page & language) + one generic page component + build script that generates `prerender-routes.txt` and `sitemap.xml`; enables blog/guides ("როგორ მოვამზადოთ დაკრძალვა", price guides, cemetery guides for Tbilisi) and grave-stones sub-pages. | `src/app/pages/*`, new `src/content/` | L | Scalable long-tail growth. | Keep all current URLs; only add new ones. |
| P2-3 | Remove dead code & deps: `src/server.ts`, `routes.txt`, `express`, `@types/express`, `swiper`, `@angular/animations`/`provideAnimations`, unused SEO helpers in `language.service.ts:2049-2229` and `seo.service.ts:285-321`; tighten budgets in `angular.json:48-53` (e.g. warn at 500 kB). | as listed | S | Smaller bundle, less confusion. | None. |
| P2-4 | Make `TranslatePipe` pure/signal-based; drop template method calls. | `pipes/translate.pipe.ts`, components | M | INP. | — |
| P2-5 | Proper OG images per page (1200×630 hero crops), `og:locale` + alternates. | `seo.service.ts` | S | Social CTR. | — |
| P2-6 | Consider adding `width/height` + `NgOptimizedImage` everywhere, AVIF variants, convert mourning-hall JPEGs to WebP/AVIF. | templates, `public/images` | M | Image weight. | Keep old URLs. |
| P2-7 | Locations page: add static branch details (address, hours, phone, directions link, static map image) in HTML; load Google Maps on interaction; remove the duplicate Maps loader. | `locations.component.*`, `src/index.html:70-74` | M | Local relevance; less JS. | — |
| P2-8 | Image file naming clean-up only for **new** images (descriptive transliterated names, consistent spelling). | — | S | Minor. | ⚠ Don't rename existing indexed image URLs without 301s. |

### Things that must NOT break current rankings (checklist for every deploy)
1. **Keep every existing URL serving 200 at the trailing-slash form** (`/services/grave-stones/`, `/ru/services/grave-stones/`, etc.). No slug changes (e.g. don't rename `grave-preparation` even though the title says "excavation"; don't move `/services/grave-stones/` under a new parent).
2. Canonicals must point to **the slash URL of the page itself** — never to home, never to no-slash.
3. Before enabling real 404s (P0-7), crawl/export all URLs with impressions in GSC and confirm 200s on staging; add 301s for any legacy paths (`/ka`, `/ka/*`, old site URLs).
4. Change titles of top pages at most once and not in the same deploy as large content/markup removal, so effects can be attributed.
5. Don't rename image files that receive Google Images traffic.
6. After deploy: URL Inspection (rendered HTML) for `/`, `/services/grave-stones/`, `/ru/`, `/ru/services/grave-stones/`, `/products/coffins/`; re-submit sitemap; watch GSC Pages → "Duplicate, Google chose different canonical" and "Soft 404" for 4 weeks; compare GA4 after the de-duplication date.
