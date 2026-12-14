import { useQuery } from '@tanstack/react-query';
import { GetCompanyIdApiForm } from '../../interfaces/업체관리';
import { getCompanyIdApi } from '../../apis/업체관리';

/**
 * 업체 상세 조회
 * GET /api/company/{id}
 * Hook: useGetCompanyId
 */
export const useGetCompanyId = (data?: GetCompanyIdApiForm) => {
  return useQuery({
    queryKey: ['getCompanyId', data],
    queryFn: () => getCompanyIdApi(data),
    enabled: !!data && !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
