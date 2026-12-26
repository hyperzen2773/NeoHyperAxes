import {AXES, AXIS_CHAPTERS} from '../data/axes';
import {
  AXIS_ICON_MAP,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getIdeologyColor,
  getPoleColor,
  getValueColor,
} from '../data/palette';
import {
  AxisChapter,
  AxisDef,
  DerivedValueMatch,
  IdeologyMatch,
  ResultSnapshot,
} from '../data/models';
import {ThemeMode} from './theme';
import {
  computeSummaryMetrics,
  getIntensityLabel,
  isBalancedScore,
} from './scoring';

interface CardThemePalette {
  readonly mode: ThemeMode;
  readonly canvas: string;
  readonly paper: string;
  readonly surface: string;
  readonly track: string;
  readonly hairline: string;
  readonly divider: string;
  readonly ink: string;
  readonly muted: string;
  readonly faint: string;
  readonly unanswered: string;
  readonly barBorder: string;
  readonly centerTick: string;
  readonly valuesAccent: string;
}

const LIGHT_PALETTE: CardThemePalette = {
  mode: 'light',
  canvas: '#F4F4F5',
  paper: '#FFFFFF',
  surface: '#FAFAFB',
  track: '#E9E9EC',
  hairline: '#E2E2E4',
  divider: '#EFEFF1',
  ink: '#111111',
  muted: '#58585E',
  faint: '#76767C',
  unanswered: '#C8C8CE',
  barBorder: 'rgba(17,17,17,0.08)',
  centerTick: 'rgba(17,17,17,0.28)',
  valuesAccent: '#366146',
};

const DARK_PALETTE: CardThemePalette = {
  mode: 'dark',
  canvas: '#0A0A0B',
  paper: '#161618',
  surface: '#1D1D21',
  track: '#25252B',
  hairline: '#2A2A2F',
  divider: '#232328',
  ink: '#F4F4F5',
  muted: '#A1A1AA',
  faint: '#7A7A85',
  unanswered: '#3A3A42',
  barBorder: 'rgba(255,255,255,0.12)',
  centerTick: 'rgba(255,255,255,0.38)',
  valuesAccent: '#78AD8C',
};

const FONT_DISPLAY = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
const FONT_BODY = '"DM Sans", system-ui, -apple-system, sans-serif';
const FONT_MONO = '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace';

interface CardContext {
  readonly palette: CardThemePalette;
  readonly snapshot: ResultSnapshot;
  readonly ideologies: readonly IdeologyMatch[];
  readonly values: readonly DerivedValueMatch[];
  readonly topMatch: IdeologyMatch | undefined;
  readonly runners: readonly IdeologyMatch[];
  readonly accent: string;
  readonly accentText: string;
  readonly editionLabel: string;
  readonly dateLabel: string;
  readonly plottedCount: number;
  readonly leftCount: number;
  readonly balCount: number;
  readonly rightCount: number;
  readonly avgLean: number;
  readonly strongCount: number;
  readonly groupedAxes: readonly {
    readonly chapter: AxisChapter;
    readonly axes: readonly AxisDef[];
  }[];
}

/**
 * Generates and downloads two compact 12Axes-inspired NeoHyperAxes PNG result
 * cards simultaneously, matching the user's active theme (`light` or `dark`):
 *   1. Portrait  1080 × 1920 (9:16 — story / mobile / Discord / Reddit)
 *   2. Landscape 1920 × 1080 (16:9 — desktop / X / banner)
 *
 * Preserves all 20 axes (with unique Group/Axis/Pole colors and vector icons)
 * plus answer-derived Value names, icons, and unique colors, without long prose.
 */
export async function downloadProfileCardPng(
  snapshot: ResultSnapshot,
  ideologies: readonly IdeologyMatch[],
  values: readonly DerivedValueMatch[],
  themeMode: ThemeMode = 'light',
): Promise<void> {
  if (typeof document === 'undefined') {
    return;
  }

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Continue with system fallback fonts if webfont loading fails.
  }

  const cardCtx = buildCardContext(snapshot, ideologies, values, themeMode);
  const portraitCanvas = renderPortraitCard(cardCtx);
  const landscapeCanvas = renderLandscapeCard(cardCtx);

  const [portraitBlob, landscapeBlob] = await Promise.all([
    canvasToBlob(portraitCanvas),
    canvasToBlob(landscapeCanvas),
  ]);

  const baseName = `neohyperaxes-${snapshot.mode}q-${themeMode}`;
  triggerBlobDownload(portraitBlob, `${baseName}-1080x1920.png`);
  // Space the second download briefly so browsers do not swallow it.
  await delay(220);
  triggerBlobDownload(landscapeBlob, `${baseName}-1920x1080.png`);
}

