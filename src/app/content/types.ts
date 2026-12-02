import { Lang } from '../data/site-config';
import { CoffinGroupId } from '../data/coffins';

/**
 * Page content model. Texts may contain placeholders that are replaced by
 * `fill()` (content/placeholders.ts) - during prerender and in the browser:
 * {PHONE} {YEARS} {YEARS_RU} {FOUNDING_YEAR} {BRAND} {FROM_PRICE}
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
  /** Paragraph. `strong` = emphasised paragraph. */
  | { type: 'p'; text: string; strong?: boolean }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  /** Bullet list. Items with title+text render as "**title** - text". */
  | { type: 'list'; items: (string | ListItem)[] }
  /** Card grid (title + text per card). */
  | { type: 'cards'; items: ListItem[] }
  /** Highlighted closing line / tagline. */
  | { type: 'highlight'; text: string }
  /** Coffin catalog of one group (CoffinCatalogComponent). */
  | { type: 'catalog'; group: CoffinGroupId; title: string }
  /** Mourning-hall branches with galleries (HallLocationsComponent). */
  | { type: 'locations' }
  /** Sticky anchor switcher (coffins page). */
  | { type: 'switcher'; items: { label: string; fragment: string }[] }
  /** Anchored section (e.g. #georgian). Rendered fully in the HTML, never hidden. */
  | { type: 'section'; id: string; blocks: Block[] }
  /**
   * Text carried over from pages that were merged into this one ("details about
   * each service"); keeps the old pages' search terms on the new page.
   */
  | { type: 'legacy'; title: string; items: { title: string; image?: string; imageAlt?: string; paragraphs: string[] }[] }
  /** Paragraph ending with the phone link. */
  | { type: 'contact'; text: string }
  /** Small inline link card to another page (e.g. "Cemetery services ->"). */
  | { type: 'link'; pageId: string; text: string; fragment?: string }
  /** Teaser cards linking to detail pages (image, label, short text, "learn more"). */
  | { type: 'pages'; title?: string; items: PageTeaser[]; large?: boolean }
  /** Standalone content image. */
  | { type: 'image'; src: string; alt: string };

export interface PageContent {
  seo: { title: string; description: string; keywords: string };
  hero: {
    h1: string;
    subtitle?: string;
    /** Omitted = media placeholder */
    image?: string;
    imageAlt: string;
  };
  blocks: Block[];
}

export type LocalizedPage = Record<Lang, PageContent>;

/** Entry of a hub page. Text/points default to the target page's first paragraph / list. */
export interface HubEntry {
  pageId: string;
  variant?: 'default' | 'small' | 'coffins';
  /** Override for the summary text */
  text?: string;
  /** Extra buttons (coffins: Georgian / Ukrainian) */
  buttons?: { label: string; fragment: string }[];
}

export interface HubContent {
  seo: { title: string; description: string; keywords: string };
  hero: { h1: string; image: string };
  intro: string[];
  entries: HubEntry[];
  /** Blocks after the entries (CTA text, links to other hubs, notes). */
  after: Block[];
}

export type LocalizedHub = Record<Lang, HubContent>;
