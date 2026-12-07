#!/usr/bin/env node
/**
 * Responsive image variants (runs before every build: `prebuild` in package.json).
 *
 *   node scripts/generate-images.mjs            # incremental
 *   node scripts/generate-images.mjs --force    # re-encode everything
 *
 * Every raster image under public/images (jpg/jpeg/png/gif/webp; favicons and
 * the generated folders excluded) gets AVIF + WebP variants at
 * 400/640/800/1200/1600 px wide, never upscaled: widths above the original are
 * skipped and the original width is the top size when it is below 1600.
 *
 *   public/images/r/<name>-<width>.<hash>.(avif|webp)
 *
 * <hash> is a short hash of the original's bytes + the encoder settings, so a
 * replaced photo gets new URLs and the variants can be cached forever
 * (`immutable` in .htaccess). The originals are never modified.
 *
 * - photos: WebP q78, AVIF q55; images with real transparency (cutout PNGs)
 *   keep their alpha channel in both formats (sharp resizes with premultiplied
 *   alpha, so edges get no dark halo).
 * - auto-rotated by EXIF orientation, then all metadata is stripped (sharp
 *   writes none unless asked to).
 * - incremental: a variant whose hashed file exists is skipped; variants of
 *   removed/replaced originals are deleted.
 * - og: every page header image named in src/app/content gets a 1200x630 JPEG
 *   (public/images/og/<name>.<hash>.jpg) for og:image / twitter:image.
 *
 * Writes src/app/shared/image-manifest.ts (name, hash, intrinsic w/h, widths,
 * alpha, og), which the templates use to build <picture> srcsets, width/height
 * and the LCP preload.
 */
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync, statSync, unlinkSync } from 'node:fs';
import { join, dirname, basename, extname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { availableParallelism } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imgDir = join(root, 'public', 'images');
const outDir = join(imgDir, 'r');
const ogDir = join(imgDir, 'og');
const manifestFile = join(root, 'src', 'app', 'shared', 'image-manifest.ts');
const FORCE = process.argv.includes('--force');

const WIDTHS = [400, 640, 800, 1200, 1600];
const WEBP = { quality: 78, alphaQuality: 90, effort: 5, smartSubsample: true };
const AVIF = { quality: 55, effort: 5, chromaSubsampling: '4:2:0' };
const OG = { width: 1200, height: 630, quality: 82, background: '#f5f4f1' };
/** Changing an encoder setting changes every hash, so cached URLs never go stale. */
const SETTINGS = JSON.stringify({ v: 2, WIDTHS, WEBP, AVIF, OG });

/** Not content images: favicons / touch icons / the default og logo stay as they are. */
const EXCLUDE = new Set(['logo16.png', 'logo32.png', 'logo180.png', 'logo300.png']);
const GENERATED_DIRS = new Set(['r', 'og']);
const RASTER = /\.(jpe?g|png|gif|webp)$/i;

mkdirSync(outDir, { recursive: true });
mkdirSync(ogDir, { recursive: true });

// memento.svg (1.68 MB raster-in-SVG) -> 68x68 webp (2x of the 34px render
// size); only when the SVG changed.
{
  const svg = join(imgDir, 'memento.svg');
  const webp = join(imgDir, 'memento.webp');
  if (existsSync(svg) && (!existsSync(webp) || statSync(webp).mtimeMs < statSync(svg).mtimeMs)) {
    await sharp(svg, { density: 72 }).resize(68, 68).webp({ quality: 85 }).toFile(webp);
    console.log('memento.webp written');
  }
}

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = join(dir, d.name);
  if (d.isDirectory()) return dir === imgDir && GENERATED_DIRS.has(d.name) ? [] : walk(p);
  return RASTER.test(d.name) && !EXCLUDE.has(d.name) ? [p] : [];
});
const sources = walk(imgDir).sort();

// Page header images (og:image candidates): `image: '/images/...'` in the page content.
const contentDir = join(root, 'src', 'app', 'content');
const ogSources = new Set(
  walkTs(contentDir).flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/\bimage:\s*'(\/images\/[^']+)'/g)].map((m) => m[1])),
);
function walkTs(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    return d.isDirectory() ? walkTs(p) : d.name.endsWith('.ts') ? [p] : [];
  });
}

