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
 *   (d) fixed /ka/ samples that must redirect to existing pages
 *   (e) every older sitemap in scripts/old-sitemaps/ (+ --sitemap=<file>)
 *   (f) fixed old-site URLs (OLD_SITE_URLS) with their expected 301 target
 * and resolves each one the way Apache will: the RewriteRules of the BUILT
 * .htaccess are evaluated hop by hop (plus mod_dir DirectorySlash and the
 * deny rules). Every URL must end on a prerendered page (HTTP 200) directly
 * or with ONE 301 - a chain of two or more redirects fails. Any Search Console URL that would become a 404 fails the check with a
 * proposed 301 target - it must not be deployed as a 404.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, ORIGIN, indexablePages, prerenderRoutes } from './site-routes.mjs';

const browserDir = process.argv.slice(2).find((a) => !a.startsWith('--')) || join(ROOT, 'dist', 'ritual-service-ng', 'browser');
// Older sitemaps: every URL that was ever in a sitemap must still reach a page
// in one step. Always checked: scripts/old-sitemaps/*.xml (the pre-restructure
// sitemap and the Revision 1 sitemap); more with --sitemap=<file>.
const oldSitemapDir = join(ROOT, 'scripts', 'old-sitemaps');
const extraSitemaps = [
  ...(existsSync(oldSitemapDir) ? readdirSync(oldSitemapDir).filter((f) => f.endsWith('.xml')).map((f) => join(oldSitemapDir, f)) : []),
  ...process.argv.slice(2).filter((a) => a.startsWith('--sitemap=')).map((a) => a.slice('--sitemap='.length)),
];
// Pages that are hidden on purpose and were never on the live site: they
// appear only in a never-deployed sitemap snapshot (scripts/old-sitemaps/),
// get NO redirect and must end on the normal 404 page.
// TEMP-HIDDEN: qr-codes - remove this entry when the QR page is restored.
const EXPECTED_404_RE = /^https:\/\/ritualservice\.ge\/(?:(?:en|ru)\/)?services\/qr-codes\/?$/; // TEMP-HIDDEN: qr-codes
if (!existsSync(join(browserDir, 'index.html'))) {
  console.error(`Build output not found in ${browserDir}. Run "npm run build" first.`);
  process.exit(2);
}

// ---------------------------------------------------------------------------
// Minimal Apache emulation from the built .htaccess
// ---------------------------------------------------------------------------
const htaccessPath = join(browserDir, '.htaccess');
if (!existsSync(htaccessPath)) {
  console.error('.htaccess missing from build output');
  process.exit(1);
}
const htaccess = readFileSync(htaccessPath, 'utf8').split(/\r?\n/);
const rules = [];
let pendingCond = false;
for (const raw of htaccess) {
  const line = raw.trim();
  if (line.startsWith('RewriteCond')) { pendingCond = true; continue; }
  const m = line.match(/^RewriteRule\s+(\S+)\s+(\S+)(?:\s+\[([^\]]*)\])?/);
  if (!m) continue;
  if (pendingCond) { pendingCond = false; continue; } // conditional rules (HTTPS) do not apply here
  const flags = (m[3] || '').split(',').map((f) => f.trim());
  rules.push({ re: new RegExp(m[1]), target: m[2], flags });
}
const denyMatch = (htaccess.join('\n').match(/<FilesMatch "\(\?i\)([^"]+)">\s*\n\s*Require all denied/) || [])[1];
const denyRe = denyMatch ? new RegExp(denyMatch, 'i') : null;

function fsResolve(path) {
  const fsPath = join(browserDir, ...path.split('/').filter(Boolean));
  if (path.endsWith('/')) return existsSync(join(fsPath, 'index.html')) ? { status: 200 } : { status: 404 };
  if (existsSync(fsPath) && statSync(fsPath).isFile()) return { status: 200 };
  if (existsSync(join(fsPath, 'index.html'))) return { status: 301, location: path + '/' }; // DirectorySlash
  return { status: 404 };
}