function buildCardContext(
  snapshot: ResultSnapshot,
  ideologies: readonly IdeologyMatch[],
  values: readonly DerivedValueMatch[],
  themeMode: ThemeMode,
): CardContext {
  const palette = themeMode === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
  const topMatch = ideologies[0];
  const runners = ideologies.slice(1, 4);
  const metrics = computeSummaryMetrics(snapshot.scores);
  const plottedAxes = AXES.filter((a) => snapshot.scores[a.id].sampleCount > 0);
  const leftCount = plottedAxes.filter(
    (a) => !isBalancedScore(snapshot.scores[a.id].score) && snapshot.scores[a.id].score < 50,
  ).length;
  const balCount = plottedAxes.filter((a) => isBalancedScore(snapshot.scores[a.id].score)).length;
  const rightCount = plottedAxes.filter(
    (a) => !isBalancedScore(snapshot.scores[a.id].score) && snapshot.scores[a.id].score > 50,
  ).length;

  const editionLabel =
    snapshot.mode === 30
      ? 'QUICK · 30 Q'
      : snapshot.mode === 60
        ? 'STANDARD · 60 Q'
        : 'DEEP · 120 Q';

  const dateLabel = new Date(snapshot.completedAt)
    .toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: 'numeric'})
    .toUpperCase();

  const groupedAxes = AXIS_CHAPTERS.map((chapter) => ({
    chapter,
    axes: AXES.filter((a) => a.chapter === chapter),
  }));

  const rawAccent = topMatch ? getIdeologyColor(topMatch.ideology.id) : palette.ink;
  const accentText =
    topMatch && palette.mode === 'dark' ? mixWithWhite(rawAccent, 0.36) : rawAccent;

  return {
    palette,
    snapshot,
    ideologies,
    values,
    topMatch,
    runners,
    accent: rawAccent,
    accentText,
    editionLabel,
    dateLabel,
    plottedCount: plottedAxes.length,
    leftCount,
    balCount,
    rightCount,
    avgLean: metrics.meanDisplacement,
    strongCount: metrics.strongAxisCount,
    groupedAxes,
  };
}

function readableAccent(hex: string, mode: ThemeMode): string {
  return mode === 'dark' ? mixWithWhite(hex, 0.36) : hex;
}

// ── Portrait 1080 × 1920 ────────────────────────────────────────────────────

