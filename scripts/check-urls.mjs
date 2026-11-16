#!/usr/bin/env node
/**
 * URL safety check - run against the production build BEFORE deploying.
 *
 *   npm run build && node scripts/check-urls.mjs [path/to/browser-dir]
 *
 * Collects every URL from
 *   (a) all prerendered routes (prerender-routes.txt)
 *   (b) the generated sitemap.xml in the build output
 *   (c) gsc-pages.csv in the repo root, if present (Search Console export of
 *       pages that get clicks: Performance -> Pages -> Export -> CSV)
 * and verifies that each one is answered by a prerendered file the way the
 * Apache config (public/.htaccess) serves it. Any Search Console URL without a
 * matching page makes the script fail with a proposed 301 target - it must NOT
 * become a 404.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, ORIGIN, indexablePages, prerenderRoutes } from './site-routes.mjs';

const browserDir = process.argv[2] || join(ROOT, 'dist', 'ritual-service-ng', 'browser');
if (!existsSync(join(browserDir, 'index.html'))) {
  console.error(`Build output not found in ${browserDir}. Run "npm run build" first.`);
  process.exit(2);
}

const sources = new Map(); // url -> Set(source)
const add = (url, src) => {
  if (!sources.has(url)) sources.set(url, new Set());
  sources.get(url).add(src);
};

// (a) prerendered routes
for (const route of prerenderRoutes()) add(`${ORIGIN}${route === '/' ? '/' : route + '/'}`, 'prerender');

// (b) sitemap
const sitemapPath = join(browserDir, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  console.error('sitemap.xml missing from build output');
  process.exit(1);
}
const sitemapLocs = [...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
sitemapLocs.forEach((u) => add(u, 'sitemap'));

// (c) Search Console export
const gscPath = join(ROOT, 'gsc-pages.csv');
let gscCount = 0;
if (existsSync(gscPath)) {
  const lines = readFileSync(gscPath, 'utf8').split(/\r?\n/).filter(Boolean);
  for (const line of lines) {
    const first = line.split(',')[0].replace(/^"|"$/g, '').trim();
    if (!/^https?:\/\//i.test(first)) continue; // header / other rows
    add(first, 'gsc');
    gscCount++;
  }
} else {
  console.warn('NOTE: gsc-pages.csv not found in repo root - Search Console URLs NOT checked.');
}

/** How Apache + public/.htaccess answers a path. */
function resolve(urlString) {
  let u;
  try { u = new URL(urlString); } catch { return { status: 'invalid' }; }
  if (!/^(www\.)?ritualservice\.ge$/i.test(u.hostname)) return { status: 'foreign-host' };
  let path = decodeURIComponent(u.pathname).replace(/\/{2,}/g, '/');
  if (/^\/ka\/?$/.test(path)) return { status: 301, target: '/' };
  const fsPath = join(browserDir, ...path.split('/').filter(Boolean));
  if (path.endsWith('/')) {
    return existsSync(join(fsPath, 'index.html')) ? { status: 200 } : { status: 404 };
  }
  if (existsSync(fsPath) && statSync(fsPath).isFile()) return { status: 200 };
  if (existsSync(join(fsPath, 'index.html'))) return { status: 301, target: path + '/' }; // DirectorySlash
  return { status: 404 };
}

const knownPaths = indexablePages().map((p) => new URL(p.url).pathname);
function propose(urlString) {
  const path = new URL(urlString).pathname.replace(/\/+$/, '');
  if (/^\/ka\//.test(path)) {
    const candidate = path.replace(/^\/ka/, '') + '/';
    if (knownPaths.includes(candidate)) return candidate;
  }
  const last = path.split('/').pop();
  const lang = (path.match(/^\/(en|ru)(\/|$)/) || [])[1];
  const byLast = knownPaths.filter((p) => p.replace(/\/$/, '').split('/').pop() === last &&
    (lang ? p.startsWith(`/${lang}/`) : !/^\/(en|ru)\//.test(p)));
  if (byLast.length === 1) return byLast[0];
  return lang ? `/${lang}/` : '/';
}

let failures = 0;
const rows = [];
for (const [url, srcs] of sources) {
  const r = resolve(url);
  const s = [...srcs].join('+');
  const ok = r.status === 200 || r.status === 301;
  if (!ok) {
    failures++;
    const suggestion = srcs.has('gsc') ? ` -> propose 301 to ${propose(url)}` : '';
    rows.push(`FAIL ${r.status} ${url} [${s}]${suggestion}`);
  } else if (r.status === 301) {
    rows.push(`ok   301 ${url} -> ${r.target} [${s}]`);
  }
}

// sitemap must list exactly the indexable prerendered pages
const expected = new Set(indexablePages().map((p) => p.url));
const inSitemap = new Set(sitemapLocs);
for (const u of expected) if (!inSitemap.has(u)) { failures++; rows.push(`FAIL page missing from sitemap: ${u}`); }
for (const u of inSitemap) if (!expected.has(u)) { failures++; rows.push(`FAIL sitemap URL is not a prerendered page: ${u}`); }

rows.forEach((r) => console.log(r));
console.log(`\nChecked ${sources.size} unique URLs (prerender ${prerenderRoutes().length}, sitemap ${sitemapLocs.length}, gsc ${gscCount}).`);
if (failures) {
  console.error(`${failures} problem(s). Do not deploy until every Search Console URL resolves (add a 301 for any proposed target).`);
  process.exit(1);
}
console.log('All URLs resolve to prerendered pages.');
