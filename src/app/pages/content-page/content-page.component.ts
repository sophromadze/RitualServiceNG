import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { MediaPlaceholderComponent } from '../../shared/components/media-placeholder/media-placeholder.component';
import { CoffinCatalogComponent } from '../../shared/components/coffin-catalog/coffin-catalog.component';
import { HallLocationsComponent } from '../../shared/components/hall-locations/hall-locations.component';
import { IMG, imgOg } from '../../shared/responsive-image';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../shared/site';
import { SITE } from '../../data/site-config';
import { LOCATIONS } from '../../data/locations';
import { PageNode, navItems, pageById } from '../../data/site-structure';
import { PAGE_CONTENT } from '../../content/registry';
import { Block, ListItem, PageContent } from '../../content/types';
import { TextSegment, fill, plainText, textSegments } from '../../content/placeholders';
import { pageJsonLd } from './page-json-ld';
import { PrimaryServiceHeroComponent } from '../../shared/components/primary-service-hero/primary-service-hero.component';
import { MediaGalleryComponent } from '../../shared/components/media-gallery/media-gallery.component';
import { CATALOG_GALLERIES, SERVICE_MEDIA } from '../../data/service-media';
import { MediaItem } from '../../data/halls';
import { MediaFigureComponent } from '../../shared/components/media-figure/media-figure.component';
import { PAGE_PRICE_NOTE, pricesOfPage } from '../../data/prices';
import { PriceListComponent, PriceRowGroup, priceRowGroups } from '../../shared/components/price-list/price-list.component';
import { PriceNoteComponent } from '../../shared/components/price-list/price-note.component';
import { MediaSplitComponent } from '../../shared/components/media-split/media-split.component';

/** Blocks that can form the text column of a text + photo section. */
const TEXT_BLOCKS = new Set<Block['type']>(['p', 'h2', 'h3', 'list', 'highlight']);

/** Body split into runs of plain blocks, text + photo sections and lone photos. */
export type BodySection =
  | { kind: 'blocks'; blocks: Block[] }
  | { kind: 'split'; blocks: Block[]; src: string; alt: string }
  | { kind: 'figure'; src: string; alt: string };

/**
 * Generic page renderer: hero + content blocks from content/pages/<id>.ts.
 * Used for every service page, the cemetery pages and the two product pages.
 * Route data: { pageId, lang }.
 */
@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [RouterModule, NgTemplateOutlet, CtaComponent, MediaPlaceholderComponent, CoffinCatalogComponent, HallLocationsComponent, PrimaryServiceHeroComponent, MediaGalleryComponent, MediaFigureComponent, MediaSplitComponent, PriceListComponent, PriceNoteComponent],
  templateUrl: './content-page.component.html',
  styleUrl: './content-page.component.scss',
})
export class ContentPageComponent implements OnInit, OnDestroy {
  readonly img = IMG;
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly locations = LOCATIONS;

  /** Phone header shows the whole mobileImage (hero.mobileImageFit 'contain'). */
  get mobileContain(): boolean {
    return !!this.content?.hero.mobileImage && this.content.hero.mobileImageFit === 'contain';
  }

  /** width / height of the contained mobile photo (sets the phone header's min height). */
  get mobileAr(): number | null {
    const src = this.mobileContain ? this.content.hero.mobileImage! : null;
    const w = src && IMG.width(src), h = src && IMG.height(src);
    return w && h ? Math.round((w / h) * 10000) / 10000 : null;
  }

  gallery: MediaItem[] = [];
  /** The page gallery is placed by a `pageGallery` block (otherwise: top of the body). */
  galleryInBody = false;
  /** Product catalog grid: small uniform square tiles (data/service-media.ts CATALOG_GALLERIES). */
  galleryCatalog = false;

  lang: Lang = 'ka';
  page!: PageNode;
  content!: PageContent;
  /** First paragraph, shown in the hero (like the previous service pages). */
  lead: string | null = null;
  body: Block[] = [];
  /** `body` grouped for rendering (text + photo sections side by side). */
  sections: BodySection[] = [];
  related: PageNode[] = [];
  /** Rows of the `prices` block (data/prices.ts). */
  prices: PriceRowGroup[] = [];
  priceRemark: string | null = null;
  relatedTitleKey = 'related.services';
  /**
   * Coffin pages (overview + type pages): the products come first - the
   * catalog, or the two type cards - right under a compact header without
   * a photo; the descriptive text follows below. Same blocks, other order.
   */
  productFirst = false;
  primaryService = false;
  /** Coffin pages: tab bar [all][Georgian][Ukrainian] - real links, prerendered. */
  coffinTabs: { page: PageNode; label: string; active: boolean }[] = [];