function renderPortraitCard(data: CardContext): HTMLCanvasElement {
  const width = 1080;
  const height = 1920;
  const {canvas, ctx} = createCanvas(width, height);
  const p = data.palette;

  const padX = 44;
  const contentW = width - padX * 2;

  ctx.fillStyle = p.canvas;
  ctx.fillRect(0, 0, width, height);

  // Header (0..198)
  const headerH = 198;
  ctx.fillStyle = p.paper;
  ctx.fillRect(0, 0, width, headerH);
  ctx.fillStyle = p.hairline;
  ctx.fillRect(0, headerH - 1, width, 1);
  ctx.fillStyle = data.accent;
  ctx.fillRect(0, 0, width, 6);

  ctx.fillStyle = p.faint;
  ctx.font = `500 12px ${FONT_MONO}`;
  ctx.fillText(`NEOHYPERAXES  ·  ${data.editionLabel}`, padX, 34);
  ctx.textAlign = 'right';
  ctx.fillText(data.dateLabel, width - padX, 34);
  ctx.textAlign = 'left';

  ctx.fillStyle = p.muted;
  ctx.font = `700 11px ${FONT_DISPLAY}`;
  ctx.fillText('CLOSEST IDEOLOGY MATCH', padX, 62);

  fitText(
    ctx,
    data.topMatch ? data.topMatch.ideology.name : 'No Match Yet',
    padX,
    104,
    contentW - 210,
    42,
    '800',
    FONT_DISPLAY,
    p.ink,
  );

  if (data.topMatch) {
    ctx.fillStyle = data.accent;
    ctx.beginPath();
    ctx.arc(padX + 4.5, 128, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = p.muted;
    ctx.font = `500 14px ${FONT_BODY}`;
    ctx.fillText(
      `${data.topMatch.ideology.family}  ·  ${data.topMatch.exactMatches}/${data.topMatch.evaluatedQuestions} exact Q  ·  ${data.values.length} Values`,
      padX + 16,
      133,
    );

    ctx.textAlign = 'right';
    ctx.fillStyle = data.accentText;
    ctx.font = `800 54px ${FONT_DISPLAY}`;
    ctx.fillText(`${data.topMatch.similarity}%`, width - padX, 108);
    ctx.fillStyle = p.muted;
    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillText('MATCH', width - padX, 130);
    ctx.textAlign = 'left';
  }

  // Compact Runner-Up bar inside header bottom
  ctx.fillStyle = p.divider;
  ctx.fillRect(padX, 148, contentW, 1);

  if (data.runners.length > 0) {
    const slotW = contentW / data.runners.length;
    data.runners.forEach((m, idx) => {
      const rx = padX + idx * slotW;
      const pColor = getIdeologyColor(m.ideology.id);
      const pTextColor = readableAccent(pColor, p.mode);
      if (idx > 0) {
        ctx.fillStyle = p.divider;
        ctx.fillRect(rx - 10, 160, 1, 24);
      }
      ctx.fillStyle = pColor;
      ctx.beginPath();
      ctx.arc(rx + 5, 173, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.faint;
      ctx.font = `600 11px ${FONT_MONO}`;
      ctx.fillText(`#${idx + 2}`, rx + 15, 177);

      ctx.fillStyle = p.ink;
      ctx.font = `600 12.5px ${FONT_DISPLAY}`;
      ctx.fillText(truncateText(ctx, m.ideology.name, slotW - 98), rx + 36, 177);

      ctx.textAlign = 'right';
      ctx.fillStyle = pTextColor;
      ctx.font = `700 12.5px ${FONT_MONO}`;
      ctx.fillText(`${m.similarity}%`, rx + slotW - 20, 177);
      ctx.textAlign = 'left';
    });
  } else {
    ctx.fillStyle = p.faint;
    ctx.font = `500 12px ${FONT_MONO}`;
    ctx.fillText(`${data.plottedCount}/20 AXES RECORDED`, padX, 177);
  }

  // 5 Group cards (2×2 axes per card) — y: 216..1472
  let y = 216;
  const groupCardH = 240;
  const groupGap = 14;

  for (const group of data.groupedAxes) {
    drawGroupCardGrid2x2(ctx, padX, y, contentW, groupCardH, group.chapter, group.axes, data);
    y += groupCardH + groupGap;
  }

  // Values card — y: 1490..1842
  drawValuesCard(ctx, padX, 1490, contentW, 352, data, 'portrait');

  // Footer — y: 1860..1920
  drawFooter(ctx, width, 1860, padX, data, false);

  return canvas;
}

// ── Landscape 1920 × 1080 ───────────────────────────────────────────────────

function renderLandscapeCard(data: CardContext): HTMLCanvasElement {
  const width = 1920;
  const height = 1080;
  const {canvas, ctx} = createCanvas(width, height);
  const p = data.palette;

  const padX = 48;
  const contentW = width - padX * 2;

  ctx.fillStyle = p.canvas;
  ctx.fillRect(0, 0, width, height);

  // Header (0..152)
  const headerH = 152;
  ctx.fillStyle = p.paper;
  ctx.fillRect(0, 0, width, headerH);
  ctx.fillStyle = p.hairline;
  ctx.fillRect(0, headerH - 1, width, 1);
  ctx.fillStyle = data.accent;
  ctx.fillRect(0, 0, width, 6);

  ctx.fillStyle = p.faint;
  ctx.font = `500 12px ${FONT_MONO}`;
  ctx.fillText(`NEOHYPERAXES  ·  ${data.editionLabel}  ·  ${data.dateLabel}`, padX, 34);

  fitText(
    ctx,
    data.topMatch ? data.topMatch.ideology.name : 'No Match Yet',
    padX,
    92,
    920,
    48,
    '800',
    FONT_DISPLAY,
    p.ink,
  );

  if (data.topMatch) {
    ctx.fillStyle = data.accent;
    ctx.beginPath();
    ctx.arc(padX + 5, 121, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.muted;
    ctx.font = `500 15px ${FONT_BODY}`;
    ctx.fillText(
      `${data.topMatch.ideology.family}  ·  ${data.topMatch.exactMatches}/${data.topMatch.evaluatedQuestions} exact Q  ·  ${data.plottedCount}/20 axes  ·  ${data.values.length} Values`,
      padX + 18,
      126,
    );
  }

  // Center-right Runner-Ups (#2–#4)
  if (data.runners.length > 0) {
    const rx = 1040;
    const rw = 570;
    ctx.fillStyle = p.hairline;
    ctx.fillRect(rx - 28, 28, 1, 96);

    ctx.fillStyle = p.faint;
    ctx.font = `600 10.5px ${FONT_MONO}`;
    ctx.fillText('NEXT CLOSEST IDEOLOGIES', rx, 34);

    data.runners.forEach((m, idx) => {
      const ry = 60 + idx * 29;
      const pColor = getIdeologyColor(m.ideology.id);
      const pTextColor = readableAccent(pColor, p.mode);

      ctx.fillStyle = pColor;
      ctx.beginPath();
      ctx.arc(rx + 5, ry - 4, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.faint;
      ctx.font = `600 11.5px ${FONT_MONO}`;
      ctx.fillText(`#${idx + 2}`, rx + 16, ry);

      ctx.fillStyle = p.ink;
      ctx.font = `600 14px ${FONT_DISPLAY}`;
      ctx.fillText(truncateText(ctx, m.ideology.name, rw - 110), rx + 40, ry);

      ctx.textAlign = 'right';
      ctx.fillStyle = pTextColor;
      ctx.font = `700 14px ${FONT_MONO}`;
      ctx.fillText(`${m.similarity}%`, rx + rw, ry);
      ctx.textAlign = 'left';
    });
  }

  // Far right primary match score
  if (data.topMatch) {
    ctx.fillStyle = p.hairline;
    ctx.fillRect(1642, 28, 1, 96);

    ctx.textAlign = 'right';
    ctx.fillStyle = data.accentText;
    ctx.font = `800 62px ${FONT_DISPLAY}`;
    ctx.fillText(`${data.topMatch.similarity}%`, width - padX, 94);
    ctx.fillStyle = p.muted;
    ctx.font = `600 12px ${FONT_MONO}`;
    ctx.fillText('MATCH', width - padX, 122);
    ctx.textAlign = 'left';
  }

  // 3 × 2 grid: 5 Group cards + 1 Values card (y: 172..1018)
  const colGap = 22;
  const rowGap = 22;
  const cardW = (contentW - colGap * 2) / 3;
  const cardH = 412;
  const startY = 172;

  data.groupedAxes.forEach((group, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const gx = padX + col * (cardW + colGap);
    const gy = startY + row * (cardH + rowGap);
    drawGroupCardStacked(ctx, gx, gy, cardW, cardH, group.chapter, group.axes, data);
  });

  // Slot 6: Values card
  drawValuesCard(
    ctx,
    padX + 2 * (cardW + colGap),
    startY + cardH + rowGap,
    cardW,
    cardH,
    data,
    'landscape',
  );

  // Footer (y: 1030..1080)
  drawFooter(ctx, width, 1030, padX, data, true);

  return canvas;
}

// ── Shared Group & Axis Renderers ───────────────────────────────────────────

function drawGroupHeader(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  chapter: AxisChapter,
  palette: CardThemePalette,
): void {
  const gColor = getGroupColor(chapter);
  const gTextColor = readableAccent(gColor, palette.mode);
  const badgeSize = 22;
  roundRect(ctx, x + 18, y + (h - badgeSize) / 2, badgeSize, badgeSize, 6);
  ctx.fillStyle = gColor;
  ctx.fill();
  drawVectorIcon(
    ctx,
    getGroupIcon(chapter),
    x + 18 + badgeSize / 2,
    y + h / 2,
    13,
    '#FFFFFF',
  );

  ctx.fillStyle = gTextColor;
  ctx.font = `800 12.5px ${FONT_DISPLAY}`;
  ctx.fillText(chapter.toUpperCase(), x + 48, y + h / 2 + 4.5);

  ctx.fillStyle = palette.hairline;
  ctx.fillRect(x + 18, y + h - 1, w - 36, 1);
  ctx.fillStyle = gColor;
  ctx.fillRect(x + 18, y + h - 2, 76, 2);
}

function drawGroupCardGrid2x2(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  chapter: AxisChapter,
  axes: readonly AxisDef[],
  data: CardContext,
): void {
  const p = data.palette;
  drawCard(ctx, x, y, w, h, p.paper, p.hairline);
  const headerH = 38;
  drawGroupHeader(ctx, x, y, w, headerH, chapter, p);

  const padInner = 20;
  const colGap = 24;
  const rowGap = 10;
  const cellW = (w - padInner * 2 - colGap) / 2;
  const cellH = (h - headerH - 24 - rowGap) / 2;

  axes.forEach((axis, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const ax = x + padInner + col * (cellW + colGap);
    const ay = y + headerH + 12 + row * (cellH + rowGap);
    drawAxisCell(ctx, ax, ay, cellW, cellH, axis, data, 28);
  });
}

function drawGroupCardStacked(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  chapter: AxisChapter,
  axes: readonly AxisDef[],
  data: CardContext,
): void {
  const p = data.palette;
  drawCard(ctx, x, y, w, h, p.paper, p.hairline);
  const headerH = 42;
  drawGroupHeader(ctx, x, y, w, headerH, chapter, p);

  const padInner = 20;
  const rowGap = 10;
  const cellW = w - padInner * 2;
  const cellH = (h - headerH - 24 - rowGap * 3) / 4;

  axes.forEach((axis, idx) => {
    const ay = y + headerH + 12 + idx * (cellH + rowGap);
    drawAxisCell(ctx, x + padInner, ay, cellW, cellH, axis, data, 26);
  });
}

/**
 * Compact 12Axes-style bipolar split bar cell with crisp axis vector icon,
 * opposing unique Pole A & B colors, white split percentages, and concise labels.
 */
function drawAxisCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  axis: AxisDef,
  data: CardContext,
  barH: number,
): void {
  const p = data.palette;
  const entry = data.snapshot.scores[axis.id];
  const answered = entry.sampleCount > 0;
  const rightPct = Math.max(0, Math.min(100, Math.round(entry.score)));
  const leftPct = 100 - rightPct;
  const bal = answered && isBalancedScore(entry.score);
  const leftWins = answered && !bal && entry.score < 50;
  const rightWins = answered && !bal && entry.score > 50;

  const axisColor = getAxisColor(axis.id);
  const poleAColor = getPoleColor(axis.id, 'a');
  const poleBColor = getPoleColor(axis.id, 'b');
  const poleAText = readableAccent(poleAColor, p.mode);
  const poleBText = readableAccent(poleBColor, p.mode);

  // Row 1: Axis icon badge + name + concise dominant status
  const iconBox = 22;
  roundRect(ctx, x, y + 1, iconBox, iconBox, 6);
  ctx.fillStyle = answered ? axisColor : p.unanswered;
  ctx.fill();
  drawVectorIcon(ctx, AXIS_ICON_MAP[axis.id], x + iconBox / 2, y + 1 + iconBox / 2, 13, '#FFFFFF');

  ctx.fillStyle = p.ink;
  ctx.font = `700 14px ${FONT_DISPLAY}`;
  ctx.fillText(axis.name, x + iconBox + 9, y + 17);

  const nameWidth = ctx.measureText(axis.name).width;
  ctx.fillStyle = p.faint;
  ctx.font = `500 10.5px ${FONT_MONO}`;
  ctx.fillText(axis.index, x + iconBox + 15 + nameWidth, y + 16);

  ctx.textAlign = 'right';
  if (!answered) {
    ctx.fillStyle = p.faint;
    ctx.font = `500 10.5px ${FONT_MONO}`;
    ctx.fillText('UNANSWERED', x + w, y + 16);
  } else if (bal) {
    ctx.fillStyle = p.ink;
    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillText('BALANCED', x + w, y + 16);
  } else {
    const winLabel = leftWins ? axis.poleA.term : axis.poleB.term;
    const winColor = leftWins ? poleAText : poleBText;
    ctx.fillStyle = winColor;
    ctx.font = `700 11px ${FONT_DISPLAY}`;
    ctx.fillText(`${winLabel} · ${getIntensityLabel(entry.score)}`, x + w, y + 16);
  }
  ctx.textAlign = 'left';

  // Row 2: 12Axes split dual-color bar
  const barY = y + Math.round((h - barH) / 2) + 2;
  const barR = 7;

  if (!answered) {
    roundRect(ctx, x, barY, w, barH, barR);
    ctx.fillStyle = p.track;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = p.faint;
    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillText('—', x + w / 2, barY + barH / 2 + 4);
    ctx.textAlign = 'left';
  } else {
    const splitX = x + (leftPct / 100) * w;
    const seam = leftPct > 0 && rightPct > 0 ? 2 : 0;

    ctx.save();
    roundRect(ctx, x, barY, w, barH, barR);
    ctx.clip();

    if (leftPct > 0) {
      ctx.fillStyle = poleAColor;
      ctx.fillRect(x, barY, Math.max(0, splitX - x - seam / 2), barH);
    }
    if (rightPct > 0) {
      ctx.fillStyle = poleBColor;
      ctx.fillRect(splitX + seam / 2, barY, Math.max(0, x + w - (splitX + seam / 2)), barH);
    }
    if (seam > 0) {
      ctx.fillStyle = p.paper;
      ctx.fillRect(splitX - seam / 2, barY, seam, barH);
    }
    ctx.restore();

    // Crisp outer hairline + center 50% ticks
    ctx.strokeStyle = p.barBorder;
    ctx.lineWidth = 1;
    roundRect(ctx, x + 0.5, barY + 0.5, w - 1, barH - 1, barR);
    ctx.stroke();

    ctx.fillStyle = p.centerTick;
    ctx.fillRect(x + w / 2 - 0.75, barY - 3, 1.5, 4);
    ctx.fillRect(x + w / 2 - 0.75, barY + barH - 1, 1.5, 4);

    // Inline white percentage labels inside each bar segment if wide enough
    const leftW = splitX - x;
    const rightW = x + w - splitX;
    ctx.font = `700 12px ${FONT_MONO}`;
    if (leftW >= 46) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`${leftPct}%`, x + 9, barY + barH / 2 + 4.5);
    }
    if (rightW >= 46) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`${rightPct}%`, x + w - 9, barY + barH / 2 + 4.5);
      ctx.textAlign = 'left';
    }
  }

  // Row 3: Opposing Pole names (+ percentage fallback if segment was too narrow)
  const labelY = barY + barH + 15;
  const showLeftPctBelow = answered && (leftPct / 100) * w < 46;
  const showRightPctBelow = answered && (rightPct / 100) * w < 46;

  ctx.fillStyle = leftWins ? poleAText : p.muted;
  ctx.font = leftWins ? `700 11px ${FONT_BODY}` : `500 11px ${FONT_BODY}`;
  const leftLabel = showLeftPctBelow ? `${axis.poleA.term} · ${leftPct}%` : axis.poleA.term;
  ctx.fillText(truncateText(ctx, leftLabel, w * 0.48), x, labelY);

  ctx.textAlign = 'right';
  ctx.fillStyle = rightWins ? poleBText : p.muted;
  ctx.font = rightWins ? `700 11px ${FONT_BODY}` : `500 11px ${FONT_BODY}`;
  const rightLabel = showRightPctBelow ? `${rightPct}% · ${axis.poleB.term}` : axis.poleB.term;
  ctx.fillText(truncateText(ctx, rightLabel, w * 0.48), x + w, labelY);
  ctx.textAlign = 'left';
}

