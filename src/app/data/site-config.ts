/**
 * Site-wide facts that may change (phone, links, founding year, ...).
 * Change a value here and every page, the footer, the header, the floating
 * buttons and the JSON-LD pick it up - no component holds a copy.
 *
 * `null` = not used yet; every place that would show it hides itself.
 */

export type Lang = 'ka' | 'en' | 'ru';
export const LANGS: Lang[] = ['ka', 'en', 'ru'];
export const DEFAULT_LANG: Lang = 'ka';

export const SITE = {
  brand: { ka: 'რიტუალ სერვისი', en: 'Ritual Service', ru: 'Ритуал Сервис' } as Record<Lang, string>,
  domain: 'https://ritualservice.ge',
  /** Confirmed by the client: the business was founded in 2011. */
  foundingYear: 2011,
  /** Evaluated when the bundle loads, i.e. at build/prerender time and in the browser. */
  get yearsInBusiness(): number {
    return new Date().getFullYear() - this.foundingYear;
  },
  hours: { is24_7: true },
  contact: {
    phone: { display: '+995 557 55 61 16', tel: '+995557556116' },
    // Only phone + Facebook for now; null = hidden everywhere (header, footer,
    // floating buttons, schema sameAs).
    whatsapp: null as string | null,
    viber: null as string | null,
    email: null as string | null,
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100075978162042' as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    youtube: null as string | null,
  },
  /** Existing footer/breadcrumb link, unchanged. */
  partners: { memento: 'https://www.memento.ge/' },
  /**
   * Google Maps browser key (restricted to our domains, Maps JavaScript API +
   * Maps Static API). Public by design: it is in every page. Also in
   * src/index.html (Maps bootstrap loader), which cannot import this file;
   * scripts/generate-static-map.mjs fails the build if the two differ. Static
   * Maps URLs are signed at build time with MAPS_URL_SIGNING_SECRET (.env),
   * which never goes into the source or the build output.
   */
  maps: { apiKey: 'AIzaSyA0y9wta4SAyQk034aGXuawsad6Z_Rgv6g' },
  /** Default social preview image (absolute URL is built from `domain`). */
  ogImage: '/images/logo300.png',
};

/** Non-null social profile URLs (schema `sameAs`, social icons). */
export function socialLinks(): string[] {
  return Object.values(SITE.social).filter((v): v is string => !!v);
}

/** Russian plural form for "год": 1 год, 2-4 года, 5 и больше: лет, 21 год ... */
export function ruYears(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'год';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'года';
  return 'лет';
}
