import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm } from '../../interfaces/템플릿관리';
import { getCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApi } from '../../apis/템플릿관리';

/**
 * 템플릿별 OCR 컬럼명 허용 목록 조회
 * GET /api/company/{companyId}/templates/{templateId}/ocr-column-names
 * Hook: useGetCompanyCompanyIdTemplatesTemplateIdOcrColumnNames
 */
export const useGetCompanyCompanyIdTemplatesTemplateIdOcrColumnNames = (
  data?: GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdTemplatesTemplateIdOcrColumnNames', data],
    queryFn: () =>
      getCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApi(data),
    enabled: !!data && !!data?.companyId && !!data?.templateId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
