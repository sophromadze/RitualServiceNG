# Deploy notes — ritualservice.ge SEO work

The work is split into **two commits that are deployed separately**:

| Phase | Commit | What | When |
|---|---|---|---|
| 1 | "SEO Phase 1: technical fixes" | rendering/LCP, canonical, hreflang, lang, structured data, phone, 404, sitemap, analytics | first |
| 2 | "SEO Phase 2: content cleanup" | removes hidden keyword text, one H1 per page | **2–4 weeks after Phase 1**, once Search Console looks stable |

No URL, slug, trailing-slash format, `<title>` or meta description changes in either phase
(`npm run verify:seo` compares every page's title/description with `scripts/seo-baseline.json`).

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
(including the hidden file **`.htaccess`**). New folders that must be uploaded: `fonts/`, `images/r/`,
`404/`, `en/404/`, `ru/404/`.

Delete from the server if present (no longer produced by the build):
- `/Sitemap.xml` (capital S — replaced by `/sitemap.xml`)

### 3. Server configuration (Apache — `public/.htaccess`, already in the repo)

The site is served by Apache (static files + `.htaccess`); there is no Node server in production.
Phase 1 changes to `.htaccess`:

| Change | Why |
|---|---|
| **Removed** the catch-all `RewriteRule . /index.html` | It served the home page with **HTTP 200** for every unknown URL (soft 404s). All real pages are prerendered files, so the fallback is not needed. |
| `ErrorDocument 404 /404/index.html` (+ `/en/404/`, `/ru/404/` via `<If>`) | Real **HTTP 404** with a localized 404 page (noindex). |
| `RewriteRule ^ka/?$ / [L,R=301]` | `/ka` previously redirected to `/` client-side; it is now a real 301 (otherwise it would become a 404). |
| Brotli (if `mod_brotli` exists), deflate for SVG/JSON | compression |
| Expires/Cache-Control for webp/avif/woff2/ico, `no-cache` for HTML, `immutable` for hashed JS/CSS | caching |

Unchanged: HTTPS redirect, `DirectoryIndex`, Apache's default `DirectorySlash` (so `/services/grave-stones`
still 301-redirects to `/services/grave-stones/` exactly as before). No new redirects were introduced
besides making the existing `/ka` redirect server-side.

Host requirements: Apache 2.4 with `AllowOverride` permitting `FileInfo` (for `ErrorDocument`/`<If>`) and
`Indexes`; `mod_rewrite`; `mod_headers` and `mod_expires` recommended.

**Optional (owner decision):** the old client-side hreflang bug emitted links to non-existent
`/ka/...` URLs on Russian/English pages. If Search Console shows such URLs, add:
```apache
RewriteRule ^ka/(.+)$ /$1 [L,R=301]
```

If the site is ever moved to **nginx**, the equivalent is:
```nginx
location / { try_files $uri $uri/ =404; }
error_page 404 /404/index.html;
location ^~ /en/ { try_files $uri $uri/ =404; error_page 404 /en/404/index.html; }
location ^~ /ru/ { try_files $uri $uri/ =404; error_page 404 /ru/404/index.html; }
location = /ka { return 301 /; }
```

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
curl -sI "$SITE/images/r/qvaze-xatva-640.avif" | grep -iE 'content-type|cache-control|expires'
curl -sI "$SITE/fonts/noto-sans-georgian-georgian.woff2" | grep -iE 'content-type|cache-control|expires'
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

## Notes for maintainers

- **Years of experience** are computed from `FOUNDING_YEAR = 2004` in `src/app/shared/site.ts`
  (2026 → 22). The prerendered pages get the number at build time, so **rebuild and redeploy at least
  once a year** (e.g. in January).
- **Phone, branches, Facebook URL:** single source in `src/app/shared/site.ts`.
- **New page?** Add the route in `src/app/app.routes.ts` (all 3 languages), add it to
  `prerender-routes.txt` and to `PAGE_PATHS` in `src/app/shared/site.ts`. The sitemap is regenerated on
  every `npm run build`; `npm run verify:seo` will fail if anything is out of sync. Add the new page's
  title/description to `scripts/seo-baseline.json` once approved.
- **New/changed images:** add them to `scripts/generate-images.mjs` and run `npm run images:generate`
  (needs the `sharp` devDependency), commit the generated files.
