import {ATOMS, ATOM_MAP} from '../data/atoms';
import {AXES, AXIS_GROUPS} from '../data/axes';
import {IDEOLOGIES} from '../data/ideologies';
import {VALUE_RULES} from '../data/values';
import {
  EmblemSpec,
  getAtomEmblem,
  getIdeologyEmblem,
  getValueEmblem,
} from '../data/emblems';
import {
  AXIS_ICON_MAP,
  getAtomColor,
  getAxisColor,
  getGroupColor,
  getGroupIcon,
  getIdeologyColor,
  getPoleColor,
  getValueColor,
} from '../data/palette';
import {
  AxisDef,
  AxisGroup,
  DerivedValueMatch,
  IdeologyMatch,
  ResultSnapshot,
} from '../data/models';
import {formatDateShort, formatEditionLabel} from '../utils/format';
import {ThemeMode} from './theme';
import {
  computeSummaryMetrics,
  getIntensityLabel,
  isBalancedScore,
  STRONG_DISPLACEMENT_THRESHOLD,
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
  canvas: '#F4F4F6',
  paper: '#FFFFFF',
  surface: '#F6F7F9',
  track: '#E6E8EE',
  hairline: '#E2E4E9',
  divider: '#ECEDF2',
  ink: '#0F1014',
  muted: '#555862',
  faint: '#727682',
  unanswered: '#C4C8D4',
  barBorder: 'rgba(15,16,20,0.08)',
  centerTick: 'rgba(15,16,20,0.3)',
  valuesAccent: '#047857',
};

const DARK_PALETTE: CardThemePalette = {
  mode: 'dark',
  canvas: '#0B0C10',
  paper: '#14161C',
  surface: '#1B1E27',
  track: '#232632',
  hairline: '#292D38',
  divider: '#222631',
  ink: '#F4F5F7',
  muted: '#9AA0AD',
  faint: '#6F7685',
  unanswered: '#373C4A',
  barBorder: 'rgba(255,255,255,0.14)',
  centerTick: 'rgba(255,255,255,0.45)',
  valuesAccent: '#34D399',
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
    readonly chapter: AxisGroup;
    readonly axes: readonly AxisDef[];
  }[];
  readonly emblemImages: ReadonlyMap<string, HTMLImageElement>;
}

async function loadEmblemImages(srcs: readonly string[]): Promise<Map<string, HTMLImageElement>> {
  const map = new Map<string, HTMLImageElement>();
  if (typeof Image === 'undefined') return map;
  const uniqueSrcs = [...new Set(srcs.filter(Boolean))];
  await Promise.allSettled(
    uniqueSrcs.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            map.set(src, img);
            resolve();
          };
          img.onerror = () => {
            resolve();
          };
          // Timeout fallback so card export never hangs if an image fails to load
          setTimeout(() => resolve(), 800);
          img.src = src;
        }),
    ),
  );
  return map;
}

