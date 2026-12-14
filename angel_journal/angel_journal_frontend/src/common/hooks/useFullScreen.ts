import { useCallback, useEffect, useState } from 'react';

// 사용법 예시:
// const ref = useRef<HTMLDivElement>(null);
// const { isFullscreen, enterFullscreen, exitFullscreen } = useFullscreen();

//  <button
//         onClick={() =>
//           isFullscreen
//             ? exitFullscreen()
//             : enterFullscreen(ref.current)
//         }
//       >
//         {isFullscreen ? '전체화면 종료' : '전체화면 보기'}
//       </button>

//       <div ref={ref} style={{ background: '#eee', height: 300 }}>
//         콘텐츠 영역
//       </div>

export const useFullscreen = <T extends HTMLElement>() => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        handleFullscreenChange,
      );
    };
  }, []);

  const enterFullscreen = useCallback((el: T | null) => {
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen();
      setIsFullscreen(true);
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  return { isFullscreen, enterFullscreen, exitFullscreen };
};
