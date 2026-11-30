import { Route, Routes } from '@angular/router';
import { Type } from '@angular/core';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { LocationsComponent } from './pages/locations/locations.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ContentPageComponent } from './pages/content-page/content-page.component';
import { SectionHubComponent } from './pages/section-hub/section-hub.component';
import { ServiceDetailComponent } from './pages/service-detail/service-detail.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { Lang, LANGS } from './data/site-config';
import { PAGES, PageKind, PageNode } from './data/site-structure';

/**
 * Routes are generated from data/site-structure.ts: every page in every
 * language (ka without prefix, /en, /ru). Route data: { pageId, lang }.
 */

const COMPONENT: Record<PageKind, Type<unknown>> = {
  home: HomeComponent,
  hub: SectionHubComponent,
  content: ContentPageComponent,
  about: AboutComponent,
  locations: LocationsComponent,
};

/** Pages still rendered by their previous component (migrated in later phases). */
const NOT_MIGRATED: Record<string, Route['data'] & { component: Type<unknown> }> = {
  'cemetery-decoration': { component: ServiceDetailComponent, service: 'cemetery-decoration' },
  'grave-preparation': { component: ServiceDetailComponent, service: 'grave-preparation' },
  'grave-stones': { component: ServiceDetailComponent, service: 'grave-stones' },
  'metal-letters': { component: ServiceDetailComponent, service: 'metal-letters' },
  'cemetery-accessories': { component: ProductDetailComponent, product: 'cemetery_accessories' },
};

/** Old pages kept alive until the redirect phase. */
const OLD_PAGES: { path: string; component: Type<unknown>; data: Record<string, string> }[] = [
  { path: 'services/hearse', component: ServiceDetailComponent, data: { service: 'hearse' } },
  { path: 'services/embalming-dressing', component: ServiceDetailComponent, data: { service: 'embalming-dressing' } },
  { path: 'services/microbus', component: ServiceDetailComponent, data: { service: 'microbus' } },
  { path: 'products/shrouds', component: ProductDetailComponent, data: { product: 'shrouds' } },
  { path: 'products/refrigeration', component: ProductDetailComponent, data: { product: 'refrigeration' } },
];

/**
 * Georgian route data that the home and locations components have always
 * read for their <title>/description (kept unchanged, see seo-baseline.json).
 */
const KA_ROUTE_SEO: Record<string, Record<string, string>> = {
  home: {
    title: 'დამკრძალავი ბიურო - Ritual Service',
    description: 'რიტუალ სერვისი - პროფესიონალური დამკრძალავი ბიურო. ბალზამირება, კატაფალკა, ქვაზე ხატვა, გადასვენება. სარიტუალო მომსახურება 24/7.',
    keywords: 'დამკრძალავი ბიურო, სარიტუალო სახლი, ბალზამირება, კატაფალკა, ქვაზე ხატვა, გადასვენება, damkrdzalavi biuro, მიცვალებულის ჩაცმა',
  },
  locations: {
    title: 'ფილიალები - თბილისის ფილიალები | რიტუალ სერვისი',
    description: 'რიტუალ სერვისის ფილიალები თბილისში: გლდანი, დიღომი, ჯიქია. ადვილად მისაწვდომი ლოკაციები.',
    keywords: 'ფილიალები, თბილისის ფილიალები, გლდანი, დიღომი, ჯიქია, დამკრძალავი ბიურო ადგილმდებარეობა',
  },
};

function pageRoute(page: PageNode, lang: Lang): Route {
  const path = page.path.replace(/^\//, '');
  const legacy = NOT_MIGRATED[page.id];
  if (legacy) {
    const { component, ...data } = legacy;
    return { path, component, data: { ...data, pageId: page.id, lang } };
  }
  const seo = lang === 'ka' ? KA_ROUTE_SEO[page.id] : undefined;
  return { path, component: COMPONENT[page.kind], data: { ...seo, pageId: page.id, lang } };
}

function languageRoutes(lang: Lang): Routes {
  return [
    ...PAGES.map((p) => pageRoute(p, lang)),
    ...OLD_PAGES.map((o) => ({ path: o.path, component: o.component, data: { ...o.data, lang } })),
    // Prerendered localized 404 pages (/en/404/, /ru/404/); /404/ is below.
    ...(lang === 'ka' ? [] : [{ path: '404', component: NotFoundComponent }]),
  ];
}

export const routes: Routes = [
  // Georgian (default) - no prefix
  { path: '', children: languageRoutes('ka') },

  // Legacy /ka route - redirect to root for Georgian
  { path: 'ka', redirectTo: '', pathMatch: 'full' },

  ...LANGS.filter((l) => l !== 'ka').map((lang) => ({ path: lang, children: languageRoutes(lang) })),

  // 404 page (prerendered at /404/, /en/404/, /ru/404/ and served by the web
  // server for unknown URLs). Unknown client-side routes render it too instead
  // of silently redirecting to the home page (that produced soft 404s).
  { path: '404', component: NotFoundComponent },
  { path: '**', component: NotFoundComponent },
];
