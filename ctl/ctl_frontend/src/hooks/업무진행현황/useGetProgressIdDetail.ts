import { useQuery } from '@tanstack/react-query';
import { GetProgressIdDetailApiForm } from '../../interfaces/업무진행현황';
import { getProgressIdDetailApi } from '../../apis/업무진행현황';

/**
 * 업무 진행 현황 상세 조회
 * GET /api/progress/{id}/detail
 * Hook: useGetProgressIdDetail
 */
export const useGetProgressIdDetail = (data?: GetProgressIdDetailApiForm) => {
  return useQuery({
    queryKey: ['getProgressIdDetail', data],
    queryFn: () => getProgressIdDetailApi(data),
    enabled: !!data && !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
