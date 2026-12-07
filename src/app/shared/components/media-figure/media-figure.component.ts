import { Component, HostListener, Inject, Input, PLATFORM_ID } from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { LanguageService } from '../../../services/language.service';
import { IMG } from '../../responsive-image';

/**
 * One content photo (page header and in-text images), shared by every page.
 *
 * The frame always has the photo's own aspect ratio (from the image
 * manifest), so there is never empty space around the photo and product
 * photos are never cropped. Tall photos are limited by --rs-figure-max-h
 * (the width shrinks with them). Transparent cutouts (`*-cutout.png`) get no
 * frame, only a faint glow. Width/height + aspect-ratio prevent layout shift;
 * lazy unless `priority`. Click opens the full-size photo (shared lightbox).
 */
@Component({
  selector: 'app-media-figure',
  standalone: true,
  imports: [NgTemplateOutlet],
  host: {
    '[class.is-cutout]': 'cutout',
    '[style.--rs-figure-ar]': 'ratio',
  },
  templateUrl: './media-figure.component.html',
  styleUrl: './media-figure.component.scss',
})
export class MediaFigureComponent {
  @Input({ required: true }) src!: string;
  @Input() alt = '';
  @Input() lang = 'ka';
  /** Header photo: eager + high fetch priority (LCP). */
  @Input() priority = false;
  @Input() sizes: string = IMG.sizes.card;
  /** Open the full-size photo on click. */
  @Input() zoom = true;

  readonly img = IMG;
  isOpen = false;
  private readonly isBrowser: boolean;

  constructor(private languageService: LanguageService, @Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  get cutout(): boolean {
    return /-cutout\.png$/i.test(this.src);
  }

  get width(): number {
    return IMG.width(this.src) ?? 1200;
  }

  get height(): number {
    return IMG.height(this.src) ?? 900;
  }

  /** width / height, e.g. 0.75 for a 3:4 portrait photo */
  get ratio(): number {
    return Math.round((this.width / this.height) * 10000) / 10000;
  }

  t(key: string): string {
    return this.languageService.translateIn(this.lang, key);
  }

  open(): void {
    if (!this.isBrowser || !this.zoom) return;
    this.isOpen = true;
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.isOpen = false;
    if (this.isBrowser) document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen) this.close();
  }
}
