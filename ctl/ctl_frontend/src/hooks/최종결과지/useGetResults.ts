import { useQuery } from '@tanstack/react-query';
import {
  GetResultsApiForm,
  GetResultsForm,
} from '../../interfaces/최종결과지';
import { getResultsApi } from '../../apis/최종결과지';

const emptyResultsList: GetResultsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

/**
 * 최종 결과지 목록 조회
 * GET /api/results
 * Hook: useGetResults
 */
// @preserve-start
export const useGetResults = (data?: GetResultsApiForm) => {
  return useQuery({
    queryKey: ['getResults', data],
    queryFn: () => getResultsApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyResultsList,
  });
};
// @preserve-end
