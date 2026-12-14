import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';

// 타임라인 .main_step 클래스 변화에 맞춰 상단 진행 바 폭 계산(DOM 기반)
export function useJourneyProgressBar(
  stepsRef: RefObject<HTMLDivElement | null>,
  journeyServiceJourneyId: number | undefined,
  currentStepNo: number,
  isLoading: boolean,
  journeyComplete: boolean,
) {
  const [progressWidth, setProgressWidth] = useState(0);
  const [hasProgressStep, setHasProgressStep] = useState(false);
  const rafRef = useRef<number | null>(null);

  const recalcProgressBarNow = useCallback(() => {
    if (!stepsRef.current) {
      return;
    }
    const nodes = stepsRef.current.querySelectorAll('.main_step');
    let progressIndex = -1;
    let hasProgress = false;
    nodes.forEach((step, index) => {
      if (step.classList.contains('step-progress')) {
        progressIndex = index;
        hasProgress = true;
      }
    });
    // 진행 스텝이 없으면(전부 완료 등) 마지막 완료 스텝까지를 진행률 끝으로 본다
    if (progressIndex === -1) {
      nodes.forEach((step, index) => {
        if (step.classList.contains('step-done')) {
          progressIndex = index;
        }
      });
    }
    setHasProgressStep(hasProgress);
    const widthPercent =
      nodes.length > 0 ? ((progressIndex + 1) / nodes.length) * 100 : 0;
    setProgressWidth(widthPercent);
  }, [stepsRef]);

  const recalcProgressBar = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      recalcProgressBarNow();
      rafRef.current = null;
    });
  }, [recalcProgressBarNow]);

  useLayoutEffect(() => {
    recalcProgressBar();
    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [
    journeyServiceJourneyId,
    currentStepNo,
    isLoading,
    journeyComplete,
    recalcProgressBar,
  ]);

  useEffect(() => {
    const root = stepsRef.current;
    if (!root) {
      return;
    }
    const observer = new MutationObserver(recalcProgressBar);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['class'],
      subtree: true,
      childList: true,
    });
    window.addEventListener('resize', recalcProgressBar);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recalcProgressBar);
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [journeyServiceJourneyId, recalcProgressBar, stepsRef]);

  return { progressWidth, hasProgressStep };
}
