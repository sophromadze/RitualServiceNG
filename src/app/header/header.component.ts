import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, Inject, NgZone, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { LanguageService } from '../services/language.service';
import { LanguageSelectorComponent } from '../shared/components/language-selector/language-selector.component';
import { BreadcrumbComponent } from '../shared/components/breadcrumb/breadcrumb.component';
import { Lang, PHONE_DISPLAY, PHONE_TEL, pageHref, parseUrl } from '../shared/site';
import { IMAGE_MANIFEST } from '../shared/image-manifest';
import { DropdownSection, PageNode, SECTION_HUB, TOP_NAV, isNavChild, navItems, pageById, pageByPath } from '../data/site-structure';

interface NavEntry {
  page: PageNode;
  /** dropdown section, if the entry has a menu */
  section?: DropdownSection;
  items: { page: PageNode; child: boolean }[];
}

/** Navigation is built from data/site-structure.ts (TOP_NAV + nav placements). */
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
  isMenuOpen = false;
  /** Home page: the breadcrumb bar is hidden (the hero replaces it). */
  isHome = false;
  /** open desktop dropdown */
  openDropdown: DropdownSection | null = null;
  /** open mobile group */
  openMobile: DropdownSection | null = null;
  /** Page scrolled down a little: designs with a shrinking header use `.is-scrolled`. */
  scrolled = false;

  readonly entries: NavEntry[] = TOP_NAV.map((id) => {
    const page = pageById(id);
    const section = (Object.keys(SECTION_HUB) as DropdownSection[]).find((s) => SECTION_HUB[s] === id);
    const items = section ? navItems(section).map((p) => ({ page: p, child: isNavChild(p, section) })) : [];
    return { page, section, items };
  });

  private routeSubscription = new Subscription();
  private outsideClick?: (e: Event) => void;
  private onScroll?: () => void;

  constructor(
    private router: Router,
    private languageService: LanguageService,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.isHome = parseUrl(this.router.url).path === '';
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

  /** CSS value for a menu thumbnail: the smallest generated WebP, or none. */
  thumb(p: PageNode): string | null {
    if (!p.image) return null;
    const e = IMAGE_MANIFEST[p.image];
    return `url(${e ? `/images/r/${e.name}-${e.widths[0]}.webp` : p.image})`;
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
  onFocusOut(event: FocusEvent, section: DropdownSection): void {
    const next = event.relatedTarget as Node | null;
    const host = event.currentTarget as HTMLElement;
    if ((!next || !host.contains(next)) && this.openDropdown === section) this.openDropdown = null;
  }

  toggleMobile(section: DropdownSection): void {
    this.openMobile = this.openMobile === section ? null : section;
  }

  closeAll(): void {
    this.openDropdown = null;
    this.isMenuOpen = false;
    this.openMobile = null;
  }

  /** Top-level item is active when the current page belongs to its section (or is the page itself). */
  isActive(entry: NavEntry): boolean {
    const current = pageByPath(parseUrl(this.router.url).path);
    if (!current) return false;
    if (current.id === entry.page.id) return true;
    if (!entry.section) return false;
    return current.section === entry.section;
  }
}
