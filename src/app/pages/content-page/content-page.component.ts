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
import { IMG } from '../../shared/responsive-image';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../shared/site';
import { SITE } from '../../data/site-config';
import { LOCATIONS } from '../../data/locations';
import { PageNode, ancestry, navItems, pageById } from '../../data/site-structure';
import { PAGE_CONTENT } from '../../content/registry';
import { Block, ListItem, PageContent } from '../../content/types';
import { fill } from '../../content/placeholders';
import { pageJsonLd } from './page-json-ld';

/**
 * Generic page renderer: hero + content blocks from content/pages/<id>.ts.
 * Used for every service page, the cemetery pages and the two product pages.
 * Route data: { pageId, lang }.
 */
@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [RouterModule, NgTemplateOutlet, CtaComponent, MediaPlaceholderComponent, CoffinCatalogComponent, HallLocationsComponent],
  templateUrl: './content-page.component.html',
  styleUrl: './content-page.component.scss',
})
export class ContentPageComponent implements OnInit, OnDestroy {
  readonly img = IMG;
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly locations = LOCATIONS;

  lang: Lang = 'ka';
  page!: PageNode;
  content!: PageContent;
  /** First paragraph, shown in the hero (like the previous service pages). */
  lead: string | null = null;
  body: Block[] = [];
  related: PageNode[] = [];
  relatedTitleKey = 'related.services';
  /**
   * Coffin pages (overview + type pages): the products come first - the
   * catalog, or the two type cards - right under a compact header without
   * a photo; the descriptive text follows below. Same blocks, other order.
   */
  productFirst = false;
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
    this.productFirst = this.page.section === 'coffins';
    const [first, ...rest] = this.content.blocks;
    if (this.productFirst) {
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
      ogImage: hero.image ? `${SITE.domain}${hero.image}` : undefined,
    }, this.lang);
    const crumbs = ancestry(this.page.id).map((p) => ({ name: p.id === 'home' ? this.t('nav.home') : p.navLabel[this.lang], path: p.path }));
    this.seo.setJsonLd(pageJsonLd(this.seo, this.lang, this.page, this.content, crumbs, (s) => this.f(s)));
    // no header photo on the coffin pages -> nothing to preload there
    this.seo.setLcpPreload(this.productFirst ? null : hero.image ?? null, IMG.sizes.heroColumn);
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

  asItem(item: string | ListItem): ListItem {
    return typeof item === 'string' ? { text: item } : item;
  }

  get brand(): string {
    return SITE.brand[this.lang];
  }
}
