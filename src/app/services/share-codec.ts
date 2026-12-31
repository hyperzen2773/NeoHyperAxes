import {AXIS_ORDER} from '../data/axes';
import {AxisId, AxisScore, QuizMode, ResultSnapshot} from '../data/models';
import {
  ALL_QUESTIONS,
  getQuestionCountByAxis,
  getQuestionsForMode,
  QUESTION_MAP,
} from '../data/questions';
import {buildResultSnapshot, computeSummaryMetrics} from './scoring';

const V2_FLAG = 0x08;
const V3_HEADER_SPARSE = 0x10;
const V3_HEADER_DENSE = 0x11;
const BITS_PER_ANSWER = 3; // 0 = unanswered, 1..6 = option index 0..5

/**
 * Frozen canonical v3 question ID index (0..119) so future additions or reordering
 * of ALL_QUESTIONS never shift or corrupt previously generated v3 share links.
 */
const V3_CANONICAL_QUESTION_IDS: readonly string[] = [
  'sov-1', 'sov-2', 'sov-3', 'sov-4', 'sov-5', 'sov-6',
  'pol-1', 'pol-2', 'pol-3', 'pol-4', 'pol-5', 'pol-6',
  'jur-1', 'jur-2', 'jur-3', 'jur-4', 'jur-5', 'jur-6',
  'pen-1', 'pen-2', 'pen-3', 'pen-4', 'pen-5', 'pen-6',
  'prp-1', 'prp-2', 'prp-3', 'prp-4', 'prp-5', 'prp-6',
  'alc-1', 'alc-2', 'alc-3', 'alc-4', 'alc-5', 'alc-6',
  'dst-1', 'dst-2', 'dst-3', 'dst-4', 'dst-5', 'dst-6',
  'lab-1', 'lab-2', 'lab-3', 'lab-4', 'lab-5', 'lab-6',
  'str-1', 'str-2', 'str-3', 'str-4', 'str-5', 'str-6',
  'col-1', 'col-2', 'col-3', 'col-4', 'col-5', 'col-6',
  'ter-1', 'ter-2', 'ter-3', 'ter-4', 'ter-5', 'ter-6',
  'tmp-1', 'tmp-2', 'tmp-3', 'tmp-4', 'tmp-5', 'tmp-6',
  'acc-1', 'acc-2', 'acc-3', 'acc-4', 'acc-5', 'acc-6',
  'coe-1', 'coe-2', 'coe-3', 'coe-4', 'coe-5', 'coe-6',
  'nrm-1', 'nrm-2', 'nrm-3', 'nrm-4', 'nrm-5', 'nrm-6',
  'axl-1', 'axl-2', 'axl-3', 'axl-4', 'axl-5', 'axl-6',
  'epi-1', 'epi-2', 'epi-3', 'epi-4', 'epi-5', 'epi-6',
  'met-1', 'met-2', 'met-3', 'met-4', 'met-5', 'met-6',
  'bio-1', 'bio-2', 'bio-3', 'bio-4', 'bio-5', 'bio-6',
  'emb-1', 'emb-2', 'emb-3', 'emb-4', 'emb-5', 'emb-6',
];

const V3_INDEX_BY_ID: ReadonlyMap<string, number> = (() => {
  const map = new Map<string, number>();
  V3_CANONICAL_QUESTION_IDS.forEach((id, idx) => map.set(id, idx));
  // Append any extra future questions deterministically after index 119
  let nextIdx = V3_CANONICAL_QUESTION_IDS.length;
  for (const q of ALL_QUESTIONS) {
    if (!map.has(q.id)) {
      map.set(q.id, nextIdx++);
    }
  }
  return map;
})();

const V3_ID_BY_INDEX: readonly string[] = (() => {
  const arr = [...V3_CANONICAL_QUESTION_IDS];
  for (const q of ALL_QUESTIONS) {
    if (!V3_CANONICAL_QUESTION_IDS.includes(q.id)) {
      arr.push(q.id);
    }
  }
  return arr;
})();