// ── Values Card (names + icons + colors only, zero long prose) ──────────────

function drawValuesCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  data: CardContext,
  layout: 'portrait' | 'landscape',
): void {
  const p = data.palette;
  drawCard(ctx, x, y, w, h, p.paper, p.hairline);

  const valuesAccent = p.valuesAccent;
  const headerH = 42;
  const badgeSize = 22;
  roundRect(ctx, x + 18, y + (headerH - badgeSize) / 2, badgeSize, badgeSize, 6);
  ctx.fillStyle = '#366146';
  ctx.fill();
  drawVectorIcon(ctx, 'star', x + 18 + badgeSize / 2, y + headerH / 2, 13, '#FFFFFF');

  ctx.fillStyle = valuesAccent;
  ctx.font = `800 12.5px ${FONT_DISPLAY}`;
  ctx.fillText(`VALUES (${data.values.length})`, x + 48, y + headerH / 2 + 4.5);

  const maxSlots = layout === 'portrait' ? 28 : 24;
  const visibleValues = data.values.slice(0, maxSlots);
  const overflowCount = Math.max(0, data.values.length - visibleValues.length);

  ctx.textAlign = 'right';
  ctx.fillStyle = p.faint;
  ctx.font = `500 10.5px ${FONT_MONO}`;
  ctx.fillText(
    overflowCount > 0
      ? `SHOWING ${visibleValues.length} OF ${data.values.length} · +${overflowCount} MORE`
      : 'ANSWER-DERIVED STANCES',
    x + w - 18,
    y + headerH / 2 + 4,
  );
  ctx.textAlign = 'left';

  ctx.fillStyle = p.hairline;
  ctx.fillRect(x + 18, y + headerH - 1, w - 36, 1);
  ctx.fillStyle = '#366146';
  ctx.fillRect(x + 18, y + headerH - 2, 84, 2);

  if (visibleValues.length === 0) {
    ctx.fillStyle = p.muted;
    ctx.font = `500 13.5px ${FONT_BODY}`;
    ctx.fillText(
      data.snapshot.isSharedSnapshot
        ? 'Score-only legacy share link — no Values stored.'
        : 'No defining Value stances triggered.',
      x + 20,
      y + headerH + 34,
    );
    return;
  }

  const count = visibleValues.length;
  const padX = 18;
  const padTop = 12;
  const padBottom = 14;
  const innerW = w - padX * 2;
  const innerH = h - headerH - padTop - padBottom;

  let cols: number;
  let colGap: number;
  let rowGap: number;
  let fontSize: number;
  let iconBox: number;
  let maxChipH: number;

  if (layout === 'portrait') {
    if (count <= 6) {
      cols = 2;
      colGap = 12;
      rowGap = 10;
      fontSize = 15;
      iconBox = 28;
      maxChipH = 54;
    } else if (count <= 12) {
      cols = 3;
      colGap = 10;
      rowGap = 9;
      fontSize = 13;
      iconBox = 24;
      maxChipH = 48;
    } else if (count <= 20) {
      cols = 4;
      colGap = 9;
      rowGap = 8;
      fontSize = 11.5;
      iconBox = 21;
      maxChipH = 44;
    } else {
      cols = 4;
      colGap = 8;
      rowGap = 6;
      fontSize = 11;
      iconBox = 19;
      maxChipH = 38;
    }
  } else {
    if (count <= 6) {
      cols = 1;
      colGap = 0;
      rowGap = 9;
      fontSize = 15;
      iconBox = 28;
      maxChipH = 50;
    } else if (count <= 12) {
      cols = 2;
      colGap = 10;
      rowGap = 9;
      fontSize = 13;
      iconBox = 24;
      maxChipH = 48;
    } else if (count <= 18) {
      cols = 3;
      colGap = 7;
      rowGap = 7;
      fontSize = 11;
      iconBox = 19;
      maxChipH = 40;
    } else {
      cols = 3;
      colGap = 6;
      rowGap = 5;
      fontSize = 10;
      iconBox = 17;
      maxChipH = 36;
    }
  }

  const rows = Math.ceil(count / cols);
  const chipW = (innerW - colGap * (cols - 1)) / cols;
  const chipH = Math.min(maxChipH, (innerH - rowGap * (rows - 1)) / rows);

  visibleValues.forEach((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = x + padX + col * (chipW + colGap);
    const cy = y + headerH + padTop + row * (chipH + rowGap);
    const vColor = getValueColor(item.rule.id);
    const primaryAxis = item.rule.axisRefs[0];
    const iconName = primaryAxis ? AXIS_ICON_MAP[primaryAxis] : 'star';

    roundRect(ctx, cx, cy, chipW, chipH, 9);
    ctx.fillStyle = p.surface;
    ctx.fill();
    ctx.strokeStyle = p.hairline;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Subtle colored left accent bar
    roundRect(ctx, cx, cy, 4, chipH, 2);
    ctx.fillStyle = vColor;
    ctx.fill();

    const bx = cx + 10;
    const by = cy + (chipH - iconBox) / 2;
    roundRect(ctx, bx, by, iconBox, iconBox, Math.min(6, iconBox / 3));
    ctx.fillStyle = vColor;
    ctx.fill();
    drawVectorIcon(ctx, iconName, bx + iconBox / 2, by + iconBox / 2, iconBox * 0.58, '#FFFFFF');

    ctx.fillStyle = p.ink;
    ctx.font = `700 ${fontSize}px ${FONT_DISPLAY}`;
    const textX = bx + iconBox + 8;
    const maxTextW = chipW - (textX - cx) - 8;
    ctx.fillText(truncateText(ctx, item.rule.name, maxTextW), textX, cy + chipH / 2 + fontSize * 0.35);
  });
}

