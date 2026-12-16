import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Lang } from '../../../data/site-config';
import { PriceItem, formatItemPrice, priceGroupLabel } from '../../../data/prices';
import { pageHref } from '../../site';

export interface PriceRow {
  name: string;
  price: string;
  note?: string;
  /** The name links to this page (site-structure id). */
  pageId?: string;
}

export interface PriceRowGroup {
  title: string | null;
  rows: PriceRow[];
}

/**
 * Items as rows under their subheadings (no subheading when the list has only
 * one group). Items that belong to another page than `pageId` link to it.
 */
export function priceRowGroups(items: PriceItem[], lang: Lang, pageId: string): PriceRowGroup[] {
  const groups: PriceRowGroup[] = [];
  for (const item of items) {
    const title = priceGroupLabel(item, lang);
    let group = groups.find((g) => g.title === title);
    if (!group) groups.push((group = { title, rows: [] }));
    group.rows.push({
      name: item.name[lang],
      price: formatItemPrice(item.price, item.unit, lang),
      note: item.note?.[lang],
      pageId: item.pageId === pageId ? undefined : item.pageId,
    });
  }
  return groups.length > 1 ? groups : groups.map((g) => ({ ...g, title: null }));
}

/** Price list: name left, price right, dotted dividers (data/prices.ts). */
@Component({
  selector: 'app-price-list',
  standalone: true,
  imports: [RouterModule],
  template: `
    @for (g of groups; track $index) {
      @if (g.title) { <h3 class="rs-prices__group">{{ g.title }}</h3> }
      <dl class="rs-prices">
        @for (r of g.rows; track $index) {
          <div class="rs-prices__row">
            <dt class="rs-prices__name">
              @if (r.pageId) { <a class="rs-prices__link" [routerLink]="href(r.pageId)">{{ r.name }}</a> } @else { {{ r.name }} }
              @if (r.note) { <span class="rs-prices__note">{{ r.note }}</span> }
            </dt>
            <dd class="rs-prices__price">{{ r.price }}</dd>
          </div>
        }
      </dl>
    }
    @if (remark) { <p class="rs-prices__remark">{{ remark }}</p> }
  `,
  styles: [`
    :host { display: block; max-width: var(--rs-measure); }
    .rs-prices { margin: 0; }
    .rs-prices__group {
      margin: 22px 0 2px;
      font-family: var(--rs-font-ui); font-size: 1rem; font-weight: 600;
      color: var(--rs-accent);
    }
    .rs-prices__group:first-child { margin-top: 0; }
    .rs-prices__row {
      display: flex; align-items: baseline; justify-content: space-between; gap: 16px;
      padding: 11px 0;
      border-bottom: 1px dotted var(--rs-border-strong);
    }
    .rs-prices__name { flex: 1 1 auto; min-width: 0; margin: 0; font-weight: 400; line-height: 1.5; color: var(--rs-text); }
    .rs-prices__link { color: inherit; text-decoration: underline; text-decoration-color: var(--rs-border-strong); text-underline-offset: 4px; }
    .rs-prices__link:hover { color: var(--rs-link-hover); text-decoration-color: currentColor; }
    .rs-prices__note { display: block; font-size: 0.875rem; color: var(--rs-text-muted); }
    .rs-prices__price {
      flex: none; margin: 0;
      font-family: var(--rs-font-heading); font-size: 1.1rem; white-space: nowrap;
      color: var(--rs-price);
    }
    .rs-prices__remark { margin: 10px 0 0; font-size: 0.95rem; color: var(--rs-text-muted); }
    @media (max-width: 400px) {
      .rs-prices__row { gap: 12px; }
      .rs-prices__price { font-size: 1rem; }
    }
  `],
})
export class PriceListComponent {
  @Input({ required: true }) groups: PriceRowGroup[] = [];
  @Input() lang: Lang = 'ka';
  /** Remark under the whole list (PAGE_PRICE_NOTE). */
  @Input() remark: string | null = null;

  href(pageId: string): string {
    return pageHref(this.lang, pageId);
  }
}
