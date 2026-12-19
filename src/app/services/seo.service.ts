import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import {
  BRANCHES, LANGS, Lang, PHONE_E164, SITE_ORIGIN,
  absoluteUrl, parseUrl,
} from '../shared/site';
import { SITE, socialLinks } from '../data/site-config';
import { CITY } from '../data/locations';
import {
  DropdownSection, PageNode, SECTION_HUB, TOP_NAV, ancestry, fullLabel, navItems, pageById, pageByPath,
} from '../data/site-structure';
import { LanguageService } from './language.service';
import { fromPriceSpecification, pagePrice } from '../data/page-prices';
import { DESKTOP_MEDIA, MOBILE_MEDIA, SIZES, imgSrcset } from '../shared/responsive-image';

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface BreadcrumbItem {
  name: string;
  /** language-neutral path, '' = home */
  path: string;
}

const HTML_LANG: Record<Lang, string> = { ka: 'ka', en: 'en', ru: 'ru' };
const OG_LOCALE: Record<Lang, string> = { ka: 'ka_GE', en: 'en_US', ru: 'ru_RU' };
const ORG_NAME: Record<Lang, string> = SITE.brand;
export const FUNERAL_HOME_ID = `${SITE_ORIGIN}/#funeralhome`;
/** id of the single JSON-LD <script> of every page (replaced, never appended). */
const JSON_LD_ID = 'ld-json';
/** City of the business in schema (addressLocality / areaServed), the same in every language. */
const SCHEMA_CITY = CITY.en;

/**
 * Head management that works identically during prerender (SSG) and in the
 * browser:
 *  - <title>, description, keywords, Open Graph / Twitter (per page component)
 *  - <html lang>, canonical, hreflang alternates, robots (per route, on every
 *    NavigationEnd - including the server render)
 *  - one JSON-LD @graph per page (<script id="ld-json">, set by the page
 *    component, replaced in place - never duplicated): the FuneralHome with
 *    its branches, the page's own blocks and the BreadcrumbList
 */
@Injectable({
  providedIn: 'root'
})
export class SeoService {

  // NOTE: titles/descriptions are intentionally unchanged.
  private defaultSEO = {
    ka: {
      title: 'დამკრძალავი ბიურო - Ritual Service',
      description: 'რიტუალ სერვისი - პროფესიონალური დამკრძალავი ბიურო თბილისში. ბალზამირება, კატაფალკა, ქვაზე ხატვა, გადასვენება. სარიტუალო მომსახურება 24/7.',
      keywords: 'დამკრძალავი ბიურო, სარიტუალო სახლი, ბალზამირება, კატაფალკა, ქვაზე ხატვა, გადასვენება, damkrdzalavi biuro, მიცვალებულის ჩაცმა, საფლავის მოპირკეთება, ფერადი სურათის დამზადება, ლითონის ასოებით წარწერა'
    },
    en: {
      title: 'Funeral Bureau - Ritual Service',
      description: 'Ritual Service - Professional funeral home in Tbilisi. Embalming, hearse services, stone engraving, transportation. 24/7 funeral services.',
      keywords: 'funeral home, funeral services, embalming, hearse, stone engraving, transportation, burial services, memorial services, grave decoration'
    },
    ru: {
      title: 'Похоронное бюро - Ritual Service',
      description: 'Ритуал Сервис - профессиональный похоронный дом в Тбилиси. Бальзамирование, катафалк, роспись на камне, перевозка. Ритуальные услуги 24/7.',
      keywords: 'похоронный дом, ритуальные услуги, похоронные услуги, бальзамирование, катафалк, роспись на камне, перевозка покойного, благоустройство могил, траурные церемонии'
    }
  };

  private currentUrl = '/';

