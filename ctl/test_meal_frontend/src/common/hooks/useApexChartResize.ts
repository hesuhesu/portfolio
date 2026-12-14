import { useEffect } from 'react';

/** 아코디언·가로 스크롤 등 레이아웃 변경 후 ApexCharts가 다시 그리도록 트리거 */
export const useApexChartResize = (...deps: unknown[]) => {
  useEffect(() => {
    const fire = () => window.dispatchEvent(new Event('resize'));
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const frameId = requestAnimationFrame(() => {
      fire();
      timeoutId = setTimeout(fire, 120);
    });
    return () => {
      cancelAnimationFrame(frameId);
      if (timeoutId) clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
