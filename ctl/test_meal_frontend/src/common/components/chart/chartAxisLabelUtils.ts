import type { ApexOptions } from 'apexcharts';
import {
  hideFloatingHoverTooltip,
  showFloatingHoverTooltip,
} from '../hover-tooltip/floatingHoverTooltip';

/** 차트 x축에 보이는 말줄임 (hover 원문과 분리) */
const LABEL_DISPLAY_TRUNC_SUFFIX = '...';

const SVG_NS = 'http://www.w3.org/2000/svg';

const chartAxisHoverCleanup = new WeakMap<Element, () => void>();

/** x축 라벨 한 줄 최대 글자 수 (초과 시 줄바꿈, 2줄 넘치면 마지막 줄에 ...) */
export const CHART_LABEL_MAX_CHARS_PER_LINE = 10;
export const CHART_LABEL_MAX_LINES = 2;
/** 라벨 줄 간격(px) — 11px 폰트 기준 겹치지 않는 최소 줄간 (tspan dy) */
export const CHART_LABEL_FONT_SIZE_PX = 11;
/** 2번째 tspan부터 — 이전 줄 baseline 기준 간격 (최소 = 폰트 크기) */
export const CHART_LABEL_LINE_DY = CHART_LABEL_FONT_SIZE_PX;
export const CHART_LABEL_LINE_STEP = CHART_LABEL_LINE_DY;
export const CHART_LABEL_LINE_HEIGHT = CHART_LABEL_LINE_DY;
/** 막대별 x축 라벨 그룹 판별 (px) */
const XAXIS_LABEL_GROUP_X_THRESHOLD = 20;
/** 11px 라벨 기준 대략 글자 폭(px) — 슬롯 안에 맞출 때 사용 */
const CHART_LABEL_APPROX_CHAR_WIDTH_PX = 10;
/** 막대 슬롯 좌우 여백(px) */
const CHART_LABEL_SLOT_HORIZONTAL_PADDING_PX = 12;
const XAXIS_LABEL_CLIP_DEFS_CLASS = 'ctl-xaxis-label-clips';
/** 한 줄 라벨일 때 플롯 하단 여백 (막대가 라벨에 가리지 않도록) */
const SINGLE_LINE_LABEL_PADDING_BOTTOM = 22;
const SINGLE_LINE_LABEL_MAX_HEIGHT = 24;
export const RESPONSER_BAR_CHART_FIXED_HEIGHT = 200;
export const RESPONSER_BAR_CHART_BASE_HEIGHT = RESPONSER_BAR_CHART_FIXED_HEIGHT;
export const RESPONSER_CHART_MIN_WIDTH = 238;
export const RESPONSER_CHART_HORIZONTAL_PADDING = 56;
const BAR_SLOT_WIDTH_MIN = 68;
const BAR_SLOT_WIDTH_MAX = 108;

/** 2줄을 넘는 경우 마지막 줄 끝에 항상 ... 붙임 (줄이 꽉 찬 경우 포함) */
const formatTruncatedLastDisplayLine = (
  line: string,
  maxCharsPerLine: number,
): string => {
  const keepLength = Math.max(
    0,
    maxCharsPerLine - LABEL_DISPLAY_TRUNC_SUFFIX.length,
  );
  const trimmed = line.slice(0, keepLength);
  if (trimmed.endsWith(LABEL_DISPLAY_TRUNC_SUFFIX)) return trimmed;
  return `${trimmed}${LABEL_DISPLAY_TRUNC_SUFFIX}`;
};

export const truncateDisplayLine = (
  line: string,
  maxCharsPerLine: number,
): string => {
  if (line.length <= maxCharsPerLine) return line;
  return formatTruncatedLastDisplayLine(line, maxCharsPerLine);
};

const applyDisplayTruncationSuffix = (
  lines: string[],
  maxCharsPerLine: number,
  hasOverflow: boolean,
): string[] => {
  if (!hasOverflow || lines.length === 0) return lines;
  const next = [...lines];
  const lastIndex = next.length - 1;
  next[lastIndex] = formatTruncatedLastDisplayLine(
    next[lastIndex],
    maxCharsPerLine,
  );
  return next;
};

