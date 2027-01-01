#!/usr/bin/env python3
"""Creates missing NeoBetterValues value icons in public/icons.

Usage: python3 scripts/sync-nbv-icons.py <path-to-NeoBetterValues>
Needs Pillow and rsvg-convert. Run sync-nbv.mjs afterwards to register the files.
"""
import io
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image

SVG = 'http://www.w3.org/2000/svg'
ALLOWED_TAGS = {'svg', 'g', 'defs', 'clipPath', 'circle', 'ellipse', 'path', 'polygon', 'rect'}
ALLOWED_ATTRS = {
    'viewBox', 'width', 'height', 'role', 'aria-label', 'id', 'transform', 'style', 'fill', 'stroke',
    'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'clip-path', 'clipPathUnits', 'd', 'points',
    'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y',
}
PNG_SIZE = 256


def sanitize(element):
    """Drops everything outside the allowlist, including editor metadata and unused filters."""
    for child in list(element):
        namespace, _, tag = child.tag.rpartition('}')
        if namespace != '{' + SVG or tag not in ALLOWED_TAGS:
            element.remove(child)
        else:
            sanitize(child)
    for name, value in list(element.attrib.items()):
        external = re.search(r'url\((?!#)', value)
        if name not in ALLOWED_ATTRS or external:
            del element.attrib[name]


def medallion(source):
    root = ET.parse(source).getroot()
    sanitize(root)
    if root.get('viewBox') == '0 0 264.58333 264.58333':
        return ET.tostring(root, encoding='unicode') + '\n'
    if root.get('viewBox') != '0 0 512 512':
        raise ValueError(f'{source}: unsupported viewBox {root.get("viewBox")}')
    outer = next((c for c in root.iter(f'{{{SVG}}}circle') if c.get('r') == '256'), None)
    ring = outer.get('fill') if outer is not None else '#000000'
    inner = ''.join(ET.tostring(c, encoding='unicode') for c in root)
    inner = inner.replace(f' xmlns="{SVG}"', '').strip()
    label = root.get('aria-label', source.stem.replace('_', ' '))
    return (
        f'<svg xmlns="{SVG}" width="1000" height="1000" viewBox="0 0 264.58333 264.58333" '
        f'role="img" aria-label="{label}">\n'
        f'  <g transform="translate(6.9125 6.9125) scale(0.48976238)">\n    {inner}\n  </g>\n'
        f'  <circle cx="132.29167" cy="132.29167" r="125.37917" fill="none" stroke="{ring}" '
        'stroke-width="5.29167"/>\n</svg>\n'
    )


def raster(source):
    if source.suffix == '.png':
        data = source.read_bytes()
    else:
        data = subprocess.run(
            ['rsvg-convert', '-w', str(PNG_SIZE), '-h', str(PNG_SIZE), str(source)],
            check=True,
            capture_output=True,
        ).stdout
    return Image.open(io.BytesIO(data)).convert('RGBA').resize((PNG_SIZE, PNG_SIZE), Image.LANCZOS)


def needs_raster(source):
    return source.suffix == '.png' or '<image' in source.read_text(encoding='utf-8')


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    upstream = {
        p.stem: p for p in sorted(Path(sys.argv[1], 'icons').glob('*/*')) if p.suffix in {'.svg', '.png'}
    }
    data = Path('src/app/data/nbv-data.ts').read_text(encoding='utf-8')
    block = data.split('const NBV_VALUE_TUPLES', 1)[1].split('\n];', 1)[0]
    core = ''.join(Path(f'src/app/data/{n}.ts').read_text(encoding='utf-8') for n in ('atoms', 'values'))
    created, missing = 0, []
    for key, icon_key in re.findall(r"\['(\w+)', \d+(?:, '(\w+)')?\]", block):
        name = icon_key or f'nbv_{key.lower()}'
        if any(Path('public/icons', name + ext).exists() for ext in ('.svg', '.png')):
            continue
        # Core entries keep their own emblem, so an upstream icon for them would never be used.
        slug = re.sub(r'[^a-z0-9]+', '-', key.lower()).strip('-')
        if f"id: 'atom-{slug}'" in core and f"id: 'val-{slug}'" in core:
            continue
        source = upstream.get(key)
        if source is None:
            missing.append(key)
        elif needs_raster(source):
            raster(source).save(f'public/icons/{name}.png', optimize=True)
            created += 1
        else:
            Path('public/icons', name + '.svg').write_text(medallion(source), encoding='utf-8')
            created += 1
    print({'created': created, 'missingUpstream': missing})


if __name__ == '__main__':
    ET.register_namespace('', SVG)
    main()
