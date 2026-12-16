#!/usr/bin/env node
/**
 * Writes llms.txt (https://llmstxt.org) into the build output (runs as
 * `postbuild`, after prerendering):
 *
 *   dist/ritual-service-ng/browser/llms.txt
 *
 * Nothing in it is typed by hand - every fact comes from the single sources:
 *   pages, sections, labels     src/app/data/site-structure.ts (live pages only:
 *                               TEMP-HIDDEN pages are not in PAGES)
 *   one-line descriptions       each page's own English meta description, read
 *                               from its prerendered HTML (= what the page says)
 *   brand, phone, 24/7, founding year, social   src/app/data/site-config.ts
 *   branches + addresses        src/app/data/locations.ts
 *   prices                      src/app/data/prices.ts (coffin ranges: data/page-prices.ts)
 *
 *   node scripts/generate-llms.mjs [path/to/browser-dir]
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { ROOT, ORIGIN } from './site-routes.mjs';

const browserDir = process.argv.slice(2).find((a) => !a.startsWith('--')) || join(ROOT, 'dist', 'ritual-service-ng', 'browser');
if (!existsSync(join(browserDir, 'index.html'))) {
  console.error(`Build output not found in ${browserDir}. Run "npm run build" first.`);
  process.exit(2);
}

const entry = `
  export { PAGES, pageById, fullLabel } from './src/app/data/site-structure';
  export { SITE } from './src/app/data/site-config';
  export { LOCATIONS } from './src/app/data/locations';
  export { modelNumber } from './src/app/data/coffins';
  export { pagePrice } from './src/app/data/page-prices';
  export { PAGE_PRICE_NOTE, PRICE_SECTIONS, formatItemPrice, priceFullName, pricesOfPage } from './src/app/data/prices';
`;
const out = await build({
  stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
  bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
});
const M = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);

const url = (lang, path) => `${ORIGIN}${lang === 'ka' ? '' : `/${lang}`}${path}/`;
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

/** English meta description of a page, from its prerendered HTML. */
function description(page) {
  const file = join(browserDir, 'en', ...page.path.split('/').filter(Boolean), 'index.html');
  const html = readFileSync(file, 'utf8');
  const m = html.match(/<meta name="description" content="([^"]*)"/);
  if (!m) throw new Error(`no meta description in ${file}`);
  return decode(m[1]).replace(/\s+/g, ' ').trim();
}

/** "English label (ქართული)" - the page name in both languages. */
const label = (p) => `${M.fullLabel(p, 'en')} (${M.fullLabel(p, 'ka')})`;
const item = (p) => `- [${label(p)}](${url('ka', p.path)}): ${description(p)}`;

// ---- sections ------------------------------------------------------------------------
const HALLS = ['mourning-hall', 'hall'];
const COMPANY = ['home', 'prices', 'about', 'locations'];
const pages = M.PAGES;
const hubFirst = (list, hubId) => [...list.filter((p) => p.id === hubId), ...list.filter((p) => p.id !== hubId)];
const sections = [
  ['Services', hubFirst(pages.filter((p) => p.section === 'services' && !HALLS.includes(p.id)), 'services')],
  ['Coffins', hubFirst(pages.filter((p) => p.section === 'coffins'), 'coffins')],
  ['Grave / cemetery', hubFirst(pages.filter((p) => p.section === 'cemetery'), 'cemetery-services')],
  ['Halls', HALLS.map((id) => M.pageById(id))],
  ['Company', COMPANY.map((id) => M.pageById(id))],
];
const listed = new Set(sections.flatMap(([, list]) => list.map((p) => p.id)));
const unlisted = pages.filter((p) => !listed.has(p.id));
if (unlisted.length) {
  console.error(`generate-llms: pages without a section: ${unlisted.map((p) => p.id).join(', ')}`);
  process.exit(1);
}

// ---- facts ------------------------------------------------------------------------------
const { SITE } = M;
const phone = SITE.contact.phone.display;
const hours = SITE.hours.is24_7 ? '24/7' : null;
const branches = [...M.LOCATIONS].sort((a, b) => a.order - b.order);
const branchLine = (l) => `${l.branchName.en} (${l.branchName.ka}): ${l.address.en} (${l.address.ka})`;
const serviceNames = pages.filter((p) => p.kind === 'content' && p.section !== 'coffins').map((p) => M.fullLabel(p, 'en').toLowerCase());

