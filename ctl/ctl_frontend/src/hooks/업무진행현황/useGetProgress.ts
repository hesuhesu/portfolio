import { useQuery } from '@tanstack/react-query';
import { GetProgressApiForm } from '../../interfaces/업무진행현황';
import { getProgressApi } from '../../apis/업무진행현황';

/**
 * 업무 진행 현황 목록 조회
 * GET /api/progress
 * Hook: useGetProgress
 */
// @preserve-start
export const useGetProgress = (data?: GetProgressApiForm) => {
  return useQuery({
    queryKey: ['getProgress', data],
    queryFn: () => getProgressApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyProgressList,
  });
};
// @preserve-end;;
