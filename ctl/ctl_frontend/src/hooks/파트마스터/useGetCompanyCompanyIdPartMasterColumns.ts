import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdPartMasterColumnsApiForm } from '../../interfaces/파트마스터';
import { getCompanyCompanyIdPartMasterColumnsApi } from '../../apis/파트마스터';

/**
 * 파트마스터 컬럼 정의 목록 조회
 * GET /api/company/{companyId}/part-master/columns
 * Hook: useGetCompanyCompanyIdPartMasterColumns
 */
export const useGetCompanyCompanyIdPartMasterColumns = (
  data?: GetCompanyCompanyIdPartMasterColumnsApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdPartMasterColumns', data],
    queryFn: () => getCompanyCompanyIdPartMasterColumnsApi(data),
    enabled: !!data && !!data?.companyId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
