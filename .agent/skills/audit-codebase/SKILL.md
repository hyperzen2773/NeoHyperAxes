---
name: audit-codebase
description: Standard operating procedure for verifying architectural consistency, Atom/Particle graph rules, CSS design tokens, and pattern compliance across NeoHyperAxes
---

# /audit_codebase

Standard protocol for auditing code consistency, Atom and Particle graph integrity, naming conventions, CSS tokens, reactive patterns, and regression test suites across NeoHyperAxes.

## Audit Checklist

1. **Naming and Domain Type Consistency:**
   - Use `AxisGroup` and `AXIS_GROUPS` exclusively (no legacy `AxisChapter` or `AXIS_CHAPTERS` remnants in `src/`).
   - Use `cat-ideologies` exclusively (no `cat-profiles` in HTML class bindings or CSS tokens).
   - Use `'No Match Yet'` when no ideology meets criteria thresholds (no `topTradition` or `'Custom Synthesis'`).
   - Use `families` instead of `traditions`.

2. **Atom, Value, Ideology, and Emblem Invariants:**
   - Do NOT enforce fixed entity counts, forced `-ism` suffixes on merged NBV entities or Ideologies, family suffix/`&` restrictions, `atomIds.length >= 4`, or `criteria.length >= 12`.
   - Core entries and merged NeoBetterValues entries (`source: 'nbv'` from `src/app/data/nbv-data.ts`, `nbv-value-translations.ts`, and `nbv-ideology-descriptions-{a,b}.ts`) share flat `ATOMS`, `VALUE_RULES`, and `IDEOLOGIES` arrays with unique IDs, names, and criteria signatures.
   - Core Atoms/Values require `-ism` naming and strict name-derived slugs; NBV Atoms/Values preserve verbatim attachment display-name casing while keeping key-stable IDs (`/^atom-[a-z0-9-]+$/`, `/^val-[a-z0-9-]+$/`).
   - Zero `incompatibleWith` collisions (`validateAtomParticleGraph()` returns `[]`).
   - `validateEmblemRegistry()` MUST return `{ valid: true, errors: [] }` with `usedGlyphCount === glyphCount` across all SVGs in `public/icons/` (matching `.agent/skills/emblem-style/SKILL.md`: `viewBox="0 0 264.58333 264.58333"`, disc `r` near `125.38`, outer ring stroke width `5.29167`). NeoBetterValues entries without an exact matching SVG use `nbv_na.svg`.
   - All descriptions (both core authored and merged NBV) MUST follow Pure Core format: one continuous paragraph starting with `"A "` or `"An "`, zero em dashes, zero newlines, and ending punctuation, while preserving NBV factual attributions, dates, works, and style conventions.

3. **Grep Pattern Audit:**
   ```bash
   grep -rnE 'AxisChapter|AXIS_CHAPTERS|cat-profiles|topTradition|Custom Synthesis' src/
   grep -rn '—' src/ .agent/
   ```

4. **Reactive Forms, Angular 21, and Lifecycle Hygiene:**
   - Zoneless only (never import `zone.js`); use `ChangeDetectionStrategy.OnPush` and `inject()`.
   - Prohibit `ngModel`, `FormsModule`, `@angular/animations`, `ngClass`, and `ngStyle`.
   - Clean up all `setTimeout` timers via `DestroyRef.onDestroy`.
   - Deserialized data from `localStorage` and URL parameters (`?s=...`) must pass through `sanitizeSnapshot()` without overwriting `currentResult` when viewing shared links.

5. **Integrity and Parity Verification:**
   ```bash
   npx tsc --noEmit -p tsconfig.app.json
   npm test -- --watch=false
   npx ng build --configuration production
   npm run lint
   ```
