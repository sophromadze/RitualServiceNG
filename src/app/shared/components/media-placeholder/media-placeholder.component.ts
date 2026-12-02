import { Component, Input } from '@angular/core';
import { LanguageService } from '../../../services/language.service';

/**
 * Neutral stand-in for a photo that does not exist yet ("Photo coming soon").
 * Used everywhere an image is missing, so there is never a broken <img>.
 * Fills its container; give the container an aspect-ratio or height.
 */
@Component({
  selector: 'app-media-placeholder',
  standalone: true,
  template: `
    <div class="rs-media-placeholder" [class.rs-media-placeholder--dark]="dark" role="img" [attr.aria-label]="label()">
      <span class="rs-media-placeholder__orn" aria-hidden="true"></span>
      <span class="rs-media-placeholder__text">{{ label() }}</span>
    </div>
  `,
  // A quiet framed panel with the ornament (recoloured per design via
  // --rs-ornament), so a missing photo looks intentional, not broken.
  styles: [`
    :host { display: block; width: 100%; height: 100%; }
    .rs-media-placeholder {
      position: relative;
      width: 100%; height: 100%; min-height: 120px;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 14px;
      padding: 20px;
      background: var(--rs-surface-2);
      border-radius: inherit;
      color: var(--rs-text-muted);
      text-align: center;
    }
    .rs-media-placeholder::before {
      content: ''; position: absolute; inset: 10px;
      border: 1px solid var(--rs-border);
      border-radius: inherit;
      pointer-events: none;
    }
    .rs-media-placeholder--dark { background: var(--rs-hero-bg); color: var(--rs-hero-muted); }
    .rs-media-placeholder__orn {
      display: block; width: 46%; max-width: 160px; aspect-ratio: 500 / 46;
      background: var(--rs-ornament);
      opacity: 0.7;
      -webkit-mask: url('/images/ornament/orn2-line.svg') center / contain no-repeat;
      mask: url('/images/ornament/orn2-line.svg') center / contain no-repeat;
    }
    .rs-media-placeholder__text {
      font-family: var(--rs-font-ui);
      font-size: 0.85rem; font-weight: 500; letter-spacing: 0.02em;
    }
  `],
})
export class MediaPlaceholderComponent {
  @Input() lang = 'ka';
  @Input() dark = false;

  constructor(private languageService: LanguageService) {}

  label(): string {
    return this.languageService.translateIn(this.lang, 'media.photo_soon');
  }
}
