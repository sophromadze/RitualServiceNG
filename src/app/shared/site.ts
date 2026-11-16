/**
 * Single source of truth for site-wide facts and URL rules.
 * Anything that is shown to users in several places (phone, years of
 * experience, branch addresses) MUST come from here.
 */

export const SITE_ORIGIN = 'https://ritualservice.ge';

// ---- Phone -----------------------------------------------------------------
export const PHONE_DISPLAY = '+995 557 55 61 16';
export const PHONE_TEL = 'tel:+995557556116';
export const PHONE_E164 = '+995557556116';

// ---- Social ----------------------------------------------------------------
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100075978162042';

// ---- Years of experience ----------------------------------------------------
/** Company founding year. Years of experience are derived from it, so the
 *  number updates automatically with every build in a new calendar year. */
export const FOUNDING_YEAR = 2004;
export const YEARS_EXPERIENCE = new Date().getFullYear() - FOUNDING_YEAR;

/** Russian plural form for "год": 1 год, 2-4 года, 5-20 лет, 21 год, 22 года ... */
export function ruYears(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'год';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'года';
  return 'лет';
}

// ---- Languages & pages -------------------------------------------------------
export type Lang = 'ka' | 'en' | 'ru';
export const LANGS: Lang[] = ['ka', 'en', 'ru'];
export const DEFAULT_LANG: Lang = 'ka';

/** Every indexable page path (language-neutral, no trailing slash, '' = home).
 *  Each one exists in all three languages. Must match prerender-routes.txt. */
export const PAGE_PATHS: string[] = [
  '',
  '/about',
  '/locations',
  '/services',
  '/products',
  '/services/hearse',
  '/services/transportation',
  '/services/mourning-hall',
  '/services/grave-preparation',
  '/services/metal-letters',
  '/services/embalming-dressing',
  '/services/microbus',
  '/services/hall',
  '/services/cemetery-decoration',
  '/services/grave-stones',
  '/services/lifting-machine',
  '/products/coffins',
  '/products/shrouds',
  '/products/refrigeration',
  '/products/cemetery-accessories',
];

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

/** Absolute canonical URL, always with trailing slash. */
export function absoluteUrl(lang: Lang, path: string): string {
  return `${SITE_ORIGIN}${localizedPath(lang, path)}`;
}

// ---- Branches (NAP data) ------------------------------------------------------
export interface Branch {
  id: 'digomi' | 'gldani' | 'jikia';
  name: Record<Lang, string>;
  street: Record<Lang, string>;
}

export const LOCALITY: Record<Lang, string> = { ka: 'თბილისი', en: 'Tbilisi', ru: 'Тбилиси' };

export const BRANCHES: Branch[] = [
  {
    id: 'digomi',
    name: { ka: 'დიღომი', en: 'Digomi', ru: 'Дигоми' },
    street: { ka: 'ნოდარ ბოხუას ქ. 14', en: '14 Nodar Bokhua St', ru: 'ул. Нодара Бохуа, 14' },
  },
  {
    id: 'gldani',
    name: { ka: 'გლდანი', en: 'Gldani', ru: 'Глдани' },
    street: { ka: 'გრ. ოშკელის ქ. 4', en: '4 Gr. Oshkeli St', ru: 'ул. Гр. Ошкели, 4' },
  },
  {
    id: 'jikia',
    name: { ka: 'ჯიქია', en: 'Jikia', ru: 'Джикия' },
    street: { ka: 'ალ. იოსელიანის ქ. 96', en: '96 Al. Ioseliani St', ru: 'ул. Ал. Иоселиани, 96' },
  },
];
