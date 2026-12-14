/**
 * @file 정적 콘텐츠 등장 래퍼
 * @description MotionEnter 와 동일 CSS enter — delay 지원
 */
import type { ReactNode } from 'react';
import MotionEnter from './MotionEnter';

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** 초 단위 지연 — 순차 등장용 */
  delay?: number;
};

const FadeIn = ({ children, className = '', delay = 0 }: FadeInProps) => (
  <MotionEnter className={className} delay={delay}>
    {children}
  </MotionEnter>
);

export default FadeIn;
