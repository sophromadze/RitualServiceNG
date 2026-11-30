import { LocalizedHub, LocalizedPage } from './types';
import { SERVICES_HUB } from './hubs/services';
import { PRODUCTS_HUB } from './hubs/products';
import { PRIMARY_RITUAL_SERVICE } from './pages/primary-ritual-service';
import { COFFINS_PAGE } from './pages/coffins';
import { TRANSPORTATION } from './pages/transportation';
import { HALL } from './pages/hall';
import { MOURNING_HALL } from './pages/mourning-hall';
import { LIFTING_MACHINE } from './pages/lifting-machine';

/**
 * Content of every page, keyed by the page id from data/site-structure.ts.
 * One file per page in content/pages/ and content/hubs/.
 */
export const PAGE_CONTENT: Record<string, LocalizedPage> = {
  'primary-ritual-service': PRIMARY_RITUAL_SERVICE,
  coffins: COFFINS_PAGE,
  transportation: TRANSPORTATION,
  hall: HALL,
  'mourning-hall': MOURNING_HALL,
  'lifting-machine': LIFTING_MACHINE,
};

export const HUB_CONTENT: Record<string, LocalizedHub> = {
  services: SERVICES_HUB,
  products: PRODUCTS_HUB,
};
