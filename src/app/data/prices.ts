import { Lang } from './site-config';
import { LOCATIONS, LocationId, locationById } from './locations';

/**
 * THE price list: every price on the site, in GEL (whole numbers).
 * Change a price here and the service pages, /prices, the hall cards, the
 * branches page, JSON-LD, the meta descriptions ({PRICE:id} / {MIN_PRICE:page},
 * content/placeholders.ts) and llms.txt all follow. Never type a price elsewhere.
 *
 * Coffin models (names, materials) are in coffins.ts; their prices are
 * COFFIN_MODEL_PRICES below. Values derived per page: page-prices.ts.
 */

export type LocalizedText = Record<Lang, string>;
/** Fixed price, range, or agreed individually (no number shown anywhere). */
export type Price = number | { min: number; max: number } | 'agreement';
/** 'service' = whole service / item, 'day' = per day. */
export type PriceUnit = 'service' | 'day';
export type PriceGroupId = 'carrying' | 'transfer';

export interface PriceItem {
  /** Stable id, used by {PRICE:id}. */
  id: string;
  /** Page of the service (site-structure id): price block + Offer url. */
  pageId: string;
  /** Further pages whose price block also shows the item. */
  alsoOn?: string[];
  /** Subheading of the price list. */
  group?: PriceGroupId;
  /** Mourning halls: the branch (data/locations.ts); its name is the subheading. */
  locationId?: LocationId;
  name: LocalizedText;
  price: Price;
  unit: PriceUnit;
  note?: LocalizedText;
}

/** `prefix`: the item names only make sense together with the group name. */
export const PRICE_GROUPS: Record<PriceGroupId, { label: LocalizedText; prefix: boolean }> = {
  carrying: {
    label: { ka: 'ასვენება-ჩამოსვენება', en: 'Carrying the deceased up or down', ru: 'Подъем и спуск усопшего' },
    prefix: true,
  },
  transfer: { label: { ka: 'გადასვენება', en: 'Transportation', ru: 'Перевозка' }, prefix: false },
};

/** Remark shown under all prices of a page. */
export const PAGE_PRICE_NOTE: Record<string, LocalizedText> = {
  refrigeration: {
    ka: 'ფასი მითითებულია მთლიან მომსახურებაზე და არა ერთ დღეზე.',
    en: 'The price is for the whole service, not per day.',
    ru: 'Цена указана за всю услугу, а не за сутки.',
  },
};

