import { useInfiniteQuery } from '@tanstack/react-query';
import { getMedicineListApi } from '../../api/medicine';
import { GetMedicineListApiForm } from '../../interface/medicine';

export const useGetMedicineList = (
  params: Omit<GetMedicineListApiForm, 'pageNo'>,
) => {
  return useInfiniteQuery({
    queryKey: ['getMedicineList', params],
    queryFn: ({ pageParam = 1 }) =>
      getMedicineListApi({
        ...params,
        pageNo: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result ?? [];
      // limit만큼 왔으면 다음 페이지 존재
      if (result.length === params.limit) {
        return allPages.length + 1;
      }
      return undefined;
    },
    select: (data) => {
      // pages 배열을 평탄화
      return data.pages.flatMap((page) => page?.data?.result ?? []);
    },
  });
};
