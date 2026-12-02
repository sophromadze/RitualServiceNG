#!/usr/bin/env node
/**
 * Screenshots of the five design proposals for the comparison gallery.
 *
 *   npm run build                      (production build with prerender)
 *   npm run screenshots:designs        (all designs x pages x 1440/390)
 *
 * Options:
 *   --designs=1,3       only these proposals (default 1-5)
 *   --pages=home,404    only these page slugs (see PAGES)
 *   --widths=1440       only these viewport widths (1440 and/or 390)
 *   --no-full           skip the full-page shots (above-the-fold only)
 *
 * Output: design-proposals/screenshots/<design>/<page>-<width>-{fold,full}.webp
 *         design-proposals/screenshots/<design>/header-<width>.webp  (header only,
 *         1920/1440/1024/768/390, at 2x pixel density to judge the ornament on retina)
 *
 * How the design is chosen: the production build has no switcher (dev only),
 * so the script serves dist/ over HTTP and sets <html data-design="N"> in the
 * page - exactly what the dev switcher does. Motion is reduced (no fades
 * caught half-way), lazy images are scrolled into view before the full shot.
 * First run on a new machine: `npx playwright install chromium`.
 */
import { createServer } from 'node:http';
import { readFile, mkdir, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = resolve('dist/ritual-service-ng/browser');
const OUT = resolve('design-proposals/screenshots');

export const PAGES = [
  { slug: 'home', path: '/' },
  { slug: 'services', path: '/services/' },
  { slug: 'primary-ritual-service', path: '/services/primary-ritual-service/' },
  { slug: 'coffins', path: '/products/coffins/' },
  { slug: 'coffins-georgian', path: '/products/coffins/georgian/' },
  { slug: 'mourning-hall', path: '/services/mourning-hall/' },
  { slug: 'cemetery-services', path: '/cemetery-services/' },
  { slug: '404', path: '/404/' },
  // phones only: the open menu with the first group expanded
  { slug: 'mobile-menu', path: '/services/primary-ritual-service/', widths: [390], click: ['.mobile-menu-toggle', '.mobile-nav-toggle'], foldOnly: true },
  // desktop: the first dropdown open (mega menu in design 3)
  { slug: 'menu-desktop', path: '/services/primary-ritual-service/', widths: [1440], hover: '.nav-item.dropdown', foldOnly: true },
  // the header alone (plus the band some designs hang under it), 2x density
  { slug: 'header', path: '/services/primary-ritual-service/', header: true },
];
const HEADER_WIDTHS = [1920, 1440, 1024, 768, 390];
const VIEWPORTS = {
  1440: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  390: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const designs = (arg('designs') ?? '1,2,3,4,5').split(',');
const pages = arg('pages') ? PAGES.filter((p) => arg('pages').split(',').includes(p.slug)) : PAGES;
const widths = (arg('widths') ?? '1440,390').split(',').map(Number);
const full = !process.argv.includes('--no-full');

// ---- tiny static server for dist/ (directory index, like Apache) ------------------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  try {
    let file = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(ROOT)) throw new Error('outside root');
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(await readFile(join(ROOT, '404/index.html')).catch(() => 'not found'));
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

// External requests (Google Maps, analytics, Font Awesome CDN) are allowed except
// tracking, so the icons render like on the live site.
const BLOCK = /googletagmanager|google-analytics|maps\.googleapis/;

const browser = await chromium.launch();
let count = 0;
try {
  for (const width of widths) {
    const context = await browser.newContext({ ...VIEWPORTS[width], reducedMotion: 'reduce' });
    await context.route(BLOCK, (route) => route.abort());
    const page = await context.newPage();
    for (const design of designs) {
      const dir = join(OUT, design);
      await mkdir(dir, { recursive: true });
      for (const p of pages) {
        if (p.header || (p.widths && !p.widths.includes(width))) continue;
        await page.goto(base + p.path, { waitUntil: 'load', timeout: 30000 });
        await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
        await page.evaluate((d) => { document.documentElement.dataset.design = d; }, design);
        // lazy images + webfonts of this design
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          window.scrollTo(0, 0);
          const settle = Promise.all([
            document.fonts.ready,
            ...[...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; })),
          ]);
          await Promise.race([settle, new Promise((r) => setTimeout(r, 4000))]);
        });
        for (const sel of p.click ?? []) await page.click(sel);
        if (p.hover) await page.hover(p.hover);
        await page.waitForTimeout(p.click || p.hover ? 500 : 250);
        const name = `${p.slug}-${width}`;
        // WebP stops at 16383px: very long phone pages (2x) are scaled down to fit
        const save = async (buf, kind) => {
          const { height } = await sharp(buf).metadata();
          const img = height > 16000 ? sharp(buf).resize({ height: 16000 }) : sharp(buf);
          return img.webp({ quality: 78 }).toFile(join(dir, `${name}-${kind}.webp`));
        };
        await save(await page.screenshot({ fullPage: false }), 'fold');
        if (full && !p.foldOnly) await save(await page.screenshot({ fullPage: true }), 'full');
        count++;
        process.stdout.write(`\r${design} ${name}                    `);
      }
    }
    await context.close();
  }

  // header strips
  if (pages.some((p) => p.header)) {
    const p = pages.find((x) => x.header);
    for (const width of HEADER_WIDTHS) {
      const context = await browser.newContext({ viewport: { width, height: 700 }, deviceScaleFactor: 2, isMobile: width < 800, hasTouch: width < 800, reducedMotion: 'reduce' });
      await context.route(BLOCK, (route) => route.abort());
      const page = await context.newPage();
      for (const design of designs) {
        await mkdir(join(OUT, design), { recursive: true });
        await page.goto(base + p.path, { waitUntil: 'load', timeout: 30000 });
        await page.evaluate(async (d) => { document.documentElement.dataset.design = d; await document.fonts.ready; }, design);
        await page.waitForTimeout(600);
        // header + whatever hangs under it (bands), up to the breadcrumb
        const bottom = await page.evaluate(() => Math.ceil(document.querySelector('.breadcrumb-nav').getBoundingClientRect().top));
        const buf = await page.screenshot({ clip: { x: 0, y: 0, width, height: bottom + 8 } });
        await sharp(buf).webp({ quality: 85 }).toFile(join(OUT, design, `header-${width}.webp`));
        count++;
        process.stdout.write(`
${design} header-${width}                    `);
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log(`\n${count} page shots written to ${OUT}`);