/**
 * Generates and downloads two compact 12Axes-inspired NeoHyperAxes PNG result
 * cards simultaneously, matching the user's active theme (`light` or `dark`):
 *   1. Portrait  1080 x 1920 (9:16, story / mobile / Discord / Reddit)
 *   2. Landscape 1920 x 1080 (16:9, desktop / X / banner)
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
    if (document.fonts) {
      await Promise.allSettled([
        document.fonts.load('500 14px "Plus Jakarta Sans"'),
        document.fonts.load('600 14px "Plus Jakarta Sans"'),
        document.fonts.load('700 14px "Plus Jakarta Sans"'),
        document.fonts.load('800 36px "Plus Jakarta Sans"'),
        document.fonts.load('400 12px "DM Sans"'),
        document.fonts.load('500 12px "DM Sans"'),
        document.fonts.load('600 13px "DM Sans"'),
        document.fonts.load('700 13px "DM Sans"'),
        document.fonts.load('400 12px "IBM Plex Mono"'),
        document.fonts.load('500 12px "IBM Plex Mono"'),
        document.fonts.load('600 13px "IBM Plex Mono"'),
      ]);
      await document.fonts.ready;
    }
  } catch {
    // Continue with system fallback fonts if webfont loading fails.
  }

  const emblemSrcs: string[] = [];
  const topMatch = ideologies[0];
  if (topMatch) {
    emblemSrcs.push(getIdeologyEmblem(topMatch.ideology.id).src);
    for (const atomId of topMatch.ideology.atomIds) {
      emblemSrcs.push(getAtomEmblem(atomId).src);
    }
  }
  for (const runner of ideologies.slice(1, 4)) {
    emblemSrcs.push(getIdeologyEmblem(runner.ideology.id).src);
  }
  for (const val of values) {
    emblemSrcs.push(getValueEmblem(val.rule.id).src);
  }
  const emblemImages = await loadEmblemImages(emblemSrcs);

  const cardCtx = buildCardContext(snapshot, ideologies, values, themeMode, emblemImages);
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
  emblemImages: ReadonlyMap<string, HTMLImageElement>,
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

  const editionLabel = formatEditionLabel(snapshot.mode).toUpperCase();
  const dateLabel = formatDateShort(snapshot.completedAt).toUpperCase();

  const groupedAxes = AXIS_GROUPS.map((chapter) => ({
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
    emblemImages,
  };
}

function readableAccent(hex: string, mode: ThemeMode): string {
  return mode === 'dark' ? mixWithWhite(hex, 0.28) : hex;
}

function mixHex(hex1: string, hex2: string, weight: number): string {
  const c1 = hex1.replace('#', '');
  const c2 = hex2.replace('#', '');
  if (c1.length !== 6 || c2.length !== 6) return hex1;
  const r1 = parseInt(c1.slice(0, 2), 16);
  const g1 = parseInt(c1.slice(2, 4), 16);
  const b1 = parseInt(c1.slice(4, 6), 16);
  const r2 = parseInt(c2.slice(0, 2), 16);
  const g2 = parseInt(c2.slice(2, 4), 16);
  const b2 = parseInt(c2.slice(4, 6), 16);
  const mr = Math.round(r1 * (1 - weight) + r2 * weight);
  const mg = Math.round(g1 * (1 - weight) + g2 * weight);
  const mb = Math.round(b1 * (1 - weight) + b2 * weight);
  return `#${mr.toString(16).padStart(2, '0')}${mg.toString(16).padStart(2, '0')}${mb.toString(16).padStart(2, '0')}`;
}

function tintOnPaper(hex: string, paperHex: string, colorShare: number): string {
  return mixHex(paperHex, hex, colorShare);
}

function softenColor(hex: string, mode: ThemeMode, weight = 0.2): string {
  const target = mode === 'dark' ? '#1E212B' : '#E8EAF0';
  return mixHex(hex, target, weight);
}

function drawHeroAtomChips(
  ctx: CanvasRenderingContext2D,
  atomIds: readonly string[],
  x: number,
  y: number,
  maxW: number,
  palette: CardThemePalette,
  emblemImages: ReadonlyMap<string, HTMLImageElement>,
): void {
  let curX = x;
  const chipH = 20;
  const chipR = 5.5;
  const iconSize = 14;
  const iconPad = 3;

  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  for (const atomId of atomIds.slice(0, 6)) {
    const atom = ATOM_MAP[atomId];
    const atomName = atom?.name ?? atomId;
    const aColor = getAtomColor(atomId);
    const aTextColor = readableAccent(aColor, palette.mode);
    ctx.font = `600 10px ${FONT_DISPLAY}`;
    const textW = ctx.measureText(atomName).width;
    const textXOffset = iconPad + iconSize + 5;
    const chipW = textXOffset + textW + 7;
    if (curX + chipW > x + maxW) break;

    roundRect(ctx, curX, y, chipW, chipH, chipR);
    ctx.fillStyle = tintOnPaper(aColor, palette.paper, palette.mode === 'dark' ? 0.24 : 0.12);
    ctx.fill();

    const bx = curX + iconPad;
    const by = y + (chipH - iconSize) / 2;
    drawMedallionBadge(ctx, getAtomEmblem(atomId), bx + iconSize / 2, by + iconSize / 2, iconSize, aColor, emblemImages);

    ctx.fillStyle = aTextColor;
    ctx.fillText(atomName, curX + textXOffset, y + chipH / 2 + 0.5);

    curX += chipW + 5;
  }
  ctx.restore();
}

/**
 * Shared Band 1 Hero Header rendered identically in Portrait and Landscape
 * so both PNG exports share one unmistakable visual identity.
 */
