import { BreadcrumbItem, FUNERAL_HOME_ID, SeoService } from '../../services/seo.service';
import { Lang, SITE } from '../../data/site-config';
import { DropdownSection, PageNode, SECTION_HUB, navItems } from '../../data/site-structure';
import { fromPriceSpecification, pagePrice } from '../../data/prices';
import { PageContent } from '../../content/types';
import { MATERIAL_LABEL, coffinsOf, modelNumber } from '../../data/coffins';
import { HALL_MEDIA } from '../../data/halls';
import { LOCATIONS } from '../../data/locations';
import { absoluteUrl } from '../../shared/site';

/**
 * JSON-LD of a content page:
 *  - Service (every /services/* page) + BreadcrumbList (every page)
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
 * The site-wide FuneralHome block is added by the home/locations pages.
 */
export function pageJsonLd(
  seo: SeoService, lang: Lang, page: PageNode, content: PageContent,
  crumbs: BreadcrumbItem[], f: (s: string) => string,
): object[] {
  const blocks: object[] = [];
  const description = f(content.seo.description);

  if (page.path.startsWith('/services/')) {
    blocks.push(seo.serviceSchema(lang, page.path, page.navLabel[lang], description));
  }
  blocks.push(seo.breadcrumbSchema(lang, crumbs));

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
        itemListElement: children.map((child) => {
          const offer: Record<string, unknown> = { '@type': 'Offer', name: child.navLabel[lang], url: absoluteUrl(lang, child.path) };
          const p = pagePrice(child.id);
          if (p) {
            offer['priceCurrency'] = p.currency;
            offer['priceSpecification'] = fromPriceSpecification(p);
            offer['availability'] = 'https://schema.org/InStock';
            offer['seller'] = { '@id': FUNERAL_HOME_ID };
          }
          return offer;
        }),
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

export function modelLabel(lang: Lang, n: number): string {
  return lang === 'en' ? `Model No. ${n}` : lang === 'ru' ? `Модель №${n}` : `მოდელი №${n}`;
}
