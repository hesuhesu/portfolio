import { useInfiniteQuery } from '@tanstack/react-query';
import { getAdmCompanyApi } from '../../api/adm';
import { GetAdmCompanyApiForm } from '../../interface/adm';

export const useGetAdmCompany = (data: GetAdmCompanyApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getAdmCompany', data],
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getAdmCompanyApi({
        ...data,
        pageNo: pageParam,
      }),
    enabled: !!data.limit && !!data.pageNo,

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result?.list ?? [];

      // 🔥 핵심
      if (result.length < data.limit) return undefined;

      return allPages.length + 1;
    },
  });
};