// ── Footer ──────────────────────────────────────────────────────────────────

function drawFooter(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  padX: number,
  data: CardContext,
  includeAnswered: boolean,
): void {
  const p = data.palette;
  ctx.fillStyle = p.hairline;
  ctx.fillRect(padX, y, width - padX * 2, 1);

  const baselineY = y + (includeAnswered ? 31 : 34);
  ctx.fillStyle = p.faint;
  ctx.font = `500 12px ${FONT_DISPLAY}`;
  ctx.fillText(
    'NeoHyperAxes  ·  github.com/hyperzen2773/NeoHyperAxes  ·  360 Ideologies · 120 Values',
    padX,
    baselineY,
  );

  ctx.textAlign = 'right';
  ctx.font = `500 11.5px ${FONT_MONO}`;
  const statsParts = [
    `L ${data.leftCount} · B ${data.balCount} · R ${data.rightCount}`,
    `AVG LEAN ${data.avgLean.toFixed(1)}`,
    `STRONG ${data.strongCount}/${data.plottedCount}`,
  ];
  if (includeAnswered) {
    statsParts.push(`Q ${data.snapshot.answeredCount}/${data.snapshot.totalQuestions}`);
  }
  ctx.fillText(statsParts.join('  ·  '), width - padX, baselineY);
  ctx.textAlign = 'left';
}

