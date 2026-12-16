#!/usr/bin/env node
/**
 * Acceptance checks of the prerendered build (RESTRUCTURE.md §13).
 *
 *   npm run build && node scripts/check-dist.mjs [path/to/browser-dir]
 *
 *  1. every page of site-structure.ts x ka/en/ru exists as <path>/index.html with
 *     the expected H1, <title>, meta description (from the content files),
 *     self canonical and hreflang ka/en/ru/x-default
 *  2. coffins: /products/coffins/georgian has all Georgian models and prices
 *     in the HTML (catalog collapsed, but present); /ukrainian has no Georgian
 *     model; the overview has no catalog; all three carry the tab bar
 *  3. crawl: every internal <a href> on every prerendered page, including the
 *     three 404 pages, is absolute (no relative link - those produced
 *     /services/services/...) and points directly at a prerendered content
 *     page (no redirect, no 404 page); Angular redirect routes are absolute
 *     and land on a page; every text block of every content page is in its HTML
 *  4. prerender-routes.txt, routes.txt and sitemap.xml list the same pages;
 *     no redirected URL in any of them
 *  4c. prices: every item of data/prices.ts on its page(s), on /prices, in the
 *     JSON-LD and in llms.txt; price block note + link; no unwanted price wording
 *  5. no em/en dash in Georgian content texts (content files, ka)
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { ROOT, ORIGIN, LANGS } from './site-routes.mjs';

const browserDir = process.argv.slice(2).find((a) => !a.startsWith('--')) || join(ROOT, 'dist', 'ritual-service-ng', 'browser');
if (!existsSync(join(browserDir, 'index.html'))) {
  console.error(`Build output not found in ${browserDir}. Run "npm run build" first.`);
  process.exit(2);
}

// Load the TS data/content modules (no Angular imports) through esbuild.
const entry = `
  export * from './src/app/data/site-structure';
  export { PAGE_CONTENT, HUB_CONTENT } from './src/app/content/registry';
  export { fill, plainText, textSegments } from './src/app/content/placeholders';
  export { COFFINS, coffinsOf, getFromPrice } from './src/app/data/coffins';
  export { pageHref } from './src/app/shared/site';
  export { PRICES, PRICE_SECTIONS, formatItemPrice, formatFromPrice, hallPrices, priceFullName, pricesOfPage } from './src/app/data/prices';
`;
const out = await build({
  stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
  bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
});
const M = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);

let failures = 0;
const fail = (where, msg) => { failures++; console.log(`FAIL ${where}: ${msg}`); };
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const strip = (s) => decode(s.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const prefix = (lang) => (lang === 'ka' ? '' : `/${lang}`);
const rel = (lang, path) => `${prefix(lang)}${path}/`;
const abs = (lang, path) => `${ORIGIN}${rel(lang, path)}`;
const fileOf = (urlPath) => join(browserDir, ...urlPath.split('/').filter(Boolean), 'index.html');

const pages = new Map(); // url path -> html
const table = [];

// ---- 1. pages ---------------------------------------------------------------------
for (const page of M.PAGES) {
  for (const lang of LANGS) {
    const url = rel(lang, page.path);
    const file = fileOf(url);
    if (!existsSync(file)) { fail(url, 'index.html missing'); continue; }
    const html = readFileSync(file, 'utf8');
    pages.set(url, html);
    const head = html.slice(0, html.indexOf('</head>'));
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => strip(m[1]));
    const title = decode((head.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
    const desc = decode((head.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    const canon = [...head.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
    const alts = [...head.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
    const expAlts = [...LANGS.map((l) => `${l} ${abs(l, page.path)}`), `x-default ${abs('ka', page.path)}`].sort();

    if (h1s.length !== 1) fail(url, `${h1s.length} <h1>`);
    if (canon.length !== 1 || canon[0] !== abs(lang, page.path)) fail(url, `canonical ${canon.join(',')}`);
    if (alts.join('|') !== expAlts.join('|')) fail(url, `hreflang ${alts.join(', ')}`);
    if (!title) fail(url, 'empty <title>');
    if (!desc) fail(url, 'empty description');

    const content = M.PAGE_CONTENT[page.id]?.[lang] ?? M.HUB_CONTENT[page.id]?.[lang];
    if (content) {
      const expH1 = M.fill(content.hero.h1, lang);
      const expTitle = M.fill(content.seo.title, lang);
      const expDesc = M.fill(content.seo.description, lang);
      if (h1s[0] !== expH1) fail(url, `H1 "${h1s[0]}" != "${expH1}"`);
      if (title !== expTitle) fail(url, `title "${title}" != "${expTitle}"`);
      if (desc !== expDesc) fail(url, `description "${desc}" != "${expDesc}"`);
    } else if (['content', 'hub'].includes(page.kind)) {
      fail(url, 'no content file');
    }
    table.push([url, h1s[0], title]);
  }
}

// ---- 2. coffins: catalog on the type pages, nothing mixed -----------------------------------
const bodyOf = (url) => { const h = pages.get(url) || ''; return h.slice(h.indexOf('<body')); };
const count = (body, re) => (body.match(re) || []).length;
const georgian = M.coffinsOf('georgian');
const ukrainian = M.coffinsOf('ukrainian');
for (const lang of LANGS) {
  const priceOf = (c) => (lang === 'en' ? `${c.price} GEL` : `${c.price} ₾`);
  // Georgian page: every Georgian model, name and price in the HTML (catalog collapsed, but present)
  const gUrl = rel(lang, '/products/coffins/georgian');
  const g = bodyOf(gUrl);
  if (count(g, /class="rs-coffin"/g) !== georgian.length) fail(gUrl, `${count(g, /class="rs-coffin"/g)} catalog cards, expected ${georgian.length}`);
  for (const c of georgian) {
    if (c.price !== null && !g.includes(priceOf(c))) fail(gUrl, `price ${priceOf(c)} (${c.id}) missing`);
    if (!g.includes(c.name[lang])) fail(gUrl, `model name ${c.name[lang]} (${c.id}) missing`);
  }
  if (!/rs-catalog__collapse/.test(g)) fail(gUrl, 'catalog markup missing');
  // Ukrainian page: only Ukrainian models, never a Georgian one
  const uUrl = rel(lang, '/products/coffins/ukrainian');
  const u = bodyOf(uUrl);
  if (count(u, /class="rs-coffin"/g) !== ukrainian.length) fail(uUrl, `${count(u, /class="rs-coffin"/g)} catalog cards, expected ${ukrainian.length}`);
  for (const c of georgian) if (u.includes(`>${c.name[lang]}<`)) fail(uUrl, `contains Georgian model ${c.id}`);
  // Overview: no catalog; all three pages carry the tab bar with real links
  const oUrl = rel(lang, '/products/coffins');
  if (count(bodyOf(oUrl), /class="rs-coffin"/g)) fail(oUrl, 'overview must not contain catalog cards');
  for (const url of [oUrl, gUrl, uUrl]) {
    const tabs = [...bodyOf(url).matchAll(/class="rs-tabs__item[^"]*"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
    if (tabs.join('|') !== [oUrl, gUrl, uUrl].join('|')) fail(url, `coffin tabs ${tabs.join(', ')}`);
    if (!new RegExp(`rs-tabs__item is-active"[^>]*href="${url}"`).test(bodyOf(url))) fail(url, 'active tab not marked');
  }
}

// ---- 3. internal link crawl -------------------------------------------------------------
const redirected = new Set(M.REDIRECTS.flatMap((r) => LANGS.map((l) => rel(l, r.from))));
const valid = new Set(pages.keys()); // link targets: real pages only (not the 404 pages)
let linkCount = 0;
const crawl = new Map([...pages]);
for (const p of ['/404/', '/en/404/', '/ru/404/']) crawl.set(p, readFileSync(fileOf(p), 'utf8'));
for (const [url, html] of crawl) {
  const body = html.slice(html.indexOf('<body'));
  for (const m of body.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    let href = decode(m[1]);
    if (/^(tel:|mailto:|#)/.test(href)) continue;
    if (/^https?:\/\//.test(href)) {
      if (!href.startsWith(ORIGIN)) continue;
      href = href.slice(ORIGIN.length);
    }
    if (!href.startsWith('/') || href.startsWith('//')) { linkCount++; fail(url, `relative link "${href}" (use pageHref())`); continue; }
    const path = href.split(/[?#]/)[0];
    if (/\.[a-z0-9]+$/i.test(path)) continue; // files
    linkCount++;
    if (redirected.has(path) || redirected.has(`${path}/`)) fail(url, `links to redirected URL ${href}`);
    else if (!valid.has(path)) fail(url, `link to non-page URL ${href}`);
  }
}

// Angular redirect routes (client-side navigation): absolute, one hop to a page.
for (const lang of LANGS) {
  for (const r of M.redirectRoutes(lang)) {
    if (!r.redirectTo.startsWith('/')) fail(`redirectTo ${lang} ${r.path}`, `relative target "${r.redirectTo}"`);
    else if (!valid.has(r.redirectTo)) fail(`redirectTo ${lang} ${r.path}`, `target ${r.redirectTo} is not a page`);
  }
}
// Every page link the app builds goes through pageHref(): absolute + language prefix.
for (const page of M.PAGES) {
  for (const lang of LANGS) {
    const href = M.pageHref(lang, page.id);
    if (href !== rel(lang, page.path) || !valid.has(href)) fail(`pageHref ${lang} ${page.id}`, href);
  }
}

// Content completeness: every text block of a content page is in its prerendered HTML
// (a template error during prerender drops content silently).
const textsOf = (blocks) => blocks.flatMap((b) => {
  switch (b.type) {
    case 'p': case 'h2': case 'h3': case 'highlight': case 'contact': case 'link': return [b.text];
    case 'list': case 'cards': return b.items.flatMap((i) => (typeof i === 'string' ? [i] : [i.title, i.text].filter(Boolean)));
    case 'pages': return [b.title, ...b.items.map((i) => i.text)].filter(Boolean);
    default: return [];
  }
});
const norm = (s) => s.replace(/\s+/g, ' ').trim();
let textCount = 0;
for (const page of M.PAGES) {
  const content = M.PAGE_CONTENT[page.id];
  if (!content) continue;
  for (const lang of LANGS) {
    const url = rel(lang, page.path);
    const html = pages.get(url);
    if (!html) continue;
    const text = norm(strip(html.slice(html.indexOf('<body'))));
    for (const t of textsOf(content[lang].blocks)) {
      // Compare visible text: inline `[label](page:id)` links render as <a>label</a>,
      // so drop the link markup (and any tags / entities) before matching.
      const want = norm(strip(M.plainText(M.fill(t, lang))));
      if (!want) continue;
      textCount++;
      if (!text.includes(want)) fail(url, `text missing from HTML: "${want.slice(0, 60)}..."`);
      // ...and every inline page link is rendered as a real link to that page.
      for (const seg of M.textSegments(t)) {
        if (!seg.pageId) continue;
        const href = M.pageHref(lang, seg.pageId);
        if (!html.includes(`href="${href}"`)) fail(url, `inline link to ${seg.pageId} (${href}) missing`);
      }
    }
  }
}

// ---- 4. route lists ------------------------------------------------------------------------
const readList = (f) => readFileSync(join(ROOT, f), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
const prerender = readList('prerender-routes.txt').filter((r) => !/(^|\/)404$/.test(r)).map((r) => (r === '/' ? '/' : `${r}/`)).sort();
const routesTxt = readList('routes.txt').map((r) => (r === '/' ? '/' : `${r}/`)).sort();
const sitemap = [...readFileSync(join(browserDir, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(ORIGIN.length)).sort();
const expected = [...valid].filter((p) => !/404\/$/.test(p)).sort();
for (const [name, list] of [['prerender-routes.txt', prerender], ['routes.txt', routesTxt], ['sitemap.xml', sitemap]]) {
  if (list.join('|') !== expected.join('|')) fail(name, `does not match site-structure (${list.length} vs ${expected.length})`);
  for (const r of list) if (redirected.has(r)) fail(name, `contains redirected URL ${r}`);
}

// ---- 4b. llms.txt: prices and pages = the data ---------------------------------------------
const llmsFile = join(browserDir, 'llms.txt');
if (!existsSync(llmsFile)) fail('llms.txt', 'missing');
else {
  const llms = readFileSync(llmsFile, 'utf8');
  const from = M.getFromPrice('georgian');
  if (from !== null && !llms.includes(`from ${from} GEL`)) fail('llms.txt', `starting price ${from} GEL missing`);
  for (const c of M.COFFINS) {
    if (c.active && c.price !== null && !llms.includes(`${c.name.en} (${c.name.ka}): ${c.price} GEL`)) fail('llms.txt', `price of ${c.id} missing`);
  }
  for (const page of M.PAGES) if (!llms.includes(`](${abs('ka', page.path)})`)) fail('llms.txt', `page ${page.id} not listed`);
  const llmsUrls = new Set(llms.match(/https:\/\/ritualservice\.ge\/[^\s),]*/g) || []);
  for (const r of M.REDIRECTS) {
    for (const lang of LANGS) if (llmsUrls.has(abs(lang, r.from))) fail('llms.txt', `redirected URL ${abs(lang, r.from)}`);
  }
}

