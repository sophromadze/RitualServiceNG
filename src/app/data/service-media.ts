import { MediaItem } from './halls';

/** Localized alt text of individual photos (default: the page/gallery title). */
const ALT: Record<string, MediaItem['alt']> = {
  'saflavis-aqsesuarebi2.jpeg': { ka: 'გრანიტის სასანთლე საფლავისთვის', en: 'Granite candle lantern for a grave', ru: 'Гранитная лампада для могилы' },
  'saflavis-aqsesuarebi3.jpeg': { ka: 'გრანიტის საყვავილე საფლავისთვის', en: 'Granite flower vase for a grave', ru: 'Гранитная ваза для цветов на могилу' },
};

const photos = (...names: string[]): MediaItem[] => names.map(name => ({
  type: 'image', src: `/images/${name}`,
  ...(name.endsWith('-cutout.png') ? { fit: 'contain' as const } : {}),
  ...(name.startsWith('cross') ? { alt: { ka: 'საფლავის ჯვრები', en: 'Grave crosses', ru: 'Надгробные кресты' } } : {}),
  ...(ALT[name] ? { alt: ALT[name] } : {}),
}));

/** Shared by the home page and service pages. Hall photos are not assigned to unconfirmed branches. */
export const SERVICE_MEDIA: Record<string, MediaItem[]> = {
  'mourning-hall': photos(
    'sapanashvide-darbazi-2.jpeg', 'sapanashvide-darbazi-4.jpeg', 'sapanashvide-darbazi.webp',
    'sapanashvide-darbazi-3.jpeg', 'sapanashvide-darbazi-5.jpeg', 'sapanashvide-darbazi-6.jpeg',
    'sapanashvide-darbazi-7.jpeg', 'sapanashvide-darbazi-8.jpeg', 'sapanashvide-darbazi-9.jpeg',
    'sapanashvide-darbazi-10.jpeg', 'sapanashvide-darbazi-11.jpeg',
  ),
  hall: photos('saqelexo-darbazi1.jpeg', 'sabanketo-darbazi.webp'),
  hearse: photos('katafalka2.jpeg', 'katafalka.webp'),
  'cemetery-decoration': photos('sasaflao.webp', 'saflavis-mopirketeba1.jpeg', 'saflavi1.jpeg'),
  'grave-stones': photos('saflavis-qva1-cutout.png'),
  'metal-letters': photos('litonis-warwerebi.webp', 'qvaze-xatva.webp', 'saflavis-warwera1.jpeg', 'saflavis-qvaze-xatva1.jpeg'),
  'cemetery-accessories': photos(
    'saflavis-aqsesuarebi1.jpeg', 'saflavis-aqsesuarebi2.jpeg', 'saflavis-aqsesuarebi3.jpeg',
    'cross1-cutout.png', 'cross2.jpeg', 'saflavis-qva1-cutout.png',
  ),
};

/** Pages whose gallery is a product catalog: small uniform square tiles (desktop 5 per row, tablet 3, phone 2). */
export const CATALOG_GALLERIES = new Set<string>(['cemetery-accessories']);
