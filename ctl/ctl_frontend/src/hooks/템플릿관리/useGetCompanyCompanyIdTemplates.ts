import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdTemplatesApiForm } from '../../interfaces/템플릿관리';
import { getCompanyCompanyIdTemplatesApi } from '../../apis/템플릿관리';

/**
 * 템플릿 목록 조회
 * GET /api/company/{companyId}/templates
 * Hook: useGetCompanyCompanyIdTemplates
 */
export const useGetCompanyCompanyIdTemplates = (
  data?: GetCompanyCompanyIdTemplatesApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdTemplates', data],
    queryFn: () => getCompanyCompanyIdTemplatesApi(data),
    enabled: !!data && !!data?.companyId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
