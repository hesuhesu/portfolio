import { useEffect, useRef, useState } from 'react';

export const useFadeInOutObserver = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 요소가 100% 화면 안에 들어왔을 때만 켬
        if (entry.intersectionRatio === 1) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      {
        threshold: [0, 1], // 0(나감), 1(완전 들어옴)
      },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};
