import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { LanguageService } from '../../services/language.service';
import { SeoService } from '../../services/seo.service';
import { IMG } from '../../shared/responsive-image';
import { Lang } from '../../shared/site';

// Georgian keeps the site default title (unchanged); en/ru get their own.
const ABOUT_TITLE: Partial<Record<Lang, string>> = {
  en: 'About Us - Ritual Service, Funeral Home in Tbilisi',
  ru: 'О нас - Ритуал Сервис, похоронное бюро в Тбилиси',
};

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule, CtaComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  currentLanguage: string = 'ka';
  readonly img = IMG;

  constructor(private languageService: LanguageService, private seoService: SeoService, private title: Title) {
    this.currentLanguage = this.languageService.getCurrentLanguage();
  }

  ngOnInit(): void {
    // Description intentionally untouched (site default, as before).
    const lang = this.currentLanguage as Lang;
    const title = ABOUT_TITLE[lang];
    if (title) this.title.setTitle(title);
    this.seoService.setJsonLd([
      this.seoService.breadcrumbSchema(lang, [
        { name: this.translate('nav.home'), path: '' },
        { name: this.translate('nav.about'), path: '/about' },
      ]),
    ]);
    this.seoService.setLcpPreload(null, '');
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }
}
