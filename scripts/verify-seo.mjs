#!/usr/bin/env node
/**
 * SEO verification of the production build output (prerendered HTML).
 *
 *   npm run build && node scripts/verify-seo.mjs [path/to/browser-dir]
 *
 * Fails (exit 1) if any check fails. Checks, for every prerendered page:
 *  - exactly one canonical, absolute, self-referencing, trailing slash
 *    (none on 404 pages, which must be noindex)
 *  - <html lang> = ka / en / ru
 *  - hreflang set = ka, en, ru, x-default(-> ka), correct URLs, no duplicates
 *  - no "/karvices"-style or "/ka/" paths
 *  - no raw translation keys, no "555 755", no "works!"
 *  - exactly one JSON-LD <script id="ld-json"> (an @graph with the
 *    FuneralHome; BreadcrumbList on every page but home and 404); it parses; no aggregateRating / review; every Product
 *    (anywhere, nested too) has name + description + offers + an absolute
 *    https image that exists in the build and is not a hashed file name;
 *    geo only = branch coordinates of src/app/data/locations.ts;
 *    Offer / AggregateOffer / priceSpecification: numeric prices + GEL
 *  - <title> and meta description identical to scripts/seo-baseline.json
 *    (the pre-change site) - titles/descriptions must not change
 *  - (Phase 2) exactly one <h1>; no hidden-text blocks (hidden-SEO classes,
 *    inline display:none/visibility:hidden with text, or text inside elements
 *    whose CSS moves them off-screen / clips them / makes them tiny);
 *    no mixed-script keyword tokens (e.g. "damkrძალავი", Cyrillic "е" in Latin)
 * and that the sitemap lists exactly the indexable pages.
 *
 *   --report   also print the visible word count per page
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

// Phase 1b: years-of-experience rule, Georgian text detection
// (2026-11 restructure: the founding year lives in src/app/data/site-config.ts)
const FOUNDING_YEAR = Number((readFileSync(new URL('../src/app/data/site-config.ts', import.meta.url), 'utf8')
  .match(/foundingYear: (\d{4}),/) || [])[1]);
const PHONE_DISPLAY = (readFileSync(new URL('../src/app/data/site-config.ts', import.meta.url), 'utf8')
  .match(/display: '([^']+)'/) || [])[1];
const EXPECTED_YEARS = new Date().getFullYear() - FOUNDING_YEAR;
const GEORGIAN_RE = /[Ⴀ-ჿᲐ-Ჿ]/;
// Files that must never be published (backups, server configs, logs, dotfiles except .htaccess)
const FORBIDDEN_FILE_RE = /(^|[\\/])(backup[^\\/]*|[^\\/]+\.(config|bak|old|orig|log|tmp|env|ini|sql)|\.(?!htaccess$)[^\\/]+)$/i;
import { ROOT, LANGS, absoluteUrl, indexablePages, isErrorPage, pageFile, prerenderRoutes, splitRoute } from './site-routes.mjs';

const args = process.argv.slice(2);
const REPORT = args.includes('--report');
// --update-baseline: write the current titles/descriptions to seo-baseline.json
// (only after a deliberate title/description change) and print what changed.
const UPDATE_BASELINE = args.includes('--update-baseline');
const newBaseline = {};
const baselineChanges = [];
const browserDir = args.find((a) => !a.startsWith('--')) || join(ROOT, 'dist', 'ritual-service-ng', 'browser');
if (!existsSync(join(browserDir, 'index.html'))) {
  console.error(`Build output not found in ${browserDir}. Run "npm run build" first.`);
  process.exit(2);
}

const baselinePath = join(ROOT, 'scripts', 'seo-baseline.json');
// Branch coordinates (the only allowed JSON-LD geo values).
const BRANCH_COORDS = new Set([...readFileSync(join(ROOT, 'src', 'app', 'data', 'locations.ts'), 'utf8')
  .matchAll(/lat: ([\d.-]+),\s*lng: ([\d.-]+)/g)].map((m) => `${Number(m[1])},${Number(m[2])}`));
const indexablePaths = new Set(indexablePages().map((p) => p.path));
const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : null;

const decode = (s) => s
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return m ? decode(m[1]) : null;
};

/** Visible text (incl. alt/title/aria-label) without scripts/styles/comments. */
export function visibleText(html) {
  const body = html.slice(html.search(/<body[\s>]/i));
  const attrs = [...body.matchAll(/\s(?:alt|title|aria-label|placeholder)="([^"]*)"/gi)].map((m) => m[1]);
  const text = body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode(`${text} ${attrs.join(' ')}`).replace(/\s+/g, ' ');
}

