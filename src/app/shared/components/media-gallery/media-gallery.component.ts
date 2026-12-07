import { Component, HostListener, Inject, Input, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LanguageService } from '../../../services/language.service';
import { MediaItem } from '../../../data/halls';
import { IMG } from '../../responsive-image';
import { MediaPlaceholderComponent } from '../media-placeholder/media-placeholder.component';

/**
 * Thumbnail grid + lightbox for images and videos.
 * Videos: poster thumbnail with a play icon; in the lightbox
 * <video controls preload="none" playsinline> (no autoplay).
 * The lightbox shows the largest generated AVIF/WebP variant, never the original.
 * No items -> media placeholder.
 */
@Component({
  selector: 'app-media-gallery',
  standalone: true,
  imports: [MediaPlaceholderComponent],
  templateUrl: './media-gallery.component.html',
  styleUrl: './media-gallery.component.scss',
})
export class MediaGalleryComponent {
  @Input() items: MediaItem[] = [];
  /** Fallback alt text (e.g. the hall title). */
  @Input() alt = '';
  @Input() lang = 'ka';
  /** Show only the first item as thumbnail (the lightbox still has all). */
  @Input() firstOnly = false;
  /** `sizes` of the thumbnails (rendered tile width per breakpoint). */
  @Input() sizes: string = IMG.sizes.galleryTile;

  readonly img = IMG;
  openIndex: number | null = null;
  private readonly isBrowser: boolean;

  constructor(private languageService: LanguageService, @Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }

  altOf(item: MediaItem, i: number): string {
    const own = item.alt?.[this.lang as 'ka' | 'en' | 'ru'];
    return own || (this.items.length > 1 ? `${this.alt} - ${i + 1}` : this.alt);
  }

  get thumbs(): MediaItem[] {
    return this.firstOnly ? this.items.slice(0, 1) : this.items;
  }

  get current(): MediaItem | null {
    return this.openIndex === null ? null : this.items[this.openIndex] ?? null;
  }

  open(i: number): void {
    if (!this.isBrowser) return;
    this.openIndex = i;
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.openIndex = null;
    if (this.isBrowser) document.body.style.overflow = '';
  }

  step(delta: number, event?: Event): void {
    event?.stopPropagation();
    if (this.openIndex === null || !this.items.length) return;
    this.openIndex = (this.openIndex + delta + this.items.length) % this.items.length;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (this.openIndex === null) return;
    if (e.key === 'Escape') this.close();
    else if (e.key === 'ArrowRight') this.step(1);
    else if (e.key === 'ArrowLeft') this.step(-1);
  }
}
