import {TestBed} from '@angular/core/testing';
import {describe, expect, it} from 'vitest';
import {ATOMS} from '../data/atoms';
import {AXIS_MAP, AXIS_ORDER} from '../data/axes';
import {
  ATOM_EMBLEMS,
  IDEOLOGY_EMBLEMS,
  VALUE_EMBLEMS,
  validateEmblemRegistry,
} from '../data/emblems';
import {IDEOLOGIES, IDEOLOGY_FAMILIES} from '../data/ideologies';
import {
  ATOM_COLORS,
  AXIS_COLORS,
  GROUP_PALETTE,
  IDEOLOGY_COLORS,
  POLE_COLORS,
  VALUE_COLORS,
  contrastRatio,
  inkOn,
  readableOn,
} from '../data/palette';
import {findTradition, TRADITIONS} from '../data/traditions';
import {AxisId, AxisScore, QuizMode} from '../data/models';
import {
  ALL_QUESTIONS,
  getQuestionCountByAxis,
  getQuestionsForMode,
  QUESTION_MAP,
} from '../data/questions';
import {VALUE_RULES} from '../data/values';
import {formatEditionLabel} from '../utils/format';
import {
  countAvailableSwapPool,
  getQuestionIdeologyRefCount,
  getQuestionSplitterScore,
  pickNextHybridQuestion,
} from './adaptive-engine';
import {QuizStore} from './quiz-store';
import {
  assessResultConfidence,
  BALANCED_MAX,
  BALANCED_MIN,
  buildResultSnapshot,
  compareIdeologyWithAnswers,
  computeIdeologyReferenceScores,
  doesIdeologyBelongToCategory,
  doesIdeologyBelongToFamily,
  doesValueBelongToCategory,
  evaluateAtoms,
  evaluateDerivedValues,
  findClosestByGroup,
  findContradictions,
  getDominantPoleLabel,
  getIntensityLabel,
  isBalancedScore,
  matchIdeologies,
  resolveIdeologyContext,
  resolveValueContext,
  STRONG_DISPLACEMENT_THRESHOLD,
  validateAtomParticleGraph,
} from './scoring';
import {
  buildShareUrl,
  decodeShareCode,
  encodeShareCode,
  extractShareCodeFromInput,
} from './share-codec';

function makeScoreMap(
  values: Partial<Record<AxisId, number>>,
  sampleCount = 3,
): Record<AxisId, AxisScore> {
  const map = {} as Record<AxisId, AxisScore>;
  for (const id of AXIS_ORDER) {
    map[id] = {
      axisId: id,
      score: values[id] ?? 50,
      sampleCount: id in values ? sampleCount : 0,
    };
  }
  return map;
}

