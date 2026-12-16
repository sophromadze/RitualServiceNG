import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { Lang } from '../../data/site-config';
import { PAGE_PRICE_NOTE, PRICE_SECTIONS, PriceSection, formatFromPrice, pricesOfPage } from '../../data/prices';
import { pagePrice } from '../../data/page-prices';
import { navItems, pageById } from '../../data/site-structure';
import { PAGE_CONTENT } from '../../content/registry';
import { TextSegment, fill, textSegments } from '../../content/placeholders';
import { LanguageService } from '../../services/language.service';
import { SeoService } from '../../services/seo.service';
import { PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../shared/site';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { PriceListComponent, PriceRow, PriceRowGroup, priceRowGroups } from '../../shared/components/price-list/price-list.component';
import { PriceNoteComponent } from '../../shared/components/price-list/price-note.component';
import { pricesPageJsonLd } from '../content-page/page-json-ld';

/**
 * /prices - all prices of data/prices.ts by section; each heading links to
 * the service page. Texts: content/pages/prices.ts. Route data: { lang }.
 */
@Component({
  selector: 'app-prices',
  standalone: true,
  imports: [RouterModule, CtaComponent, PriceListComponent, PriceNoteComponent],
  templateUrl: './prices.component.html',
  styleUrl: './prices.component.scss',
})
export class PricesComponent implements OnInit, OnDestroy {
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  lang: Lang = 'ka';
  h1 = '';
  intro: TextSegment[] = [];
  sections: { section: PriceSection; groups: PriceRowGroup[]; remark: string | null }[] = [];

  private sub = new Subscription();

  constructor(private route: ActivatedRoute, private seo: SeoService, private languageService: LanguageService) {}

  ngOnInit(): void {
    this.sub.add(this.route.data.subscribe((data) => this.load(data['lang'] ?? 'ka')));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private load(lang: Lang): void {
    this.lang = lang;
    const { seo, hero, blocks } = PAGE_CONTENT['prices'][lang];
    this.h1 = fill(hero.h1, lang);
    const first = blocks[0];
    this.intro = first?.type === 'p' ? textSegments(first.text) : [];
    this.sections = PRICE_SECTIONS.map((section) => {
      const groups = priceRowGroups(section.pages.flatMap(pricesOfPage), lang, section.pageId);
      if (section.id === 'coffins') groups[0].rows.unshift(...this.coffinRows());
      return { section, groups, remark: PAGE_PRICE_NOTE[section.pageId]?.[lang] ?? null };
    });

    const description = fill(seo.description, lang);
    this.seo.updateSEO({ title: fill(seo.title, lang), description, keywords: seo.keywords }, lang);
    this.seo.setJsonLd(lang, pageById('prices').path, pricesPageJsonLd(lang, this.h1, description));
    this.seo.setLcpPreload(null, '');
  }

  /** "Georgian coffins - from 600 ₾": one row per coffin type with priced models. */
  private coffinRows(): PriceRow[] {
    return navItems('coffins').flatMap((p) => {
      const price = pagePrice(p.id);
      return price ? [{ name: p.navLabel[this.lang], price: formatFromPrice(price.minPrice, this.lang), pageId: p.id }] : [];
    });
  }

  href(pageId: string): string {
    return pageHref(this.lang, pageId);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }
}
