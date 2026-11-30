# RESTRUCTURE-REPORT (draft - Phase 1 audit)

> Draft written during the audit (§11 phase 1). The final report replaces this file at the end.

## 1. Local code vs. RESTRUCTURE.md §1 (GitHub state)

Branch `seo-fixes`, 3 local commits after "SSR to SSG" (b2e4290):
`7cc0751` SEO Phase 1, `1cb5cd6` Phase 1b, `579064e` SEO Phase 2. Untracked: `RESTRUCTURE.md`, `gsc-pages.csv`.

| §1 says | Local reality (wins) |
|---|---|
| `public/.htaccess` = HTTPS + SPA fallback `RewriteRule . /index.html` | **No SPA fallback.** Every page is a prerendered `/<path>/index.html`; unknown URLs return a real 404 (`ErrorDocument 404 /404/index.html`, localized for /en, /ru). There is a block of legacy 301s (GSC URLs, `/ka/`, hreflang-bug paths, old slugs). |
| `public/Sitemap.xml`, hand-written | `public/sitemap.xml` (lower case) **generated** by `scripts/generate-sitemap.mjs` (prebuild) from `prerender-routes.txt`; no `<lastmod>` on purpose. |
| `routes.txt` exists | Still exists but is not used by anything (angular.json uses `prerender-routes.txt`). |
| Phone hardcoded ~26 times | Already one source: `src/app/shared/site.ts` (`PHONE_DISPLAY/TEL/E164`). Only hardcoded leftovers: Facebook URL in `breadcrumb.component.html`, coordinates in `locations.component.html` (`data-lat/lng`), domain in `index.html` OG/Twitter tags. |
| Years "20" / "2004" in texts | Already computed: `FOUNDING_YEAR = 2004` in `site.ts`, all texts use `${Y}` / `ruYears()`. Only the constant has to change (to 2011, confirmed). |
| SEO service: FuneralHome with 3 addresses + `OfferCatalog` | FuneralHome with 3 branches, **no geo** (deliberately: "unverified coordinates"), **no OfferCatalog**, `Service` + `BreadcrumbList` on service pages, `BreadcrumbList` on products. `verify-seo` fails on `"geo"` and on any `Product`. |
| ka routes have `data.title/...` | Only home/services read route data (ka only); every other page sets its own title from translations (`"<title> - რიტუალ სერვისი"`). |
| Jikia branch: `saburtalo_*` keys | Confirmed: `saburtalo_address`, `locations.saburtalo_title` ("საბურთალო", shown in breadcrumbs for `#jiqia`), `jiqia` (footer/locations ids), `jikia` (branch id in site.ts). Visible label is "ჯიქია" everywhere except that breadcrumb fallback. |
| `build-deploy.sh` | Not present locally (package.json still references it). `DEPLOY_NOTES.md` documents manual deploy; it does not delete stale prerender folders. |

## 2. Local SEO work that must be preserved (inventory)

- Trailing-slash URLs everywhere (`TrailingSlashUrlSerializer`), self-referencing absolute canonical, hreflang ka/en/ru + x-default, `<html lang>` set during prerender (`SeoService.applyRouteHead`).
- `noindex` + no canonical on 404 pages; real HTTP 404 via `ErrorDocument`.
- LCP: hero `<picture>` (AVIF/WebP srcset from `image-manifest.ts`), per-page `<link rel=preload>`, lazy/sized other images, self-hosted fonts.
- JSON-LD: FuneralHome (3 branches, no geo), Service + BreadcrumbList on `/services/*`, BreadcrumbList on `/products/*`, no rating/review.
- One H1 per page, no hidden keyword text (Phase 2), no em dash in Georgian UI text, no mixed-script tokens.
- Legacy 301s in `.htaccess` (GSC export), `/ka/` → `/`.
- GA4 page_view per route, phone-click tracking.
- `scripts/verify-seo.mjs`, `scripts/check-urls.mjs`, `scripts/seo-baseline.json` (title/description freeze), `DEPLOY_NOTES.md`.
- Visible "SEO" text blocks still on the site (they are visible copy, not hidden): bottom section on every service page (why us + branches), keyword section on `/services`.

## 3. Baseline

`npm run build` → 63 prerendered routes, no warnings; `verify-seo` and `check-urls` (178 GSC URLs) pass.
