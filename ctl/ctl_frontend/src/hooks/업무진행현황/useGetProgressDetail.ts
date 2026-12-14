import { useQuery } from '@tanstack/react-query';
import { getProgressIdDetailApi } from '../../apis/업무진행현황';
import { GetProgressIdDetailForm } from '../../interfaces/업무진행현황';

const emptyProgressDetail: GetProgressIdDetailForm = {
  info: {},
  ruleDecisions: {
    items: [],
  },
  originDataComparisons: {
    invDr: { headerItems: [], materialLines: [] },
    blPlItems: [],
    invInternalSummary: null,
    partItems: [],
  },
  recentDeclarationMatches: {
    items: [],
    invoiceMaterialCount: 0,
    matchedCount: 0,
  },
  declarationPrevalidation: null,
};

/**
 * 업무 진행 현황 상세 조회
 * GET /api/progress/{id}/detail
 */
// @preserve-start
export const useGetProgressDetail = (progressStatusId?: string) => {
  return useQuery({
    queryKey: ['getProgressDetail', progressStatusId],
    queryFn: () => getProgressIdDetailApi({ id: progressStatusId! }),
    enabled: !!progressStatusId,
    select: (res) => res?.data?.result ?? emptyProgressDetail,
  });
};
// @preserve-end
