import { useQuery } from '@tanstack/react-query';
import {
  GetCriticalLogApiForm,
  GetCriticalLogForm,
} from '../../interfaces/요청로그관련';
import { getCriticalLogApi } from '../../apis/요청로그관련';

const emptyCriticalLogList: GetCriticalLogForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

/**
 * 팀장/본부장 결재자 승인 요청 로그 목록 조회
 * GET /api/critical/log
 * Hook: useGetCriticalLog
 */
// @preserve-start
export const useGetCriticalLog = (data?: GetCriticalLogApiForm) => {
  return useQuery({
    queryKey: ['getCriticalLog', data],
    queryFn: () => getCriticalLogApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyCriticalLogList,
  });
};
// @preserve-end