// ---- 4c. prices = data/prices.ts everywhere -------------------------------------------------
const PRICED_PAGES = [...new Set(M.PRICES.flatMap((i) => [i.pageId, ...(i.alsoOn ?? [])]))];
const sectionItems = M.PRICE_SECTIONS.flatMap((s) => s.pages.flatMap(M.pricesOfPage));
for (const i of M.PRICES) if (!sectionItems.includes(i)) fail('PRICE_SECTIONS', `item ${i.id} is in no section`);
/** "name | price" of every price-list row in the HTML. */
const rowsOf = (html) => [...html.matchAll(/<dt[^>]*class="rs-prices__name"[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*class="rs-prices__price"[^>]*>([\s\S]*?)<\/dd>/g)]
  .map((m) => `${strip(m[1].replace(/<span[^>]*class="rs-prices__note"[\s\S]*?<\/span>/, ''))} | ${strip(m[2])}`);
const offersOf = (html) => {
  const found = [];
  const walk = (v) => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') { if (v['@type'] === 'Offer') found.push(v); Object.values(v).forEach(walk); }
  };
  walk(JSON.parse((html.match(/<script[^>]*id="ld-json"[^>]*>([\s\S]*?)<\/script>/) || [])[1] || '{}'));
  return found;
};
let priceRows = 0;
for (const id of [...PRICED_PAGES, 'prices']) {
  const items = id === 'prices' ? sectionItems : M.pricesOfPage(id);
  for (const lang of LANGS) {
    const url = rel(lang, M.pageById(id).path);
    const html = pages.get(url) || '';
    const want = items.map((i) => `${i.name[lang]} | ${M.formatItemPrice(i.price, i.unit, lang)}`);
    const from = M.getFromPrice('georgian');
    if (id === 'prices' && from !== null) want.unshift(`${M.pageById('coffins-georgian').navLabel[lang]} | ${M.formatFromPrice(from, lang)}`);
    const got = rowsOf(html);
    priceRows += got.length;
    if (got.join('\n') !== want.join('\n')) fail(url, `price rows:\n  got ${got.join('; ')}\n  want ${want.join('; ')}`);
    if (id !== 'prices' && !new RegExp(`rs-price-note__all"[^>]*href="${rel(lang, '/prices')}"`).test(html)) fail(url, 'link to the Prices page missing');
    if (!/class="rs-price-note"[^>]*>[^<]*<a[^>]*href="tel:/.test(html)) fail(url, 'price note with phone missing');
    const offers = offersOf(html);
    for (const i of items) {
      const o = offers.find((x) => x.name === M.priceFullName(i, lang));
      if (i.price === 'agreement') { if (o) fail(url, `JSON-LD offer for ${i.id} (by agreement)`); continue; }
      const ps = o?.priceSpecification;
      const ok = o && o.priceCurrency === 'GEL' && o.url === abs(lang, M.pageById(i.pageId).path)
        && (typeof i.price === 'number' ? o.price === i.price : ps?.minPrice === i.price.min && ps?.maxPrice === i.price.max)
        && (i.unit !== 'day' || ps?.unitCode === 'DAY');
      if (!ok) fail(url, `JSON-LD offer of ${i.id}: ${JSON.stringify(o)}`);
    }
  }
}
const llmsText = existsSync(llmsFile) ? readFileSync(llmsFile, 'utf8') : '';
for (const i of M.PRICES) {
  const line = `${M.priceFullName(i, 'en')} (${M.priceFullName(i, 'ka')}): ${M.formatItemPrice(i.price, i.unit, 'en', 'GEL')}`;
  if (!llmsText.includes(line)) fail('llms.txt', `price line missing: ${line}`);
}
const UNWANTED = /ძვირიან|იაფ|\bexpensive|\bcheap|дорогой|дорогие|дешев|дешёв/i;
for (const [url, html] of crawl) {
  const m = html.match(UNWANTED);
  if (m) fail(url, `unwanted price wording "${m[0]}"`);
}
if (UNWANTED.test(llmsText)) fail('llms.txt', 'unwanted price wording');

// ---- 5. no em/en dash in Georgian content ------------------------------------------------------
const kaTexts = JSON.stringify([
  ...Object.values(M.PAGE_CONTENT).map((c) => c.ka),
  ...Object.values(M.HUB_CONTENT).map((c) => c.ka),
]);
const dash = kaTexts.match(/.{0,40}[–—].{0,40}/);
if (dash) fail('content (ka)', `em/en dash: ${dash[0]}`);

// ---- report ----------------------------------------------------------------------------------
if (process.argv.includes('--table')) {
  for (const [u, h, t] of table) console.log(`${u}\n   H1: ${h}\n   title: ${t}`);
}
console.log(`\nChecked ${table.length} pages (${M.PAGES.length} x ${LANGS.length}) + 3 404 pages: ${linkCount} internal links, redirect routes, ${textCount} content texts, ${priceRows} price rows, coffins, route lists.`);
if (failures) {
  console.error(`${failures} problem(s).`);
  process.exit(1);
}
console.log('check-dist: all checks passed.');
