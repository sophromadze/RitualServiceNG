import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { MediaPlaceholderComponent } from '../../shared/components/media-placeholder/media-placeholder.component';
import { IMG } from '../../shared/responsive-image';
import { Lang, PHONE_DISPLAY, PHONE_TEL, localizedPath } from '../../shared/site';
import { PageNode, ancestry, pageById } from '../../data/site-structure';
import { HUB_CONTENT, PAGE_CONTENT } from '../../content/registry';
import { Block, HubContent, HubEntry } from '../../content/types';
import { fill } from '../../content/placeholders';

export interface HubBlock {
  entry: HubEntry;
  page: PageNode;
  title: string;
  text: string;
  points: string[];
}

/**
 * Hub pages (/services, /products, /cemetery-services). Each entry shows the
 * target page's image, title, first paragraph and 3-4 list points (taken from
 * the page content, so hubs never drift from the pages) + "Learn more".
 * Route data: { pageId, lang }.
 */
@Component({
  selector: 'app-section-hub',
  standalone: true,
  imports: [RouterModule, CtaComponent, MediaPlaceholderComponent],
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
    }, lang);
    const crumbs = ancestry(pageId).map((p) => ({ name: p.id === 'home' ? this.t('nav.home') : p.navLabel[lang], path: p.path }));
    this.seo.setJsonLd([this.seo.breadcrumbSchema(lang, crumbs)]);
    this.seo.setLcpPreload(this.hub.hero.image, IMG.sizes.heroColumn);
  }

  private resolve(entry: HubEntry): HubBlock {
    const page = pageById(entry.pageId);
    const content = PAGE_CONTENT[entry.pageId]?.[this.lang];
    const blocks = content ? flatten(content.blocks) : [];
    const firstP = blocks.find((b): b is Extract<Block, { type: 'p' }> => b.type === 'p');
    const list = blocks.find((b) => b.type === 'list' || b.type === 'cards') as Extract<Block, { type: 'list' | 'cards' }> | undefined;
    const points = (list?.items ?? [])
      .map((i) => (typeof i === 'string' ? i : i.title || i.text || ''))
      .filter(Boolean)
      .slice(0, 4);
    return {
      entry,
      page,
      title: page.navLabel[this.lang],
      text: entry.text ?? firstP?.text ?? '',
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
    return localizedPath(this.lang, pageById(pageId).path);
  }
}

function flatten(blocks: Block[]): Block[] {
  return blocks.flatMap((b) => (b.type === 'section' ? flatten(b.blocks) : [b]));
}
