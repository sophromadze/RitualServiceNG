import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { SeoService } from '../../services/seo.service';
import { Lang, PHONE_DISPLAY, PHONE_TEL, localizedPath } from '../../shared/site';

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

// Main services (labels come from the existing translations).
const LINKS = [
  { path: '/services/grave-stones', key: 'services.grave_stones_painting' },
  { path: '/services/embalming-dressing', key: 'services.embalming_dressing' },
  { path: '/services/hearse', key: 'services.hearse_service' },
  { path: '/services/transportation', key: 'services.transportation' },
  { path: '/services/mourning-hall', key: 'services.mourning_hall' },
  { path: '/services/cemetery-decoration', key: 'services.cemetery_decoration' },
  { path: '/products/coffins', key: 'services.coffins' },
];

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
  readonly links: { url: string; key: string }[];

  constructor(private languageService: LanguageService, private seoService: SeoService, private pageTitle: Title) {
    this.lang = this.languageService.getCurrentLanguage() as Lang;
    this.t = COPY[this.lang] ?? COPY.ka;
    this.homeLink = localizedPath(this.lang, '');
    this.links = LINKS.map((l) => ({ url: localizedPath(this.lang, l.path), key: l.key }));
  }

  ngOnInit(): void {
    // robots=noindex and no canonical/hreflang are set by SeoService for
    // unknown routes; just make sure no page schema/preload is left behind.
    this.seoService.setJsonLd([]);
    this.seoService.setLcpPreload(null, '');
    const title = PAGE_TITLE[this.lang];
    if (title) this.pageTitle.setTitle(title);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }
}