export const PRICES: PriceItem[] = [
  // ---- shrouds ---------------------------------------------------------------
  { id: 'sheet', pageId: 'shrouds', unit: 'service', price: 40,
    name: { ka: 'ზეწარი', en: 'Sheet', ru: 'Простыня' } },
  { id: 'shroud', pageId: 'shrouds', unit: 'service', price: { min: 30, max: 100 },
    name: { ka: 'სუდარა', en: 'Shroud', ru: 'Саван' } },

  // ---- wooden crosses ----------------------------------------------------------
  { id: 'hand-cross', pageId: 'hand-cross', unit: 'service', price: 15,
    name: { ka: 'ხელის ხის ჯვარი', en: 'Wooden hand cross', ru: 'Ручной деревянный крест' } },
  { id: 'cross-standard', pageId: 'cemetery-cross', unit: 'service', price: 30,
    name: { ka: 'სტანდარტული ხის ჯვარი', en: 'Standard wooden cross', ru: 'Стандартный деревянный крест' } },
  { id: 'cross-dark', pageId: 'cemetery-cross', unit: 'service', price: 50,
    name: { ka: 'მუქი ხის ჯვარი', en: 'Dark wooden cross', ru: 'Темный деревянный крест' } },

  // ---- coffins (models: COFFIN_MODEL_PRICES) --------------------------------------
  { id: 'coffin-stand', pageId: 'coffins', unit: 'service', price: 50,
    name: { ka: 'სასახლის სადგამი', en: 'Coffin stand', ru: 'Подставка для гроба' } },

  // ---- refrigeration: per whole service -------------------------------------------
  { id: 'refrigerator-black', pageId: 'refrigeration', unit: 'service', price: 300,
    name: { ka: 'სტანდარტული (შავი) მაცივარი', en: 'Standard (black) refrigerator', ru: 'Стандартный (чёрный) холодильник' } },
  { id: 'refrigerator-american', pageId: 'refrigeration', unit: 'service', price: 450,
    name: { ka: 'ამერიკული მაცივარი', en: 'American refrigerator', ru: 'Американский холодильник' } },
  { id: 'refrigerator-american-glass', pageId: 'refrigeration', unit: 'service', price: 600,
    name: { ka: 'ამერიკული მაცივარი მთლიანი შუშით', en: 'American refrigerator with full glass', ru: 'Американский холодильник со сплошным стеклом' } },

  // ---- embalming, dressing -----------------------------------------------------------
  { id: 'preparation-room', pageId: 'embalming-dressing', unit: 'service', price: 50,
    name: { ka: 'მოსაწესრიგებელი ოთახი', en: 'Preparation room', ru: 'Комната для подготовки усопшего' } },
  { id: 'embalming', pageId: 'embalming-dressing', unit: 'service', price: 150,
    name: { ka: 'ბალზამირება', en: 'Embalming', ru: 'Бальзамирование' } },
  { id: 'dressing', pageId: 'embalming-dressing', unit: 'service', price: 150,
    name: { ka: 'ჩაცმა', en: 'Dressing', ru: 'Одевание' } },

  // ---- transportation (floor ranges exactly as given by the client) --------------------
  { id: 'carrying-1-2', pageId: 'transportation', group: 'carrying', unit: 'service', price: 50,
    name: { ka: '1-2 სართულამდე', en: 'Up to floor 1-2', ru: 'До 1-2 этажа' } },
  { id: 'carrying-3-5', pageId: 'transportation', group: 'carrying', unit: 'service', price: 100,
    name: { ka: '3-5 სართულამდე', en: 'Up to floor 3-5', ru: 'До 3-5 этажа' } },
  { id: 'carrying-5-10', pageId: 'transportation', group: 'carrying', unit: 'service', price: 150,
    name: { ka: '5-10 სართულამდე', en: 'Up to floor 5-10', ru: 'До 5-10 этажа' } },
  { id: 'carrying-10-15', pageId: 'transportation', group: 'carrying', unit: 'service', price: 200,
    name: { ka: '10-15 სართულამდე', en: 'Up to floor 10-15', ru: 'До 10-15 этажа' } },
  { id: 'transfer-home', pageId: 'transportation', group: 'transfer', unit: 'service', price: 100,
    name: { ka: 'ბინაზე გადასვენება', en: 'Transportation to the home', ru: 'Перевозка на дом' } },
  { id: 'hearse-tbilisi', pageId: 'hearse', alsoOn: ['transportation'], group: 'transfer', unit: 'service', price: 130,
    name: { ka: 'კატაფალკით გადასვენება თბილისის მასშტაბით', en: 'Transportation by hearse within Tbilisi', ru: 'Перевозка на катафалке по Тбилиси' } },
  { id: 'transfer-regions', pageId: 'transportation', group: 'transfer', unit: 'service', price: 'agreement',
    name: { ka: 'თბილისის გარეთ', en: 'Outside Tbilisi', ru: 'За пределами Тбилиси' },
    note: { ka: 'დამოკიდებულია ადგილმდებარეობასა და მანძილზე', en: 'depends on the location and distance', ru: 'зависит от места и расстояния' } },

  // ---- mourning halls: per day, per branch ------------------------------------------------
  { id: 'hall-gldani-small', pageId: 'mourning-hall', locationId: 'gldani', unit: 'day', price: 300,
    name: { ka: 'პატარა დარბაზი', en: 'Small hall', ru: 'Малый зал' },
    note: { ka: '2 დარბაზი', en: '2 halls', ru: '2 зала' } },
  { id: 'hall-gldani-large', pageId: 'mourning-hall', locationId: 'gldani', unit: 'day', price: 400,
    name: { ka: 'დიდი დარბაზი', en: 'Large hall', ru: 'Большой зал' } },
  { id: 'hall-dighomi', pageId: 'mourning-hall', locationId: 'dighomi', unit: 'day', price: 300,
    name: { ka: 'საპანაშვიდე დარბაზი', en: 'Mourning hall', ru: 'Траурный зал' } },
  { id: 'hall-jikia-large', pageId: 'mourning-hall', locationId: 'jikia', unit: 'day', price: 300,
    name: { ka: 'დიდი დარბაზი', en: 'Large hall', ru: 'Большой зал' } },
  { id: 'hall-jikia-small', pageId: 'mourning-hall', locationId: 'jikia', unit: 'day', price: 200,
    name: { ka: 'პატარა დარბაზი', en: 'Small hall', ru: 'Малый зал' } },
];

/** Coffin model id (coffins.ts) -> price. null / missing = "price to be confirmed". */
export const COFFIN_MODEL_PRICES: Record<string, number | null> = {
  g01: 600, g02: 700, g03: 1100, g04: 1200, g05: 1100, g06: 900, g07: 3500, g08: 3000, g09: 2000,
  g10: 1000, g11: 900, g12: 1300, g13: 1500, g14: 1300, g15: 3000, g16: 2500, g17: 2500,
};

/**
 * Sections of the Prices page (also JSON-LD and llms.txt), in display order.
 * The heading links to `pageId`; items of another page link to their own page.
 */
export interface PriceSection {
  id: string;
  pageId: string;
  /** Pages whose items the section lists. */
  pages: string[];
  title: LocalizedText;
}

