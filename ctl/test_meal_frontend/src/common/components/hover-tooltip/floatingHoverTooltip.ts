const TOOLTIP_ROOT_ID = 'ctl-floating-hover-tooltip-root';
const VIEWPORT_MARGIN = 8;
const GAP = 8;

type TooltipParts = {
  root: HTMLDivElement;
  bubble: HTMLDivElement;
  arrow: HTMLSpanElement;
  content: HTMLParagraphElement;
};

let tooltipParts: TooltipParts | null = null;
let activeAnchor: Element | null = null;
let hideTimer: ReturnType<typeof setTimeout> | null = null;
let repositionHandler: (() => void) | null = null;

const clearHideTimer = () => {
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }
};

const ensureTooltip = (): TooltipParts => {
  if (tooltipParts) return tooltipParts;

  const root = document.createElement('div');
  root.id = TOOLTIP_ROOT_ID;
  root.className = 'ctl-hover-tooltip-root';
  root.setAttribute('role', 'tooltip');
  root.style.display = 'none';

  const bubble = document.createElement('div');
  bubble.className = 'ctl-hover-tooltip';

  const arrow = document.createElement('span');
  arrow.className = 'ctl-hover-tooltip__arrow';
  arrow.setAttribute('aria-hidden', 'true');

  const content = document.createElement('p');
  content.className = 'ctl-hover-tooltip__text';

  bubble.append(arrow, content);
  root.append(bubble);
  document.body.append(root);

  root.addEventListener('mouseenter', clearHideTimer);
  root.addEventListener('mouseleave', () => hideFloatingHoverTooltip());

  tooltipParts = { root, bubble, arrow, content };
  return tooltipParts;
};

const detachRepositionListeners = () => {
  if (!repositionHandler) return;
  window.removeEventListener('scroll', repositionHandler, true);
  window.removeEventListener('resize', repositionHandler);
  repositionHandler = null;
};

const attachRepositionListeners = () => {
  if (repositionHandler) return;
  repositionHandler = () => {
    if (activeAnchor) {
      const text = ensureTooltip().content.textContent ?? '';
      if (text) positionFloatingHoverTooltip(activeAnchor, text);
    }
  };
  window.addEventListener('scroll', repositionHandler, true);
  window.addEventListener('resize', repositionHandler);
};

export const positionFloatingHoverTooltip = (
  anchor: Element,
  text: string,
): void => {
  const { root, bubble, arrow, content } = ensureTooltip();
  content.textContent = text;

  const anchorRect = anchor.getBoundingClientRect();
  const bubbleRect = bubble.getBoundingClientRect();
  const anchorCenterX = anchorRect.left + anchorRect.width / 2;

  const spaceAbove = anchorRect.top - VIEWPORT_MARGIN;
  const spaceBelow = window.innerHeight - anchorRect.bottom - VIEWPORT_MARGIN;
  const preferTop =
    spaceAbove >= bubbleRect.height + GAP || spaceAbove >= spaceBelow;

  let top: number;
  let placement: 'top' | 'bottom';

  if (preferTop) {
    placement = 'top';
    top = anchorRect.top - bubbleRect.height - GAP;
  } else {
    placement = 'bottom';
    top = anchorRect.bottom + GAP;
  }

  let left = anchorCenterX - bubbleRect.width / 2;
  const maxLeft = window.innerWidth - bubbleRect.width - VIEWPORT_MARGIN;
  left = Math.max(VIEWPORT_MARGIN, Math.min(left, maxLeft));

  const arrowHalf = 6;
  let arrowLeft = anchorCenterX - left - arrowHalf;
  arrowLeft = Math.max(12, Math.min(arrowLeft, bubbleRect.width - 24));

  root.dataset.placement = placement;
  root.style.top = `${Math.round(top)}px`;
  root.style.left = `${Math.round(left)}px`;
  arrow.style.left = `${Math.round(arrowLeft)}px`;
};

