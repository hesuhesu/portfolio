import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdPartMasterRowsApiForm } from '../../interfaces/파트마스터';
import { getCompanyCompanyIdPartMasterRowsApi } from '../../apis/파트마스터';

/**
 * 파트마스터 데이터 목록 조회
 * GET /api/company/{companyId}/part-master/rows
 * Hook: useGetCompanyCompanyIdPartMasterRows
 */
export const useGetCompanyCompanyIdPartMasterRows = (
  data?: GetCompanyCompanyIdPartMasterRowsApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdPartMasterRows', data],
    queryFn: () => getCompanyCompanyIdPartMasterRowsApi(data),
    enabled: !!data && !!data?.companyId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
