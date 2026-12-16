import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Lang } from '../../../data/site-config';
import { LanguageService } from '../../../services/language.service';
import { PHONE_DISPLAY, PHONE_TEL, pageHref } from '../../site';

/** Note under every price list: currency + phone, optionally the link to the Prices page. */
@Component({
  selector: 'app-price-note',
  standalone: true,
  imports: [RouterModule],
  template: `
    <p class="rs-price-note">{{ t('prices.note') }} <a class="phone-link" [attr.href]="phone.tel">{{ phone.display }}</a></p>
    @if (allLink) {
      <a class="rs-price-note__all" [routerLink]="pricesHref">{{ t('prices.all') }} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    }
  `,
  styles: [`
    :host { display: block; max-width: var(--rs-measure); margin: 14px 0 var(--rs-block-gap); }
    .rs-price-note { margin: 0; font-size: 0.95rem; line-height: 1.6; color: var(--rs-text-muted); }
    .phone-link { white-space: nowrap; }
    .rs-price-note__all {
      display: inline-flex; align-items: center; gap: 8px; padding: 8px 0;
      font-family: var(--rs-font-ui); font-size: 0.95rem; font-weight: 600; color: var(--rs-link);
    }
    .rs-price-note__all i { font-size: 0.8em; }
    .rs-price-note__all:hover { color: var(--rs-link-hover); }
  `],
})
export class PriceNoteComponent {
  @Input() lang: Lang = 'ka';
  @Input() allLink = false;

  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };

  constructor(private languageService: LanguageService) {}

  get pricesHref(): string {
    return pageHref(this.lang, 'prices');
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }
}
