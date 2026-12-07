import { Component, Input } from '@angular/core';
import { MediaFigureComponent } from '../media-figure/media-figure.component';

/**
 * Description section with one photo: text left (~55 %), photo right (~45 %),
 * vertically centred against each other. At <= 768px the photo moves below
 * the text, full width. The text is projected (<ng-content>), so any blocks
 * can go in it. Sections without a photo do not use this component (no
 * empty column).
 */
@Component({
  selector: 'app-media-split',
  standalone: true,
  imports: [MediaFigureComponent],
  template: `
    <div class="rs-split__text"><ng-content></ng-content></div>
    <app-media-figure class="rs-split__media" [src]="src" [alt]="alt" [lang]="lang" [sizes]="sizes"></app-media-figure>
  `,
  styles: [`
    :host {
      display: grid;
      grid-template-columns: minmax(0, 55fr) minmax(0, 45fr);
      gap: clamp(24px, 4vw, 56px);
      align-items: center;
      margin: var(--rs-split-margin, 1.8em 0);
    }
    .rs-split__text > :first-child { margin-top: 0; }
    .rs-split__text > :last-child { margin-bottom: 0; }
    .rs-split__media { --rs-figure-max-h: 360px; }
    @media (max-width: 768px) {
      :host { grid-template-columns: 1fr; gap: 20px; }
      .rs-split__media { --rs-figure-max-h: 320px; }
    }
  `],
})
export class MediaSplitComponent {
  @Input({ required: true }) src!: string;
  @Input() alt = '';
  @Input() lang = 'ka';

  readonly sizes = '(max-width: 768px) calc(100vw - 32px), 520px';
}
