---
name: new-value
description: Methodology and procedures for adding or modifying unified Atom/Particle Values in the VALUE_RULES registry of NeoHyperAxes
---

# /new_value

Operating guide for adding, modifying, or refactoring values in `src/app/data/values.ts`.

## Core Principles

1. **Unified Atom and Particle Registry:**
   Every entry in `VALUE_RULES` composes 1 starter Atom or 2..3 compatible cross-axis Atoms via `atomIds` (`buildValueRule()` automatically derives `conditions` and `axisRefs` from `ATOM_MAP`). Never introduce a separate Type 1 / Type 2 system or UI classification.
2. **Core `-ism` Naming, Verbatim NBV Casing, and Pure Core Prose:**
   - Every core Value `name` and `contexts[].name` in `src/app/data/values.ts` MUST end in `ism` with `id === 'val-' + toSlug(name)`.
   - Merged NeoBetterValues Values (`source: 'nbv'` in `src/app/data/nbv-value-translations.ts`) preserve exact display-name casing from `TRANSLATIONS.en.values` while keeping key-stable IDs (`val-${slugify(key)}`).
   - Every `summary` and `contexts[].summary` (core and NBV) MUST begin with `"A "` or `"An "` in one continuous Pure Core paragraph moving logically from premise to stance and aim, with zero em dashes, preserving NBV factual attributions and works.
3. **Multi-Category Projections (`contexts`):**
   Values spanning multiple disciplinary domains should declare `contexts` entries allowing category-specific `{name, summary}` adaptation resolved at display time via `resolveValueContext(rule, category)`.
4. **Graph Compatibility, Palette, and Emblems:**
   Never combine Atoms linked via `incompatibleWith`. Ensure every Value ID registers cleanly in `VALUE_COLORS` (`src/app/data/palette.ts`) and `VALUE_EMBLEMS` (`src/app/data/emblems.ts`, optionally refined via `VALUE_GLYPH_OVERRIDES`).

## Verification Checklist

```bash
# Verify references across Atom/Value/scoring tests
grep -rnE '<VALUE_ID>' src/

# Run full dataset and graph validation tests
npm test -- --watch=false
```
