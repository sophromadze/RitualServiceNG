import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../../services/language.service';
import { LOCATIONS, Location, directionsUrl } from '../../../data/locations';
import { HALL_MEDIA } from '../../../data/halls';
import { Lang, SITE } from '../../../data/site-config';
import { localizedPath } from '../../site';
import { MediaGalleryComponent } from '../media-gallery/media-gallery.component';

/** Mourning-hall branches (Gldani, Digomi, Jikia) with gallery, directions and call buttons. */
@Component({
  selector: 'app-hall-locations',
  standalone: true,
  imports: [RouterModule, MediaGalleryComponent],
  template: `
    <div class="rs-halls">
      @for (l of locations; track l.id) {
        <article class="rs-hall" [id]="'hall-' + l.id">
          <div class="rs-hall__info">
            <h3 class="rs-hall__title">{{ l.hallTitle[lang] }}</h3>
            <p class="rs-hall__address"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> {{ l.address[lang] }}</p>
            <div class="rs-hall__actions">
              <a class="rs-btn rs-btn--primary" [attr.href]="directions(l)" target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-route" aria-hidden="true"></i> {{ t('halls.directions') }}
              </a>
              <a class="rs-btn rs-btn--outline" [attr.href]="tel">
                <i class="fa-solid fa-phone" aria-hidden="true"></i> {{ t('common.call') }}
              </a>
            </div>
          </div>
          <app-media-gallery class="rs-hall__gallery" [items]="media[l.id]" [alt]="l.hallTitle[lang]" [lang]="lang"></app-media-gallery>
        </article>
      }
      <a class="rs-halls__map" [routerLink]="locationsHref">
        <i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> {{ t('halls.all_locations') }}
      </a>
    </div>
  `,
  styles: [`
    :host { display: block; margin: var(--rs-space-3) 0 var(--rs-space-4); }
    .rs-halls { display: grid; gap: var(--rs-space-4); }
    .rs-hall {
      display: grid; grid-template-columns: 2fr 3fr; gap: var(--rs-space-4); align-items: start;
      background: var(--rs-color-surface); border-radius: var(--rs-radius-lg);
      padding: var(--rs-space-4); box-shadow: var(--rs-shadow-md);
      scroll-margin-top: calc(var(--rs-header-h) + 20px);
    }
    @media (max-width: 768px) { .rs-hall { grid-template-columns: 1fr; padding: var(--rs-space-3); } }
    .rs-hall__title { font-size: 1.3rem; margin: 0 0 var(--rs-space-2); color: var(--rs-color-text-strong); }
    .rs-hall__address { color: var(--rs-color-text); margin: 0 0 var(--rs-space-3); }
    .rs-hall__address i { color: var(--rs-color-accent); margin-right: 6px; }
    .rs-hall__actions { display: flex; flex-wrap: wrap; gap: var(--rs-space-2); }
    .rs-halls__map {
      justify-self: start; display: inline-flex; align-items: center; gap: var(--rs-space-2);
      font-weight: 600; color: var(--rs-color-primary);
    }
    .rs-halls__map:hover { color: var(--rs-color-accent); }
  `],
})
export class HallLocationsComponent {
  @Input() lang: Lang = 'ka';

  readonly locations = LOCATIONS;
  readonly media = HALL_MEDIA;
  readonly tel = `tel:${SITE.contact.phone.tel}`;

  constructor(private languageService: LanguageService) {}

  get locationsHref(): string {
    return localizedPath(this.lang, '/locations');
  }

  directions(l: Location): string {
    return directionsUrl(l);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }
}
