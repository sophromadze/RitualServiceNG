import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, Inject, NgZone, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { isPlatformBrowser } from '@angular/common';
import { Lang, PHONE_DISPLAY, PHONE_TEL } from '../../shared/site';
import { LOCATIONS, MAP_CENTER, Location, directionsUrl, locationById } from '../../data/locations';
import { SITE } from '../../data/site-config';
import { STATIC_MAP, STATIC_MAP_SIZE } from '../../data/static-map.generated';
import { formatItemPrice, hallPrices, priceRange } from '../../data/prices';
import { MOBILE_MEDIA } from '../../shared/responsive-image';

declare global {
  interface Window {
    google: any;
  }
}

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss'
})
export class LocationsComponent implements OnInit, OnDestroy, AfterViewInit {
  currentLanguage: string = 'ka';
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly locations = LOCATIONS;
  private subscriptions: Subscription = new Subscription();
  
  // Google Maps properties
  private map: any;
  private markers: any[] = [];
  /** One shared info window; its content is rebuilt for the branch it opens on. */
  private infoWindow: any = null;
  private bounds: any;
  private markerById = new Map<string, any>();
  public isMapInitialized = false;
  /** Highlighted branch in the list (template binding). */
  activeId: string | null = null;
  /** Branch whose info window is open (re-rendered on language change). */
  private openId: string | null = null;
  /** Content element of the open info window (measured to keep it inside the map). */
  private iwBody: HTMLElement | null = null;
  /** Removes the resize/orientation listeners while no info window is open. */
  private stopViewportWatch: (() => void) | null = null;

  // Map facade: a Google Maps Static API image of the three branches (signed
  // at build time, scripts/generate-static-map.mjs; always loaded from Google,
  // never stored) is shown until the interactive map is requested, so Google
  // Maps JS (~1 MB) never competes with the page load.
  readonly mobileMedia = MOBILE_MEDIA;
  readonly staticMapSize = STATIC_MAP_SIZE;
  readonly mapCta: Record<Lang, string> = { ka: 'ინტერაქტიული რუკის ჩატვირთვა', en: 'Load the interactive map', ru: 'Загрузить интерактивную карту' };
  /** Label of the link to the branch's Google Business Profile (list + info window); i18n key `halls.google_profile`. */
  get profileLabel(): string {
    return this.languageService.translateIn(this.lang, 'halls.google_profile');
  }
  readonly mapLoading: Record<Lang, string> = { ka: 'რუკა იტვირთება…', en: 'Loading the map…', ru: 'Карта загружается…' };
  mapRequested = false;
  /** Branch to focus once the map is ready (clicked before it was loaded). */
  private pendingLocation: string | null = null;
  /** Latest branch choice; an older one still waiting for its scroll is dropped. */
  private selectToken = 0;
  private disarmTriggers: (() => void) | null = null;

  @ViewChild('map', { static: false }) mapElement!: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seoService: SeoService,
    private languageService: LanguageService,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /** Mourning-hall price (range) of a branch: "200-300 ₾ / დღე". */
  hallPrice(l: Location): string | null {
    const range = priceRange(hallPrices(l.id));
    return range && formatItemPrice(range, 'day', this.currentLanguage as Lang);
  }

  ngOnInit(): void {
    this.subscriptions.add(
      this.languageService.currentLanguage$.subscribe(language => {
        this.currentLanguage = language;
        this.updateSEO();
        this.refreshInfoWindow();
      })
    );

    this.subscriptions.add(
      this.route.data.subscribe(data => {
        if (data) {
          this.updateSEO(data);
        }
      })
    );

    // Fragment navigation from the footer etc. (#gldani): same as a list click.
    this.subscriptions.add(
      this.route.fragment.subscribe(fragment => {
        if (fragment && locationById(fragment) && isPlatformBrowser(this.platformId)) {
          this.selectLocation(fragment);
        }
      })
    );

    const urlSegments = this.router.url.split('/');
    if (urlSegments.length > 1 && ['ka', 'en', 'ru'].includes(urlSegments[1])) {
      this.languageService.setLanguage(urlSegments[1]);
    }
  }

