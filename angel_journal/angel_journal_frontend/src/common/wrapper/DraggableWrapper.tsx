import { useRef, useEffect } from 'react';

interface DraggableWrapperProps {
  position: { x: number; y: number };
  onPositionChange?: (pos: { x: number; y: number }) => void;
  children:
    | React.ReactNode
    | ((
        handleMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void,
      ) => React.ReactNode);
  style?: React.CSSProperties;
  className?: string;
  cancel?: string; // ✅ 기존 CSS selector
  cancelClassName?: string; // ✅ 추가: className 기반 취소
}

const DraggableWrapper = ({
  position,
  onPositionChange,
  children,
  style,
  cancel,
  cancelClassName,
  className,
}: DraggableWrapperProps) => {
  const draggingRef = useRef<{ offsetX: number; offsetY: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const currentPos = useRef(position);

  useEffect(() => {
    currentPos.current = position;
  }, [position]);

  const handleMouseMove = (e: MouseEvent) => {
    if (!draggingRef.current) return;
    e.preventDefault();
    const { offsetX, offsetY } = draggingRef.current;

    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      const newPos = { x: e.clientX - offsetX, y: e.clientY - offsetY };
      currentPos.current = newPos;
      onPositionChange?.(newPos);
      rafRef.current = null;
    });
  };

  const handleMouseUp = () => {
    draggingRef.current = null;
    window.getSelection()?.removeAllRanges();
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    // ✅ cancel selector 체크
    if (cancel && target.closest(cancel)) return;

    // ✅ cancelClassName 체크
    if (cancelClassName && target.classList.contains(cancelClassName)) return;

    draggingRef.current = {
      offsetX: e.clientX - currentPos.current.x,
      offsetY: e.clientY - currentPos.current.y,
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    e.preventDefault();
  };

  return (
    <div
      style={{
        userSelect: 'none',
        position: 'fixed',
        left: position.x,
        top: position.y,
        zIndex: 900,
      }}
      onMouseDown={handleMouseDown}
      className={className}
    >
      {/* ✅ children의 스타일(position, right, top 등)은 내부 요소에 그대로 적용되도록 */}
      <div style={style}>
        {typeof children === 'function' ? children(handleMouseDown) : children}
      </div>
    </div>
  );
};

export default DraggableWrapper;
