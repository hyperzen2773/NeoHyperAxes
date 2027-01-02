---
name: emblem-style
description: NeoBetterValues circular medallion SVG standard and unified rendering rules for all emblems in public/icons/.
---

# NeoBetterValues Medallion Standard

All SVG emblems in `public/icons/` (both `nbv_*.svg` and wrapped Wikimedia historical icons) share one circular medallion geometry and full-bleed rendering pipeline.

## 1. SVG Canvas and Ring Geometry

Every emblem SVG in `public/icons/` MUST conform to these exact measurements:

- **Canvas `viewBox`**: `viewBox="0 0 264.58333 264.58333"` (1000x1000 px equivalent at 96 dpi in mm).
- **Outer Disc**: `<circle cx="132.29167" cy="132.29167" r="125.37917" ... />` (94.77% diameter, leaving ~2.6% breathing margin around the disc).
- **Outer Ring Stroke**: `5.29167` (exact 2% of canvas width, equivalent to 20 px on a 1000 px canvas).
  - Original Inkscape `nbv_*.svg` files encode this via inline CSS (`style="...stroke-width:5.29167..."`).
  - Wrapped Wikimedia SVGs encode this via XML attribute (`stroke-width="5.29167"`).

Exception: upstream NeoBetterValues artwork supplied as PNG, or as SVG with an embedded image, is stored as a transparent 256 px `nbv_*.png` without redrawing. `scripts/sync-nbv-icons.py` creates both formats.

## 2. Color and Contrast Formula

- **Flat saturated fills**: Prefer solid fills over gradients (54/66 original NBV badges use zero gradients).
- **2 to 3 high-contrast tones per medallion**:
  1. Saturated ideological background disc.
  2. Contrasting outer ring (white, charcoal, gold, or primary accent).
  3. Bold solid silhouette foreground.
- **Avoid wireframe clutter**: Keep original NBV silhouettes compact (typically 2 to 7 primitives).

## 3. Wrapping External Historical SVGs

When adding or updating a Wikimedia Commons SVG:

1. Preserve the authentic historical vector paths unmodified inside a `<g>` transform group.
2. Wrap the group in the NBV canvas (`viewBox="0 0 264.58333 264.58333"`), outer disc (`r="125.37917"`), and outer ring (`stroke-width="5.29167"`).
3. For centered symbols, scale and center the authentic path inside the inner disc at ~64% to 73% width (`168` to `194` units wide).
4. For flags (such as `anarchist_flag.svg` and `europe_flag.svg`), clip the flag geometry to the inner disc using `<clipPath>` so the flag fills edge to edge inside the ring.

## 4. Registry and Unified Rendering Rules

- **`src/app/data/emblems.ts`**: Every glyph entry sets `tone: 'full'` and `backdropHex: 'transparent'`. Keep `style: 'nbv' | 'wikimedia'` strictly for source provenance and credits (`ICON_CREDITS.md`), never for visual branching. NeoBetterValues entries without an exact matching SVG resolve to `nbv_na` (`public/icons/nbv_na.svg`).
- **`src/app/components/emblem-icon.ts`**: Render every emblem identically full-bleed inside a circular mask (`rounded-full overflow-hidden`, `w-full h-full object-cover`, transparent background, no conditional border or padding by `style`). Apply `shadow-2xs` only when `size() >= 24`. Group and Axis UI badges use matching circular medallion discs (`rounded-full ring-2 ring-white/90 dark:ring-black/50`).
- **`src/app/services/profile-card-export.ts`**: In `drawMedallionBadge()`, clip to a circle, draw the SVG full-bleed, and stroke a single subtle hairline rim (`rgba(15,16,20,0.12)`, `lineWidth = Math.max(0.75, diameter * 0.03)`). Do not reintroduce dark/white double rims or `backdropHex` fills.

## Original Medallions

`nha_*.svg` files are generated. Edit `scripts/emblem-designs.mjs`, run `node scripts/generate-emblems.mjs`, and never edit the output by hand.

## 5. Verification Command

Run from the workspace root to confirm all SVGs match the medallion standard:

```bash
node -e '
const fs = require("fs"), path = require("path");
const dir = "public/icons";
const files = fs.readdirSync(dir).filter(f => f.endsWith(".svg")).sort();
let bad = [];
for (const f of files) {
  const s = fs.readFileSync(path.join(dir, f), "utf8");
  const open = (s.match(/<svg\b/g) || []).length;
  const close = (s.match(/<\/svg>/g) || []).length;
  const vb = /viewBox="0 0 264\.5833/.test(s);
  const disc = /\br="125\.3\d*"/.test(s);
  const ring = /stroke-width[:=]"?5\.29/.test(s);
  if (open !== close || !vb || !disc || !ring) bad.push({ f, open, close, vb, disc, ring });
}
console.log({ total: files.length, badCount: bad.length, bad });
if (bad.length) process.exit(1);
'
```
