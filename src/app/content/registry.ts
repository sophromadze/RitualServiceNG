import { LocalizedHub, LocalizedPage } from './types';

/**
 * Content of every page, keyed by the page id from data/site-structure.ts.
 * One file per page in content/pages/ and content/hubs/.
 */
export const PAGE_CONTENT: Record<string, LocalizedPage> = {};

export const HUB_CONTENT: Record<string, LocalizedHub> = {};