const lines = [];
lines.push(`# ${SITE.brand.en} (${SITE.brand.ka})`, '');
lines.push(`> Funeral services company in Tbilisi, Georgia, operating since ${SITE.foundingYear}.${hours ? ` Open ${hours}.` : ''} Phone: ${phone}.`, '');
lines.push(
  `${SITE.brand.en} (${SITE.brand.ka}) is a funeral home in Tbilisi. Services: ${serviceNames.join('; ')}. It also sells Georgian and Ukrainian coffins. `
  + `It has ${branches.length} branches, each with a mourning hall: ${branches.map((l) => `${l.name.en} (${l.address.en})`).join('; ')}. `
  + `The website is available in Georgian (default, no prefix: ${url('ka', '')}), English (${url('en', '')}) and Russian (${url('ru', '')}). `
  + 'The links below point to the Georgian pages; every page exists in English and Russian under the same path with the /en/ or /ru/ prefix '
  + `(e.g. ${url('en', '/services')}, ${url('ru', '/services')}).`,
  '',
);

for (const [title, list] of sections) {
  lines.push(`## ${title}`, '', ...list.map(item), '');
}

// ---- prices -----------------------------------------------------------------------------
const priced = pages.map((p) => [p, M.pagePrice(p.id)]).filter(([, pr]) => pr);
{
  lines.push('## Prices', '', `All prices in Georgian lari (GEL, ₾). "From" = starting price; the exact price depends on the model. All prices on one page: ${url('ka', M.pageById('prices').path)}`, '');
  for (const s of M.PRICE_SECTIONS) {
    lines.push(`### ${s.title.en} (${s.title.ka})`, '', `Page: ${s.pages.map((id) => url('ka', M.pageById(id).path)).join(' , ')}`, '');
    if (s.id === 'coffins') {
      for (const [p, pr] of priced) {
        if (!pr.models.length) continue;
        const range = pr.maxPrice > pr.minPrice ? ` (${pr.count} models, ${pr.minPrice}-${pr.maxPrice} GEL)` : '';
        lines.push(`- [${label(p)}](${url('ka', p.path)}): from ${pr.minPrice} GEL${range}`);
      }
    }
    for (const i of s.pages.flatMap(M.pricesOfPage)) {
      lines.push(`- ${M.priceFullName(i, 'en')} (${M.priceFullName(i, 'ka')}): ${M.formatItemPrice(i.price, i.unit, 'en', 'GEL')}${i.note ? ` (${i.note.en})` : ''}`);
    }
    const note = M.PAGE_PRICE_NOTE[s.pageId];
    if (note) lines.push('', note.en);
    lines.push('');
  }
  // Per-model prices of the pages that list models.
  for (const [p, { models }] of priced) {
    if (!models.length) continue;
    lines.push('', `### ${label(p)} - price per model`, '', `Page: ${url('ka', p.path)}`, '');
    for (const c of models) lines.push(`- Model No. ${M.modelNumber(c)}, ${c.name.en} (${c.name.ka}): ${c.price} GEL`);
  }
  lines.push('');
}

// ---- contact ----------------------------------------------------------------------------
lines.push('## Contact', '');
lines.push(`- Phone: ${phone} (tel:${SITE.contact.phone.tel})${hours ? `, ${hours}` : ''}`);
for (const l of branches) lines.push(`- ${branchLine(l)}`);
for (const [name, link] of Object.entries(SITE.social)) {
  if (link) lines.push(`- ${name[0].toUpperCase()}${name.slice(1)}: ${link}`);
}
lines.push(`- Branches, map and directions: ${url('ka', M.pageById('locations').path)}`, '');

const text = `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
writeFileSync(join(browserDir, 'llms.txt'), text, 'utf8');
console.log(`llms.txt: ${pages.length} pages, ${priced.length} priced page(s), ${branches.length} branches -> ${join(browserDir, 'llms.txt')}`);
