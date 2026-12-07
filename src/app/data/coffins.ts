/**
 * Coffin catalog. Prices in GEL (whole numbers).
 *
 * Group photos are independent of the price list: their model/price mapping
 * is unconfirmed. Never assign a gallery photo to a model by file number.
 */

export type CoffinGroupId = 'georgian' | 'ukrainian';

/** Gallery order follows the uploaded filenames, not the numbered price list. */
export const COFFIN_PHOTOS: Record<CoffinGroupId, string[]> = {
  georgian: Array.from({ length: 11 }, (_, i) => `/images/geo-coffin${i + 1}.jpeg`),
  ukrainian: Array.from({ length: 7 }, (_, i) => `/images/ukr-coffins${i + 1}.jpeg`),
};
export type CoffinMaterial = 'beech' | 'chestnut' | 'walnut' | 'pine' | 'mdf' | 'mixed';
export type CoffinShape = 'georgian' | 'italian' | 'round' | 'balk'; // ქართული / იტალიური / მრგვალი / ბალკიანი

export interface Coffin {
  /** Stable: 'g01'...'g17'. Never change (image file names depend on it). */
  id: string;
  group: CoffinGroupId;
  name: { ka: string; en: string; ru: string };
  shape: CoffinShape;
  material: CoffinMaterial;
  /** GEL, integer. null = price not known yet ("price to be confirmed"). */
  price: number | null;
  /** Only confirmed model-specific images for structured data; not group photos. */
  images: string[];
  /** false = hidden, data kept. */
  active: boolean;
}

const g = (
  id: string, ka: string, en: string, ru: string,
  shape: CoffinShape, material: CoffinMaterial, price: number | null,
): Coffin => ({ id, group: 'georgian', name: { ka, en, ru }, shape, material, price, images: [], active: true });

/**
 * Georgian group - exactly the client's order. 17 separate models: models with
 * the same name differ in design and are NOT duplicates. The price list
 * keeps "Model No. N"; these numbers do not identify gallery photos.
 */
const GEORGIAN: Coffin[] = [
  g('g01', 'ქართული წიფელი', 'Georgian beech', 'Грузинский бук', 'georgian', 'beech', 600),
  g('g02', 'იტალიური წიფელი', 'Italian beech', 'Итальянский бук', 'italian', 'beech', 700),
  g('g03', 'იტალიური წაბლი', 'Italian chestnut', 'Итальянский каштан', 'italian', 'chestnut', 1100),
  g('g04', 'მრგვალი წაბლი', 'Round chestnut', 'Круглый каштан', 'round', 'chestnut', 1200),
  g('g05', 'მრგვალი წიფელი', 'Round beech', 'Круглый бук', 'round', 'beech', 1100),
  g('g06', 'იტალიური MDF', 'Italian MDF', 'Итальянский МДФ', 'italian', 'mdf', 900),
  g('g07', 'ბალკიანი კაკალი', 'Walnut with beam', 'Орех с балкой', 'balk', 'walnut', 3500),
  g('g08', 'მრგვალი კაკალი', 'Round walnut', 'Круглый орех', 'round', 'walnut', 3000),
  g('g09', 'ბალკიანი წაბლი', 'Chestnut with beam', 'Каштан с балкой', 'balk', 'chestnut', 2000),
  g('g10', 'იტალიური წაბლი', 'Italian chestnut', 'Итальянский каштан', 'italian', 'chestnut', 1000),
  g('g11', 'იტალიური წიფელი', 'Italian beech', 'Итальянский бук', 'italian', 'beech', 900),
  g('g12', 'მრგვალი წიფელი', 'Round beech', 'Круглый бук', 'round', 'beech', 1300),
  g('g13', 'მრგვალი წაბლი', 'Round chestnut', 'Круглый каштан', 'round', 'chestnut', 1500),
  g('g14', 'მრგვალი წიფელი', 'Round beech', 'Круглый бук', 'round', 'beech', 1300),
  g('g15', 'მრგვალი კაკალი', 'Round walnut', 'Круглый орех', 'round', 'walnut', 3000),
  g('g16', 'ბალკიანი წაბლი', 'Chestnut with beam', 'Каштан с балкой', 'balk', 'chestnut', 2500),
  g('g17', 'ბალკიანი კაკალი', 'Walnut with beam', 'Орех с балкой', 'balk', 'walnut', 2500),
];

// TODO: უკრაინული მოდელები და ფასები - კლიენტისგან
const UKRAINIAN: Coffin[] = [];

export const COFFINS: Coffin[] = [...GEORGIAN, ...UKRAINIAN];

export const MATERIAL_LABEL: Record<CoffinMaterial, { ka: string; en: string; ru: string }> = {
  beech: { ka: 'წიფელი', en: 'Beech', ru: 'Бук' },
  chestnut: { ka: 'წაბლი', en: 'Chestnut', ru: 'Каштан' },
  walnut: { ka: 'კაკალი', en: 'Walnut', ru: 'Орех' },
  pine: { ka: 'ფიჭვი', en: 'Pine', ru: 'Сосна' },
  mdf: { ka: 'MDF', en: 'MDF', ru: 'МДФ' },
  mixed: { ka: 'შერეული მასალა', en: 'Mixed materials', ru: 'Смешанные материалы' },
};

/** Active models of a group, in catalog order. */
export function coffinsOf(group: CoffinGroupId): Coffin[] {
  return COFFINS.filter((c) => c.group === group && c.active);
}

/** Lowest price among active, priced models; null if none (then "from X GEL" is not shown). */
export function getFromPrice(group: CoffinGroupId): number | null {
  const prices = coffinsOf(group).map((c) => c.price).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}

export function hasItems(group: CoffinGroupId): boolean {
  return coffinsOf(group).length > 0;
}

export function hasMissingPrices(group: CoffinGroupId): boolean {
  return coffinsOf(group).some((c) => c.price === null);
}

/** "Model No. N" number = position encoded in the stable id (g07 -> 7). */
export function modelNumber(c: Coffin): number {
  return parseInt(c.id.replace(/^\D+/, ''), 10);
}
