import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdPartMastersIdApiForm } from '../../interfaces/파트마스터관리';
import { getCompanyCompanyIdPartMastersIdApi } from '../../apis/파트마스터관리';

/**
 * 파트마스터 상세 조회
 * GET /api/company/{companyId}/part-masters/{id}
 * Hook: useGetCompanyCompanyIdPartMastersId
 */
export const useGetCompanyCompanyIdPartMastersId = (
  data?: GetCompanyCompanyIdPartMastersIdApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdPartMastersId', data],
    queryFn: () => getCompanyCompanyIdPartMastersIdApi(data),
    enabled: !!data && !!data?.companyId && !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
