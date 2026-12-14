import { useQuery } from '@tanstack/react-query';
import { GetTemplatesTypeCountsApiForm } from '../../interfaces/템플릿관리';
import { getTemplatesTypeCountsApi } from '../../apis/템플릿관리';

/**
 * 문서유형별 템플릿 총 개수 조회
 * GET /api/templates/type-counts
 * Hook: useGetTemplatesTypeCounts
 */
export const useGetTemplatesTypeCounts = (
  data?: GetTemplatesTypeCountsApiForm,
) => {
  return useQuery({
    queryKey: ['getTemplatesTypeCounts', data],
    queryFn: () => getTemplatesTypeCountsApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
