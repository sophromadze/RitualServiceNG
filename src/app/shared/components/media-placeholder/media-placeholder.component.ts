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
      <svg class="rs-media-placeholder__icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
        <rect x="5" y="10" width="38" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="17" cy="20" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
        <path d="M7 35l11-10 8 7 6-5 9 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      </svg>
      <span class="rs-media-placeholder__text">{{ label() }}</span>
    </div>
  `,
  styles: [`
    :host { display: block; width: 100%; height: 100%; }
    .rs-media-placeholder {
      width: 100%; height: 100%; min-height: 120px;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: var(--rs-space-2);
      background: var(--rs-color-surface-alt);
      border: 1px solid var(--rs-color-border);
      border-radius: inherit;
      color: var(--rs-color-text-muted);
      text-align: center;
      padding: var(--rs-space-3);
    }
    .rs-media-placeholder--dark {
      background: var(--rs-color-header-bg);
      border-color: var(--rs-color-hero-bg);
      color: var(--rs-color-text-on-dark);
    }
    .rs-media-placeholder__icon { opacity: 0.7; }
    .rs-media-placeholder__text { font-size: 0.95rem; font-weight: 500; }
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