export const PRICE_SECTIONS: PriceSection[] = [
  // plus the "from" price of the coffin models (page-prices.ts)
  { id: 'coffins', pageId: 'coffins', pages: ['coffins'],
    title: { ka: 'სასახლეები', en: 'Coffins', ru: 'Гробы' } },
  { id: 'halls', pageId: 'mourning-hall', pages: ['mourning-hall'],
    title: { ka: 'საპანაშვიდე დარბაზები', en: 'Mourning Halls', ru: 'Траурные залы' } },
  { id: 'transportation', pageId: 'transportation', pages: ['transportation'],
    title: { ka: 'ტრანსპორტირება და გადასვენება', en: 'Transportation of the Deceased', ru: 'Транспортировка и перевозка усопшего' } },
  { id: 'embalming', pageId: 'embalming-dressing', pages: ['embalming-dressing'],
    title: { ka: 'ბალზამირება და ჩაცმა', en: 'Embalming and Dressing', ru: 'Бальзамирование и одевание' } },
  { id: 'refrigeration', pageId: 'refrigeration', pages: ['refrigeration'],
    title: { ka: 'მაცივრები', en: 'Refrigeration', ru: 'Холодильники' } },
  { id: 'shrouds', pageId: 'shrouds', pages: ['shrouds'],
    title: { ka: 'სუდარა და ზეწარი', en: 'Shroud and Sheet', ru: 'Саван и простыня' } },
  { id: 'crosses', pageId: 'cemetery-cross', pages: ['hand-cross', 'cemetery-cross'],
    title: { ka: 'ხის ჯვრები', en: 'Wooden Crosses', ru: 'Деревянные кресты' } },
];

// ---- lookups -------------------------------------------------------------------

export function priceById(id: string): PriceItem {
  const item = PRICES.find((p) => p.id === id);
  if (!item) throw new Error(`Unknown price id "${id}"`);
  return item;
}

/** Items of a page's price block, in list order (halls: in branch order). */
export function pricesOfPage(pageId: string): PriceItem[] {
  const branch = (p: PriceItem) => (p.locationId ? LOCATIONS.findIndex((l) => l.id === p.locationId) : 0);
  return PRICES.filter((p) => p.pageId === pageId || p.alsoOn?.includes(pageId)).sort((a, b) => branch(a) - branch(b));
}

export function hallPrices(locationId: LocationId): PriceItem[] {
  return PRICES.filter((p) => p.locationId === locationId);
}

/** Range over several items; null if none has a number. */
export function priceRange(items: PriceItem[]): { min: number; max: number } | null {
  const numeric = items.map((i) => i.price).filter((p): p is Exclude<Price, 'agreement'> => p !== 'agreement');
  if (!numeric.length) return null;
  return {
    min: Math.min(...numeric.map((p) => (typeof p === 'number' ? p : p.min))),
    max: Math.max(...numeric.map((p) => (typeof p === 'number' ? p : p.max))),
  };
}

// ---- texts ---------------------------------------------------------------------

/** Subheading of an item: group label or branch name. */
export function priceGroupLabel(item: PriceItem, lang: Lang): string | null {
  if (item.locationId) return locationById(item.locationId)!.name[lang];
  return item.group ? PRICE_GROUPS[item.group].label[lang] : null;
}

/** Name that is clear without its subheading ("გლდანი - დიდი დარბაზი"). */
export function priceFullName(item: PriceItem, lang: Lang): string {
  const needsGroup = !!item.locationId || (!!item.group && PRICE_GROUPS[item.group].prefix);
  return needsGroup ? `${priceGroupLabel(item, lang)} - ${item.name[lang]}` : item.name[lang];
}

const AGREEMENT: LocalizedText = { ka: 'შეთანხმებით', en: 'by agreement', ru: 'по договорённости' };
const PER_DAY: LocalizedText = { ka: ' / დღე', en: ' per day', ru: ' в сутки' };

/** Bare amount: "40" or "30-100" ('' for "by agreement"). */
export function priceAmount(price: Price): string {
  if (price === 'agreement') return '';
  if (typeof price === 'number') return String(price);
  return price.min === price.max ? String(price.min) : `${price.min}-${price.max}`;
}

/** "40 ₾", "30-100 ₾", "300 ₾ / დღე", "შეთანხმებით"; `currency` 'GEL' for llms.txt. */
export function formatItemPrice(price: Price, unit: PriceUnit, lang: Lang, currency = '₾'): string {
  if (price === 'agreement') return AGREEMENT[lang];
  return `${priceAmount(price)} ${currency}${unit === 'day' ? PER_DAY[lang] : ''}`;
}

/** Starting price: "600 ₾-დან", "from 600 ₾", "от 600 ₾". */
export function formatFromPrice(min: number, lang: Lang): string {
  return lang === 'en' ? `from ${min} ₾` : lang === 'ru' ? `от ${min} ₾` : `${min} ₾-დან`;
}