const KEY_PREFIXES = ['services', 'locations', 'products', 'home', 'about', 'header', 'footer', 'nav', 'common',
  'cta', 'seo', 'why_choose', 'why_choose_ritual', 'what_makes_us', 'ritual_service', 'funeral_planning', 'loader',
  'contact', 'breadcrumb', 'funeral_bureau'];
const RAW_KEY_RE = new RegExp(`\\b(?:${KEY_PREFIXES.join('|')})\\.[a-z0-9_]+(?:\\.[a-z0-9_]+)*\\b`, 'g');

/** Every object node of a JSON-LD value (incl. @graph and nested items). */
function* ldNodes(v) {
  if (Array.isArray(v)) { for (const x of v) yield* ldNodes(x); return; }
  if (!v || typeof v !== 'object') return;
  yield v;
  for (const x of Object.values(v)) yield* ldNodes(x);
}

let failures = 0;
const wordReport = [];
const fail = (route, msg) => { failures++; console.log(`FAIL ${route}: ${msg}`); };

const routes = prerenderRoutes();
for (const route of routes) {
  const file = pageFile(browserDir, route);
  if (!existsSync(file)) { fail(route, `missing ${file}`); continue; }
  const html = readFileSync(file, 'utf8');
  const head = html.slice(0, html.search(/<\/head>/i));
  const { lang, path } = splitRoute(route);
  const errorPage = isErrorPage(route);

  // lang
  const htmlLang = attr(html.match(/<html[^>]*>/i)?.[0] || '', 'lang');
  if (htmlLang !== lang) fail(route, `html lang="${htmlLang}", expected "${lang}"`);

  // canonical
  const canon = [...head.matchAll(/<link[^>]+rel="canonical"[^>]*>/gi)].map((m) => attr(m[0], 'href'));
  const robots = [...head.matchAll(/<meta[^>]+name="robots"[^>]*>/gi)].map((m) => attr(m[0], 'content'));
  if (errorPage) {
    if (canon.length) fail(route, `404 page must not have a canonical (${canon.join(', ')})`);
    if (robots.length !== 1 || !/noindex/.test(robots[0])) fail(route, `404 page must be noindex (robots=${robots.join('|')})`);
  } else {
    const expected = absoluteUrl(lang, path);
    if (canon.length !== 1) fail(route, `expected 1 canonical, found ${canon.length}`);
    else if (canon[0] !== expected) fail(route, `canonical ${canon[0]} != ${expected}`);
    if (robots.length !== 1 || /noindex/.test(robots[0])) fail(route, `robots must be index (robots=${robots.join('|')})`);
  }

  // hreflang
  const alts = [...head.matchAll(/<link[^>]+hreflang="[^"]*"[^>]*>/gi)].map((m) => [attr(m[0], 'hreflang'), attr(m[0], 'href')]);
  if (errorPage) {
    if (alts.length) fail(route, '404 page must not have hreflang');
  } else {
    const want = [...LANGS.map((l) => [l, absoluteUrl(l, path)]), ['x-default', absoluteUrl('ka', path)]];
    const got = alts.map(([l, h]) => `${l} ${h}`).sort().join('\n');
    const exp = want.map(([l, h]) => `${l} ${h}`).sort().join('\n');
    if (got !== exp) fail(route, `hreflang mismatch:\n  got:\n    ${got.replace(/\n/g, '\n    ')}\n  expected:\n    ${exp.replace(/\n/g, '\n    ')}`);
  }

  // bad paths anywhere in the document
  for (const bad of ['/karvices', '/enrvices', '/rurvices', 'ritualservice.gervices', 'ritualservice.ge/ka/', 'ritualservice.ge/ka"']) {
    if (html.includes(bad)) fail(route, `contains "${bad}"`);
  }

  // visible text checks
  const text = visibleText(html);
  const keys = [...new Set(text.match(RAW_KEY_RE) || [])];
  if (keys.length) fail(route, `raw translation keys: ${keys.join(', ')}`);
  // wrong number variant "+(995) 555 755 61 16" (the correct one is +995 557 55 61 16)
  if (/555[\s-]+755|\(995\)\s*555/.test(html)) fail(route, 'contains wrong phone "555 755"');
  if (/works!/.test(text)) fail(route, 'contains "works!" placeholder');

  // ---- Phase 2: headings & hidden text -------------------------------------
  const body = html.slice(html.search(/<body[\s>]/i));
  const h1Count = (body.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) fail(route, `expected exactly 1 <h1>, found ${h1Count}`);

  const HIDDEN_CLASS_RE = /class="[^"]*\b(seo-hidden|seo-hidden-content|seo-invisible|seo-headers|seo-keywords|seo-keywords-hidden|keywords-hidden|footer-seo-section|seo-keywords-footer|dropdown-header|mobile-dropdown-header|hero-keywords|service-keywords|product-keywords)\b/;
  const hc = body.match(HIDDEN_CLASS_RE);
  if (hc) fail(route, `hidden-SEO element present (class "${hc[1]}")`);

  for (const m of body.matchAll(/<(\w+)[^>]*style="[^"]*(?:display:\s*none|visibility:\s*hidden)[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi)) {
    if (m[2].replace(/<[^>]+>/g, '').trim()) fail(route, `text inside inline display:none <${m[1]}>`);
  }

  // CSS rules (inlined component/critical CSS) that move content off-screen,
  // clip it or shrink it: any element using such a class must not hold text.
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const hidingClasses = new Set();
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (/left:\s*-\d{3,}px|text-indent:\s*-\d{3,}|clip:\s*rect\(0|font-size:\s*[0-2]px/.test(m[2])) {
      for (const c of m[1].matchAll(/\.([a-zA-Z][\w-]*)/g)) hidingClasses.add(c[1]);
    }
  }
  for (const cls of hidingClasses) {
    const re = new RegExp(`<(\\w+)[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)</\\1>`, 'i');
    const m = body.match(re);
    if (m && m[2].replace(/<[^>]+>/g, '').trim()) fail(route, `text inside off-screen/clipped element ".${cls}"`);
  }

  // mixed-script tokens in visible text (e.g. "damkrძალავი", Latin word with Cyrillic "е")
  const tokens = text.match(/[^\s,.;:()"'«»\-–—!?/|]+/g) || [];
  const mixed = [...new Set(tokens.filter((w) => {
    const geo = /[Ⴀ-ჿᲐ-Ჿ]/.test(w);
    const lat = /[A-Za-z]/.test(w);
    const cyr = /[Ѐ-ӿ]/.test(w);
    return (geo && (lat || cyr)) || (lat && cyr);
  }))];
  if (mixed.length) fail(route, `mixed-script tokens: ${mixed.join(', ')}`);

  if (REPORT) wordReport.push([route, tokens.filter((w) => /[\p{L}\p{N}]/u.test(w)).length]);

  // JSON-LD
  const blocks = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  for (const raw of blocks) {
    let data;
    try { data = JSON.parse(raw); } catch (e) { fail(route, `invalid JSON-LD: ${e.message}`); continue; }
    const s = JSON.stringify(data);
    if (/"aggregateRating"|"review"|"Review"/.test(s)) fail(route, 'JSON-LD contains rating/review');
    // Every node, however deeply nested: Product = merchant listing requirements,
    // Offer / AggregateOffer = numeric prices in GEL.
    for (const node of ldNodes(data)) {
      const types = [].concat(node['@type'] || []);
      if (types.includes('Product')) {
        const label = `Product "${node.name ?? node.sku ?? '?'}"`;
        if (typeof node.name !== 'string' || !node.name.trim()) fail(route, `${label}: missing name`);
        if (typeof node.description !== 'string' || !node.description.trim()) fail(route, `${label}: missing description`);
        if (!node.offers) fail(route, `${label}: missing offers`);
        const imgs = [].concat(node.image || []).map((i) => (typeof i === 'string' ? i : i?.url || i?.contentUrl));
        if (!imgs.length) fail(route, `${label}: missing image`);
        for (const u of imgs) {
          if (typeof u !== 'string' || !u.startsWith('https://ritualservice.ge/')) { fail(route, `${label}: image not an absolute https URL: ${u}`); continue; }
          const rel = decodeURIComponent(u.slice('https://ritualservice.ge/'.length).split(/[?#]/)[0]);
          if (!existsSync(join(browserDir, rel))) fail(route, `${label}: image not in the build: ${u}`);
          // build-hashed names (e.g. -A1B2C3D4.webp, .3f9a1c2e.jpg) change on every rebuild
          if (/[-.]([A-Z0-9]{8,}|(?=[a-f]*\d)[a-f0-9]{8,})\.[a-z0-9]+$/.test(rel)) fail(route, `${label}: hashed image URL: ${u}`);
        }
      }
      if (types.includes('Offer') && 'price' in node && (typeof node.price !== 'number' || node.priceCurrency !== 'GEL')) {
        fail(route, `Offer "${node.name ?? node.sku ?? '?'}": price must be a number in GEL`);
      }
      if (types.includes('AggregateOffer') && (typeof node.lowPrice !== 'number' || node.priceCurrency !== 'GEL'
        || (node.highPrice !== undefined && typeof node.highPrice !== 'number')
        || (node.offerCount !== undefined && !Number.isInteger(node.offerCount)))) {
        fail(route, `invalid AggregateOffer ${JSON.stringify(node)}`);
      }
    }
    // geo: only the branch coordinates from data/locations.ts
    for (const m of s.matchAll(/"latitude":([\d.-]+),"longitude":([\d.-]+)/g)) {
      if (!BRANCH_COORDS.has(`${m[1]},${m[2]}`)) fail(route, `JSON-LD geo ${m[1]},${m[2]} is not a branch from locations.ts`);
    }
    if (/"geo"/.test(s) && !/"latitude"/.test(s)) fail(route, 'JSON-LD geo without coordinates');
    // Offers with prices: numeric, GEL; ranges / starting prices as PriceSpecification.minPrice,
    // prices per day as UnitPriceSpecification with unitCode DAY
    for (const m of s.matchAll(/"priceSpecification":(\{[^}]*\})/g)) {
      const ps = JSON.parse(m[1]);
      const valid = ps['@type'] === 'UnitPriceSpecification'
        ? typeof ps.price === 'number' && ps.unitCode === 'DAY'
        : ps['@type'] === 'PriceSpecification' && typeof ps.minPrice === 'number';
      if (!valid || ps.priceCurrency !== 'GEL') fail(route, `invalid priceSpecification ${m[1]}`);
    }
    // nothing that points at a hidden (TEMP-HIDDEN) or redirected page
    for (const u of s.match(/https:\/\/ritualservice\.ge\/[^"]*/g) || []) {
      const { path: p2 } = splitRoute(u.slice('https://ritualservice.ge'.length).split('#')[0] || '/');
      if (!u.includes('#') && !/\.(png|jpe?g|webp|avif|svg|mp4)$/i.test(u) && !indexablePaths.has(p2)) fail(route, `JSON-LD URL is not a live page: ${u}`);
    }
  }
  // Exactly one JSON-LD script per page, <script id="ld-json">, holding an @graph.
  const ldTags = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>/gi) || [];
  if (ldTags.length !== 1 || !/\bid="ld-json"/.test(ldTags[0] || '')) fail(route, `expected one <script id="ld-json">, found ${ldTags.length}`);
  // Top-level types: the @graph's nodes (or the block itself).
  const types = blocks.flatMap((b) => {
    try { const d = JSON.parse(b); return (d['@graph'] || [d]).map((n) => n['@type']); } catch { return []; }
  });
  if (!types.includes('FuneralHome')) fail(route, 'FuneralHome JSON-LD missing');
  if (!errorPage && path !== '' && !types.includes('BreadcrumbList')) fail(route, `JSON-LD types without BreadcrumbList: ${types.join(',')}`);
  if ((errorPage || path === '') && types.includes('BreadcrumbList')) fail(route, 'BreadcrumbList on a page without breadcrumbs');
  if (!errorPage && /^\/services\/.+/.test(path) && !types.includes('Service')) fail(route, `service page JSON-LD types: ${types.join(',')}`);

  // ---- Phase 1b checks -------------------------------------------------------
  // (1) no em dash inside Georgian UI text (text nodes and alt/title attributes)
  const bodyHtml = html.slice(html.search(/<body[\s>]/i)).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ');
  const segments = [
    ...[...bodyHtml.matchAll(/>([^<]+)</g)].map((m) => m[1]),
    ...[...bodyHtml.matchAll(/\s(?:alt|title|aria-label)="([^"]*)"/gi)].map((m) => m[1]),
  ].map(decode);
  const dashed = segments.filter((t) => t.includes('—') && GEORGIAN_RE.test(t));
  if (dashed.length) fail(route, `em dash in Georgian text: "${dashed[0].trim().slice(0, 80)}"`);

  // (2) years of experience = current year - FOUNDING_YEAR, Georgian "N-წლიანი"
  const yearClaims = [...text.matchAll(/(\d{1,3})(-?)\s?(წლიანი|წელია|[Yy]ears?\b|год[а]?\b|лет\b)/g)];
  for (const [, n, hyphen, unit] of yearClaims) {
    if (Number(n) !== EXPECTED_YEARS) fail(route, `years claim "${n} ${unit}" != ${EXPECTED_YEARS} (${new Date().getFullYear()} - ${FOUNDING_YEAR})`);
    if (unit === 'წლიანი' && !hyphen) fail(route, `Georgian years claim must be "${n}-წლიანი"`);
  }

  // titles / descriptions must not change
  const key = route === '/' ? '/' : route;
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const desc = attr((head.match(/<meta name="description"[^>]*>/i) || [''])[0], 'content');
  newBaseline[key] = { title, description: desc };
  // new/changed descriptions: max 160 characters
  if (!errorPage && desc && desc.length > 160 && baseline?.[key]?.description !== desc) {
    fail(route, `description longer than 160 characters (${desc.length})`);
  }
  if (baseline && baseline[key] && !UPDATE_BASELINE) {
    if (title !== baseline[key].title) fail(route, `title changed:\n  was: ${baseline[key].title}\n  now: ${title}`);
    if (desc !== baseline[key].description) fail(route, `description changed:\n  was: ${baseline[key].description}\n  now: ${desc}`);
  } else if (UPDATE_BASELINE && (!baseline?.[key] || title !== baseline[key].title || desc !== baseline[key].description)) {
    baselineChanges.push([key, baseline?.[key] ?? null, { title, description: desc }]);
  } else if (baseline && !baseline[key]) {
    fail(route, 'page missing from seo-baseline.json (run with --update-baseline after reviewing its title/description)');
  }
}

// no backup/config/log/dot files in the build output
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    const rel = relative(browserDir, full);
    if (FORBIDDEN_FILE_RE.test(rel)) fail('build output', `must not be published: ${rel}`);
    if (entry.isDirectory()) walk(full);
  }
})(browserDir);
if (!Number.isInteger(FOUNDING_YEAR)) fail('site-config.ts', 'foundingYear not found');

// sitemap == indexable pages
const sitemap = readFileSync(join(browserDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = indexablePages();
if (locs.length !== pages.length) fail('sitemap', `${locs.length} URLs, but ${pages.length} indexable pages`);
const pageUrls = new Set(pages.map((p) => p.url));
for (const l of locs) if (!pageUrls.has(l)) fail('sitemap', `unexpected URL ${l}`);
for (const u of pageUrls) if (!locs.includes(u)) fail('sitemap', `missing ${u}`);

// sitemap: valid shape, hreflang alternates + lastmod on every entry
if (!/^<\?xml version="1.0" encoding="UTF-8"\?>/.test(sitemap)) fail('sitemap', 'missing XML declaration');
if (!sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"') || !sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) fail('sitemap', 'namespaces');
for (const u of sitemap.match(/<url>[\s\S]*?<\/url>/g) || []) {
  const loc = (u.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const { path } = splitRoute(loc.slice('https://ritualservice.ge'.length) || '/');
  const alts = [...u.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => `${m[1]} ${m[2]}`).sort().join('|');
  const exp = [...LANGS.map((l) => `${l} ${absoluteUrl(l, path)}`), `x-default ${absoluteUrl('ka', path)}`].sort().join('|');
  if (alts !== exp) fail('sitemap', `hreflang of ${loc}`);
  const lm = (u.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
  if (!lm || !/^\d{4}-\d{2}-\d{2}$/.test(lm)) fail('sitemap', `lastmod of ${loc}: ${lm}`);
}

// robots.txt: sitemap reference, nothing blocked
const robotsTxt = readFileSync(join(browserDir, 'robots.txt'), 'utf8');
if (!robotsTxt.includes('Sitemap: https://ritualservice.ge/sitemap.xml')) fail('robots.txt', 'must reference https://ritualservice.ge/sitemap.xml');
for (const m of robotsTxt.matchAll(/^Disallow:\s*(\S+)/gim)) fail('robots.txt', `blocks ${m[1]}`);

// llms.txt: present, only live pages, phone and founding year from site-config
const llmsPath = join(browserDir, 'llms.txt');
if (!existsSync(llmsPath)) fail('llms.txt', 'missing (postbuild: scripts/generate-llms.mjs)');
else {
  const llms = readFileSync(llmsPath, 'utf8');
  if (!llms.startsWith('# ')) fail('llms.txt', 'must start with an H1');
  for (const u of llms.match(/https:\/\/ritualservice\.ge\/[^\s),]*/g) || []) {
    const { path } = splitRoute(u.slice('https://ritualservice.ge'.length) || '/');
    if (!indexablePaths.has(path)) fail('llms.txt', `not a live page: ${u}`);
  }
  if (!llms.includes(`since ${FOUNDING_YEAR}`)) fail('llms.txt', `founding year ${FOUNDING_YEAR} missing`);
  if (!PHONE_DISPLAY || !llms.includes(PHONE_DISPLAY)) fail('llms.txt', `phone ${PHONE_DISPLAY} missing`);
}

if (UPDATE_BASELINE) {
  for (const k of Object.keys(baseline || {})) {
    if (!(k in newBaseline)) baselineChanges.push([k, baseline[k], null]);
  }
  writeFileSync(baselinePath, JSON.stringify(newBaseline, null, 2) + '\n');
  console.log(`\nseo-baseline.json updated (${baselineChanges.length} change(s)):`);
  for (const [k, was, now] of baselineChanges) {
    console.log(`  ${k}\n    was: ${was ? `${was.title} | ${was.description}` : '(new page)'}\n    now: ${now ? `${now.title} | ${now.description}` : '(removed - 301 redirect)'}`);
  }
}

if (REPORT) {
  console.log('\nVisible words per page:');
  for (const [r, n] of wordReport) console.log(`  ${String(n).padStart(5)}  ${r}`);
}

console.log(`\nChecked ${routes.length} prerendered pages, ${locs.length} sitemap URLs${baseline ? ', titles/descriptions vs baseline' : ''}.`);
if (failures) {
  console.error(`${failures} check(s) failed.`);
  process.exit(1);
}
console.log('verify-seo: all checks passed.');