type LabelWrapResult = {
  lines: string[];
  hasOverflow: boolean;
};

/** 글자 단위 분할 (공백 없는 긴 라벨, 표시용 ... 미적용) */
const wrapByChars = (
  text: string,
  maxCharsPerLine: number,
  maxLines: number,
): LabelWrapResult => {
  const lines: string[] = [];
  let rest = text;

  while (rest.length > 0 && lines.length < maxLines) {
    if (rest.length <= maxCharsPerLine) {
      lines.push(rest);
      rest = '';
    } else {
      lines.push(rest.slice(0, maxCharsPerLine));
      rest = rest.slice(maxCharsPerLine);
    }
  }

  return {
    lines,
    hasOverflow: rest.length > 0 && lines.length === maxLines,
  };
};

/** 공백 단위로 줄을 채운 뒤, 한 줄이 넘치면 글자 단위 분할 (표시용 ... 미적용) */
const wrapByWords = (
  text: string,
  maxCharsPerLine: number,
  maxLines: number,
): LabelWrapResult => {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  let hasOverflow = false;

  const pushCurrent = () => {
    if (current) {
      lines.push(current);
      current = '';
    }
  };

  for (const word of words) {
    if (lines.length >= maxLines) {
      hasOverflow = true;
      break;
    }

    if (word.length > maxCharsPerLine) {
      pushCurrent();
      const { lines: chunks, hasOverflow: chunkOverflow } = wrapByChars(
        word,
        maxCharsPerLine,
        maxLines - lines.length,
      );
      for (let i = 0; i < chunks.length && lines.length < maxLines; i += 1) {
        lines.push(chunks[i]);
      }
      hasOverflow = hasOverflow || chunkOverflow;
      continue;
    }

    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      pushCurrent();
      current = word;
    }
  }

  pushCurrent();

  if (current && lines.length >= maxLines) {
    hasOverflow = true;
  }

  if (lines.length > maxLines) {
    return {
      lines: lines.slice(0, maxLines),
      hasOverflow: true,
    };
  }

  return {
    lines: lines.length > 0 ? lines : [text],
    hasOverflow,
  };
};

const compactLabelLines = (lines: string[]): string[] =>
  lines.map((line) => line.trim()).filter(Boolean);

/** ApexCharts 다중 줄 라벨용 줄 배열 */
export const wrapChartCategoryLabelLines = (
  text: string,
  maxCharsPerLine = CHART_LABEL_MAX_CHARS_PER_LINE,
  maxLines = CHART_LABEL_MAX_LINES,
): string[] => {
  const value = String(text ?? '').trim();
  if (!value) return [''];
  if (value.length <= maxCharsPerLine) return [value];

  const wrapped = /\s/.test(value)
    ? wrapByWords(value, maxCharsPerLine, maxLines)
    : wrapByChars(value, maxCharsPerLine, maxLines);

  const compacted = compactLabelLines(wrapped.lines);
  const displayCapacity = maxCharsPerLine * maxLines;
  const hasOverflow = wrapped.hasOverflow || value.length > displayCapacity;

  return applyDisplayTruncationSuffix(compacted, maxCharsPerLine, hasOverflow);
};

/** Apex xaxis.categories — 한 줄은 string, 여러 줄은 string[] (\\n 미사용) */
export type ChartCategoryDisplayLabel = string | string[];

export const toChartCategoryDisplayLabel = (
  text: string,
  maxCharsPerLine = CHART_LABEL_MAX_CHARS_PER_LINE,
  maxLines = CHART_LABEL_MAX_LINES,
): ChartCategoryDisplayLabel => {
  const lines = wrapChartCategoryLabelLines(text, maxCharsPerLine, maxLines);
  if (lines.length <= 1) {
    return lines[0] ?? '';
  }
  return lines;
};

