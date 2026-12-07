import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, Inject, NgZone, PLATFORM_ID } from '@angular/core';
import { CommonModule, Location, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { LanguageService } from '../services/language.service';
import { LanguageSelectorComponent } from '../shared/components/language-selector/language-selector.component';
import { BreadcrumbComponent } from '../shared/components/breadcrumb/breadcrumb.component';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref, parseUrl } from '../shared/site';
import { imgBackground, imgVariant } from '../shared/responsive-image';
import { PageNode, pageByPath } from '../data/site-structure';
import { HEADER_NAV, HeaderDropdownSection, HeaderNavEntry } from '../data/header-navigation';

/** Header groups are configured in data/header-navigation.ts. */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, LanguageSelectorComponent, BreadcrumbComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Input() currentLanguage: string = 'ka';
  @Output() languageChange = new EventEmitter<string>();

  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly logo = { avif: imgVariant('/images/logo2.webp', 0, 'avif'), webp: imgVariant('/images/logo2.webp', 0, 'webp') };
  isMenuOpen = false;
  /** Home page: the breadcrumb bar is hidden (the hero replaces it). */
  isHome = false;
  /** open desktop dropdown */
  openDropdown: HeaderDropdownSection | null = null;
  /** open mobile group */
  openMobile: HeaderDropdownSection | null = null;
  /** Page scrolled down a little: designs with a shrinking header use `.is-scrolled`. */
  scrolled = false;

  readonly entries = HEADER_NAV;

  private routeSubscription = new Subscription();
  private outsideClick?: (e: Event) => void;
  private onScroll?: () => void;

  constructor(
    private router: Router,
    private languageService: LanguageService,
    private zone: NgZone,
    private location: Location,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Current URL. Until the first navigation has finished (hydration of a
   * prerendered page waits for the lazy page chunk) router.url is still '/',
   * which would hide the breadcrumb bar for a moment (layout shift): use the
   * browser's path then.
   */
  private get url(): string {
    return this.router.navigated ? this.router.url : this.location.path() || '/';
  }

  ngOnInit(): void {
    this.isHome = parseUrl(this.url).path === '';
    if (isPlatformBrowser(this.platformId)) {
      this.outsideClick = (event: Event) => {
        const target = event.target as HTMLElement;
        if (!target.closest('.dropdown') && !target.closest('.mobile-menu')) {
          this.openDropdown = null;
        }
      };
      document.addEventListener('click', this.outsideClick);

      // passive and outside Angular: change detection runs only when the state flips
      this.onScroll = () => {
        const s = window.scrollY > 24;
        if (s !== this.scrolled) this.zone.run(() => (this.scrolled = s));
      };
      this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll!, { passive: true }));
      this.onScroll();
    }

    this.routeSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.isHome = parseUrl(this.router.url).path === '';
      this.openDropdown = null;
      this.isMenuOpen = false;
      this.openMobile = null;
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription.unsubscribe();
    if (this.outsideClick) document.removeEventListener('click', this.outsideClick);
    if (this.onScroll) window.removeEventListener('scroll', this.onScroll);
  }

  get lang(): Lang {
    return this.currentLanguage as Lang;
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  label(p: PageNode): string {
    return p.navLabel[this.lang];
  }

  href(p: PageNode): string {
    return pageHref(this.lang, p);
  }

  /** CSS value for a menu thumbnail: image-set() of the smallest AVIF/WebP variant, or none. */
  thumb(p: PageNode): string | null {
    return p.image ? imgBackground(p.image, 0) : null;
  }

  homeHref(): string {
    return pageHref(this.lang, 'home');
  }

  onLanguageChange(language: string): void {
    this.languageChange.emit(language);
  }

  toggleMobileMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    if (!this.isMenuOpen) this.openMobile = null;
  }

  /** Close the desktop submenu when keyboard focus leaves it. */
  onFocusOut(event: FocusEvent, section: HeaderDropdownSection): void {
    const next = event.relatedTarget as Node | null;
    const host = event.currentTarget as HTMLElement;
    if ((!next || !host.contains(next)) && this.openDropdown === section) this.openDropdown = null;
  }

  toggleMobile(section: HeaderDropdownSection): void {
    this.openMobile = this.openMobile === section ? null : section;
  }

  closeAll(): void {
    this.openDropdown = null;
    this.isMenuOpen = false;
    this.openMobile = null;
  }

  /** Only the group containing the current page is marked active. */
  isActive(entry: HeaderNavEntry): boolean {
    const current = pageByPath(parseUrl(this.url).path);
    if (!current) return false;
    if (current.id === entry.page.id) return true;
    if (!entry.section) return false;
    return entry.items.some(item => item.page.id === current.id);
  }
}
