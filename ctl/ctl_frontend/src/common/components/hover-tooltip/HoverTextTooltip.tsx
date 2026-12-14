import { type ReactNode, useCallback, useRef } from 'react';
import {
  hideFloatingHoverTooltip,
  showFloatingHoverTooltip,
} from './floatingHoverTooltip';

export type HoverTextTooltipProps = {
  /** hover 시 표시할 전체 문구 */
  text: string;
  children: ReactNode;
  /** 비활성화 시 children만 렌더 */
  disabled?: boolean;
  className?: string;
};

/**
 * React 자식 요소 hover 시 공통 플로팅 툴팁 표시
 */
const HoverTextTooltip = ({
  text,
  children,
  disabled = false,
  className,
}: HoverTextTooltipProps) => {
  const anchorRef = useRef<HTMLSpanElement>(null);

  const show = useCallback(() => {
    if (disabled || !anchorRef.current || !text.trim()) return;
    showFloatingHoverTooltip(anchorRef.current, text);
  }, [disabled, text]);

  const hide = useCallback(() => {
    hideFloatingHoverTooltip(80);
  }, []);

  if (disabled || !text.trim()) {
    return <>{children}</>;
  }

  return (
    <span
      ref={anchorRef}
      className={['ctl-hover-tooltip-trigger', className]
        .filter(Boolean)
        .join(' ')}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
    </span>
  );
};

export default HoverTextTooltip;