export type ShowFloatingHoverTooltipOptions = {
  /** 차트 x축 등 긴 원문 */
  wide?: boolean;
};

export const showFloatingHoverTooltip = (
  anchor: Element,
  text: string,
  options?: ShowFloatingHoverTooltipOptions,
): void => {
  const trimmed = text?.trim();
  if (!trimmed) return;

  clearHideTimer();
  activeAnchor = anchor;

  const { root, content } = ensureTooltip();
  content.textContent = trimmed;
  root.classList.toggle('ctl-hover-tooltip-root--wide', !!options?.wide);
  root.style.display = 'block';
  root.classList.add('is-visible');
  root.style.visibility = 'hidden';
  positionFloatingHoverTooltip(anchor, trimmed);
  root.style.visibility = 'visible';
  attachRepositionListeners();
};

export const hideFloatingHoverTooltip = (delayMs = 0): void => {
  clearHideTimer();

  const run = () => {
    activeAnchor = null;
    detachRepositionListeners();
    if (!tooltipParts) return;
    tooltipParts.root.style.display = 'none';
    tooltipParts.root.classList.remove('is-visible');
  };

  if (delayMs > 0) {
    hideTimer = setTimeout(run, delayMs);
  } else {
    run();
  }
};

export type BindFloatingHoverTooltipOptions = {
  /** 라벨이 잘렸을 때만 표시 */
  onlyWhenTruncated?: boolean;
};

const isTextTruncated = (el: Element, fullText: string): boolean => {
  if (el instanceof SVGTextElement) {
    const tspans = el.querySelectorAll('tspan');
    if (tspans.length > 1) return true;
    const rendered = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
    return rendered !== fullText.replace(/\s+/g, ' ').trim();
  }

  if (el instanceof HTMLElement) {
    return (
      el.scrollWidth > el.clientWidth + 1 ||
      el.scrollHeight > el.clientHeight + 1
    );
  }

  return true;
};

/**
 * DOM/SVG 요소에 hover 시 포털 툴팁 연결 (차트 x축 라벨 등)
 */
export const bindFloatingHoverTooltipToElements = (
  elements: Element[],
  getText: (element: Element, index: number) => string | undefined | null,
  options?: BindFloatingHoverTooltipOptions,
): (() => void) => {
  const cleanups: Array<() => void> = [];

  elements.forEach((element, index) => {
    const fullText = getText(element, index)?.trim();
    if (!fullText) return;
    if (options?.onlyWhenTruncated && !isTextTruncated(element, fullText)) {
      return;
    }

    const onEnter = () => showFloatingHoverTooltip(element, fullText);
    const onLeave = () => hideFloatingHoverTooltip(80);

    element.addEventListener('mouseenter', onEnter);
    element.addEventListener('mouseleave', onLeave);
    element.addEventListener('focus', onEnter);
    element.addEventListener('blur', onLeave);

    cleanups.push(() => {
      element.removeEventListener('mouseenter', onEnter);
      element.removeEventListener('mouseleave', onLeave);
      element.removeEventListener('focus', onEnter);
      element.removeEventListener('blur', onLeave);
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
    if (activeAnchor && elements.includes(activeAnchor)) {
      hideFloatingHoverTooltip();
    }
  };
};

const chartLabelTooltipCleanup = new WeakMap<Element, () => void>();

export const bindFloatingHoverTooltipOnChartRoot = (
  chartRoot: Element,
  elements: Element[],
  getText: (element: Element, index: number) => string | undefined | null,
): void => {
  chartLabelTooltipCleanup.get(chartRoot)?.();
  const cleanup = bindFloatingHoverTooltipToElements(elements, getText);
  chartLabelTooltipCleanup.set(chartRoot, cleanup);
};

export const unbindFloatingHoverTooltipOnChartRoot = (
  chartRoot: Element,
): void => {
  chartLabelTooltipCleanup.get(chartRoot)?.();
  chartLabelTooltipCleanup.delete(chartRoot);
};