function crc8(bytes: Uint8Array, start = 0, end = bytes.length): number {
  let crc = 0x5a;
  for (let i = start; i < end; i += 1) {
    crc ^= bytes[i];
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc & 0x80) !== 0 ? ((crc << 1) ^ 0x07) & 0xff : (crc << 1) & 0xff;
    }
  }
  return crc;
}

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
 * - v3 (default when answers are present): question-order-independent canonical ID encoding
 *   supporting arbitrary 1..120 target counts, adaptive/swapped question subsets, and CRC-8
 *   integrity verification. Uses compact sparse pairs for <= 16 answers and 3-bit dense packing above.
 * - v2 (legacy 30/60/120 answer-packed links): decoded cleanly.
 * - v1 (legacy 21-byte score-only links): decoded cleanly.
 */
export function encodeShareCode(snapshot: ResultSnapshot): string {
  if (!snapshot.isSharedSnapshot && Object.keys(snapshot.answers).length > 0) {
    const entries: {qIdx: number; optIdx: number}[] = [];
    for (const [qId, optId] of Object.entries(snapshot.answers)) {
      const qIdx = V3_INDEX_BY_ID.get(qId);
      const q = QUESTION_MAP[qId];
      if (qIdx === undefined || !q) continue;
      const optIdx = q.options.findIndex((o) => o.id === optId);
      if (optIdx >= 0 && optIdx <= 5) {
        entries.push({qIdx, optIdx});
      }
    }

    const totalQ = Math.max(1, Math.min(ALL_QUESTIONS.length, Math.round(snapshot.totalQuestions || entries.length)));

    if (entries.length > 0 && entries.length <= 16 && entries.every((e) => e.qIdx < 256)) {
      // Sparse v3 format: [header, totalQ, crc8, count, ...(qIdx, optIdx)]
      const bytes = new Uint8Array(4 + entries.length * 2);
      bytes[0] = V3_HEADER_SPARSE;
      bytes[1] = totalQ;
      bytes[3] = entries.length;
      entries.forEach((e, i) => {
        bytes[4 + i * 2] = e.qIdx;
        bytes[4 + i * 2 + 1] = e.optIdx;
      });
      // Compute CRC over header, totalQ, and payload (skipping byte 2 which holds CRC)
      const crcInput = new Uint8Array(bytes.length - 1);
      crcInput[0] = bytes[0];
      crcInput[1] = bytes[1];
      crcInput.set(bytes.subarray(3), 2);
      bytes[2] = crc8(crcInput);
      return bytesToBase64Url(bytes);
    }

    if (entries.length > 0) {
      // Dense v3 format: [header, totalQ, crc8, ...3-bit packed canonical question table]
      const tableLen = V3_ID_BY_INDEX.length;
      const payloadBytes = Math.ceil((tableLen * BITS_PER_ANSWER) / 8);
      const bytes = new Uint8Array(3 + payloadBytes);
      bytes[0] = V3_HEADER_DENSE;
      bytes[1] = totalQ;

      const valByIdx = new Map<number, number>();
      for (const e of entries) valByIdx.set(e.qIdx, e.optIdx + 1);

      let bitPos = 0;
      for (let qIdx = 0; qIdx < tableLen; qIdx += 1) {
        const val = valByIdx.get(qIdx) ?? 0;
        for (let b = 0; b < BITS_PER_ANSWER; b += 1) {
          if (((val >> b) & 1) === 1) {
            const byteIdx = 3 + (bitPos >> 3);
            const bitOffset = bitPos & 7;
            bytes[byteIdx] |= 1 << bitOffset;
          }
          bitPos += 1;
        }
      }

      const crcInput = new Uint8Array(bytes.length - 1);
      crcInput[0] = bytes[0];
      crcInput[1] = bytes[1];
      crcInput.set(bytes.subarray(3), 2);
      bytes[2] = crc8(crcInput);
      return bytesToBase64Url(bytes);
    }
  }

  // Legacy v1 score-only format fallback
  const legacyModeCode = snapshot.mode === 30 ? 1 : snapshot.mode === 60 ? 2 : 3;
  const bytes = new Uint8Array(21);
  bytes[0] = legacyModeCode;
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

export function extractShareCodeFromInput(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;
  if (trimmed.includes('://') || trimmed.includes('?')) {
    try {
      const normalized = trimmed.startsWith('http') ? trimmed : `https://example.com/${trimmed.replace(/^\/+/, '')}`;
      const url = new URL(normalized);
      const param = url.searchParams.get('s');
      return param ? param.trim() : null;
    } catch {
      return null;
    }
  }
  return trimmed;
}

export function decodeShareCode(code: string): ResultSnapshot | null {
  const sanitized = code.trim();
  if (!sanitized || sanitized.length < 6 || sanitized.length > 120) {
    return null;
  }

  const bytes = base64UrlToBytes(sanitized);
  if (!bytes || bytes.length < 6) {
    return null;
  }

  const header = bytes[0];

  // v3 sparse canonical answer-packed share link
  if (header === V3_HEADER_SPARSE) {
    if (bytes.length < 6) return null;
    const totalQ = bytes[1];
    const expectedCrc = bytes[2];
    const count = bytes[3];
    if (totalQ < 1 || totalQ > ALL_QUESTIONS.length || count < 1 || bytes.length !== 4 + count * 2) {
      return null;
    }
    const crcInput = new Uint8Array(bytes.length - 1);
    crcInput[0] = bytes[0];
    crcInput[1] = bytes[1];
    crcInput.set(bytes.subarray(3), 2);
    if (crc8(crcInput) !== expectedCrc) {
      return null;
    }

    const answers: Record<string, string> = {};
    for (let i = 0; i < count; i += 1) {
      const qIdx = bytes[4 + i * 2];
      const optIdx = bytes[4 + i * 2 + 1];
      const qId = V3_ID_BY_INDEX[qIdx];
      const q = qId ? QUESTION_MAP[qId] : undefined;
      const opt = q?.options[optIdx];
      if (!q || !opt) return null;
      answers[q.id] = opt.id;
    }

    return buildResultSnapshot(
      `shared-${sanitized}`,
      totalQ,
      answers,
      totalQ,
      new Date().toISOString(),
    );
  }

  // v3 dense canonical answer-packed share link
  if (header === V3_HEADER_DENSE) {
    const tableLen = V3_ID_BY_INDEX.length;
    const payloadBytes = Math.ceil((tableLen * BITS_PER_ANSWER) / 8);
    if (bytes.length !== 3 + payloadBytes) return null;
    const totalQ = bytes[1];
    const expectedCrc = bytes[2];
    if (totalQ < 1 || totalQ > ALL_QUESTIONS.length) return null;

    const crcInput = new Uint8Array(bytes.length - 1);
    crcInput[0] = bytes[0];
    crcInput[1] = bytes[1];
    crcInput.set(bytes.subarray(3), 2);
    if (crc8(crcInput) !== expectedCrc) {
      return null;
    }

    const answers: Record<string, string> = {};
    let bitPos = 0;
    for (let qIdx = 0; qIdx < tableLen; qIdx += 1) {
      let val = 0;
      for (let b = 0; b < BITS_PER_ANSWER; b += 1) {
        const byteIdx = 3 + (bitPos >> 3);
        const bitOffset = bitPos & 7;
        if (((bytes[byteIdx] >> bitOffset) & 1) === 1) {
          val |= 1 << b;
        }
        bitPos += 1;
      }
      if (val > 0) {
        const qId = V3_ID_BY_INDEX[qIdx];
        const q = qId ? QUESTION_MAP[qId] : undefined;
        const opt = q?.options[val - 1];
        if (!q || !opt) return null;
        answers[q.id] = opt.id;
      }
    }

    return buildResultSnapshot(
      `shared-${sanitized}`,
      totalQ,
      answers,
      totalQ,
      new Date().toISOString(),
    );
  }

  // v2 lossless answer-packed share link (legacy 30 / 60 / 120)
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
