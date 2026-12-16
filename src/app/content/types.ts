import { Lang } from '../data/site-config';
import { CoffinGroupId } from '../data/coffins';

/**
 * Page content model. Texts may contain placeholders that are replaced by
 * `fill()` (content/placeholders.ts) - during prerender and in the browser:
 * {PHONE} {YEARS} {YEARS_RU} {FOUNDING_YEAR} {BRAND} {FROM_PRICE}
 * {PRICE:<price id>} {MIN_PRICE:<page id>}
 */

export interface ListItem {
  title?: string;
  text?: string;
  /** The title links to this page (site-structure id). */
  pageId?: string;
}

/** Teaser card pointing at another page: its image + navigation label + short text. */
export interface PageTeaser {
  pageId: string;
  text: string;
}

export type Block =
  | { type: 'gallery'; title: string; items: import('../data/halls').MediaItem[] }
  /**
   * Paragraph. `strong` = emphasised paragraph. Inline links to other pages:
   * `[link text](page:<site-structure id>)`; `{PHONE}` becomes a tel: link.
   */
  | { type: 'p'; text: string; strong?: boolean }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  /** Bullet list. Items with title+text render as "**title** - text". */
  | { type: 'list'; items: (string | ListItem)[] }
  /** Card grid (title + text per card). */
  | { type: 'cards'; items: ListItem[] }
  /** Highlighted closing line / tagline. */
  | { type: 'highlight'; text: string }
  /** Coffin catalog of one group (CoffinCatalogComponent). */
  | { type: 'catalog'; group: CoffinGroupId; title: string }
  /** Price list of the page (data/prices.ts, PriceListComponent). Default title: "Prices". */
  | { type: 'prices'; title?: string }
  /** Mourning-hall branches with galleries (HallLocationsComponent). */
  | { type: 'locations' }
  /** Paragraph ending with the phone link. */
  | { type: 'contact'; text: string }
  /** Small inline link card to another page (e.g. "Cemetery services ->"). */
  | { type: 'link'; pageId: string; text: string; fragment?: string }
  /** Teaser cards linking to detail pages (image, label, short text, "learn more"). */
  | { type: 'pages'; title?: string; items: PageTeaser[]; large?: boolean }
  /**
   * Content photo. Right after a text section (h2 + paragraphs/lists) it is
   * shown next to that text (MediaSplitComponent), otherwise on its own.
   */
  | { type: 'image'; src: string; alt: string }
  /**
   * Position of the page's photo gallery (data/service-media.ts). Without
   * this block the gallery is shown at the top of the page body.
   */
  | { type: 'pageGallery' };

/**
 * Header photo framing. Default: fixed landscape frame, cropped (cover).
 * 'contain': uncropped, frame sized to the photo - for single tall product
 * photos where cover would cut the subject off (cutout PNGs always are).
 */
export type HeroFit = 'cover' | 'contain';

export interface PageContent {
  seo: { title: string; description: string; keywords: string };
  hero: {
    h1: string;
    subtitle?: string;
    /** Omitted = media placeholder */
    image?: string;
    imageAlt: string;
    fit?: HeroFit;
    /** object-position of a cropped header photo, e.g. 'center 30%'. */
    imagePosition?: string;
    /**
     * Optional phone-only header background (<= 768px), e.g. a photo on a light
     * background when `image` is a dark cutout that disappears on the dark
     * mobile header. Served via <picture> media sources (one download per
     * viewport); og:image and JSON-LD keep `image`.
     */
    mobileImage?: string;
    /**
     * How `mobileImage` fills the phone header: 'cover' (default, cropped) or
     * 'contain' (whole photo, centred; the header box is filled with
     * `mobileImageFill` and is at least as tall as the photo, capped).
     */
    mobileImageFit?: 'cover' | 'contain';
    /** Fill colour around a 'contain' mobile photo, e.g. '#fff' for a photo on white. */
    mobileImageFill?: string;
  };
  blocks: Block[];
}

export type LocalizedPage = Record<Lang, PageContent>;

/** Entry of a hub page. Text/points default to the target page's first paragraph / list. */
export interface HubEntry {
  pageId: string;
  variant?: 'default' | 'small' | 'coffins';
  /** Photo override (default: the target page's image), e.g. when the page image is already the hub's header photo. */
  image?: string;
  /** Override for the summary text */
  text?: string;
  /** Extra buttons to other pages (coffins: Georgian / Ukrainian) */
  buttons?: { label: string; pageId: string }[];
}

export interface HubContent {
  seo: { title: string; description: string; keywords: string };
  hero: { h1: string; image: string; fit?: HeroFit; imagePosition?: string };
  intro: string[];
  entries: HubEntry[];
  /** Blocks after the entries (CTA text, links to other hubs, notes). */
  after: Block[];
}

export type LocalizedHub = Record<Lang, HubContent>;
