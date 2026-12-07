import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ListItem, PageContent } from '../../../content/types';
import { Lang, pageHref, PHONE_DISPLAY, PHONE_TEL } from '../../site';
import { IMG } from '../../responsive-image';

@Component({
  selector: 'app-primary-service-hero',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './primary-service-hero.component.html',
  styleUrl: './primary-service-hero.component.scss',
})
export class PrimaryServiceHeroComponent {
  @Input({ required: true }) content!: PageContent;
  @Input({ required: true }) lang!: Lang;
  @Input() embedded = false;
  readonly viewFull = { ka: 'ნახე სრულად', en: 'View details', ru: 'Подробнее' };
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };
  readonly img = IMG;
  // Outline icons follow the seven services in the existing localized card list.
  readonly icons = [
    'M18 5h12l6 12-5 26H17l-5-26 6-12Z M20 9h8l4 9-4 21h-8l-4-21 4-9Z M24 14v10 M20 18h8',
    'M13 5h22v38H13V5Z M13 20h22 M17 11v5 M17 25v9',
    'M24 5C20 14 13 23 13 30a11 11 0 0 0 22 0c0-7-7-16-11-25Z',
    'M20 12a5 5 0 1 1 8 4c-3 2-4 3-4 7 M24 23 7 35q-3 3 1 4h32q4-1 1-4L24 23Z',
    'm13 39 12-17 5 4-12 17q-3 3-5 0t0-4Z M25 22l2-9q2-6 8-4t3 8l-8 9 M30 12l-1 6 M34 13l-3 6',
    'M6 33c7-1 8-12 16-14 7-2 11 3 20 2l-5 15c-8 5-13-2-20 2L6 38v-5Z M22 20c-4 5-2 10-5 18 M32 22c-3 4-1 10-4 14',
    'M21 5h6v12h11v6H27v20h-6V23H10v-6h11V5Z',
  ];
  get title(): string { return this.content.hero.h1; }
  get tagline(): string { return this.content.hero.subtitle ?? ''; }
  get services(): ListItem[] {
    const cards = this.content.blocks.find(block => block.type === 'cards');
    return cards?.type === 'cards' ? cards.items : [];
  }
  href(pageId: string): string { return pageHref(this.lang, pageId); }
}