function drawSharedHero(
  ctx: CanvasRenderingContext2D,
  width: number,
  headerH: number,
  padX: number,
  data: CardContext,
  layout: 'portrait' | 'landscape',
): void {
  const p = data.palette;
  const contentW = width - padX * 2;
  const isPortrait = layout === 'portrait';

  ctx.fillStyle = p.paper;
  ctx.fillRect(0, 0, width, headerH);

  // Vibrant subtle corner wash tied to top Ideology accent
  const wash = ctx.createLinearGradient(0, 0, width * 0.72, headerH);
  wash.addColorStop(0, tintOnPaper(data.accent, p.paper, p.mode === 'dark' ? 0.22 : 0.1));
  wash.addColorStop(0.55, tintOnPaper(data.accent, p.paper, p.mode === 'dark' ? 0.06 : 0.025));
  wash.addColorStop(1, p.paper);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, headerH);

  // Top vivid accent stripe + bottom hairline
  ctx.fillStyle = data.accent;
  ctx.fillRect(0, 0, width, 5);
  ctx.fillStyle = p.hairline;
  ctx.fillRect(0, headerH - 1, width, 1);

  ctx.fillStyle = p.faint;
  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillText(`NEOHYPERAXES  ·  ${data.editionLabel}`, padX, 24);
  ctx.textAlign = 'right';
  ctx.fillText(data.dateLabel, width - padX, 24);
  ctx.textAlign = 'left';

  const topBox = isPortrait ? 56 : 52;
  const topY = isPortrait ? 38 : 34;
  const textX = padX + topBox + 14;
  const scoreReserve = isPortrait ? 190 : 230;
  const textMaxW = contentW - topBox - 14 - scoreReserve;

  if (data.topMatch) {
    drawMedallionBadge(
      ctx,
      getIdeologyEmblem(data.topMatch.ideology.id),
      padX + topBox / 2,
      topY + topBox / 2,
      topBox,
      data.accent,
      data.emblemImages,
    );

    fitText(
      ctx,
      data.topMatch.ideology.name,
      textX,
      topY + (isPortrait ? 27 : 26),
      textMaxW,
      isPortrait ? 34 : 36,
      '800',
      FONT_DISPLAY,
      p.ink,
    );

    ctx.fillStyle = p.muted;
    ctx.font = `500 12.5px ${FONT_BODY}`;
    const metaLine = `${data.topMatch.ideology.family}  ·  ${data.topMatch.exactMatches}/${data.topMatch.evaluatedQuestions} exact Q  ·  ${data.plottedCount}/20 axes  ·  ${data.values.length} Values`;
    ctx.fillText(truncateText(ctx, metaLine, textMaxW), textX, topY + (isPortrait ? 49 : 46));

    if (data.topMatch.ideology.summary) {
      ctx.fillStyle = p.faint;
      ctx.font = `400 11.5px ${FONT_BODY}`;
      ctx.fillText(
        truncateText(ctx, data.topMatch.ideology.summary, textMaxW),
        textX,
        topY + (isPortrait ? 68 : 64),
      );
    }

    drawHeroAtomChips(
      ctx,
      data.topMatch.ideology.atomIds,
      textX,
      topY + (isPortrait ? 78 : 73),
      textMaxW,
      p,
      data.emblemImages,
    );

    ctx.textAlign = 'right';
    ctx.fillStyle = data.accentText;
    ctx.font = `800 ${isPortrait ? 48 : 52}px ${FONT_DISPLAY}`;
    ctx.fillText(`${data.topMatch.similarity}%`, width - padX, topY + 42);
    ctx.fillStyle = p.muted;
    ctx.font = `600 10.5px ${FONT_MONO}`;
    ctx.fillText('MATCH', width - padX, topY + 61);
    ctx.textAlign = 'left';
  } else {
    fitText(
      ctx,
      'No Match Yet',
      padX,
      topY + 34,
      contentW - scoreReserve,
      36,
      '800',
      FONT_DISPLAY,
      p.ink,
    );
  }

  // Identical horizontal Runner-Up bar inside Hero bottom
  const runnerDividerY = headerH - 46;
  ctx.fillStyle = p.divider;
  ctx.fillRect(padX, runnerDividerY, contentW, 1);

  if (data.runners.length > 0) {
    const slotW = contentW / data.runners.length;
    const rowCenterY = runnerDividerY + 23;
    ctx.save();
    ctx.textBaseline = 'middle';
    data.runners.forEach((m, idx) => {
      const rx = padX + idx * slotW;
      const pColor = getIdeologyColor(m.ideology.id);
      const pTextColor = readableAccent(pColor, p.mode);

      if (idx > 0) {
        ctx.fillStyle = p.divider;
        ctx.fillRect(rx - 10, runnerDividerY + 9, 1, 28);
      }

      const bSize = 24;
      drawMedallionBadge(
        ctx,
        getIdeologyEmblem(m.ideology.id),
        rx + bSize / 2,
        rowCenterY,
        bSize,
        pColor,
        data.emblemImages,
      );

      ctx.textAlign = 'left';
      ctx.fillStyle = p.faint;
      ctx.font = `600 11px ${FONT_MONO}`;
      ctx.fillText(`#${idx + 2}`, rx + 28, rowCenterY + 0.5);

      ctx.fillStyle = p.ink;
      ctx.font = `600 12.5px ${FONT_DISPLAY}`;
      const rightPad = idx < data.runners.length - 1 ? 22 : 0;
      const pctText = `${m.similarity}%`;
      ctx.font = `600 12.5px ${FONT_MONO}`;
      const pctW = ctx.measureText(pctText).width;
      ctx.font = `600 12.5px ${FONT_DISPLAY}`;
      const nameMaxW = Math.max(40, slotW - 50 - pctW - rightPad - 12);
      ctx.fillText(truncateText(ctx, m.ideology.name, nameMaxW), rx + 50, rowCenterY + 0.5);

      ctx.textAlign = 'right';
      ctx.fillStyle = pTextColor;
      ctx.font = `600 12.5px ${FONT_MONO}`;
      ctx.fillText(pctText, rx + slotW - rightPad, rowCenterY + 0.5);
    });
    ctx.restore();
  } else {
    ctx.fillStyle = p.faint;
    ctx.font = `500 11.5px ${FONT_MONO}`;
    ctx.fillText(`${data.plottedCount}/20 AXES RECORDED`, padX, runnerDividerY + 27);
  }
}