describe('VALUE_RULES and IDEOLOGIES integrity', () => {
  it('defines unique Values referencing only existing questions and valid options', () => {
    expect(VALUE_RULES.length).toBeGreaterThan(0);
    expect(new Set(VALUE_RULES.map((v) => v.id)).size).toBe(VALUE_RULES.length);
    expect(new Set(VALUE_RULES.map((v) => v.name)).size).toBe(VALUE_RULES.length);

    const q30 = new Set(getQuestionsForMode(30).map((q) => q.id));
    for (const rule of VALUE_RULES) {
      expect(rule.conditions.length).toBeGreaterThan(0);
      for (const cond of rule.conditions) {
        const q = QUESTION_MAP[cond.questionId];
        expect(q, `missing question ${cond.questionId} for ${rule.id}`).toBeDefined();
        const validOpts = new Set(q.options.map((o) => o.id));
        expect(cond.optionIds.length).toBeGreaterThan(0);
        for (const optId of cond.optionIds) {
          expect(
            validOpts.has(optId),
            `invalid option ${optId} on ${cond.questionId} for ${rule.id}`,
          ).toBe(true);
        }
      }
    }

    const q60 = new Set(getQuestionsForMode(60).map((q) => q.id));
    const accessibleIn30Q = VALUE_RULES.filter((r) =>
      r.conditions.every((c) => q30.has(c.questionId)),
    );
    const accessibleIn60Q = VALUE_RULES.filter((r) =>
      r.conditions.every((c) => q60.has(c.questionId)),
    );
    expect(accessibleIn30Q.length).toBeGreaterThanOrEqual(25);
    expect(accessibleIn60Q.length).toBeGreaterThanOrEqual(60);
  });

  it('defines unique Ideologies with unique criteria signatures using valid questions and options', () => {
    expect(IDEOLOGIES.length).toBeGreaterThan(0);
    expect(new Set(IDEOLOGIES.map((i) => i.id)).size).toBe(IDEOLOGIES.length);
    expect(IDEOLOGIES.every((i) => i.name.trim().length > 0)).toBe(true);

    const signatures = new Set<string>();

    for (const idg of IDEOLOGIES) {
      expect(idg.criteria.length).toBeGreaterThan(0);

      const sig = idg.criteria
        .map((c) => `${c.questionId}:${[...c.exactOptionIds].sort().join(',')}`)
        .sort()
        .join('|');
      signatures.add(sig);

      for (const crit of idg.criteria) {
        const q = QUESTION_MAP[crit.questionId];
        expect(q, `missing question ${crit.questionId} in ${idg.id}`).toBeDefined();
        const validOpts = new Set(q.options.map((o) => o.id));
        expect(crit.exactOptionIds.length).toBeGreaterThan(0);
        for (const optId of crit.exactOptionIds) {
          expect(validOpts.has(optId), `bad exact option ${optId} on ${crit.questionId} in ${idg.id}`).toBe(true);
        }
        for (const optId of crit.closeOptionIds ?? []) {
          expect(validOpts.has(optId), `bad close option ${optId} on ${crit.questionId} in ${idg.id}`).toBe(true);
        }
      }
    }

    expect(signatures.size).toBe(IDEOLOGIES.length);
  });

  it('validates the Atom & Value graph, unique IDs/names, and core single-atom parity without fixed limits', () => {
    const toSlug = (label: string): string =>
      label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    expect(ATOMS.length).toBeGreaterThan(0);
    expect(new Set(ATOMS.map((a) => a.id)).size).toBe(ATOMS.length);
    expect(new Set(ATOMS.map((a) => a.name)).size).toBe(ATOMS.length);
    expect(validateAtomParticleGraph()).toEqual([]);

    for (const atom of ATOMS) {
      expect(atom.name.trim().length).toBeGreaterThan(0);
      if (atom.source === 'nbv') {
        expect(atom.id, `NBV Atom "${atom.id}" slug format`).toMatch(/^atom-[a-z0-9-]+$/);
      } else {
        expect(atom.id, `Atom "${atom.id}" mismatch`).toBe(`atom-${toSlug(atom.name)}`);
      }
    }

    const atomById = new Map(ATOMS.map((a) => [a.id, a]));

    for (const val of VALUE_RULES) {
      expect(val.name.trim().length).toBeGreaterThan(0);
      if (val.source === 'nbv') {
        expect(val.id, `NBV Value "${val.id}" slug format`).toMatch(/^val-[a-z0-9-]+$/);
      } else {
        expect(val.id, `Value "${val.id}" mismatch`).toBe(`val-${toSlug(val.name)}`);
      }
      if (val.source !== 'nbv' && val.atomIds.length === 1) {
        const linkedAtom = atomById.get(val.atomIds[0])!;
        expect(val.name, `Single-atom Value "${val.id}" must match Atom "${linkedAtom.name}"`).toBe(linkedAtom.name);
        expect(val.id.slice(4), `Single-atom Value "${val.id}" slug mismatch`).toBe(linkedAtom.id.slice(5));
      }
    }

    expect(IDEOLOGY_FAMILIES.length).toBeGreaterThan(0);
    expect(new Set(IDEOLOGIES.map((i) => i.name)).size).toBe(IDEOLOGIES.length);
    for (const idg of IDEOLOGIES) {
      expect(idg.name.trim().length).toBeGreaterThan(0);
      expect(idg.id, `Ideology "${idg.id}" mismatch`).toBe(toSlug(idg.name));
      expect(idg.families.length).toBeGreaterThanOrEqual(1);
    }

    // Verify Pure Core formatting for all NeoBetterValues descriptions
    const nbvEntries = [
      ...ATOMS.filter((a) => a.source === 'nbv'),
      ...VALUE_RULES.filter((v) => v.source === 'nbv'),
      ...IDEOLOGIES.filter((i) => i.source === 'nbv'),
    ];
    expect(nbvEntries.length).toBeGreaterThan(0);
    for (const entry of nbvEntries) {
      expect(entry.summary, `NBV summary opener for ${entry.id}`).toMatch(/^(A |An )/);
      expect(entry.summary, `NBV summary em dash in ${entry.id}`).not.toContain('\u2014');
      expect(entry.summary, `NBV summary newline in ${entry.id}`).not.toContain('\n');
      expect(entry.summary, `NBV summary ending punctuation for ${entry.id}`).toMatch(/[.!?"]$/);
    }

    // Spot-check verbatim attachment display-name casing
    expect(atomById.get('atom-parecon')?.name).toBe('Participatory Economics');
    expect(atomById.get('atom-austrian-economics')?.name).toBe('Austrian Economics');
    expect(atomById.get('atom-ubi-dividend')?.name).toBe('Basic Income Dividend');
    expect(atomById.get('atom-fair-tax')?.name).toBe('FairTax');
    expect(atomById.get('atom-coup-detat')?.name).toBe("Coup d'État");
  });
});

describe('Atom evaluation and multi-category context resolution', () => {
  it('evaluates Atoms from exact answers and resolves multi-category Value and Ideology contexts', () => {
    const snap = buildResultSnapshot(
      'atom-context-check',
      30,
      {'sov-1': 'a', 'jur-1': 'a'},
      30,
      '2026-01-01T00:00:00.000Z',
    );
    const atoms = evaluateAtoms(snap);
    const atomIds = atoms.map((a) => a.atom.id);
    expect(atomIds).toContain('atom-voluntarism');
    expect(atomIds).toContain('atom-jusnaturalism');

    const natLaw = VALUE_RULES.find((v) => v.id === 'val-jusnaturalism')!;
    expect(doesValueBelongToCategory(natLaw, 'Governance')).toBe(true);
    expect(doesValueBelongToCategory(natLaw, 'Ethics')).toBe(true);
    expect(resolveValueContext(natLaw, 'Governance').name).toBe('Jusnaturalism');
    expect(resolveValueContext(natLaw, 'Ethics').name).toBe('Moral Jusnaturalism');

    const multiCatIdeology = IDEOLOGIES.find((i) => i.contexts.length > 1);
    expect(multiCatIdeology).toBeDefined();
    if (multiCatIdeology) {
      const secondaryCtx = multiCatIdeology.contexts.find((c) => c.category !== multiCatIdeology.chapter)!;
      expect(doesIdeologyBelongToCategory(multiCatIdeology, secondaryCtx.category)).toBe(true);
      expect(resolveIdeologyContext(multiCatIdeology, secondaryCtx.category).category).toBe(secondaryCtx.category);
      expect(resolveIdeologyContext(multiCatIdeology, [secondaryCtx.category]).category).toBe(secondaryCtx.category);
      if (secondaryCtx.family) {
        expect(doesIdeologyBelongToFamily(multiCatIdeology, secondaryCtx.family)).toBe(true);
      }
    }

    expect(resolveValueContext(natLaw, ['Ethics']).name).toBe('Moral Jusnaturalism');
    expect(resolveValueContext(natLaw, []).category).toBe(natLaw.chapter);
  });

  it('assigns Wikimedia Commons, NeoBetterValues, or N/A SVG medallions to all entities', () => {
    const reg = validateEmblemRegistry();
    expect(reg.valid).toBe(true);
    expect(reg.errors).toEqual([]);
    expect(reg.glyphCount).toBeGreaterThan(0);
    expect(reg.usedGlyphCount).toBe(reg.glyphCount);

    expect(ATOMS.every((a) => Boolean(ATOM_EMBLEMS.get(a.id)?.source && ATOM_EMBLEMS.get(a.id)?.src))).toBe(true);
    expect(VALUE_RULES.every((v) => Boolean(VALUE_EMBLEMS.get(v.id)?.source && VALUE_EMBLEMS.get(v.id)?.src))).toBe(true);
    expect(IDEOLOGIES.every((i) => Boolean(IDEOLOGY_EMBLEMS.get(i.id)?.source && IDEOLOGY_EMBLEMS.get(i.id)?.src))).toBe(true);
    expect(ATOM_EMBLEMS.size).toBe(ATOMS.length);
    expect(VALUE_EMBLEMS.size).toBe(VALUE_RULES.length);
    expect(IDEOLOGY_EMBLEMS.size).toBe(IDEOLOGIES.length);
  });
});

describe('evaluateDerivedValues', () => {
  it('derives Values strictly from selected answers, never aggregated axis scores', () => {
    const extremeScoresNoAnswers = {
      id: 'fake-scores',
      mode: 60 as QuizMode,
      completedAt: '2026-01-01T00:00:00.000Z',
      answeredCount: 0,
      totalQuestions: 60,
      scores: makeScoreMap(
        Object.fromEntries(AXIS_ORDER.map((id) => [id, 0])) as Record<AxisId, number>,
      ),
      answers: {},
      meanDisplacement: 50,
      strongAxisCount: 20,
      isSharedSnapshot: false,
    };
    expect(evaluateDerivedValues(extremeScoresNoAnswers)).toEqual([]);

    const snap = buildResultSnapshot(
      'direct-proof',
      30,
      {'sov-1': 'a', 'jur-1': 'a'},
      30,
      '2026-01-01T00:00:00.000Z',
    );
    const values = evaluateDerivedValues(snap);
    const ids = values.map((v) => v.rule.id);
    expect(ids).toContain('val-voluntarism');
    expect(ids).toContain('val-jusnaturalism');
    for (const item of values) {
      expect(item.evidence.length).toBeGreaterThan(0);
      expect(item.evidence[0].questionId).toBeTruthy();
    }
  });

  it('returns empty list for legacy score-only shared links', () => {
    const legacy = {
      ...buildResultSnapshot('run-1', 60, {'sov-1': 'a'}, 60, '2026-01-01T00:00:00.000Z'),
      isSharedSnapshot: true,
    };
    expect(evaluateDerivedValues(legacy)).toEqual([]);
  });
});

describe('matchIdeologies (question-answer only, zero axis or Value dependence)', () => {
  it('ranks an Ideology #1 with 100% similarity when all of its criteria answers match', () => {
    const target = IDEOLOGIES[0];
    const answers: Record<string, string> = {};
    for (const crit of target.criteria) {
      answers[crit.questionId] = crit.exactOptionIds[0];
    }

    const snap = buildResultSnapshot('exact-idg', 120, answers, 120, '2026-01-01T00:00:00.000Z');
    const ranked = matchIdeologies(snap);
    expect(ranked.length).toBeGreaterThan(0);
    expect(ranked.length).toBeLessThanOrEqual(IDEOLOGIES.length);
    expect(ranked[0].ideology.id).toBe(target.id);
    expect(ranked[0].similarity).toBe(100);
    expect(ranked[0].exactMatches).toBe(target.criteria.length);

    const inspection = compareIdeologyWithAnswers(target, snap.answers);
    expect(inspection.every((row) => row.status === 'exact')).toBe(true);
  });

  it('is completely invariant to synthetic 20-axis score edits when answers stay identical', () => {
    const target = IDEOLOGIES[120];
    const answers: Record<string, string> = {};
    for (const crit of target.criteria) {
      answers[crit.questionId] = crit.exactOptionIds[0];
    }
    const baseline = buildResultSnapshot('baseline', 120, answers, 120, '2026-01-01T00:00:00.000Z');
    const flippedScores = {
      ...baseline,
      scores: makeScoreMap(
        Object.fromEntries(AXIS_ORDER.map((id) => [id, 100 - baseline.scores[id].score])) as Record<AxisId, number>,
      ),
    };

    const rankedA = matchIdeologies(baseline);
    const rankedB = matchIdeologies(flippedScores);
    expect(rankedA.slice(0, 20).map((m) => [m.ideology.id, m.similarity])).toEqual(
      rankedB.slice(0, 20).map((m) => [m.ideology.id, m.similarity]),
    );
  });

  it('returns empty matches when answers are empty or link is score-only legacy v1', () => {
    const empty = buildResultSnapshot('empty', 60, {}, 60, '2026-01-01T00:00:00.000Z');
    expect(matchIdeologies(empty)).toEqual([]);

    const legacy = {
      ...buildResultSnapshot('legacy', 60, {'sov-1': 'a'}, 60, '2026-01-01T00:00:00.000Z'),
      isSharedSnapshot: true,
    };
    expect(matchIdeologies(legacy)).toEqual([]);
  });

  it('evaluates 5 distinct Closest by Group matches and question contradictions cleanly', () => {
    const q120 = getQuestionsForMode(120);
    const answers: Record<string, string> = {};
    q120.forEach((q, idx) => {
      // Pick opposing extremes across alternating axes to trigger rare cross-ideology pairings
      const opt = idx % 2 === 0 ? q.options[0] : q.options[q.options.length - 1];
      answers[q.id] = opt.id;
    });
    const snap = buildResultSnapshot('groups-check', 120, answers, 120, '2026-01-01T00:00:00.000Z');
    const top = matchIdeologies(snap)[0];
    const byGroup = findClosestByGroup(snap, top.ideology.id);
    expect(byGroup.length).toBe(5);
    const distinctIds = new Set([top.ideology.id, ...byGroup.map((g) => g.match.ideology.id)]);
    expect(distinctIds.size).toBe(6);

    const contras = findContradictions(snap);
    for (const item of contras) {
      expect(item.ratio).toBeLessThan(0.45);
      expect(item.totalIdeologies).toBe(IDEOLOGIES.length);
    }
  });
});

describe('Balanced threshold & helpers', () => {
  it('uses the 43..57 Balanced band consistently', () => {
    expect(BALANCED_MIN).toBe(43);
    expect(BALANCED_MAX).toBe(57);
    expect(STRONG_DISPLACEMENT_THRESHOLD).toBe(23);
    expect(isBalancedScore(BALANCED_MIN)).toBe(true);
    expect(isBalancedScore(50)).toBe(true);
    expect(isBalancedScore(BALANCED_MAX)).toBe(true);
    expect(isBalancedScore(BALANCED_MIN - 1)).toBe(false);
    expect(isBalancedScore(BALANCED_MAX + 1)).toBe(false);
    expect(getIntensityLabel(45)).toBe('Balanced');
    expect(getIntensityLabel(65)).toBe('Leaning');
    expect(getIntensityLabel(80)).toBe('Strong');
    expect(getIntensityLabel(92)).toBe('Very Strong');
    expect(getDominantPoleLabel('sovereignty', 54)).toBe('Balanced');
    expect(formatEditionLabel(15)).toBe('Custom · 15 Q');
    expect(formatEditionLabel(30)).toBe('Quick · 30 Q');
    expect(formatEditionLabel(60)).toBe('Standard · 60 Q');
    expect(formatEditionLabel(120)).toBe('Deep · 120 Q');
  });

  it('handles arbitrary 1..120 question counts cleanly in getQuestionsForMode', () => {
    expect(getQuestionsForMode(15).length).toBe(getQuestionsForMode(30).length);
    expect(getQuestionsForMode(45).length).toBe(getQuestionsForMode(60).length);
    expect(getQuestionsForMode(90).length).toBe(ALL_QUESTIONS.length);
    expect(getQuestionCountByAxis('sovereignty', 15)).toBe(
      getQuestionCountByAxis('sovereignty', 30),
    );
    expect(getQuestionCountByAxis('sovereignty', 45)).toBe(
      getQuestionCountByAxis('sovereignty', 60),
    );
    expect(getQuestionCountByAxis('sovereignty', 90)).toBe(6);
  });
});

describe('share-codec & palette registry', () => {
  it.each([30, 60, 120] as QuizMode[])(
    'round-trips mode %i losslessly with exact answers, Ideologies, and Values',
    (mode) => {
      const questions = getQuestionsForMode(mode);
      const answers: Record<string, string> = {};
      questions.forEach((q, idx) => {
        if (idx === 1) return;
        answers[q.id] = q.options[idx % q.options.length].id;
      });
      answers['sov-1'] = 'a';

      const original = buildResultSnapshot(
        'local-run',
        mode,
        answers,
        questions.length,
        '2026-01-01T00:00:00.000Z',
      );
      const code = encodeShareCode(original);
      const decoded = decodeShareCode(code);

      expect(decoded).not.toBeNull();
      expect(decoded!.isSharedSnapshot).toBe(false);
      expect(decoded!.mode).toBe(mode);
      expect(decoded!.answers).toEqual(original.answers);
      expect(decoded!.scores).toEqual(original.scores);
      expect(evaluateDerivedValues(decoded!)).toEqual(evaluateDerivedValues(original));
      expect(matchIdeologies(decoded!).slice(0, 10)).toEqual(matchIdeologies(original).slice(0, 10));
    },
  );

  it('decodes legacy v1 21-byte score-only links cleanly', () => {
    const bytes = new Uint8Array(21);
    bytes[0] = 2;
    for (let i = 0; i < 20; i += 1) {
      bytes[i + 1] = i * 5;
    }
    let binary = '';
    for (const b of bytes) binary += String.fromCharCode(b);
    const code = btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');

    const decoded = decodeShareCode(code);
    expect(decoded).not.toBeNull();
    expect(decoded!.isSharedSnapshot).toBe(true);
    expect(decoded!.mode).toBe(60);
    expect(decoded!.scores[AXIS_ORDER[0]].score).toBe(0);
    expect(decoded!.scores[AXIS_ORDER[19]].score).toBe(95);
    expect(decoded!.answers).toEqual({});
  });

  it('builds share URLs with encoded s query param and rejects invalid codes', () => {
    const snap = buildResultSnapshot(
      'url-check',
      30,
      {'sov-1': 'a'},
      30,
      '2026-01-01T00:00:00.000Z',
    );
    const url = buildShareUrl(snap, 'https://example.com');
    const parsed = new URL(url);
    expect(parsed.origin).toBe('https://example.com');
    expect(parsed.pathname).toBe('/results');
    const param = parsed.searchParams.get('s');
    expect(param).toBeTruthy();

    const subpathUrl = buildShareUrl(snap, 'https://hyperzen2773.github.io/NeoHyperAxes/');
    const subpathParsed = new URL(subpathUrl);
    expect(subpathParsed.pathname).toBe('/NeoHyperAxes/results');
    expect(subpathParsed.searchParams.get('s')).toBe(param);

    expect(decodeShareCode(param!)).not.toBeNull();
    expect(decodeShareCode('')).toBeNull();
    expect(decodeShareCode('short')).toBeNull();
    expect(decodeShareCode('!!!not-base64-url-at-all!!!')).toBeNull();
  });

  it('assigns valid canonical hex colors to every Group, Axis, Pole, Atom, Value, and Ideology', () => {
    const hexRe = /^#[0-9a-f]{6}$/i;

    const groupColors = Object.values(GROUP_PALETTE).map((c) => c.color);
    expect(groupColors.length).toBe(5);
    expect(new Set(groupColors.map((c) => c.toLowerCase())).size).toBe(5);
    expect(groupColors.every((c) => hexRe.test(c))).toBe(true);

    const axisColors = AXIS_ORDER.map((id) => AXIS_COLORS[id]);
    expect(axisColors.length).toBe(20);
    expect(axisColors.every((c) => hexRe.test(c))).toBe(true);

    const poleColors = AXIS_ORDER.flatMap((id) => [
      POLE_COLORS[id].a,
      POLE_COLORS[id].b,
    ]);
    expect(poleColors.length).toBe(40);
    expect(poleColors.every((c) => hexRe.test(c))).toBe(true);

    const atomColors = ATOMS.map((a) => ATOM_COLORS[a.id]);
    expect(atomColors.length).toBe(ATOMS.length);
    expect(atomColors.every((c) => hexRe.test(c))).toBe(true);

    const valueColors = VALUE_RULES.map((v) => VALUE_COLORS[v.id]);
    expect(valueColors.length).toBe(VALUE_RULES.length);
    expect(valueColors.every((c) => hexRe.test(c))).toBe(true);

    const ideologyColors = IDEOLOGIES.map((i) => IDEOLOGY_COLORS[i.id]);
    expect(ideologyColors.length).toBe(IDEOLOGIES.length);
    expect(ideologyColors.every((c) => hexRe.test(c))).toBe(true);
  });

  it('round-trips v3 sparse, dense, and custom 1..120 modes and rejects corrupted CRC codes', () => {
    // Sparse v3 (<= 16 answers) with custom mode = 12
    const sparseSnap = buildResultSnapshot(
      'custom-12',
      12,
      {'col-1': 'a', 'pen-2': 'c', 'coe-1': 'b', 'emb-6': 'c'},
      12,
      '2026-01-01T00:00:00.000Z',
    );
    const sparseCode = encodeShareCode(sparseSnap);
    const sparseDecoded = decodeShareCode(sparseCode);
    expect(sparseDecoded).not.toBeNull();
    expect(sparseDecoded!.mode).toBe(12);
    expect(sparseDecoded!.totalQuestions).toBe(12);
    expect(sparseDecoded!.answers).toEqual(sparseSnap.answers);

    // Dense v3 (> 16 answers) with custom mode = 45
    const denseAnswers: Record<string, string> = {};
    for (const q of ALL_QUESTIONS.slice(0, 22)) {
      denseAnswers[q.id] = q.options[1].id;
    }
    const denseSnap = buildResultSnapshot(
      'custom-45',
      45,
      denseAnswers,
      45,
      '2026-01-01T00:00:00.000Z',
    );
    const denseCode = encodeShareCode(denseSnap);
    const denseDecoded = decodeShareCode(denseCode);
    expect(denseDecoded).not.toBeNull();
    expect(denseDecoded!.mode).toBe(45);
    expect(denseDecoded!.answers).toEqual(denseSnap.answers);

    // CRC tamper check: flip middle character of sparse/dense codes
    const mid = Math.floor(denseCode.length / 2);
    const altChar = denseCode[mid] === 'A' ? 'B' : 'A';
    const tampered = denseCode.slice(0, mid) + altChar + denseCode.slice(mid + 1);
    expect(decodeShareCode(tampered)).toBeNull();

    // extractShareCodeFromInput accepts both raw code and full URL
    expect(extractShareCodeFromInput(`https://example.com/results?s=${sparseCode}`)).toBe(sparseCode);
    expect(extractShareCodeFromInput(`  ${sparseCode}  `)).toBe(sparseCode);
    expect(extractShareCodeFromInput('   ')).toBeNull();
  });
});

describe('Hybrid 1+2 adaptive engine, confidence, and ideology reference scores', () => {
  it('sweeps distinct chapters with high-splitter questions in Phase 1 and adapts in Phase 2', () => {
    expect(getQuestionSplitterScore('col-1')).toBeGreaterThan(0);
    expect(getQuestionIdeologyRefCount('col-1')).toBeGreaterThan(100);

    const askedIds: string[] = [];
    const answers: Record<string, string> = {};
    const targetCount = 25; // openingCount = min(5, ceil(25*0.2)) = 5

    for (let i = 0; i < 5; i += 1) {
      const next = pickNextHybridQuestion({
        targetCount,
        seed: 42,
        askedIds,
        answers,
      });
      expect(next).not.toBeNull();
      askedIds.push(next!.id);
      answers[next!.id] = next!.options[0].id;
    }

    // First 5 opening questions should cover all 5 distinct Chapters
    const chaptersCovered = new Set(askedIds.map((id) => AXIS_MAP[QUESTION_MAP[id].axisId].chapter));
    expect(chaptersCovered.size).toBe(5);

    // Phase 2 never repeats askedIds or excludedIds when pool remains
    const excludedIds = [ALL_QUESTIONS.find((q) => !askedIds.includes(q.id))!.id];
    const phase2Next = pickNextHybridQuestion({
      targetCount,
      seed: 42,
      askedIds,
      excludedIds,
      answers,
    });
    expect(phase2Next).not.toBeNull();
    expect(askedIds).not.toContain(phase2Next!.id);
    expect(excludedIds).not.toContain(phase2Next!.id);
    expect(countAvailableSwapPool(askedIds, excludedIds)).toBe(120 - 5 - 1);
  });

  it('assesses confidence tiers and computes partial reference scores for Ideologies', () => {
    const small = buildResultSnapshot('small', 15, {'sov-1': 'a', 'col-1': 'a'}, 15, '2026-01-01T00:00:00.000Z');
    const smallTop = matchIdeologies(small)[0] ?? null;
    expect(assessResultConfidence(small, smallTop).level).toBe('Preliminary');

    const fullAnswers: Record<string, string> = {};
    for (const q of ALL_QUESTIONS) {
      fullAnswers[q.id] = q.options[0].id;
    }
    const full = buildResultSnapshot('full', 120, fullAnswers, 120, '2026-01-01T00:00:00.000Z');
    const fullTop = matchIdeologies(full)[0] ?? null;
    const fullConf = assessResultConfidence(full, fullTop);
    expect(fullConf.level).toBe('Complete');
    expect(fullConf.axesCovered).toBe(20);

    const ref = computeIdeologyReferenceScores(IDEOLOGIES[0]);
    const refKeys = Object.keys(ref);
    expect(refKeys.length).toBeGreaterThan(0);
    for (const k of refKeys) {
      const val = ref[k as AxisId]!;
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThanOrEqual(100);
    }
  });
});

describe('QuizStore shared result isolation', () => {
  it('loads shared share-links into sharedResult without overwriting currentResult', () => {
    TestBed.configureTestingModule({});
    const store = TestBed.inject(QuizStore);
    const snap = buildResultSnapshot(
      'friend-snap',
      30,
      {'sov-1': 'a', 'col-1': 'b'},
      30,
      '2026-01-01T00:00:00.000Z',
    );
    const code = encodeShareCode(snap);

    expect(store.currentResult()).toBeNull();
    const loaded = store.loadSharedCode(code);
    expect(loaded).not.toBeNull();
    expect(store.sharedResult()?.answers).toEqual(snap.answers);
    expect(store.currentResult()).toBeNull();

    store.clearSharedResult();
    expect(store.sharedResult()).toBeNull();
  });
});

describe('color accents', () => {
  const surfaces = ['#ffffff', '#14161c'];
  const colors = [
    ...Object.values(ATOM_COLORS),
    ...Object.values(VALUE_COLORS),
    ...Object.values(IDEOLOGY_COLORS),
  ];

  it('derives readable text and solid-fill ink for every entity color', () => {
    for (const color of new Set(colors)) {
      expect(contrastRatio(inkOn(color), color)).toBeGreaterThanOrEqual(4.5);
      for (const surface of surfaces) {
        expect(contrastRatio(readableOn(color, surface), surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it.each([
    ['anarcho-capitalism', '#f4d527'],
    ['anarcho-syndicalism', '#e10000'],
    ['green anarchism', '#2cc772'],
    ['mutualism', '#ea910f'],
    ['social democracy', '#f52539'],
    ['national conservatism', '#132557'],
  ])('resolves %s to its tradition color', (name, color) => {
    expect(findTradition(name)?.primary).toBe(color);
  });

  it.each(['participatory democracy', 'confiscatory taxation', 'shareholder primacy'])(
    'ignores keywords buried inside words in %s',
    (name) => {
      expect(findTradition(name)?.primary).not.toBe(TRADITIONS.monarchism.primary);
    },
  );
});
