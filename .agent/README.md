# NeoHyperAxes Agent Architecture (.agent)

Automation instructions and standard operating procedures for autonomous agents and engineers maintaining NeoHyperAxes.

---

## Directory Structure

```
.agent/
├── README.md                           # Overview of agent architecture and principles
├── commands/                           # Thin command wrappers (CLI and slash entry points)
│   ├── codebase_map.md                 # /codebase_map: Cross-layer dependency matrix and grep search patterns
│   ├── audit_codebase.md               # /audit_codebase: Verify naming consistency, Atom/Particle rules, CSS tokens
│   ├── new_question.md                 # /new_question: Safely add or modify 4+5 scenario-thesis questions without breaking codec
│   ├── new_atom.md                     # /new_atom: Add or modify Atoms in the ATOMS registry
│   ├── new_value.md                    # /new_value: Add or modify Values in the VALUE_RULES registry
│   ├── new_ideology.md                 # /new_ideology: Add or modify Ideologies in the IDEOLOGIES registry
│   └── verify.md                       # /verify: Run unit tests, AOT build, and lint checks
└── skills/                             # Modular operational skills (Single Source of Truth)
    ├── codebase-map/
    │   └── SKILL.md                    # Cross-layer impact matrix and grep patterns
    ├── audit-codebase/
    │   └── SKILL.md                    # Architectural consistency checklist, naming invariants, and validation gates
    ├── new-question/
    │   └── SKILL.md                    # 4+5 question authoring protocols and share codec protection
    ├── new-atom/
    │   └── SKILL.md                    # Starter Atom rules, incompatibility links, and Pure Core prose rules
    ├── new-value/
    │   └── SKILL.md                    # Unified single-atom and cross-axis Particle Value rules and multi-category contexts
    ├── new-ideology/
    │   └── SKILL.md                    # Ideology rules, unique criteria fingerprints, and multi-category contexts
    └── emblem-style/
        └── SKILL.md                    # NeoBetterValues circular medallion SVG standard and unified rendering rules
```

---

## Core Principles

1. **Thin Commands and Single Source of Truth:**
   Files in `.agent/commands/` serve as lightweight entry points pointing directly to their respective `SKILL.md` under `.agent/skills/`. Instructions and rules are never duplicated.
2. **Unified Atom, Value, Ideology, and Emblem Architecture:**
   - **Atoms** (`src/app/data/atoms.ts` + `src/app/data/nbv-data.ts` + `src/app/data/nbv-value-translations.ts`) combine canonical starter Atoms with merged NeoBetterValues Atoms (no fixed count limit).
   - **Values** (`src/app/data/values.ts` + `src/app/data/nbv-data.ts` + `src/app/data/nbv-value-translations.ts`) unify core single-atom/multi-atom Values with merged NeoBetterValues Values in one flat `VALUE_RULES` registry.
   - **Ideologies** (`src/app/data/ideologies.ts` + `src/app/data/nbv-data.ts` + `src/app/data/nbv-ideology-descriptions-a.ts` + `src/app/data/nbv-ideology-descriptions-b.ts`) merge core Ideologies and NeoBetterValues Ideologies with unique question criteria fingerprints (no fixed count, no forced `-ism` suffix, no `atomIds.length >= 4` or `criteria.length >= 12` floor).
   - **Unified Medallion Emblems** (`public/icons/*.svg` + `src/app/data/emblems.ts` + `src/app/components/emblem-icon.ts`) share the NeoBetterValues circular medallion standard (`.agent/skills/emblem-style/SKILL.md`), with `nbv_na.svg` rendered for NeoBetterValues entries lacking an exact matching SVG asset.
3. **Locked Color Rules:**
   Entity colors resolve in this order: documented tradition in `src/app/data/traditions.ts` (historical first, then widely recognized online convention, each with a source), then the NeoBetterValues community color, then the primary axis color. Text and ink colors are always derived for contrast, never hand-picked per entity.
4. **Locked NeoBetterValues Integration Rules:**
   - Keep Material UI control icons as-is, do not import NeoBetterValues `ui` strings or 12 `categories` (retain NeoHyperAxes's 5 `AxisGroup`s and 20 axes), and keep core names/summaries on overlapping items.
   - Preserve exact display-name casing from NeoBetterValues `TRANSLATIONS.en.values` (upstream casing, hyphenated compounds, acronyms, and parenthetical disambiguators such as `Austrian Economics`, `FairTax`, `Coup d'État`, `Objectivism (Philosophy)`) while keeping NBV Atom/Value IDs keyed off `slugify(key)` (`atom-<key-slug>`, `val-<key-slug>`), and exclude unused keys such as `representative_democracy`.
   - Adapt all NBV descriptions into Pure Core prose (one continuous paragraph beginning with `"A "` or `"An "`, zero em dashes, typos fixed) while retaining NeoBetterValues's concise 1 to 3 sentence encyclopedic style, thinker/work/year attributions, native terms, and transparent framing of community or speculative entries.
   - Upstream sync: run `node scripts/sync-nbv.mjs <NBV checkout>`, `python3 scripts/sync-nbv-icons.py <NBV checkout>`, then the first script again, then adapt every description it reports and compare upstream `translations.js` and `icons/` since the last synced commit, because the script does not detect edits to existing descriptions or artwork. Last synced NBV commit: `f75c84a` (2026-12-31).
5. **Cross-Layer Traceability and Verification:**
   Before editing primary data files (`questions.ts`, `axes.ts`, `atoms.ts`, `values.ts`, `ideologies.ts`, `nbv-data.ts`, `nbv-value-translations.ts`, `nbv-ideology-descriptions-*.ts`, `palette.ts`, `emblems.ts`, `share-codec.ts`), inspect cross-layer impacts in `.agent/skills/codebase-map/SKILL.md`. Every code change must pass `npx tsc --noEmit -p tsconfig.app.json`, `npm test -- --watch=false`, AOT compilation, and `npm run lint`.