// ── Portrait 1080 × 1920 (Unified 4-Band Layout) ────────────────────────────

function renderPortraitCard(data: CardContext): HTMLCanvasElement {
  const width = 1080;
  const height = 1920;
  const {canvas, ctx} = createCanvas(width, height);
  const p = data.palette;

  const padX = 36;
  const contentW = width - padX * 2;

  ctx.fillStyle = p.canvas;
  ctx.fillRect(0, 0, width, height);

  // Band 1: Hero Header (0..198)
  drawSharedHero(ctx, width, 198, padX, data, 'portrait');

  // Band 2: 5 Group cards (2×2 compressed axes, keeping all 5 groups, 20 axes, 40 poles) : y 208..960
  let y = 208;
  const groupCardH = 144;
  const groupGap = 8;

  for (const group of data.groupedAxes) {
    drawGroupCardGrid2x2(ctx, padX, y, contentW, groupCardH, group.chapter, group.axes, data);
    y += groupCardH + groupGap;
  }

  // Band 3: Full-width lossless Values card organized by the 5 groups : y 968..1872 (904px tall)
  drawValuesCard(ctx, padX, 968, contentW, 904, data, 'portrait');

  // Band 4: Footer : y 1880..1920
  drawFooter(ctx, width, 1880, padX, data);

  return canvas;
}

// ── Landscape 1920 × 1080 (Left Vertical Axes Sidebar + Right Values Flow) ──

function renderLandscapeCard(data: CardContext): HTMLCanvasElement {
  const width = 1920;
  const height = 1080;
  const {canvas, ctx} = createCanvas(width, height);
  const p = data.palette;

  const padX = 36;
  const contentW = width - padX * 2;
  const headerH = 178;
  const bodyY = 186;
  const bodyH = 848;
  const sidebarW = 416;
  const panelGap = 12;

  ctx.fillStyle = p.canvas;
  ctx.fillRect(0, 0, width, height);

  // Band 1: Identical Hero Header (0..178)
  drawSharedHero(ctx, width, headerH, padX, data, 'landscape');

  // Band 2 LEFT: Compact vertical sidebar with all 5 Groups, 20 Axes, and 40 Poles
  drawGroupsSidebar(ctx, padX, bodyY, sidebarW, bodyH, data);

  // Band 2 RIGHT: Remaining area dedicated strictly to Values flowing left-to-right
  const valuesX = padX + sidebarW + panelGap;
  const valuesW = contentW - sidebarW - panelGap;
  drawValuesCard(ctx, valuesX, bodyY, valuesW, bodyH, data, 'landscape');

  // Band 3: Footer : y 1042..1080
  drawFooter(ctx, width, 1042, padX, data);

  return canvas;
}

// ── Shared Group & Compressed Axis Renderers ────────────────────────────────

function drawGroupHeader(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  chapter: AxisGroup,
  palette: CardThemePalette,
): void {
  const gColor = getGroupColor(chapter);
  const gTextColor = readableAccent(gColor, palette.mode);
  const compact = h <= 22;
  const padX = compact ? 10 : 12;
  const badgeSize = compact ? 14 : 18;
  const iconSize = compact ? 9 : 11;

  ctx.save();
  const gCx = x + padX + badgeSize / 2;
  const gCy = y + h / 2;
  const gR = badgeSize / 2;
  ctx.beginPath();
  ctx.arc(gCx, gCy, gR, 0, Math.PI * 2);
  ctx.fillStyle = gColor;
  ctx.fill();
  ctx.lineWidth = Math.max(0.75, badgeSize * 0.06);
  ctx.strokeStyle = palette.paper;
  ctx.stroke();
  drawVectorIcon(
    ctx,
    getGroupIcon(chapter),
    gCx,
    gCy,
    iconSize,
    '#FFFFFF',
  );

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = gTextColor;
  ctx.font = `800 ${compact ? 10 : 11}px ${FONT_DISPLAY}`;
  ctx.fillText(chapter.toUpperCase(), x + padX + badgeSize + 6, y + h / 2 + 0.5);

  ctx.fillStyle = palette.hairline;
  ctx.fillRect(x + padX, y + h - 1, w - padX * 2, 1);
  ctx.fillStyle = gColor;
  ctx.fillRect(x + padX, y + h - 2, Math.min(compact ? 52 : 64, w - padX * 2), 2);
  ctx.restore();
}

