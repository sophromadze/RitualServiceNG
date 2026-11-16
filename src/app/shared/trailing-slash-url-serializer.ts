import { DefaultUrlSerializer, UrlTree } from '@angular/router';

/**
 * The live site (Apache + prerendered directories) serves every page at a
 * trailing-slash URL, e.g. /services/grave-stones/ - that is what Search
 * Console has indexed. Angular's default serializer drops the slash, which
 * made every routerLink href point at a URL that 301-redirects and made the
 * router rewrite the address bar to the non-slash form after load.
 *
 * This serializer keeps the route matching unchanged (the slash is stripped
 * before parsing) and appends it when serializing, so hrefs, the address bar
 * and router.url all use the canonical trailing-slash form.
 */
export class TrailingSlashUrlSerializer extends DefaultUrlSerializer {
  override parse(url: string): UrlTree {
    return super.parse(stripTrailingSlash(url));
  }

  override serialize(tree: UrlTree): string {
    return addTrailingSlash(super.serialize(tree));
  }
}

function splitUrl(url: string): [string, string] {
  const i = url.search(/[?#]/);
  return i === -1 ? [url, ''] : [url.slice(0, i), url.slice(i)];
}

export function stripTrailingSlash(url: string): string {
  const [path, rest] = splitUrl(url);
  if (path.length > 1 && path.endsWith('/')) {
    return path.replace(/\/+$/, '') + rest;
  }
  return url;
}

export function addTrailingSlash(url: string): string {
  const [path, rest] = splitUrl(url);
  if (path === '' || path.endsWith('/')) return url;
  // leave file-like paths (e.g. /sitemap.xml) and auxiliary outlets alone
  if (/\.[a-z0-9]+$/i.test(path) || path.includes('(')) return url;
  return `${path}/${rest}`;
}
