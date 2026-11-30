import { LocationId } from './locations';

/**
 * Mourning-hall photos and videos per branch (shown on /services/mourning-hall).
 * Adding a photo = put the file in public/images/halls/<branch>/ and add one line.
 * Videos: public/videos/halls/, mp4 (H.264) + optional webm, <= 30 s, 720p, <= 8 MB,
 * always with a poster image. A video also adds VideoObject JSON-LD
 * (fill `uploadDate`).
 */
export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  /** optional webm source for videos */
  webm?: string;
  poster?: string;
  /** Localized alt text; falls back to the hall title when omitted. */
  alt?: { ka: string; en: string; ru: string };
  /** ISO date, required for VideoObject JSON-LD */
  uploadDate?: string;
}

/** Hero image of the mourning-halls page until /images/halls/gldani/exterior.webp exists. */
export const HALLS_HERO = '/images/sapanashvide-darbazi.webp';

// TODO(RS-Q7): the existing hall photos are not sorted by branch yet; default = all Gldani.
export const HALL_MEDIA: Record<LocationId, MediaItem[]> = {
  gldani: [
    { type: 'image', src: '/images/sapanashvide-darbazi.webp' },
    { type: 'image', src: '/images/sapanashvide-darbazi-2.jpeg' },
    { type: 'image', src: '/images/sapanashvide-darbazi-3.jpeg' },
    { type: 'image', src: '/images/sapanashvide-darbazi-4.jpeg' },
    { type: 'image', src: '/images/sapanashvide-darbazi-5.jpeg' },
    { type: 'image', src: '/images/sapanashvide-darbazi-6.jpeg' },
  ],
  dighomi: [],
  jikia: [],
};