function drawGroupCardGrid2x2(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  chapter: AxisGroup,
  axes: readonly AxisDef[],
  data: CardContext,
): void {
  const p = data.palette;
  drawCard(ctx, x, y, w, h, p.paper, p.hairline);
  const headerH = 28;
  drawGroupHeader(ctx, x, y, w, headerH, chapter, p);

  const padInner = 12;
  const colGap = 16;
  const rowGap = 4;
  const cellW = (w - padInner * 2 - colGap) / 2;
  const cellH = (h - headerH - 12 - rowGap) / 2;

  axes.forEach((axis, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const ax = x + padInner + col * (cellW + colGap);
    const ay = y + headerH + 6 + row * (cellH + rowGap);
    drawAxisCell(ctx, ax, ay, cellW, cellH, axis, data, 19);
  });
}

function drawGroupsSidebar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  data: CardContext,
): void {
  const p = data.palette;
  drawCard(ctx, x, y, w, h, p.paper, p.hairline);

  const padTop = 3;
  const padBottom = 4;
  const groupGap = 4;
  const groupCount = data.groupedAxes.length;
  const sectionH = (h - padTop - padBottom - groupGap * (groupCount - 1)) / groupCount;
  const headerH = 20;
  const padInner = 10;
  const cellW = w - padInner * 2;
  const rowGap = 2;

  data.groupedAxes.forEach((group, gIdx) => {
    const sy = y + padTop + gIdx * (sectionH + groupGap);
    if (gIdx > 0) {
      ctx.fillStyle = p.divider;
      ctx.fillRect(x + padInner, sy - 2, cellW, 1);
    }
    drawGroupHeader(ctx, x, sy, w, headerH, group.chapter, p);

    const topOffset = 3;
    const cellH = (sectionH - headerH - topOffset - rowGap * (group.axes.length - 1)) / group.axes.length;
    group.axes.forEach((axis, idx) => {
      const ay = sy + headerH + topOffset + idx * (cellH + rowGap);
      drawAxisCell(ctx, x + padInner, ay, cellW, cellH, axis, data, 12.5);
    });
  });
}

