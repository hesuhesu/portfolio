import { useQuery } from '@tanstack/react-query';
import { getStudentApi } from '../../api/student';
import { GetStudentApiForm } from '../../interface/student';

/**
 * 전체 학생 데이터를 한 번에 조회하는 훅
 * 대용량 데이터(3000명+)를 위한 최적화된 버전
 */
export const useGetStudentAll = (params: GetStudentApiForm) => {
  return useQuery({
    queryKey: ['getStudentAll', params],
    enabled: !!params?.schoolOid && !!params?.schoolSub,

    queryFn: async () => {
      // console.log('🔥 API CALL - 전체 학생 데이터 조회');

      // 첫 번째 요청으로 전체 개수 확인
      const firstRes = await getStudentApi({
        ...params,
        pageNo: 1,
        limit: 1, // 개수 확인용
      });

      const totalCount = firstRes?.data?.totalCount || 0;
      // console.log('📊 전체 학생 수:', totalCount);

      if (totalCount === 0) {
        return [];
      }

      // 전체 데이터 조회 (충분히 큰 limit 사용)
      const allRes = await getStudentApi({
        ...params,
        pageNo: 1,
        limit: Math.max(totalCount, 10000), // 최대 10000명까지 대응
      });

      const result = allRes?.data?.result ?? [];
      // console.log('✅ 전체 학생 데이터 로드 완료:', result.length, '명');

      return result;
    },

    // 🚀 대용량 데이터 최적화 설정
    staleTime: 5 * 60 * 1000, // 5분 동안 캐시 유지 (더 길게)
    gcTime: 10 * 60 * 1000, // 10분 동안 메모리 유지
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 2, // 대용량이므로 재시도 횟수 증가
    retryDelay: 2000,
  });
};