const manifest = {};
const keep = new Set();
const names = new Map();
const jobs = [];
let encoded = 0;

for (const src of sources) {
  const url = '/' + relative(join(root, 'public'), src).split(sep).join('/');
  const name = basename(src, extname(src));
  if (names.has(name)) throw new Error(`variant name clash: ${url} and ${names.get(name)} (rename one)`);
  names.set(name, url);

  const bytes = readFileSync(src);
  const hash = createHash('sha256').update(bytes).update(SETTINGS).digest('hex').slice(0, 8);
  const meta = await sharp(bytes).metadata();
  // EXIF orientations 5-8 swap width and height once rotated.
  const rotated = (meta.orientation ?? 1) >= 5;
  const w = rotated ? meta.height : meta.width;
  const h = rotated ? meta.width : meta.height;
  const alpha = !!meta.hasAlpha && !(await sharp(bytes).stats()).isOpaque;
  const widths = [...new Set([...WIDTHS.filter((x) => x < w), Math.min(w, WIDTHS.at(-1))])].sort((a, b) => a - b);

  for (const width of widths) {
    for (const format of ['avif', 'webp']) {
      const file = join(outDir, `${name}-${width}.${hash}.${format}`);
      keep.add(file);
      if (!FORCE && existsSync(file)) continue;
      jobs.push(async () => {
        const img = sharp(bytes).rotate().resize({ width, withoutEnlargement: true });
        await (format === 'avif' ? img.avif(AVIF) : img.webp(WEBP)).toFile(file);
        encoded++;
      });
    }
  }

  let og;
  if (ogSources.has(url)) {
    og = `/images/og/${name}.${hash}.jpg`;
    const file = join(ogDir, `${name}.${hash}.jpg`);
    keep.add(file);
    if (FORCE || !existsSync(file)) {
      jobs.push(async () => {
        const img = sharp(bytes).rotate();
        // Cutouts: whole object on a light background; photos: centred crop.
        const resized = alpha
          ? img.resize(OG.width, OG.height, { fit: 'contain', background: OG.background }).flatten({ background: OG.background })
          : img.resize(OG.width, OG.height, { fit: 'cover', position: 'attention' });
        await resized.jpeg({ quality: OG.quality, mozjpeg: true }).toFile(file);
        encoded++;
      });
    }
  }

  manifest[url] = { name, hash, w, h, widths, ...(alpha ? { alpha: true } : {}), ...(og ? { og } : {}) };
}

// Encode with a small pool (sharp is multi-threaded itself).
const pool = Math.max(2, Math.min(4, Math.floor(availableParallelism() / 2)));
let next = 0;
await Promise.all(Array.from({ length: pool }, async () => {
  while (next < jobs.length) await jobs[next++]();
}));

// Variants of removed or replaced originals (and the old unhashed names).
let removed = 0;
for (const dir of [outDir, ogDir]) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (!keep.has(p)) { unlinkSync(p); removed++; }
  }
}

const ts = `// AUTO-GENERATED by scripts/generate-images.mjs - do not edit by hand.
export interface ImageEntry {
  /** variant base name: /images/r/<name>-<width>.<hash>.<avif|webp> */
  name: string;
  /** short hash of the original + encoder settings (cache busting) */
  hash: string;
  /** intrinsic size of the (EXIF-rotated) original */
  w: number;
  h: number;
  /** generated widths, ascending */
  widths: number[];
  /** has real transparency (cutout) */
  alpha?: boolean;
  /** 1200x630 JPEG for og:image (page header images only) */
  og?: string;
}

export const IMAGE_MANIFEST: Record<string, ImageEntry> = ${JSON.stringify(manifest, null, 2)};
`;
const old = existsSync(manifestFile) ? readFileSync(manifestFile, 'utf8') : '';
if (old !== ts) writeFileSync(manifestFile, ts);

console.log(`images: ${sources.length} originals, ${encoded} files encoded, ${removed} stale removed${old !== ts ? ', manifest updated' : ''}`);
