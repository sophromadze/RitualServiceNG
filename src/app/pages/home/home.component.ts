import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { isPlatformBrowser } from '@angular/common';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { IMG } from '../../shared/responsive-image';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../shared/site';
import { PageNode, pageById } from '../../data/site-structure';
import { HOME_SERVICE_GROUPS } from './home-service-groups';
import { HOME_SERVICE_DETAILS } from './home-service-details';
import { MediaGalleryComponent } from '../../shared/components/media-gallery/media-gallery.component';
import { PRIMARY_RITUAL_SERVICE } from '../../content/pages/primary-ritual-service';
import { fill } from '../../content/placeholders';
import { PrimaryServiceHeroComponent } from '../../shared/components/primary-service-hero/primary-service-hero.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, CtaComponent, MediaGalleryComponent, PrimaryServiceHeroComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  
  currentLanguage: string = 'ka';
  readonly img = IMG;
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly heroImage = '/images/mainImage2.webp';
  /** CSS background of the description block (image-set, see .rs-description-img). */
  readonly descriptionImage = '/images/services2.webp';
  readonly serviceGroups = HOME_SERVICE_GROUPS;

  /** Transparent `*-cutout.png` product shots: shown whole (contain), never cropped. */
  isCutout(src: string): boolean {
    return /-cutout\.png$/i.test(src);
  }
  readonly serviceDetails = HOME_SERVICE_DETAILS;
  readonly primaryContent = PRIMARY_RITUAL_SERVICE;
  readonly viewFull = { ka: 'ნახე სრულად', en: 'View details', ru: 'Подробнее' };
  readonly coffins = pageById('coffins');
  readonly coffinPhotos = [
    { ...pageById('coffins-georgian'), image: '/images/geo-coffin2.jpeg' },
    { ...pageById('coffins-ukrainian'), image: '/images/ukr-coffins2.jpeg' },
  ];
  readonly coffinTitle = {
    ka: 'ქართული და უკრაინული ("კუბო") სასახლეები',
    en: 'Georgian and Ukrainian Coffins',
    ru: 'Грузинские и украинские гробы',
  };
  /** Starting price from data/coffins.ts (empty = no priced model, line hidden). */
  readonly coffinPrice: Record<Lang, string> = {
    ka: fill('[[სასახლეები {FROM_PRICE} ლარიდან]]', 'ka'),
    en: fill('[[Coffins from {FROM_PRICE} GEL]]', 'en'),
    ru: fill('[[Гробы от {FROM_PRICE} лари]]', 'ru'),
  };
  readonly coffinDescription = {
    ka: 'შეარჩიეთ ქართული ან უკრაინული კუბო სასურველი მასალითა და დიზაინით. კატალოგში ნახავთ სასახლეების ფოტოებსა და ქართული მოდელების ფასებს; კონსულტანტი კუბოს შერჩევასა და მიტანის ორგანიზებაში დაგეხმარებათ.',
    en: 'Explore Georgian and Ukrainian coffins in a range of materials and designs. View the photos and choose a suitable option.',
    ru: 'Грузинские и украинские гробы из разных материалов и с различным оформлением. Посмотрите фотографии и выберите подходящий вариант.',
  };
  private subscriptions: Subscription = new Subscription();
  private translateCache = new Map<string, string>();

  // Why choose us section with SEO keywords
  whyChooseUsFeatures = [
    {
      icon: 'fa-solid fa-user-tie fa-4x',
      titleKey: 'why_choose.experience',
      descKey: 'why_choose.subtitle'
    },
    {
      icon: 'fa-regular fa-star fa-4x', 
      titleKey: 'why_choose.quality',
      descKey: 'why_choose.individual_approach'
    },
    {
      icon: 'fa-regular fa-clock fa-4x',
      titleKey: 'contact.24_7_service',
      descKey: 'why_choose.agent_visit'
    }
  ];

  // Other sections built from data/site-structure.ts and data/locations.ts.
  readonly servicesHub = pageById('services');
  readonly pricesPage = pageById('prices');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seoService: SeoService,
    private languageService: LanguageService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Subscribe to language changes
    this.subscriptions.add(
      this.languageService.currentLanguage$.subscribe(language => {
        this.currentLanguage = language;
        this.translateCache.clear();
        this.updateSEO();
      })
    );

    // Subscribe to route data for SEO
    this.subscriptions.add(
      this.route.data.subscribe(data => {
        if (data) {
          this.updateSEO(data);
        }
      })
    );

    // Set language from route
    const urlSegments = this.router.url.split('/');
    if (urlSegments.length > 1 && ['ka', 'en', 'ru'].includes(urlSegments[1])) {
      this.languageService.setLanguage(urlSegments[1]);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private updateSEO(routeData?: any): void {
    // Title/description precedence intentionally reproduces what the site has
    // always rendered (verified against scripts/seo-baseline.json): Georgian
    // pages use the route data, /en/ and /ru/ use the component's own values.
    // Do not "fix" this without a deliberate decision to change titles.
    if (routeData && this.currentLanguage !== 'ka') {
      routeData = undefined;
    }
    const seoData = routeData || {
      title: this.getSEOTitle(),
      description: this.getSEODescription(),
      keywords: this.getSEOKeywords()
    };

    this.seoService.updateSEO(seoData, this.currentLanguage);
    this.seoService.setJsonLd(this.currentLanguage as Lang, '', [], { catalog: true });
    this.seoService.setLcpPreload(this.heroImage, IMG.sizes.fullWidth);
  }

  private getSEOTitle(): string {
    const titles = {
      ka: 'დამკრძალავი ბიურო - Ritual Service',
      en: 'Funeral Bureau - Ritual Service',
      ru: 'Похоронное бюро - Ritual Service'
    };
    return titles[this.currentLanguage as keyof typeof titles] || titles.ka;
  }

  private getSEODescription(): string {
    const descriptions = {
      ka: 'რიტუალ სერვისი - პროფესიონალური დამკრძალავი ბიურო თბილისში. ბალზამირება, კატაფალკა, ქვაზე ხატვა, გადასვენება, მიცვალებულის ჩაცმა. სარიტუალო მომსახურება 24/7. damkrdzalavi biuro.',
      en: 'Ritual Service - Professional funeral home in Tbilisi. Embalming, hearse services, stone engraving, transportation, dressing and preparation. 24/7 funeral services.',
      ru: 'Ритуал Сервис - профессиональный похоронный дом в Тбилиси. Бальзамирование, катафалк, роспись на камне, перевозка, одевание усопшего. Ритуальные услуги 24/7.'
    };
    return descriptions[this.currentLanguage as keyof typeof descriptions] || descriptions.ka;
  }

  private getSEOKeywords(): string {
    const keywords = {
      ka: 'დამკრძალავი ბიურო, სარიტუალო სახლი, ბალზამირება, კატაფალკა, ქვაზე ხატვა, გადასვენება, damkrdzalavi biuro, მიცვალებულის ჩაცმა, საფლავის მოპირკეთება, ფერადი სურათის დამზადება, ლითონის ასოებით წარწერა, balzamireba, katafalka, qvaze xatva, gadasveneba, mopirketeba, micvalebuli, sudara, samgloviaro, dasaflaveba, dakrdzalva, sapanashvide, saritualo saxli',
      en: 'funeral home, funeral services, embalming, hearse, stone engraving, transportation, burial services, memorial services, grave decoration, colored photo creation, metal letter inscriptions, dressing and preparation, mourning hall, banquet hall',
      ru: 'похоронный дом, ритуальные услуги, похоронные услуги, бальзамирование, катафалк, роспись на камне, перевозка покойного, благоустройство могил, изготовление цветного фото, надписи металлическими буквами, одевание усопшего, траурный зал, банкетный зал, траурные церемонии, погребение, похороны, похоронное бюро, кладбище, саван, покойный, перевозка по региону, международная перевозка'
    };
    return keywords[this.currentLanguage as keyof typeof keywords] || keywords.ka;
  }

  // Methods for template
  translate(key: string): string {
    if (this.translateCache.has(key)) {
      return this.translateCache.get(key)!;
    }
    const translation = this.languageService.translate(key);
    this.translateCache.set(key, translation);
    return translation;
  }

  get lang(): Lang {
    return this.currentLanguage as Lang;
  }

  label(p: PageNode): string {
    return p.navLabel[this.lang];
  }

  href(p: PageNode): string {
    return pageHref(this.lang, p);
  }
}
