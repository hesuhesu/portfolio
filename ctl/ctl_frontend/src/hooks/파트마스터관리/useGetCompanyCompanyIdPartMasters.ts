import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdPartMastersApiForm } from '../../interfaces/파트마스터관리';
import { getCompanyCompanyIdPartMastersApi } from '../../apis/파트마스터관리';

/**
 * 파트마스터 목록 조회
 * GET /api/company/{companyId}/part-masters
 * Hook: useGetCompanyCompanyIdPartMasters
 */
export const useGetCompanyCompanyIdPartMasters = (
  data?: GetCompanyCompanyIdPartMastersApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdPartMasters', data],
    queryFn: () => getCompanyCompanyIdPartMastersApi(data),
    enabled: !!data && !!data?.companyId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
