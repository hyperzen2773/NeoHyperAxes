---
name: codebase-map
description: Cross-layer dependency map and pattern search commands ("If modifying code here, where else must be changed?") for NeoHyperAxes
---

# Codebase Dependency Map and Search Traceability

Single Source of Truth for NeoHyperAxes architecture and cross-layer relationships.

---

## 1. Architectural Layer Hierarchy

```
[ Data Layer: questions.ts ] <-- Canonical Question IDs --> [ Codec: share-codec.ts ]
       |            |
       v            v
[ atoms.ts + nbv-data.ts + nbv-value-translations.ts (Atoms) ]
       |            |
       v            v
[ values.ts (Values) ]       [ ideologies.ts + nbv-ideology-descriptions-{a,b}.ts (Ideologies) ]
       |                            |
       └─────────────┬──────────────┘
                     v
[ scoring.ts (Graph, Contexts, Answers) / adaptive-engine.ts ]
                     |
                     v
[ quiz-store.ts (State and LocalStorage) ]
                     |
                     v
[ Presentation: Home (30 Q default) / Quiz / Results / Data / History / Ledger / Deck ]
```

---

## 2. Impact Matrix: "If Modifying Code Here, Where Else Must Be Changed?"

### Category 1: Question Pool (`src/app/data/questions.ts` and `questions/*.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| Question ID (`QuestionDef.id` e.g. `sov-1`) | `src/app/services/share-codec.ts` | **Critical (Breaking Change)**: Corrupts `V3_CANONICAL_QUESTION_IDS` and `V3_CANONICAL_INDEX_MAP`, breaking existing shared URLs. | `grep -rnE 'sov-1\|coe-1\|V3_CANONICAL' src/` |
| Question ID (`QuestionDef.id`) | `src/app/data/atoms.ts`, `nbv-data.ts` | Atoms linked via `conditions` will fail to trigger. | `grep -rnE 'sov-1' src/app/data/atoms.ts src/app/data/nbv-data.ts` |
| Question ID (`QuestionDef.id`) | `src/app/data/ideologies.ts`, `nbv-data.ts` | Ideologies referencing `criteria` will fail criterion matching. | `grep -rnE 'sov-1' src/app/data/ideologies.ts src/app/data/nbv-data.ts` |
| Option ID (`OptionDef.id` e.g. `a`..`f`) | `src/app/data/atoms.ts`, `ideologies.ts` | `conditions.optionIds`, `exactOptionIds`, and `closeOptionIds` must match valid options. | `grep -rnE 'optionIds\|exactOptionIds' src/app/data/` |
| Option Axis Value (`OptionDef.axisValue`) | `src/app/services/scoring.ts` | Alters 0..100 axis score calculations and pole displacement ratings. | `grep -rnE 'computeAxisScores\|axisValue' src/` |
| Question Count (`ALL_QUESTIONS`) | `src/app/pages/home-page.ts`, `quiz-page.ts` | Dynamic `maxQuestions` and slider bounds adapt to actual array length (default `selectedCount = 30`). | `grep -rnE 'maxQuestions\|ALL_QUESTIONS\.length\|selectedCount' src/` |

---

### Category 2: Axes and Axis Groups (`src/app/data/axes.ts` and `src/app/data/models.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| Axis Group (`AxisGroup`: Governance, Economy, Society, Ethics, Philosophy) | `src/styles.css` | Group CSS variables (`--grp-governance`, etc.) must cover all 5 groups. | `grep -rnE 'grp-governance\|grp-economy\|grp-society\|grp-ethics\|grp-philosophy' src/` |
| Axis Group (`AxisGroup`) | `src/app/data/palette.ts` | `GROUP_PALETTE` and `TRADITION_COLORS` define canonical historical/online colors across all 5 groups and 617 entities (shared colors by tradition are allowed). | `grep -rnE 'GROUP_PALETTE\|TRADITION_COLORS\|AxisGroup' src/app/data/` |
| Multi-Category Contexts (`CategoryProjection`) | `src/app/services/scoring.ts`, `data-page.ts`, `results-page.ts` | Entities can appear in multiple categories with adapted `{name, family, summary}` via `resolveValueContext` / `resolveIdeologyContext`. | `grep -rnE 'resolveValueContext\|resolveIdeologyContext\|doesIdeologyBelongToCategory' src/` |
| Axis ID (`AxisId`) | `src/app/data/palette.ts`, `questions.ts` | `AXIS_COLORS` and `POLE_COLORS` (40 poles) must have valid hex color definitions. | `grep -rnE 'AXIS_COLORS\|POLE_COLORS' src/app/data/palette.ts` |
| Axis Order (`AXIS_ORDER`) | `src/app/services/share-codec.ts` | Legacy v1/v2 byte ordering relies strictly on `AXIS_ORDER`. | `grep -rnE 'AXIS_ORDER' src/app/services/` |

