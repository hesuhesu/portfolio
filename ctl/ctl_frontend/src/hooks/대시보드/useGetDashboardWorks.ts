import { useQuery } from '@tanstack/react-query';
import {
  GetDashboardWorksApiForm,
  GetDashboardWorksForm,
} from '../../interfaces/대시보드';
import { getDashboardWorksApi } from '../../apis/대시보드';

const emptyDashboardWorksList: GetDashboardWorksForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 5,
  totalPage: 0,
  last: true,
};

/**
 * 진행중인 업무 목록 조회
 * GET /api/dashboard/works
 * Hook: useGetDashboardWorks
 */
// @preserve-start
export const useGetDashboardWorks = (data?: GetDashboardWorksApiForm) => {
  return useQuery({
    queryKey: ['getDashboardWorks', data],
    queryFn: () => getDashboardWorksApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyDashboardWorksList,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
