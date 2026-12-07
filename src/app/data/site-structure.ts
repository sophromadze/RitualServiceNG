import { Lang } from './site-config';

/**
 * Single source of truth for the information architecture.
 *
 * Read by: header + footer navigation, breadcrumbs (+ BreadcrumbList JSON-LD),
 * hub pages, related blocks, the home page, app.routes.ts and
 * scripts/generate-routes.mjs (prerender-routes.txt, routes.txt, sitemap.xml
 * and the redirect block in public/.htaccess).
 *
 * URLs are the same in every language; only the prefix differs
 * ('' for ka, '/en', '/ru'), so one language-neutral `path` per page.
 */

export type SectionId = 'services' | 'coffins' | 'cemetery' | 'general';
/** Sections that have a dropdown menu in the header (and a hub page). */
export type DropdownSection = 'services' | 'coffins' | 'cemetery';
export type PageKind = 'home' | 'hub' | 'content' | 'about' | 'locations';

export interface NavPlacement {
  section: DropdownSection;
  /** Menu position; a child uses its parent's number + a fraction (1.1, 1.2 ...) so it sorts right under it. */
  order: number;
}

export interface PageNode {
  id: string;
  kind: PageKind;
  /** Primary section (drives breadcrumbs and active nav state). */
  section: SectionId;
  /** Language-neutral path without trailing slash; '' = home. */
  path: string;
  /** Short label: header, mobile menu, footer, breadcrumbs. */
  navLabel: Record<Lang, string>;
  /** Full name where navLabel is shortened (home section title, JSON-LD). Defaults to navLabel. */
  fullLabel?: Record<Lang, string>;
  /** Logical parent for breadcrumbs (may differ from the URL, e.g. cemetery pages live under /services/). */
  parentId?: string;
  /** Card/hub image. Omitted = media placeholder. */
  image?: string;
  /** Dropdown menus this page appears in (a page may appear in more than one). */
  nav?: NavPlacement[];
  /** Shown in the top-level navigation bar (hubs, about, locations). */
  inNav: boolean;
  /** Sitemap <lastmod> (YYYY-MM-DD): date the page content last changed. */
  lastmod: string;
}

const RESTRUCTURE_DATE = '2026-11-30';
/** Revision 2: restored pages, old content merged back, coffins split. */
const REVISION2_DATE = '2026-12-02';
/** Wooden crosses split into two pages, image and layout batch. */
const CROSS_SPLIT_DATE = '2026-12-07';

