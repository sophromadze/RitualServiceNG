#!/usr/bin/env node
/**
 * Branches-map placeholder: Google Maps Static API URLs, signed at build time
 * (runs before every build/serve/test: prebuild / prestart / pretest).
 *
 *   node scripts/generate-static-map.mjs
 *
 * Writes src/app/data/static-map.generated.ts (git-ignored): one mobile and
 * one desktop URL per language, all three branches as red markers on a dark
 * style close to Serene Dark. The image itself is NEVER downloaded, cached or
 * committed (Google's terms): the browser loads it from Google at runtime.
 *
 * Signing (https://developers.google.com/maps/documentation/maps-static/digital-signature):
 * HMAC-SHA1 over "<path>?<query>" with the URL-safe base64 secret
 * MAPS_URL_SIGNING_SECRET, taken from the environment or from .env. The secret
 * is only held in memory here: it is never written, printed or put in a URL
 * (only the derived signature is). Without it the build still succeeds with
 * unsigned URLs and a warning.
 *
 * Inputs: branch coordinates from src/app/data/locations.ts (`lat: x, lng: y`
 * lines of the LOCATIONS entries), API key from src/app/data/site-config.ts
 * (must equal the key in src/index.html).
 */
import { createHmac } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const outFile = join(root, 'src', 'app', 'data', 'static-map.generated.ts');

// ---- inputs ------------------------------------------------------------------
const locationsSrc = read('src', 'app', 'data', 'locations.ts');
const listSrc = locationsSrc.slice(locationsSrc.indexOf('export const LOCATIONS'), locationsSrc.indexOf('export const MAP_CENTER'));
const points = [...listSrc.matchAll(/lat: ([\d.-]+), lng: ([\d.-]+)/g)].map((m) => ({ lat: Number(m[1]), lng: Number(m[2]) }));
if (points.length !== 3) throw new Error(`generate-static-map: expected 3 branch coordinates in locations.ts, found ${points.length}`);

const apiKey = read('src', 'app', 'data', 'site-config.ts').match(/maps: \{ apiKey: '([^']+)' \}/)?.[1];
if (!apiKey) throw new Error('generate-static-map: SITE.maps.apiKey not found in site-config.ts');
const indexKey = read('src', 'index.html').match(/\bkey: "([^"]+)"/)?.[1];
if (indexKey !== apiKey) throw new Error('generate-static-map: the Maps key in src/index.html differs from SITE.maps.apiKey (site-config.ts)');

