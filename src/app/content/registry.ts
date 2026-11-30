import { LocalizedHub, LocalizedPage } from './types';
import { SERVICES_HUB } from './hubs/services';
import { PRODUCTS_HUB } from './hubs/products';
import { PRIMARY_RITUAL_SERVICE } from './pages/primary-ritual-service';
import { COFFINS_PAGE } from './pages/coffins';
import { TRANSPORTATION } from './pages/transportation';
import { HALL } from './pages/hall';
import { MOURNING_HALL } from './pages/mourning-hall';
import { LIFTING_MACHINE } from './pages/lifting-machine';
import { CEMETERY_HUB } from './hubs/cemetery-services';
import { CEMETERY_DECORATION } from './pages/cemetery-decoration';
import { GRAVE_PREPARATION } from './pages/grave-preparation';
import { GRAVE_STONES } from './pages/grave-stones';
import { METAL_LETTERS } from './pages/metal-letters';
import { SCULPTURES } from './pages/sculptures';
import { QR_CODES } from './pages/qr-codes';
import { CEMETERY_ACCESSORIES } from './pages/cemetery-accessories';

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
  'cemetery-decoration': CEMETERY_DECORATION,
  'grave-preparation': GRAVE_PREPARATION,
  'grave-stones': GRAVE_STONES,
  'metal-letters': METAL_LETTERS,
  sculptures: SCULPTURES,
  'qr-codes': QR_CODES,
  'cemetery-accessories': CEMETERY_ACCESSORIES,
};

export const HUB_CONTENT: Record<string, LocalizedHub> = {
  services: SERVICES_HUB,
  products: PRODUCTS_HUB,
  'cemetery-services': CEMETERY_HUB,
};
