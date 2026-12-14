import { useEffect, useRef, useState } from 'react';

interface UseInfiniteScrollOptions<T> {
  fetcher: (page: number) => Promise<T[]>;
  limit?: number;
  resetDeps?: any[];
}

export function useInfiniteScroll<T>({
  fetcher,
  limit = 40,
  resetDeps = [],
}: UseInfiniteScrollOptions<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const pageRef = useRef(1);
  const isFetchingRef = useRef(false);
  const hasMoreRef = useRef(true);

  const observerDisabledRef = useRef(false);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const loadPage = async (pageNum: number) => {
    if (isFetchingRef.current || !hasMoreRef.current) return;

    isFetchingRef.current = true;
    setLoading(true);

    const res = await fetcher(pageNum);

    setData((prev) => (pageNum === 1 ? res : [...prev, ...res]));
    setHasMore(res.length >= limit);

    setLoading(false);
    isFetchingRef.current = false;
    pageRef.current = pageNum; // ✅ 호출 후 현재 페이지 동기화
  };

  // resetDeps 변경 시 초기화 + 1페이지 호출
  useEffect(() => {
    setData([]);
    setHasMore(true);
    isFetchingRef.current = false;
    pageRef.current = 1;

    observerDisabledRef.current = true; // observer 일시 중지
    loadPage(1).finally(() => {
      observerDisabledRef.current = false; // 완료 후 재활성화
    });
  }, resetDeps);

  useEffect(() => {
    if (!bottomRef.current) return;

    const observer = new IntersectionObserver(
      () => {
        if (
          !isFetchingRef.current &&
          hasMoreRef.current &&
          !observerDisabledRef.current
        ) {
          loadPage(pageRef.current + 1);
        }
      },
      { threshold: 1 },
    );

    observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, []);

  return { data, setData, bottomRef, loading, hasMore };
}
