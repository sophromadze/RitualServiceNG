# Deploy notes — ritualservice.ge SEO work

The work is split into commits on branch `seo-fixes` that are **deployed separately**:

| Deploy | Commit (message) | What | When |
|---|---|---|---|
| 1 | **`1cb5cd6` "Phase 1b: follow-up fixes"** (its parent `7cc0751` is "SEO Phase 1: technical fixes") | rendering/LCP, canonical, hreflang, lang, structured data, phone, 404 + redirects, sitemap, analytics, deploy hygiene | first |
| 2 | "SEO Phase 2: remove hidden keyword text, one H1 per page" (= branch head) | removes hidden keyword text, one H1 per page | **2–4 weeks after deploy 1**, once Search Console looks stable |

**Deploy 1 is built from the Phase 1b commit, NOT from the branch head** (the head also contains Phase 2):
```bash
git log --oneline seo-fixes          # find the hash of "Phase 1b: follow-up fixes"
git checkout 1cb5cd6                 # Phase 1b; detached HEAD is fine for building
npm ci && npm run build && npm run verify:seo && npm run check:urls
git checkout seo-fixes               # back to the branch afterwards
```

No URL, slug or trailing-slash format changes. Titles/descriptions are unchanged except, in Phase 1b,
the `/en/about/` and `/ru/about/` titles, the en/ru 404 page titles and a typo fix (Cyrillic "е") in the
`/products/` description (same text on `/en/products/`, `/ru/products/`). `npm run verify:seo` compares
every page's title/description with `scripts/seo-baseline.json`.

---

## Phase 1

### 1. Before deploying (local)

1. **Export Search Console URLs** (strongly recommended — the URL safety check uses it):
   Search Console → *Performance* → *Search results* → date range **Last 16 months** → tab **Pages** →
   *Export* → *Download CSV*. From the zip, take `Pages.csv` (or the "Top pages" table), rename it to
   **`gsc-pages.csv`** and put it in the repo root (first column = full URL). Do not commit it if you'd
   rather keep it private.
2. Build and verify:
   ```bash
   npm ci
   npm run build            # regenerates public/sitemap.xml first (prebuild), then prerenders 63 pages
   npm run verify:seo       # must end with "verify-seo: all checks passed."
   npm run check:urls       # must end with "All URLs resolve to prerendered pages."
   ```
   If `check:urls` reports a Search Console URL as `FAIL 404 … -> propose 301 to …`, **do not deploy**:
   add a 301 for it in `public/.htaccess` (example below), rebuild, re-run the check.
   ```apache
   RewriteRule ^old/path/?$ /services/grave-stones/ [L,R=301]
   ```

### 2. Deploy

Upload the **contents** of `dist/ritual-service-ng/browser/` to the web root, replacing the old files
(including the hidden file **`.htaccess`**). New folders that must be uploaded: `fonts/`, `images/r/`, `images/og/`, `images/map/`,
`404/`, `en/404/`, `ru/404/`.

Delete from the server if present (no longer produced by the build, must not be public):
- `/Sitemap.xml` (capital S — replaced by `/sitemap.xml`)
- `/backup.htaccess`, `/backup.config` (old server configs; the build now excludes them via
  `angular.json` → assets `ignore`, and `.htaccess` denies `backup*`, `*.config`, `*.bak`, `*.log`, dotfiles)

### 3. Server configuration (Apache — `public/.htaccess`, already in the repo)

The site is served by Apache (static files + `.htaccess`); there is no Node server in production.
Phase 1 changes to `.htaccess`:

| Change | Why |
|---|---|
| **Removed** the catch-all `RewriteRule . /index.html` | It served the home page with **HTTP 200** for every unknown URL (soft 404s). All real pages are prerendered files, so the fallback is not needed. |
| `ErrorDocument 404 /404/index.html` (+ `/en/404/`, `/ru/404/` via `<If>`) | Real **HTTP 404** with a localized 404 page (noindex). |
| `/ka`, `/ka/` → `/` and `/ka/<path>` → `/<path>` (301, query string kept) | Georgian has no `/ka/` prefix; Search Console shows `/ka/...` URLs with clicks (old site + old hreflang bug). |
| 301s for legacy URLs from the Search Console export (old slugs such as `services/dressing`, `services/katafalka`, `products/hearse`, `.../funeral-planning`, and `/karvices`-style URLs from the old hreflang bug) | They used to show the home page with HTTP 200; they now redirect to the equivalent current page instead of becoming 404s. **Owner review:** `services/colored-photo` → grave-stones and `services/agent-service` → services overview have no exact equivalent. |
| Deny `backup*`, `*.config`, `*.bak`, `*.log`, … and dotfiles/dot-directories (except `/.well-known/`) | defense in depth (403) |
| Brotli (if `mod_brotli` exists), deflate for SVG/JSON | compression |
| Expires/Cache-Control for webp/avif/woff2/ico, `no-cache` for HTML, `immutable` for hashed JS/CSS | caching |

