import { Lang } from './site-config';

/**
 * The three Tbilisi branches (each one also has a mourning hall).
 * Order = display order everywhere (client request: Gldani first).
 * Addresses from site.ts / translations. cid / lat / lng come from each
 * branch's Google Business Profile (Maps place URL: `!1s0x..:0x<cid hex>`,
 * pin `!3d<lat>!4d<lng>`), resolved 2026-12-19 - except Jikia's lat/lng,
 * whose profile pin is ~150 m off (the site's earlier coordinates). Keep the `lat: x, lng: y`
 * layout: scripts/verify-seo.mjs and scripts/generate-static-map.mjs read it.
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
  /** Google Maps CID (ludocid) of the branch's Business Profile. */
  cid: string;
  lat: number;
  lng: number;
  /** Business Profile on Google Maps: https://www.google.com/maps?cid=<cid> */
  mapsUrl: string;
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
    cid: '11367157269194236983',
    lat: 41.8165376, lng: 44.8232042,
    mapsUrl: 'https://www.google.com/maps?cid=11367157269194236983',
  },
  {
    id: 'dighomi',
    order: 2,
    name: { ka: 'დიღომი', en: 'Digomi', ru: 'Дигоми' },
    branchName: { ka: 'დიღმის ფილიალი', en: 'Digomi Branch', ru: 'Филиал Дигоми' },
    hallTitle: { ka: 'საპანაშვიდე დარბაზი დიღომში', en: 'Mourning hall in Digomi', ru: 'Траурный зал в Дигоми' },
    street: { ka: '14 ნოდარ ბოხუას ქუჩა', en: '14 Nodar Bokhua Street', ru: 'ул. Нодара Бохуа, 14' },
    address: { ka: '14 ნოდარ ბოხუას ქუჩა, თბილისი', en: '14 Nodar Bokhua Street, Tbilisi', ru: 'ул. Нодара Бохуа, 14, Тбилиси' },
    cid: '13227178441960516753',
    lat: 41.780161, lng: 44.7704695,
    mapsUrl: 'https://www.google.com/maps?cid=13227178441960516753',
  },
  {
    id: 'jikia',
    order: 3,
    name: { ka: 'ჯიქია', en: 'Jikia', ru: 'Джикия' },
    branchName: { ka: 'ჯიქიას ფილიალი', en: 'Jikia Branch', ru: 'Филиал Джикия' },
    hallTitle: { ka: 'საპანაშვიდე დარბაზი ჯიქიაზე', en: 'Mourning hall in Jikia', ru: 'Траурный зал на Джикия' },
    street: { ka: '96 ალექსანდრე იოსელიანის ქუჩა', en: '96 Alexandre Ioseliani Street', ru: 'ул. Александра Иоселиани, 96' },
    address: { ka: '96 ალექსანდრე იოსელიანის ქუჩა, თბილისი', en: '96 Alexandre Ioseliani Street, Tbilisi', ru: 'ул. Александра Иоселиани, 96, Тбилиси' },
    cid: '6896927626344928349',
    // Not the profile pin (~150 m off): the site's own, correct coordinates.
    lat: 41.7202728, lng: 44.70020508,
    mapsUrl: 'https://www.google.com/maps?cid=6896927626344928349',
  },
];

/** Default map center (Tbilisi) for the locations page map. */
export const MAP_CENTER = { lat: 41.7151, lng: 44.7271 };

export function locationById(id: string): Location | undefined {
  return LOCATIONS.find((l) => l.id === id);
}

/**
 * Google Maps directions to a branch's Business Profile pin. No
 * destination_place_id: a real place_id needs the Places API (the Maps
 * feature id in the place URL is not one), and a guessed one would be wrong.
 */
export function directionsUrl(l: Location): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;
}
