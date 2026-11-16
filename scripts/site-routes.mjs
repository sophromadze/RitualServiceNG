/**
 * Shared helpers for the build/verification scripts.
 * The single route list is prerender-routes.txt (also used by angular.json).
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ORIGIN = 'https://ritualservice.ge';
export const LANGS = ['ka', 'en', 'ru'];

/** All prerendered routes, e.g. ['/', '/about', '/en', '/ru/404', ...] */
export function prerenderRoutes() {
  return readFileSync(join(ROOT, 'prerender-routes.txt'), 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
}

export function isErrorPage(route) {
  return /(^|\/)404$/.test(route);
}

/** '/ru/services/x' -> { lang: 'ru', path: '/services/x' }; '/' -> { lang: 'ka', path: '' } */
export function splitRoute(route) {
  let p = route.replace(/\/+$/, '');
  const m = p.match(/^\/(en|ru)(?=\/|$)/);
  const lang = m ? m[1] : 'ka';
  if (m) p = p.slice(m[0].length);
  return { lang, path: p };
}

/** Absolute URL with trailing slash (the canonical form). */
export function absoluteUrl(lang, path) {
  return `${ORIGIN}${lang === 'ka' ? '' : '/' + lang}${path}/`;
}

/** Indexable pages: [{ route, lang, path, url }] */
export function indexablePages() {
  return prerenderRoutes()
    .filter((r) => !isErrorPage(r))
    .map((route) => {
      const { lang, path } = splitRoute(route);
      return { route, lang, path, url: absoluteUrl(lang, path) };
    });
}

/** Location of the prerendered HTML file for a route inside dist/<project>/browser. */
export function pageFile(browserDir, route) {
  const clean = route.replace(/^\/+|\/+$/g, '');
  return clean ? join(browserDir, clean, 'index.html') : join(browserDir, 'index.html');
}
