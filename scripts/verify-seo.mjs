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
 *  - every JSON-LD block parses; no aggregateRating / review / Product
 *  - <title> and meta description identical to scripts/seo-baseline.json
 *    (the pre-change site) - titles/descriptions must not change
 * and that the sitemap lists exactly the indexable pages.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

// Phase 1b: years-of-experience rule, Georgian text detection
const FOUNDING_YEAR = Number((readFileSync(new URL('../src/app/shared/site.ts', import.meta.url), 'utf8')
  .match(/export const FOUNDING_YEAR = (\d{4});/) || [])[1]);
const EXPECTED_YEARS = new Date().getFullYear() - FOUNDING_YEAR;
const GEORGIAN_RE = /[Ⴀ-ჿᲐ-Ჿ]/;
// Files that must never be published (backups, server configs, logs, dotfiles except .htaccess)
const FORBIDDEN_FILE_RE = /(^|[\\/])(backup[^\\/]*|[^\\/]+\.(config|bak|old|orig|log|tmp|env|ini|sql)|\.(?!htaccess$)[^\\/]+)$/i;
import { ROOT, LANGS, absoluteUrl, indexablePages, isErrorPage, pageFile, prerenderRoutes, splitRoute } from './site-routes.mjs';

const browserDir = process.argv[2] || join(ROOT, 'dist', 'ritual-service-ng', 'browser');
if (!existsSync(join(browserDir, 'index.html'))) {
  console.error(`Build output not found in ${browserDir}. Run "npm run build" first.`);
  process.exit(2);
}

const baselinePath = join(ROOT, 'scripts', 'seo-baseline.json');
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

let failures = 0;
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

  // JSON-LD
  const blocks = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  for (const raw of blocks) {
    let data;
    try { data = JSON.parse(raw); } catch (e) { fail(route, `invalid JSON-LD: ${e.message}`); continue; }
    const s = JSON.stringify(data);
    if (/"aggregateRating"|"review"|"Review"|"@type":"Product"/.test(s)) fail(route, 'JSON-LD contains rating/review/Product');
    if (/"geo"/.test(s)) fail(route, 'JSON-LD contains unverified geo coordinates');
  }
  if (!errorPage && /^\/services\/.+/.test(path)) {
    const types = blocks.map((b) => { try { return JSON.parse(b)['@type']; } catch { return null; } });
    if (!types.includes('Service') || !types.includes('BreadcrumbList')) fail(route, `service page JSON-LD types: ${types.join(',')}`);
  }
  if (!errorPage && /^\/products\/.+/.test(path)) {
    const types = blocks.map((b) => { try { return JSON.parse(b)['@type']; } catch { return null; } });
    if (!types.includes('BreadcrumbList')) fail(route, `product page JSON-LD types: ${types.join(',')}`);
  }
  if (!errorPage && (path === '' || path === '/locations')) {
    if (!blocks.some((b) => /"@type":"FuneralHome"/.test(b))) fail(route, 'FuneralHome JSON-LD missing');
  }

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
  if (baseline && baseline[key]) {
    const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const desc = attr((head.match(/<meta name="description"[^>]*>/i) || [''])[0], 'content');
    if (title !== baseline[key].title) fail(route, `title changed:\n  was: ${baseline[key].title}\n  now: ${title}`);
    if (desc !== baseline[key].description) fail(route, `description changed:\n  was: ${baseline[key].description}\n  now: ${desc}`);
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
if (!Number.isInteger(FOUNDING_YEAR)) fail('site.ts', 'FOUNDING_YEAR not found');

// sitemap == indexable pages
const sitemap = readFileSync(join(browserDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = indexablePages();
if (locs.length !== pages.length) fail('sitemap', `${locs.length} URLs, but ${pages.length} indexable pages`);
const pageUrls = new Set(pages.map((p) => p.url));
for (const l of locs) if (!pageUrls.has(l)) fail('sitemap', `unexpected URL ${l}`);
for (const u of pageUrls) if (!locs.includes(u)) fail('sitemap', `missing ${u}`);

// robots.txt
const robotsTxt = readFileSync(join(browserDir, 'robots.txt'), 'utf8');
if (!robotsTxt.includes('Sitemap: https://ritualservice.ge/sitemap.xml')) fail('robots.txt', 'must reference https://ritualservice.ge/sitemap.xml');

console.log(`\nChecked ${routes.length} prerendered pages, ${locs.length} sitemap URLs${baseline ? ', titles/descriptions vs baseline' : ''}.`);
if (failures) {
  console.error(`${failures} check(s) failed.`);
  process.exit(1);
}
console.log('verify-seo: all checks passed.');
