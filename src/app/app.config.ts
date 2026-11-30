import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions, withInMemoryScrolling, UrlSerializer } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { routes } from './app.routes';
import { TrailingSlashUrlSerializer } from './shared/trailing-slash-url-serializer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withViewTransitions(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })
    ),
    // Keep the trailing-slash URL form that the live site / Search Console use.
    { provide: UrlSerializer, useClass: TrailingSlashUrlSerializer },
    // Reuse the prerendered DOM instead of re-rendering it; replay clicks that
    // happen before hydration finishes (e.g. on the call buttons).
    provideClientHydration(withEventReplay()),
  ]
};