// ── Crisp Canvas Vector Icons (font-independent) ────────────────────────────

function drawVectorIcon(
  ctx: CanvasRenderingContext2D,
  name: string,
  cx: number,
  cy: number,
  size: number,
  color: string,
): void {
  const s = size / 24;
  ctx.save();
  ctx.translate(cx - 12 * s, cy - 12 * s);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (name) {
    case 'account_balance':
      ctx.beginPath();
      ctx.moveTo(3, 9);
      ctx.lineTo(12, 4);
      ctx.lineTo(21, 9);
      ctx.closePath();
      ctx.stroke();
      for (const px of [6.5, 12, 17.5]) {
        ctx.beginPath();
        ctx.moveTo(px, 10);
        ctx.lineTo(px, 17);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(3.5, 19.5);
      ctx.lineTo(20.5, 19.5);
      ctx.stroke();
      break;

    case 'how_to_vote':
      ctx.strokeRect(4, 11, 16, 9);
      ctx.beginPath();
      ctx.moveTo(7, 11);
      ctx.lineTo(11, 5);
      ctx.lineTo(17, 7);
      ctx.lineTo(14.5, 11);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(9, 15.5);
      ctx.lineTo(11, 17.5);
      ctx.lineTo(15, 13.5);
      ctx.stroke();
      break;

    case 'policy':
      ctx.beginPath();
      ctx.moveTo(5, 4);
      ctx.lineTo(15, 4);
      ctx.lineTo(15, 10);
      ctx.moveTo(5, 4);
      ctx.lineTo(5, 20);
      ctx.lineTo(13, 20);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(15.5, 15, 3.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, 17.5);
      ctx.lineTo(20.5, 20);
      ctx.stroke();
      break;

    case 'gavel':
      ctx.beginPath();
      ctx.moveTo(9, 5);
      ctx.lineTo(15, 11);
      ctx.moveTo(11.5, 3);
      ctx.lineTo(17, 8.5);
      ctx.moveTo(6.5, 8);
      ctx.lineTo(12, 13.5);
      ctx.moveTo(11.5, 12.5);
      ctx.lineTo(5, 19);
      ctx.moveTo(12, 20);
      ctx.lineTo(20, 20);
      ctx.stroke();
      break;

    case 'key':
      ctx.beginPath();
      ctx.arc(8, 12, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(12, 12);
      ctx.lineTo(21, 12);
      ctx.moveTo(17, 12);
      ctx.lineTo(17, 16);
      ctx.moveTo(20, 12);
      ctx.lineTo(20, 15);
      ctx.stroke();
      break;

    case 'sync_alt':
      ctx.beginPath();
      ctx.moveTo(4, 8.5);
      ctx.lineTo(20, 8.5);
      ctx.moveTo(16.5, 5);
      ctx.lineTo(20, 8.5);
      ctx.lineTo(16.5, 12);
      ctx.moveTo(20, 15.5);
      ctx.lineTo(4, 15.5);
      ctx.moveTo(7.5, 12);
      ctx.lineTo(4, 15.5);
      ctx.lineTo(7.5, 19);
      ctx.stroke();
      break;

    case 'stacked_bar_chart':
      ctx.fillRect(4.5, 12, 3.5, 8);
      ctx.fillRect(10.25, 6, 3.5, 14);
      ctx.fillRect(16, 9.5, 3.5, 10.5);
      break;

    case 'work_outline':
      ctx.strokeRect(4, 8, 16, 12);
      ctx.beginPath();
      ctx.moveTo(9, 8);
      ctx.lineTo(9, 5.5);
      ctx.lineTo(15, 5.5);
      ctx.lineTo(15, 8);
      ctx.moveTo(4, 13.5);
      ctx.lineTo(20, 13.5);
      ctx.stroke();
      break;

    case 'layers':
      ctx.beginPath();
      ctx.moveTo(12, 4);
      ctx.lineTo(20, 8.5);
      ctx.lineTo(12, 13);
      ctx.lineTo(4, 8.5);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(4, 13);
      ctx.lineTo(12, 17.5);
      ctx.lineTo(20, 13);
      ctx.moveTo(4, 17);
      ctx.lineTo(12, 21);
      ctx.lineTo(20, 17);
      ctx.stroke();
      break;

    case 'groups':
      ctx.beginPath();
      ctx.arc(9, 9, 2.8, 0, Math.PI * 2);
      ctx.arc(16, 10, 2.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(3.5, 19);
      ctx.quadraticCurveTo(9, 13, 14.5, 19);
      ctx.moveTo(14, 18.5);
      ctx.quadraticCurveTo(17, 14, 20.5, 18.5);
      ctx.stroke();
      break;

    case 'public':
      ctx.beginPath();
      ctx.arc(12, 12, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(12, 12, 3.6, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(4.5, 12);
      ctx.lineTo(19.5, 12);
      ctx.stroke();
      break;

    case 'history':
      ctx.beginPath();
      ctx.arc(12, 12, 7.5, -Math.PI * 0.75, Math.PI * 1.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5, 6);
      ctx.lineTo(5, 10);
      ctx.lineTo(9, 10);
      ctx.moveTo(12, 8);
      ctx.lineTo(12, 12.5);
      ctx.lineTo(15.5, 14.5);
      ctx.stroke();
      break;

    case 'language':
      ctx.beginPath();
      ctx.moveTo(4, 6);
      ctx.lineTo(14, 6);
      ctx.moveTo(9, 4);
      ctx.lineTo(9, 6);
      ctx.moveTo(12, 6);
      ctx.quadraticCurveTo(9, 13, 5, 15.5);
      ctx.moveTo(6.5, 9.5);
      ctx.quadraticCurveTo(9.5, 13, 12.5, 15);
      ctx.moveTo(12.5, 20);
      ctx.lineTo(16.5, 10);
      ctx.lineTo(20.5, 20);
      ctx.moveTo(14, 17);
      ctx.lineTo(19, 17);
      ctx.stroke();
      break;

    case 'shield':
      ctx.beginPath();
      ctx.moveTo(12, 3.5);
      ctx.lineTo(19, 6.5);
      ctx.lineTo(19, 12);
      ctx.quadraticCurveTo(19, 17.5, 12, 20.5);
      ctx.quadraticCurveTo(5, 17.5, 5, 12);
      ctx.lineTo(5, 6.5);
      ctx.closePath();
      ctx.stroke();
      break;

    case 'fact_check':
      ctx.strokeRect(4, 5, 16, 14);
      ctx.beginPath();
      ctx.moveTo(7.5, 10);
      ctx.lineTo(11, 10);
      ctx.moveTo(7.5, 14);
      ctx.lineTo(10, 14);
      ctx.moveTo(12.5, 12.5);
      ctx.lineTo(14.5, 14.5);
      ctx.lineTo(17.5, 10);
      ctx.stroke();
      break;

    case 'balance':
      ctx.beginPath();
      ctx.moveTo(12, 4.5);
      ctx.lineTo(12, 19.5);
      ctx.moveTo(8, 19.5);
      ctx.lineTo(16, 19.5);
      ctx.moveTo(5, 8);
      ctx.lineTo(19, 8);
      ctx.moveTo(6.5, 8);
      ctx.lineTo(4, 13.5);
      ctx.lineTo(9, 13.5);
      ctx.closePath();
      ctx.moveTo(17.5, 8);
      ctx.lineTo(15, 13.5);
      ctx.lineTo(20, 13.5);
      ctx.closePath();
      ctx.stroke();
      break;

    case 'psychology':
      ctx.beginPath();
      ctx.arc(11.5, 10, 5.5, Math.PI * 0.75, Math.PI * 2.1);
      ctx.lineTo(18.5, 13);
      ctx.lineTo(16, 14.5);
      ctx.lineTo(16, 19.5);
      ctx.lineTo(9, 19.5);
      ctx.lineTo(9, 15.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(12, 9.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'auto_awesome':
      ctx.beginPath();
      ctx.moveTo(12, 3.5);
      ctx.lineTo(14.3, 9.7);
      ctx.lineTo(20.5, 12);
      ctx.lineTo(14.3, 14.3);
      ctx.lineTo(12, 20.5);
      ctx.lineTo(9.7, 14.3);
      ctx.lineTo(3.5, 12);
      ctx.lineTo(9.7, 9.7);
      ctx.closePath();
      ctx.fill();
      break;

    case 'eco':
      ctx.beginPath();
      ctx.moveTo(6, 18.5);
      ctx.quadraticCurveTo(6, 6, 19, 5.5);
      ctx.quadraticCurveTo(18.5, 18, 6, 18.5);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(6, 18.5);
      ctx.lineTo(13.5, 11);
      ctx.stroke();
      break;

    case 'biotech':
      ctx.beginPath();
      ctx.arc(10, 9.5, 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(12.2, 7.3);
      ctx.lineTo(16.5, 3.5);
      ctx.moveTo(10, 12.5);
      ctx.lineTo(10, 16.5);
      ctx.moveTo(5.5, 19.5);
      ctx.lineTo(18.5, 19.5);
      ctx.moveTo(12.5, 11.5);
      ctx.quadraticCurveTo(17.5, 13.5, 15.5, 19.5);
      ctx.stroke();
      break;

    case 'star':
    default:
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const angle = (i * Math.PI) / 4 - Math.PI / 2;
        const r = i % 2 === 0 ? 8.2 : 3.4;
        const px = 12 + Math.cos(angle) * r;
        const py = 12 + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      break;
  }

  ctx.restore();
}

// ── Canvas & Download Helpers ───────────────────────────────────────────────

function mixWithWhite(hex: string, weight: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mr = Math.round(r + (255 - r) * weight);
  const mg = Math.round(g + (255 - g) * weight);
  const mb = Math.round(b + (255 - b) * weight);
  return `#${mr.toString(16).padStart(2, '0')}${mg.toString(16).padStart(2, '0')}${mb.toString(16).padStart(2, '0')}`;
}

function createCanvas(
  width: number,
  height: number,
): {canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D} {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas context for card export.');
  }
  return {canvas, ctx};
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Failed to encode result card as PNG.'));
      }
    }, 'image/png');
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
): void {
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.25;
  ctx.stroke();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  startSize: number,
  weight: string,
  family: string,
  color: string,
): void {
  let s = startSize;
  do {
    ctx.font = `${weight} ${s}px ${family}`;
    s -= 1;
  } while (ctx.measureText(text).width > maxW && s > 12);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
): string {
  if (ctx.measureText(text).width <= maxW) {
    return text;
  }
  let cut = text;
  while (cut.length > 0 && ctx.measureText(`${cut}…`).width > maxW) {
    cut = cut.slice(0, -1);
  }
  return `${cut}…`;
}
