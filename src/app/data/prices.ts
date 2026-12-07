import { Coffin, CoffinGroupId, coffinsOf, getFromPrice } from './coffins';

/**
 * Which pages carry prices, derived from the price data (coffins.ts). Read by
 * the JSON-LD (Offer / priceSpecification), the FuneralHome offer catalog and
 * llms.txt; the page texts and meta descriptions use {FROM_PRICE} (fill()).
 * Change a price in coffins.ts and every one of them follows.
 */

/** Page id -> coffin group whose prices the page shows; `models`: the page lists every model with its price. */
const PAGE_PRICE_GROUP: Record<string, { group: CoffinGroupId; models: boolean }> = {
  // The overview's "from" price is the Georgian one (the only priced group so far).
  coffins: { group: 'georgian', models: false },
  'coffins-georgian': { group: 'georgian', models: true },
  'coffins-ukrainian': { group: 'ukrainian', models: true },
};

export interface PagePrice {
  currency: 'GEL';
  /** Lowest price: the page is a "from X GEL" page. */
  minPrice: number;
  maxPrice: number;
  /** Number of priced models behind the range. */
  count: number;
  /** Priced models listed on the page itself (empty for an overview page). */
  models: Coffin[];
}

/** Price range of a page, or null when the page has no prices in the data. */
export function pagePrice(pageId: string): PagePrice | null {
  const entry = PAGE_PRICE_GROUP[pageId];
  if (!entry) return null;
  const priced = coffinsOf(entry.group).filter((c) => c.price !== null);
  const min = getFromPrice(entry.group);
  if (min === null || !priced.length) return null;
  return {
    currency: 'GEL',
    minPrice: min,
    maxPrice: Math.max(...priced.map((c) => c.price as number)),
    count: priced.length,
    models: entry.models ? priced : [],
  };
}

/** schema.org starting price: PriceSpecification with minPrice (no fixed price). */
export function fromPriceSpecification(p: PagePrice): object {
  return { '@type': 'PriceSpecification', minPrice: p.minPrice, maxPrice: p.maxPrice, priceCurrency: p.currency };
}
