import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, isDevMode } from '@angular/core';
import { CommonModule, ViewportScroller, isPlatformBrowser } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { SeoService } from './services/seo.service';
import { LanguageService } from './services/language.service';
import { AnalyticsService } from './services/analytics.service';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { FloatingActionButtonsComponent } from './shared/components/floating-action-buttons/floating-action-buttons.component';
import { ScrollToTopComponent } from './shared/components/scroll-to-top/scroll-to-top.component';
import { DesignSwitcherComponent } from './shared/components/design-switcher/design-switcher.component';
import { Lang, localizedPath, parseUrl } from './shared/site';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent, FloatingActionButtonsComponent, ScrollToTopComponent, DesignSwitcherComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  currentLanguage: string;
  /** Design proposal switcher - dev builds only (`?design=1..5`). */
  readonly devMode = isDevMode();
  private subscriptions = new Subscription();
  private readonly isBrowser: boolean;

  constructor(
    private router: Router,
    // Injected eagerly so it subscribes to router events before the first
    // navigation (sets lang/canonical/hreflang during prerender too).
    private seoService: SeoService,
    private languageService: LanguageService,
    private analytics: AnalyticsService,
    viewportScroller: ViewportScroller,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      // Anchor links (e.g. #hall-gldani) land below the fixed header.
      viewportScroller.setOffset(() => {
        const header = document.querySelector('.site-header') as HTMLElement | null;
        return [0, (header?.offsetHeight ?? 0) + 12];
      });
    }
    // Language is derived from the URL inside LanguageService, synchronously,
    // so the very first render (server and client) is already correct.
    this.currentLanguage = this.languageService.getCurrentLanguage();
  }

  ngOnInit(): void {
    this.subscriptions.add(
      this.router.events.pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd)
      ).subscribe((event) => {
        this.languageService.setLanguage(parseUrl(event.urlAfterRedirects).lang);
        // Fragment URLs are scrolled to their anchor by the router (anchorScrolling).
        if (this.isBrowser && !event.urlAfterRedirects.includes('#')) {
          window.scrollTo(0, 0);
        }
        this.analytics.pageView();
      })
    );

    this.subscriptions.add(
      this.languageService.currentLanguage$.subscribe((language) => {
        this.currentLanguage = language;
      })
    );

    this.analytics.startPhoneTracking();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  /** Switch to the same page in another language (home if the page is unknown). */
  onLanguageChange(language: string): void {
    const { path, known } = parseUrl(this.router.url);
    this.router.navigateByUrl(localizedPath(language as Lang, known ? path : ''));
  }
}
