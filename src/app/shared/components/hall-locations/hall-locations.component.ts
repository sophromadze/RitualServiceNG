import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../../services/language.service';
import { LOCATIONS, Location, directionsUrl } from '../../../data/locations';
import { PriceItem, formatItemPrice, hallPrices } from '../../../data/prices';
import { HALL_MEDIA } from '../../../data/halls';
import { Lang, SITE } from '../../../data/site-config';
import { pageHref } from '../../site';
import { MediaGalleryComponent } from '../media-gallery/media-gallery.component';

/**
 * Mourning-hall branches (Gldani, Digomi, Jikia) with gallery and a directions
 * button each. All branches share one phone number, so there is ONE call
 * button below the cards (number from data/site-config.ts).
 */
@Component({
  selector: 'app-hall-locations',
  standalone: true,
  imports: [RouterModule, MediaGalleryComponent],
  template: `
    <div class="rs-halls">
      @for (l of locations; track l.id) {
        <article class="rs-hall" [id]="'hall-' + l.id">
          <h3 class="rs-hall__title">
            <span class="rs-hall__name">{{ l.name[lang] }}</span>
            <span class="rs-hall__sub">{{ t('halls.card_subtitle') }}</span>
          </h3>
          <p class="rs-hall__address"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> <span>{{ l.address[lang] }}</span></p>
          @if (media[l.id].length) {
            <app-media-gallery class="rs-hall__gallery" [items]="media[l.id]" [alt]="l.hallTitle[lang]" [lang]="lang" [firstOnly]="true"></app-media-gallery>
          }
          <ul class="rs-hall__prices">
            @for (p of prices(l); track p.id) {
              <li><span>{{ p.name[lang] }}@if (p.note) { ({{ p.note[lang] }})}</span><strong>{{ price(p) }}</strong></li>
            }
          </ul>
          <div class="rs-hall__actions">
            <a class="rs-btn rs-btn--primary rs-hall__btn" [attr.href]="directions(l)" target="_blank" rel="noopener noreferrer"
               [attr.aria-label]="t('halls.directions') + ': ' + l.hallTitle[lang]">
              <i class="fa-solid fa-route" aria-hidden="true"></i> {{ t('halls.directions') }}
            </a>
          </div>
        </article>
      }
    </div>
    <div class="rs-halls__call">
      <a class="rs-btn rs-btn--primary" [attr.href]="tel">
        <i class="fa-solid fa-phone" aria-hidden="true"></i> {{ t('common.call') }}: {{ phoneDisplay }}
      </a>
    </div>
    <a class="rs-halls__map" [routerLink]="locationsHref">
      <i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> {{ t('halls.all_locations') }}
    </a>
  `,
  styles: [`
    :host { display: block; margin: var(--rs-space-3) 0 var(--rs-space-4); }
    /* 3 compact cards in a row; 2 on tablets, 1 on phones */
    .rs-halls { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rs-space-4); }
    @media (max-width: 1024px) { .rs-halls { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .rs-halls { grid-template-columns: 1fr; } }
    .rs-hall {
      display: flex; flex-direction: column;
      padding: var(--rs-space-4);
      background: var(--rs-surface);
      border: var(--rs-figure-border);
      border-radius: var(--rs-card-radius);
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
      scroll-margin-top: calc(var(--rs-header-h) + 20px);
    }
    .rs-hall:hover { border-color: var(--rs-accent); box-shadow: var(--rs-card-shadow-hover); }
    .rs-hall__title { margin: 0 0 var(--rs-space-2); display: flex; flex-direction: column; gap: 2px; }
    .rs-hall__name { font-size: 1.35rem; color: var(--rs-heading); }
    .rs-hall__sub {
      font-family: var(--rs-font-ui); font-size: 0.85rem; font-weight: 600;
      letter-spacing: 0.04em; color: var(--rs-accent);
    }
    .rs-hall__address {
      display: flex; gap: 8px; align-items: baseline;
      margin: 0 0 var(--rs-space-3); color: var(--rs-text); font-size: 0.95rem; line-height: 1.5;
    }
    .rs-hall__address i { color: var(--rs-accent); flex: none; }
    .rs-hall__prices { list-style: none; margin: 0 0 var(--rs-space-3); padding: 0; font-size: 0.95rem; }
    .rs-hall__prices li {
      display: flex; justify-content: space-between; align-items: baseline; gap: 12px;
      padding: 7px 0; border-bottom: 1px dotted var(--rs-border-strong); color: var(--rs-text);
    }
    .rs-hall__prices strong { flex: none; white-space: nowrap; font-weight: 600; color: var(--rs-price); }
    .rs-hall__gallery { margin: 0 0 var(--rs-space-3); }
    /* pinned to the bottom: aligned across cards whatever the address length */
    .rs-hall__actions { margin-top: auto; display: grid; grid-template-columns: 1fr; }
    .rs-hall__btn {
      justify-content: center; gap: 6px; min-width: 0;
      padding: 8px 10px; font-size: 0.875rem; white-space: nowrap;
    }
    .rs-halls__call { display: flex; justify-content: center; margin-top: var(--rs-space-4); }
    .rs-halls__call .rs-btn { gap: 8px; }
    .rs-halls__map {
      display: inline-flex; align-items: center; gap: var(--rs-space-2);
      margin-top: var(--rs-space-3);
      font-weight: 600; color: var(--rs-accent);
    }
    .rs-halls__map:hover { color: var(--rs-accent-hover); }
  `],
})
export class HallLocationsComponent {
  @Input() lang: Lang = 'ka';

  readonly locations = LOCATIONS;
  readonly media = HALL_MEDIA;
  readonly tel = `tel:${SITE.contact.phone.tel}`;
  readonly phoneDisplay = SITE.contact.phone.display;

  constructor(private languageService: LanguageService) {}

  get locationsHref(): string {
    return pageHref(this.lang, 'locations');
  }

  prices(l: Location): PriceItem[] {
    return hallPrices(l.id);
  }

  price(p: PriceItem): string {
    return formatItemPrice(p.price, p.unit, this.lang);
  }

  directions(l: Location): string {
    return directionsUrl(l);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }
}
