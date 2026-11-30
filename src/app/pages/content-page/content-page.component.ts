import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { MediaPlaceholderComponent } from '../../shared/components/media-placeholder/media-placeholder.component';
import { IMG } from '../../shared/responsive-image';
import { Lang, PHONE_DISPLAY, PHONE_TEL, localizedPath } from '../../shared/site';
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
  imports: [RouterModule, NgTemplateOutlet, CtaComponent, MediaPlaceholderComponent],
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
    const [first, ...rest] = this.content.blocks;
    if (first?.type === 'p' && !first.strong) {
      this.lead = first.text;
      this.body = rest;
    } else {
      this.lead = null;
      this.body = this.content.blocks;
    }
    const section = this.page.nav?.[0]?.section;
    this.related = section ? navItems(section).filter((p) => p.id !== pageId) : [];
    this.relatedTitleKey = section === 'products' ? 'related.products' : section === 'cemetery' ? 'related.cemetery' : 'related.services';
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
    this.seo.setLcpPreload(hero.image ?? null, IMG.sizes.heroColumn);
  }

  // ---- template helpers -------------------------------------------------------
  f(text: string): string {
    return fill(text, this.lang);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }

  href(pageId: string): string {
    return localizedPath(this.lang, pageById(pageId).path);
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
