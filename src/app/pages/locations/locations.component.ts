import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { LanguageService } from '../../services/language.service';
import { isPlatformBrowser } from '@angular/common';
import { Lang, PHONE_DISPLAY, PHONE_TEL } from '../../shared/site';
import { LOCATIONS, MAP_CENTER, locationById } from '../../data/locations';
import { IMG, MOBILE_MEDIA } from '../../shared/responsive-image';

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
  private activeInfoWindow: any = null;
  private bounds: any;
  private locationMarkerMap = new Map();
  public isMapInitialized = false;

  // Map facade: static AVIF/WebP screenshots of this map (same pins) are shown
  // until the interactive map is requested, so Google Maps JS (~1 MB) never
  // competes with the page load.
  readonly img = IMG;
  readonly mobileMedia = MOBILE_MEDIA;
  readonly mapImage = { mobile: '/images/map/branches-map-mobile.jpg', desktop: '/images/map/branches-map-desktop.jpg' };
  /** object-fit: cover in a 600px-high box (1.33:1 source): never narrower than 800px on desktop. */
  readonly mapSizes = { mobile: 'calc(100vw - 32px)', desktop: '(max-width: 1190px) 800px, calc(100vw - 390px)' };
  readonly mapCta: Record<Lang, string> = { ka: 'ინტერაქტიული რუკის ჩატვირთვა', en: 'Load the interactive map', ru: 'Загрузить интерактивную карту' };
  readonly mapLoading: Record<Lang, string> = { ka: 'რუკა იტვირთება…', en: 'Loading the map…', ru: 'Карта загружается…' };
  mapRequested = false;
  /** Branch to focus once the map is ready (clicked before it was loaded). */
  private pendingLocation: string | null = null;
  private disarmTriggers: (() => void) | null = null;

  @ViewChild('map', { static: false }) mapElement!: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seoService: SeoService,
    private languageService: LanguageService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.languageService.currentLanguage$.subscribe(language => {
        this.currentLanguage = language;
        this.updateSEO();
      })
    );

    this.subscriptions.add(
      this.route.data.subscribe(data => {
        if (data) {
          this.updateSEO(data);
        }
      })
    );

    // Handle fragment navigation from footer (#gldani etc.): load the map now.
    this.subscriptions.add(
      this.route.fragment.subscribe(fragment => {
        if (fragment && isPlatformBrowser(this.platformId)) {
          if (locationById(fragment)) this.activateMap();
          // Wait for the map to be initialized and then handle the fragment
          setTimeout(() => {
            this.handleFragmentNavigation(fragment);
          }, 1000);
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

  /** Load Google Maps (once). `locationId`: branch to focus when it is ready. */
  activateMap(locationId?: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (locationId && !this.isMapInitialized) this.pendingLocation = locationId;
    if (this.mapRequested) return;
    this.mapRequested = true;
    this.disarmTriggers?.();
    this.disarmTriggers = null;
    this.loadGoogleMapsScript();
  }

  ngOnDestroy(): void {
    this.disarmTriggers?.();
    this.subscriptions.unsubscribe();
    // Clean up map resources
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
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyA0y9wta4SAyQk034aGXuawsad6Z_Rgv6g&libraries=places&v=beta`;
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
      
      this.isMapInitialized = true;
      if (this.pendingLocation) {
        this.handleFragmentNavigation(this.pendingLocation);
        this.pendingLocation = null;
      }
    } catch (error) {
      console.error("Error initializing map:", error);
      this.showMapError();
    }
  }

  private async addLocationMarkers(): Promise<void> {
    try {
      const { AdvancedMarkerElement, PinElement } = await window.google.maps.importLibrary("marker");
      const { Geocoder } = await window.google.maps.importLibrary("geocoding");
      
      // Clear existing markers
      this.markers.forEach(marker => marker.map = null);
      this.markers = [];
      this.locationMarkerMap.clear();
      
      // Simple approach: wait a bit for DOM to be ready, then get location items
      await new Promise(resolve => setTimeout(resolve, 500));
      let locationItems = document.querySelectorAll('.location-list .location-item');
      
      // One colour for every branch, shared with the branch list: the CSS
      // tokens --rs-branch / --rs-branch-glyph (src/styles/_tokens.scss).
      const rootStyle = getComputedStyle(document.body);
      const pinColor = rootStyle.getPropertyValue('--rs-branch').trim();
      const glyphColor = rootStyle.getPropertyValue('--rs-branch-glyph').trim();
      
      for (let i = 0; i < locationItems.length; i++) {
        const item = locationItems[i] as HTMLElement;
        let position;
        
        // Coordinates come from data/locations.ts (not from HTML attributes).
        const loc = locationById(item.dataset['key'] ?? '');
        if (loc) {
          position = { ['lat']: loc.lat, ['lng']: loc.lng };
        } else {
          console.warn("No location data for item:", item);
          continue;
        }
        
        const pin = new PinElement({
          background: pinColor,
          borderColor: glyphColor,
          glyphColor: glyphColor,
          scale: 1.3,
        });
        
        const lat = position['lat'];
        const lng = position['lng'];
        
        const infoWindowContent = `
          <div style="padding: 8px; max-width: 200px; font-size: 12px;">
            <h3 style="margin: 0 0 4px 0; color: #444; font-size: 14px; font-weight: 600;">${item.textContent}</h3>
            <p style="margin: 0 0 6px 0; font-size: 11px; color: #666;">Ritual Service</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
              <a href="${PHONE_TEL}" style="color: #5184ed; display: flex; align-items: center; text-decoration: none; font-size: 11px; cursor: pointer;">
                <i class="fa-solid fa-phone" style="margin-right: 4px;"></i>${PHONE_DISPLAY}
              </a>
              <a href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" 
                 target="_blank" 
                 style="color: #5184ed; display: flex; align-items: center; text-decoration: none; font-size: 16px; margin-left: 8px;">
                <i class="fa-solid fa-directions"></i>
              </a>
            </div>
          </div>
        `;
        
        const infoWindow = new window.google.maps.InfoWindow({
          content: infoWindowContent,
          ariaLabel: item.textContent,
        });
        
        const marker = new AdvancedMarkerElement({
          map: this.map,
          position: position,
          title: item.textContent,
          content: pin.element,
        });
        
        marker.addListener("gmp-click", () => {
          if (this.activeInfoWindow) {
            this.activeInfoWindow.close();
          }
          
          infoWindow.open(this.map, marker);
          this.activeInfoWindow = infoWindow;
          
          this.map.panTo(position);
          this.highlightLocationItem(item);
        });
        
        this.markers.push(marker);
        this.locationMarkerMap.set(item, marker);
        
        // Set up click handler for this specific item
        this.setupLocationItemHandler(item);
        
        this.bounds.extend({['lat']: lat, ['lng']: lng});
      }
      
      if (this.markers.length > 0) {
        this.map.fitBounds(this.bounds);
        
        if (this.markers.length === 1) {
          this.map.setZoom(15);
        }
      }
    } catch (error) {
      console.error("Error adding markers:", error);
    }
  }

  private setupLocationItemHandler(item: HTMLElement): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    item.addEventListener('click', () => {
      const marker = this.locationMarkerMap.get(item);
      
      if (marker) {
        const position = marker.position;
        
        this.map.panTo(position);
        this.map.setZoom(16);
        
        if (this.activeInfoWindow) {
          this.activeInfoWindow.close();
        }
        
        window.google.maps.event.trigger(marker, 'click');
        this.highlightLocationItem(item);
        
        // Scroll to map on mobile devices
        this.scrollToMap();
      }
    });
  }

  private scrollToMap(): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    // Check if we're on mobile (screen width <= 768px)
    if (window.innerWidth <= 768) {
      const mapElement = document.getElementById('map');
      if (mapElement) {
        // Get header height to account for fixed positioning
        const header = document.querySelector('header') || document.querySelector('.header') || document.querySelector('#header');
        const headerHeight = header ? header.offsetHeight : 80; // Default fallback height
        
        // Calculate the target scroll position with header offset
        const mapRect = mapElement.getBoundingClientRect();
        const targetScrollTop = window.pageYOffset + mapRect.top - headerHeight - 20; // 20px extra padding
        
        window.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth'
        });
      }
    }
  }

  private highlightLocationItem(activeItem: HTMLElement): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    document.querySelectorAll('.location-item').forEach(item => {
      item.classList.remove('active');
    });
    
    activeItem.classList.add('active');
  }

  private handleFragmentNavigation(fragment: string): void {
    // Only run if we're in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    
    // Find the location item with matching data-key
    const locationItem = document.querySelector(`.location-item[data-key="${fragment}"]`) as HTMLElement;
    
    if (locationItem) {
      // Highlight the location item immediately
      this.highlightLocationItem(locationItem);
      
      // If map is not ready yet, wait for it
      if (!this.map || !this.isMapInitialized) {
        // Wait for map to be ready and try again
        setTimeout(() => {
          this.handleFragmentNavigation(fragment);
        }, 500);
        return;
      }
      
      // Get the marker for this location
      const marker = this.locationMarkerMap.get(locationItem);
      
      if (marker) {
        const position = marker.position;
        
        // Pan to the location and zoom in
        this.map.panTo(position);
        this.map.setZoom(16);
        
        // Close any existing info window
        if (this.activeInfoWindow) {
          this.activeInfoWindow.close();
        }
        
        // Trigger the marker click to show info window
        window.google.maps.event.trigger(marker, 'click');
        
        // Scroll to map on mobile devices
        this.scrollToMap();
      } else {
        // If marker is not found, try again after a short delay
        setTimeout(() => {
          this.handleFragmentNavigation(fragment);
        }, 200);
      }
    }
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
    this.seoService.setJsonLd([this.seoService.funeralHomeSchema(this.currentLanguage as Lang)]);
    // The static map is the largest element in the first viewport (LCP).
    this.seoService.setLcpPreload(this.mapImage.desktop, this.mapSizes.desktop, this.mapImage.mobile, this.mapSizes.mobile);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  get lang(): Lang {
    return this.currentLanguage as Lang;
  }

}