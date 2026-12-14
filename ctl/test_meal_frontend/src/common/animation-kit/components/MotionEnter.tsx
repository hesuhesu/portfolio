/**
 * @file 구역 단위 enter 래퍼
 * @description CSS compositor 애니메이션 — framer-motion 대비 런타임·리렌더 부담 감소
 */
import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useMotionExcluded } from './MotionExclude';
import '../styles/motion-kit.scss';

type MotionEnterProps = {
  children: ReactNode;
  className?: string;
  /** 초 단위 지연 */
  delay?: number;
};

/** 페이지 일부만 enter 적용 (MotionExclude 와 조합) */
const MotionEnter = ({
  children,
  className = '',
  delay = 0,
}: MotionEnterProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const motionExcluded = useMotionExcluded();

  // setState 없이 class 부여 — 마운트당 리렌더 1회 절약
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || reduceMotion || motionExcluded) return;

    el.classList.add('motion-kit-enter--active');

    const onEnd = () => {
      el.style.willChange = 'auto';
    };
    el.addEventListener('animationend', onEnd, { once: true });

    return () => {
      el.classList.remove('motion-kit-enter--active');
      el.removeEventListener('animationend', onEnd);
    };
  }, [reduceMotion, motionExcluded]);

  const rootClass = ['motion-kit-enter', className].filter(Boolean).join(' ');

  const style =
    delay > 0
      ? ({ '--motion-enter-delay': `${delay}s` } as CSSProperties)
      : undefined;

  return (
    <div ref={rootRef} className={rootClass} style={style}>
      {children}
    </div>
  );
};

export default MotionEnter;
