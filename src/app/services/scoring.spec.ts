import {describe, expect, it} from 'vitest';
import {AXIS_ORDER} from '../data/axes';
import {IDEOLOGIES} from '../data/ideologies';
import {
  AXIS_COLORS,
  GROUP_PALETTE,
  IDEOLOGY_COLORS,
  POLE_COLORS,
  VALUE_COLORS,
} from '../data/palette';
import {AxisId, AxisScore, QuizMode} from '../data/models';
import {getQuestionsForMode, QUESTION_MAP} from '../data/questions';
import {VALUE_RULES} from '../data/values';
import {
  buildResultSnapshot,
  compareIdeologyWithAnswers,
  evaluateDerivedValues,
  findClosestByGroup,
  findContradictions,
  getDominantPoleLabel,
  getIntensityLabel,
  isBalancedScore,
  matchIdeologies,
} from './scoring';
import {buildShareUrl, decodeShareCode, encodeShareCode} from './share-codec';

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

describe('VALUE_RULES (120) and IDEOLOGIES (360) integrity', () => {
  it('defines 120 unique Values referencing only existing questions and valid options', () => {
    expect(VALUE_RULES.length).toBe(120);
    expect(new Set(VALUE_RULES.map((v) => v.id)).size).toBe(120);
    expect(new Set(VALUE_RULES.map((v) => v.name)).size).toBe(120);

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

  it('defines 360 unique Ideologies with unique criteria signatures using valid questions and options', () => {
    expect(IDEOLOGIES.length).toBe(360);
    expect(new Set(IDEOLOGIES.map((i) => i.id)).size).toBe(360);
    expect(new Set(IDEOLOGIES.map((i) => i.name)).size).toBe(360);

    const signatures = new Set<string>();
    const q30 = new Set(getQuestionsForMode(30).map((q) => q.id));

    for (const idg of IDEOLOGIES) {
      expect(idg.criteria.length).toBeGreaterThanOrEqual(12);
      const qIdsIn30 = idg.criteria.filter((c) => q30.has(c.questionId)).length;
      expect(qIdsIn30, `${idg.id} has too few 30Q criteria`).toBeGreaterThanOrEqual(5);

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

    expect(signatures.size).toBe(360);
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
    expect(ids).toContain('val-natural-law');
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
    expect(ranked.length).toBe(360);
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
      expect(item.totalIdeologies).toBe(360);
    }
  });
});

describe('Balanced threshold & helpers', () => {
  it('uses the 43..57 Balanced band consistently', () => {
    expect(isBalancedScore(43)).toBe(true);
    expect(isBalancedScore(50)).toBe(true);
    expect(isBalancedScore(57)).toBe(true);
    expect(isBalancedScore(42)).toBe(false);
    expect(isBalancedScore(58)).toBe(false);
    expect(getIntensityLabel(45)).toBe('Balanced');
    expect(getIntensityLabel(65)).toBe('Leaning');
    expect(getIntensityLabel(80)).toBe('Strong');
    expect(getIntensityLabel(92)).toBe('Very Strong');
    expect(getDominantPoleLabel('sovereignty', 54)).toBe('Balanced');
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

  it('assigns a unique color to every Group (5), Axis (20), Pole (40), Value (120), and Ideology (360)', () => {
    const groupColors = Object.values(GROUP_PALETTE).map((c) => c.color.toLowerCase());
    expect(groupColors.length).toBe(5);
    expect(new Set(groupColors).size).toBe(5);

    const axisColors = AXIS_ORDER.map((id) => AXIS_COLORS[id].toLowerCase());
    expect(axisColors.length).toBe(20);
    expect(new Set(axisColors).size).toBe(20);

    const poleColors = AXIS_ORDER.flatMap((id) => [
      POLE_COLORS[id].a.toLowerCase(),
      POLE_COLORS[id].b.toLowerCase(),
    ]);
    expect(poleColors.length).toBe(40);
    expect(new Set(poleColors).size).toBe(40);

    const valueColors = VALUE_RULES.map((v) => VALUE_COLORS[v.id].toLowerCase());
    expect(valueColors.length).toBe(120);
    expect(new Set(valueColors).size).toBe(120);

    const ideologyColors = IDEOLOGIES.map((i) => IDEOLOGY_COLORS[i.id].toLowerCase());
    expect(ideologyColors.length).toBe(360);
    expect(new Set(ideologyColors).size).toBe(360);
  });
});
