import { useQuery } from '@tanstack/react-query';
import { GetOcrTemplatesApiForm } from '../../interfaces/OCR';
import { getOcrTemplatesApi } from '../../apis/OCR';

/**
 * 선적서류 OCR — 템플릿 목록 조회
 * GET /api/ocr/templates
 * Hook: useGetOcrTemplates
 */
// @preserve-start
export const useGetOcrTemplates = (data?: GetOcrTemplatesApiForm) => {
  return useQuery({
    queryKey: ['getOcrTemplates', data],
    queryFn: () => getOcrTemplatesApi(data),
    enabled: !!data && !!data.companyId,
    select: (res) => res?.data?.result ?? emptyTemplateList,
  });
};
// @preserve-end;;
