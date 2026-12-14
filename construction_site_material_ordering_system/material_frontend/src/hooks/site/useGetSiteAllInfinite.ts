// hooks/site/useGetSiteInfinite.ts
import { useInfiniteQuery } from '@tanstack/react-query';
import { getSiteAllApi } from '../../api/site';
import { GetSiteAllApiForm } from '../../interface/site';

export const useGetSiteAllInfinite = (data: GetSiteAllApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getSiteAll', data.gubun, data.keyword, data.limit],
    queryFn: ({ pageParam }) => getSiteAllApi({ ...data, pageNo: pageParam }),
    initialPageParam: 1,
    meta: {
      showSpinner: false,
    },
    getNextPageParam: (lastPage, allPages) => {
      const items = lastPage?.data?.result?.list ?? [];

      // 데이터가 비어있으면 다음 페이지 없음
      if (!items || items.length === 0) return undefined;

      // 다음 페이지 번호 반환
      return allPages.length + 1;
    },

    select: (data) => {
      // pages = [{ data: {...}}, { data: {...}} ... ]
      const flat = data.pages.flatMap((page) => page?.data?.result?.list ?? []);

      // siteId 기준 중복 제거
      const unique = flat.filter(
        (item, i, self) =>
          i === self.findIndex((t) => t.siteId === item.siteId),
      );

      return {
        pages: data.pages,
        totalList: unique,
      };
    },
  });
};
