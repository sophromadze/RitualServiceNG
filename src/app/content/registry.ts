import { LocalizedHub, LocalizedPage } from './types';
import { SERVICES_HUB } from './hubs/services';
import { PRIMARY_RITUAL_SERVICE } from './pages/primary-ritual-service';
import { COFFINS_PAGE } from './pages/coffins';
import { COFFINS_GEORGIAN } from './pages/coffins-georgian';
import { COFFINS_UKRAINIAN } from './pages/coffins-ukrainian';
import { TRANSPORTATION } from './pages/transportation';
import { HALL } from './pages/hall';
import { MOURNING_HALL } from './pages/mourning-hall';
import { LIFTING_MACHINE } from './pages/lifting-machine';
import { CEMETERY_HUB } from './hubs/cemetery-services';
import { CEMETERY_DECORATION } from './pages/cemetery-decoration';
import { GRAVE_PREPARATION } from './pages/grave-preparation';
import { GRAVE_STONES } from './pages/grave-stones';
import { METAL_LETTERS } from './pages/metal-letters';
// TEMP-HIDDEN: sculptures
// import { SCULPTURES } from './pages/sculptures'; // TEMP-HIDDEN: sculptures
// TEMP-HIDDEN: qr-codes - page content is preserved for restoration.
// import { QR_CODES } from './pages/qr-codes'; // TEMP-HIDDEN: qr-codes
import { CEMETERY_ACCESSORIES } from './pages/cemetery-accessories';
import { HAND_CROSS } from './pages/hand-cross';
import { CEMETERY_CROSS } from './pages/cemetery-cross';
import { EMBALMING_DRESSING } from './pages/embalming-dressing';
import { SHROUDS } from './pages/shrouds';
import { REFRIGERATION } from './pages/refrigeration';
import { HEARSE } from './pages/hearse';
import { MICROBUS } from './pages/microbus';
import { PRICES_PAGE } from './pages/prices';

/**
 * Content of every page, keyed by the page id from data/site-structure.ts.
 * One file per page in content/pages/ and content/hubs/.
 */
export const PAGE_CONTENT: Record<string, LocalizedPage> = {
  'primary-ritual-service': PRIMARY_RITUAL_SERVICE,
  'embalming-dressing': EMBALMING_DRESSING,
  'hand-cross': HAND_CROSS,
  shrouds: SHROUDS,
  refrigeration: REFRIGERATION,
  hearse: HEARSE,
  microbus: MICROBUS,
  coffins: COFFINS_PAGE,
  'coffins-georgian': COFFINS_GEORGIAN,
  'coffins-ukrainian': COFFINS_UKRAINIAN,
  transportation: TRANSPORTATION,
  hall: HALL,
  'mourning-hall': MOURNING_HALL,
  'lifting-machine': LIFTING_MACHINE,
  'cemetery-decoration': CEMETERY_DECORATION,
  'grave-preparation': GRAVE_PREPARATION,
  'grave-stones': GRAVE_STONES,
  'metal-letters': METAL_LETTERS,
  // sculptures: SCULPTURES, // TEMP-HIDDEN: sculptures
  // 'qr-codes': QR_CODES, // TEMP-HIDDEN: qr-codes
  'cemetery-accessories': CEMETERY_ACCESSORIES,
  'cemetery-cross': CEMETERY_CROSS,
  prices: PRICES_PAGE,
};

export const HUB_CONTENT: Record<string, LocalizedHub> = {
  services: SERVICES_HUB,
  'cemetery-services': CEMETERY_HUB,
};