---

### Category 3: Atoms (`src/app/data/atoms.ts`, `src/app/data/nbv-data.ts`, `src/app/data/nbv-value-translations.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| Atom ID, Name, or Conditions | `src/app/data/values.ts`, `nbv-data.ts`, `emblems.ts` | Unified Values compose `atomIds` (`buildValueRule`); core single-atom Values share exact name/slug with their Atom, while NBV Atoms keep `atom-${slugify(key)}` with verbatim NBV display casing and Pure Core summary. `ATOM_EMBLEMS` maps core Atoms via `ATOM_GLYPH_MAP` and NBV Atoms via `iconKey` or `nbv_na.svg`. | `grep -rnE 'atomIds\|ATOM_MAP\|ATOM_GLYPH_MAP\|NBV_VALUE_NAMES' src/app/data/` |
| Atom ID or Incompatible Links | `src/app/data/ideologies.ts` | `validateAtomParticleGraph()` catches missing or incompatible pairs across all registries. | `grep -rnE 'validateAtomParticleGraph\|incompatibleWith\|synthesizes' src/` |
| Atom Color Palette & Emblems | `src/app/data/palette.ts`, `emblems.ts` | `ATOM_COLORS` and `getAtomColor()` map directly to canonical `TRADITION_COLORS`; `getAtomEmblem()` resolves unified NBV circular medallion SVGs (`nbv_na.svg` fallback for NBV entries lacking an exact SVG). | `grep -rnE 'ATOM_COLORS\|getAtomColor\|getAtomEmblem' src/app/` |

---

### Category 4: Values (`src/app/data/values.ts`, `src/app/data/nbv-data.ts`, `src/app/data/nbv-value-translations.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| Value Composition (`atomIds`) & Copy | `src/app/services/scoring.ts`, `adaptive-engine.ts`, `emblems.ts` | `evaluateDerivedValues()` checks all conditions; NBV Values use `val-${slugify(key)}` with `NBV_VALUE_NAMES` verbatim casing and `NBV_VALUE_DESCRIPTIONS` Pure Core text; `VALUE_EMBLEMS` maps directly to SVGs in `public/icons/` (`nbv_na.svg` fallback). | `grep -rnE 'VALUE_RULES\|evaluateDerivedValues\|particleBoost\|getValueEmblem\|NBV_VALUE_DESCRIPTIONS' src/` |
| Value Contexts (`contexts`) | `src/app/pages/data-page.ts`, `results-page.ts` | Multi-select category filters (`AxisGroup[]`) check `doesValueBelongToCategory` and render contextual `{name, category, summary}` via `resolveValueContext`. | `grep -rnE 'resolveValueContext\|doesValueBelongToCategory' src/` |

---

