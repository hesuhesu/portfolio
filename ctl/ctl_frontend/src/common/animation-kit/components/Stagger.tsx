/**
 * @file 순차 등장 래퍼
 * @description 자식 블록을 index 순으로 짧게 딜레이하며 등장 — 로딩 후 active=true
 */
import type { ReactNode } from 'react';
import { useRevealGate } from '../hooks/useRevealGate';
import '../styles/motion-kit.scss';

type StaggerProps = {
  children: ReactNode;
  active?: boolean;
  lift?: boolean;
  className?: string;
  /** 월·필터 변경 시 등장 애니메이션 재생 */
  replayKey?: string | number;
};

type StaggerItemProps = {
  index?: number;
  children: ReactNode;
  className?: string;
};

const StaggerRoot = ({
  children,
  active = true,
  lift = false,
  className = '',
  replayKey,
}: StaggerProps) => {
  const revealed = useRevealGate(active, replayKey);

  const rootClass = [
    'motion-kit-stagger',
    revealed ? 'motion-kit-stagger--active' : '',
    lift ? 'motion-kit-stagger--lift' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={rootClass}>{children}</div>;
};

/** Stagger 내부 아이템 — index로 stagger delay */
const StaggerItem = ({
  index = 0,
  children,
  className = '',
}: StaggerItemProps) => (
  <div
    className={[
      'motion-kit-stagger__item',
      `motion-kit-stagger__item--${index}`,
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {children}
  </div>
);

/** compound: <Stagger><Stagger.Item index={0}>...</Stagger.Item></Stagger> */
const Stagger = Object.assign(StaggerRoot, { Item: StaggerItem });

export default Stagger;
