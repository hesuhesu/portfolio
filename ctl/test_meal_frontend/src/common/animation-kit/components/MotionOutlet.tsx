/**
 * @file 라우트 Outlet 등장 래퍼
 * @description CSS enter — MotionPage 등록은 layout effect 에서 동기 조회(구독 없음)
 */
import { useLayoutEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { isMotionExcludedOutlet } from '../motionExcludeUtils';
import { motionPageExcludeStore } from '../motionPageExcludeStore';
import '../styles/motion-kit.scss';

export interface MotionOutletProps {
  /** @deprecated MotionPage / MotionExclude.page 사용 */
  excludePaths?: string[];
  /** @deprecated MotionPage / MotionExclude.page 사용 */
  shouldAnimate?: (pathname: string) => boolean;
}

const MotionOutlet = (_props: MotionOutletProps) => {
  const location = useLocation();
  const outlet = useOutlet();
  const reduceMotion = usePrefersReducedMotion();
  const outletExcluded = isMotionExcludedOutlet(outlet);
  const rootRef = useRef<HTMLDivElement>(null);

  // 자식 MotionPage layout effect(등록) 이후 판별 — store 구독·setState 없음
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const nestedExcluded = motionPageExcludeStore.getSnapshot();
    const shouldEnter = !reduceMotion && !outletExcluded && !nestedExcluded;

    if (!shouldEnter) {
      el.classList.remove('motion-kit-enter--active');
      return;
    }

    el.classList.add('motion-kit-enter--active');

    const onEnd = () => {
      el.style.willChange = 'auto';
    };
    el.addEventListener('animationend', onEnd, { once: true });

    return () => {
      el.classList.remove('motion-kit-enter--active');
      el.removeEventListener('animationend', onEnd);
    };
  }, [location.pathname, outletExcluded, reduceMotion]);

  return (
    <div
      key={location.pathname}
      ref={rootRef}
      className='motion-kit-outlet motion-kit-enter'
    >
      {outlet}
    </div>
  );
};

export default MotionOutlet;