### Category 5: Ideologies (`src/app/data/ideologies.ts`, `src/app/data/nbv-data.ts`, `src/app/data/nbv-ideology-descriptions-{a,b}.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| Ideology Criteria (`IdeologyCriterion`) | `src/app/services/scoring.ts` | `matchIdeologies()` and `compareIdeologyWithAnswers()` score raw answers directly. | `grep -rnE 'matchIdeologies\|compareIdeologyWithAnswers' src/` |
| Ideology Names, Summaries & Families (`name`, `family`, `families`, `contexts[].family`) | `src/app/pages/data-page.ts`, `results-page.ts`, `custom-select.ts`, `nbv-ideology-descriptions-{a,b}.ts` | Unique IDs match `toSlug(name)`. No forced `-ism` suffix, family restriction, or `atomIds.length >= 4` limit applies. All core and NBV summaries follow Pure Core prose (`"A "`/`"An "`, zero em dashes). Filtered via `doesIdeologyBelongToFamily` and `IDEOLOGY_FAMILIES`. | `grep -rnE 'IDEOLOGY_FAMILIES\|doesIdeologyBelongToFamily\|NBV_IDEOLOGY_DESCRIPTIONS' src/` |
| Ideology Colors & Emblems | `src/app/data/palette.ts`, `emblems.ts`, `profile-card-export.ts` | `getIdeologyColor()` preserves verbatim `nbvColorHex` when present or falls back to `TRADITION_COLORS`; `getIdeologyEmblem()` resolves exact SVGs or `nbv_na.svg` for NBV entries (credits in `ICON_CREDITS.md`). | `grep -rnE 'getIdeologyColor\|getIdeologyEmblem\|drawMedallionBadge' src/` |

---

### Category 6: Share Codec (`src/app/services/share-codec.ts`) and State (`quiz-store.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| URL Query Param `?s=...` | `src/app/services/quiz-store.ts`, `results-page.ts` | `loadSharedCode()` parses payload into `sharedResult` without overwriting `currentResult`. | `grep -rnE 'loadSharedCode|sharedResult' src/` |
| Canonical Question Order | `src/app/services/share-codec.ts` | `V3_CANONICAL_QUESTION_IDS` must preserve all 120 canonical question IDs in fixed order. | `grep -rnE 'V3_CANONICAL_QUESTION_IDS' src/` |
| LocalStorage Keys | `src/app/services/quiz-store.ts` | Never rename `neohyperaxes.*` storage keys to protect saved history and drafts. | `grep -rnE 'neohyperaxes\.' src/` |

---

### Category 7: Profile Card Export (`src/app/services/profile-card-export.ts`)

| Modified Target | Affected Files | Impact Description and Risks | Grep Search Pattern |
|---|---|---|---|
| Canvas Rendering (`downloadProfileCardPng`) | `src/app/pages/results-page.ts`, `home-page.ts` | Preloads exact loaded webfont weights (`document.fonts.load`) and unique referenced SVG `emblem.src` images, then renders 2x Retina PNGs (`dpr = 2`, 2160x3840 portrait and 3840x2160 landscape). | `grep -rnE 'downloadProfileCardPng|loadEmblemImages|drawSharedHero|drawGroupsSidebar|drawFooter' src/app/` |
| Lossless Values Packing (`drawValuesCard`) | `src/app/services/profile-card-export.ts` | Orders ALL answer-derived Values by `AXIS_GROUPS` and packs them in a flat left-to-right row grid (no section-header vertical gaps) expanding dynamically up to 12 cols so all 120 fit without truncation or overflow. | `grep -rnE 'drawValuesCard|orderedValues|AXIS_GROUPS' src/app/services/` |
| Visual Hierarchy & Vibrancy (`drawAxisCell`, `palette.ts`) | `src/app/services/profile-card-export.ts`, `src/app/data/palette.ts`, `src/styles.css` | Keeps all 5 Groups, 20 Axes, and 40 Poles compact (`h=144` 2x2 portrait cards; `h=848` left sidebar in landscape with compact `drawAxisCell`), renders `drawMedallionBadge()` with preloaded real NBV/Wikimedia SVG medallions, uses `STRONG_DISPLACEMENT_THRESHOLD`, and softens balanced bars mildly (`0.2`/`0.28`). | `grep -rnE 'softenColor|tintOnPaper|STRONG_DISPLACEMENT_THRESHOLD|drawAxisCell|drawMedallionBadge' src/app/` |

---

## 3. Integrated Quality Verification Pipeline

```bash
grep -rnE 'AxisChapter|AXIS_CHAPTERS|cat-profiles|topTradition|Custom Synthesis' src/
npx tsc --noEmit -p tsconfig.app.json
npm test -- --watch=false
npx ng build --configuration production
npm run lint
```
