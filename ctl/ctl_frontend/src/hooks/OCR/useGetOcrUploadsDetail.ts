import { useQuery } from '@tanstack/react-query';
import { GetOcrUploadsDetailApiForm } from '../../interfaces/OCR';
import { getOcrUploadsDetailApi } from '../../apis/OCR';

/**
 * 선적 서류 상세 조회
 * GET /api/ocr/uploads/detail
 * Hook: useGetOcrUploadsDetail
 */
// @preserve-start
export const useGetOcrUploadsDetail = (data?: GetOcrUploadsDetailApiForm) => {
  const enabled = Boolean(
    data?.invoiceNo?.trim() && data?.documentType?.trim(),
  );

  return useQuery({
    queryKey: ['getOcrUploadsDetail', data],
    queryFn: () => getOcrUploadsDetailApi(data),
    enabled,
    select: (res) => (res?.data?.result ?? {}) as GetOcrUploadsDetailForm,
  });
};
// @preserve-end;;
