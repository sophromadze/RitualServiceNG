import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { MediaPlaceholderComponent } from '../../shared/components/media-placeholder/media-placeholder.component';
import { IMG, imgOg } from '../../shared/responsive-image';
import { SITE } from '../../data/site-config';
import { MediaFigureComponent } from '../../shared/components/media-figure/media-figure.component';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../shared/site';
import { PageNode, ancestry, pageById } from '../../data/site-structure';
import { HUB_CONTENT, PAGE_CONTENT } from '../../content/registry';
import { Block, HubContent, HubEntry } from '../../content/types';
import { fill, plainText } from '../../content/placeholders';

export interface HubBlock {
  entry: HubEntry;
  page: PageNode;
  title: string;
  text: string;
  points: string[];
  /** Block photo: entry override or the target page's image. */
  image: string | null;
  /** Media rule, see hubFit(). */
  fit: 'natural' | 'cover';
  /** `sizes` of the block photo, see hubSizes(). */
  sizes: string;
}

/**
 * Hub block photo framing: landscape photos fill a 3:2 frame (cover);
 * cutout PNGs and tall/portrait photos are shown whole (frame sized to the
 * photo, max height in the SCSS) so a product is never cut off.
 */
export function hubFit(src: string): 'natural' | 'cover' {
  if (/-cutout\.png$/i.test(src)) return 'natural';
  const w = IMG.width(src);
  const h = IMG.height(src);
  return w && h && w < h ? 'natural' : 'cover';
}

/**
 * `sizes` of a hub block photo. Cover frames: the 3:2 column (SIZES.hubBlock).
 * Natural frames (portrait photos, cutouts) are height-capped by
 * --rs-figure-max-h (380px desktop, 260px <= 860px; section-hub.component.scss),
 * so their width is that height x the photo's aspect ratio, never wider than
 * the column (560px / 390px).
 */
export function hubSizes(src: string, fit: 'natural' | 'cover'): string {
  const w = IMG.width(src);
  const h = IMG.height(src);
  if (fit === 'cover' || !w || !h) return IMG.sizes.hubBlock;
  const mobile = Math.round(Math.min(260 * w / h, 390));
  const desktop = Math.round(Math.min(380 * w / h, 560));
  return `(max-width: 860px) ${mobile}px, ${desktop}px`;
}

/**
 * Hub pages (/services, /cemetery-services). Each entry shows the
 * target page's image, title, first paragraph and 3-4 list points (taken from
 * the page content, so hubs never drift from the pages) + "Learn more".
 * Route data: { pageId, lang }.
 */
@Component({
  selector: 'app-section-hub',
  standalone: true,
  imports: [RouterModule, CtaComponent, MediaPlaceholderComponent, MediaFigureComponent],
  templateUrl: './section-hub.component.html',
  styleUrl: './section-hub.component.scss',
})
export class SectionHubComponent implements OnInit, OnDestroy {
  readonly img = IMG;
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };

  lang: Lang = 'ka';
  page!: PageNode;
  hub!: HubContent;
  blocks: HubBlock[] = [];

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
    this.hub = HUB_CONTENT[pageId][lang];
    this.blocks = this.hub.entries.map((entry) => this.resolve(entry));

    this.seo.updateSEO({
      title: this.f(this.hub.seo.title),
      description: this.f(this.hub.seo.description),
      keywords: this.hub.seo.keywords,
      ogImage: imgOg(this.hub.hero.image) ? `${SITE.domain}${imgOg(this.hub.hero.image)}` : undefined,
    }, lang);
    const crumbs = ancestry(pageId).map((p) => ({ name: p.id === 'home' ? this.t('nav.home') : p.navLabel[lang], path: p.path }));
    this.seo.setJsonLd([this.seo.breadcrumbSchema(lang, crumbs)]);
    this.seo.setLcpPreload(this.hub.hero.image, IMG.sizes.heroColumn);
  }

  private resolve(entry: HubEntry): HubBlock {
    const page = pageById(entry.pageId);
    const content = PAGE_CONTENT[entry.pageId]?.[this.lang];
    const blocks = content ? content.blocks : [];
    const firstP = blocks.find((b): b is Extract<Block, { type: 'p' }> => b.type === 'p');
    const list = blocks.find((b) => b.type === 'list' || b.type === 'cards') as Extract<Block, { type: 'list' | 'cards' }> | undefined;
    const points = (list?.items ?? [])
      .map((i) => (typeof i === 'string' ? i : i.title || i.text || ''))
      .filter(Boolean)
      .slice(0, 4);
    const image = entry.image ?? page.image ?? null;
    const fit = image ? hubFit(image) : 'cover';
    return {
      entry,
      page,
      image,
      fit,
      sizes: image ? hubSizes(image, fit) : IMG.sizes.hubBlock,
      title: page.navLabel[this.lang],
      text: plainText(entry.text ?? firstP?.text ?? ''),
      points: entry.variant === 'small' || entry.variant === 'coffins' ? [] : points,
    };
  }

  f(text: string): string {
    return fill(text, this.lang);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }

  href(pageId: string): string {
    return pageHref(this.lang, pageId);
  }
}
