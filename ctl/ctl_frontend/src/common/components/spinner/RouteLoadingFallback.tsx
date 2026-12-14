import { useEffect, useState } from 'react';
import Spinner from './Spinner';

const RouteLoadingFallback = () => {
  // 아주 짧게 끝나는 로딩에서는 fallback이 “깜빡” 보이는 게 더 거슬릴 수 있어
  // 살짝 딜레이 후에만 부드럽게 나타나도록 처리
  const [mounted, setMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setMounted(true);
      // DOM을 먼저 렌더한 뒤 다음 프레임에 transition을 걸어 “툭” 뜨는 느낌 제거
      window.requestAnimationFrame(() => setAnimateIn(true));
    }, 120);
    return () => window.clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <div className={`route-loading-fallback ${animateIn ? 'is-visible' : ''}`}>
      <Spinner fullscreen={false} showMessage={false} />
    </div>
  );
};

export default RouteLoadingFallback;
