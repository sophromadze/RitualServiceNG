import { Lang } from './site-config';

/**
 * The three Tbilisi branches (each one also has a mourning hall).
 * Order = display order everywhere (client request: Gldani first).
 * Data taken from the previous code: addresses from site.ts / translations,
 * coordinates from the locations page markers.
 *
 * Hall photos/videos live in `halls.ts`.
 */
export type LocationId = 'gldani' | 'dighomi' | 'jikia';

export interface Location {
  id: LocationId;
  order: number;
  /** District name ("გლდანი") */
  name: Record<Lang, string>;
  /** "Gldani branch" */
  branchName: Record<Lang, string>;
  /** Heading on the mourning-halls page: "საპანაშვიდე დარბაზი გლდანში" */
  hallTitle: Record<Lang, string>;
  /** Street address without city, worded as shown on the site (`address` minus the city); schema streetAddress */
  street: Record<Lang, string>;
  /** Street address with city, as shown on the locations page */
  address: Record<Lang, string>;
  lat: number;
  lng: number;
}

export const CITY: Record<Lang, string> = { ka: 'თბილისი', en: 'Tbilisi', ru: 'Тбилиси' };

export const LOCATIONS: Location[] = [
  {
    id: 'gldani',
    order: 1,
    name: { ka: 'გლდანი', en: 'Gldani', ru: 'Глдани' },
    branchName: { ka: 'გლდანის ფილიალი', en: 'Gldani Branch', ru: 'Филиал Глдани' },
    hallTitle: { ka: 'საპანაშვიდე დარბაზი გლდანში', en: 'Mourning hall in Gldani', ru: 'Траурный зал в Глдани' },
    street: { ka: '4 გრ. ოშკელის ქუჩა', en: '4 Gr. Oshkeli Street', ru: 'ул. Гр. Ошкели, 4' },
    address: { ka: '4 გრ. ოშკელის ქუჩა, თბილისი', en: '4 Gr. Oshkeli Street, Tbilisi', ru: 'ул. Гр. Ошкели, 4, Тбилиси' },
    lat: 41.81655515468242,
    lng: 44.82321041488827,
  },
  {
    id: 'dighomi',
    order: 2,
    name: { ka: 'დიღომი', en: 'Digomi', ru: 'Дигоми' },
    branchName: { ka: 'დიღმის ფილიალი', en: 'Digomi Branch', ru: 'Филиал Дигоми' },
    hallTitle: { ka: 'საპანაშვიდე დარბაზი დიღომში', en: 'Mourning hall in Digomi', ru: 'Траурный зал в Дигоми' },
    street: { ka: '14 ნოდარ ბოხუას ქუჩა', en: '14 Nodar Bokhua Street', ru: 'ул. Нодара Бохуа, 14' },
    address: { ka: '14 ნოდარ ბოხუას ქუჩა, თბილისი', en: '14 Nodar Bokhua Street, Tbilisi', ru: 'ул. Нодара Бохуа, 14, Тбилиси' },
    lat: 41.78013878162857,
    lng: 44.7705123053155,
  },
  {
    id: 'jikia',
    order: 3,
    name: { ka: 'ჯიქია', en: 'Jikia', ru: 'Джикия' },
    branchName: { ka: 'ჯიქიას ფილიალი', en: 'Jikia Branch', ru: 'Филиал Джикия' },
    hallTitle: { ka: 'საპანაშვიდე დარბაზი ჯიქიაზე', en: 'Mourning hall in Jikia', ru: 'Траурный зал на Джикия' },
    street: { ka: '96 ალექსანდრე იოსელიანის ქუჩა', en: '96 Alexandre Ioseliani Street', ru: 'ул. Александра Иоселиани, 96' },
    address: { ka: '96 ალექსანდრე იოსელიანის ქუჩა, თბილისი', en: '96 Alexandre Ioseliani Street, Tbilisi', ru: 'ул. Александра Иоселиани, 96, Тбилиси' },
    lat: 41.72027280349609,
    lng: 44.7002050838214,
  },
];

/** Default map center (Tbilisi) for the locations page map. */
export const MAP_CENTER = { lat: 41.7151, lng: 44.7271 };

export function locationById(id: string): Location | undefined {
  return LOCATIONS.find((l) => l.id === id);
}

/** Google Maps search link for a branch's visible address (locations page). */
export function mapsSearchUrl(l: Location, lang: Lang): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address[lang])}`;
}

/** Google Maps directions link for a branch. */
export function directionsUrl(l: Location): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;
}