  ngAfterViewInit(): void {
    // Only initialize map if we're in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.armMapTriggers();
    }
  }

  /**
   * Load the interactive map when it scrolls into view, but only after the
   * visitor's first interaction (scroll, touch, mouse, key): on desktop the
   * map is visible at once, so the first mouse move loads it; on phones it
   * loads when scrolled to. Page load itself never pulls in Google Maps.
   */
  private armMapTriggers(): void {
    const el: HTMLElement | null = this.mapElement?.nativeElement ?? null;
    if (!el) return;
    const events = ['scroll', 'wheel', 'pointerdown', 'pointermove', 'touchstart', 'keydown'];
    let observer: IntersectionObserver | null = null;
    const arm = () => {
      events.forEach((e) => window.removeEventListener(e, arm));
      if (!('IntersectionObserver' in window)) {
        this.activateMap();
        return;
      }
      observer = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) this.activateMap();
      }, { rootMargin: '200px' });
      observer.observe(el);
    };
    events.forEach((e) => window.addEventListener(e, arm, { passive: true }));
    this.disarmTriggers = () => {
      events.forEach((e) => window.removeEventListener(e, arm));
      observer?.disconnect();
    };
  }

  /**
   * A branch was chosen (list click or #branch link). On a ready map: zoom to
   * it and open its info window. Before that: highlight it, queue it (a later
   * choice replaces the queued one) and load the map; initMap opens it.
   */
  selectLocation(id: string): void {
    if (!isPlatformBrowser(this.platformId) || !locationById(id)) return;
    this.activeId = id;
    if (this.isMapInitialized && this.markerById.has(id)) {
      // Phones (stacked layout): bring the map into view first, then open.
      const token = ++this.selectToken;
      this.scrollToMap().then(() => {
        if (token === this.selectToken) this.zone.run(() => this.openLocation(id, true));
      });
      return;
    }
    this.pendingLocation = id;
    this.activateMap();
    void this.scrollToMap();
  }

  /** Load Google Maps (once). */
  activateMap(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.mapRequested) return;
    this.mapRequested = true;
    this.disarmTriggers?.();
    this.disarmTriggers = null;
    this.loadGoogleMapsScript();
  }

  ngOnDestroy(): void {
    this.disarmTriggers?.();
    this.stopViewportWatch?.();
    this.subscriptions.unsubscribe();
    // Clean up map resources
    this.infoWindow?.close();
    if (this.map) {
      this.markers.forEach(marker => {
        if (marker && marker.map) {
          marker.map = null;
        }
      });
    }
  }

  private loadGoogleMapsScript(): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      this.initMap();
      return;
    }

    // Load Google Maps script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${SITE.maps.apiKey}&libraries=places&v=beta`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.initMap();
    };
    script.onerror = () => {
      console.error('Failed to load Google Maps script');
      this.showMapError();
    };
    document.head.appendChild(script);
  }

  private async initMap(): Promise<void> {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      if (this.isMapInitialized) return;

      // Wait for the map element to be available
      await this.waitForElement('#map');
      
      const { Map } = await window.google.maps.importLibrary("maps");
      
      this.map = new Map(document.getElementById("map"), {
        center: MAP_CENTER, // Tbilisi center
        zoom: 12,
        mapId: "RITUAL_SERVICE_MAP",
        mapTypeControl: false,
        fullscreenControl: false,
        streetViewControl: false,
      });
      
      this.bounds = new window.google.maps.LatLngBounds();
      
      await this.addLocationMarkers();
      this.addMyLocationButton();
      
      this.zone.run(() => {
        this.isMapInitialized = true;
        const pending = this.pendingLocation;
        this.pendingLocation = null;
        if (pending && this.markerById.has(pending)) this.openLocation(pending, true);
      });
    } catch (error) {
      console.error("Error initializing map:", error);
      this.showMapError();
    }
  }

  private async addLocationMarkers(): Promise<void> {
    try {
      const { AdvancedMarkerElement, PinElement } = await window.google.maps.importLibrary("marker");

      this.markers.forEach(marker => marker.map = null);
      this.markers = [];
      this.markerById.clear();

      // One colour for every branch, shared with the branch list: the CSS
      // tokens --rs-branch / --rs-branch-glyph (src/styles/_tokens.scss).
      const rootStyle = getComputedStyle(document.body);
      const pinColor = rootStyle.getPropertyValue('--rs-branch').trim();
      const glyphColor = rootStyle.getPropertyValue('--rs-branch-glyph').trim();

      // Width follows the map (narrow phones); panning is done by fitInfoWindow()
      // so the window and the pin both stay inside the map with a margin.
      this.infoWindow = new window.google.maps.InfoWindow({ maxWidth: this.iwMaxWidth(), disableAutoPan: true });
      this.infoWindow.addListener('closeclick', () => this.zone.run(() => {
        this.openId = null;
        this.stopViewportWatch?.();
      }));
      this.infoWindow.addListener('domready', () => this.scheduleFit());

      for (const loc of this.locations) {
        const position = { lat: loc.lat, lng: loc.lng };
        const pin = new PinElement({
          background: pinColor,
          borderColor: glyphColor,
          glyphColor: glyphColor,
          scale: 1.3,
        });
        const marker = new AdvancedMarkerElement({
          map: this.map,
          position,
          title: loc.name[this.lang],
          content: pin.element,
        });
        marker.addListener("gmp-click", () => this.zone.run(() => {
          this.activeId = loc.id;
          this.openLocation(loc.id, false);
        }));

        this.markers.push(marker);
        this.markerById.set(loc.id, marker);
        this.bounds.extend(position);
      }

      if (this.markers.length > 0) {
        this.map.fitBounds(this.bounds);
        if (this.markers.length === 1) this.map.setZoom(15);
      }
    } catch (error) {
      console.error("Error adding markers:", error);
    }
  }

  /** Open a branch's info window on the (ready) map; `zoom`: also zoom in (list / link). */
  private openLocation(id: string, zoom: boolean): void {
    const loc = locationById(id);
    const marker = this.markerById.get(id);
    if (!loc || !marker || !this.infoWindow) return;
    this.activeId = id;
    this.openId = id;
    this.infoWindow.close();
    this.renderInfoWindow(loc);
    if (zoom) this.map.setZoom(16);
    // Centre on the pin first (no animation), then fitInfoWindow() (domready)
    // shifts the map just enough for the whole window to be visible.
    this.map.setCenter(marker.position);
    this.infoWindow.open({ map: this.map, anchor: marker, shouldFocus: false });
    this.watchViewport();
  }

  /**
   * Fit after the window is laid out, again when the map has settled (a
   * camera move still running - first open, zoom - swallows an earlier
   * panBy) and once more as a fallback. A fitted window needs no pan, so the
   * repeats are no-ops.
   */
  private scheduleFit(): void {
    requestAnimationFrame(() => this.fitInfoWindow());
    window.google.maps.event.addListenerOnce(this.map, 'idle', () => this.fitInfoWindow());
    setTimeout(() => this.fitInfoWindow(), 450);
  }

  /** Info window width: map width minus a margin, at most 300px. */
  private iwMaxWidth(): number {
    const mapWidth = (this.mapElement?.nativeElement as HTMLElement | undefined)?.clientWidth || window.innerWidth;
    return Math.max(180, Math.min(300, mapWidth - 48));
  }

  /**
   * Pan the map so the open info window (and the pin under it) lies inside
   * the map with a margin - Google's own autoPan leaves almost none, and on
   * narrow phones the window was cut off.
   */
  private fitInfoWindow(): void {
    const mapEl = this.mapElement?.nativeElement as HTMLElement | undefined;
    const card = this.iwBody?.closest('.gm-style-iw-c') as HTMLElement | null;
    const marker = this.openId ? this.markerById.get(this.openId) : null;
    if (!mapEl || !card || !this.map) return;
    const pad = 12;
    const m = mapEl.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    const pinBottom = (marker?.content as HTMLElement | undefined)?.getBoundingClientRect().bottom ?? r.bottom;
    let dx = 0;
    let dy = 0;
    if (r.top < m.top + pad) dy = r.top - (m.top + pad);
    else if (pinBottom > m.bottom - pad) dy = Math.min(pinBottom - (m.bottom - pad), r.top - (m.top + pad));
    if (r.left < m.left + pad) dx = r.left - (m.left + pad);
    else if (r.right > m.right - pad) dx = r.right - (m.right - pad);
    if (Math.abs(dx) >= 1 || Math.abs(dy) >= 1) this.map.panBy(Math.round(dx), Math.round(dy));
  }

  /** While an info window is open: follow resizes / orientation changes. */
  private watchViewport(): void {
    if (this.stopViewportWatch) return;
    let frame = 0;
    const onChange = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!this.openId || !this.infoWindow) return;
        const loc = locationById(this.openId);
        if (loc) this.renderInfoWindow(loc); // new maxWidth + layout; domready refits
      });
    };
    window.addEventListener('resize', onChange, { passive: true });
    window.addEventListener('orientationchange', onChange, { passive: true });
    this.stopViewportWatch = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onChange);
      window.removeEventListener('orientationchange', onChange);
      this.stopViewportWatch = null;
    };
  }

  private refreshInfoWindow(): void {
    const loc = this.openId ? locationById(this.openId) : undefined;
    if (loc && this.infoWindow) this.renderInfoWindow(loc);
  }

  private renderInfoWindow(loc: Location): void {
    const header = document.createElement('div');
    header.className = 'rs-iw__head';
    const name = document.createElement('strong');
    name.className = 'rs-iw__name';
    name.textContent = loc.name[this.lang];
    const sub = document.createElement('span');
    sub.className = 'rs-iw__sub';
    sub.textContent = this.translate('halls.card_subtitle');
    header.append(name, sub);

    const maxWidth = this.iwMaxWidth();
    const body = document.createElement('div');
    // Narrow window: buttons one per row, full width (labels never cut).
    body.className = maxWidth < 280 ? 'rs-iw rs-iw--stack' : 'rs-iw';
    const address = document.createElement('p');
    address.className = 'rs-iw__address';
    address.textContent = loc.address[this.lang];
    const actions = document.createElement('div');
    actions.className = 'rs-iw__actions';
    actions.append(
      this.iwButton(PHONE_TEL, 'fa-phone', this.translate('common.call'), 'rs-iw__btn--call'),
      this.iwButton(directionsUrl(loc), 'fa-directions', this.translate('halls.directions'), 'rs-iw__btn--route', true),
    );
    const profile = document.createElement('a');
    profile.className = 'rs-iw__profile';
    profile.href = loc.mapsUrl;
    profile.target = '_blank';
    profile.rel = 'noopener';
    profile.textContent = this.profileLabel;
    body.append(address, actions, profile);

    this.iwBody = body;
    // Google caps the window at ~map width - 130px on its own; the CSS uses this instead.
    (this.mapElement?.nativeElement as HTMLElement | undefined)?.style.setProperty('--rs-iw-max', `${maxWidth}px`);
    this.infoWindow.setOptions({ headerContent: header, content: body, ariaLabel: loc.name[this.lang], maxWidth });
  }

  private iwButton(href: string, icon: string, label: string, mod: string, newTab = false): HTMLAnchorElement {
    const a = document.createElement('a');
    a.className = `rs-iw__btn ${mod}`;
    a.href = href;
    if (newTab) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    const i = document.createElement('i');
    i.className = `fa-solid ${icon}`;
    i.setAttribute('aria-hidden', 'true');
    const span = document.createElement('span');
    span.textContent = label;
    a.append(i, span);
    return a;
  }

  /**
   * Phones (stacked layout, <= 768px): smoothly scroll the map into view
   * below the fixed header (--rs-header-h). Resolves when the scroll is done
   * (at once if nothing to scroll; on desktop the map is sticky, always in view).
   */
  private scrollToMap(): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || !window.matchMedia(MOBILE_MEDIA).matches) return Promise.resolve();
    const mapElement = this.mapElement?.nativeElement as HTMLElement | undefined;
    if (!mapElement) return Promise.resolve();
    const headerHeight = parseFloat(getComputedStyle(document.body).getPropertyValue('--rs-header-h')) || 60;
    const top = Math.max(0, Math.round(window.scrollY + mapElement.getBoundingClientRect().top - headerHeight - 12));
    if (Math.abs(top - window.scrollY) < 2) return Promise.resolve();
    return new Promise((resolve) => {
      let timer = 0;
      const done = () => {
        window.removeEventListener('scrollend', done);
        clearTimeout(timer);
        resolve();
      };
      window.addEventListener('scrollend', done, { once: true });
      timer = window.setTimeout(done, 900); // no scrollend (older Safari) or scroll interrupted
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  private addMyLocationButton(): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    const locationButton = document.createElement("div");
    locationButton.classList.add("custom-map-control");
    locationButton.title = "Show my location";
    
    const locationIcon = document.createElement("i");
    locationIcon.className = "fa-solid fa-location-crosshairs";
    locationButton.appendChild(locationIcon);
    
    this.map.controls[window.google.maps.ControlPosition.RIGHT_BOTTOM].push(locationButton);
    
    locationButton.addEventListener("click", () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const pos = {
              ['lat']: position.coords.latitude,
              ['lng']: position.coords.longitude,
            };
            
            this.map.setCenter(pos);
            this.map.setZoom(15);
            
            this.showToast("თქვენი მდებარეობა ნაპოვნია");
          },
          () => {
            this.showToast("მდებარეობის განსაზღვრა ვერ მოხერხდა", true);
          }
        );
      } else {
        this.showToast("თქვენს ბრაუზერში მდებარეობის განსაზღვრა არ არის მხარდაჭერილი", true);
      }
    });
  }

  private showToast(message: string, isError: boolean = false): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    let toast = document.getElementById("map-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "map-toast";
      document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.style.backgroundColor = isError ? "#d32f2f" : "#4caf50";
    toast.style.color = "#fff";
    toast.style.opacity = "1";
    
    setTimeout(() => {
      toast.style.opacity = "0";
    }, 3000);
  }

  private showMapError(): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    const mapElement = document.getElementById('map');
    if (mapElement) {
      mapElement.innerHTML = "<p style='padding: 20px; text-align: center; color: #666;'>Map could not be loaded. Please refresh and try again.</p>";
    }
  }

  private waitForElement(selector: string): Promise<Element> {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) {
      return Promise.reject(new Error('Not in browser environment'));
    }
    
    return new Promise((resolve) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
      } else {
        const observer = new MutationObserver(() => {
          const element = document.querySelector(selector);
          if (element) {
            observer.disconnect();
            resolve(element);
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
    });
  }



  private updateSEO(routeData?: any): void {
    // Title/description precedence intentionally reproduces what the site has
    // always rendered (verified against scripts/seo-baseline.json): Georgian
    // pages use the route data, /en/ and /ru/ use the component's own values.
    // Do not "fix" this without a deliberate decision to change titles.
    if (routeData && this.currentLanguage !== 'ka') {
      routeData = undefined;
    }
    const localized: Record<string, { title: string; description: string; keywords: string }> = {
      en: {
        title: 'Locations - Our Branches in Tbilisi | Ritual Service',
        description: 'Ritual Service branches and mourning halls in Tbilisi: Gldani, Digomi and Jikia. Addresses, map and directions. 24/7.',
        keywords: 'Ritual Service locations, funeral home Tbilisi address, Gldani, Digomi, Jikia, mourning hall Tbilisi',
      },
      ru: {
        title: 'Филиалы - наши филиалы в Тбилиси | Ритуал Сервис',
        description: 'Филиалы и траурные залы Ритуал Сервис в Тбилиси: Глдани, Дигоми и Джикия. Адреса, карта и маршрут. 24/7.',
        keywords: 'филиалы Ритуал Сервис, похоронное бюро Тбилиси адрес, Глдани, Дигоми, Джикия, траурный зал Тбилиси',
      },
    };
    const seoData = routeData || localized[this.currentLanguage] || {
      title: 'ფილიალები - თბილისის ფილიალები | რიტუალ სერვისი - damkrdzalavi biuro',
      description: 'რიტუალ სერვისის ფილიალები თბილისში: გლდანი, დიღომი, ჯიქია. ადვილად მისაწვდომი ლოკაციები. damkrdzalavi biuro',
      keywords: 'ფილიალები, თბილისის ფილიალები, გლდანი, დიღომი, ჯიქია, damkrdzalavi biuro ადგილმდებარეობა'
    };

    this.seoService.updateSEO(seoData, this.currentLanguage);
    this.seoService.setJsonLd(this.lang, '/locations', [], { catalog: true });
    // The static map is the largest element in the first viewport (LCP).
    const map = this.staticMap;
    this.seoService.setLcpPreload(map.desktop, '', map.mobile);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  /** Signed Static Maps URLs for the current language. */
  get staticMap(): { mobile: string; desktop: string } {
    return STATIC_MAP[this.lang] ?? STATIC_MAP.ka;
  }

  directions(l: Location): string {
    return directionsUrl(l);
  }

  get lang(): Lang {
    return this.currentLanguage as Lang;
  }

}