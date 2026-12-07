import { Component, Input, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref } from '../shared/site';
import { SITE } from '../data/site-config';
import { imgVariant } from '../shared/responsive-image';
import { LOCATIONS } from '../data/locations';
import { PageNode, TOP_NAV, pageById } from '../data/site-structure';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  @Input() currentLanguage: string = 'ka';
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly facebookUrl = SITE.social.facebook;
  // readonly mementoUrl = SITE.partners.memento; // Restore with the commented template link.
  readonly locations = LOCATIONS;
  readonly quickLinks: PageNode[] = TOP_NAV.map((id) => pageById(id));
  readonly year = new Date().getFullYear();
  readonly logo = { avif: imgVariant('/images/logo.webp', 0, 'avif'), webp: imgVariant('/images/logo.webp', 0, 'webp') };

  constructor(
    private languageService: LanguageService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  get lang(): Lang {
    return this.currentLanguage as Lang;
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  href(p: PageNode): string {
    return pageHref(this.lang, p);
  }

  homeHref(): string {
    return pageHref(this.lang, 'home');
  }

  locationsHref(): string {
    return pageHref(this.lang, 'locations');
  }

  onHomeClick(): void {
    this.router.navigateByUrl(this.homeHref()).then(() => {
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}
