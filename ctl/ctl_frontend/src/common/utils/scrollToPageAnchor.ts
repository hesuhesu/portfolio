/**
 * @file 페이지 앵커 스크롤
 * @description PrivateLayout의 main(overflow-y: auto) 기준 앵커 이동
 * @see ScrollToTopButton.tsx — 동일 스크롤 컨테이너
 */

const SCROLL_CONTAINER_SELECTOR = '.private_wrap main';
const ANCHOR_SCROLL_OFFSET_PX = 20;

/** 바로가기 버튼 — id 앵커로 부드럽게 스크롤 */
export const scrollToPageAnchor = (anchorId: string) => {
  const target = window.document.getElementById(anchorId);
  if (!target) return;

  const container = window.document.querySelector<HTMLElement>(
    SCROLL_CONTAINER_SELECTOR,
  );

  if (container) {
    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const nextTop =
      container.scrollTop +
      (targetTop - containerTop) -
      ANCHOR_SCROLL_OFFSET_PX;

    container.scrollTo({
      top: Math.max(0, nextTop),
      behavior: 'smooth',
    });
    return;
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