export const PAGES: PageNode[] = [
  {
    id: 'home', kind: 'home', section: 'general', path: '', inNav: false, lastmod: RESTRUCTURE_DATE,
    navLabel: { ka: 'მთავარი', en: 'Home', ru: 'Главная' },
  },

  // ---- Services -------------------------------------------------------------
  {
    id: 'services', kind: 'hub', section: 'services', path: '/services', parentId: 'home', inNav: true, lastmod: RESTRUCTURE_DATE,
    navLabel: { ka: 'სერვისები', en: 'Services', ru: 'Услуги' },
  },
  {
    id: 'primary-ritual-service', kind: 'content', section: 'services', path: '/services/primary-ritual-service',
    parentId: 'services', inNav: false, lastmod: REVISION2_DATE, image: '/images/balzamireba.webp',
    nav: [{ section: 'services', order: 1 }],
    navLabel: { ka: 'პირველადი სარიტუალო მომსახურება', en: 'Primary Funeral Service', ru: 'Первичные ритуальные услуги' },
  },
  {
    id: 'embalming-dressing', kind: 'content', section: 'services', path: '/services/embalming-dressing',
    parentId: 'primary-ritual-service', inNav: false, lastmod: REVISION2_DATE, image: '/images/balzamireba.webp',
    nav: [{ section: 'services', order: 1.1 }],
    navLabel: { ka: 'ბალზამირება, გრიმი, ჩაცმა', en: 'Embalming, Makeup, Dressing', ru: 'Бальзамирование, грим, одевание' },
  },
  {
    // URL kept under /products/ (rankings); menu + breadcrumb: primary service.
    id: 'shrouds', kind: 'content', section: 'services', path: '/products/shrouds',
    parentId: 'primary-ritual-service', inNav: false, lastmod: REVISION2_DATE, image: '/images/sudarebi.webp',
    nav: [{ section: 'services', order: 1.2 }],
    navLabel: { ka: 'სუდარა და ზეწარი', en: 'Shrouds', ru: 'Саваны' },
  },
  {
    // Split from /products/wooden-crosses (2026-12-07): the hand cross belongs to the primary service.
    id: 'hand-cross', kind: 'content', section: 'services',
    path: '/products/hand-cross', parentId: 'primary-ritual-service',
    inNav: false, lastmod: CROSS_SPLIT_DATE, image: '/images/wood-hand-cross1.jpeg',
    nav: [{ section: 'services', order: 1.4 }],
    navLabel: { ka: 'ხელის ხის ჯვარი', en: 'Wooden Hand Cross', ru: 'Ручной деревянный крест' },
  },
  {
    id: 'refrigeration', kind: 'content', section: 'services', path: '/products/refrigeration',
    parentId: 'primary-ritual-service', inNav: false, lastmod: REVISION2_DATE, image: '/images/kubo-macivrebi.webp',
    nav: [{ section: 'services', order: 1.3 }],
    navLabel: { ka: 'სასახლე მაცივრები', en: 'Refrigeration', ru: 'Холодильники' },
  },
  {
    id: 'transportation', kind: 'content', section: 'services', path: '/services/transportation',
    parentId: 'services', inNav: false, lastmod: REVISION2_DATE, image: '/images/gadasveneba.webp',
    nav: [{ section: 'services', order: 2 }],
    navLabel: { ka: 'გადასვენება', en: 'Transportation', ru: 'Перевозка' },
  },
  {
    id: 'hearse', kind: 'content', section: 'services', path: '/services/hearse',
    parentId: 'transportation', inNav: false, lastmod: REVISION2_DATE, image: '/images/katafalka2.jpeg',
    nav: [{ section: 'services', order: 2.1 }],
    navLabel: { ka: 'კატაფალკის მომსახურება', en: 'Hearse Service', ru: 'Услуги катафалка' },
  },
  {
    id: 'hall', kind: 'content', section: 'services', path: '/services/hall',
    parentId: 'services', inNav: false, lastmod: REVISION2_DATE, image: '/images/saqelexo-darbazi1.jpeg',
    nav: [{ section: 'services', order: 3 }],
    navLabel: { ka: 'საქელეხო დარბაზი', en: 'Memorial Reception Hall', ru: 'Зал для поминок' },
  },
  {
    id: 'microbus', kind: 'content', section: 'services', path: '/services/microbus',
    parentId: 'hall', inNav: false, lastmod: REVISION2_DATE, image: '/images/marshutka.webp',
    nav: [{ section: 'services', order: 3.1 }],
    navLabel: { ka: 'სტუმრების ტრანსპორტირება', en: 'Guest Transportation', ru: 'Перевозка гостей' },
  },
  {
    id: 'mourning-hall', kind: 'content', section: 'services', path: '/services/mourning-hall',
    parentId: 'services', inNav: false, lastmod: REVISION2_DATE, image: '/images/sapanashvide-darbazi-2.jpeg',
    nav: [{ section: 'services', order: 4 }],
    navLabel: { ka: 'საპანაშვიდე დარბაზები', en: 'Mourning Halls', ru: 'Траурные залы' },
  },
  {
    id: 'lifting-machine', kind: 'content', section: 'cemetery', path: '/services/lifting-machine',
    parentId: 'cemetery-services', inNav: false, lastmod: RESTRUCTURE_DATE, image: '/images/chasasvenebeli-lifti.webp',
    nav: [{ section: 'cemetery', order: 2.5 }],
    navLabel: { ka: 'ჩასასვენებელი ლიფტი', en: 'Lifting Machine', ru: 'Подъемная машина' },
  },

  // ---- Coffins (dropdown; /products itself redirects to the overview) --------
  {
    id: 'coffins', kind: 'content', section: 'coffins', path: '/products/coffins',
    parentId: 'home', inNav: true, lastmod: REVISION2_DATE, image: '/images/kuboebi-3.webp',
    navLabel: { ka: 'სასახლეები', en: 'Coffins', ru: 'Гробы' },
  },
  {
    // No Italian category: "იტალიური ..." are names of Georgian models.
    id: 'coffins-georgian', kind: 'content', section: 'coffins', path: '/products/coffins/georgian',
    parentId: 'coffins', inNav: false, lastmod: REVISION2_DATE, image: '/images/geo-coffin3.jpeg',
    nav: [{ section: 'coffins', order: 1 }],
    navLabel: { ka: 'ქართული სასახლეები', en: 'Georgian Coffins', ru: 'Грузинские гробы' },
  },
  {
    id: 'coffins-ukrainian', kind: 'content', section: 'coffins', path: '/products/coffins/ukrainian',
    parentId: 'coffins', inNav: false, lastmod: REVISION2_DATE, image: '/images/ukr-coffins7.jpeg',
    nav: [{ section: 'coffins', order: 2 }],
    navLabel: { ka: 'უკრაინული სასახლეები', en: 'Ukrainian Coffins', ru: 'Украинские гробы' },
  },

  // ---- Cemetery services (URLs stay under /services/ to keep rankings) -------
  {
    id: 'cemetery-services', kind: 'hub', section: 'cemetery', path: '/cemetery-services', parentId: 'home', inNav: true, lastmod: RESTRUCTURE_DATE,
    navLabel: { ka: 'საფლავი', en: 'Cemetery', ru: 'Кладбище' },
    fullLabel: { ka: 'სასაფლაოს მომსახურება', en: 'Cemetery Services', ru: 'Услуги на кладбище' },
  },
  {
    id: 'cemetery-decoration', kind: 'content', section: 'cemetery', path: '/services/cemetery-decoration',
    parentId: 'cemetery-services', inNav: false, lastmod: REVISION2_DATE, image: '/images/sasaflao.webp',
    nav: [{ section: 'cemetery', order: 1 }],
    navLabel: { ka: 'საფლავის მოპირკეთება', en: 'Grave Cladding', ru: 'Облицовка могил' },
  },
  {
    id: 'grave-preparation', kind: 'content', section: 'cemetery', path: '/services/grave-preparation',
    parentId: 'cemetery-services', inNav: false, lastmod: REVISION2_DATE, image: '/images/samarxis-gachra.webp',
    nav: [{ section: 'cemetery', order: 2 }],
    navLabel: { ka: 'საფლავის ამოჭრა', en: 'Grave Digging', ru: 'Копание могилы' },
  },
  {
    id: 'grave-stones', kind: 'content', section: 'cemetery', path: '/services/grave-stones',
    parentId: 'cemetery-services', inNav: false, lastmod: REVISION2_DATE, image: '/images/saflavis-qva1-cutout.png',
    nav: [{ section: 'cemetery', order: 3 }],
    navLabel: { ka: 'საფლავის ქვები და მონტაჟი', en: 'Gravestones and Installation', ru: 'Надгробные камни и установка' },
  },
  {
    id: 'metal-letters', kind: 'content', section: 'cemetery', path: '/services/metal-letters',
    parentId: 'cemetery-services', inNav: false, lastmod: REVISION2_DATE, image: '/images/litonis-warwerebi.webp',
    nav: [{ section: 'cemetery', order: 4 }],
    navLabel: { ka: 'წარწერები და ქვაზე ხატვა', en: 'Inscriptions and Stone Painting', ru: 'Надписи и роспись на камне' },
  },
  // TEMP-HIDDEN: sculptures
  //   {
  //     id: 'sculptures', kind: 'content', section: 'cemetery', path: '/services/sculptures', // TEMP-HIDDEN: sculptures
  //     parentId: 'cemetery-services', inNav: false, lastmod: RESTRUCTURE_DATE,
  //     nav: [{ section: 'cemetery', order: 5 }],
  //     navLabel: { ka: 'ქანდაკებები', en: 'Sculptures', ru: 'Скульптуры' }, // TEMP-HIDDEN: sculptures
  //   },
  // TEMP-HIDDEN: qr-codes - restore this entry, the registry and hub entries to re-enable QR codes.
  // {
  // id: 'qr-codes', kind: 'content', section: 'cemetery', path: '/services/qr-codes', // TEMP-HIDDEN: qr-codes
  // parentId: 'cemetery-services', inNav: false, lastmod: RESTRUCTURE_DATE,
  // nav: [{ section: 'cemetery', order: 6 }],
  // navLabel: { ka: 'QR კოდები', en: 'QR Codes', ru: 'QR-коды' }, // TEMP-HIDDEN: qr-codes
  // },

  {
    // URL kept under /products/ (rankings); menu + breadcrumb: cemetery.
    id: 'cemetery-accessories', kind: 'content', section: 'cemetery', path: '/products/cemetery-accessories',
    parentId: 'cemetery-services', inNav: false, lastmod: REVISION2_DATE, image: '/images/saflavis-aqsesuarebi1.jpeg',
    nav: [{ section: 'cemetery', order: 7 }],
    navLabel: { ka: 'სასაფლაოს აქსესუარები', en: 'Cemetery Accessories', ru: 'Кладбищенские аксессуары' },
  },
  {
    // Split from /products/wooden-crosses (2026-12-07); the old URL redirects here.
    id: 'cemetery-cross', kind: 'content', section: 'cemetery',
    path: '/products/cemetery-cross', parentId: 'cemetery-services',
    inNav: false, lastmod: CROSS_SPLIT_DATE, image: '/images/wood-cross1.jpeg',
    nav: [{ section: 'cemetery', order: 7.1 }],
    navLabel: { ka: 'სასაფლაოს ხის ჯვარი', en: 'Wooden Grave Cross', ru: 'Деревянный крест на могилу' },
  },

  // ---- General ----------------------------------------------------------------
  {
    id: 'about', kind: 'about', section: 'general', path: '/about', parentId: 'home', inNav: true, lastmod: '2026-11-17',
    navLabel: { ka: 'ჩვენს შესახებ', en: 'About Us', ru: 'О нас' },
  },
  {
    id: 'locations', kind: 'locations', section: 'general', path: '/locations', parentId: 'home', inNav: true, lastmod: RESTRUCTURE_DATE,
    navLabel: { ka: 'ფილიალები', en: 'Locations', ru: 'Филиалы' },
  },
];

