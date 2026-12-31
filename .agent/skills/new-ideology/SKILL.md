---
name: new-ideology
description: Methodology and procedures for adding or modifying Ideologies in the IDEOLOGIES registry of NeoHyperAxes
---

# /new_ideology

Operating guide for adding, modifying, or refactoring ideologies in `src/app/data/ideologies.ts`.

## Core Principles

1. **Answer-Proof Matching and Compatibility:**
   - Ideologies match strictly against explicit question answers (`criteria`), never from aggregate 20-axis averages.
   - Zero `incompatibleWith` atom pairs are allowed (`validateAtomParticleGraph()`). There is no fixed minimum on `atomIds.length` or `criteria.length`.
2. **Naming and Pure Core Prose:**
   - Names must be non-empty with unique slug IDs (`id === toSlug(name)`), preserving original NeoBetterValues capitalization where applicable. There is no forced `-ism` suffix or family `&` restriction.
   - Every `summary` (core authored and merged NeoBetterValues entries in `src/app/data/nbv-ideology-descriptions-a.ts` and `nbv-ideology-descriptions-b.ts`) MUST follow Pure Core prose: one continuous paragraph starting with `"A "` or `"An "`, zero em dashes, and proper ending punctuation, while keeping NBV factual attributions, dates, works, and community/speculative notes.
3. **Multi-Category Projections and Unique Signatures:**
   - Support secondary `contexts` where an Ideology meaningfully spans multiple `AxisGroup` categories.
   - Every Ideology must maintain a unique criterion signature and valid medallion emblem (`IDEOLOGY_EMBLEMS` in `src/app/data/emblems.ts`, validated via `validateEmblemRegistry()`).

## Verification Checklist

```bash
# Check for existing ID collisions
grep -rnE '<IDEOLOGY_ID>' src/

# Validate criteria uniqueness, Atom/Particle compatibility, and naming rules
npm test -- --watch=false
```
