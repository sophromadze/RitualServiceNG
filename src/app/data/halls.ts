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
  /** Fit a transparent product cutout inside the same thumbnail frame. */
  fit?: 'cover' | 'contain';
  /** optional webm source for videos */
  webm?: string;
  poster?: string;
  /** Localized alt text; falls back to the hall title when omitted. */
  alt?: { ka: string; en: string; ru: string };
  /** ISO date, required for VideoObject JSON-LD */
  uploadDate?: string;
}

/** Main photo selected for the mourning-hall page. */
export const HALLS_HERO = '/images/sapanashvide-darbazi-2.jpeg';

// Shared hall photos live in service-media.ts until their branches are confirmed.
export const HALL_MEDIA: Record<LocationId, MediaItem[]> = {
  gldani: [],
  dighomi: [],
  jikia: [],
};
