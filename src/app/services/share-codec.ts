import {AXIS_ORDER} from '../data/axes';
import {AxisId, AxisScore, QuizMode, ResultSnapshot} from '../data/models';
import {getQuestionCountByAxis, getQuestionsForMode} from '../data/questions';
import {buildResultSnapshot, computeSummaryMetrics} from './scoring';

const V2_FLAG = 0x08;
const BITS_PER_ANSWER = 3; // 0 = unanswered, 1..6 = option index 0..5

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function base64UrlToBytes(code: string): Uint8Array | null {
  try {
    const base64 = code.replaceAll('-', '+').replaceAll('_', '/');
    const padLen = (4 - (base64.length % 4)) % 4;
    const binary = atob(base64 + '='.repeat(padLen));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

/**
 * Stateless URL codec.
 * - v2 (default when answers are present): packs mode (1 byte) + every selected
 *   answer as 3 bits in canonical question order (13 / 24 / 46 bytes total).
 *   Rebuilds exact scores, answer-based Values, Answer Log, and Contradictions.
 * - v1 fallback (legacy 21-byte score-only links): still decoded cleanly.
 */
export function encodeShareCode(snapshot: ResultSnapshot): string {
  const modeCode = snapshot.mode === 30 ? 1 : snapshot.mode === 60 ? 2 : 3;

  if (!snapshot.isSharedSnapshot && Object.keys(snapshot.answers).length > 0) {
    const questions = getQuestionsForMode(snapshot.mode);
    const payloadBytes = Math.ceil((questions.length * BITS_PER_ANSWER) / 8);
    const bytes = new Uint8Array(1 + payloadBytes);
    bytes[0] = V2_FLAG | modeCode;

    let bitPos = 0;
    for (const q of questions) {
      const chosenId = snapshot.answers[q.id];
      const optIdx = chosenId ? q.options.findIndex((o) => o.id === chosenId) : -1;
      const val = optIdx >= 0 && optIdx <= 5 ? optIdx + 1 : 0;

      for (let b = 0; b < BITS_PER_ANSWER; b += 1) {
        if (((val >> b) & 1) === 1) {
          const byteIdx = 1 + (bitPos >> 3);
          const bitOffset = bitPos & 7;
          bytes[byteIdx] |= 1 << bitOffset;
        }
        bitPos += 1;
      }
    }

    return bytesToBase64Url(bytes);
  }

  // Legacy v1 score-only format fallback
  const bytes = new Uint8Array(21);
  bytes[0] = modeCode;
  AXIS_ORDER.forEach((id, i) => {
    const val = Math.max(0, Math.min(100, Math.round(snapshot.scores[id].score)));
    bytes[i + 1] = val;
  });
  return bytesToBase64Url(bytes);
}

export function buildShareUrl(snapshot: ResultSnapshot, baseUrl: string): string {
  const code = encodeShareCode(snapshot);
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const url = new URL('results', normalizedBase);
  url.searchParams.set('s', code);
  return url.toString();
}

export function decodeShareCode(code: string): ResultSnapshot | null {
  const sanitized = code.trim();
  if (!sanitized || sanitized.length < 16 || sanitized.length > 80) {
    return null;
  }

  const bytes = base64UrlToBytes(sanitized);
  if (!bytes || bytes.length < 13) {
    return null;
  }

  const header = bytes[0];

  // v2 lossless answer-packed share link
  if ((header & V2_FLAG) === V2_FLAG) {
    const modeCode = header & 0x03;
    if (modeCode !== 1 && modeCode !== 2 && modeCode !== 3) {
      return null;
    }
    const mode: QuizMode = modeCode === 1 ? 30 : modeCode === 2 ? 60 : 120;
    const questions = getQuestionsForMode(mode);
    const expectedBytes = 1 + Math.ceil((questions.length * BITS_PER_ANSWER) / 8);
    if (bytes.length !== expectedBytes) {
      return null;
    }

    const answers: Record<string, string> = {};
    let bitPos = 0;
    for (const q of questions) {
      let val = 0;
      for (let b = 0; b < BITS_PER_ANSWER; b += 1) {
        const byteIdx = 1 + (bitPos >> 3);
        const bitOffset = bitPos & 7;
        if (((bytes[byteIdx] >> bitOffset) & 1) === 1) {
          val |= 1 << b;
        }
        bitPos += 1;
      }
      if (val > 0) {
        const opt = q.options[val - 1];
        if (!opt) {
          return null;
        }
        answers[q.id] = opt.id;
      }
    }

    return buildResultSnapshot(
      `shared-${sanitized}`,
      mode,
      answers,
      questions.length,
      new Date().toISOString(),
    );
  }

  // Legacy v1 score-only link (21 bytes)
  if (bytes.length !== 21 || (header !== 1 && header !== 2 && header !== 3)) {
    return null;
  }
  const mode: QuizMode = header === 1 ? 30 : header === 2 ? 60 : 120;
  const scores = {} as Record<AxisId, AxisScore>;
  for (let i = 0; i < AXIS_ORDER.length; i += 1) {
    const value = bytes[i + 1];
    if (value < 0 || value > 100) {
      return null;
    }
    const id = AXIS_ORDER[i];
    scores[id] = {
      axisId: id,
      score: value,
      sampleCount: getQuestionCountByAxis(id, mode),
    };
  }
  const {meanDisplacement, strongAxisCount} = computeSummaryMetrics(scores);
  return {
    id: `shared-${sanitized}`,
    mode,
    completedAt: new Date().toISOString(),
    answeredCount: mode,
    totalQuestions: mode,
    scores,
    answers: {},
    meanDisplacement,
    strongAxisCount,
    isSharedSnapshot: true,
  };
}
