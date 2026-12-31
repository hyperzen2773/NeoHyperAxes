---
name: new-question
description: Methodology and procedures for adding or modifying 4+5 Scenario + Thesis Stance questions in NeoHyperAxes without breaking share codec or Atom/Particle graphs
---

# /new_question

Operating guide for adding, modifying, or authoring questions in `src/app/data/questions/*.ts`.

## Core Constraints

1. **4+5 Concrete Scenario + Thesis Stance Authoring Format:**
   - Keep `prompt` concise (under 25 words) framing a direct concrete scenario or institutional choice rather than abstract jargon.
   - Phrase all 6 options (`a`..`f`) in clear everyday or thesis-stance voice with zero redundant academic filler and zero em dashes.
2. **Preserve Canonical Order and IDs:**
   Never change existing question IDs (e.g. `sov-1`) or option IDs (`a`..`f`). Renaming or reordering question IDs breaks fixed indexing in `src/app/services/share-codec.ts` (`V3_CANONICAL_QUESTION_IDS`).
3. **Defined Axis Values per Option:**
   Every option (`QuestionOption`) must specify a lowercase `id` (`a`..`f`) and an explicit `axisValue` from `-100` to `+100`. Never let one question leak scores to another axis.
4. **Synchronize with Atoms, Values, and Ideologies:**
   - Update affected starter Atoms in `src/app/data/atoms.ts` (`conditions.optionIds`) so derived Values inherit valid conditions automatically.
   - Update affected Ideology option IDs in `src/app/data/ideologies.ts` (`exactOptionIds` and `closeOptionIds`) if answer polarity shifts.

## Workflow Steps

1. Verify the question's target axis (`AxisId`) and group (`AxisGroup`) alignment.
2. Trace all question references across the codebase:
   ```bash
   grep -rnE '<QUESTION_ID>' src/
   ```
3. Run full suite regression tests:
   ```bash
   npm test -- --watch=false
   ```
