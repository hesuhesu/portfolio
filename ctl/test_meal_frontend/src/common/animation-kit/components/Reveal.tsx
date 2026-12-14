/**
 * @file 단일 블록 등장 래퍼
 * @description 카드·섹션 하나를 감싸 enter-only 애니메이션 적용
 */
import type { ReactNode } from 'react';
import { useRevealGate } from '../hooks/useRevealGate';
import '../styles/motion-kit.scss';

type RevealProps = {
  children: ReactNode;
  active?: boolean;
  lift?: boolean;
  className?: string;
  replayKey?: string | number;
};

/** 자식 1개 등장 — Stagger.Item 대신 단독 사용 */
const Reveal = ({
  children,
  active = true,
  lift = false,
  className = '',
  replayKey,
}: RevealProps) => {
  const revealed = useRevealGate(active, replayKey);

  const rootClass = [
    'motion-kit-reveal',
    revealed ? 'motion-kit-reveal--active' : '',
    lift ? 'motion-kit-reveal--lift' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={rootClass}>{children}</div>;
};

export default Reveal;
