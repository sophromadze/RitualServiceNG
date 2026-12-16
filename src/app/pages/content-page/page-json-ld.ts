import { FUNERAL_HOME_ID, SeoService } from '../../services/seo.service';
import { Lang, SITE } from '../../data/site-config';
import { DropdownSection, PageNode, SECTION_HUB, navItems, pageById } from '../../data/site-structure';
import { fromPriceSpecification, pagePrice } from '../../data/page-prices';
import {
  PRICE_SECTIONS, PriceItem, priceAmount, priceFullName, pricesOfPage,
} from '../../data/prices';
import { PageContent } from '../../content/types';
import { MATERIAL_LABEL, coffinsOf, modelNumber } from '../../data/coffins';
import { HALL_MEDIA } from '../../data/halls';
import { LOCATIONS } from '../../data/locations';
import { absoluteUrl } from '../../shared/site';

/**
 * Page-specific JSON-LD blocks of a content page (SeoService.setJsonLd puts
 * them into the page's single @graph, next to the FuneralHome and the
 * BreadcrumbList):
 *  - Service (every /services/* page), with the Offers of the page's price list
 *  - OfferCatalog of those Offers on /products/* pages (no Service there, and
 *    deliberately no Product: the items have no photos of their own)
 *  - OfferCatalog of one Offer per priced coffin model (the group of the
 *    page's `catalog` block: /products/coffins/georgian, /ukrainian once it
 *    has models) plus an AggregateOffer price range; real prices only, no
 *    ratings/reviews. Deliberately NOT Product: no model has a confirmed photo
 *    of its own (group photos must not be mapped to models, see coffins.ts),
 *    and Google's merchant listings require an image for every Product. Emit
 *    Product again only with the model's own image and a description.
 *  - OfferCatalog with "from" prices (PriceSpecification minPrice) on a priced
 *    page without its own catalog (the coffins overview), from data/prices.ts
 *  - VideoObject for hall videos (only when a video with uploadDate exists)
 */
export function pageJsonLd(
  seo: SeoService, lang: Lang, page: PageNode, content: PageContent,
  f: (s: string) => string,
): object[] {
  const blocks: object[] = [];
  const description = f(content.seo.description);

  if (page.path.startsWith('/services/')) {
    const offers = priceOffers(lang, pricesOfPage(page.id));
    blocks.push({
      ...seo.serviceSchema(lang, page.path, page.navLabel[lang], description),
      ...(offers.length ? { offers } : {}),
    });
  }

  const catalog = content.blocks.find((b) => b.type === 'catalog');
  if (catalog?.type === 'catalog') {
    // Only priced models: an Offer without a price says nothing.
    const items = coffinsOf(catalog.group).filter((c) => c.price !== null);
    if (items.length) {
      const url = absoluteUrl(lang, page.path);
      const range = pagePrice(page.id);
      const catalogLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: f(content.hero.h1),
        description,
        url,
        numberOfItems: items.length,
        itemListElement: items.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Offer',
            name: `${c.name[lang]} - ${modelLabel(lang, modelNumber(c))}`,
            sku: c.id,
            category: MATERIAL_LABEL[c.material][lang],
            price: c.price,
            priceCurrency: 'GEL',
            availability: 'https://schema.org/InStock',
            url,
            seller: { '@id': FUNERAL_HOME_ID },
          },
        })),
      };
      if (range) {
        catalogLd['offers'] = {
          '@type': 'AggregateOffer',
          lowPrice: range.minPrice,
          highPrice: range.maxPrice,
          offerCount: range.count,
          priceCurrency: range.currency,
          availability: 'https://schema.org/InStock',
          seller: { '@id': FUNERAL_HOME_ID },
        };
      }
      blocks.push(catalogLd);
    }
  }

  // Priced overview page (no model catalog of its own): one Offer per type page.
  const price = pagePrice(page.id);
  if (price && catalog?.type !== 'catalog') {
    const section = (Object.keys(SECTION_HUB) as DropdownSection[]).find((s) => SECTION_HUB[s] === page.id);
    const children = section ? navItems(section) : [];
    if (children.length) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: f(content.hero.h1),
        url: absoluteUrl(lang, page.path),
        itemListElement: [...children.map((child) => coffinTypeOffer(lang, child)), ...priceOffers(lang, pricesOfPage(page.id))],
      });
    }
  } else if (page.path.startsWith('/products/')) {
    const offers = priceOffers(lang, pricesOfPage(page.id));
    if (offers.length) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: f(content.hero.h1),
        url: absoluteUrl(lang, page.path),
        itemListElement: offers,
      });
    }
  }

  if (page.id === 'mourning-hall') {
    for (const loc of LOCATIONS) {
      for (const m of HALL_MEDIA[loc.id]) {
        if (m.type !== 'video' || !m.uploadDate || !m.poster) continue;
        blocks.push({
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: loc.hallTitle[lang],
          description: `${loc.hallTitle[lang]} - ${loc.address[lang]}`,
          thumbnailUrl: `${SITE.domain}${m.poster}`,
          uploadDate: m.uploadDate,
          contentUrl: `${SITE.domain}${m.src}`,
        });
      }
    }
  }
  return blocks;
}

