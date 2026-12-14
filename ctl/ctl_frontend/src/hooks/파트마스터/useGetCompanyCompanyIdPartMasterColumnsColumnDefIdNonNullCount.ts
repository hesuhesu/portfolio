import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm } from '../../interfaces/파트마스터';
import { getCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApi } from '../../apis/파트마스터';

/**
 * 파트마스터 컬럼 non-null 값 개수 조회
 * GET /api/company/{companyId}/part-master/columns/{columnDefId}/non-null-count
 * Hook: useGetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCount
 */
export const useGetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCount = (
  data?: GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm,
) => {
  return useQuery({
    queryKey: [
      'getCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCount',
      data,
    ],
    queryFn: () =>
      getCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApi(data),
    enabled: !!data && !!data?.companyId && !!data?.columnDefId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
