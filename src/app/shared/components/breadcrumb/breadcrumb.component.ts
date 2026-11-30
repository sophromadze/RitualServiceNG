import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { LanguageService } from '../../../services/language.service';
import { Lang, localizedPath, parseUrl } from '../../site';
import { SITE } from '../../../data/site-config';
import { ancestry, pageByPath } from '../../../data/site-structure';

/**
 * Breadcrumb trail from data/site-structure.ts (logical parents, e.g.
 * Home › Cemetery services › Grave cladding although the URL is /services/...).
 * Matches the BreadcrumbList JSON-LD of the page.
 */
@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  @Input() currentLanguage: string = 'ka';
  breadcrumbs: Array<{ label: string; url: string }> = [];
  readonly facebookUrl = SITE.social.facebook;
  readonly mementoUrl = SITE.partners.memento;
  private sub = new Subscription();

  constructor(private router: Router, private languageService: LanguageService) {}

  ngOnInit(): void {
    this.sub.add(this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.build()));
    this.build();
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private build(): void {
    const { lang, path } = parseUrl(this.router.url);
    const page = pageByPath(path);
    this.breadcrumbs = page
      ? ancestry(page.id).filter((p) => p.id !== 'home').map((p) => ({ label: p.navLabel[lang], url: localizedPath(lang, p.path) }))
      : [];
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  isHomePage(): boolean {
    return parseUrl(this.router.url).path === '';
  }

  getHomeLink(): string {
    return localizedPath(this.currentLanguage as Lang, '');
  }

  onHomeClick(event: Event): void {
    if (this.isHomePage()) {
      event.preventDefault();
    }
  }
}
