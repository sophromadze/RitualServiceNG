import { IMAGE_MANIFEST } from './image-manifest';

/**
 * Helpers for <picture> markup built from the generated image manifest
 * (scripts/generate-images.mjs). Unknown images fall back to the original src.
 */
export function imgSrcset(src: string, format: 'avif' | 'webp'): string | null {
  const e = IMAGE_MANIFEST[src];
  if (!e) return null;
  return e.widths.map((w) => `/images/r/${e.name}-${w}.${format} ${w}w`).join(', ');
}

export function imgWidth(src: string): number | null {
  return IMAGE_MANIFEST[src]?.w ?? null;
}

export function imgHeight(src: string): number | null {
  return IMAGE_MANIFEST[src]?.h ?? null;
}

/** Phone breakpoint of the page header (matches `max-width: 768px` in _rs-hero.scss). */
export const MOBILE_MEDIA = '(max-width: 768px)';
export const DESKTOP_MEDIA = '(min-width: 769px)';

/** Common `sizes` values. */
export const SIZES = {
  fullWidth: '100vw',
  /** hero image column on service/product detail pages */
  heroColumn: '(max-width: 768px) calc(100vw - 32px), 600px',
  /** grid cards (home/services/products) */
  card: '(max-width: 600px) calc(100vw - 32px), (max-width: 1024px) 50vw, 400px',
} as const;

/** Bundle of helpers exposed to templates as `img`. */
export const IMG = {
  srcset: imgSrcset,
  width: imgWidth,
  height: imgHeight,
  sizes: SIZES,
};
