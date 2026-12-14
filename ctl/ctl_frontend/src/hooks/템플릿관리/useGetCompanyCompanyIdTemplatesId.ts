import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdTemplatesIdApiForm } from '../../interfaces/템플릿관리';
import { getCompanyCompanyIdTemplatesIdApi } from '../../apis/템플릿관리';

/**
 * 템플릿 상세 조회
 * GET /api/company/{companyId}/templates/{id}
 * Hook: useGetCompanyCompanyIdTemplatesId
 */
// @preserve-start
export const useGetCompanyCompanyIdTemplatesId = (
  data?: GetCompanyCompanyIdTemplatesIdApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdTemplatesId', data],
    queryFn: () => getCompanyCompanyIdTemplatesIdApi(data),
    enabled: !!data && !!data?.companyId && !!data?.id,
    select: (res) => res?.data?.result ?? null,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
