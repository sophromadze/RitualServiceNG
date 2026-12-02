import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/**
 * DEV ONLY - design proposal switcher (rendered by AppComponent only when
 * isDevMode()). Production builds always use the `data-design` attribute that
 * is written into index.html.
 *
 *   ?design=1..5  selects a proposal and remembers it in localStorage
 *
 * Remove this component (and its @if in app.component.html) once a design is chosen.
 */
export const DESIGNS = [
  { id: '1', name: 'Serene Dark' },
  { id: '2', name: 'Compact Modern' },
  { id: '3', name: 'Mega Menu' },
  { id: '4', name: 'Editorial' },
  { id: '5', name: 'Framed Classic' },
] as const;

const STORAGE_KEY = 'rs-design';

@Component({
  selector: 'app-design-switcher',
  standalone: true,
  template: `
    @if (ready) {
      <div class="rs-dsw" role="group" aria-label="Design proposal (dev only)">
        <span class="rs-dsw__label">Design</span>
        @for (d of designs; track d.id) {
          <button type="button" class="rs-dsw__btn" [class.is-active]="d.id === current"
                  [attr.aria-pressed]="d.id === current" [title]="d.id + ' - ' + d.name" (click)="select(d.id)">{{ d.id }}</button>
        }
        <span class="rs-dsw__name">{{ name }}</span>
      </div>
    }
  `,
  // Deliberately neutral and outside the design tokens: it is a dev tool.
  styles: [`
    .rs-dsw {
      position: fixed; left: 12px; bottom: 12px; z-index: 2000;
      display: flex; align-items: center; gap: 4px;
      padding: 6px 8px; border-radius: 8px;
      background: rgba(20, 20, 20, 0.88); color: #fff;
      font: 500 12px/1 system-ui, sans-serif;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
    }
    @media (max-width: 802px) { .rs-dsw { bottom: calc(var(--rs-callbar-h, 56px) + 10px); } }
    .rs-dsw__label { opacity: 0.7; margin-right: 4px; }
    .rs-dsw__btn {
      width: 26px; height: 26px; border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 5px;
      background: transparent; color: #fff; font: inherit; cursor: pointer;
    }
    .rs-dsw__btn.is-active { background: #fff; color: #111; }
    .rs-dsw__name { margin-left: 6px; opacity: 0.85; }
    @media (max-width: 480px) { .rs-dsw__name { display: none; } }
  `],
})
export class DesignSwitcherComponent implements OnInit {
  readonly designs = DESIGNS;
  current: string = DESIGNS[0].id;
  ready = false;

  constructor(@Inject(DOCUMENT) private document: Document, @Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const fromUrl = new URLSearchParams(this.document.location.search).get('design');
    const stored = this.read();
    const initial = this.valid(fromUrl) ? fromUrl! : this.valid(stored) ? stored! : this.document.documentElement.dataset['design'];
    this.select(initial && this.valid(initial) ? initial : DESIGNS[0].id);
    this.ready = true;
  }

  get name(): string {
    return DESIGNS.find((d) => d.id === this.current)?.name ?? '';
  }

  select(id: string): void {
    this.current = id;
    this.document.documentElement.dataset['design'] = id;
    try { localStorage.setItem(STORAGE_KEY, id); } catch { /* private mode */ }
  }

  private read(): string | null {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }

  private valid(id: string | null | undefined): boolean {
    return !!id && DESIGNS.some((d) => d.id === id);
  }
}
