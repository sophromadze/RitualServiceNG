import { Component, Input, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { isPlatformBrowser } from '@angular/common';
import { FACEBOOK_URL, PHONE_DISPLAY, PHONE_TEL } from '../shared/site';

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
  readonly facebookUrl = FACEBOOK_URL;

  constructor(
    private languageService: LanguageService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  navigateToLocation(location: string): void {
    // For Georgian (default), don't add language prefix
    if (this.currentLanguage === 'ka') {
      this.router.navigate(['locations'], { 
        fragment: location 
      });
    } else {
      // For other languages, add language prefix
      this.router.navigate([this.currentLanguage, 'locations'], { 
        fragment: location 
      });
    }
  }

  getServicesLink(): string[] {
    // For Georgian (default), don't add language prefix
    if (this.currentLanguage === 'ka') {
      return ['services'];
    }
    // For other languages, add language prefix
    return [this.currentLanguage, 'services'];
  }

  getProductsLink(): string[] {
    // For Georgian (default), don't add language prefix
    if (this.currentLanguage === 'ka') {
      return ['products'];
    }
    // For other languages, add language prefix
    return [this.currentLanguage, 'products'];
  }

  getAboutLink(): string[] {
    // For Georgian (default), don't add language prefix
    if (this.currentLanguage === 'ka') {
      return ['about'];
    }
    // For other languages, add language prefix
    return [this.currentLanguage, 'about'];
  }

  getLocationsLink(): string[] {
    // For Georgian (default), don't add language prefix
    if (this.currentLanguage === 'ka') {
      return ['locations'];
    }
    // For other languages, add language prefix
    return [this.currentLanguage, 'locations'];
  }



  getHomeLink(): string[] {
    // For Georgian (default), don't add language prefix
    if (this.currentLanguage === 'ka') {
      return ['/'];
    }
    // For other languages, add language prefix
    return [this.currentLanguage];
  }

  onHomeClick(): void {
    // Navigate to home and scroll to top
    this.router.navigate(this.getHomeLink()).then(() => {
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}