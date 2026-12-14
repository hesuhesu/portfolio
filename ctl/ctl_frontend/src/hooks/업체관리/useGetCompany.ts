import { useQuery } from '@tanstack/react-query';
import { GetCompanyApiForm } from '../../interfaces/업체관리';
import { getCompanyApi } from '../../apis/업체관리';

/**
 * 업체 목록 조회
 * GET /api/company
 * Hook: useGetCompany
 */
export const useGetCompany = (data?: GetCompanyApiForm) => {
  return useQuery({
    queryKey: ['getCompany', data],
    queryFn: () => getCompanyApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
