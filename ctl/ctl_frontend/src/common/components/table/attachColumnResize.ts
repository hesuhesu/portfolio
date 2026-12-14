/**
 * @file my_table 컬럼 너비 마우스 리사이즈
 * @description React 자식 DOM을 건드리지 않고, th 우측 엣지(css ::after) 클릭으로 col/th 너비를 조절한다.
 * 리사이즈 종료 직후 click은 캡처 단계에서 막아 헤더 정렬이 발동하지 않게 한다.
 */

const MIN_COL_WIDTH = 48;
const HANDLE_HIT_AREA = 8;
const RESIZING_BODY_CLASS = 'is-col-resizing';
const HEADER_HEIGHT_VAR = '--my-table-header-h';

/** 리사이즈 직후 정렬 onClick 억제 구간(ms) */
const CLICK_SUPPRESS_MS = 400;

let suppressHeaderClickUntil = 0;
let isResizing = false;

/** thead 첫 행(필터 행 제외)의 th 인지 */
const isResizableHeaderTh = (
  target: EventTarget | null,
): HTMLTableCellElement | null => {
  if (!(target instanceof Element)) return null;

  const th = target.closest(
    'table.my_table > thead > tr:not(.table_column_filter_row) > th',
  );

  return th instanceof HTMLTableCellElement ? th : null;
};

const resolveColumnWidthTarget = (
  table: HTMLTableElement,
  columnIndex: number,
  th: HTMLTableCellElement,
): HTMLElement => {
  const col = table.querySelectorAll('colgroup > col')[columnIndex];
  if (col instanceof HTMLElement) return col;
  return th;
};

/** 첫 헤더 행 실제 높이를 CSS 변수로 반영 → 필터 행 sticky top 동기화 */
const syncHeaderRowHeight = (table: HTMLTableElement) => {
  const headerRow = table.querySelector(
    'thead > tr:not(.table_column_filter_row)',
  );
  if (!(headerRow instanceof HTMLTableRowElement)) return;

  const height = Math.ceil(headerRow.getBoundingClientRect().height);
  if (height > 0) {
    table.style.setProperty(HEADER_HEIGHT_VAR, `${height}px`);
  }
};

const startColumnResize = (
  event: MouseEvent,
  table: HTMLTableElement,
  th: HTMLTableCellElement,
  columnIndex: number,
) => {
  event.preventDefault();
  event.stopImmediatePropagation();

  const target = resolveColumnWidthTarget(table, columnIndex, th);
  const startX = event.clientX;
  const startWidth = th.getBoundingClientRect().width;
  isResizing = true;

  const onMove = (moveEvent: MouseEvent) => {
    moveEvent.preventDefault();
    const nextWidth = Math.max(
      MIN_COL_WIDTH,
      startWidth + (moveEvent.clientX - startX),
    );
    const widthPx = `${nextWidth}px`;
    target.style.width = widthPx;
    target.style.minWidth = widthPx;
    // 좁아져 헤더가 줄바꿈될 수 있으므로 sticky top 재측정
    syncHeaderRowHeight(table);
  };

  const onUp = (upEvent: MouseEvent) => {
    upEvent.preventDefault();
    upEvent.stopPropagation();
    // mouseup → click 순서이므로, 이어지는 click을 잠시 억제
    suppressHeaderClickUntil = performance.now() + CLICK_SUPPRESS_MS;
    isResizing = false;

    document.body.classList.remove(RESIZING_BODY_CLASS);
    document.removeEventListener('mousemove', onMove, true);
    document.removeEventListener('mouseup', onUp, true);

    syncHeaderRowHeight(table);
  };

  document.body.classList.add(RESIZING_BODY_CLASS);
  document.addEventListener('mousemove', onMove, true);
  document.addEventListener('mouseup', onUp, true);
};

/**
 * document 위임으로 모든 `.my_table` 헤더 컬럼 리사이즈를 활성화한다.
 * @returns cleanup
 */
export const enableGlobalMyTableColumnResize = (): (() => void) => {
  const onMouseDown = (event: MouseEvent) => {
    if (event.button !== 0) return;

    const th = isResizableHeaderTh(event.target);
    if (!th) return;

    const rect = th.getBoundingClientRect();
    // 우측 히트 영역에서만 리사이즈 시작 (정렬 클릭과 분리)
    if (rect.right - event.clientX > HANDLE_HIT_AREA) return;

    const table = th.closest('table.my_table');
    if (!(table instanceof HTMLTableElement)) return;

    const row = th.parentElement;
    if (!row) return;

    const columnIndex = Array.from(row.children).indexOf(th);
    if (columnIndex < 0) return;

    startColumnResize(event, table, th, columnIndex);
  };

  /** 리사이즈 직후 헤더 click(정렬) 차단 */
  const onClickCapture = (event: MouseEvent) => {
    if (performance.now() >= suppressHeaderClickUntil && !isResizing) return;

    const th = isResizableHeaderTh(event.target);
    if (!th) return;

    event.preventDefault();
    event.stopImmediatePropagation();
  };

  /** 필터 행 sticky top용 헤더 높이 동기화 */
  const observedTables = new WeakSet<HTMLTableElement>();
  const resizeObservers = new Map<HTMLTableElement, ResizeObserver>();

  const observeTable = (table: HTMLTableElement) => {
    if (observedTables.has(table)) return;
    observedTables.add(table);

    syncHeaderRowHeight(table);

    const headerRow = table.querySelector(
      'thead > tr:not(.table_column_filter_row)',
    );
    if (!(headerRow instanceof HTMLElement)) return;

    const observer = new ResizeObserver(() => {
      syncHeaderRowHeight(table);
    });
    observer.observe(headerRow);
    resizeObservers.set(table, observer);
  };

  const scanTables = () => {
    document.querySelectorAll('table.my_table').forEach((node) => {
      if (node instanceof HTMLTableElement) observeTable(node);
    });
  };

  const mutationObserver = new MutationObserver(() => {
    scanTables();
  });

  scanTables();
  mutationObserver.observe(document.body, { childList: true, subtree: true });

  document.addEventListener('mousedown', onMouseDown, true);
  document.addEventListener('click', onClickCapture, true);

  return () => {
    document.removeEventListener('mousedown', onMouseDown, true);
    document.removeEventListener('click', onClickCapture, true);
    mutationObserver.disconnect();
    resizeObservers.forEach((observer) => observer.disconnect());
    resizeObservers.clear();
    document.body.classList.remove(RESIZING_BODY_CLASS);
    isResizing = false;
    suppressHeaderClickUntil = 0;
  };
};
