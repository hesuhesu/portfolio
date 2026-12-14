import { useEffect } from 'react';

interface ScrollToRowWrapperProps {
  rowId: number | null;
  children: React.ReactNode;
  scrollContainerRef: React.RefObject<HTMLElement>;
  className?: string;
}

/**
 * findScrollableAncestor:
 *  - start: element (row)
 *  - rootLimit: don't climb past this (e.g. the ref passed in)
 *  - returns the first ancestor that is actually scrollable (overflowY = auto|scroll and scrollHeight > clientHeight)
 */
function findScrollableAncestor(
  start: HTMLElement | null,
  rootLimit: HTMLElement | null,
): HTMLElement | null {
  let el: HTMLElement | null = start?.parentElement ?? null;
  while (el && el !== rootLimit && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 1;
    if (isScrollable) return el;
    el = el.parentElement;
  }
  // if rootLimit itself is scrollable, return it
  if (rootLimit) {
    const styleRoot = window.getComputedStyle(rootLimit);
    const overflowYRoot = styleRoot.overflowY;
    if (
      (overflowYRoot === 'auto' || overflowYRoot === 'scroll') &&
      rootLimit.scrollHeight > rootLimit.clientHeight + 1
    )
      return rootLimit;
  }
  return null;
}

export const ScrollToRowWrapper = ({
  rowId,
  children,
  scrollContainerRef,
  className,
}: ScrollToRowWrapperProps) => {
  useEffect(() => {
    if (!rowId) return;
    const container = scrollContainerRef?.current;
    if (!container) return;

    // row element is somewhere inside container (or inside its subtree)
    const rowElement = container.querySelector(
      `[data-row="${rowId}"]`,
    ) as HTMLElement | null;
    if (!rowElement) return;

    // 1) 우선 찾은 컨테이너가 실제 스크롤 가능한지 체크하고, 아니라면 row의 가장 가까운 스크롤 가능한 조상 찾기
    let scroller: HTMLElement | null = null;

    const containerStyle = window.getComputedStyle(container);
    const containerIsScrollable =
      (containerStyle.overflowY === 'auto' ||
        containerStyle.overflowY === 'scroll') &&
      container.scrollHeight > container.clientHeight + 1;

    if (containerIsScrollable) {
      scroller = container;
    } else {
      scroller = findScrollableAncestor(rowElement, container);
    }

    // fallback: 문서 스크롤(안 쓰는게 좋음)
    if (!scroller) {
      scroller = document.scrollingElement as HTMLElement | null;
    }

    if (!scroller) return;

    // rowElement를 scroller 기준으로 중앙에 오도록 계산
    const scrollerRect = scroller.getBoundingClientRect();
    const rowRect = rowElement.getBoundingClientRect();

    // rowElement top relative to scroller's content (account for current scrollTop)
    const offsetTopRelative =
      rowRect.top - scrollerRect.top + (scroller.scrollTop ?? 0);

    const targetScrollTop = Math.max(
      0,
      Math.floor(offsetTopRelative - scroller.clientHeight / 2),
    );

    // 애니메이션으로 스크롤 (문제 발생 시 behavior: 'auto'로 바꿔 테스트)
    scroller.scrollTo({
      top: targetScrollTop,
      behavior: 'smooth',
    });
  }, [rowId, scrollContainerRef]);

  return <div className={className}>{children}</div>;
};
