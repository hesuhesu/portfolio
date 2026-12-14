import { useQuery } from '@tanstack/react-query';
import { getStudentApi } from '../../api/student';
import { GetStudentApiForm } from '../../interface/student';

/**
 * 페이지네이션 기반 학생 조회 훅
 * 대용량 데이터를 위한 전통적이지만 안정적인 방법
 */
export const useGetStudentPaginated = (params: GetStudentApiForm) => {
  return useQuery({
    queryKey: ['getStudentPaginated', params],
    enabled: !!params?.schoolOid && !!params?.schoolSub,

    queryFn: async () => {
      // console.log('🔥 API CALL - 페이지네이션 조회, pageNo:', params.pageNo);

      const res = await getStudentApi({
        ...params,
        limit: 100, // 페이지당 100개씩
      });

      const result = res?.data?.result ?? [];
      const totalCount = res?.data?.totalCount || 0;

      console.log(
        '✅ 페이지 데이터 로드:',
        result.length,
        '개 (전체:',
        totalCount,
        '개)',
      );

      return {
        data: result,
        totalCount,
        currentPage: params.pageNo,
        totalPages: Math.ceil(totalCount / 100),
        hasNextPage: params.pageNo < Math.ceil(totalCount / 100),
        hasPrevPage: params.pageNo > 1,
      };
    },

    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
