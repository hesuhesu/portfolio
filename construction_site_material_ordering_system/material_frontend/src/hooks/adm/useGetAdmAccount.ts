import { useInfiniteQuery } from '@tanstack/react-query';
import { getAdmAccountApi } from '../../api/adm';
import { GetAdmAccountApiForm } from '../../interface/adm';

export const useGetAdmAccount = (data: GetAdmAccountApiForm) => {
  return useInfiniteQuery({
    queryKey: ['getAdmAccount', data],

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getAdmAccountApi({ ...data, pageNo: pageParam }),

    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result?.list ?? [];

      // 🔥 핵심
      if (result.length < data?.limit) return undefined;

      return allPages.length + 1;
    },
  });
};