/** @deprecated \\n 결합 — Apex 4.x에서 줄바꿈 안 됨, toChartCategoryDisplayLabel 사용 */
export const formatChartCategoryAxisDisplayLabel = (
  text: string,
  maxCharsPerLine = CHART_LABEL_MAX_CHARS_PER_LINE,
  maxLines = CHART_LABEL_MAX_LINES,
): string =>
  wrapChartCategoryLabelLines(text, maxCharsPerLine, maxLines).join('\n');

/** @deprecated categories 배열 방식 사용 — 호환용 */
export const wrapChartCategoryLabel = (
  text: string,
  maxCharsPerLine = CHART_LABEL_MAX_CHARS_PER_LINE,
  maxLines = CHART_LABEL_MAX_LINES,
): string =>
  wrapChartCategoryLabelLines(text, maxCharsPerLine, maxLines).join('\n');

export const getChartCategoryLabelLineCount = (
  text: string,
  maxCharsPerLine = CHART_LABEL_MAX_CHARS_PER_LINE,
  maxLines = CHART_LABEL_MAX_LINES,
): number =>
  wrapChartCategoryLabelLines(text, maxCharsPerLine, maxLines).length;

export const getMaxChartCategoryLabelLines = (categories: string[]): number => {
  if (categories.length === 0) return 1;
  return Math.max(
    1,
    ...categories.map((c) => getChartCategoryLabelLineCount(c)),
  );
};

/** ApexCharts xaxis.categories — 줄바꿈은 string[] (BarChart7/8) */
export const toDisplayCategories = (
  categories: string[],
): ChartCategoryDisplayLabel[] =>
  categories.map((label) => toChartCategoryDisplayLabel(label));