/** Hub page id of each dropdown section. */
export const SECTION_HUB: Record<DropdownSection, string> = {
  services: 'services',
  coffins: 'coffins',
  cemetery: 'cemetery-services',
};

/** Top-level navigation order. */
export const TOP_NAV: string[] = ['services', 'coffins', 'cemetery-services', 'about', 'locations'];

/**
 * Old URLs whose topic moved into another page: 301 in every language
 * (.htaccess, generated) and redirectTo in the Angular router.
 */
export const REDIRECTS: { from: string; to: string; note?: string }[] = [
  // The products hub was dropped (coffins became a top-level link).
  // (Revision 1 also redirected embalming-dressing, shrouds, refrigeration,
  // hearse and microbus; Revision 2 restored them as pages.)
  { from: '/products', to: '/products/coffins' },
  // The combined wooden crosses page was split (hand cross / cemetery cross).
  { from: '/products/wooden-crosses', to: '/products/cemetery-cross' },
  // TEMP-HIDDEN: sculptures - page hidden; remove this redirect when restoring it.
  { from: '/services/sculptures', to: '/cemetery-services', note: 'TEMP-HIDDEN: sculptures' },
];

/**
 * Angular redirect routes of one language. redirectTo MUST be absolute
 * ('/en/products/coffins/'): a relative redirectTo is resolved against the
 * matched segments and produced /services/services/... (Revision 2 bug).
 * Checked by scripts/check-dist.mjs.
 */
