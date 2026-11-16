import { Injectable, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { LanguageService } from './language.service';

type Gtag = (...args: unknown[]) => void;

/**
 * GA4 (G-125SWN391Z). The gtag snippet in index.html is configured with
 * `send_page_view: false`; this service sends exactly one page_view per route
 * view (including the first load) and tracks phone clicks.
 *
 * IMPORTANT (GA4 admin): Enhanced measurement -> "Page changes based on
 * browser history events" must be OFF, otherwise SPA navigations are counted
 * twice. See DEPLOY_NOTES.md.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly isBrowser: boolean;
  private phoneTrackingStarted = false;

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    @Inject(DOCUMENT) private document: Document,
    private languageService: LanguageService,
    private zone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  private get gtag(): Gtag | undefined {
    return this.isBrowser ? (window as unknown as { gtag?: Gtag }).gtag : undefined;
  }

  /** Call once per completed navigation. */
  pageView(): void {
    if (!this.isBrowser) return;
    // Defer so the page component has set <title> for the new route.
    setTimeout(() => {
      this.gtag?.('event', 'page_view', {
        page_location: window.location.href,
        page_title: this.document.title,
        page_language: this.languageService.getCurrentLanguage(),
      });
    }, 0);
  }

  /**
   * One delegated listener for the whole document, so every current and future
   * tel: link (and the floating call button, which is a tel: link too) is
   * tracked automatically as `phone_call_click`.
   */
  startPhoneTracking(): void {
    if (!this.isBrowser || this.phoneTrackingStarted) return;
    this.phoneTrackingStarted = true;
    this.zone.runOutsideAngular(() => {
      this.document.addEventListener('click', (event) => {
        const target = event.target as Element | null;
        const link = target?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null;
        if (!link) return;
        this.gtag?.('event', 'phone_call_click', {
          link_location: this.linkLocation(link),
          page_language: this.languageService.getCurrentLanguage(),
          link_url: link.getAttribute('href'),
        });
      }, { capture: true });
    });
  }

  private linkLocation(link: Element): string {
    const explicit = link.closest('[data-link-location]')?.getAttribute('data-link-location');
    if (explicit) return explicit;
    if (link.closest('.floating-action-buttons')) return 'floating';
    if (link.closest('app-header, header')) return 'header';
    if (link.closest('app-footer, footer')) return 'footer';
    if (link.closest('app-locations')) return 'locations';
    return 'body';
  }
}
