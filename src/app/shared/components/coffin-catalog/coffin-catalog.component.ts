import { Component, Input, OnChanges } from '@angular/core';
import { LanguageService } from '../../../services/language.service';
import {
  COFFIN_PHOTOS, Coffin, CoffinGroupId, CoffinMaterial, MATERIAL_LABEL, coffinsOf, modelNumber,
} from '../../../data/coffins';
import { Lang, SITE } from '../../../data/site-config';
import { fill, formatPrice } from '../../../content/placeholders';
import { MediaGalleryComponent } from '../media-gallery/media-gallery.component';
import { MediaItem } from '../../../data/halls';

type SortMode = 'order' | 'asc' | 'desc';

/**
 * <app-coffin-catalog group="georgian">
 *
 * SEO-critical: the list is ALWAYS in the DOM (and in the prerendered HTML)
 * with every model and price. "Collapsed" only hides it with CSS
 * (grid-template-rows: 0fr). Filter and sort exist only in the browser and do
 * not change the prerendered markup (default: all models, client order).
 */
@Component({
  selector: 'app-coffin-catalog',
  standalone: true,
  imports: [MediaGalleryComponent],
  templateUrl: './coffin-catalog.component.html',
  styleUrl: './coffin-catalog.component.scss',
})
export class CoffinCatalogComponent implements OnChanges {
  @Input({ required: true }) group!: CoffinGroupId;
  @Input() title = '';
  @Input() lang: Lang = 'ka';
  /** false = always open, no toggle button (the coffin type pages). */
  @Input() collapsible = true;

  readonly tel = `tel:${SITE.contact.phone.tel}`;

  open = false;
  material: CoffinMaterial | 'all' = 'all';
  sort: SortMode = 'order';
  models: Coffin[] = [];
  materials: CoffinMaterial[] = [];
  photos: MediaItem[] = [];

  constructor(private languageService: LanguageService) {}

  ngOnChanges(): void {
    if (!this.collapsible) this.open = true;
    this.models = coffinsOf(this.group);
    this.photos = COFFIN_PHOTOS[this.group].map((src) => ({ type: 'image', src }));
    this.material = 'all';
    this.sort = 'order';
    // chips only for materials that exist in the data
    this.materials = [...new Set(this.models.map((c) => c.material))];
  }

  get listId(): string {
    return `coffin-catalog-${this.group}`;
  }

  /** Models after filter + sort (browser only; the prerender shows `models`). */
  get visible(): Coffin[] {
    let list = this.models;
    if (this.material !== 'all') list = list.filter((c) => c.material === this.material);
    if (this.sort !== 'order') {
      const dir = this.sort === 'asc' ? 1 : -1;
      list = [...list].sort((a, b) => ((a.price ?? Infinity) - (b.price ?? Infinity)) * dir || modelNumber(a) - modelNumber(b));
    }
    return list;
  }

  toggle(): void {
    this.open = !this.open;
  }

  t(key: string, params?: Record<string, string>): string {
    return this.languageService.translateIn(this.lang, key, params);
  }

  f(text: string): string {
    return fill(text, this.lang);
  }

  modelLabel(c: Coffin): string {
    return this.t('catalog.model', { n: String(modelNumber(c)) });
  }

  materialLabel(m: CoffinMaterial): string {
    return MATERIAL_LABEL[m][this.lang];
  }

  price(c: Coffin): string {
    return c.price === null ? '' : formatPrice(c.price, this.lang);
  }

}
