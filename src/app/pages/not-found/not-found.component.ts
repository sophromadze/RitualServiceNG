import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { SeoService } from '../../services/seo.service';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../shared/site';
import { pageById } from '../../data/site-structure';

// Georgian 404 keeps the site default <title> (unchanged); en/ru get their own.
const PAGE_TITLE: Partial<Record<Lang, string>> = {
  en: 'Page not found - Ritual Service',
  ru: 'Страница не найдена - Ритуал Сервис',
};

const COPY: Record<Lang, { title: string; message: string; home: string; help: string; services: string }> = {
  ka: {
    title: 'გვერდი ვერ მოიძებნა',
    message: 'სამწუხაროდ, ეს გვერდი არ არსებობს ან სხვა მისამართზეა გადატანილი. დაბრუნდით მთავარ გვერდზე ან აირჩიეთ სასურველი მომსახურება.',
    home: 'მთავარ გვერდზე დაბრუნება',
    help: 'გჭირდებათ დახმარება? დაგვირეკეთ ნებისმიერ დროს, 24/7:',
    services: 'ჩვენი მომსახურება',
  },
  en: {
    title: 'Page not found',
    message: 'Sorry, this page does not exist or has moved. Go back to the home page or choose the service you need below.',
    home: 'Back to the home page',
    help: 'Need help? Call us any time, 24/7:',
    services: 'Our services',
  },
  ru: {
    title: 'Страница не найдена',
    message: 'К сожалению, такой страницы нет или она была перемещена. Вернитесь на главную или выберите нужную услугу ниже.',
    home: 'Вернуться на главную',
    help: 'Нужна помощь? Звоните в любое время, 24/7:',
    services: 'Наши услуги',
  },
};

// Main pages (ids from data/site-structure.ts; labels = navigation labels).
const LINKS = ['primary-ritual-service', 'coffins', 'transportation', 'mourning-hall', 'cemetery-services', 'grave-stones', 'cemetery-decoration'];

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent implements OnInit {
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly lang: Lang;
  readonly t: (typeof COPY)['ka'];
  readonly homeLink: string;
  readonly links: { url: string; label: string }[];

  constructor(private languageService: LanguageService, private seoService: SeoService, private pageTitle: Title) {
    this.lang = this.languageService.getCurrentLanguage() as Lang;
    this.t = COPY[this.lang] ?? COPY.ka;
    this.homeLink = pageHref(this.lang, 'home');
    this.links = LINKS.map((id) => pageById(id)).map((p) => ({ url: pageHref(this.lang, p), label: p.navLabel[this.lang] }));
  }

  ngOnInit(): void {
    // robots=noindex and no canonical/hreflang are set by SeoService for
    // unknown routes; the JSON-LD keeps only the FuneralHome (no page blocks,
    // no breadcrumbs) and no preload is left behind.
    this.seoService.setJsonLd(this.lang, null);
    this.seoService.setLcpPreload(null, '');
    const title = PAGE_TITLE[this.lang];
    if (title) this.pageTitle.setTitle(title);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }
}
