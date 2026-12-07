import { IMAGE_MANIFEST, ImageEntry } from './image-manifest';

/**
 * Helpers for <picture> markup built from the generated image manifest
 * (scripts/generate-images.mjs). Variant URLs carry a content hash:
 * /images/r/<name>-<width>.<hash>.<avif|webp>. Unknown images (not in the
 * manifest) fall back to the original src.
 */
export type ImgFormat = 'avif' | 'webp';

function entry(src: string): ImageEntry | undefined {
  return IMAGE_MANIFEST[src];
}

function variantUrl(e: ImageEntry, w: number, format: ImgFormat): string {
  return `/images/r/${e.name}-${w}.${e.hash}.${format}`;
}

export function imgSrcset(src: string, format: ImgFormat): string | null {
  const e = entry(src);
  if (!e) return null;
  return e.widths.map((w) => `${variantUrl(e, w, format)} ${w}w`).join(', ');
}

/**
 * One variant URL: the smallest generated width >= `minWidth` (the largest
 * one if none is that wide). Unknown images: the original.
 */
export function imgVariant(src: string, minWidth: number, format: ImgFormat = 'webp'): string {
  const e = entry(src);
  if (!e) return src;
  const w = e.widths.find((x) => x >= minWidth) ?? e.widths[e.widths.length - 1];
  return variantUrl(e, w, format);
}

/** <img src> fallback inside <picture>: a ~800px WebP instead of the (heavy) original. */
export function imgFallback(src: string): string {
  return imgVariant(src, 800, 'webp');
}

/** Largest generated variant (lightbox): never the original file. */
export function imgLargest(src: string, format: ImgFormat = 'webp'): string {
  return imgVariant(src, Infinity, format);
}

/**
 * CSS image-set() with the AVIF and WebP variant of at least `minWidth` px,
 * for background images (set as a custom property, see .rs-description-img).
 */
export function imgBackground(src: string, minWidth: number): string {
  const e = entry(src);
  if (!e) return `url(${src})`;
  return `image-set(url(${imgVariant(src, minWidth, 'avif')}) type('image/avif'), url(${imgVariant(src, minWidth, 'webp')}) type('image/webp'))`;
}

/** og:image / twitter:image: the generated 1200x630 JPEG, or the original if it is JPEG/PNG. */
export function imgOg(src: string): string | null {
  const og = entry(src)?.og;
  if (og) return og;
  return /\.(jpe?g|png)$/i.test(src) ? src : null;
}

export function imgWidth(src: string): number | null {
  return entry(src)?.w ?? null;
}

export function imgHeight(src: string): number | null {
  return entry(src)?.h ?? null;
}

/** Phone breakpoint of the page header (matches `max-width: 768px` in _rs-hero.scss). */
export const MOBILE_MEDIA = '(max-width: 768px)';
export const DESKTOP_MEDIA = '(min-width: 769px)';

/**
 * `sizes` per context: rendered CSS widths measured at 375-1920px viewports
 * (each value is the rendered width or slightly above it, never below).
 */
export const SIZES = {
  fullWidth: '100vw',
  /**
   * Header photo of content/hub pages: full-width background on phones
   * (rs-hero--photo), the right-hand column on desktop (390px at 1024,
   * 463px from 1280). On phones the photo is cover-cropped into a tall box
   * (rendered up to ~2x wider than the screen) under a 62-78 % dark overlay
   * (--rs-hero-photo-overlay): 100vw is deliberate, a 1600px LCP image
   * would not be visible behind the overlay. Same for the home hero.
   */
  heroColumn: '(max-width: 768px) 100vw, (max-width: 1199px) 40vw, 470px',
  /**
   * Primary-service header / home block: dimmed full-bleed background on
   * phones, min(78 %, 1200px) wide on desktop (84 % at 761-1100px).
   */
  primaryHero: '(max-width: 760px) 100vw, (max-width: 1100px) 84vw, (max-width: 1538px) 78vw, 1200px',
  /** In-text photo (media-split / figure): full content width on phones, ~45 % column on desktop. */
  split: '(max-width: 768px) calc(100vw - 32px), 520px',
  /** Hub page blocks, 3:2 cover frame (~45 % column desktop, <= 390px phones). Portrait: hubSizes(). */
  hubBlock: '(max-width: 420px) calc(100vw - 32px), (max-width: 860px) 390px, (max-width: 1200px) 46vw, 560px',
  /** Hub "small" rows: fixed thumbnail. */
  hubSmall: '(max-width: 700px) 96px, 160px',
  /** Gallery tiles: 2 per row on phones, 3 on tablets, 4-6 on desktop. */
  galleryTile: '(max-width: 600px) 50vw, (max-width: 900px) 34vw, (max-width: 1200px) 32vw, 290px',
  /** Home service blocks: the gallery column (full width below 860px). */
  homeGallery: '(max-width: 860px) 100vw, (max-width: 1200px) 46vw, 560px',
  /** Home category collage cells. */
  homeCollage: '(max-width: 600px) 50vw, (max-width: 900px) 25vw, 200px',
  /** Home coffin photos (2 columns, beside the text on desktop). */
  homeCoffin: '(max-width: 600px) 50vw, (max-width: 860px) 48vw, (max-width: 1200px) 23vw, 280px',
  /** Page teaser cards ("pages" blocks): photo on top <= 576px, else the 2/5 media column (min-height 190px). */
  teaser: '(max-width: 576px) calc(100vw - 32px), 290px',
  /** Large teaser cards (coffin overview): 1 column <= 700px, else 2. */
  teaserLarge: '(max-width: 700px) calc(100vw - 32px), (max-width: 1200px) 47vw, 570px',
  /** About page section photos (fixed-height cover box, so wider than the column). */
  about: '(max-width: 768px) 100vw, 800px',
  /** Kept for callers without a measured context. */
  card: '(max-width: 600px) calc(100vw - 32px), (max-width: 1024px) 50vw, 400px',
} as const;

/** Bundle of helpers exposed to templates as `img`. */
export const IMG = {
  srcset: imgSrcset,
  fallback: imgFallback,
  largest: imgLargest,
  variant: imgVariant,
  background: imgBackground,
  width: imgWidth,
  height: imgHeight,
  sizes: SIZES,
};