  private sub = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private seo: SeoService,
    private languageService: LanguageService,
  ) {}

  ngOnInit(): void {
    this.sub.add(this.route.data.subscribe((data) => this.load(data['pageId'], data['lang'] ?? 'ka')));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private load(pageId: string, lang: Lang): void {
    this.lang = lang;
    this.page = pageById(pageId);
    this.content = PAGE_CONTENT[pageId][lang];
    // The page gallery shows only photos that are not already on the page
    // (header photo, photos placed next to a text section).
    const shown = new Set([this.content.hero.image, ...this.content.blocks.map((b) => this.blockPhoto(b)?.src)]);
    this.gallery = (SERVICE_MEDIA[pageId] ?? []).filter((item) => !shown.has(item.src));
    this.prices = priceRowGroups(pricesOfPage(pageId), lang, pageId);
    this.priceRemark = PAGE_PRICE_NOTE[pageId]?.[lang] ?? null;
    this.galleryInBody = this.content.blocks.some((b) => b.type === 'pageGallery');
    this.galleryCatalog = CATALOG_GALLERIES.has(pageId);
    this.productFirst = this.page.section === 'coffins';
    this.primaryService = pageId === 'primary-ritual-service';
    const [first, ...rest] = this.content.blocks;
    if (this.primaryService) {
      this.lead = null;
      this.body = this.content.blocks;
    } else if (this.productFirst) {
      const isProduct = (b: Block) => b.type === 'catalog' || (b.type === 'pages' && !!b.large);
      this.lead = null;
      this.body = [...this.content.blocks.filter(isProduct), ...this.content.blocks.filter((b) => !isProduct(b))];
    // A paragraph that introduces a list (ends with ':') stays next to its list.
    } else if (first?.type === 'p' && !first.strong && !first.text.trim().endsWith(':')) {
      this.lead = first.text;
      this.body = rest;
    } else {
      this.lead = null;
      this.body = this.content.blocks;
    }
    // The header photo is shown once: an in-text photo of the same file is
    // dropped and its text section becomes single-column (not on the coffin
    // pages, whose header has no photo).
    const heroPhoto = this.productFirst ? null : this.content.hero.image ?? null;
    this.sections = this.groupSections(this.body, heroPhoto);
    const section = this.page.nav?.[0]?.section;
    // Coffin pages link to each other through the tab bar instead.
    this.related = section && section !== 'coffins' ? navItems(section).filter((p) => p.id !== pageId) : [];
    this.coffinTabs = this.page.section === 'coffins'
      ? [pageById('coffins'), ...navItems('coffins')].map((p) => ({
          page: p,
          label: p.id === 'coffins' ? this.t('coffins.tab_all') : this.t(`coffins.tab_${p.id.replace('coffins-', '')}`),
          active: p.id === pageId,
        }))
      : [];
    this.relatedTitleKey = section === 'cemetery' ? 'related.cemetery' : 'related.services';
    this.applySeo();
  }

  private applySeo(): void {
    const { seo, hero } = this.content;
    this.seo.updateSEO({
      title: this.f(seo.title),
      description: this.f(seo.description),
      keywords: seo.keywords,
      // JPEG/PNG for social crawlers: the generated 1200x630 JPEG of the header photo.
      ogImage: hero.image && imgOg(hero.image) ? `${SITE.domain}${imgOg(hero.image)}` : undefined,
    }, this.lang);
    this.seo.setJsonLd(this.lang, this.page.path, pageJsonLd(this.seo, this.lang, this.page, this.content, (s) => this.f(s)));
    // no header photo on the coffin pages -> nothing to preload there
    this.seo.setLcpPreload(this.productFirst ? null : hero.image ?? null, this.primaryService ? IMG.sizes.primaryHero : IMG.sizes.heroColumn, hero.mobileImage ?? null);
  }

  /** The single photo of an image block or of a one-photo gallery block. */
  private blockPhoto(b: Block): { src: string; alt: string } | null {
    if (b.type === 'image') return { src: b.src, alt: b.alt };
    if (b.type === 'gallery' && b.items.length === 1 && b.items[0].type === 'image') {
      return { src: b.items[0].src, alt: b.items[0].alt?.[this.lang] ?? b.title };
    }
    return null;
  }

  /**
   * A photo that directly follows text blocks becomes a text + photo section
   * with the text from the preceding h2 (or from the start of the run).
   */
  private groupSections(blocks: Block[], heroPhoto: string | null): BodySection[] {
    const out: BodySection[] = [];
    let run: Block[] = [];
    const flush = () => {
      if (run.length) out.push({ kind: 'blocks', blocks: run });
      run = [];
    };
    for (const b of blocks) {
      const photo = this.blockPhoto(b);
      if (photo && photo.src === heroPhoto) continue;
      if (!photo) {
        run.push(b);
        continue;
      }
      let start = run.length;
      while (start > 0 && TEXT_BLOCKS.has(run[start - 1].type)) {
        start--;
        if (run[start].type === 'h2') break;
      }
      const text = run.slice(start);
      run = run.slice(0, start);
      flush();
      out.push(text.length ? { kind: 'split', blocks: text, ...photo } : { kind: 'figure', ...photo });
    }
    flush();
    return out;
  }

  // ---- template helpers -------------------------------------------------------
  f(text: string): string {
    return fill(text, this.lang);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }

  href(pageId: string): string {
    return pageHref(this.lang, pageId);
  }

  pageOf(pageId: string): PageNode {
    return pageById(pageId);
  }

  label(p: PageNode): string {
    return p.navLabel[this.lang];
  }

  private segmentCache = new Map<string, TextSegment[]>();

  /** Paragraph text split into text, inline page links and the phone link. */
  segments(text: string): TextSegment[] {
    let segs = this.segmentCache.get(text);
    if (!segs) this.segmentCache.set(text, (segs = textSegments(text)));
    return segs;
  }

  plain(text: string): string {
    return plainText(text);
  }

  asItem(item: string | ListItem): ListItem {
    return typeof item === 'string' ? { text: item } : item;
  }

  get brand(): string {
    return SITE.brand[this.lang];
  }
}
