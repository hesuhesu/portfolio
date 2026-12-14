/**
 * @file 고객 상세 중간 카드 앵커 스크롤
 * @description SMS「이동」등 ?rs/?c/?s/?rp/?ep 로 진입 시 .content_wrapper 기준 해당 카드로 스크롤
 */

const ANCHOR_QUERY_KEYS = ['rs', 'c', 's', 'rp', 'ep'] as const;

export type MiddleCardAnchorKey = (typeof ANCHOR_QUERY_KEYS)[number];

/** URL searchParams 에서 카드 앵커 키·타깃 id 추출 */
export function resolveMiddleCardAnchor(
  searchParams: URLSearchParams,
): { key: MiddleCardAnchorKey; elementId: string } | null {
  for (const key of ANCHOR_QUERY_KEYS) {
    const value = searchParams.get(key);
    if (value) {
      return { key, elementId: `${key}${value}` };
    }
  }
  return null;
}

/**
 * 본문 스크롤 컨테이너(.content_wrapper) 안에서 요소를 가운데로 이동.
 * 카드 마운트 전에 getElementById 가 실패하면 짧게 재시도한다.
 */
export function scrollMiddleCardIntoView(
  elementId: string,
  options?: { maxAttempts?: number; onScrolled?: () => void },
): () => void {
  const maxAttempts = options?.maxAttempts ?? 30;
  let attempts = 0;
  let cancelled = false;
  let rafId = 0;
  let layoutTimeoutId = 0;
  let scrolledTimeoutId = 0;

  const clearHighlight = (el: HTMLElement) => {
    el.classList.remove('middle-card-scroll-target');
  };

  const scrollOnce = (el: HTMLElement) => {
    const container =
      document.querySelector<HTMLElement>('.content_wrapper') ??
      document.documentElement;

    if (
      container &&
      container !== document.documentElement &&
      container.contains(el)
    ) {
      const elRect = el.getBoundingClientRect();
      const cRect = container.getBoundingClientRect();
      const nextTop =
        container.scrollTop +
        (elRect.top - cRect.top) -
        cRect.height / 2 +
        elRect.height / 2;
      container.scrollTo({ top: Math.max(0, nextTop), behavior: 'smooth' });
    } else {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    }

    el.classList.add('middle-card-scroll-target');
    window.setTimeout(() => clearHighlight(el), 2200);
    // URL 정리(네비게이션)는 스크롤 시작 직후 하면 레이아웃이 깨질 수 있어 약간 지연
    scrolledTimeoutId = window.setTimeout(() => {
      if (!cancelled) options?.onScrolled?.();
    }, 450);
  };

  const tryScroll = () => {
    if (cancelled) return;
    const el = document.getElementById(elementId);
    if (el) {
      // 레이아웃 안정화 후 스크롤 (여정 패널 등 비동기 마운트 대비)
      layoutTimeoutId = window.setTimeout(() => {
        if (!cancelled) scrollOnce(el);
      }, 50);
      return;
    }
    if (attempts++ < maxAttempts) {
      rafId = requestAnimationFrame(tryScroll);
    }
  };

  rafId = requestAnimationFrame(tryScroll);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
    window.clearTimeout(layoutTimeoutId);
    window.clearTimeout(scrolledTimeoutId);
  };
}