/** One request -> { status, location? } */
function request(path) {
  const rel = path.replace(/^\//, '');
  const base = rel.split('/').pop();
  if (denyRe && base && denyRe.test(base)) return { status: 403 };
  for (const r of rules) {
    const m = rel.match(r.re);
    if (!m) continue;
    if (r.target === '-') {
      if (r.flags.includes('F')) return { status: 403 };
      continue;
    }
    const target = r.target.replace(/\$(\d)/g, (_, n) => m[Number(n)] ?? '');
    if (r.flags.some((f) => /^R(=30[1278])?$/.test(f))) return { status: 301, location: target };
    break;
  }
  return fsResolve(path);
}

/** Follow redirects like a browser: -> { status, chain[], final } */
function resolve(urlString) {
  let u;
  try { u = new URL(urlString); } catch { return { status: 'invalid', chain: [] }; }
  if (!/^(www\.)?ritualservice\.ge$/i.test(u.hostname)) return { status: 'foreign-host', chain: [] };
  let path = decodeURIComponent(u.pathname).replace(/\/{2,}/g, '/');
  const chain = [];
  for (let hop = 0; hop < 6; hop++) {
    const r = request(path);
    if (r.status !== 301) return { status: r.status, chain, final: path + u.search };
    chain.push(r.location);
    path = r.location;
  }
  return { status: 'redirect-loop', chain };
}

// ---------------------------------------------------------------------------
const sources = new Map(); // url -> Set(source)
const add = (url, src) => {
  if (!sources.has(url)) sources.set(url, new Set());
  sources.get(url).add(src);
};

for (const route of prerenderRoutes()) add(`${ORIGIN}${route === '/' ? '/' : route + '/'}`, 'prerender');

const sitemapPath = join(browserDir, 'sitemap.xml');
if (!existsSync(sitemapPath)) { console.error('sitemap.xml missing from build output'); process.exit(1); }
const sitemapLocs = [...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
sitemapLocs.forEach((u) => add(u, 'sitemap'));
let extraCount = 0;
for (const f of extraSitemaps) {
  for (const m of readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) { add(m[1].trim(), 'old-sitemap'); extraCount++; }
}

const gscPath = join(ROOT, 'gsc-pages.csv');
let gscCount = 0;
if (existsSync(gscPath)) {
  for (const line of readFileSync(gscPath, 'utf8').split(/\r?\n/)) {
    const first = line.split(',')[0].replace(/^"|"$/g, '').trim();
    if (!/^https?:\/\//i.test(first)) continue;
    add(first, 'gsc');
    gscCount++;
  }
} else {
  console.warn('NOTE: gsc-pages.csv not found in repo root - Search Console URLs NOT checked.');
}

// (d) /ka/ samples: [url, expected final path]
const KA_SAMPLES = [
  ['/ka', '/'],
  ['/ka/', '/'],
  ['/ka/services/grave-stones/', '/services/grave-stones/'],
  ['/ka/services/grave-stones', '/services/grave-stones/'],
  ['/ka/products/coffins/?utm_source=test', '/products/coffins/?utm_source=test'],
  ['/ka/locations', '/locations/'],
];
KA_SAMPLES.forEach(([p]) => add(`${ORIGIN}${p}`, 'ka-sample'));

// (f) Old-site URLs reported as 404 in Search Console but missing from the
// CSV export (which is local and only lists pages with clicks), so they stay
// covered: [url, expected final path]. Must reach the page in ONE 301.
const OLD_SITE_URLS = [
  ['/services/gadasveneba', '/services/transportation/'],
  ['/services/gadasveneba/', '/services/transportation/'],
  ['/en/services/gadasveneba', '/en/services/transportation/'],
  ['/en/services/gadasveneba/', '/en/services/transportation/'],
  ['/ru/services/gadasveneba', '/ru/services/transportation/'],
  ['/ru/services/gadasveneba/', '/ru/services/transportation/'],
];
OLD_SITE_URLS.forEach(([p]) => add(`${ORIGIN}${p}`, 'old-site'));

const knownPaths = indexablePages().map((p) => new URL(p.url).pathname);
function propose(urlString) {
  const path = new URL(urlString).pathname.replace(/\/+$/, '');
  const last = path.split('/').pop();
  const lang = (path.match(/^\/(en|ru)(\/|$)/) || [])[1];
  const byLast = knownPaths.filter((p) => p.replace(/\/$/, '').split('/').pop() === last &&
    (lang ? p.startsWith(`/${lang}/`) : !/^\/(en|ru)\//.test(p)));
  if (byLast.length === 1) return byLast[0];
  return lang ? `/${lang}/` : '/';
}

let failures = 0;
const rows = [];
let expected404 = 0;
for (const [url, srcs] of sources) {
  const r = resolve(url);
  const s = [...srcs].join('+');
  if (EXPECTED_404_RE.test(url) && !srcs.has('gsc')) {
    expected404++;
    if (r.status !== 404 || r.chain.length) {
      failures++;
      rows.push(`FAIL hidden page must be a plain 404 (no redirect): ${url} -> ${r.status}${r.chain.length ? ' via ' + r.chain.join(' -> ') : ''} [${s}]`);
    }
    continue;
  }
  if (r.status === 200 && r.chain.length > 1) {
    // Every old URL must reach its page in ONE step (no redirect chains).
    failures++;
    rows.push(`FAIL chain of ${r.chain.length} redirects: ${url} -> ${r.chain.join(' -> ')} [${s}]`);
  } else if (r.status !== 200) {
    failures++;
    const suggestion = srcs.has('gsc') ? ` -> propose 301 to ${propose(url)}` : '';
    rows.push(`FAIL ${r.status} ${url} [${s}]${r.chain.length ? ' via ' + r.chain.join(' -> ') : ''}${suggestion}`);
  } else if (r.chain.length) {
    rows.push(`ok   ${url} -> ${r.chain.join(' -> ')} [${s}]`);
  }
}

for (const [p, expected] of KA_SAMPLES) {
  const r = resolve(`${ORIGIN}${p}`);
  if (r.status !== 200 || r.final !== expected) {
    failures++;
    rows.push(`FAIL ka-sample ${p}: ended at ${r.final} (${r.status}), expected ${expected}`);
  }
}
for (const [p, expected] of OLD_SITE_URLS) {
  const r = resolve(`${ORIGIN}${p}`);
  if (r.status !== 200 || r.final !== expected || r.chain.length !== 1) {
    failures++;
    rows.push(`FAIL old-site ${p}: ended at ${r.final} (${r.status}, ${r.chain.length} redirect(s)), expected ${expected} in one 301`);
  }
}

const expectedUrls = new Set(indexablePages().map((p) => p.url));
const inSitemap = new Set(sitemapLocs);
for (const u of expectedUrls) if (!inSitemap.has(u)) { failures++; rows.push(`FAIL page missing from sitemap: ${u}`); }
for (const u of inSitemap) if (!expectedUrls.has(u)) { failures++; rows.push(`FAIL sitemap URL is not a prerendered page: ${u}`); }

if (process.argv.includes('--verbose')) rows.forEach((r) => console.log(r));
else rows.filter((r) => r.startsWith('FAIL')).forEach((r) => console.log(r));
const redirected = rows.filter((r) => r.startsWith('ok')).length;
console.log(`\nChecked ${sources.size} unique URLs (prerender ${prerenderRoutes().length}, sitemap ${sitemapLocs.length}, gsc ${gscCount}, ka samples ${KA_SAMPLES.length}, old-site ${OLD_SITE_URLS.length}, old sitemaps ${extraCount}); ${redirected} resolve via 301 (--verbose to list); ${expected404} hidden never-live URL(s) end on 404 as intended.`);
if (failures) {
  console.error(`${failures} problem(s). Do not deploy until every Search Console URL resolves (add a 301 for any proposed target).`);
  process.exit(1);
}
console.log('All URLs resolve to prerendered pages.');
