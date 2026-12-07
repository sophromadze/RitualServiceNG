import { Component, HostListener, Inject, Input, PLATFORM_ID } from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { LanguageService } from '../../../services/language.service';
import { IMG, MOBILE_MEDIA } from '../../responsive-image';

/**
 * One content photo (page header and in-text images), shared by every page.
 *
 * fit 'natural' (default): the frame has the photo's own aspect ratio (from
 * the image manifest), so there is never empty space around the photo and
 * product photos are never cropped.
 * fit 'cover': fixed frame (`frameRatio`, default 4:3), the photo is cropped
 * to fill it (`position` = object-position). Cutouts always stay 'natural'. Tall photos are limited by --rs-figure-max-h
 * (the width shrinks with them). Transparent cutouts (`*-cutout.png`) get no
 * frame, only a faint glow. Width/height + aspect-ratio prevent layout shift;
 * lazy unless `priority`. Click opens the largest generated variant (lightbox).
 */
@Component({
  selector: 'app-media-figure',
  standalone: true,
  imports: [NgTemplateOutlet],
  host: {
    '[class.is-cutout]': 'cutout',
    '[class.is-cover]': 'cover',
    '[class.has-mobile-src]': '!!mobileSrc',
    '[class.is-mobile-contain]': "!!mobileSrc && mobileFit === 'contain'",
    '[style.--rs-figure-mobile-fill]': 'mobileSrc ? mobileFill : null',
    '[style.--rs-figure-ar]': 'ratio',
    '[style.--rs-figure-pos]': 'position',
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
  @Input() sizes: string = IMG.sizes.split;
  /** Open the full-size photo on click. */
  @Input() zoom = true;
  @Input() fit: 'natural' | 'cover' = 'natural';
  /** Frame aspect ratio (width / height) for fit 'cover'. */
  @Input() frameRatio = 4 / 3;
  /** object-position for fit 'cover', e.g. 'center 30%'. */
  @Input() position: string | null = null;
  /**
   * Optional photo for narrow viewports (MOBILE_MEDIA), added as <source media>
   * before the default sources: the browser downloads only one of the two.
   * Shown cropped (cover); the lightbox keeps `src`.
   */
  @Input() mobileSrc: string | null = null;
  @Input() mobileSizes: string = IMG.sizes.fullWidth;
  /** 'contain': the whole mobile photo, centred on `mobileFill`. */
  @Input() mobileFit: 'cover' | 'contain' = 'cover';
  @Input() mobileFill: string | null = null;

  readonly mobileMedia = MOBILE_MEDIA;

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

  /** Cropped into a fixed frame (never for cutouts). */
  get cover(): boolean {
    return this.fit === 'cover' && !this.cutout;
  }

  /** Frame width / height: the photo's own ratio (e.g. 0.75 for 3:4 portrait) or the fixed cover frame. */
  get ratio(): number {
    const r = this.cover ? this.frameRatio : this.width / this.height;
    return Math.round(r * 10000) / 10000;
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
