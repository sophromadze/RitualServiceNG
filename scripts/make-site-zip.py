"""Pack the production build into site.zip (repo root) for upload.

The zip holds the *contents* of dist/ritual-service-ng/browser/ at its root
(index.html, .htaccess, en/, ru/, ...), every file including dotfiles, with
forward-slash paths. It is written to a temp file and only replaces site.zip
once it has been read back and checked: same file list as the build folder,
.htaccess and index.html at the root, every member's CRC good.

Usage (npm run deploy:zip runs the build first):  python scripts/make-site-zip.py
"""
import os
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'dist' / 'ritual-service-ng' / 'browser'
OUT = ROOT / 'site.zip'
TMP = ROOT / 'site.zip.tmp'
REQUIRED = ['index.html', '.htaccess', 'sitemap.xml', 'robots.txt', '404/index.html']


def fail(msg: str) -> None:
    TMP.unlink(missing_ok=True)
    sys.exit(f'make-site-zip: ERROR: {msg}')


def main() -> None:
    if not SRC.is_dir():
        fail(f'{SRC} not found - run the production build first (npm run build)')

    files = sorted(p for p in SRC.rglob('*') if p.is_file())
    names = [p.relative_to(SRC).as_posix() for p in files]
    missing = [n for n in REQUIRED if n not in names]
    if missing:
        fail(f'build output is missing {", ".join(missing)}')

    TMP.unlink(missing_ok=True)
    with zipfile.ZipFile(TMP, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for path, name in zip(files, names):
            zf.write(path, arcname=name)

    with zipfile.ZipFile(TMP) as zf:
        bad = zf.testzip()
        if bad:
            fail(f'CRC check failed for {bad}')
        zipped = sorted(i.filename for i in zf.infolist() if not i.is_dir())
    if zipped != sorted(names):
        fail('zip contents differ from the build folder')
    if any('\\' in n or n.startswith('/') or n.startswith('browser/') for n in zipped):
        fail('unexpected path layout in zip')

    os.replace(TMP, OUT)
    size_mb = OUT.stat().st_size / (1024 * 1024)
    print(f'make-site-zip: {OUT.name}: {len(zipped)} files from {SRC.relative_to(ROOT).as_posix()}/, {size_mb:.1f} MiB, checks passed.')


if __name__ == '__main__':
    main()
