import { useQuery } from '@tanstack/react-query';
import { GetDailyApiForm, GetDailyForm } from '../../interfaces/데일리리포트';
import { getDailyApi } from '../../apis/데일리리포트';

const emptyDailyList: GetDailyForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

/**
 * 데일리 리포트 목록 조회
 * GET /api/daily
 * Hook: useGetDaily
 */
// @preserve-start
export const useGetDaily = (data?: GetDailyApiForm) => {
  return useQuery({
    queryKey: ['getDaily', data],
    queryFn: () => getDailyApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyDailyList,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