export function redirectRoutes(lang: Lang): { path: string; redirectTo: string; pathMatch: 'full' }[] {
  const prefix = lang === 'ka' ? '' : `/${lang}`;
  return REDIRECTS.map((r) => ({ path: r.from.replace(/^\//, ''), redirectTo: `${prefix}${r.to}/`, pathMatch: 'full' as const }));
}

// ---- helpers ------------------------------------------------------------------

const BY_ID = new Map(PAGES.map((p) => [p.id, p]));

export function pageById(id: string): PageNode {
  const p = BY_ID.get(id);
  if (!p) throw new Error(`Unknown page id "${id}"`);
  return p;
}

export function pageByPath(path: string): PageNode | undefined {
  return PAGES.find((p) => p.path === path);
}

/** Pages of a dropdown section, in menu order. */
export function navItems(section: DropdownSection): PageNode[] {
  return PAGES
    .filter((p) => p.nav?.some((n) => n.section === section))
    .sort((a, b) => order(a, section) - order(b, section));
}

/**
 * True when the page is a child of another item of the same menu (e.g.
 * "ბალზამირება" under "პირველადი სარიტუალო მომსახურება"): shown indented
 * directly under its parent, in the same dropdown (no nested flyouts).
 */
export function isNavChild(p: PageNode, section: DropdownSection): boolean {
  if (!p.parentId || p.parentId === SECTION_HUB[section]) return false;
  const parent = BY_ID.get(p.parentId);
  return !!parent?.nav?.some((n) => n.section === section);
}

function order(p: PageNode, section: string): number {
  return p.nav?.find((n) => n.section === section)?.order ?? 99;
}

/** Breadcrumb trail from home to the page (inclusive). */
export function ancestry(id: string): PageNode[] {
  const trail: PageNode[] = [];
  let cur: PageNode | undefined = BY_ID.get(id);
  while (cur) {
    trail.unshift(cur);
    cur = cur.parentId ? BY_ID.get(cur.parentId) : undefined;
  }
  return trail;
}

export function fullLabel(p: PageNode, lang: Lang): string {
  return (p.fullLabel ?? p.navLabel)[lang];
}

/** Every indexable language-neutral path. */
export const PAGE_PATHS: string[] = PAGES.map((p) => p.path);
