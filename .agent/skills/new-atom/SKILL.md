---
name: new-atom
description: Methodology and procedures for adding or modifying Atoms in the ATOMS registry of NeoHyperAxes
---

# /new_atom

Operating guide for adding, modifying, or refactoring starter Atoms in `src/app/data/atoms.ts`.

## Core Constraints

1. **Concrete Answer Grounding:**
   Every `AtomDef` triggers strictly from exact question option IDs (`conditions.questionId` and `conditions.optionIds`), never from aggregated axis averages.
2. **Core `-ism` Naming, Verbatim NBV Casing, and Pure Core Prose:**
   - Every core starter Atom `name` in `src/app/data/atoms.ts` MUST end in `ism` with `id === 'atom-' + toSlug(name)`.
   - Merged NeoBetterValues Atoms (`source: 'nbv'` in `src/app/data/nbv-value-translations.ts`) preserve exact display-name casing from `TRANSLATIONS.en.values` while keeping key-stable IDs (`atom-${slugify(key)}`).
   - Every `summary` (core and NBV) MUST be one continuous Pure Core paragraph beginning with `"A "` or `"An "` with zero em dashes, moving from premise to stance and aim; NBV entries preserve factual attributions, works, and dates.
3. **Symmetric Graph Relations:**
   - Any pair listed in `incompatibleWith` MUST be declared symmetrically on both Atoms.
   - All IDs in `incompatibleWith` and `synthesizes` must resolve to existing IDs in `ATOM_MAP`.
4. **Palette and Emblem Registration:**
   `src/app/data/palette.ts` computes `ATOM_COLORS` dynamically from `ATOMS`, and `src/app/data/emblems.ts` assigns each core Atom a glyph in `ATOM_GLYPH_MAP` (merged NeoBetterValues Atoms use `iconKey` or `nbv_na.svg`, validated by `validateEmblemRegistry()`).

## Verification Checklist

```bash
# Check existing Atom references and particle consumers
grep -rnE '<ATOM_ID>' src/

# Run full graph integrity and unit tests (including validateAtomParticleGraph())
npm test -- --watch=false
```