Unchanged: HTTPS redirect, `DirectoryIndex`, Apache's default `DirectorySlash` (so `/services/grave-stones`
still 301-redirects to `/services/grave-stones/` exactly as before). The only redirects added are the `/ka`
and legacy-URL 301s above; `npm run check:urls` evaluates the built `.htaccess` rules hop by hop and
requires every Search Console URL (from `gsc-pages.csv`) to end on a real page.

Host requirements: Apache 2.4 with `AllowOverride` permitting `FileInfo` (for `ErrorDocument`/`<If>`) and
`Indexes`; `mod_rewrite`; `mod_headers` and `mod_expires` recommended.

If the site is ever moved to **nginx**, the equivalent is (nginx keeps the query string on `rewrite`
by default):
```nginx
# never serve backups/configs/logs/dotfiles (except /.well-known/)
location ~* (^|/)(backup[^/]*|[^/]+\.(config|bak|old|orig|log|tmp|env|ini|sql))$ { return 403; }
location ~ /\.(?!well-known(/|$)) { return 403; }

# /ka prefix -> Georgian URL without prefix (trailing slash kept)
rewrite ^/ka/?$ / permanent;
rewrite ^/ka/(.+)$ /$1 permanent;

# old hreflang-bug URLs
rewrite ^/karvices(.*)$ /services$1 permanent;
rewrite ^/(en|ru)rvices(.*)$ /$1/services$2 permanent;
rewrite ^/kaoducts(.*)$ /products$1 permanent;
rewrite ^/(en|ru)oducts(.*)$ /$1/products$2 permanent;
rewrite ^/kacations/?$ /locations/ permanent;
rewrite ^/(en|ru)cations/?$ /$1/locations/ permanent;
rewrite ^/kaout/?$ /about/ permanent;
rewrite ^/(en|ru)out/?$ /$1/about/ permanent;
rewrite ^/kaang=.*$ / permanent;
rewrite ^/(en|ru)ang=.*$ /$1/ permanent;

# old site URLs
rewrite ^/funeral-planning/?$ / permanent;
rewrite ^/(.+?)/(?:(?:en|ru)/)?funeral-planning/?$ /$1/ permanent;
rewrite ^/((?:en|ru)/)?services/(?:dressing|embalming)(?:/.*)?$ /$1services/embalming-dressing/ permanent;
rewrite ^/((?:en|ru)/)?services/grave-decoration(?:/.*)?$ /$1services/cemetery-decoration/ permanent;
rewrite ^/((?:en|ru)/)?services/banquet-hall(?:/.*)?$ /$1services/hall/ permanent;
rewrite ^/((?:en|ru)/)?services/katafalka(?:/.*)?$ /$1services/hearse/ permanent;
rewrite ^/((?:en|ru)/)?products/hearse(?:/.*)?$ /$1services/hearse/ permanent;
rewrite ^/((?:en|ru)/)?services/(?:qvaze-xatva|stone-engraving|colored-photo)(?:/.*)?$ /$1services/grave-stones/ permanent;
rewrite ^/((?:en|ru)/)?services/agent-service(?:/.*)?$ /$1services/ permanent;

# prerendered pages; real 404s with the localized 404 page
location / { try_files $uri $uri/index.html $uri/ =404; }
error_page 404 /404/index.html;
location ^~ /en/ { try_files $uri $uri/index.html $uri/ =404; error_page 404 /en/404/index.html; }
location ^~ /ru/ { try_files $uri $uri/index.html $uri/ =404; error_page 404 /ru/404/index.html; }
```
(With nginx, confirm that `/services/grave-stones` still 301-redirects to `/services/grave-stones/` like
Apache's DirectorySlash, then re-run the curl checks below.)

### 4. GA4 settings (required, in the GA4 admin UI)

1. **Admin → Data streams → (web stream) → Enhanced measurement → ⚙ → Page views →
   "Page changes based on browser history events": turn OFF.**
   The site now sends exactly one `page_view` per route view itself (first load included). Leaving this
   on would count every in-site navigation twice.
2. **Admin → Events** (or *Key events*): once `phone_call_click` has appeared (after the first call
   click), **mark `phone_call_click` as a key event**.
3. Optional: **Admin → Custom definitions → Create custom dimension** (event scope) for
   `link_location` (header / footer / floating / body / locations) and `page_language` (ka / en / ru).
4. Annotate the deploy date: page views will drop because the old setup counted the first page view twice.

### 5. Post-deploy checks (copy-paste)

```bash
SITE=https://ritualservice.ge

# Status codes: 5 known pages -> 200, fake URL -> 404, /ka -> 301
for u in / /services/grave-stones/ /ru/ /ru/services/grave-stones/ /products/coffins/ /this-page-does-not-exist-12345/; do
  printf '%-40s %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' "$SITE$u")"
done
curl -sI "$SITE/ka" | grep -iE '^HTTP|^location'                       # 301 -> /
curl -sI "$SITE/ka/services/grave-stones/?x=1" | grep -iE '^HTTP|^location'   # 301 -> /services/grave-stones/?x=1
curl -sI "$SITE/services/dressing/" | grep -iE '^HTTP|^location'       # 301 -> /services/embalming-dressing/
curl -s -o /dev/null -w '%{http_code}\n' "$SITE/backup.htaccess"        # 403 or 404, never 200
curl -s -o /dev/null -w '%{http_code}\n' "$SITE/.htaccess"              # 403
curl -sI "$SITE/services/grave-stones" | grep -iE '^HTTP|^location'    # 301 -> /services/grave-stones/ (unchanged)

# Localized 404 page is served for unknown URLs
curl -s "$SITE/ru/nope-12345/" | grep -o 'Страница не найдена'
curl -s "$SITE/nope-12345/"    | grep -o 'გვერდი ვერ მოიძებნა'

# Canonical / hreflang / lang in the RAW HTML (no JavaScript)
for u in / /services/grave-stones/ /ru/ /ru/services/grave-stones/ /en/products/coffins/; do
  echo "== $u"
  curl -s "$SITE$u" | grep -oE '<html[^>]*>|<link rel="canonical"[^>]*>|<link rel="alternate" hreflang="[^"]*"[^>]*>'
done
# expected for /ru/services/grave-stones/:
#   <html lang="ru" ...>
#   canonical  https://ritualservice.ge/ru/services/grave-stones/
#   ka -> /services/grave-stones/, en -> /en/services/grave-stones/, ru -> /ru/services/grave-stones/, x-default -> /services/grave-stones/

# Structured data present and valid JSON (requires jq)
curl -s "$SITE/" | grep -oE '<script type="application/ld\+json"[^>]*>[^<]*' | sed 's/<script[^>]*>//' | jq -r '."@type"'

# Sitemap: 60 URLs, robots points to it
curl -s "$SITE/sitemap.xml" | grep -c '<loc>'
curl -s "$SITE/robots.txt" | grep -i sitemap

# Compression (look for content-encoding: br or gzip)
curl -sI -H 'Accept-Encoding: br, gzip' "$SITE/services/grave-stones/" | grep -iE 'content-encoding|cache-control'
MAINJS=$(curl -s "$SITE/" | grep -oE 'main-[A-Z0-9]+\.js' | head -1)
curl -sI -H 'Accept-Encoding: br, gzip' "$SITE/$MAINJS" | grep -iE 'content-encoding|cache-control|expires'

# Cache headers for new assets
# (hashed image variants and fonts: "public, max-age=31536000, immutable"; HTML: "no-cache")
VARIANT=$(curl -s "$SITE/" | grep -oE '/images/r/[^" ]+\.avif' | head -1)
curl -sI "$SITE$VARIANT" | grep -iE 'content-type|cache-control|expires'
curl -sI "$SITE/fonts/rs-sans-400-geo.woff2" | grep -iE 'content-type|cache-control|expires'
curl -sI "$SITE/" | grep -iE 'cache-control'
```

Also open `https://ritualservice.ge/services/grave-stones/` on a phone: the page must appear immediately
(no blank screen / no loading spinner), the address bar keeps the trailing slash.

### 6. Search Console (same day)

1. **Sitemaps** → remove the old `Sitemap.xml` entry if listed → submit **`https://ritualservice.ge/sitemap.xml`**.
2. **URL Inspection** → *Test live URL* → check *rendered HTML* shows the correct canonical → **Request indexing** for:
   - `https://ritualservice.ge/`
   - `https://ritualservice.ge/services/grave-stones/`
   - `https://ritualservice.ge/ru/`
3. Bing Webmaster Tools / Yandex Webmaster: resubmit the sitemap.
4. Watch for 2–4 weeks: *Pages* report (look for "Duplicate, Google chose different canonical" going down,
   no new "Not found (404)" for URLs that had clicks), *Core Web Vitals* (mobile), *Enhancements →
   Breadcrumbs*, Performance clicks for `/services/grave-stones/`.
   Rich Results Test for `/services/grave-stones/` and `/` should show Breadcrumbs / Local business with no errors.

### Rollback
Re-upload the previous `browser/` folder (including its `.htaccess`). No database or server state is involved.

---

## Phase 2 (2–4 weeks after deploying Phase 1b `1cb5cd6`)

Build Phase 2 from the branch head (`git checkout seo-fixes`).

Deploy only when, after Phase 1, Search Console shows no ranking/indexing regressions for the top
pages (especially `/services/grave-stones/`) and the Phase 1 canonicals have been picked up
(URL Inspection → "User-declared canonical" = "Google-selected canonical").

What changes: all hidden keyword text is removed (≈ 26 000 hidden words across 63 pages,
380–680 per page); every page has exactly one `<h1>` (the visible page heading); the decorative
"funeral bureau" line above the heading on service/product pages is now a `<p>` with identical
styling; on `/locations/` the existing visible heading became the `<h1>`; keyword-stuffed `alt`
texts on the services/products grids now contain only the title; a Cyrillic "е" inside the Latin
word "macivrebi" was corrected. **Visible word count is identical on every page before and after**,
titles/descriptions/URLs unchanged (both enforced by `npm run verify:seo`).

Steps: same as Phase 1 sections 1, 2 and 5 (`npm run build`, `npm run verify:seo`,
`npm run check:urls`, upload `browser/`, run the curl checks). No server-config or GA4 changes.
Then in Search Console request indexing for `/`, `/services/grave-stones/`, `/ru/` again and watch
the Performance report for 2–4 weeks.

---

## Notes for maintainers

- **Years of experience - yearly rebuild required.** The number is computed as
  `current year - foundingYear` (`foundingYear: 2011` in `src/app/data/site-config.ts`; 2026 -> 15).
  Prerendered HTML gets the number **at build time**, so **rebuild and redeploy every January**.
  `npm run verify:seo` fails if the built pages show a different number.
- **Phone, founding year, Facebook URL:** `src/app/data/site-config.ts`. **Branches/addresses/coordinates:**
  `src/app/data/locations.ts`. **Prices:** `src/app/data/coffins.ts` (pages with prices: `data/prices.ts`).
  Page texts, meta descriptions ({FROM_PRICE}), JSON-LD and llms.txt all read these files.
- **New page?** Add it to `PAGES` in `src/app/data/site-structure.ts` and its content file to
  `src/app/content/`. `npm run build` regenerates `prerender-routes.txt`, `routes.txt`,
  `public/sitemap.xml`, `public/robots.txt`, the redirect block of `public/.htaccess` (prebuild) and
  `llms.txt` in the build output (postbuild). Sitemap `<lastmod>` = date of the last git commit of the
  page's content file (`pageSources()` in `scripts/generate-routes.mjs`). After an approved
  title/description change run `node scripts/verify-seo.mjs --update-baseline`.
- **404s:** there is no index.html fallback. Unknown page URLs get HTTP 404 with the localized
  prerendered 404 page; URLs with a file extension and everything under `/.well-known/` get a plain 404
  (no HTML a client would try to parse, e.g. Lighthouse's `/.well-known/ard.json`).
- **New/changed images:** put the original in `public/images/`; `npm run build` generates the hashed
  AVIF/WebP variants (`prebuild`, needs the `sharp` devDependency). Commit the generated files
  (`public/images/r/`, `public/images/og/`, `src/app/shared/image-manifest.ts`). A replaced photo gets
  new URLs, so the year-long `immutable` cache never serves the old one. Never change a self-hosted
  font file under the same name: fonts are cached as immutable too (give a changed font a new name).
