import { Route, Routes } from '@angular/router';
import { Type } from '@angular/core';
import { Lang, LANGS } from './data/site-config';
import { PAGES, PageKind, PageNode, redirectRoutes } from './data/site-structure';

/**
 * Routes are generated from data/site-structure.ts: every page in every
 * language (ka without prefix, /en, /ru). Route data: { pageId, lang }.
 *
 * Every page component is lazy-loaded (own chunk), so the initial bundle only
 * holds the shell (header/footer/services) plus the chunk of the page being
 * opened; prerendered HTML is hydrated once that chunk is in.
 */

type Loader = () => Promise<Type<unknown>>;
const COMPONENT: Record<PageKind, Loader> = {
  home: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  hub: () => import('./pages/section-hub/section-hub.component').then((m) => m.SectionHubComponent),
  content: () => import('./pages/content-page/content-page.component').then((m) => m.ContentPageComponent),
  prices: () => import('./pages/prices/prices.component').then((m) => m.PricesComponent),
  about: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
  locations: () => import('./pages/locations/locations.component').then((m) => m.LocationsComponent),
};
const notFound: Loader = () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent);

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
  const seo = lang === 'ka' ? KA_ROUTE_SEO[page.id] : undefined;
  return { path, loadComponent: COMPONENT[page.kind], data: { ...seo, pageId: page.id, lang } };
}

function languageRoutes(lang: Lang): Routes {
  return [
    ...PAGES.map((p) => pageRoute(p, lang)),
    // Same redirects as the 301s in .htaccess (client-side navigation), with an
    // absolute, language-aware redirectTo. Not prerendered (not in PAGES).
    ...redirectRoutes(lang),
    // Prerendered localized 404 pages (/en/404/, /ru/404/); /404/ is below.
    ...(lang === 'ka' ? [] : [{ path: '404', loadComponent: notFound }]),
  ];
}

export const routes: Routes = [
  // Georgian (default) - no prefix
  { path: '', children: languageRoutes('ka') },

  // Legacy /ka route - redirect to root for Georgian
  { path: 'ka', redirectTo: '/', pathMatch: 'full' },

  ...LANGS.filter((l) => l !== 'ka').map((lang) => ({ path: lang, children: languageRoutes(lang) })),

  // 404 page (prerendered at /404/, /en/404/, /ru/404/ and served by the web
  // server for unknown URLs). Unknown client-side routes render it too instead
  // of silently redirecting to the home page (that produced soft 404s).
  { path: '404', loadComponent: notFound },
  { path: '**', loadComponent: notFound },
];
