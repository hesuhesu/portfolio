import { RefObject, useEffect } from 'react';
import {
  bindResponserBarXAxisLabelHover,
  enhanceResponserBarXAxisLabels,
  teardownResponserBarXAxisLabelHover,
} from './chartAxisLabelUtils';

const findResponserBarChartRoot = (wrap: HTMLElement): Element | null => {
  if (wrap.querySelector('.apexcharts-xaxis-texts-g')) return wrap;
  const apexRoot =
    wrap.querySelector('.apexcharts-canvas')?.parentElement ??
    wrap.querySelector('.apexcharts-inner')?.parentElement;
  if (apexRoot?.querySelector('.apexcharts-xaxis-texts-g')) return apexRoot;
  return null;
};

/** BarChart7/8 — x축 tspan dy + hover 원문 (Apex 렌더는 건드리지 않음) */
export const useResponserBarChartXAxis = (
  wrapRef: RefObject<HTMLElement | null>,
  categories: string[],
): void => {
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || categories.length === 0) return;

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const extraTimers: ReturnType<typeof setTimeout>[] = [];

    const run = () => {
      const root = findResponserBarChartRoot(wrap);
      if (!root) return;
      enhanceResponserBarXAxisLabels(root, categories);
      bindResponserBarXAxisLabelHover(root, categories);
    };

    const rafId = requestAnimationFrame(run);
    extraTimers.push(setTimeout(run, 100));
    extraTimers.push(setTimeout(run, 300));

    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(run, 120);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      extraTimers.forEach((timer) => clearTimeout(timer));
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      const root = findResponserBarChartRoot(wrap);
      if (root) teardownResponserBarXAxisLabelHover(root);
    };
  }, [wrapRef, categories]);
};