function signingSecret() {
  if (process.env.MAPS_URL_SIGNING_SECRET) return process.env.MAPS_URL_SIGNING_SECRET.trim();
  const envFile = join(root, '.env');
  if (!existsSync(envFile)) return null;
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?MAPS_URL_SIGNING_SECRET\s*=\s*(.*)\s*$/);
    if (m) return m[1].replace(/^(['"])(.*)\1$/, '$2').trim() || null;
  }
  return null;
}
const secret = signingSecret();

// ---- map ---------------------------------------------------------------------
const MARKER = '0xD32F2F'; // --rs-branch
/**
 * Request sizes (CSS px; scale=2 doubles the pixels). The facade box has a
 * fixed height (600px desktop, 420px phones) and the image is object-fit:
 * cover, so its aspect ratio never moves the layout. `fit` = share of the
 * image width/height the markers must stay within after the cover crop:
 * desktop boxes are ~4:3 like the image; phone boxes run from 288x420 (320px
 * screens) to ~750x420 (768px tablets), which crops the sides or the top and
 * bottom of a 400x420 image.
 */
const SIZES = {
  mobile: { w: 400, h: 420, fit: { w: 0.62, h: 0.5 } },
  desktop: { w: 640, h: 480, fit: { w: 0.8, h: 0.8 } },
};
const LANGUAGE = { ka: 'ka', en: 'en', ru: 'ru' };

// Serene Dark palette (src/styles/designs/_palette.scss).
const STYLE = [
  'element:geometry|color:0x1b1c1f',
  'element:labels.icon|visibility:off',
  'element:labels.text.fill|color:0xa49e93',
  'element:labels.text.stroke|color:0x141517',
  'feature:administrative|element:geometry.stroke|color:0x4a4c52',
  'feature:administrative.land_parcel|visibility:off',
  'feature:administrative.locality|element:labels.text.fill|color:0xd8d3c9',
  'feature:landscape.man_made|element:geometry|color:0x202124',
  'feature:poi|visibility:off',
  'feature:poi.park|visibility:simplified',
  'feature:poi.park|element:geometry|color:0x1c211d',
  'feature:poi.park|element:labels|visibility:off',
  'feature:road|element:geometry|color:0x2c2e33',
  'feature:road|element:labels.text.fill|color:0x8a857c',
  'feature:road.arterial|element:geometry|color:0x34363b',
  'feature:road.highway|element:geometry|color:0x4a4c52',
  'feature:road.highway|element:labels.text.fill|color:0xc4a46c',
  'feature:road.local|element:labels|visibility:off',
  'feature:transit|visibility:off',
  'feature:water|element:geometry|color:0x0e0f10',
  'feature:water|element:labels.text.fill|color:0x4a4c52',
];

// Web Mercator, as a fraction of the world (0..1).
const mx = (lng) => (lng + 180) / 360;
const my = (lat) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
};
const unmy = (y) => (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI;

/** Centre (midpoint in projected space) and the largest zoom that keeps every marker inside `fit`. */
function view({ w, h, fit }) {
  const xs = points.map((p) => mx(p.lng));
  const ys = points.map((p) => my(p.lat));
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const zoomFor = (span, px) => Math.log2(px / (span * 256));
  const zoom = Math.max(1, Math.min(18, Math.floor(Math.min(zoomFor(x1 - x0, w * fit.w), zoomFor(y1 - y0, h * fit.h)))));
  const lat = unmy((y0 + y1) / 2);
  const lng = (x0 + x1) / 2 * 360 - 180;
  return { center: `${lat.toFixed(6)},${lng.toFixed(6)}`, zoom };
}

/** Only characters browsers send unchanged, so the signed bytes are the requested bytes. */
const enc = (v) => encodeURIComponent(v).replace(/%2C/g, ',').replace(/%3A/g, ':');

function url(size, lang) {
  const { center, zoom } = view(size);
  const params = [
    ['center', center],
    ['zoom', zoom],
    ['size', `${size.w}x${size.h}`],
    ['scale', 2],
    ['maptype', 'roadmap'],
    ['language', LANGUAGE[lang]],
    ['region', 'GE'],
    ['format', 'png'],
    ['markers', [`color:${MARKER}`, ...points.map((p) => `${p.lat},${p.lng}`)].join('|')],
    ...STYLE.map((s) => ['style', s]),
    ['key', apiKey],
  ];
  const pathAndQuery = `/maps/api/staticmap?${params.map(([k, v]) => `${k}=${enc(String(v))}`).join('&')}`;
  if (!secret) return `https://maps.googleapis.com${pathAndQuery}`;
  const key = Buffer.from(secret.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const signature = createHmac('sha1', key).update(pathAndQuery).digest('base64').replace(/\+/g, '-').replace(/\//g, '_');
  return `https://maps.googleapis.com${pathAndQuery}&signature=${signature}`;
}

const out = {};
for (const lang of Object.keys(LANGUAGE)) {
  out[lang] = { mobile: url(SIZES.mobile, lang), desktop: url(SIZES.desktop, lang) };
  for (const u of Object.values(out[lang])) if (u.length > 8192) throw new Error('generate-static-map: URL over 8192 characters');
}

const ts = `// GENERATED by scripts/generate-static-map.mjs - do not edit, not committed.
// Google Maps Static API URLs for the branches-map placeholder (signed: ${!!secret}).
import { Lang } from './site-config';

export const STATIC_MAP_SIZE = ${JSON.stringify({ mobile: { w: SIZES.mobile.w, h: SIZES.mobile.h }, desktop: { w: SIZES.desktop.w, h: SIZES.desktop.h } })};

export const STATIC_MAP: Record<Lang, { mobile: string; desktop: string }> = ${JSON.stringify(out, null, 2)};
`;
const prev = existsSync(outFile) ? readFileSync(outFile, 'utf8') : '';
if (prev !== ts) writeFileSync(outFile, ts);

if (secret) {
  console.log(`static map: ${Object.keys(out).length * 2} signed Static Maps URLs (mobile z${view(SIZES.mobile).zoom}, desktop z${view(SIZES.desktop).zoom})`);
} else {
  console.warn('\n[generate-static-map] WARNING: MAPS_URL_SIGNING_SECRET is not set (environment or .env).');
  console.warn('[generate-static-map] The branches-map placeholder uses UNSIGNED Static Maps URLs; Google may reject them');
  console.warn('[generate-static-map] if the key requires signatures. Add the secret to .env and rebuild.\n');
}
