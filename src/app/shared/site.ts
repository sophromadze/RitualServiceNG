/**
 * URL rules + convenience re-exports of the site facts.
 * The facts themselves live in src/app/data/ (site-config.ts, locations.ts,
 * site-structure.ts) - change them there, never here.
 */
import { DEFAULT_LANG, LANGS, Lang, SITE, ruYears } from '../data/site-config';
import { CITY, LOCATIONS, LocationId } from '../data/locations';
import { PAGE_PATHS as STRUCTURE_PATHS, PageNode, pageById } from '../data/site-structure';

export { DEFAULT_LANG, LANGS, ruYears };
export type { Lang };

export const SITE_ORIGIN = SITE.domain;

// ---- Phone -----------------------------------------------------------------
export const PHONE_DISPLAY = SITE.contact.phone.display;
export const PHONE_E164 = SITE.contact.phone.tel;
export const PHONE_TEL = `tel:${SITE.contact.phone.tel}`;

// ---- Social ----------------------------------------------------------------
export const FACEBOOK_URL = SITE.social.facebook;

// ---- Years of experience ----------------------------------------------------
export const FOUNDING_YEAR = SITE.foundingYear;
export const YEARS_EXPERIENCE = SITE.yearsInBusiness;

// ---- Pages -------------------------------------------------------------------
/** Every indexable page path (language-neutral, no trailing slash, '' = home),
 *  from data/site-structure.ts. Each exists in all three languages. */
export const PAGE_PATHS: string[] = STRUCTURE_PATHS;

export interface ParsedUrl {
  lang: Lang;
  /** language-neutral path without trailing slash, '' for home */
  path: string;
  /** true when the path is one of PAGE_PATHS */
  known: boolean;
}

/** Parse any router/browser URL ("/ru/services/x/?a=1#b") into lang + path. */
export function parseUrl(url: string): ParsedUrl {
  let p = (url || '/').split(/[?#]/)[0];
  p = p.replace(/\/{2,}/g, '/').replace(/\/+$/, '');
  let lang: Lang = DEFAULT_LANG;
  const m = p.match(/^\/(en|ru)(?=\/|$)/);
  if (m) {
    lang = m[1] as Lang;
    p = p.slice(m[0].length);
  }
  return { lang, path: p, known: PAGE_PATHS.includes(p) };
}

/** Site-relative URL with trailing slash: ('ru','/services/x') -> '/ru/services/x/' */
export function localizedPath(lang: Lang, path: string): string {
  const prefix = lang === DEFAULT_LANG ? '' : `/${lang}`;
  return `${prefix}${path}/`;
}

/**
 * THE helper for every internal page link (routerLink / href): absolute,
 * language-aware, trailing slash. ('ru', 'hearse') -> '/ru/services/hearse/'.
 * Never build page links by hand - a relative link ('services/x') resolves
 * against the current URL and produces /services/services/x.
 */
export function pageHref(lang: Lang, page: PageNode | string): string {
  return localizedPath(lang, (typeof page === 'string' ? pageById(page) : page).path);
}

/** Absolute canonical URL, always with trailing slash. */
export function absoluteUrl(lang: Lang, path: string): string {
  return `${SITE_ORIGIN}${localizedPath(lang, path)}`;
}

// ---- Branches (NAP data, from data/locations.ts) -------------------------------
export interface Branch {
  id: LocationId;
  name: Record<Lang, string>;
  street: Record<Lang, string>;
  lat: number;
  lng: number;
  mapsUrl: string;
}

export const LOCALITY: Record<Lang, string> = CITY;

export const BRANCHES: Branch[] = LOCATIONS.map(({ id, name, street, lat, lng, mapsUrl }) => ({ id, name, street, lat, lng, mapsUrl }));
