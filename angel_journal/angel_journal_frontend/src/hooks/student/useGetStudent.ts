import { useQuery } from '@tanstack/react-query';
import { getStudentApi } from '../../api/student';
import { GetStudentApiForm } from '../../interface/student';

export const useGetStudent = (params: GetStudentApiForm) => {
  return useQuery({
    queryKey: ['getStudent', params],
    enabled: !!params?.schoolOid && !!params?.schoolSub,

    queryFn: async () => {
      // console.log('🔥 API CALL - 한번에 모든 데이터 조회 (limit: 2000)');
      const res = await getStudentApi({
        ...params,
        pageNo: 1, // 첫 페이지만 조회 (limit 2000으로 모든 데이터)
      });

      const result = res?.data?.result ?? [];
      // console.log('✅ API CALL SUCCESS - results:', result.length);

      return result; // 바로 배열 반환
    },

    // 🚀 성능 최적화 설정
    staleTime: 30 * 1000, // 30초 동안 데이터를 신선하다고 간주
    gcTime: 5 * 60 * 1000, // 5분 동안 캐시 유지
    refetchOnWindowFocus: false, // 창 포커스 시 재조회 방지
    refetchOnReconnect: false, // 재연결 시 재조회 방지
    retry: 1, // 실패 시 1번만 재시도
    retryDelay: 1000, // 1초 후 재시도
  });
};