  constructor(
    private title: Title,
    private meta: Meta,
    private router: Router,
    private languageService: LanguageService,
    @Inject(DOCUMENT) private document: Document
  ) {
    // Runs on the server during prerender AND in the browser.
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event) => this.applyRouteHead(event.urlAfterRedirects));
  }

  // ---------------------------------------------------------------------------
  // Title / description / social tags (called by page components)
  // ---------------------------------------------------------------------------
  updateSEO(data: SEOData, language: string = 'ka'): void {
    const defaults = this.defaultSEO[language as keyof typeof this.defaultSEO] || this.defaultSEO.ka;

    this.title.setTitle(data.title || defaults.title);
    this.setMetaName('description', data.description || defaults.description);
    this.setMetaName('keywords', data.keywords || defaults.keywords);

    this.setMetaProperty('og:title', data.ogTitle || data.title || defaults.title);
    this.setMetaProperty('og:description', data.ogDescription || data.description || defaults.description);
    this.setMetaProperty('og:image', data.ogImage || `${SITE_ORIGIN}${SITE.ogImage}`);
    this.setMetaProperty('og:type', 'website');
    this.setMetaProperty('og:site_name', 'Ritual Service');

    // Twitter cards use name= (not property=), like index.html's tags they replace.
    this.setMetaName('twitter:card', 'summary_large_image');
    this.setMetaName('twitter:title', data.title || defaults.title);
    this.setMetaName('twitter:description', data.description || defaults.description);
    this.setMetaName('twitter:image', data.ogImage || `${SITE_ORIGIN}${SITE.ogImage}`);
  }

  // ---------------------------------------------------------------------------
  // Per-route head: lang, canonical, hreflang, robots, og:url
  // ---------------------------------------------------------------------------
  applyRouteHead(url: string): void {
    this.currentUrl = url;
    const { lang, path, known } = parseUrl(url);
    const head = this.document.head;

    this.document.documentElement.setAttribute('lang', HTML_LANG[lang]);

    // Replace - never duplicate - existing tags.
    head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());

    if (known) {
      this.addLink({ rel: 'canonical', href: absoluteUrl(lang, path) });
      for (const l of LANGS) {
        this.addLink({ rel: 'alternate', hreflang: l, href: absoluteUrl(l, path) });
      }
      this.addLink({ rel: 'alternate', hreflang: 'x-default', href: absoluteUrl('ka', path) });
      this.setMetaName('robots', 'index, follow');
      this.setMetaProperty('og:url', absoluteUrl(lang, path));
    } else {
      // 404 / unknown URL: keep it out of the index.
      this.setMetaName('robots', 'noindex, follow');
      this.meta.removeTag('property="og:url"');
    }
    this.setMetaProperty('og:locale', OG_LOCALE[lang]);
  }

  /** Canonical URL of the current route (absolute, trailing slash). */
  canonicalUrl(): string {
    const { lang, path } = parseUrl(this.currentUrl);
    return absoluteUrl(lang, path);
  }

  // ---------------------------------------------------------------------------
  // JSON-LD
  // ---------------------------------------------------------------------------
  /**
   * Write the page's JSON-LD: ONE <script type="application/ld+json" id="ld-json">
   * holding an @graph of
   *  - the site-wide FuneralHome with its three branches (every page),
   *  - the page's own `blocks` (Service, OfferCatalog, VideoObject ...),
   *  - a BreadcrumbList built from the same data as the visible breadcrumb
   *    (BreadcrumbComponent), none on the home page.
   * `path` is the language-neutral page path ('' = home), null for 404 pages.
   * The prerendered script is found by its id and its content replaced, so
   * hydration and client navigation never add a second one.
   */
  setJsonLd(lang: Lang, path: string | null, blocks: object[] = [], opts: { catalog?: boolean } = {}): void {
    const graph: object[] = [this.funeralHomeSchema(lang, !!opts.catalog), ...blocks.map(withoutContext)];
    const crumbs = path === null ? null : this.pageBreadcrumbs(lang, path);
    if (crumbs) graph.push(this.breadcrumbSchema(lang, crumbs));

    const head = this.document.head;
    let script = this.document.getElementById(JSON_LD_ID);
    // Any other JSON-LD script (older builds, stray blocks) goes away.
    head.querySelectorAll('script[type="application/ld+json"]').forEach((el) => {
      if (el !== script) el.remove();
    });
    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', JSON_LD_ID);
      head.appendChild(script);
    }
    script.textContent = safeJson({ '@context': 'https://schema.org', '@graph': graph });
  }

  /**
   * Breadcrumb items exactly as BreadcrumbComponent shows them: the home link
   * ('nav.home') followed by the page's ancestry. null on the home page and
   * for unknown paths (no visible trail there).
   */
  pageBreadcrumbs(lang: Lang, path: string): BreadcrumbItem[] | null {
    const page = pageByPath(path);
    if (!page || page.id === 'home') return null;
    return ancestry(page.id).map((p) => ({
      name: p.id === 'home' ? this.languageService.translateIn(lang, 'nav.home') : p.navLabel[lang],
      path: p.path,
    }));
  }

  /**
   * FuneralHome with the three Tbilisi branches as departments
   * (data/locations.ts, site-config.ts). The OfferCatalog is only added where
   * asked for (home, locations) so the other pages stay light.
   */
  funeralHomeSchema(lang: Lang, withCatalog = false): object {
    const hours = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    };
    const schema: Record<string, unknown> = {
      '@type': 'FuneralHome',
      '@id': FUNERAL_HOME_ID,
      name: ORG_NAME[lang],
      description: this.defaultSEO[lang].description,
      url: absoluteUrl(lang, ''),
      logo: `${SITE_ORIGIN}${SITE.ogImage}`,
      image: `${SITE_ORIGIN}${SITE.ogImage}`,
      telephone: PHONE_E164,
      openingHoursSpecification: hours,
      areaServed: { '@type': 'City', name: SCHEMA_CITY },
      foundingDate: String(SITE.foundingYear),
      sameAs: socialLinks(),
      department: BRANCHES.map((b) => ({
        '@type': 'FuneralHome',
        '@id': `${SITE_ORIGIN}/#branch-${b.id}`,
        name: `${ORG_NAME[lang]} - ${b.name[lang]}`,
        telephone: PHONE_E164,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.street[lang],
          addressLocality: SCHEMA_CITY,
          addressCountry: 'GE',
        },
        geo: { '@type': 'GeoCoordinates', latitude: b.lat, longitude: b.lng },
        hasMap: b.mapsUrl,
        openingHoursSpecification: hours,
      })),
    };
    if (withCatalog) schema['hasOfferCatalog'] = this.offerCatalog(lang);
    return schema;
  }

  /**
   * Services and products as in the navigation (site-structure.ts) - only live
   * URLs. Pages with prices in the data (data/prices.ts) get their starting
   * price; real Product + Offer data per model is on the coffin type pages.
   */
  private offerCatalog(lang: Lang): object {
    const offer = (p: PageNode): object => {
      // Products are listed as plain offers (a bare Product without price would be reported as incomplete).
      const o: Record<string, unknown> = p.path.startsWith('/products/')
        ? { '@type': 'Offer', name: p.navLabel[lang], url: absoluteUrl(lang, p.path) }
        : { '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.navLabel[lang], url: absoluteUrl(lang, p.path) } };
      const price = pagePrice(p.id);
      if (price) {
        o['priceCurrency'] = price.currency;
        o['priceSpecification'] = fromPriceSpecification(price);
        o['availability'] = 'https://schema.org/InStock';
      }
      return o;
    };
    const sectionOf = (id: string) => (Object.keys(SECTION_HUB) as DropdownSection[]).find((s) => SECTION_HUB[s] === id);
    return {
      '@type': 'OfferCatalog',
      name: pageById('services').navLabel[lang],
      itemListElement: TOP_NAV.map((id) => pageById(id))
        .filter((p) => p.kind === 'hub' || p.kind === 'content')
        .map((p) => {
          const section = sectionOf(p.id);
          return section
            ? {
                '@type': 'OfferCatalog',
                name: fullLabel(p, lang),
                url: absoluteUrl(lang, p.path),
                itemListElement: navItems(section).map(offer),
              }
            : offer(p);
        }),
    };
  }

  breadcrumbSchema(lang: Lang, items: BreadcrumbItem[]): object {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: absoluteUrl(lang, item.path),
      })),
    };
  }

  serviceSchema(lang: Lang, path: string, name: string, description: string): object {
    return {
      '@type': 'Service',
      name,
      description,
      url: absoluteUrl(lang, path),
      provider: { '@id': FUNERAL_HOME_ID },
      areaServed: { '@type': 'City', name: SCHEMA_CITY },
    };
  }

  /**
   * Preload the page's LCP (hero) image from the prerendered <head>, using the
   * same responsive AVIF candidates as the <picture> element so the browser
   * fetches exactly one file. Pass null to remove. With `mobileSrc` (a
   * phone-only header photo) two links are written, scoped by `media` like
   * the <picture> sources, so each viewport preloads only its own image.
   */
  setLcpPreload(src: string | null, sizes: string, mobileSrc: string | null = null, mobileSizes: string = SIZES.fullWidth): void {
    const head = this.document.head;
    head.querySelectorAll('link[data-lcp-preload]').forEach((el) => el.remove());
    if (!src) return;
    if (mobileSrc) {
      this.appendPreload(mobileSrc, mobileSizes, MOBILE_MEDIA);
      this.appendPreload(src, sizes, DESKTOP_MEDIA);
    } else {
      this.appendPreload(src, sizes, null);
    }
  }

  private appendPreload(src: string, sizes: string, media: string | null): void {
    const head = this.document.head;
    const link = this.document.createElement('link');
    if (media) link.setAttribute('media', media);
    link.setAttribute('rel', 'preload');
    link.setAttribute('as', 'image');
    link.setAttribute('fetchpriority', 'high');
    link.setAttribute('data-lcp-preload', '');
    const avif = imgSrcset(src, 'avif');
    if (avif) {
      link.setAttribute('type', 'image/avif');
      link.setAttribute('imagesrcset', avif);
      link.setAttribute('imagesizes', sizes);
    } else {
      link.setAttribute('href', src);
    }
    head.appendChild(link);
  }

  /** Localized organisation name (for breadcrumbs / schema). */
  orgName(lang: Lang): string {
    return ORG_NAME[lang];
  }

  // ---------------------------------------------------------------------------
  private setMetaName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setMetaProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
    this.document.head.appendChild(link);
  }
}

/** A block without its own @context (it inherits the @graph's). */
function withoutContext(block: object): object {
  const { ['@context']: _ctx, ...rest } = block as Record<string, unknown>;
  return rest;
}

/**
 * JSON for inside <script>: "<", ">" and "&" become \u escapes (no text can
 * close the element or open a comment), as do U+2028/U+2029. Still valid JSON.
 */
function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
