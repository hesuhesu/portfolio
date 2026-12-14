// 뷰포트 기준 maxHeight 높이 계산
import { useEffect, useRef, useState } from 'react';

// 사용할 컴포넌트에서
// const { ref: orgListRef, maxHeight } = useRemainingHeight();
// maxHeight 제한할 요소에 ref={orgListRef} style={{ maxHeight }}

export const useRemainingHeight = (offset: number = 0) => {
  const ref = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>('100vh');

  useEffect(() => {
    const updateHeight = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top;
      setMaxHeight(`calc(100vh - ${top}px - ${offset}px)`);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(document.body);
    window.addEventListener('resize', updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, [offset]);

  return { ref, maxHeight };
};