const getPrimaryXAxisLabelElements = (chartRoot: Element): Element[] => {
  const group = chartRoot.querySelector('.apexcharts-xaxis-texts-g');
  if (!group) return [];
  return Array.from(group.querySelectorAll('text')).sort(
    (a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left,
  );
};

const stripNativeXAxisLabelTitle = (textEl: Element): void => {
  textEl.removeAttribute('title');
  textEl.querySelectorAll('title').forEach((title) => title.remove());
};

const paintXAxisLabelTspans = (textEl: Element, lines: string[]): void => {
  textEl.textContent = '';

  const lineDy = String(CHART_LABEL_LINE_DY);
  lines.forEach((line, index) => {
    const tspan = document.createElementNS(SVG_NS, 'tspan');
    tspan.textContent = line;
    tspan.setAttribute('dy', index === 0 ? '0' : lineDy);
    textEl.appendChild(tspan);
  });
};

const getResponserBarLayoutWidth = (chartRoot: Element): number => {
  const layoutRoot =
    chartRoot.closest('.apex-chart-responser-bar') ?? chartRoot;
  const width = layoutRoot.getBoundingClientRect().width;
  if (width > 0) return width;
  return chartRoot.getBoundingClientRect().width;
};

export const getResponserBarSlotWidthPx = (
  chartRoot: Element,
  categoryCount: number,
): number => {
  if (categoryCount <= 0) return BAR_SLOT_WIDTH_MAX;
  return getResponserBarLayoutWidth(chartRoot) / categoryCount;
};

/** 막대 슬롯 너비에 맞는 한 줄 최대 글자 수 */
export const getChartLabelMaxCharsPerLineForSlot = (
  slotWidthPx: number,
  maxCharsCap = CHART_LABEL_MAX_CHARS_PER_LINE,
): number => {
  const usable = Math.max(
    0,
    slotWidthPx - CHART_LABEL_SLOT_HORIZONTAL_PADDING_PX,
  );
  const byWidth = Math.floor(usable / CHART_LABEL_APPROX_CHAR_WIDTH_PX);
  return Math.max(2, Math.min(maxCharsCap, byWidth));
};

const findApexChartSvg = (chartRoot: Element): SVGSVGElement | null => {
  const svg =
    chartRoot.closest('svg.apexcharts-svg') ??
    chartRoot.querySelector('svg.apexcharts-svg');
  return svg instanceof SVGSVGElement ? svg : null;
};

/** x축 라벨이 막대 슬롯 밖으로 나가지 않도록 SVG clip */
const applyXAxisLabelSlotClip = (
  svg: SVGSVGElement,
  textEl: SVGGraphicsElement,
  clipKey: string,
  slotWidthPx: number,
): void => {
  if (typeof textEl.getBBox !== 'function') return;

  const bbox = textEl.getBBox();
  if (bbox.width <= 0 && bbox.height <= 0) return;

  let defs = svg.querySelector(`defs.${XAXIS_LABEL_CLIP_DEFS_CLASS}`);
  if (!defs) {
    defs = document.createElementNS(SVG_NS, 'defs');
    defs.setAttribute('class', XAXIS_LABEL_CLIP_DEFS_CLASS);
    svg.insertBefore(defs, svg.firstChild);
  }

  const clipId = `ctl-xaxis-label-clip-${clipKey}`.replace(/[^\w-]/g, '_');
  defs.querySelector(`#${clipId}`)?.remove();

  const halfW = Math.max(18, slotWidthPx / 2 - 2);
  const cx = bbox.x + bbox.width / 2;
  const clipHeight = CHART_LABEL_MAX_LINES * CHART_LABEL_LINE_DY + 10;
  const clipPadX = 4;

  const clipPath = document.createElementNS(SVG_NS, 'clipPath');
  clipPath.setAttribute('id', clipId);
  clipPath.setAttribute('clipPathUnits', 'userSpaceOnUse');

  const rect = document.createElementNS(SVG_NS, 'rect');
  rect.setAttribute('x', String(cx - halfW - clipPadX));
  rect.setAttribute('y', String(bbox.y - 2));
  rect.setAttribute('width', String(halfW * 2 + clipPadX * 2));
  rect.setAttribute('height', String(clipHeight));

  clipPath.appendChild(rect);
  defs.appendChild(clipPath);
  textEl.setAttribute('clip-path', `url(#${clipId})`);
};

type XAxisLabelClipContext = {
  svg: SVGSVGElement;
  clipKey: string;
  slotWidthPx: number;
};

/** Apex가 줄마다 text를 나눈 경우 → text 1개 + tspan(최대 2줄) */
const mergeXAxisTextGroupToTspans = (
  group: Element[],
  displayLines: string[],
  clipContext?: XAxisLabelClipContext,
): void => {
  if (group.length === 0 || displayLines.length === 0) return;

  const sorted = [...group].sort(
    (a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left,
  );
  const anchor = sorted[0];

  sorted.slice(1).forEach((textEl) => {
    textEl.setAttribute('visibility', 'hidden');
    textEl.setAttribute('pointer-events', 'none');
    textEl.textContent = '';
  });

  anchor.removeAttribute('visibility');
  anchor.removeAttribute('pointer-events');
  paintXAxisLabelTspans(anchor, displayLines);

  if (
    clipContext &&
    anchor instanceof SVGGraphicsElement &&
    typeof anchor.getBBox === 'function'
  ) {
    applyXAxisLabelSlotClip(
      clipContext.svg,
      anchor,
      clipContext.clipKey,
      clipContext.slotWidthPx,
    );
  }
};

/** 막대(x) 기준으로 text 노드 묶기 */
const groupXAxisTextsByBar = (textElements: Element[]): Element[][] => {
  if (textElements.length === 0) return [];

  const groups: Element[][] = [];
  let bucket: Element[] = [];
  let anchorCenter = Number.NaN;

  textElements.forEach((textEl) => {
    const rect = textEl.getBoundingClientRect();
    const center = rect.left + rect.width / 2;

    if (
      bucket.length === 0 ||
      Math.abs(center - anchorCenter) <= XAXIS_LABEL_GROUP_X_THRESHOLD
    ) {
      bucket.push(textEl);
      if (bucket.length === 1) anchorCenter = center;
      return;
    }

    groups.push(bucket);
    bucket = [textEl];
    anchorCenter = center;
  });

  if (bucket.length > 0) groups.push(bucket);
  return groups;
};

/** x축 라벨 — tspan dy 최소 줄간 + hover 메타 */
export const enhanceResponserBarXAxisLabels = (
  chartRoot: Element,
  originalCategories: string[],
): void => {
  const textElements = getPrimaryXAxisLabelElements(chartRoot);
  const categoryCount = originalCategories.length;
  if (textElements.length === 0 || categoryCount === 0) return;

  const groups = groupXAxisTextsByBar(textElements);
  const slotWidthPx = getResponserBarSlotWidthPx(chartRoot, categoryCount);
  const maxCharsPerLine = getChartLabelMaxCharsPerLineForSlot(slotWidthPx);
  const svg = findApexChartSvg(chartRoot);
  const clipKeyPrefix = String(
    Math.round(getResponserBarLayoutWidth(chartRoot)),
  );

  groups.forEach((group, groupIndex) => {
    const categoryIndex = Math.min(categoryCount - 1, groupIndex);
    const fullText = String(originalCategories[categoryIndex] ?? '').trim();
    if (!fullText) return;

    group.forEach((textEl) => {
      textEl.removeAttribute('display');
      textEl.setAttribute('data-full-label', fullText);
      textEl.setAttribute('data-category-index', String(categoryIndex));
      stripNativeXAxisLabelTitle(textEl);
    });

    const displayLines = wrapChartCategoryLabelLines(fullText, maxCharsPerLine);
    const clipContext =
      svg != null
        ? {
            svg,
            clipKey: `${clipKeyPrefix}-${categoryIndex}`,
            slotWidthPx,
          }
        : undefined;
    mergeXAxisTextGroupToTspans(group, displayLines, clipContext);
  });
};

/** @deprecated enhanceResponserBarXAxisLabels */
export const renderResponserBarXAxisLabels = enhanceResponserBarXAxisLabels;

/** @deprecated enhanceResponserBarXAxisLabels */
export const applyResponserBarXAxisLineSpacing = enhanceResponserBarXAxisLabels;

/** @deprecated enhanceResponserBarXAxisLabels */
export const tightenResponserBarXAxisLabelDy = enhanceResponserBarXAxisLabels;

/** @deprecated Observer 제거 — no-op */
export const observeResponserBarXAxisLabels = (
  _chartRoot: Element,
  _originalCategories: string[],
): void => {};

/** @deprecated Observer 제거 — no-op */
export const disconnectResponserBarXAxisLabelObserver = (
  _chartRoot: Element,
): void => {};

/** @deprecated no-op */
export const observeResponserBarXAxisLineSpacing =
  observeResponserBarXAxisLabels;

/** @deprecated no-op */
export const disconnectResponserBarXAxisLineSpacing =
  disconnectResponserBarXAxisLabelObserver;

/** x축 라벨 hover — categories 원문 전체 (표시 2줄·... 와 무관) */
export const bindResponserBarXAxisLabelHover = (
  chartRoot: Element,
  originalCategories: string[],
): void => {
  chartAxisHoverCleanup.get(chartRoot)?.();

  let activeText: Element | null = null;

  const resolveFullLabel = (textEl: Element): string => {
    const fromAttr = (textEl.getAttribute('data-full-label') ?? '').trim();
    if (fromAttr) return fromAttr;

    const indexAttr = textEl.getAttribute('data-category-index');
    const index =
      indexAttr != null && indexAttr !== ''
        ? Number(indexAttr)
        : getPrimaryXAxisLabelElements(chartRoot).indexOf(textEl);

    if (Number.isFinite(index) && index >= 0) {
      return String(originalCategories[index] ?? '').trim();
    }

    return '';
  };

  const onMouseOver = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const textEl = target.closest(
      '.apexcharts-xaxis-texts-g text:not([visibility="hidden"])',
    );
    if (!textEl || !chartRoot.contains(textEl)) return;

    const fullText = resolveFullLabel(textEl);
    if (!fullText) return;

    if (activeText === textEl) return;
    activeText = textEl;
    stripNativeXAxisLabelTitle(textEl);
    showFloatingHoverTooltip(textEl, fullText, { wide: true });
  };

  const onMouseOut = (event: Event) => {
    const related =
      (event as MouseEvent).relatedTarget instanceof Element
        ? (event as MouseEvent).relatedTarget
        : null;
    if (
      related instanceof Element &&
      related.closest('.apexcharts-xaxis-texts-g')
    ) {
      return;
    }
    activeText = null;
    hideFloatingHoverTooltip(60);
  };

  chartRoot.addEventListener('mouseover', onMouseOver);
  chartRoot.addEventListener('mouseout', onMouseOut);

  chartAxisHoverCleanup.set(chartRoot, () => {
    chartRoot.removeEventListener('mouseover', onMouseOver);
    chartRoot.removeEventListener('mouseout', onMouseOut);
    hideFloatingHoverTooltip();
  });
};

export const teardownResponserBarXAxisLabelHover = (
  chartRoot: Element,
): void => {
  chartAxisHoverCleanup.get(chartRoot)?.();
  chartAxisHoverCleanup.delete(chartRoot);
};

const getBarSlotWidth = (label: string): number => {
  const lines = wrapChartCategoryLabelLines(label);
  const lineCount = lines.length;
  const maxLineChars = lines.reduce(
    (max, line) => Math.max(max, line.length),
    1,
  );
  const byChars = maxLineChars * 10 + 28;
  const byLines = lineCount * CHART_LABEL_LINE_HEIGHT + 36;
  return Math.max(
    BAR_SLOT_WIDTH_MIN,
    Math.min(BAR_SLOT_WIDTH_MAX, Math.max(byChars, byLines)),
  );
};

export const getResponserChartWidthFromCategories = (
  categories: string[],
): number => {
  if (categories.length === 0) return RESPONSER_CHART_MIN_WIDTH;
  const slots = categories.reduce(
    (sum, label) => sum + getBarSlotWidth(label),
    0,
  );
  return Math.max(
    RESPONSER_CHART_MIN_WIDTH,
    slots + RESPONSER_CHART_HORIZONTAL_PADDING,
  );
};

/** 고정 차트 높이 안에서 x축 라벨 영역만 확보 (플롯은 Apex가 자동 축소) */
export const getChartXAxisLabelPaddingBottom = (
  categories: string[],
): number => {
  const lineCount = getMaxChartCategoryLabelLines(categories);
  if (lineCount <= 1) {
    return SINGLE_LINE_LABEL_PADDING_BOTTOM;
  }
  return Math.min(56, 10 + lineCount * CHART_LABEL_LINE_DY + 6);
};

export const getResponserBarColumnWidth = (categoryCount: number): string => {
  if (categoryCount >= 8) return '65%';
  if (categoryCount >= 5) return '52%';
  if (categoryCount >= 3) return '42%';
  return '36%';
};

export const buildChartXAxisLabels = (
  originalCategories: string[],
): NonNullable<ApexOptions['xaxis']>['labels'] => {
  const maxLines = getMaxChartCategoryLabelLines(originalCategories);
  const maxHeight =
    maxLines <= 1
      ? SINGLE_LINE_LABEL_MAX_HEIGHT
      : maxLines * CHART_LABEL_LINE_DY + 6;

  return {
    rotate: 0,
    rotateAlways: false,
    trim: false,
    hideOverlappingLabels: false,
    offsetY: maxLines <= 1 ? 0 : 2,
    maxHeight,
    style: {
      colors: '#444444',
      fontWeight: 700,
      fontSize: '11px',
    },
  } as NonNullable<ApexOptions['xaxis']>['labels'];
};

/**
 * @deprecated Apex 4는 xaxis.labels.tooltip 미지원 — bindResponserBarXAxisLabelHover 사용
 * (구 코드 import 호환용)
 */
export const buildResponserBarXAxisLabelTooltip = (
  originalCategories: string[],
) => ({
  enabled: false,
  formatter: (
    _value: string,
    _timestamp?: number,
    opts?: { tickIndex?: number; dataPointIndex?: number },
  ) => {
    const tickIndex =
      typeof opts?.tickIndex === 'number'
        ? opts.tickIndex
        : typeof opts?.dataPointIndex === 'number'
          ? opts.dataPointIndex
          : -1;
    if (tickIndex < 0 || tickIndex >= originalCategories.length) return '';
    return String(originalCategories[tickIndex] ?? '');
  },
});
