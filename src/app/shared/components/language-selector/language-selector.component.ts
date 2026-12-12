import { Component, Input, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, Location, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Lang, localizedPath, parseUrl } from '../../site';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss']
})
export class LanguageSelectorComponent implements OnInit, OnDestroy {
  @Input() currentLanguage: string = 'ka';

  isOpen = false;
  isMobile = false;

  languages = [
    { code: 'ka', name: 'ქარ', flag: '/images/ge.svg' },
    { code: 'en', name: 'ENG', flag: '/images/gb.svg' },
    { code: 'ru', name: 'РУС', flag: '/images/ru.svg' }
  ];

  /** Language-neutral path of the current page ('' = home, also for unknown URLs). */
  private path = '';
  /** #hash of the current URL, kept when switching language. */
  fragment: string | undefined;
  private sub = new Subscription();

  constructor(
    private router: Router,
    private location: Location,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.readUrl();
    this.sub.add(this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.readUrl()));
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile = window.innerWidth <= 850;
      
      // Listen for window resize to update mobile detection
      window.addEventListener('resize', () => {
        this.isMobile = window.innerWidth <= 850;
      });

      // Add click outside listener
      document.addEventListener('click', this.handleClickOutside.bind(this));
    }
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener('click', this.handleClickOutside.bind(this));
    }
  }

  private handleClickOutside(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.language-dropdown')) {
      this.isOpen = false;
    }
  }

  toggleDropdown(event: Event): void {
    event.stopPropagation();
    this.isOpen = !this.isOpen;
  }

  onMouseEnter(): void {
    if (!this.isMobile) {
      this.isOpen = true;
    }
  }

  onMouseLeave(): void {
    if (!this.isMobile) {
      this.isOpen = false;
    }
  }

  /** Same page in `code` (home if the current URL is not a page). */
  hrefFor(code: string): string {
    return localizedPath(code as Lang, this.path);
  }

  close(): void {
    this.isOpen = false;
  }

  /** router.url is '/' until the first navigation ends: use the browser URL until then. */
  private readUrl(): void {
    const url = this.router.navigated ? this.router.url : this.location.path(true) || '/';
    const { path, known } = parseUrl(url);
    this.path = known ? path : '';
    const hash = url.indexOf('#');
    let fragment: string | undefined;
    if (hash >= 0 && hash < url.length - 1) {
      try { fragment = decodeURIComponent(url.slice(hash + 1)); } catch { fragment = url.slice(hash + 1); }
    }
    this.fragment = fragment;
  }

  getFlagSrc(): string {
    return this.languages.find(lang => lang.code === this.currentLanguage)?.flag || '/images/ge.svg';
  }

  getLanguageName(): string {
    return this.languages.find(lang => lang.code === this.currentLanguage)?.name || 'ქარ';
  }
}