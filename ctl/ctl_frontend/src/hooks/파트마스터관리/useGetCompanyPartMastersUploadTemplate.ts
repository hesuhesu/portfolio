import { useQuery } from '@tanstack/react-query';
import { GetCompanyPartMastersUploadTemplateApiForm } from '../../interfaces/파트마스터관리';
import { getCompanyPartMastersUploadTemplateApi } from '../../apis/파트마스터관리';

/**
 * 파트마스터 엑셀 업로드 양식 다운로드
 * GET /api/company/part-masters/upload/template
 * Hook: useGetCompanyPartMastersUploadTemplate
 */
export const useGetCompanyPartMastersUploadTemplate = (
  data?: GetCompanyPartMastersUploadTemplateApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyPartMastersUploadTemplate', data],
    queryFn: () => getCompanyPartMastersUploadTemplateApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