/** Offer of a coffin type page: its price range when it has priced models. */
function coffinTypeOffer(lang: Lang, page: PageNode): object {
  const p = pagePrice(page.id);
  return {
    '@type': 'Offer',
    name: page.navLabel[lang],
    url: absoluteUrl(lang, page.path),
    ...(p ? {
      priceCurrency: p.currency,
      priceSpecification: fromPriceSpecification(p),
      availability: 'https://schema.org/InStock',
      seller: { '@id': FUNERAL_HOME_ID },
    } : {}),
  };
}

const DAY: Record<Lang, string> = { ka: 'დღე', en: 'day', ru: 'сутки' };

/** Offers of price-list items; "by agreement" items have no price and are left out. */
function priceOffers(lang: Lang, items: PriceItem[]): object[] {
  return items.flatMap((item) => {
    if (priceAmount(item.price) === '') return [];
    const offer: Record<string, unknown> = { '@type': 'Offer', name: priceFullName(item, lang), priceCurrency: 'GEL' };
    if (typeof item.price === 'number') {
      offer['price'] = item.price;
      if (item.unit === 'day') {
        offer['priceSpecification'] = {
          '@type': 'UnitPriceSpecification', price: item.price, priceCurrency: 'GEL', unitCode: 'DAY', unitText: DAY[lang],
        };
      }
    } else if (item.price !== 'agreement') {
      offer['priceSpecification'] = {
        '@type': 'PriceSpecification', minPrice: item.price.min, maxPrice: item.price.max, priceCurrency: 'GEL',
      };
    }
    offer['url'] = absoluteUrl(lang, pageById(item.pageId).path);
    offer['seller'] = { '@id': FUNERAL_HOME_ID };
    return [offer];
  });
}

/** /prices: one OfferCatalog with a nested catalog per section. */
export function pricesPageJsonLd(lang: Lang, name: string, description: string): object[] {
  return [{
    '@type': 'OfferCatalog',
    name,
    description,
    url: absoluteUrl(lang, pageById('prices').path),
    itemListElement: PRICE_SECTIONS.map((s) => ({
      '@type': 'OfferCatalog',
      name: s.title[lang],
      url: absoluteUrl(lang, pageById(s.pageId).path),
      itemListElement: [
        ...(s.id === 'coffins' ? navItems('coffins').filter((p) => pagePrice(p.id)).map((p) => coffinTypeOffer(lang, p)) : []),
        ...priceOffers(lang, s.pages.flatMap(pricesOfPage)),
      ],
    })),
  }];
}

export function modelLabel(lang: Lang, n: number): string {
  return lang === 'en' ? `Model No. ${n}` : lang === 'ru' ? `Модель №${n}` : `მოდელი №${n}`;
}
