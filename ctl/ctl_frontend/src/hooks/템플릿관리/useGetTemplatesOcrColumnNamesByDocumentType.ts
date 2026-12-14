import { useQuery } from '@tanstack/react-query';
import { GetTemplatesOcrColumnNamesByDocumentTypeApiForm } from '../../interfaces/템플릿관리';
import { getTemplatesOcrColumnNamesByDocumentTypeApi } from '../../apis/템플릿관리';

/**
 * 문서유형별 OCR 컬럼명 목록 조회
 * GET /api/templates/ocr-column-names/by-document-type
 * Hook: useGetTemplatesOcrColumnNamesByDocumentType
 */
export const useGetTemplatesOcrColumnNamesByDocumentType = (
  data?: GetTemplatesOcrColumnNamesByDocumentTypeApiForm,
) => {
  return useQuery({
    queryKey: ['getTemplatesOcrColumnNamesByDocumentType', data],
    queryFn: () => getTemplatesOcrColumnNamesByDocumentTypeApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