/**
 * Compressed 3-row bipolar split bar cell preserving every axis icon, axis name,
 * winning status/intensity chip, dual-color split bar with white percentages,
 * and both opposing Pole terms with vibrant Light and Dark contrast.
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
  const compact = h < 42;
  const entry = data.snapshot.scores[axis.id];
  const answered = entry.sampleCount > 0;
  const rightPct = Math.max(0, Math.min(100, Math.round(entry.score)));
  const leftPct = 100 - rightPct;
  const bal = answered && isBalancedScore(entry.score);
  const isStrong = answered && !bal && Math.abs(entry.score - 50) >= STRONG_DISPLACEMENT_THRESHOLD;
  const leftWins = answered && !bal && entry.score < 50;
  const rightWins = answered && !bal && entry.score > 50;

  const rawAxisColor = getAxisColor(axis.id);
  const rawPoleA = getPoleColor(axis.id, 'a');
  const rawPoleB = getPoleColor(axis.id, 'b');

  // Keep colors vivid in both themes; only mild softening for balanced or subordinate pole.
  let poleAColor: string;
  let poleBColor: string;
  if (bal) {
    poleAColor = softenColor(rawPoleA, p.mode, 0.2);
    poleBColor = softenColor(rawPoleB, p.mode, 0.2);
  } else if (isStrong) {
    if (leftWins) {
      poleAColor = rawPoleA;
      poleBColor = softenColor(rawPoleB, p.mode, 0.28);
    } else {
      poleBColor = rawPoleB;
      poleAColor = softenColor(rawPoleA, p.mode, 0.28);
    }
  } else {
    poleAColor = rawPoleA;
    poleBColor = rawPoleB;
  }

  const poleAText = readableAccent(rawPoleA, p.mode);
  const poleBText = readableAccent(rawPoleB, p.mode);
  const axisColor = answered ? rawAxisColor : p.unanswered;

  // Row 1: Axis circular medallion badge + name + status chip
  const iconBox = compact ? 12 : 16;
  const row1Top = compact ? y : y + 1;
  const aCx = x + iconBox / 2;
  const aCy = row1Top + iconBox / 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(aCx, aCy, iconBox / 2, 0, Math.PI * 2);
  ctx.fillStyle = axisColor;
  ctx.fill();
  ctx.lineWidth = Math.max(0.75, iconBox * 0.06);
  ctx.strokeStyle = p.paper;
  ctx.stroke();
  ctx.restore();
  drawVectorIcon(
    ctx,
    AXIS_ICON_MAP[axis.id],
    aCx,
    aCy,
    compact ? 7.8 : 10,
    '#FFFFFF',
  );

  ctx.save();
  ctx.textBaseline = 'middle';
  const row1Y = row1Top + iconBox / 2;
  const statusFontSize = compact ? 8.5 : 9.5;
  const nameFontSize = compact ? 10 : 11.5;

  // Measure right-side status first so long axis names never collide on narrow cards
  let statusW = 0;
  let chipText = '';
  if (!answered) {
    chipText = 'UNANSWERED';
    ctx.font = `500 ${compact ? 8 : 9}px ${FONT_MONO}`;
    statusW = ctx.measureText(chipText).width;
  } else if (bal) {
    chipText = 'Balanced';
    ctx.font = `600 ${statusFontSize}px ${FONT_MONO}`;
    statusW = ctx.measureText(chipText).width;
  } else if (isStrong) {
    const winLabel = leftWins ? axis.poleA.term : axis.poleB.term;
    chipText = `${winLabel} · ${getIntensityLabel(entry.score)}`;
    ctx.font = `700 ${statusFontSize}px ${FONT_DISPLAY}`;
    statusW = ctx.measureText(chipText).width + (compact ? 8 : 10);
  } else {
    const winLabel = leftWins ? axis.poleA.term : axis.poleB.term;
    chipText = `${winLabel} · ${getIntensityLabel(entry.score)}`;
    ctx.font = `600 ${statusFontSize}px ${FONT_DISPLAY}`;
    statusW = ctx.measureText(chipText).width;
  }

  const nameX = x + iconBox + (compact ? 5 : 6);
  const maxNameW = Math.max(48, w - (nameX - x) - statusW - 6);
  ctx.textAlign = 'left';
  ctx.fillStyle = p.ink;
  ctx.font = `700 ${nameFontSize}px ${FONT_DISPLAY}`;
  ctx.fillText(truncateText(ctx, axis.name, maxNameW), nameX, row1Y + 0.5);

  ctx.textAlign = 'right';
  if (!answered) {
    ctx.fillStyle = p.faint;
    ctx.font = `500 ${compact ? 8 : 9}px ${FONT_MONO}`;
    ctx.fillText(chipText, x + w, row1Y + 0.5);
  } else if (bal) {
    ctx.fillStyle = p.muted;
    ctx.font = `600 ${statusFontSize}px ${FONT_MONO}`;
    ctx.fillText(chipText, x + w, row1Y + 0.5);
  } else if (isStrong) {
    const winBase = leftWins ? rawPoleA : rawPoleB;
    const winColor = leftWins ? poleAText : poleBText;
    const chipH = compact ? 12 : 15;
    const chipX = x + w - statusW;
    const chipY = row1Y - chipH / 2;

    roundRect(ctx, chipX, chipY, statusW, chipH, compact ? 3 : 4);
    ctx.fillStyle = tintOnPaper(winBase, p.paper, p.mode === 'dark' ? 0.28 : 0.14);
    ctx.fill();

    ctx.fillStyle = winColor;
    ctx.font = `700 ${statusFontSize}px ${FONT_DISPLAY}`;
    ctx.fillText(chipText, x + w - (compact ? 4 : 5), row1Y + 0.5);
  } else {
    ctx.fillStyle = leftWins ? poleAText : poleBText;
    ctx.font = `600 ${statusFontSize}px ${FONT_DISPLAY}`;
    ctx.fillText(chipText, x + w, row1Y + 0.5);
  }
  ctx.restore();

  // Row 2: Vivid split dual-color bar
  const barY = compact ? y + iconBox + 1.5 : y + Math.max(19, Math.round((h - barH) / 2) + 1);
  const barR = compact ? 3.5 : 5;
  const pctFontSize = compact ? 8.5 : 10;
  const minPctWidth = compact ? 28 : 34;

  if (!answered) {
    roundRect(ctx, x, barY, w, barH, barR);
    ctx.fillStyle = p.track;
    ctx.fill();
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.faint;
    ctx.font = `600 ${pctFontSize}px ${FONT_MONO}`;
    ctx.fillText('-', x + w / 2, barY + barH / 2 + 0.5);
    ctx.restore();
  } else {
    const splitX = x + (leftPct / 100) * w;
    const seam = leftPct > 0 && rightPct > 0 ? 1.5 : 0;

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

    ctx.fillStyle = p.centerTick;
    const tickH = compact ? 1.5 : 2.5;
    ctx.fillRect(x + w / 2 - 0.75, barY - (compact ? 1 : 2), 1.5, tickH);
    ctx.fillRect(x + w / 2 - 0.75, barY + barH - 0.5, 1.5, tickH);

    const leftW = splitX - x;
    const rightW = x + w - splitX;
    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${pctFontSize}px ${FONT_MONO}`;
    if (leftW >= minPctWidth) {
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.fillText(`${leftPct}%`, x + (compact ? 4 : 6), barY + barH / 2 + 0.5);
    }
    if (rightW >= minPctWidth) {
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'right';
      ctx.fillText(`${rightPct}%`, x + w - (compact ? 4 : 6), barY + barH / 2 + 0.5);
    }
    ctx.restore();
  }

  // Row 3: Opposing Pole names (all 40 poles always visible)
  const labelY = compact ? y + h - 3.5 : Math.min(y + h - 5, barY + barH + 7);
  const poleFontSize = compact ? 8.5 : 10;
  const showLeftPctBelow = answered && (leftPct / 100) * w < minPctWidth;
  const showRightPctBelow = answered && (rightPct / 100) * w < minPctWidth;

  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = bal ? p.muted : leftWins ? poleAText : p.faint;
  ctx.font = `${leftWins ? '700' : '500'} ${poleFontSize}px ${FONT_BODY}`;
  const leftLabel = showLeftPctBelow ? `${axis.poleA.term} · ${leftPct}%` : axis.poleA.term;
  ctx.fillText(truncateText(ctx, leftLabel, w * 0.48), x, labelY);

  ctx.textAlign = 'right';
  ctx.fillStyle = bal ? p.muted : rightWins ? poleBText : p.faint;
  ctx.font = `${rightWins ? '700' : '500'} ${poleFontSize}px ${FONT_BODY}`;
  const rightLabel = showRightPctBelow ? `${rightPct}% · ${axis.poleB.term}` : axis.poleB.term;
  ctx.fillText(truncateText(ctx, rightLabel, w * 0.48), x + w, labelY);
  ctx.restore();
}

// ── Values Card (Lossless Left-to-Right Grid Ordered by AXIS_GROUPS) ────────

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

  const valuesBadgeColor = getGroupColor('Philosophy');
  const headerH = 32;
  const badgeSize = 18;
  const vCx = x + 14 + badgeSize / 2;
  const vCy = y + headerH / 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(vCx, vCy, badgeSize / 2, 0, Math.PI * 2);
  ctx.fillStyle = valuesBadgeColor;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = p.paper;
  ctx.stroke();
  ctx.restore();
  drawVectorIcon(ctx, 'star', vCx, vCy, 11, '#FFFFFF');

  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = p.valuesAccent;
  ctx.font = `800 11.5px ${FONT_DISPLAY}`;
  ctx.fillText(`VALUES (${data.values.length})`, x + 39, y + headerH / 2 + 0.5);

  ctx.textAlign = 'right';
  ctx.fillStyle = p.faint;
  ctx.font = `500 10px ${FONT_MONO}`;
  ctx.fillText(
    data.values.length > 0 ? `ALL ${data.values.length} DEFINING STANCES · LEFT TO RIGHT` : 'NO STANCES TRIGGERED',
    x + w - 14,
    y + headerH / 2 + 0.5,
  );
  ctx.restore();

  ctx.fillStyle = p.hairline;
  ctx.fillRect(x + 14, y + headerH - 1, w - 28, 1);
  ctx.fillStyle = valuesBadgeColor;
  ctx.fillRect(x + 14, y + headerH - 2, 76, 2);

  const groupRank = new Map<AxisGroup, number>(AXIS_GROUPS.map((g, i) => [g, i]));
  const orderedValues = [...data.values].sort(
    (a, b) => (groupRank.get(a.rule.chapter) ?? 99) - (groupRank.get(b.rule.chapter) ?? 99),
  );

  if (orderedValues.length === 0) {
    ctx.fillStyle = p.muted;
    ctx.font = `500 13px ${FONT_BODY}`;
    ctx.fillText(
      data.snapshot.isSharedSnapshot
        ? 'Score-only legacy share link; no Values stored.'
        : 'No defining Value stances triggered.',
      x + 18,
      y + headerH + 30,
    );
    return;
  }

  const padInner = 14;
  const padTop = 10;
  const padBottom = 10;
  const innerW = w - padInner * 2;
  const innerH = h - headerH - padTop - padBottom;

  const isPortrait = layout === 'portrait';
  const totalCount = orderedValues.length;
  let cols = isPortrait
    ? (totalCount <= 10 ? 2 : totalCount <= 22 ? 3 : totalCount <= 42 ? 4 : totalCount <= 72 ? 5 : 6)
    : (totalCount <= 12 ? 3 : totalCount <= 24 ? 4 : totalCount <= 42 ? 5 : totalCount <= 66 ? 6 : totalCount <= 96 ? 7 : 8);

  const calcMetrics = (c: number) => {
    const colGap = c >= 7 ? 6 : 8;
    const rows = Math.ceil(totalCount / c);
    const rowGap = rows >= 15 ? 4 : rows >= 10 ? 5 : 7;
    const rawChipH = rows > 0 ? (innerH - Math.max(0, rows - 1) * rowGap) / rows : 0;
    return {colGap, rowGap, rows, rawChipH};
  };

  let metrics = calcMetrics(cols);
  const minReadableH = 26;
  while (metrics.rawChipH < minReadableH && cols < 12) {
    cols += 1;
    metrics = calcMetrics(cols);
  }

  const maxChipH = isPortrait ? 52 : 54;
  const chipH = Math.max(20, Math.min(maxChipH, metrics.rawChipH));
  const chipW = (innerW - metrics.colGap * (cols - 1)) / cols;
  const iconBox = Math.max(14, Math.min(28, Math.round(chipH * 0.62)));
  const iconPad = Math.max(4, Math.min(8, Math.round(chipH * 0.16)));
  const chipRadius = Math.min(8, chipH / 3.2);
  const fontSize = Math.max(9.5, Math.min(13, Math.round(chipH * 0.28 * 2) / 2));

  const startY = y + headerH + padTop;

  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  orderedValues.forEach((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = x + padInner + col * (chipW + metrics.colGap);
    const cy = startY + row * (chipH + metrics.rowGap);
    const vColor = getValueColor(item.rule.id);

    roundRect(ctx, cx, cy, chipW, chipH, chipRadius);
    ctx.fillStyle = tintOnPaper(vColor, p.paper, p.mode === 'dark' ? 0.24 : 0.11);
    ctx.fill();

    const bx = cx + iconPad;
    const by = cy + (chipH - iconBox) / 2;
    drawMedallionBadge(
      ctx,
      getValueEmblem(item.rule.id),
      bx + iconBox / 2,
      by + iconBox / 2,
      iconBox,
      vColor,
      data.emblemImages,
    );

    ctx.fillStyle = p.ink;
    ctx.font = `600 ${fontSize}px ${FONT_DISPLAY}`;
    const textX = bx + iconBox + Math.max(5, Math.min(9, iconPad));
    const maxTextW = Math.max(0, chipW - (textX - cx) - 7);
    ctx.fillText(truncateText(ctx, item.rule.name, maxTextW), textX, cy + chipH / 2 + 0.5);
  });

  ctx.restore();
}

// ── Footer ──────────────────────────────────────────────────────────────────

function drawFooter(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  padX: number,
  data: CardContext,
): void {
  const p = data.palette;
  ctx.fillStyle = p.hairline;
  ctx.fillRect(padX, y, width - padX * 2, 1);

  ctx.save();
  ctx.textBaseline = 'middle';
  const midY = y + 20;
  ctx.fillStyle = p.faint;
  ctx.font = `500 11.5px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `NeoHyperAxes  ·  github.com/hyperzen2773/NeoHyperAxes  ·  ${ATOMS.length} Atoms · ${VALUE_RULES.length} Values · ${IDEOLOGIES.length} Ideologies`,
    padX,
    midY,
  );

  ctx.textAlign = 'right';
  ctx.font = `500 11px ${FONT_MONO}`;
  const statsParts = [
    `L ${data.leftCount} · B ${data.balCount} · R ${data.rightCount}`,
    `AVG LEAN ${data.avgLean.toFixed(1)}`,
    `STRONG ${data.strongCount}/${data.plottedCount}`,
    `Q ${data.snapshot.answeredCount}/${data.snapshot.totalQuestions}`,
  ];
  ctx.fillText(statsParts.join('  ·  '), width - padX, midY);
  ctx.restore();
}

// ── Crisp Canvas Vector Icons (font-independent) ────────────────────────────

/**
 * Renders every emblem as a unified full-bleed NeoBetterValues circular medallion.
 */
function drawMedallionBadge(
  ctx: CanvasRenderingContext2D,
  emblem: EmblemSpec,
  cx: number,
  cy: number,
  diameter: number,
  fillColor: string,
  emblemImages: ReadonlyMap<string, HTMLImageElement>,
): void {
  const img = emblemImages.get(emblem.src);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, diameter / 2, 0, Math.PI * 2);
  ctx.clip();

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    ctx.drawImage(img, cx - diameter / 2, cy - diameter / 2, diameter, diameter);
  } else {
    ctx.fillStyle = fillColor;
    ctx.fill();
  }

  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, diameter / 2, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(0.75, diameter * 0.03);
  ctx.strokeStyle = 'rgba(15,16,20,0.12)';
  ctx.stroke();
  ctx.restore();
}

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
  dpr = 2,
): {canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D} {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas context for card export.');
  }
  ctx.scale(dpr, dpr);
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
