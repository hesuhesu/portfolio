// hooks/site/useGetSiteInfinite.ts
import { useInfiniteQuery } from '@tanstack/react-query';
import { getSiteCompanyApi } from '../../api/site';
import { GetSiteCompanyApiForm } from '../../interface/site';

export const useGetSiteCompanyInfinite = (data: GetSiteCompanyApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getSiteCompany', data.gubun, data.keyword, data.limit],
    queryFn: ({ pageParam }) =>
      getSiteCompanyApi({ ...data, pageNo: pageParam }),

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
