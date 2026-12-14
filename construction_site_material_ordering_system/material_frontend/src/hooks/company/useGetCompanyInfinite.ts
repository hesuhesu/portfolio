import { useInfiniteQuery } from '@tanstack/react-query';
import { getAdmCompanyApi } from '../../api/adm';
import { GetAdmCompanyApiForm } from '../../interface/adm';

export const useGetAdmCompanyInfinite = (data: GetAdmCompanyApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getAdmCompany', data.gubun, data.keyword, data.limit],
    queryFn: ({ pageParam }) =>
      getAdmCompanyApi({ ...data, pageNo: pageParam }),

    initialPageParam: 1,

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
          i === self.findIndex((t) => t.companyId === item.companyId),
      );

      return {
        pages: data.pages,
        totalList: unique,
      };
    },
  });
};
